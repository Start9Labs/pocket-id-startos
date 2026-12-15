import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { primaryUrl } from '../primaryUrl'
import { sdk } from '../sdk'
import { mount, pocketIdUid } from '../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  user: Value.dynamicSelect(async ({ effects }) => {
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
            'SELECT username, email FROM users WHERE is_admin = 1 AND disabled = 0 ORDER BY username',
          ],
          { user: String(pocketIdUid) },
        ),
    )
    const admins: { username: string; email: string | null }[] = JSON.parse(
      String(stdout).trim() || '[]',
    )
    return {
      name: i18n('Admin account'),
      description: i18n(
        'The admin account to sign in to. Other users get a login code from an admin in Pocket ID.',
      ),
      default: admins.length === 1 ? admins[0].username : null,
      values: Object.fromEntries(
        admins.map(({ username, email }) => [
          username,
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
    const { stdout } = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'pocket-id' },
      mount,
      'create-login-link',
      async (sub) =>
        sub.execFail(['/app/pocket-id', 'one-time-access-token', input.user], {
          env: {
            APP_URL: (await primaryUrl.bestUsable(effects).once()) ?? '',
            ENCRYPTION_KEY: (await storeJson
              .read((s) => s.ENCRYPTION_KEY)
              .once())!,
          },
        }),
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
