import { utils } from '@start9labs/start-sdk'
import { lchown, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { sdk } from './sdk'

export const uiPort = 1411

/** The user the upstream image runs as. It must own the main volume. */
export const pocketIdUid = 65532

export const uiMultiHostId = 'main'
export const httpInterfaceId = 'http'

export const mount = sdk.Mounts.of().mountVolume({
  volume: sdk.volumes.main,
  subpath: null,
  mountpoint: '/app/data',
  readonly: false,
})

export function getEncryptionKey() {
  return utils.getDefaultString({
    charset: 'A-Z,a-z,0-9',
    len: 44,
  })
}

/** Changes ownership below the volume root without following symlinks. */
export async function chownRecursive(
  path: string,
  uid: number,
  signal: AbortSignal,
) {
  signal.throwIfAborted()
  await lchown(path, uid, uid)
  for (const entry of await readdir(path, { withFileTypes: true })) {
    signal.throwIfAborted()
    const child = join(path, entry.name)
    if (entry.isDirectory()) await chownRecursive(child, uid, signal)
    else await lchown(child, uid, uid)
  }
}
