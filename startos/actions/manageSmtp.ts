import { smtpPrefill } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { smtpOverrides } from '../utils'

const { InputSpec } = sdk

export const manageSmtp = sdk.Action.withInput(
  'manage-smtp',

  async () => ({
    name: i18n('Configure SMTP'),
    description: i18n(
      "Send Pocket ID's emails (login codes, invitations, email verification and new sign-in alerts) through the StartOS system SMTP server or your own. Enter the password each time you save Custom settings. Disabled leaves SMTP to Pocket ID's admin UI.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  InputSpec.of({ smtp: sdk.inputSpecConstants.smtpInputSpec }),

  async () => {
    const smtp = await storeJson.read((s) => s.smtp).once()
    if (smtp?.selection === 'system') {
      // Optional action text fields reject empty strings.
      smtp.value.customFrom ||= null
    } else if (smtp?.selection === 'custom') {
      // A prefilled password can follow an edited SMTP endpoint.
      smtp.value.provider.value.password = null
    }
    return { smtp: smtpPrefill(smtp) }
  },

  async ({ effects, input: { smtp } }) => {
    const systemSmtp =
      smtp.selection === 'system' ? await sdk.getSystemSmtp(effects).once() : null
    if (!smtpOverrides(smtp, systemSmtp))
      throw new Error(
        i18n(
          'Managed SMTP needs a valid server, sender address, username and password. To use a relay without authentication, choose Disabled and set it up in Pocket ID.',
        ),
      )
    return storeJson.update(effects, (s) => s && { ...s, smtp })
  },
)
