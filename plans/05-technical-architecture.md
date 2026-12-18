# 05: Technical architecture

## 1. Overview

PromptBuilder is a **static single-page web app**. Everything it does (look up the specification, list units and topics, fill in prompt templates, build links) is deterministic. It can therefore run entirely in the browser from files built in advance. There is no backend, database, API key or user data.

```mermaid
flowchart LR
    subgraph device[User device]
      B[Browser<br/>PromptBuilder SPA]
    end
    subgraph Cloudflare
      CF[Edge: TLS, cache,<br/>optional Access]
      T[Cloudflare Tunnel]
    end
    subgraph unraid[Unraid server hal · 192.168.1.101]
      C[promptbuilder container<br/>nginx-unprivileged :8080<br/>host port 8095]
      CD[Unraid-Cloudflared-Tunnel<br/>existing connector]
    end
    subgraph ai[AI providers]
      CP[Microsoft Copilot]
      GP[ChatGPT]
      GM[Gemini]
    end
    GH[GitHub repo + Actions] -->|image| GHCR[(GitHub Container<br/>Registry)]
    GHCR -->|docker pull| C
    B -->|HTTPS| CF --> T --> CD --> C
    B -.->|new tab + clipboard| CP
    B -.-> GP
    B -.-> GM
```

### Why static, with no backend (decision D1)

| Benefit | Detail |
|---------|--------|
| Nothing to secure server-side | No secrets, database or user input stored |
| Nothing to back up | The Git repository is the only source of truth |
| Fast and cheap | Cloudflare caches the files; the container uses about 10 MB of RAM |
| Simple to run | One small, stateless container; restarts and updates are trivial |

A small backend can be added later without redesign, if we ever want usage counts, feedback buttons or a web content editor (section 12).

## 2. Technology choices

| Concern | Choice | Why | Alternatives |
|---------|--------|-----|--------------|
| Language | **TypeScript** | Type-safety across data, templates and UI | JavaScript |
| UI framework | **React** + **Vite** | Largest ecosystem; best accessible component and icon libraries; easy to find help | SvelteKit (static), Vue; see Q19 |
| Routing / URL state | **React Router** | Each step is a URL (deep links, Back button) | TanStack Router |
| Accessible components | **React Aria Components** | Keyboard and screen-reader support for select, checkbox tree, grid and toast built in | Radix UI |
| Styling | **Tailwind CSS** | Fast, consistent, small CSS output; easy dark mode | CSS Modules |
| Icons | **Phosphor Icons** (`@phosphor-icons/react`, MIT) | Closest open-source match to SF Symbols, with six weights (regular, fill, duotone…) | Lucide (ISC) |
| Templates | **Handlebars**, precompiled at build | Logic-light templates that non-developers can edit; partials and conditionals | Eta, Mustache |
| Schemas and validation | **zod** | One schema validates YAML at build and types the app | JSON Schema + Ajv |
| Content format | **YAML** (data) and **Markdown with front matter** (tools) | Readable and editable on GitHub | JSON |
| Unit and component tests | **Vitest** + React Testing Library | Fast, Vite-native | Jest |
| End-to-end tests | **Playwright** + `@axe-core/playwright` | Cross-browser (Chromium, WebKit for Safari), clipboard and pop-up testing, accessibility checks | Cypress |
| Lint and format | ESLint + Prettier | Standard | Biome |
| Web server | **nginx-unprivileged** (Alpine) | Tiny, well understood, runs as non-root on port 8080 | Caddy |
| CI/CD | **GitHub Actions** → **GHCR** | Same pattern as WhitePad (`ghcr.io/mrhallksc/whitepad`), already working on hal; the repository is on GitHub (`MrHallKSC/promptbuilder`) | Build on hal (§9.4) |

**SF Symbols note.** Apple's SF Symbols licence only allows use in designs for apps on Apple platforms, so they cannot be shipped in a website. Phosphor gives the same clean, rounded and weighted look under a permissive licence.

**AI provider logos.** Official logos from each provider's brand resources, stored in `public/brands/`, used unmodified only to label the "Open in…" buttons, as the brand guidelines allow.

