# Copilot / AI Agent Instructions for this repository

Purpose: quick, actionable guidance so an AI coding agent can be immediately productive in this Angular 20 monorepo.

Summary
- Monorepo with two primary projects: the application `weather-app` and the reusable library `weather-lib` (see `projects/`).
- Library is built with `ng-packagr` and consumed by the app via local build artifacts under `dist/weather-lib`.
- Uses **zoneless change detection** (`provideZonelessChangeDetection()` in `app.config.ts`) — this is Angular 20 default; do not introduce Angular zones.

Key workflows (explicit commands)
- Start app (simple): `npm run start` (runs `ng serve` for `weather-app`).
- Dev loop for local lib changes: 1) `npm run watch:lib` (build `weather-lib` in watch mode) then 2) `npm run start:app` (this script waits for `dist/weather-lib/fesm2022` before serving).
- Combined watcher: `npm run watch:all` (runs `watch:lib` + `start:app` in parallel).
- Build for release: `npm run build` (calls `ng build` — ensure `weather-lib` is built first in CI if needed).
- Unit tests (Karma): `npm run test` or `ng test` (see `angular.json` test target for `weather-app` and `weather-lib`).
- Playwright e2e: use `npx playwright test` (Playwright is available as a devDependency; e2e test files live under `tests/`).

Architecture and patterns to recognize
- **Standalone components**: all components are `standalone: true` and declare `imports` directly inside the `@Component` decorator (example: `projects/weather-lib/src/lib/weather-page/weather-page.ts`). Follow this pattern always; no `NgModule` is used.
- **Zoneless change detection**: do not use `ChangeDetectionStrategy.OnPush` or `ChangeDetectorRef`. Signals + zoneless detection handles reactivity automatically.
- **Angular Signals + httpResource**: code uses Angular Signals (`signal()`, `computed()`) and `httpResource()` for reactive HTTP data fetches (example: `projects/weather-lib/src/lib/starwars-page/starwars.service.ts`). The service returns an `httpResource` which automatically manages loading/error states; always prefer this pattern over manual subscriptions.
- **Lazy-loaded routes**: routes use lazy loading for components and child routes (see `app.routes.ts`). Use `loadComponent:` and `loadChildren:` for all new feature routes.
- **Angular Material**: Material components are imported directly (e.g., `MatButtonModule`, `MatFormFieldModule`). Form fields default to `appearance: 'outline'` per `app.config.ts`.
- **Library consumption**: the app consumes built library artifacts. Dev workflow relies on `wait-on dist/weather-lib/fesm2022` in `start:app`. Any change to library public API requires updating `projects/weather-lib/src/public-api.ts` and rebuilding.
- **SCSS and theming**: global styles include `@angular/material/prebuilt-themes/azure-blue.css` and the project uses SCSS mixins. See `projects/weather-app/src/app/scss/_mixins.scss` and the `stylePreprocessorOptions.includePaths` in `angular.json`.

Where to look first (quick pointers)
- App entry: `projects/weather-app/src/main.ts` (bootstrapping and `appConfig`).
- App root: `projects/weather-app/src/app/app.ts` and template `app.html`.
- Library components: `projects/weather-lib/src/lib/*` (e.g., `weather-page`, `weather-widget`, `starwars-page`).
- Library public API: `projects/weather-lib/src/public-api.ts` — update when adding exports.
- Build & scripts: `package.json` (watching, start:app, watch:all) and `angular.json` (targets and configurations).

Testing notes
- Unit tests use Karma (see `angular.json` test builder and `karma` devDependency). Test specs are colocated as `*.spec.ts` next to components in `projects/**/*/*.spec.ts`.
- Playwright is present for browser tests; e2e tests are in `tests/`. Run with `npx playwright test`.

Integration & external deps
- Star Wars data fetches use `https://swapi.py4e.com` in `StarwarsService` — network calls appear in example services.
- Library packaging: `ng-packagr` (configured via `angular.json` for `weather-lib`). CI must build the library before packaging/deploying the app.

Agent-editing rules (project-specific, non-optional)
1. **Always use standalone components** with `imports` array; never use `NgModule`.
2. **Never use Angular zones**: do not add `ChangeDetectionStrategy.OnPush`, `ChangeDetectorRef`, or `NgZone`. Zoneless detection + Signals handles everything.
3. **Preserve `standalone: true` and `imports` arrays** when editing/adding components. Every component must be standalone.
4. **For HTTP requests**: use `httpResource()` in services; return it to templates or calling code. Do not use `HttpClient.get()` directly.
5. If changing a public component/service in `weather-lib`, update `projects/weather-lib/src/public-api.ts` and ensure library build steps are run (`npm run watch:lib` or `ng build weather-lib`).
6. When editing styles, prefer the shared mixins under `projects/**/src/**/_mixins.scss` and respect `angular.json` includePaths.
7. Use existing scripting patterns: prefer `npm run watch:lib` + `npm run start:app` or `npm run watch:all` for local verification of cross-project changes.
8. Run unit tests for the affected project: `ng test --project=weather-lib` or `ng test --project=weather-app` as applicable.
9. When using Material components, import specific modules (e.g., `MatButtonModule`, not `MatModule`).

Examples (explicit)
- To add a new shared component: create `projects/weather-lib/src/lib/new-comp/new-comp.ts`, export it from `projects/weather-lib/src/public-api.ts`, then run `npm run watch:lib` and `npm run start:app` to verify in the app.
- To change a data fetch pattern: inspect `projects/weather-lib/src/lib/starwars-page/starwars.service.ts` for `httpResource` usage and mirror signal-based calling style.

If anything is unclear or you want this shortened/expanded for agents with different privileges (read-only vs. commit access), tell me which sections to adjust.
