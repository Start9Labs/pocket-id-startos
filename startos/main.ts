import { once } from 'node:events'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import {
  chownRecursive,
  hostnameOf,
  httpsDomainUrl,
  mount,
  pocketIdUid,
  smtpOverrides,
  uiPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Pocket ID!'))

  // Registration bookkeeping never restarts Pocket ID.
  const store = await storeJson
    .read(
      ({
        APP_URL,
        PREVIOUS_APP_URL,
        ENCRYPTION_KEY,
        STATIC_API_KEY,
        smtp,
      }) => ({
        primaryDomain: hostnameOf(APP_URL),
        PREVIOUS_APP_URL,
        ENCRYPTION_KEY,
        STATIC_API_KEY,
        smtp,
      }),
    )
    .const(effects)
  if (!store) throw new Error(i18n('store.json not found'))

  const appUrl = await primaryUrl.bestUsable(effects).const()
  if (!appUrl)
    throw new Error(
      i18n(
        'Pocket ID cannot start without a primary URL. Run Set Primary URL, then start the service.',
      ),
    )

  if (hostnameOf(appUrl) !== store.primaryDomain)
    throw new Error(
      i18n('The primary URL changed while Pocket ID was starting.'),
    )

  const { smtp } = store
  const systemSmtp =
    smtp.selection === 'system'
      ? await sdk.getSystemSmtp(effects).const()
      : null
  const smtpEnv = smtpOverrides(smtp, systemSmtp)
  if (!smtpEnv)
    console.warn(
      i18n('Pocket ID email is off because managed SMTP is unavailable.'),
    )

  const loopback = '127.0.0.1'
  const bootstrapPort = 1412
  const setupUrl = `http://${loopback}:${bootstrapPort}/api/signup/setup`
  // A listening Pocket ID socket can still return 503 during startup.
  const checkReady = (port: number) => (signal: AbortSignal) =>
    sdk.healthCheck.checkWebUrl(effects, `http://${loopback}:${port}/healthz`, {
      accept: (response) => response.ok,
      signal,
      successMessage: i18n('The web interface is ready'),
      errorMessage: i18n('The web interface is not ready'),
    })
  const env = {
    APP_URL: appUrl,
    PREVIOUS_APP_URL: store.PREVIOUS_APP_URL,
    ENCRYPTION_KEY: store.ENCRYPTION_KEY,
    TRUST_PROXY: 'true',
    ANALYTICS_DISABLED: 'true',
    VERSION_CHECK_DISABLED: 'true',
    ...(smtpEnv ?? { SMTP_ENABLED: 'false' }),
  }

  return sdk.Daemons.of(effects)
    .addOneshot('chown', {
      subcontainer: null,
      exec: {
        fn: async (_, signal) => {
          await chownRecursive(sdk.volumes.main.path, pocketIdUid, signal)
          return null
        },
      },
      requires: [],
    })
    .addOneshot('create-admin', {
      subcontainer: null,
      exec: {
        fn: async (_, signal) => {
          if (signal.aborted) return null
          const legacyPasskeyDomain = await storeJson
            .read((s) => s.legacyPasskeyDomain)
            .once()
          const bootstrap = sdk.Daemons.of(effects)
            .addDaemon('bootstrap', {
              subcontainer: sdk.SubContainer.of(
                effects,
                { imageId: 'pocket-id' },
                mount,
                'pocket-id-bootstrap',
              ),
              exec: {
                command: sdk.useEntrypoint(),
                env: {
                  ...env,
                  ...(legacyPasskeyDomain && {
                    APP_URL: httpsDomainUrl(legacyPasskeyDomain),
                    PREVIOUS_APP_URL: '',
                  }),
                  HOST: loopback,
                  PORT: String(bootstrapPort),
                },
              },
              ready: { display: null, fn: checkReady(bootstrapPort) },
              requires: [],
            })
            .addOneshot('setup', {
              subcontainer: null,
              exec: {
                fn: async (_, signal) => {
                  if (legacyPasskeyDomain)
                    await storeJson.merge(effects, { legacyPasskeyDomain: '' })
                  const available = await fetch(setupUrl, { signal })
                  if (available.status === 404) return null
                  if (available.status !== 204)
                    throw new Error(
                      `Checking admin setup failed: ${available.status} ${await available.text()}`,
                    )
                  const res = await fetch(setupUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    signal,
                    body: JSON.stringify({
                      username: 'admin',
                      email: `admin@${new URL(appUrl).hostname}`,
                      firstName: 'Admin',
                    }),
                  })
                  if (!res.ok)
                    throw new Error(
                      `Creating the admin account failed: ${res.status} ${await res.text()}`,
                    )
                  return null
                },
              },
              requires: ['bootstrap'],
            })
          const stopListening = new AbortController()
          try {
            // Interrupting a legacy migration can leave the database dirty.
            return await Promise.race([
              bootstrap.runUntilSuccess(null),
              once(signal, 'abort', { signal: stopListening.signal }).then(
                () => null,
              ),
            ])
          } finally {
            stopListening.abort()
            await bootstrap.term()
          }
        },
      },
      requires: ['chown'],
    })
    .addDaemon('primary', {
      subcontainer: await sdk.SubContainer.of(
        effects,
        { imageId: 'pocket-id' },
        mount,
        'pocket-id-sub',
      ),
      exec: {
        command: sdk.useEntrypoint(),
        env: { ...env, STATIC_API_KEY: store.STATIC_API_KEY },
      },
      ready: {
        display: i18n('Web Interface'),
        gracePeriod: 30000,
        fn: checkReady(uiPort),
      },
      requires: ['create-admin'],
    })
})
