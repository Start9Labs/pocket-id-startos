import { createLoginLink } from '../actions/createLoginLink'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { getEncryptionKey, getStaticApiKey } from '../utils'

export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  const STATIC_API_KEY =
    (await storeJson.read((s) => s.STATIC_API_KEY).once()) || getStaticApiKey()
  if (kind === 'install') {
    await storeJson.merge(effects, {
      ENCRYPTION_KEY: getEncryptionKey(),
      STATIC_API_KEY,
      smtp: { selection: 'disabled', value: {} },
    })
    await sdk.action.createOwnTask(effects, createLoginLink, 'important', {
      reason: i18n(
        'Pocket ID created an admin account named "admin" when it first started. Run this to get a link that signs you in to it, then register your passkey. You can change its username and email afterwards in My account.',
      ),
    })
  } else {
    await storeJson.merge(effects, { STATIC_API_KEY })
  }
})
