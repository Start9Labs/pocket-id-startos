import { type T, z } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { primaryUrl } from '../primaryUrl'
import { sdk } from '../sdk'
import { mount, pocketIdUid } from '../utils'

const { InputSpec, Value } = sdk

const adminRows = z.array(
  z.object({
    id: z.string(),
    username: z.string(),
    email: z.string().nullable(),
    cliArgument: z.string().nullable(),
  }),
)

async function readEnabledAdmins(effects: T.Effects) {
  const { stdout } = await sdk.SubContainer.withTemp(
    effects,
    { imageId: 'sqlite' },
    mount,
    'list-admins',
    (sub) =>
      sub.execFail(
        [
          'sqlite3',
          '-readonly',
          '-json',
          '-cmd',
          '.timeout 5000',
          '/app/data/pocket-id.db',
          // Pocket ID's CLI rejects an argument that matches multiple accounts.
          `SELECT admin.id, admin.username, admin.email,
                  CASE
                    WHEN NOT EXISTS (
                      SELECT 1 FROM users AS other
                      WHERE other.email = admin.username AND other.id <> admin.id
                    ) THEN admin.username
                    WHEN NOT EXISTS (
                      SELECT 1 FROM users AS other
                      WHERE other.username = admin.email AND other.id <> admin.id
                    ) THEN admin.email
                  END AS cliArgument
           FROM users AS admin
           WHERE admin.is_admin = 1 AND admin.disabled = 0
           ORDER BY admin.username`,
        ],
        { user: String(pocketIdUid) },
      ),
  )
  return adminRows.parse(JSON.parse(String(stdout).trim() || '[]'))
}

const inputSpec = InputSpec.of({
  user: Value.dynamicSelect(async ({ effects }) => {
    const admins = await readEnabledAdmins(effects)
    return {
      name: i18n('Admin account'),
      description: i18n(
        'The admin account to sign in to. Other users get a login code from an admin in Pocket ID.',
      ),
      default: admins.length === 1 ? admins[0].id : null,
      values: Object.fromEntries(
        admins.map(({ id, username, email }) => [
          id,
          email ? `${username} (${email})` : username,
        ]),
      ),
    }
  }),
})

export const createLoginLink = sdk.Action.withInput(
  'create-login-link',

  async () => ({
    name: i18n('Create Login Link'),
    description: i18n(
      'Generate a one-time link, valid for one hour, that signs an admin in without a passkey. Use it to sign in for the first time, or when an admin has lost every passkey.',
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => null,

  async ({ effects, input }) => {
    const admin = (await readEnabledAdmins(effects)).find(
      ({ id }) => id === input.user,
    )
    if (!admin)
      throw new Error(
        i18n(
          'This account is no longer an enabled admin. Reopen Create Login Link.',
        ),
      )
    const { cliArgument } = admin
    if (!cliArgument)
      throw new Error(
        i18n('This admin does not have an unambiguous username or email.'),
      )

    const { stdout } = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'pocket-id' },
      mount,
      'create-login-link',
      async (sub) =>
        sub.execFail(
          ['/app/pocket-id', 'one-time-access-token', '--', cliArgument],
          {
            env: {
              APP_URL: (await primaryUrl.bestUsable(effects).once()) ?? '',
              ENCRYPTION_KEY: (await storeJson
                .read((s) => s.ENCRYPTION_KEY)
                .once())!,
            },
          },
        ),
    )
    const link = String(stdout).match(/\S+\/lc\/\S+/)?.[0]
    if (!link) throw new Error(i18n('Pocket ID did not return a login link.'))

    return {
      version: '1',
      title: i18n('One-time login link'),
      message: i18n(
        'Open this link within one hour in a browser that can register a passkey. It signs you in once; add a passkey when Pocket ID asks.',
      ),
      result: {
        type: 'single',
        value: link,
        copyable: true,
        masked: true,
        qr: true,
        launchable: true,
      },
    }
  },
)
