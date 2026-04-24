# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun dev          # Dev server — HTTPS on https://silverwings.dev:3010 (requires certs/)
bun build        # Production build
bun lint         # Biome linter
bun format       # Biome formatter + import organization + Tailwind class sorting
bun fix    # Ultracite/Biome check with auto-fix
bun check # ultracite check
bun generate:presets  # Regenerate /src/lib/preferences/theme.ts from CSS preset files
bun audit        # Security audit (high severity)
```

No test suite is configured. Dev uses local TLS certs at `./certs/silverwings.dev-key.pem` and `./certs/silverwings.dev.pem`.

**Pre-commit hook:** Lefthook runs `ultracite fix` automatically on `*.{js,jsx,ts,tsx,json,css}` before each commit and re-stages fixed files.

## Architecture

### Route groups

```
src/app/
├── (main)/          # Authenticated dashboard shell — has sidebar + navbar layout
│   ├── dashboard/   # Feature dashboards (default, crm, finance, analytics, productivity)
│   └── auth/        # Auth UI pages (no real backend)
└── (external)/      # Public-facing pages
```

`/dashboard` redirects to `/dashboard/default` via `next.config.mjs`. Each dashboard route has a `_components/` folder for its own colocated components — this is intentional and preferred over shared components.

### Preferences system

User UI preferences (theme, layout, sidebar) flow through three layers:

1. **`/src/lib/preferences/`** — pure types, defaults, and per-key storage strategy (`client-cookie | server-cookie | local-storage`)
2. **`/src/stores/preferences/preferences-store.ts`** — Zustand store with 8 preference keys; `preferences-provider.tsx` hydrates it from cookies on mount
3. **`/src/server/server-actions.ts`** — Server Actions (`getPreference`, `setValueToCookie`) used by layouts to read preferences server-side

**SSR flash prevention:** `src/scripts/theme-boot.tsx` inlines a script in `<head>` that reads cookies and sets `data-*` attributes on `<html>` before hydration. Layout-critical preferences (`sidebarVariant`, `sidebarCollapsible`) must use cookies (not localStorage) so the server can read them.

**Adding a new preference:** update `preferences-config.ts` (type + default + storage strategy), the Zustand store, and the boot script.

### Theme presets

CSS preset files live in `src/styles/presets/` (OKLch color tokens). Run `bun generate:presets` after editing them — the script regenerates `src/lib/preferences/theme.ts` with updated metadata. Do not hand-edit `theme.ts` for preset values.

### UI components

`src/components/ui/` contains 57 Shadcn/UI components. These are treated as vendored code — Biome skips linting them. Prefer composing from these primitives rather than adding new external component libraries.

### Utilities

- `cn()` — class merge helper (clsx + tailwind-merge), in `src/lib/utils.ts`
- `@/*` alias maps to `src/*`
- `formatCurrency()` and `getInitials()` also live in `src/lib/utils.ts`

### Tooling notes

- **Biome** is the single source of truth for linting and formatting (no ESLint, no Prettier)
- **Ultracite** extends Biome with Next.js/React-specific rules and handles import ordering
- **React Compiler** is enabled — avoid manual `useMemo`/`useCallback` unless profiling shows a need
- `console.*` calls are stripped from production builds (`removeConsole` in `next.config.mjs`)
- All dependency versions are pinned exactly (`exact = true` in `bunfig.toml`)
