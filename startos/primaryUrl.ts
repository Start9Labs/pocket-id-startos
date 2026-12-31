import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { httpInterfaceId, uiMultiHostId } from './utils'

const hostnameOf = (url: string) =>
  URL.canParse(url) ? new URL(url).hostname : null

/**
 * The PREVIOUS_APP_URL to store with a new primary URL.
 * Pocket ID accepts passkeys from one previous domain, so a third is refused.
 */
function previousUrlFor(
  url: string,
  { APP_URL, PREVIOUS_APP_URL }: { APP_URL: string; PREVIOUS_APP_URL: string },
) {
  const outgoing = hostnameOf(APP_URL)
  const next = hostnameOf(url)
  if (!outgoing || outgoing === next) return PREVIOUS_APP_URL

  const previous = hostnameOf(PREVIOUS_APP_URL)
  if (previous && previous !== next)
    throw new Error(
      i18n(
        'Pocket ID is still moving from ${domain}. Run Finish Domain Move, or go back to ${domain}, before choosing another domain.',
        { domain: previous },
      ),
    )
  // Pocket ID refuses to start if this URL has a port.
  return `https://${outgoing}`
}

export const primaryUrl = sdk.setupPrimaryUrl({
  id: 'set-primary-url',
  hostId: uiMultiHostId,
  interfaceId: httpInterfaceId,
  metadata: {
    name: i18n('Set Primary URL'),
    description: i18n(
      'Choose the URL Pocket ID treats as primary. It is the address users sign in at and the OIDC issuer every connected service uses. Choosing a different domain starts a move: passkeys from the previous domain keep working until you run Finish Domain Move.',
    ),
    warning: i18n(
      'If you change the domain, connected services cannot sign anyone in until you give them the new URL. Keep the previous domain on the Web UI interface until the move is finished, or its passkeys stop working.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: {
    name: i18n('Primary URL'),
    description: i18n(
      "Pocket ID hands this URL to OIDC clients, embeds it in invite/verification emails, and uses its hostname as the WebAuthn relying-party identifier, which passkeys are bound to. Only HTTPS domains are offered: a public domain works with any service; a private domain works only on your LAN or VPN, and only with services that trust your server's Root CA. If the list is empty, add a domain to the Web UI interface first.",
    ),
  },
  get: storeJson.read((s) => s.APP_URL),
  set: (effects, url) =>
    storeJson.update(
      effects,
      (store) =>
        store && {
          ...store,
          APP_URL: url,
          PREVIOUS_APP_URL: previousUrlFor(url, store),
        },
    ),
  filter: { kind: 'domain' },
  ssl: true,
  fallback: false,
})
