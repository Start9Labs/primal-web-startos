# Updating the upstream version

Primal Web is built from the `primal-web-app/` git submodule (`https://github.com/PrimalHQ/primal-web-app.git`, branch `main`); the root `Dockerfile` runs `npm ci && npm run build` against the checked-out submodule. There is no `dockerTag` in the manifest — the image is built fresh from whatever commit the submodule points at.

Upstream does not cut GitHub Releases, and its git tags lag behind `main`. The StartOS package mirrors the `version` in `package.json` at the pinned commit. The commit subject can omit the version.

## Determining the upstream version

From the package root, check out the candidate and read its version from that exact commit:

```bash
git submodule update --init --remote --checkout -- primal-web-app &&
  git -C primal-web-app show HEAD:package.json | jq -er '.version'
```

## Applying the bump

Stage the checked-out commit's submodule pointer without fetching `main` again:

```bash
git add primal-web-app
```

## Temporary Stripe.js patch

The `Dockerfile` carries a `sed` patch that disables loading Stripe.js from `js.stripe.com` (Primal's hosted card-payment flow, not meaningful on a self-hosted instance). It switches the Premium page to `@stripe/stripe-js/pure` and gates the `loadStripe()` call behind `PRIMAL_ENABLE_STRIPE`, then sets `PRIMAL_ENABLE_STRIPE=false` in `.env`. The `grep` guard fails the build loudly if upstream moves the patched lines. Never relax it to get a build green: `@stripe/stripe-js`'s default entry injects the `js.stripe.com` loader as an import side effect, before `loadStripe()` is ever called, so an unpatched build phones home on every page load. Find the new anchor instead.

This mirrors upstream PR [PrimalHQ/primal-web-app#196](https://github.com/PrimalHQ/primal-web-app/pull/196). **When a bump pulls in that merged commit, delete the `sed` block from the `Dockerfile`** — the `PRIMAL_ENABLE_STRIPE=false` line then drives the upstream flag on its own. (If the PR is rejected/superseded, keep the patch but re-check the `sed` targets against the new source.)

## OAuth passkey patch

Check the retirement condition in [`patches/primal-passkey-origin.patch`](patches/primal-passkey-origin.patch) against the new upstream revision. Refresh the patch if it is still needed and the build no longer applies it.
