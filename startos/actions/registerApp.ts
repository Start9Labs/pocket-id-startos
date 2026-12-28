import { type T, z } from '@start9labs/start-sdk'
import { XMLParser } from 'fast-xml-parser'
import { createHmac } from 'node:crypto'
import { storeJson, type ScimPreferences } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { uiPort } from '../utils'

const { InputSpec, List, Value } = sdk

const httpAddress = {
  regex: '^https?://[^\\s/]+(/\\S*)?$',
  description: i18n('An http:// or https:// address'),
}

const groupSpec = InputSpec.of({
  name: Value.text({
    name: i18n('Name'),
    description: i18n(
      'The group’s name within the app, in lowercase letters, digits and hyphens. Pocket ID prefixes it with the app’s package ID; the groups claim carries the result.',
    ),
    required: true,
    default: null,
    minLength: 2,
    maxLength: 100,
    patterns: [
      {
        regex: '[a-z0-9]+(?:-[a-z0-9]+)*',
        description: i18n('Use lowercase letters, digits and hyphens.'),
      },
    ],
  }),
  friendlyName: Value.text({
    name: i18n('Display Name'),
    description: i18n(
      'Shown after the app’s name in Pocket ID; SCIM sends the combined name to the app.',
    ),
    required: true,
    default: null,
    minLength: 2,
    maxLength: 50,
  }),
})

const clientIdPrefix = 'startos-'

export const registrationKeyValidator = z
  .string()
  .regex(/^[0-9a-f]{64}$/, i18n('Use 64 lowercase hexadecimal characters.'))

const registrationPrefill = z.looseObject({
  clientId: z.string().optional(),
  registrationKey: z.string().optional(),
})

function prefilledIdentity(prefill: unknown) {
  const parsed = registrationPrefill.safeParse(prefill)
  return parsed.success ? parsed.data : null
}

const lockedRegistration = i18n(
  'Keep the value supplied by the requesting service.',
)

const logoLimitKiB = 64
const logoParser = new XMLParser({
  ignorePiTags: true,
  preserveOrder: true,
  processEntities: false,
})
const logoValidator = z
  .string()
  .refine(
    (logo) => {
      if (Buffer.byteLength(logo) > logoLimitKiB * 1024) return false
      try {
        const roots: { svg?: unknown }[] = logoParser.parse(logo, true)
        return roots.length === 1 && Array.isArray(roots[0]?.svg)
      } catch {
        return false
      }
    },
    i18n('Use SVG markup for the logo, up to ${limit} KiB.', {
      limit: String(logoLimitKiB),
    }),
  )
  .nullish()

