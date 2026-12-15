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
3. Check that `backend/internal/model/user.go` at the new tag still has `Username`, `Email`, `IsAdmin` and `Disabled`, and that the database is still `pocket-id.db`: **Create Login Link** queries the `users` table directly.