## 3. Repository layout

```
promptbuilder/
├─ plans/                     ← these documents
├─ content/                   ← everything a non-developer might edit
│  ├─ site.yaml               ← school name, accent colour, lesson length, pedagogy text, feature flags
│  ├─ offerings.yaml          ← year → subject → specification (from the exam-entries list)
│  ├─ launchers.yaml          ← AI providers: URLs, modes, audiences
│  ├─ specs/                  ← one YAML per specification (aqa-7402.yaml, pearson-4bi1.yaml, …)
│  ├─ tools/
│  │  ├─ teacher/*.md         ← one file per teacher tool (front matter + template)
│  │  └─ student/*.md
│  └─ partials/*.md           ← shared prompt blocks (teacher-role, class-context, ground rules…)
├─ src/
│  ├─ app/                    ← routes and screens (Home, Class, Units, Topics, Tools, Prompt, Review, About)
│  ├─ components/             ← UI building blocks (ToolTile, TopicTree, SpecCard, LauncherButton…)
│  ├─ lib/
│  │  ├─ content/             ← zod schemas, loaders, types
│  │  ├─ prompt/              ← template engine wrapper, context builder, helpers
│  │  ├─ launchers/           ← URL building, clipboard, pop-up handling
│  │  └─ state/               ← URL ↔ selection state, local storage preferences
│  └─ generated/              ← build output from content/ (git-ignored)
├─ scripts/
│  ├─ build-content.ts        ← validate content, compile templates, emit JSON
│  ├─ validate-content.ts     ← CI and local check, readable error messages
│  ├─ coverage-report.ts      ← specs × review status
│  └─ spec-extract/           ← helpers to turn a specification PDF into a draft YAML
├─ tests/
│  ├─ unit/  ├─ content/  ├─ snapshots/  └─ e2e/
├─ public/brands/             ← provider logos
├─ docker/nginx.conf
├─ Dockerfile
├─ VERSION                    ← release version, as in WhitePad (shown in the footer and /health)
├─ unraid/promptbuilder.xml   ← Unraid Docker template (hal deploys with templates, not Compose)
└─ .github/workflows/ci.yml
```

## 4. Content pipeline

```mermaid
flowchart LR
    Y[content/*.yaml<br/>content/**/*.md] --> V[validate<br/>zod schemas + cross-checks]
    V -->|errors → build fails<br/>with file and line| X[✗]
    V --> C[compile<br/>Handlebars precompile,<br/>split specs per file]
    C --> G[src/generated/*.json]
    G --> B[Vite build<br/>specs lazy-loaded]
    B --> D[dist/]
```

- `offerings`, `tools` and `site` are bundled into the main app (small).
- Each specification becomes its own JSON chunk, loaded only when a subject is chosen, which keeps first load fast (NFR-01).
- Validation errors name the file, the path and what is wrong, e.g. `content/specs/aqa-7402.yaml › units[4].children[0].id: duplicate id "3-5-1"`.

## 5. Prompt engine

1. **Context builder**: turns the current selection (year, spec, tier, unit, topics, focus, school options) and the tool's option values into one context object (variables listed in 04 §2).
2. **Renderer**: runs the tool's precompiled Handlebars template with the shared partials. Helpers: `eq`, `gt`, `join`, `plural`, `list` (bulleted list), `topicList`, `ages`. Output is plain text with no HTML escaping.
3. **Post-processing**: collapses extra blank lines, trims, and counts characters.
4. **Strictness**: a missing variable throws an error in tests and development; in production it renders as empty. Matrix tests (section 10) make that case unreachable.

The editable prompt box keeps "generated" and "user-edited" states apart. Once the user types in it, option changes stop overwriting it until they choose **Reset to generated**.

## 6. Launchers: opening the prompt in an AI tool

### 6.1 What is known about pre-filled links (researched Dec 2026; to be verified in Stage 0)