export const inputSpec = InputSpec.of({
  clientId: Value.dynamicText(({ prefill }) => {
    const expected = prefilledIdentity(prefill)?.clientId
    const patterns = [
      {
        regex: `${clientIdPrefix}[a-z0-9]+(?:-[a-z0-9]+)*`,
        description: i18n('Use a StartOS client ID.'),
      },
    ]
    if (expected !== undefined)
      patterns.push({
        regex: expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        description: lockedRegistration,
      })
    return {
      name: i18n('Client ID'),
      description: i18n(
        'The ID the app signs in with. Pocket ID creates the client if none has this ID, and updates it otherwise.',
      ),
      required: true as const,
      default: expected ?? null,
      disabled: expected === undefined ? false : lockedRegistration,
      maxLength: 128,
      patterns,
    }
  }),
  name: Value.text({
    name: i18n('App Name'),
    description: i18n('The name Pocket ID shows for the app.'),
    required: true,
    default: null,
    maxLength: 50,
  }),
  registrationKey: Value.dynamicHidden(({ prefill }) => {
    const expected = prefilledIdentity(prefill)?.registrationKey
    return expected === undefined
      ? registrationKeyValidator
      : registrationKeyValidator.refine(
          (key) => key === expected,
          lockedRegistration,
        )
  }),
  secret: Value.text({
    name: i18n('Client Secret'),
    description: i18n(
      'The secret the app signs in with, at least 16 characters. It becomes the client’s only secret. Leave blank for a public client, which signs in without a secret and must use PKCE.',
    ),
    required: false,
    default: null,
    masked: true,
    minLength: 16,
    patterns: [
      {
        regex: '[\\x20-\\x7e]+',
        description: i18n(
          'Use printable ASCII characters for the client secret.',
        ),
      },
    ],
  }),
  pkce: Value.toggle({
    name: i18n('Require PKCE'),
    description: i18n(
      'On: Pocket ID refuses a sign-in that does not use PKCE; turn it on only for an app that sends it. Off: PKCE is optional. A public client always requires it.',
    ),
    default: false,
  }),
  callbackUrls: Value.list(
    List.text(
      {
        name: i18n('Callback URLs'),
        description: i18n(
          'Where Pocket ID may send a user back after signing in.',
        ),
        minLength: 1,
      },
      { patterns: [httpAddress] },
    ),
  ),
  logoutCallbackUrls: Value.list(
    List.text(
      {
        name: i18n('Logout Callback URLs'),
        description: i18n(
          'Where Pocket ID may send a user back after signing out.',
        ),
      },
      { patterns: [httpAddress] },
    ),
  ),
  backchannelLogoutUrl: Value.text({
    name: i18n('Back-channel Logout URL'),
    description: i18n(
      'Where Pocket ID tells the app that a user signed out, so the app ends their session.',
    ),
    required: false,
    default: null,
    patterns: [httpAddress],
  }),
  launchUrl: Value.text({
    name: i18n('Launch URL'),
    description: i18n('Where My apps in Pocket ID opens the app.'),
    required: false,
    default: null,
    patterns: [httpAddress],
  }),
  scimEndpoint: Value.text({
    name: i18n('SCIM Endpoint'),
    description: i18n(
      'Where Pocket ID sends the app its users and groups. Leave blank for an app that takes none.',
    ),
    required: false,
    default: null,
    patterns: [httpAddress],
  }),
  scimToken: Value.text({
    name: i18n('SCIM Token'),
    description: i18n(
      'The bearer token Pocket ID presents to the SCIM endpoint.',
    ),
    required: false,
    default: null,
    masked: true,
  }),
  groups: Value.list(
    List.obj(
      {
        name: i18n('Groups'),
        description: i18n(
          'The app’s own groups, created if missing. With Shared Groups, only their members may sign in to the app. Leave both empty to let every user sign in.',
        ),
      },
      { spec: groupSpec, displayAs: '{{friendlyName}}', uniqueBy: 'name' },
    ),
  ),
  /** The app's icon as SVG markup. Either saved logo variant takes precedence. */
  logo: Value.hidden(logoValidator),
  sharedGroups: Value.list(
    List.text(
      {
        name: i18n('Shared Groups'),
        description: i18n(
          'Existing company-wide groups, by name, whose members may also sign in to the app. They are never created or changed here.',
        ),
      },
      {},
    ),
  ),
})

type Input = typeof inputSpec._TYPE

type WriteMethod = 'POST' | 'PATCH' | 'PUT' | 'DELETE'

