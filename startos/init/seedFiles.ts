import { createLoginLink } from '../actions/createLoginLink'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { getEncryptionKey } from '../utils'

export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  if (kind === 'install') {
    await storeJson.merge(effects, {
      ENCRYPTION_KEY: getEncryptionKey(),
    })
    await sdk.action.createOwnTask(effects, createLoginLink, 'important', {
      reason: i18n(
        'Pocket ID created one account when it first started, with the username "admin". Run this with "admin" to get a link that signs you in to that account, then register your passkey. You can change the username and email afterwards in My account.',
      ),
    })
  } else {
    await storeJson.merge(effects, {})
  }
})
