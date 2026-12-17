import { smtpPrefill } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec } = sdk

// Optional action text fields reject empty strings.
function optionalText(value: string | null | undefined) {
  return value || null
}

export const manageSmtp = sdk.Action.withInput(
  'manage-smtp',

  async () => ({
    name: i18n('Configure SMTP'),
    description: i18n(
      "Send Pocket ID's emails (login codes, invitations, email verification and new sign-in alerts) through the StartOS system SMTP server or your own. While one is set, Pocket ID's own SMTP settings are locked. Disabled leaves them to Pocket ID's admin UI.",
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
      smtp.value.customFrom = optionalText(smtp.value.customFrom)
    } else if (smtp?.selection === 'custom') {
      const credentials = smtp.value.provider.value
      credentials.password = optionalText(credentials.password)
    }
    return { smtp: smtpPrefill(smtp) }
  },

  async ({ effects, input }) =>
    storeJson.update(effects, (s) => s && { ...s, smtp: input.smtp }),
)
