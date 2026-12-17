import { type SmtpSelection, type T, utils, z } from '@start9labs/start-sdk'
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

const smtpAddress = z.email({ pattern: z.regexes.rfc5322Email })

function resolveSmtp(
  selection: Exclude<SmtpSelection, { selection: 'disabled' }>,
  system: T.SmtpValue | null,
): T.SmtpValue | null {
  if (selection.selection === 'system') {
    return (
      system && { ...system, from: selection.value.customFrom || system.from }
    )
  }

  const { password, security, ...smtp } = selection.value.provider.value
  return {
    ...smtp,
    password,
    port: Number(security.value.port),
    security: security.selection,
  }
}

// An empty object delegates to Pocket ID. Null for unavailable managed SMTP.
export function smtpOverrides(
  selection: SmtpSelection,
  system: T.SmtpValue | null,
): Record<string, string> | null {
  if (selection.selection === 'disabled') return {}

  const smtp = resolveSmtp(selection, system)
  if (!smtp) return null
  const { host, port, username, password, security } = smtp
  const from = (smtp.from.match(/<([^<>]+)>\s*$/)?.[1] ?? smtp.from).trim()
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null
  if (!smtpAddress.safeParse(from).success) return null

  const env = {
    SMTP_ENABLED: 'true',
    SMTP_HOST: host,
    SMTP_PORT: String(port),
    SMTP_FROM: from,
    SMTP_USER: username,
    SMTP_PASSWORD: password ?? '',
    SMTP_TLS: security,
    SMTP_SKIP_CERT_VERIFY: 'false',
  }
  // Pocket ID inherits saved settings for empty overrides.
  if (
    Object.values(env).some((value) => !value || value.startsWith('encrypted:'))
  )
    return null
  return env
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
