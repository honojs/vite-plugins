import type { Plugin, ResolvedConfig } from 'vite'
import { readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { BuildOptions } from '../../base.js'
import buildPlugin, { defaultOptions } from '../../base.js'

export type CloudflarePagesBuildOptions = BuildOptions

const WORKER_JS_NAME = '_worker.js'
const ROUTES_JSON_NAME = '_routes.json'

type StaticRoutes = { version: number; include: string[]; exclude: string[] }

const cloudflarePagesBuildPlugin = (pluginOptions?: CloudflarePagesBuildOptions): Plugin => {
  let config: ResolvedConfig
  const base = buildPlugin({
    ...pluginOptions,
    output: WORKER_JS_NAME,
  })

  return {
    ...base,
    configResolved: async (resolvedConfig) => {
      config = resolvedConfig
      if (typeof base.configResolved === 'function') {
        await base.configResolved.call(undefined as never, resolvedConfig)
      }
    },
    async writeBundle() {
      const envConfig = this.environment?.config ?? config
      const outDir = resolve(envConfig.root, envConfig.build.outDir)
      const paths = await readdir(outDir, {
        withFileTypes: true,
      })
      // If _routes.json already exists, don't create it
      if (paths.some((p) => p.name === ROUTES_JSON_NAME)) {
        return
      } else {
        const staticPaths: string[] = []
        paths.forEach((p) => {
          if (p.isDirectory()) {
            staticPaths.push(`/${p.name}/*`)
          } else {
            if (p.name === WORKER_JS_NAME) {
              return
            }
            staticPaths.push(`/${p.name}`)
          }
        })
        const staticRoutes: StaticRoutes = {
          version: 1,
          include: ['/*'],
          exclude: staticPaths,
        }
        const routesPath = resolve(
          envConfig.root,
          pluginOptions?.outputDir ?? defaultOptions.outputDir,
          '_routes.json'
        )
        await writeFile(routesPath, JSON.stringify(staticRoutes))
      }
    },
    name: '@hono/vite-build/cloudflare-pages',
  }
}

export default cloudflarePagesBuildPlugin
