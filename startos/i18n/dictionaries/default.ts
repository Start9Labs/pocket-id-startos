export const DEFAULT_LANG = 'en_US'

const dict = {
  'Starting Pocket ID!': 0,
  'Web Interface': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,
  'store.json not found': 4,
  'Web UI': 5,
  'Web interface and OIDC endpoints for Pocket ID': 6,
  'Primary URL': 7,
  'Set Primary URL': 8,
  "Pocket ID hands this URL to OIDC clients, embeds it in invite/verification emails, and uses it as the WebAuthn relying-party identifier. Passkeys are scoped to this hostname and cannot be moved later. Only HTTPS domains are offered: a public domain works with any service; a private domain works only on your LAN or VPN, and only with services that trust your server's Root CA. If the list is empty, add a domain to the Web UI interface first.": 9,
  'Choose the URL Pocket ID treats as primary. This URL becomes the OIDC issuer and the WebAuthn relying-party ID — passkeys are bound to it. Changing it later invalidates every existing passkey, so this is a one-time choice.': 10,
  'Once users have registered passkeys, the URL cannot be changed without invalidating them.': 11,
  'Pocket ID created an admin account named "admin" when it first started. Run this to get a link that signs you in to it, then register your passkey. You can change its username and email afterwards in My account.': 12,
  'Create Login Link': 13,
  'Generate a one-time link, valid for one hour, that signs an admin in without a passkey. Use it to sign in for the first time, or when an admin has lost every passkey.': 14,
  'Pocket ID did not return a login link.': 15,
  'One-time login link': 16,
  'Open this link within one hour in a browser that can register a passkey. It signs you in once; add a passkey when Pocket ID asks.': 17,
  'Choose the permanent primary URL for your Pocket ID instance. It must be a public or private domain, so add one to the Web UI interface first. Passkeys are scoped to this URL and the URL becomes the OIDC issuer — this cannot be changed later without invalidating registered passkeys.': 18,
  'Pocket ID cannot start without a primary URL. Run Set Primary URL, then start the service.': 19,
  'Admin account': 20,
  'The admin account to sign in to. Other users get a login code from an admin in Pocket ID.': 21,
  'This account is no longer an enabled admin. Reopen Create Login Link.': 22,
  'This admin does not have an unambiguous username or email.': 23,
  'Configure SMTP': 24,
  "Send Pocket ID's emails (login codes, invitations, email verification and new sign-in alerts) through the StartOS system SMTP server or your own. Leave the Custom password blank to keep it for the same connection settings. Disabled leaves SMTP to Pocket ID's admin UI.": 25,
  'Managed SMTP needs a valid server, sender address, username and password. To use a relay without authentication, choose Disabled and set it up in Pocket ID.': 26,
  'Pocket ID email is off because managed SMTP is unavailable.': 27,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
