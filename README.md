<img src="assets/icon.svg" width="64" height="64" alt="">

# PromptBuilder

A web app for teachers and students to build good AI prompts. You choose a year group and the
app finds the course we teach to that year. You then choose a unit and topic from the exam
specification and pick a tool, such as hinge questions, a Do Now or "Test me". The prompt it
builds is ready to open in Microsoft 365 Copilot Chat, ChatGPT or Gemini.

It is a static site with no backend, no accounts and no API keys. Prompts are built from templates
in the browser.

- Live: <https://prompts.mrhall.dev> (Cloudflare tunnel to `promptbuilder` on hal, port 8095)
- Staging: `http://192.168.1.101:8094` on the LAN, or `http://100.99.6.4:8094` over Tailscale

## Status

**Stage 1 (walking skeleton).** A placeholder home page, the build pipeline, the Docker image and
both Unraid containers. There is also a temporary launcher test page at `/spike/launchers.html`.
The full specification and the staged build plan are in [`plans/`](plans/README.md).

## Developing

Needs Node 24 (see `.nvmrc`).

```sh
npm ci
npm run dev          # http://localhost:5173
```

| Script             | What it does                                                                                                                                              |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`      | Dev server with hot reload                                                                                                                                |
| `npm run build`    | Type-check, then build to `dist/` (also writes `dist/health.json`)                                                                                        |
| `npm run preview`  | Serve `dist/` with the same security headers as production                                                                                                |
| `npm run check`    | Lint, formatting, type-check and unit tests                                                                                                               |
| `npm test`         | Unit tests (Vitest)                                                                                                                                       |
| `npm run test:e2e` | Browser tests on desktop and mobile Chrome, with axe accessibility checks (Playwright). Needs `npm run build` and `npx playwright install chromium` first |
| `npm run format`   | Format everything with Prettier                                                                                                                           |

To see the staging banner locally, run `APP_ENV=staging npm run dev`.

## How it is built and released

Two GitHub Actions workflows run on every push to `main` and on every pull request:

- **CI** (`.github/workflows/ci.yml`): lint, formatting, type-check, unit tests, build and browser
  tests.
- **Docker image** (`.github/workflows/docker.yml`): builds the image, starts it as production
  and as staging, and checks both with `scripts/check-container.sh` (health, version, headers,
  caching, deep links). It then pushes to `ghcr.io/mrhallksc/promptbuilder`:

| Event          | Tags pushed                 | Used by                             |
| -------------- | --------------------------- | ----------------------------------- |
| Push to `main` | `:staging`, `:sha-<commit>` | `promptbuilder-staging` (port 8094) |
| Tag `vX.Y.Z`   | `:latest`, `:X.Y.Z`         | `promptbuilder` (port 8095, live)   |
| Pull request   | nothing                     |                                     |

To release:

1. Check the change on staging: in Unraid's Docker tab, choose **Check for updates**, then update
   `promptbuilder-staging`.
2. Update `VERSION` (for example `0.2.0`), commit and push.
3. Tag the release. The tag must match `VERSION` or the workflow stops:
   `git tag v0.2.0 && git push origin v0.2.0`
4. When the workflow is green, update `promptbuilder` in the Docker tab.

The footer and `/health` both show the version and commit, so you can confirm what is running:

```sh
curl http://192.168.1.101:8095/health   # {"status":"ok","version":"0.2.0","commit":"abc1234"}
```

If `/health` still shows the old version after an update, switch on **Advanced View** on the Docker
tab and use **force update** on the container. On 18 Dec 2026 a normal update left staging on the
old image and a force update fixed it.

## Running on hal (Unraid)

Two containers from the same image, created in the Docker tab. They have no volumes, because the
app stores nothing. The templates are in [`unraid/`](unraid/).

| Setting      | `promptbuilder` (live)                                                    | `promptbuilder-staging`                   |
| ------------ | ------------------------------------------------------------------------- | ----------------------------------------- |
| Repository   | `ghcr.io/mrhallksc/promptbuilder:latest`                                  | `ghcr.io/mrhallksc/promptbuilder:staging` |
| Network      | bridge                                                                    | bridge                                    |
| Port         | host 8095 → container 8080                                                | host 8094 → container 8080                |
| `APP_ENV`    | `production`                                                              | `staging`                                 |
| `TZ`         | `Europe/London`                                                           | `Europe/London`                           |
| Autostart    | On                                                                        | On                                        |
| Public route | `prompts.mrhall.dev` → `http://192.168.1.101:8095` on the existing tunnel | none (LAN and Tailscale only)             |

To use a template, copy it to `/boot/config/plugins/dockerMan/templates-user/` as
`my-promptbuilder.xml` or `my-promptbuilder-staging.xml`. Then go to **Add Container** and pick it
from the template list. You can also enter the settings above by hand.

The container runs nginx as a non-root user on port 8080. `GET /health` returns 200 with the
version and commit, and Docker's health check uses it.

After a deployment, check in this order:

1. The container logs are clean.
2. `curl http://192.168.1.101:8095/health` from the LAN.
3. <https://prompts.mrhall.dev/health>.
4. Restart the container and check `/health` again.

`scripts/check-container.sh` runs the full set of checks against any address, for example
`scripts/check-container.sh http://192.168.1.101:8094 0.0.1 abc1234 staging`.

See [plans/05-technical-architecture.md](plans/05-technical-architecture.md) §8–9 for the details.
