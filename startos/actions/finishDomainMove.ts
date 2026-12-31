import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const finishDomainMove = sdk.Action.withoutInput(
  'finish-domain-move',

  async ({ effects }) => ({
    name: i18n('Finish Domain Move'),
    description: i18n(
      'Stop accepting passkeys from the previous domain. Run this once everyone has a new passkey and every connected service uses the new URL.',
    ),
    warning: i18n(
      'Anyone who has not created a new passkey will need a login code to sign in.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: (await storeJson.read((s) => s.PREVIOUS_APP_URL).const(effects))
      ? 'enabled'
      : { disabled: i18n('Pocket ID is not moving to a new domain.') },
  }),

  async ({ effects }) => {
    await storeJson.merge(effects, { PREVIOUS_APP_URL: '' })
  },
)
