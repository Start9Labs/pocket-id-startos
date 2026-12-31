import { FileHelper, smtpShape, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const scimPreferences = z.looseObject({
  endpoint: z.string(),
  disabled: z.boolean(),
  skipGroups: z.boolean(),
  skipCertVerify: z.boolean(),
})

export type ScimPreferences = z.infer<typeof scimPreferences>

const shape = z.looseObject({
  APP_URL: z.string().catch(''),
  /** The domain a move is leaving. Empty when no move is in progress. */
  PREVIOUS_APP_URL: z.string().catch(''),
  /** Pre-3.6 passkey domain until the WebAuthn backfill completes. */
  legacyPasskeyDomain: z.string().catch(''),
  ENCRYPTION_KEY: z.string(),
  STATIC_API_KEY: z.string().catch(''),
  detachedScim: z.record(z.string(), scimPreferences).catch({}),
  smtp: smtpShape,
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/store.json' },
  shape,
)