export async function pocketId() {
  const apiKey = await storeJson.read((s) => s.STATIC_API_KEY).once()
  if (!apiKey) throw new Error(i18n('Pocket ID’s managed API key is missing.'))

  const request = async (
    method: 'GET' | WriteMethod,
    path: string,
    body?: unknown,
    signal?: AbortSignal,
  ): Promise<Response> => {
    const payload = body instanceof FormData ? body : JSON.stringify(body)
    const res = await fetch(`http://127.0.0.1:${uiPort}/api${path}`, {
      method,
      redirect: 'error',
      signal,
      headers: {
        'X-API-Key': apiKey,
        ...(typeof payload === 'string'
          ? { 'Content-Type': 'application/json' }
          : {}),
      },
      body: payload,
    })
    if (res.ok || (method === 'GET' && res.status === 404)) return res
    throw new Error(
      i18n('Pocket ID refused ${method} ${path}: ${status} ${body}', {
        method,
        path,
        status: res.status,
        body: await res.text(),
      }),
    )
  }

  return {
    async get<T>(path: string): Promise<T | null> {
      const res = await request('GET', path)
      if (res.status === 404) {
        await res.body?.cancel()
        return null
      }
      return (await res.json()) as T
    },
    async save<T>(
      method: 'POST' | 'PATCH',
      path: string,
      body: unknown,
    ): Promise<T> {
      return (await (await request(method, path, body)).json()) as T
    },
    async write(
      method: WriteMethod,
      path: string,
      body?: unknown,
      signal?: AbortSignal,
    ): Promise<void> {
      await (await request(method, path, body, signal)).body?.cancel()
    },
  }
}

type PocketId = Awaited<ReturnType<typeof pocketId>>
type Paged<T> = { data: T[]; pagination: { totalPages: number } }
type Group = { id: string; name: string }
type Secret = { id: string }
type Client = {
  clientType: string
  notes: string
  callbackURLs: string[] | null
  logoutCallbackURLs: string[] | null
  allowedUserGroups: Group[] | null
  isGroupRestricted: boolean
  disabled: boolean
  hasLogo: boolean
  hasDarkLogo: boolean
}
type ScimProvider = ScimPreferences & { id: string }

/** Looks up an owned registration or an unused client ID. */
export async function findRegistration(
  api: PocketId,
  clientId: string,
  registrationKey: string,
) {
  // Pocket ID decodes tilde-prefixed client IDs after routing.
  const path = `/admin/clients/~${Buffer.from(clientId).toString('base64url')}`
  const current = await api.get<Client>(path)
  if (current?.clientType === 'cimd')
    throw new Error(
      i18n('This client is managed by a Client ID Metadata Document.'),
    )
  const proof = createHmac('sha256', Buffer.from(registrationKey, 'hex'))
    .update(clientId)
    .digest('hex')
  const note = `StartOS registration v1: ${proof}`
  if (current && !current.notes.split(/\r?\n/).includes(note))
    throw new Error(
      i18n(
        'Could not verify ownership of Pocket ID client ${clientId}. Restore the service’s original registration key if available. If the existing client is no longer in use, delete it under Clients in Pocket ID and try again.',
        { clientId },
      ),
    )
  return { path, current, note }
}

async function seedClientLogo(
  api: PocketId,
  { clientId, registrationKey, logo }: Input,
) {
  if (!logo) return
  // Pocket ID's upload cannot make the check atomic.
  const { path, current } = await findRegistration(
    api,
    clientId,
    registrationKey,
  )
  if (!current || current.hasLogo || current.hasDarkLogo) return

  const form = new FormData()
  form.append('file', new Blob([logo], { type: 'image/svg+xml' }), 'logo.svg')
  await api.write('POST', `${path}/logo`, form)
}

export async function clearDetachedScim(effects: T.Effects, note: string) {
  await storeJson.update(effects, (store) => {
    if (!store?.detachedScim[note]) return store
    const detachedScim = { ...store.detachedScim }
    delete detachedScim[note]
    return { ...store, detachedScim }
  })
}

async function findGroup(api: PocketId, name: string): Promise<Group | null> {
  const params = new URLSearchParams({
    search: name,
    'pagination[limit]': '100',
  })
  for (let page = 1; ; page++) {
    params.set('pagination[page]', String(page))
    const found = await api.get<Paged<Group>>(`/admin/user-groups?${params}`)
    if (!found) return null
    const existing = found.data.find((g) => g.name === name)
    if (existing) return existing
    if (page >= found.pagination.totalPages) return null
  }
}

