---
'@hono/vite-build': minor
---

feat(build): use `@hono/deno` in the Deno adapter and `getRequestListener` in the Vercel adapter

- Deno: the built entry imports `serveStatic` from `@hono/deno` instead of `hono/deno`, which is removed in Hono v5. Install `@hono/deno`. It works with `hono` 4.13.9 or later.
- Vercel: the built entry uses `getRequestListener` from `@hono/node-server` instead of `handle` from `@hono/node-server/vercel`, which is removed in `@hono/node-server` v2. It works with both v1 and v2.
