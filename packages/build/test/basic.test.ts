import { build, defaultClientConditions } from 'vite'
import type { Plugin, UserConfig } from 'vite'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import type { BuildOptions } from '../src/base'
import buildPlugin from '../src/base'

const cases = [
  {
    name: 'default export',
    entry: './src/server.ts',
    output: 'index.js',
  },
  {
    name: 'with fetch export',
    entry: './src/server-fetch.ts',
    output: 'server-fetch.js',
  },
]

describe.each(cases)('Build Plugin - $name', ({ entry, output }) => {
  const testDir = './test/mocks/app'
  const outputFile = `${testDir}/dist/${output}`

  afterAll(() => {
    rmSync(`${testDir}/dist`, { recursive: true, force: true })
  })

  it('Should build the project correctly with the plugin', async () => {
    await build({
      root: testDir,
      plugins: [
        buildPlugin({
          entry,
          output,
        }),
      ],
    })

    expect(existsSync(outputFile)).toBe(true)

    const outputContent = readFileSync(outputFile, 'utf-8')
    expect(outputContent).toContain('Hello World')
  })

  it('Should return correct responses from the output file', async () => {
    const module = await import(outputFile)
    const app = module.default

    let res = await app.request('/')
    expect(res.status).toBe(200)

    res = await app.request('/not-found')
    expect(res.status).toBe(404)
  })
})

describe('Build Plugin - preset option', () => {
  const testDir = './test/mocks/app'
  const outputFile = `${testDir}/dist/index.js`

  afterAll(() => {
    rmSync(`${testDir}/dist`, { recursive: true, force: true })
  })

  it('Should build the project with the correct preset', async () => {
    await build({
      root: testDir,
      plugins: [
        buildPlugin({
          entry: './src/server-tiny.ts',
          output: 'index.js',
          preset: 'hono/tiny',
        }),
      ],
    })

    expect(existsSync(outputFile)).toBe(true)

    const outputContent = readFileSync(outputFile, 'utf-8')
    expect(outputContent).not.toContain('RegExpRouter')
    expect(outputContent).not.toContain('TrieRouter')
    expect(outputContent).toContain('PatternRouter')
  })
})

describe('Build Plugin - external option', () => {
  const testDir = './test/mocks/app'
  const outputFile = `${testDir}/dist/index.js`

  afterAll(() => {
    rmSync(`${testDir}/dist`, { recursive: true, force: true })
  })

  it('Should preserve external imports in the output instead of bundling them', async () => {
    await build({
      root: testDir,
      plugins: [
        buildPlugin({
          entry: './src/server-external.ts',
          output: 'index.js',
          external: ['@hono/node-server'],
          minify: false,
        }),
      ],
    })

    expect(existsSync(outputFile)).toBe(true)

    const outputContent = readFileSync(outputFile, 'utf-8')
    expect(outputContent).toContain('@hono/node-server')
  })
})

describe('Build Plugin - package conditions', () => {
  const testDir = './test/mocks/app-conditions'

  // Fills in the default conditions like `@sveltejs/vite-plugin-svelte`
  const frameworkPlugin: Plugin = {
    name: 'framework',
    configEnvironment(_name, config) {
      config.resolve ??= {}
      config.resolve.conditions ??= [...defaultClientConditions]
    },
  }

  const cases: { name: string; entry: string; config?: UserConfig; options?: BuildOptions }[] = [
    { name: 'webworker target', entry: 'worker' },
    {
      name: 'webworker target and framework plugin',
      entry: 'worker',
      config: { plugins: [frameworkPlugin] },
    },
    {
      name: 'conditions in the Vite config',
      entry: 'browser',
      config: { ssr: { resolve: { conditions: ['browser'] } } },
    },
    { name: 'node target', entry: 'default', options: { ssrTarget: 'node' } },
  ]

  afterEach(() => {
    rmSync(`${testDir}/dist`, { recursive: true, force: true })
  })

  it.each(cases)('Should use the $entry entry - $name', async ({ entry, config, options }) => {
    await build({
      ...config,
      root: testDir,
      plugins: [
        ...(config?.plugins ?? []),
        buildPlugin({ entry: './src/server.ts', minify: false, ...options }),
      ],
    })

    expect(readFileSync(`${testDir}/dist/index.js`, 'utf-8')).toContain(`${entry} entry`)
  })
})