/** Shared groups must already exist; an app's own are `<package id>--<name>`, shown as `<app name>: <display name>`. */
async function groupIds(api: PocketId, input: Input) {
  const packageId = input.clientId.slice(clientIdPrefix.length)
  const own = input.groups.map((group) => ({
    // Neither the package ID nor a group name can contain `--`.
    name: `${packageId}--${group.name}`,
    friendlyName: `${input.name}: ${group.friendlyName}`.normalize('NFC'),
  }))
  const tooLong = own.find((group) => [...group.friendlyName].length > 50)
  if (tooLong)
    throw new Error(
      i18n('The display name ${name} is longer than 50 characters.', {
        name: tooLong.friendlyName,
      }),
    )
  const ids = new Set<string>()
  for (const shared of input.sharedGroups) {
    const name = shared.normalize('NFC')
    const existing = await findGroup(api, name)
    if (!existing)
      throw new Error(
        i18n('Create the group ${name} in Pocket ID first.', { name }),
      )
    ids.add(existing.id)
  }
  for (const group of own) {
    const existing = await findGroup(api, group.name)
    const resolved =
      existing ?? (await api.save<Group>('POST', '/admin/user-groups', group))
    ids.add(resolved.id)
  }
  return [...ids]
}

function equalGroups(current: Group[] | null, wanted: string[]) {
  return (
    (current?.length ?? 0) === wanted.length &&
    wanted.every((id) => current?.some((group) => group.id === id))
  )
}

const callbackUrlLimit = 1000

// Unchanged oversized lists stay out of the PATCH even when deduplication would fit.
function callbackUrlsForWrite(urls: string[], saved?: string[] | null) {
  if (
    urls.length > callbackUrlLimit &&
    urls.length === saved?.length &&
    urls.every((url, index) => url === saved[index])
  )
    return undefined
  // Pocket ID refuses a list with duplicates.
  const unique = [...new Set(urls)]
  if (unique.length <= callbackUrlLimit) return unique
  throw new Error(
    i18n(
      'A new or edited callback URL list can have at most ${limit} entries.',
      { limit: String(callbackUrlLimit) },
    ),
  )
}

const scimPath = '/admin/scim/service-provider'
const secretLimit = 20

