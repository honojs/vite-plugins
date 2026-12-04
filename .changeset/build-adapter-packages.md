---
'@hono/vite-build': minor
---

feat(build): use `@hono/bun` and `@hono/netlify` in the Bun and Netlify Functions adapters

The built entry imports `serveStatic` from `@hono/bun` and `handle` from `@hono/netlify` instead of `hono/bun` and `hono/netlify`, which are removed in Hono v5. Install the package for your adapter. Both packages work with `hono` 4.13.9 or later.