| Provider | Pre-fill link | Status |
|----------|---------------|--------|
| ChatGPT | `https://chatgpt.com/?q=<prompt>` | Widely reported to work for normal chats. Undocumented by OpenAI. Reports differ on whether it auto-sends. |
| Microsoft Copilot (consumer) | `https://copilot.microsoft.com/?q=<prompt>` | Reported to have stopped filling the chat box in late 2025 (the query only shows at the top). Undocumented. |
| **Microsoft 365 Copilot Chat (free, school account): the school's tool** | none documented | No known pre-fill parameter, so it will almost certainly be copy-and-open |
| Gemini | `https://gemini.google.com/app?q=<prompt>` | Only works through third-party browser extensions; not supported by Google |

**Design consequence (decision D2):** every Open button **copies the prompt and opens the provider**, and **also** pre-fills where Stage 0 confirms it works. Behaviour is set in configuration, so if a provider changes, it is a one-line change with no code release.

### 6.2 Configuration

```yaml
# content/launchers.yaml (illustrative)
providers:
  - id: copilot
    name: Copilot
    badge: School account
    logo: brands/copilot.svg
    openUrl: https://m365.cloud.microsoft/chat    # Microsoft 365 Copilot Chat, free version (decided 18 Dec 2026); exact URL confirmed in Stage 0
    prefillUrl: null                              # set only if Stage 0 finds a working parameter
    maxUrlLength: 0
    audiences: [teacher, student]
    studentYears: [10, 11, 12, 13]
  - id: chatgpt
    name: ChatGPT
    logo: brands/chatgpt.svg
    openUrl: https://chatgpt.com/
    prefillUrl: https://chatgpt.com/?q={prompt}
    maxUrlLength: 8000                            # tuned in Stage 0
    audiences: [teacher]                          # add student if school policy allows (Q10)
  - id: gemini
    name: Gemini
    logo: brands/gemini.svg
    openUrl: https://gemini.google.com/app
    prefillUrl: null
    maxUrlLength: 0
    audiences: [teacher]                          # add student if school policy allows (Q10)
```

### 6.3 Click behaviour

1. Within the click handler (the same user gesture), start writing the prompt to the clipboard.
2. In the same gesture, open the provider in a new tab (`noopener`), using `prefillUrl` if it is set, the tool allows pre-fill (no paste box) and the encoded URL fits within `maxUrlLength`; otherwise `openUrl`.
3. Show a toast: "Prompt copied. If it isn't already there, paste it with Ctrl+V (⌘V)."
4. If the clipboard write fails (older browsers, permissions), try the older route: put the text in a hidden text box, select it and run the browser's Copy command (`document.execCommand('copy')`), still inside the click. If that fails too, show a dialog with the prompt text selected and "Press Ctrl+C to copy".

Browsers only offer the Clipboard API on secure pages (https or `localhost`). The live site is https through Cloudflare, but staging (`http://192.168.1.101:8094`) is plain http, so there only the fallback in step 4 can copy. This was found in the first Stage 0 test on 18 Dec 2026: every copy failed on staging until the launcher test page gained the fallback.

Stage 0 must check the order of steps 1 and 2 on iPad Safari. Safari can block pop-ups opened after an `await`, and can refuse clipboard writes once the page loses focus. Stage 0 must also check how links behave when the ChatGPT or Copilot **app** is installed on iPad or phone, because universal links may open the app and drop the pre-filled text. Finally, it must check **Microsoft 365 Copilot Chat's input length limit** when signed in with a school account. Every prompt has to fit, including paste-box tools such as *Improve my lesson plan*, so the app's maximum prompt length is set from this.

## 7. State, routing and storage

- **URL is the source of truth** for the journey (see the scheme in 02 §4). Search parameters are parsed with zod, and invalid values fall back to defaults rather than erroring.
- **Local storage** (device only, never sent anywhere): last role, year, subject and tier; favourite tools; recent prompts (selection set-ups only, no pasted text); dismissed banners.
- Pasted text is held only in memory and is never put into the URL or storage.

## 8. Container

**Dockerfile (described):**

