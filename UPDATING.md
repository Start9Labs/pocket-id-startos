# Updating the upstream version

Upstream is the prebuilt image `ghcr.io/pocket-id/pocket-id`, pinned by release tag.

## Determining the upstream version

The pin is `dockerVersion` in `startos/manifest/index.ts`. The latest release:

```sh
gh release view -R pocket-id/pocket-id --json tagName -q .tagName
```

Confirm the tag's image index carries both `linux/amd64` and `linux/arm64` before bumping.

## Applying the bump

1. Set `dockerVersion` in `startos/manifest/index.ts` to the new tag, keeping its `v` prefix.
2. Read the upstream release notes for new required environment variables; `startos/main.ts` passes the daemon's environment.
3. Verify that `pocket-id.db` still has a `users` table with `id`, `username`, `email`, `is_admin` and `disabled`, and that username and email are each unique. **Create Login Link** depends on `one-time-access-token` matching a single account across both columns.
4. Check the validation rules on `callbackURLs` and `logoutCallbackURLs` in `ClientUpdateDto` against `callbackUrlsForWrite` in `startos/actions/registerApp.ts`.
5. Check the rules for `PREVIOUS_APP_URL` in `validatePreviousAppURL` (`backend/internal/common/env_config.go`) against `previousUrlFor` in `startos/primaryUrl.ts`. A value Pocket ID rejects stops it from starting.
6. Verify `assignRPID` (`backend/internal/webauthn/domain_move.go`) still runs before `/healthz` succeeds. The loopback bootstrap needs this ordering to preserve the domain of old passkeys when users upgrade through 3.6.0.
