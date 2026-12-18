import type { T } from '@start9labs/start-sdk'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import {
  appClientId,
  clearDetachedScim,
  findRegistration,
  pocketId,
  registrationKeyValidator,
} from './registerApp'

const { InputSpec, Value } = sdk

export const inputSpec = InputSpec.of({
  registrationKey: Value.hidden(registrationKeyValidator),
})

export const unregisterApp = sdk.Action.withInput(
  'unregister-app',

  async () => ({
    name: i18n('Unregister an App'),
    description: i18n(
      'Delete the Pocket ID client a service on this server registered, when that service is uninstalled.',
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: null,
    visibility: 'hidden',
    access: 'dependent',
  }),

  inputSpec,

  async () => null,

  async ({ effects, input, caller }) => {
    if (caller === null)
      throw new Error(i18n('Only a service can unregister its own app.'))
    const api = await pocketId()
    const { path, current, note } = await findRegistration(
      api,
      appClientId(caller),
      input.registrationKey,
    )
    // Pocket ID cascades client deletion to its SCIM providers.
    if (current) await api.write('DELETE', path)
    await clearDetachedScim(effects, note)
    return null
  },
)

/** Best-effort cleanup for the dependent's uninstall hook. */
export async function tryUnregisterApp(
  effects: T.Effects,
  registrationKey: string,
): Promise<void> {
  try {
    await sdk.action.run({
      effects,
      packageId: sdk.manifest.id,
      actionId: unregisterApp.id,
      input: () => ({ registrationKey }),
    })
  } catch {
    console.warn('Could not remove this service’s client in Pocket ID.')
  }
}
