<p align="center">
  <img src="icon.svg" alt="Pocket ID Logo" width="21%">
</p>

# Pocket ID on StartOS

> Everything not listed in this document should behave the same as upstream
> Pocket ID. If a feature, setting, or behavior is not mentioned here,
> the upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

[Pocket ID](https://github.com/pocket-id/pocket-id) is a self-hosted OIDC provider that signs users in to other services with passkeys instead of passwords.

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

The package runs the upstream image unmodified, with temporary subcontainers for startup setup and login-link creation, plus a small Alpine image with the `sqlite3` CLI that reads the admin accounts for **Create Login Link**.

| Property      | Value                                                                                                                                                                                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Images        | `pocket-id`: `ghcr.io/pocket-id/pocket-id` (upstream, unmodified); `sqlite`: built from `Dockerfile.sqlite` (Alpine plus `sqlite3`)                                                                                                                                                         |
| Architectures | x86_64, aarch64                                                                                                                                                                                                                                                                             |
| Entrypoint    | Upstream `/app/pocket-id`, running as user `65532`; a startup oneshot gives that user ownership of `/app/data`                                                                                                                                                                              |
| Subcontainers | `pocket-id-sub` — the Pocket ID server; `pocket-id-bootstrap` — temporary, loopback-only initial-admin setup; `create-login-link` — temporary, runs the upstream `one-time-access-token` CLI; `list-admins` — temporary, `sqlite` image, reads the admin accounts read-only as user `65532` |

---

## Volume and Data Layout

All state lives on one volume, which also holds the package's `store.json`. Pocket ID's cache (GeoLite database, default profile pictures) lives at `/app/cache` in the container and is rebuilt as needed.

| Volume | Mount Point | Contents                                                                                       |
| ------ | ----------- | ---------------------------------------------------------------------------------------------- |
| `main` | `/app/data` | SQLite databases (`pocket-id.db`, `francis.db`), uploads, Pocket ID key material, `store.json` |

---

## File Models

The package writes no Pocket ID configuration file. It passes its settings from `store.json` as environment variables on every launch. Pocket ID stores OIDC clients, users, groups, LDAP, branding, and its own SMTP settings in its database. **Register an App** and **Unregister an App** manage clients and SCIM providers through Pocket ID's API. Registration can also add groups.

`store.json` (JSON, root of `main`):

| Key              | Seeded                             | Rewritten by        | Delivered as                |
| ---------------- | ---------------------------------- | ------------------- | --------------------------- |
| `APP_URL`        | Empty at install                   | **Set Primary URL** | `APP_URL`                   |
| `PREVIOUS_APP_URL` | Empty | **Set Primary URL**, **Finish Domain Move** | `PREVIOUS_APP_URL` |
| `legacyPasskeyDomain` | The configured domain on upgrade to 3.6.0 | Cleared after the first healthy loopback bootstrap | Bootstrap only |
| `ENCRYPTION_KEY` | Random 44-character key at install | Nothing             | `ENCRYPTION_KEY`            |
| `STATIC_API_KEY` | Random 44-character key at install, or on the first start of a version that adds it | Nothing | `STATIC_API_KEY` |
| `smtp`           | `disabled` at install              | **Configure SMTP**  | `SMTP_*`, unless `disabled` |
| `detachedScim`   | Empty                              | Registration and cleanup actions | Package-only recovery state |

`detachedScim` keeps a removed provider's preferences until its replacement is saved. It does not store the provider token. Pocket ID reads the environment variables on every launch. A hand edit to `APP_URL` survives, but if it is not one of the interface's HTTPS domain URLs the **Set Primary URL** task is raised and the service cannot start. A hand edit does not start a domain move, and Pocket ID refuses to start if `APP_URL` and `PREVIOUS_APP_URL` name the same domain. Never change `ENCRYPTION_KEY`: it decrypts data already in the database. `STATIC_API_KEY` is an admin credential for Pocket ID's API, accepted in the `X-API-Key` header at every address Pocket ID answers on; only **Register an App** and **Unregister an App** use it, from inside the container, and nothing shows it.

`TRUST_PROXY=true` (StartOS terminates TLS in front of the service), `ANALYTICS_DISABLED=true` and `VERSION_CHECK_DISABLED=true` are also set on every launch, not stored.

---

## Dependencies

Pocket ID declares no dependencies. A service that raises **Register an App** declares Pocket ID as a dependency. Clients configured by hand do not need a StartOS dependency.

---

## Network Access and Interfaces

One interface serves everything Pocket ID exposes.

| Interface | Type | Port | Protocol | Purpose                              |
| --------- | ---- | ---- | -------- | ------------------------------------ |
| `http`    | ui   | 1411 | HTTP     | Web UI, OIDC endpoints, WebAuthn API |

The primary URL (`APP_URL`) is the OIDC issuer and the WebAuthn relying-party ID, and it must be an HTTPS public or private domain on this interface. Two parties reach it at that exact URL: the user's browser, for the login page and passkey ceremony, and each client service's backend, for discovery, token exchange and signing keys. A client cannot be pointed at an internal address, because the issuer in the discovery document and in every token must match the URL the client was configured with.

`.local`, IP and Tor addresses are therefore not offered: service containers cannot resolve `.local`, passkeys don't work on IPs, and client containers can't reach `.onion` without a Tor proxy.

| Primary URL                  | Client services that work                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| Public domain, Let's Encrypt | Any OIDC-capable service                                                            |
| Public domain, Root CA       | Only those whose package trusts the StartOS Root CA                                 |
| Private domain               | Only those whose package trusts the StartOS Root CA, and only from the LAN or a VPN |

Service containers resolve private domains through StartOS DNS, so a private domain fails on certificate trust, not name resolution. A client service whose sign-in fails at the callback with a TLS error is in this case.

The interface nominates the primary URL as its preferred launch address, so **Open UI** opens Pocket ID there whenever that domain is one of the interface's addresses; otherwise StartOS picks an address as usual.

---

## Installation and First-Run Flow

Install generates `ENCRYPTION_KEY`, raises the **Create Login Link** task, and holds the service on a critical task until a primary URL is chosen. That task offers only HTTPS domains, so the user must add a public or private domain to the Web UI interface first.

On every start, the `chown` oneshot gives user `65532`, which Pocket ID runs as, ownership of everything on the `main` volume. Then a temporary server listens only on `127.0.0.1:1412`, which is not bound to an interface. The package checks its initial-setup endpoint (`GET /api/signup/setup`) and, while no user exists, creates the admin itself: username `admin`, email `admin@<primary URL hostname>`. Only a 404 is treated as setup already completed; other unexpected responses fail startup. The temporary server shuts down before the main server listens on the exposed port, keeping upstream's setup API inaccessible until the admin exists. The admin has no passkey yet, so **Create Login Link** hands the user a one-time link that signs them in, where Pocket ID prompts them to register one. The username and placeholder email can be changed in the admin's **My account**. Pocket ID's OIDC `sub` claim is the user's ID, which a rename doesn't change; the `preferred_username` and `email` claims do change. Everything after that is configured in Pocket ID's admin UI.

---

## Actions

Six actions: one picks the primary URL, one ends a move to a new domain, one is the package's sign-in and recovery path, one sets the mail server, and two hidden ones register and remove another service's client.

**Set Primary URL** — run at first setup, and again if the chosen domain has been removed from the interface or to move to a new domain. It offers only the Web UI interface's HTTPS domains, writes `APP_URL` to `store.json`, and restarts the service if it is running. Re-running it with the same URL is harmless; choosing a different domain starts a domain move and invalidates every client service's issuer configuration, so every client's discovery URL must be updated. During a move the outgoing domain is stored as `PREVIOUS_APP_URL`: Pocket ID accepts its passkeys at the new address, prompts each user who signs in with one to create a replacement, and redirects every other request for the old domain to the new one. Browsers fetch `https://<old domain>/.well-known/webauthn` to allow this, so the old domain must stay on the interface on port 443. Going back to the old domain swaps the two. A third domain is refused until the move is finished, because Pocket ID accepts one previous domain. No output.

**Finish Domain Move** — run once every user has a new passkey and every client uses the new URL. Pocket ID's admin UI lists users who still need a new passkey and lets you mark apps as updated. Disabled unless a move is in progress. It clears `PREVIOUS_APP_URL` and restarts the service if it is running. Old passkeys then stop working, and users without a new one need a login code. They stay in the database until an admin deletes them in Pocket ID. No output.

**Create Login Link** — run once after the first start to sign in as `admin`, and again whenever an admin has lost every passkey. Its form reads Pocket ID's enabled admins (`username (email)`) from `pocket-id.db` when it opens and preselects a sole admin. On submit it checks that the same account is still an enabled admin and uses a username or email that matches no other account. Other users get a login code from an admin in Pocket ID's admin UI. The action runs upstream's `pocket-id one-time-access-token` in a temporary subcontainer against the live database, and returns the `<APP_URL>/lc/<token>` link, masked, with a QR code. The link signs that admin in once and expires after an hour. Creating a new link does not revoke earlier ones; signing the admin out everywhere does. It never creates an account. Available only while the service is running.

**Configure SMTP** — **Disabled**, **System Credentials** (the StartOS system SMTP server, with an optional custom from address) or **Custom**. System and Custom need a username and password. The package sets `SMTP_ENABLED=true`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_FROM`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_TLS` and `SMTP_SKIP_CERT_VERIFY=false`. Pocket ID locks those fields in its admin UI. `SMTP_FROM` is the bare address; Pocket ID sends under its app name.

Managed SMTP never inherits credentials from Pocket ID's saved settings. If the selected settings become unavailable, the package sets `SMTP_ENABLED=false` without changing the selection. **Disabled** passes no SMTP overrides and leaves SMTP to Pocket ID's admin UI, including relays that do not need authentication. A blank Custom password keeps the saved password only for the same host, port, connection security, and username. The action never sends the saved password in the form. Saving restarts the service if it is running. No output.

**Register an App** (hidden) — another service raises this task with its client ID, registration key, name, sign-in secret, callback and logout URLs, launch URL, PKCE requirement, its own groups, the shared groups it admits, an optional SVG logo, and optional SCIM endpoint and token. The task fixes its client ID and registration key when the form opens. The action creates a client with an ownership marker in its Pocket ID Notes. An update needs the registration key that matches the marker on that client. It cannot adopt a manually created client, including one created after the original client was deleted. Keep the marker when editing Notes. A new or changed callback or logout URL list can have at most 1,000 distinct entries; the action drops duplicates and refuses a longer list before it changes anything. An unchanged saved list with more than 1,000 entries is left out of the update, even if it contains duplicates. The service can supply an SVG document up to 64 KiB. The action only uploads it if Pocket ID reports neither a light nor a dark logo. Settings outside the form, such as token lifetimes and claim mappings, are preserved.

A blank sign-in secret removes stored client secrets and makes the client public, which always requires PKCE. A supplied secret replaces the client's secrets, even if the value is unchanged. An app's own groups are named `<package id>--<name>` and shown as `<app name>: <display name>`, and are created if missing; a shared group is admitted by its name and must already exist, or registration fails. Only members of these groups may sign in; with none, every user may sign in.

When admission changes, the action detaches an existing SCIM provider before changing access. It attaches the requested provider after saving the new policy, retaining an administrator's pause or users-only setting across retries. A certificate exception is retained only for the same endpoint. If the update stops before reattachment, rerun the task to resume provisioning. Leaving out the endpoint and token removes provisioning. The action reports a paused or incomplete first sync; Pocket ID retries enabled providers on its own schedule. Available only while Pocket ID runs.

**Unregister an App** (hidden) — a dependent runs it directly (`access: 'dependent'`) when it is uninstalled, with its registration key. The client ID comes from the calling service, never from the input. The action deletes an owned client, and Pocket ID cascades deletion to its SCIM provider. A mismatched key is refused. Groups and their members are kept. If Pocket ID is stopped when the dependent is uninstalled, the client stays; the Notes marker identifies it in the admin UI.

---

## Tasks

The service can be held on one critical task and prompts one important task.

| Task                  | Severity  | Raised when                                                                                                                                           | Cleared by                                                                                           |
| --------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Set Primary URL**   | critical  | `APP_URL` is empty (fresh install), or is no longer one of the interface's HTTPS domain URLs — re-evaluated whenever the interface's addresses change | Running the action, or re-adding the stored domain to the interface. Returns if it is removed again. |
| **Create Login Link** | important | Install                                                                                                                                               | Running the action. Does not return.                                                                 |

A dependent registers as client ID `startos-<its package id>` (`appClientId`), unique on the server, and generates and saves a random `registrationKey` in its own private store (`utils.getDefaultString({ charset: '0-9,a-f', len: 64 })`). It reuses the key when updating the client, including when rotating the sign-in secret or switching to a public client.

The dependent passes `registerAppTask(sdk.manifest.id, request)` to `sdk.action.createTask`. The request does not supply a client ID; the helper derives it from the manifest ID for both the form and the one-shot task match. The dependent records the last request it raised rather than raising an unchanged request on every init.

On uninstall (uninit with target `null`), the dependent calls `tryUnregisterApp(effects, registrationKey)` if it has a key. Cleanup failure is logged without aborting uninstall. The dependent clears its saved last-request record even if it keeps its data, so reinstalling can request registration again.

A restore onto a server that lacks the backed-up primary domain raises **Set Primary URL**; re-adding the same domain clears it without running the action and keeps existing passkeys valid.

---

## Health Checks

| Check         | Probes                                                | Grace period |
| ------------- | ----------------------------------------------------- | ------------ |
| Web Interface | Successful HTTP response from `/healthz` on port 1411 | 30s          |

On service startup, the temporary server waits for any database upgrade and creates the admin if needed before the primary daemon starts. `Creating the admin account failed` means Pocket ID rejected that request; the log line carries Pocket ID's error.

**Web Interface** failing past the grace period means Pocket ID is not serving requests; check the service logs. The next Pocket ID process after a crash can wait up to 90 seconds for the crashed instance to expire, logging `Waiting for another instance of Pocket ID to stop`. If the primary daemon restarts automatically, the setup does not run again and the check can report a failure during this wait.

---

## Backups and Restore

The `main` volume is copied wholesale, so a backup contains both SQLite databases, Pocket ID's key material and `store.json`, including `ENCRYPTION_KEY`. The cache is outside the backup and rebuilds as needed. A restored instance needs its primary domain on the interface; see [Tasks](#tasks). If the restored database needs a major upgrade, the first start also needs access to GitHub to download the upgrade tool.

---

## Limitations and Differences

1. **SQLite only.** Upstream also supports PostgreSQL; this package runs the embedded SQLite database.
2. **No GeoIP.** `MAXMIND_LICENSE_KEY` is not exposed, so audit-log location lookups are off.
3. **The primary URL must be an HTTPS domain.** `.local`, IP and Tor addresses cannot be chosen.
4. **One domain move at a time.** Changing the primary URL to a third domain is refused until the current move is finished.
5. **No `/setup` wizard.** The package creates the first admin (`admin`, with a placeholder email) on first start; sign in with **Create Login Link**.
6. **Anonymous analytics are off.** `ANALYTICS_DISABLED=true` stops the instance heartbeat upstream sends by default.
7. **No in-app update notice.** `VERSION_CHECK_DISABLED=true` stops Pocket ID from asking GitHub for its latest release; updates come through StartOS.
8. **Plain HTTP callbacks are limited to loopback.** `ALLOW_INSECURE_CALLBACK_URLS` is not exposed.

---

## Quick Reference for AI Consumers

```yaml
package_id: pocket-id
images:
  pocket-id: ghcr.io/pocket-id/pocket-id
  sqlite: Dockerfile.sqlite
architectures: [x86_64, aarch64]
subcontainers:
  [pocket-id-sub, pocket-id-bootstrap, create-login-link, list-admins]
volumes:
  main: /app/data
file_models:
  - store.json
startos_managed_env_vars:
  - APP_URL
  - PREVIOUS_APP_URL
  - ENCRYPTION_KEY
  - STATIC_API_KEY
  - TRUST_PROXY
  - ANALYTICS_DISABLED
  - VERSION_CHECK_DISABLED
  - SMTP_* (when Configure SMTP is not disabled)
dependencies: none
interfaces:
  http: { type: ui, port: 1411 }
actions:
  - set-primary-url
  - finish-domain-move
  - create-login-link
  - manage-smtp
  - register-app (hidden)
  - unregister-app (hidden, dependents only)
tasks:
  - { action: set-primary-url, severity: critical }
  - { action: create-login-link, severity: important }
oneshots:
  - chown
  - create-admin
health_checks:
  - primary
```
