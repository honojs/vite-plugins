import { version as viteVersion } from 'vite'
import type { ConfigEnv, Plugin, ResolvedConfig, UserConfig } from 'vite'
import { builtinModules } from 'module'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { getEntryContent } from './entry/index.js'
import type { GetEntryContentOptions } from './entry/index.js'

export type BuildOptions = {
  /**
   * @default ['src/index.ts', './src/index.tsx', './app/server.ts']
   */
  entry?: string | string[]
  /**
   * @default './dist'
   */
  output?: string
  outputDir?: string
  external?: string[]
  /**
   * @default true
   */
  minify?: boolean
  emptyOutDir?: boolean
  apply?: ((this: void, config: UserConfig, env: ConfigEnv) => boolean) | undefined
  /**
   * @default 'webworker'
   */
  ssrTarget?: 'node' | 'webworker'
} & Omit<GetEntryContentOptions, 'entry'>

export const defaultOptions: Required<
  Omit<
    BuildOptions,
    'entryContentAfterHooks' | 'entryContentBeforeHooks' | 'entryContentDefaultExportHook'
  >
> = {
  entry: ['src/index.ts', './src/index.tsx', './app/server.ts'],
  output: 'index.js',
  outputDir: './dist',
  external: [],
  minify: true,
  emptyOutDir: false,
  apply: (_config, { command, mode }) => {
    if (command === 'build' && mode !== 'client') {
      return true
    }
    return false
  },
  staticPaths: [],
  preset: 'hono',
  ssrTarget: 'webworker',
}

type ConfigContext = {
  meta?: {
    viteVersion?: string
  }
}

export const getViteMajorVersion = (meta?: ConfigContext['meta']): number => {
  const version = meta?.viteVersion ?? viteVersion
  if (!version) {
    return 0
  }
  return Number.parseInt(version.split('.')[0], 10) || 0
}

const buildPlugin = (options: BuildOptions): Plugin => {
  const virtualEntryId = 'virtual:build-entry-module'
  const resolvedVirtualEntryId = '\0' + virtualEntryId
  let config: ResolvedConfig
  const output = options.output ?? defaultOptions.output
  const preset = options.preset ?? defaultOptions.preset

  return {
    name: '@hono/vite-build',
    applyToEnvironment(environment) {
      return environment.name === 'ssr'
    },
    configResolved: async (resolvedConfig) => {
      config = resolvedConfig
    },
    resolveId(id) {
      if (id === virtualEntryId) {
        return resolvedVirtualEntryId
      }
    },
    async load(id) {
      if (id === resolvedVirtualEntryId) {
        const envConfig = this.environment?.config ?? config
        const staticPaths: string[] = [...(options.staticPaths ?? [])]
        const direntPaths = []
        // Separate try/catch blocks: if publicDir is missing, outDir must still be read
        try {
          const publicDirPaths = readdirSync(resolve(envConfig.root, envConfig.publicDir), {
            withFileTypes: true,
          })
          direntPaths.push(...publicDirPaths)
        } catch {}
        try {
          const buildOutDirPaths = readdirSync(resolve(envConfig.root, envConfig.build.outDir), {
            withFileTypes: true,
          })
          direntPaths.push(...buildOutDirPaths)
        } catch {}

        const uniqueStaticPaths = new Set<string>()

        direntPaths.forEach((p) => {
          if (p.isDirectory()) {
            uniqueStaticPaths.add(`/${p.name}/*`)
          } else {
            if (p.name === output) {
              return
            }
            uniqueStaticPaths.add(`/${p.name}`)
          }
        })

        staticPaths.push(...Array.from(uniqueStaticPaths))

        const entry = options.entry ?? defaultOptions.entry
        return await getEntryContent({
          entry: Array.isArray(entry) ? entry : [entry],
          entryContentBeforeHooks: options.entryContentBeforeHooks,
          entryContentAfterHooks: options.entryContentAfterHooks,
          entryContentDefaultExportHook: options.entryContentDefaultExportHook,
          staticPaths,
          preset,
        })
      }
    },
    apply: options?.apply ?? defaultOptions.apply,
    config: async function (this: ConfigContext | void): Promise<UserConfig> {
      const ssrConfig = {
        external: options?.external ?? defaultOptions.external,
        noExternal: true as const,
        target: options?.ssrTarget ?? defaultOptions.ssrTarget,
      }
      const ssrBuildConfig = {
        outDir: options?.outputDir ?? defaultOptions.outputDir,
        emptyOutDir: options?.emptyOutDir ?? defaultOptions.emptyOutDir,
        minify: options?.minify ?? defaultOptions.minify,
        ssr: true,
        rollupOptions: {
          external: [
            ...builtinModules,
            /^node:/,
            ...(options?.external ?? defaultOptions.external),
          ],
          input: virtualEntryId,
          output: {
            entryFileNames: output,
          },
        },
      }

      if (getViteMajorVersion(this?.meta) >= 6) {
        return {
          ssr: ssrConfig,
          build: {
            ...(options?.outputDir ? { outDir: options.outputDir } : {}),
            ssr: true,
          },
          environments: {
            client: {
              build: {
                ssr: false,
              },
            },
            ssr: {
              build: ssrBuildConfig,
            },
          },
        }
      }

      return {
        ssr: ssrConfig,
        build: ssrBuildConfig,
      }
    },
  }
}

export default buildPlugin
