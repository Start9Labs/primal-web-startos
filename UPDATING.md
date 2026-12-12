# Updating the upstream version

Primal Web is built from the `primal-web-app/` git submodule (`https://github.com/PrimalHQ/primal-web-app.git`, branch `main`); the root `Dockerfile` runs `npm ci && npm run build` against the checked-out submodule. There is no `dockerTag` in the manifest — the image is built fresh from whatever commit the submodule points at.

Upstream does **not** cut GitHub Releases, and the git tags lag far behind `main` (latest tag `v0.77.19` is ancient; current `main` is in the 3.x series). The de-facto version is the `version` field of `package.json` on `main` (e.g. `3.0.134`), which is what we mirror into the package's StartOS version. Release commits usually carry that version as their subject, but fixes can land after the version bump under a plain subject.

## Determining the upstream version

- **Primal Web app** ([PrimalHQ/primal-web-app](https://github.com/PrimalHQ/primal-web-app)) — read `package.json`'s `version` on `main`:

  ```bash
  gh api 'repos/PrimalHQ/primal-web-app/contents/package.json?ref=main' \
    --jq '.content' | base64 -d | jq -r .version
  ```

  Pin lives in the `primal-web-app/` git submodule (the recorded commit SHA in the superproject tree).

## Applying the bump

- **Primal Web app** — fast-forward the submodule to upstream `main` HEAD and stage the new pointer:

  ```bash
  cd primal-web-app && git fetch origin && git checkout origin/main
  cd .. && git add primal-web-app
  ```

## Temporary Stripe.js patch

The `Dockerfile` carries a `sed` patch that disables loading Stripe.js from `js.stripe.com` (Primal's hosted card-payment flow, not meaningful on a self-hosted instance). It switches the Premium page to `@stripe/stripe-js/pure` and gates the `loadStripe()` call behind `PRIMAL_ENABLE_STRIPE`, then sets `PRIMAL_ENABLE_STRIPE=false` in `.env`. The `grep` guard fails the build loudly if upstream moves the patched lines. Never relax it to get a build green: `@stripe/stripe-js`'s default entry injects the `js.stripe.com` loader as an import side effect, before `loadStripe()` is ever called, so an unpatched build phones home on every page load. Find the new anchor instead.

This mirrors upstream PR [PrimalHQ/primal-web-app#196](https://github.com/PrimalHQ/primal-web-app/pull/196). **When a bump pulls in that merged commit, delete the `sed` block from the `Dockerfile`** — the `PRIMAL_ENABLE_STRIPE=false` line then drives the upstream flag on its own. (If the PR is rejected/superseded, keep the patch but re-check the `sed` targets against the new source.)

## OAuth passkey patch

Check the retirement condition in [`patches/primal-passkey-origin.patch`](patches/primal-passkey-origin.patch) against the new upstream revision. Refresh the patch if it is still needed and the build no longer applies it.