- **Stage 1, build:** Node LTS (Alpine); `npm ci`; `npm run validate`; `npm run build`. The version (from `VERSION`) and Git SHA (build argument `GIT_SHA`, as in WhitePad) are shown in the footer and in `/health`.
- **Stage 2, runtime:** `nginxinc/nginx-unprivileged:alpine`; copy `dist/` and `docker/nginx.conf`; listens on `0.0.0.0:8080`, plain HTTP. `HEALTHCHECK` uses busybox `wget` against `/health`, so Unraid shows the container as healthy or unhealthy. Runs as non-root and holds no state, so no appdata volume is needed. Image about 25 MB.

**nginx config (described):**

- SPA fallback: unknown paths serve `index.html`. `GET /health` returns `200` with `{"status":"ok","version":"0.1.0","commit":"abc1234"}`, a file generated at build, matching WhitePad's `/health`.
- Caching: hashed `/assets/*` → `Cache-Control: public, max-age=31536000, immutable`; `index.html` → `no-cache`, so deploys take effect straight away through Cloudflare.
- gzip (Cloudflare adds Brotli at the edge).
- Security headers: strict `Content-Security-Policy` (self only, no inline scripts, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone and location off; `clipboard-write=(self)`). Cloudflare handles HSTS.
- Runtime setting: `APP_ENV` (default `production`) is read when the container starts, using the nginx image's built-in template substitution, and served at `/config.json`. The app shows a "Staging" banner when it is `staging`. No other runtime configuration and no secrets.
- Access log to stdout (visible in Unraid's container log).
- Forwarded headers: a static site doesn't act on them. If real visitor IPs are wanted in the log, nginx's `real_ip` module may trust `CF-Connecting-IP` **only** from the address the tunnel's connections arrive from (checked in Stage 1, likely the Docker bridge gateway). Otherwise it is left off.

## 9. Deployment: Unraid and Cloudflare

This follows Oliver's server brief (facts checked 10–13 December 2026) and WhitePad's working pattern. WhitePad is a **reference only**: its source, container and Cloudflare route are never changed.

### 9.1 Server facts that shape the design

| Fact | Consequence for PromptBuilder |
|------|-------------------------------|
| Server **hal**, Unraid 7.4.1, LAN `192.168.1.101`, Tailscale `100.99.6.4` | Origin is `http://192.168.1.101:<host-port>` |
| Containers are managed in the Unraid **Docker tab with templates**; Compose is not used | Ship an Unraid template (`unraid/promptbuilder.xml`) and a settings table; no `docker-compose.yml` |
| One existing tunnel connector, **`Unraid-Cloudflared-Tunnel`** (cloudflared 2026.12.0) | Add **one new public hostname route** to it. Never create a second tunnel or connector |
| Cloudflare terminates TLS | The container serves plain HTTP on 8080; no origin certificate |
| Host ports in use: 3773, 5216, 6789, 7777, 7878, 8000, 8085, 8096, 8388, 8888, 8989, 46495 | Proposed: **8095** (production) and **8094** (staging). Both gave no answer from the LAN on 18 Dec 2026; confirm on hal in Stage 0 |
| `appdata` and `code` shares are cache-only (no parity) | PromptBuilder holds no state; the **GitHub repository is the backup**, so push at the end of every session |
| Repository `MrHallKSC/promptbuilder` is private | GitHub Actions on a private repository uses the account's monthly free minutes, so keep CI lean. Work goes straight to `main`, so CI (including E2E) runs on every push to `main` as well as on pull requests: about 5 minutes per push across both workflows, well within the free allowance. E2E uses Chromium only until Stage 5 adds WebKit. The GHCR package is made public (§9.3) |
| WhitePad's `docker.yml` pushes to GHCR with `provenance: false` and `sbom: false` | Do the same: build attestations stop Unraid's *Check for updates* from reading the image ("not available") |
| Shell on hal is Oliver's own SSH session; T3-Code has the Docker CLI but no Docker socket | Every step on hal is written as an exact command for Oliver to run and paste back. Nothing ever prints the tunnel token |

### 9.2 Environments

| Environment | Container | Image tag | Host port → 8080 | Reached at | Updated when |
|-------------|-----------|-----------|------------------|------------|--------------|
| Local dev | n/a | n/a | n/a | Vite dev server in T3-Code | Always |
| Staging | `promptbuilder-staging` | `:staging` | **8094** | LAN `http://192.168.1.101:8094` and Tailscale `http://100.99.6.4:8094`; no public hostname by default (§9.5) | Every merge to `main` |
| Production | `promptbuilder` | `:latest` (+ `:X.Y.Z`) | **8095** | **`https://prompts.mrhall.dev`** via the tunnel | When a release tag `vX.Y.Z` is pushed |

**Difference from WhitePad.** WhitePad publishes `:latest` on every push to `main`. PromptBuilder will be used by the whole school, so a production release is a deliberate step (a version tag), and `main` feeds staging.

### 9.3 Unraid container settings (Docker tab → Add Container, or the template)

| Setting | Production | Staging |
|---------|-----------|---------|
| Name | `promptbuilder` | `promptbuilder-staging` |
| Repository | `ghcr.io/mrhallksc/promptbuilder:latest` | `ghcr.io/mrhallksc/promptbuilder:staging` |
| Network type | Bridge | Bridge |
| Port | Container `8080` → host `8095` | Container `8080` → host `8094` |
| Paths (volumes) | None: the app is stateless | None |
| Variables | None required (`TZ=Europe/London` optional) | `APP_ENV=staging` shows a "Staging" banner |
| Autostart | On | On |
| Restart | Unraid default with autostart (equivalent to `unless-stopped`) | Same |
| WebUI | `http://[IP]:[PORT:8080]/` | Same |

- **Updates:** Docker tab → *Check for updates* → *Apply update*.
- **Rollback:** edit the container, change the tag to the previous version (e.g. `:0.3.1`), *Apply*.
- **Template file:** `unraid/promptbuilder.xml` can be copied to `/boot/config/plugins/dockerMan/templates-user/` on hal so it appears under *Add Container → Template*. Filling in the form by hand works just as well.
- **Registry access:** the source repository `MrHallKSC/promptbuilder` is **private**, so the `ghcr.io/mrhallksc/promptbuilder` package will start private too. After the first push, set the **package** to public in its GitHub settings (Package settings → Change visibility). The repository stays private. This is safe because the image only holds the built website, which is public anyway; Unraid can then pull and check for updates without credentials. If GitHub refuses, run `docker login ghcr.io` on hal with a token that can only read packages, and check it survives a reboot.

### 9.4 Fallback: build the image on hal

If GHCR is ever unavailable, Oliver can build on hal and point the container at the local image (no automatic update checks):

```bash
cd /mnt/user/appdata/t3code/.t3/projects/promptbuilder   # repository path as seen from hal
docker build --build-arg GIT_SHA=$(git rev-parse HEAD) -t promptbuilder:local .
# then set the container's Repository to promptbuilder:local and Apply
```

### 9.5 Cloudflare

- **Production:** add **one public hostname** to the existing `Unraid-Cloudflared-Tunnel` tunnel: **`prompts.mrhall.dev`** → `http://192.168.1.101:8095` (hostname confirmed by Oliver on 18 Dec 2026). Adding the route in Stage 1 creates the DNS record.
- **Before adding it (Stage 0):** in the Zero Trust dashboard, check whether the tunnel's routes are managed there (public hostnames listed on the tunnel) or in a local config file, and note the existing hostnames so none is changed.
- **Never:** create a second tunnel or connector, edit WhitePad's or any other route, or copy or print the tunnel token. If the token appears in the container's settings, refer to it by name only.
- **TLS:** edge only; the tunnel carries the connection to plain HTTP on the origin.
- **Access:** **production is public** (decided, Q9), so no Cloudflare Access application covers its hostname. **Staging** stays on the LAN and Tailscale. If school-device testing needs a public staging URL, add `prompts-staging.mrhall.dev` protected by Cloudflare Access (one-time PIN to Oliver's email, well within the free 50 users).
- **Caching:** Cloudflare follows the origin headers (§8). Hashed assets are cached for a year; `index.html` is never cached, so updates show straight away.
- **No port forwarding:** the tunnel is the only public route (the home IP is dynamic).

### 9.6 Verifying a deployment (order from the server brief)

1. Container log is clean (Docker tab → container → Logs).
2. From the LAN: `curl -s http://192.168.1.101:8095/health` returns `200` with the expected version and commit.
3. The public `https://prompts.mrhall.dev/health` returns the same, and the home page loads on a phone and a school laptop.
4. Restart the container. It comes back healthy with the same version; there is no data to survive.

### 9.7 Source location and backup

- The repository is at `/home/t3code/.t3/projects/promptbuilder` inside T3-Code, which is `/mnt/user/appdata/t3code/.t3/projects/promptbuilder` on hal (cache-only, no parity).
- **GitHub (`MrHallKSC/promptbuilder`) is the backup.** Push at the end of every session. The images in GHCR can always be rebuilt from it.
- It stays there (decided 18 Dec 2026).

## 10. Testing strategy

| Layer | Tool | What it proves | Runs |
|-------|------|----------------|------|
| **Content validation** | zod + custom checks | Every YAML and Markdown file is valid; references resolve; all 52 entry codes are offered or explicitly excluded; Double Award has no separate-only content; icons exist | Every commit (CI) and pre-commit |
| **Unit** | Vitest | Context builder, template helpers, URL and state parsing, launcher URL building and length fallback | Every commit |
| **Render matrix** | Vitest | Every tool × every enabled specification × sample topics renders with no missing variables, within the length budget, and student prompts contain the ground rules | Every commit |
| **Golden snapshots** | Vitest snapshots | Exact prompt text for about 2 combinations per tool. Wording changes show up in code review | Every commit |
| **Component** | React Testing Library | Topic tree selection logic, options forms, edited-vs-generated prompt behaviour | Every commit |
| **End-to-end** | Playwright (Chromium from Stage 1; WebKit added in Stage 5; desktop and mobile sizes). `vite preview` sends the same security headers as nginx, so CSP violations fail the tests | Full teacher and student journeys, deep-link reload, Back button, copy to clipboard, the Open button opens the expected URL | Every push to `main` and every PR |
| **Accessibility** | axe via Playwright; keyboard-only journey test | No serious or critical violations; whole journey usable by keyboard | Every push to `main` and every PR |
| **Container smoke** | `scripts/check-container.sh` in the Docker workflow (modelled on WhitePad's `test-image` job) | The image is started twice, as production and as staging. Each must report healthy; `/health` reports the right version and commit; `/config.json` reports the environment; `/` 200; deep link returns index; security headers on pages and assets; caching rules; missing assets 404 | Every PR, `main` and tags |
| **Performance** | Lighthouse CI (Stage 9) | Performance and accessibility scores ≥ 90 | `main` |
| **Manual: launcher matrix** | Checklist | Each provider × device or browser × account type behaves as configured | Stage 0, Stage 5, before launch, then each term |
| **Manual: prompt quality** | Rubric (04 §8) | Real AI output is accurate, well pitched and useful | Stages 4, 6, 7, then on every prompt change |

## 11. Security and privacy

- Static files only. No forms post to the server; no cookies (unless Cloudflare Access is used).
- No third-party scripts or fonts in v1. CSP enforces this.
- External links use `noopener`.
- Dependabot for npm, the Docker base image and Actions. A Trivy image scan in CI fails on critical vulnerabilities.
- The container runs as non-root with no secrets inside.
- Users are warned against pasting personal data; pasted text never leaves the browser except via the user's own clipboard.
- A privacy note on the About page says what is stored (device preferences only) and what is not.

## 12. Extension points (not in v1)

| Extension | How it fits |
|-----------|-------------|
| Usage stats and thumbs-up/down feedback | A small API (e.g. Hono + SQLite) in a second container at `/api`, the app's first state. Its data goes in `/mnt/user/appdata/promptbuilder`, and since appdata is cache-only it needs a backup plan |
| Web-based content editing for heads of department | A Git-based CMS (Sveltia CMS or Decap CMS) editing `content/` through GitHub; every change still goes through CI |
| Real YouTube search results | YouTube Data API through the small API (the key stays server-side) |
| KS3 | Specifications with `board: School`; no code change |
| More AI providers (e.g. Claude) | One entry in `launchers.yaml` |
