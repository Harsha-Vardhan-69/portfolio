# CI/CD and release flow

## Branch flow

1. Create a `feature/*` branch from `dev`.
2. Open a pull request to `dev`. GitHub Actions verifies linting, unit tests, the production build, browser tests, and the Docker build.
3. Merge to `dev` only after those checks pass. Vercel deploys this branch as the non-production Preview environment.
4. Open a pull request from `dev` to `main`. The same checks run again.
5. Merge to `main` to deploy production through Vercel.

Direct pushes to `dev` and `main` are discouraged. The CI workflow still runs on them so Vercel deployments have a matching verification record.

## One-time Vercel settings

In the Vercel project settings:

- Connect the GitHub repository.
- Set **Production Branch** to `main`.
- Do not ignore the `dev` branch; it will create Preview deployments automatically.
- Add environment variables separately for **Preview** and **Production**. In particular, set `FORMSPREE_FORM_ID` to the appropriate value for each environment.

Vercel handles deployment directly through its Git integration. The GitHub Actions workflow intentionally does not require `VERCEL_TOKEN`, `VERCEL_ORG_ID`, or `VERCEL_PROJECT_ID`.

## One-time GitHub settings

In each branch protection rule for `dev` and `main`:

- Require a pull request before merging.
- Require the `Lint, test, and build`, `Browser tests`, and `Build container image` checks to pass.
- Require at least one approving review for `main`.
- Disable force pushes and branch deletion.

## Docker local run

Build and run the production-like image:

```powershell
docker build --tag portfolio:local .
docker run --rm --publish 3000:3000 --env-file .env.local portfolio:local
```

Open `http://localhost:3000`. Docker is used to validate the production artifact; use `npm run dev` for normal development.