export const registerApp = sdk.Action.withInput(
  'register-app',

  async () => ({
    name: i18n('Register an App'),
    description: i18n(
      'Create or update the Pocket ID client of another service on this server, with the settings that service supplies.',
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: null,
    visibility: 'hidden',
    access: 'user',
  }),

  inputSpec,

  // A task's values arrive as the prefill; opening with them lets the form build its lists.
  async ({ prefill }) => prefill ?? null,

  async ({ effects, input }) => {
    const api = await pocketId()
    const isPublic = !input.secret
    if (Boolean(input.scimEndpoint) !== Boolean(input.scimToken))
      throw new Error(i18n('A SCIM endpoint and its token go together.'))

    const { path, current, note } = await findRegistration(
      api,
      input.clientId,
      input.registrationKey,
    )
    const callbackURLs = callbackUrlsForWrite(
      input.callbackUrls,
      current?.callbackURLs,
    )
    const logoutCallbackURLs = callbackUrlsForWrite(
      input.logoutCallbackUrls,
      current?.logoutCallbackURLs,
    )
    const secretsPath = `${path}/secrets`
    if (current && input.secret) {
      const secrets = await api.get<Secret[]>(secretsPath)
      if ((secrets?.length ?? 0) >= secretLimit)
        throw new Error(
          i18n(
            'Remove a secret in Pocket ID before replacing this client’s secrets.',
          ),
        )
    }

    let scim = current
      ? await api.get<ScimProvider>(`${path}/scim-service-provider`)
      : null
    const settings =
      input.scimEndpoint && input.scimToken
        ? {
            endpoint: input.scimEndpoint,
            token: input.scimToken,
            clientId: input.clientId,
          }
        : null
    const allowed = await groupIds(api, input)
    const restricted = allowed.length > 0
    const changeGroups =
      restricted && !equalGroups(current?.allowedUserGroups ?? null, allowed)
    const scopeChanges =
      current !== null &&
      (current.isGroupRestricted !== restricted || changeGroups)

    let detached = await storeJson.read((s) => s.detachedScim[note]).once()
    if (!current && detached) {
      await clearDetachedScim(effects, note)
      detached = null
    }
    if (scim && (!settings || scopeChanges)) {
      if (settings) {
        const { endpoint, disabled, skipGroups, skipCertVerify } = scim
        detached = { endpoint, disabled, skipGroups, skipCertVerify }
        await storeJson.merge(effects, { detachedScim: { [note]: detached } })
      }
      // A sync must see one approved destination and group policy together.
      await api.write('DELETE', `${scimPath}/${scim.id}`)
      scim = null
    }

    const client = {
      name: input.name,
      callbackURLs,
      logoutCallbackURLs,
      backchannelLogoutURL: input.backchannelLogoutUrl ?? '',
      launchURL: input.launchUrl ?? null,
      isPublic,
      pkceEnabled: isPublic || input.pkce,
      isGroupRestricted: restricted,
    }
    const assignGroups = () =>
      api.write('PUT', `${path}/allowed-user-groups`, { userGroupIds: allowed })
    if (current) {
      // Admitted members retain access when the restriction turns on.
      if (changeGroups && !current.isGroupRestricted) await assignGroups()
      await api.write('PATCH', path, client)
      if (changeGroups && current.isGroupRestricted) await assignGroups()
    } else {
      await api.write('POST', '/admin/clients', {
        id: input.clientId,
        notes: note,
        ...client,
      })
      if (restricted) await assignGroups()
    }

    const kept = input.secret
      ? await api.save<Secret>('POST', secretsPath, { secret: input.secret })
      : null
    const secrets = await api.get<Secret[]>(secretsPath)
    for (const { id } of secrets ?? []) {
      if (id !== kept?.id) await api.write('DELETE', `${secretsPath}/${id}`)
    }

    let provider: ScimProvider | null = null
    if (settings) {
      if (scim) {
        provider = await api.save<ScimProvider>(
          'PATCH',
          `${scimPath}/${scim.id}`,
          {
            ...settings,
            ...(scim.endpoint !== settings.endpoint && {
              skipCertVerify: false,
            }),
          },
        )
      } else {
        provider = await api.save<ScimProvider>('POST', scimPath, {
          ...settings,
          disabled: detached?.disabled,
          skipGroups: detached?.skipGroups,
          skipCertVerify:
            detached?.endpoint === settings.endpoint && detached.skipCertVerify,
        })
      }
    }
    if (detached) await clearDetachedScim(effects, note)
    await seedClientLogo(api, input)
    if (!provider) return null

    const paused = current?.disabled || provider.disabled
    if (!paused) {
      try {
        await api.write(
          'POST',
          `${scimPath}/${provider.id}/sync`,
          undefined,
          AbortSignal.timeout(60_000),
        )
        return null
      } catch {
        // An enabled provider retries on Pocket ID’s schedule.
      }
    }
    return {
      version: '1',
      title: i18n('Register an App'),
      message: paused
        ? i18n(
            'The app is registered, but SCIM provisioning is disabled in Pocket ID.',
          )
        : i18n(
            'The app is registered, but Pocket ID could not send it users and groups yet. It tries again every hour.',
          ),
      result: null,
    }
  },
)

/** The client ID a service on this server registers as. */
export const appClientId = (packageId: T.PackageId) =>
  `${clientIdPrefix}${packageId}`

/** One-shot registration task options for the dependent's manifest ID. */
export function registerAppTask(
  packageId: T.PackageId,
  request: Omit<Input, 'clientId' | 'logo'> & Partial<Pick<Input, 'logo'>>,
) {
  const clientId = appClientId(packageId)
  return {
    input: {
      kind: 'partial' as const,
      set: { ...request, clientId },
      accept: [{ clientId }],
    },
    when: { condition: 'input-not-matches' as const, once: true },
  }
}
