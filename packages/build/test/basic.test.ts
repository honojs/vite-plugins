import { build, createBuilder } from 'vite'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import cloudflarePagesPlugin from '../src/adapter/cloudflare-pages'
import vercelBuildPlugin from '../src/adapter/vercel'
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

describe('Build Plugin - Environment API multi-environment build', () => {
  let tmpDir: string

  beforeEach(() => {
    tmpDir = path.resolve(
      __dirname,
      `./mocks/.tmp-env-api-${Date.now()}-${Math.random().toString(36).slice(2)}`
    )
    mkdirSync(path.join(tmpDir, 'src'), { recursive: true })
    writeFileSync(path.join(tmpDir, 'src/client.ts'), 'export const client = 1')
    writeFileSync(
      path.join(tmpDir, 'src/server.ts'),
      [
        'import { Hono } from "hono"',
        'const app = new Hono()',
        'app.get("/", (c) => c.text("Hello Env API"))',
        'export default app',
      ].join('\n')
    )
  })

  afterEach(() => {
    rmSync(tmpDir, { recursive: true, force: true })
  })

  it('Should build client and ssr environments together in a single buildApp()', async () => {
    const builder = await createBuilder(
      {
        root: tmpDir,
        configFile: false,
        logLevel: 'silent',
        builder: {},
        environments: {
          client: {
            build: {
              assetsDir: 'static',
              manifest: true,
              rollupOptions: {
                input: ['/src/client.ts'],
              },
            },
          },
        },
        plugins: [
          buildPlugin({
            entry: './src/server.ts',
            minify: false,
          }),
        ],
      },
      null
    )
    await builder.buildApp()

    const manifest = JSON.parse(
      readFileSync(path.join(tmpDir, 'dist/.vite/manifest.json'), 'utf-8')
    )
    expect(manifest['src/client.ts']?.file).toMatch(/^static\/client-.*\.js$/)
    expect(existsSync(path.join(tmpDir, 'dist', manifest['src/client.ts'].file))).toBe(true)

    const serverOutput = readFileSync(path.join(tmpDir, 'dist/index.js'), 'utf-8')
    expect(serverOutput).toContain('Hello Env API')
  })

  it('Should scope cloudflare-pages writeBundle to the ssr environment only', async () => {
    const builder = await createBuilder(
      {
        root: tmpDir,
        configFile: false,
        logLevel: 'silent',
        builder: {},
        environments: {
          client: {
            build: {
              assetsDir: 'static',
              manifest: true,
              rollupOptions: {
                input: ['/src/client.ts'],
              },
            },
          },
        },
        plugins: [
          cloudflarePagesPlugin({
            entry: './src/server.ts',
            minify: false,
          }),
        ],
      },
      null
    )
    await builder.buildApp()

    expect(existsSync(path.join(tmpDir, 'dist/_worker.js'))).toBe(true)
    const routes = JSON.parse(readFileSync(path.join(tmpDir, 'dist/_routes.json'), 'utf-8'))
    expect(routes.exclude).toContain('/static/*')
    expect(routes.exclude).not.toContain('/_worker.js')
  })

  it('Should keep client outDir isolated from .vercel/output in vercel adapter', async () => {
    const builder = await createBuilder(
      {
        root: tmpDir,
        configFile: false,
        logLevel: 'silent',
        builder: {},
        environments: {
          client: {
            build: {
              outDir: 'dist',
              assetsDir: 'static',
              manifest: true,
              rollupOptions: {
                input: ['/src/client.ts'],
              },
            },
          },
        },
        plugins: [
          vercelBuildPlugin({
            entry: './src/server.ts',
            minify: false,
          }),
        ],
      },
      null
    )
    await builder.buildApp()

    const manifest = JSON.parse(
      readFileSync(path.join(tmpDir, 'dist/.vite/manifest.json'), 'utf-8')
    )
    expect(manifest['src/client.ts']?.file).toMatch(/^static\/client-.*\.js$/)
    expect(existsSync(path.join(tmpDir, '.vercel/output/functions/__hono.func/index.js'))).toBe(
      true
    )
    expect(existsSync(path.join(tmpDir, '.vercel/output/config.json'))).toBe(true)
  })
})
