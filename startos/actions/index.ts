import { primaryUrl } from '../primaryUrl'
import { sdk } from '../sdk'
import { createLoginLink } from './createLoginLink'
import { manageSmtp } from './manageSmtp'
import { registerApp } from './registerApp'
import { unregisterApp } from './unregisterApp'

export const actions = sdk.Actions.of()
  .addAction(primaryUrl.action)
  .addAction(createLoginLink)
  .addAction(manageSmtp)
  .addAction(registerApp)
  .addAction(unregisterApp)
