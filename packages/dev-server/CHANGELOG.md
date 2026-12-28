# @hono/vite-dev-server

## 0.27.0

### Minor Changes

- [#385](https://github.com/honojs/vite-plugins/pull/385) [`4f5edb81de33c48ff856774f533b30c842cdf104`](https://github.com/honojs/vite-plugins/commit/4f5edb81de33c48ff856774f533b30c842cdf104) Thanks [@hono-kun](https://github.com/apps/hono-kun)! - feat(dev-server): support Hono 5

  It now uses `@hono/node-server` v2, so it needs Node.js 22.12 or later and Hono 4.7 or later.

## 0.26.1

### Patch Changes

- [#363](https://github.com/honojs/vite-plugins/pull/363) [`8af17d452e877f578bb57654963cf6efe2f823fa`](https://github.com/honojs/vite-plugins/commit/8af17d452e877f578bb57654963cf6efe2f823fa) Thanks [@vhespanha](https://github.com/vhespanha)! - fix: include `.vite/*` to exclude list.

- [#367](https://github.com/honojs/vite-plugins/pull/367) [`244ee5d0752de62afd663d9c4c2f59135f6289db`](https://github.com/honojs/vite-plugins/commit/244ee5d0752de62afd663d9c4c2f59135f6289db) Thanks [@yusukebe](https://github.com/yusukebe)! - fix(dev-server): match exclude patterns against query-stripped pathname

## 0.26.0

### Minor Changes

- [#358](https://github.com/honojs/vite-plugins/pull/358) [`ff50c579ea79c048c6dd0edfc61db53675562326`](https://github.com/honojs/vite-plugins/commit/ff50c579ea79c048c6dd0edfc61db53675562326) Thanks [@ryuapp](https://github.com/ryuapp)! - Dropping CommonJS and switching to an ESM-only package.

## 0.25.3

### Patch Changes

- [#355](https://github.com/honojs/vite-plugins/pull/355) [`cbb97d65ee8ea143a842128cd36735d856f6c7b8`](https://github.com/honojs/vite-plugins/commit/cbb97d65ee8ea143a842128cd36735d856f6c7b8) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: correct exporting adapters

## 0.25.2

### Patch Changes

- [#353](https://github.com/honojs/vite-plugins/pull/353) [`81c9cbe1bae1d864a8a246480b234ff266058fa3`](https://github.com/honojs/vite-plugins/commit/81c9cbe1bae1d864a8a246480b234ff266058fa3) Thanks [@yuintei](https://github.com/yuintei)! - fix: use public ssrModule getter in handleHotUpdate

## 0.25.1

### Patch Changes

- [#345](https://github.com/honojs/vite-plugins/pull/345) [`02ecfba5288458de55b71237e509a8b0c0567701`](https://github.com/honojs/vite-plugins/commit/02ecfba5288458de55b71237e509a8b0c0567701) Thanks [@yusukebe](https://github.com/yusukebe)! - chore: bump `@hono/node-server`

## 0.25.0

### Minor Changes

- [#334](https://github.com/honojs/vite-plugins/pull/334) [`ba1294e143eb3a7dd23bf7ca68c08119a70bdfa4`](https://github.com/honojs/vite-plugins/commit/ba1294e143eb3a7dd23bf7ca68c08119a70bdfa4) Thanks [@paring-chan](https://github.com/paring-chan)! - expose vite server via `c.env.vite`

## 0.24.1

### Patch Changes

- [#330](https://github.com/honojs/vite-plugins/pull/330) [`11107bc013ac40c891b4a57d0ef718d822b1fa2c`](https://github.com/honojs/vite-plugins/commit/11107bc013ac40c891b4a57d0ef718d822b1fa2c) Thanks [@ryuapp](https://github.com/ryuapp)! - Add vite-plugin keyword for [Vite plugin registry](https://registry.vite.dev/)

## 0.24.0

### Minor Changes

- [#322](https://github.com/honojs/vite-plugins/pull/322) [`041fd216c35a5db1a170f8311bdca3fe90ce377d`](https://github.com/honojs/vite-plugins/commit/041fd216c35a5db1a170f8311bdca3fe90ce377d) Thanks [@kenn](https://github.com/kenn)! - Add .md/.mdx to defaultOptions.exclude

## 0.23.0

### Minor Changes

- [#295](https://github.com/honojs/vite-plugins/pull/295) [`c81946732953c3dec4d8c41217654eb9ce30ddc9`](https://github.com/honojs/vite-plugins/commit/c81946732953c3dec4d8c41217654eb9ce30ddc9) Thanks [@3w36zj6](https://github.com/3w36zj6)! - add base option to configure application routing base path

## 0.22.0

### Minor Changes

- [#296](https://github.com/honojs/vite-plugins/pull/296) [`a9aa4b0a294c11b3702002a0a517e04d9afb7ab4`](https://github.com/honojs/vite-plugins/commit/a9aa4b0a294c11b3702002a0a517e04d9afb7ab4) Thanks [@nakasyou](https://github.com/nakasyou)! - support .vue and .svelte for excluding

## 0.21.1

### Patch Changes

- [#293](https://github.com/honojs/vite-plugins/pull/293) [`59de7dc8653971297692503b61e42f7f0c2f4ed9`](https://github.com/honojs/vite-plugins/commit/59de7dc8653971297692503b61e42f7f0c2f4ed9) Thanks [@chtushar](https://github.com/chtushar)! - feat: add support for TanStack Router code splitting in dev-server

## 0.21.0

### Minor Changes

- [#286](https://github.com/honojs/vite-plugins/pull/286) [`6313a175bbe20002840ef7b1d781be06ae7aab62`](https://github.com/honojs/vite-plugins/commit/6313a175bbe20002840ef7b1d781be06ae7aab62) Thanks [@Its-Just-Nans](https://github.com/Its-Just-Nans)! - use the vitejs base for the vite injection

## 0.20.1

### Patch Changes

- [#281](https://github.com/honojs/vite-plugins/pull/281) [`275a177401b7c8402890c0089ad90f4ed95dbf8f`](https://github.com/honojs/vite-plugins/commit/275a177401b7c8402890c0089ad90f4ed95dbf8f) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: inject vite client script at end of streaming response

## 0.20.0

### Minor Changes

- [#252](https://github.com/honojs/vite-plugins/pull/252) [`56d7c63933da084418bf9798b151d2fee696fa95`](https://github.com/honojs/vite-plugins/commit/56d7c63933da084418bf9798b151d2fee696fa95) Thanks [@Hill-98](https://github.com/Hill-98)! - feat: add `getConnInfo` helper function

## 0.19.1

### Patch Changes

- [#264](https://github.com/honojs/vite-plugins/pull/264) [`2eb66db9b43131e4b41417e2ddc31ebf16db383e`](https://github.com/honojs/vite-plugins/commit/2eb66db9b43131e4b41417e2ddc31ebf16db383e) Thanks [@zachnoble](https://github.com/zachnoble)! - chore: bump `@hono/node-server` to 1.14.2

## 0.19.0

### Minor Changes

- [#235](https://github.com/honojs/vite-plugins/pull/235) [`367d2b088c14c29ae12701ab702305209b1959ce`](https://github.com/honojs/vite-plugins/commit/367d2b088c14c29ae12701ab702305209b1959ce) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: add `handleHotUpdate` option

## 0.18.3

### Patch Changes

- [#233](https://github.com/honojs/vite-plugins/pull/233) [`1dbcbb8654739f54beb0e4082b3639f4f4a9468f`](https://github.com/honojs/vite-plugins/commit/1dbcbb8654739f54beb0e4082b3639f4f4a9468f) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: enable HMR for client-side

## 0.18.2

### Patch Changes

- [#231](https://github.com/honojs/vite-plugins/pull/231) [`eb196d52a7f2059540c64a9c0b94298d49a00b90`](https://github.com/honojs/vite-plugins/commit/eb196d52a7f2059540c64a9c0b94298d49a00b90) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: support hot reload for Vite6

- [#228](https://github.com/honojs/vite-plugins/pull/228) [`5153b84779b279274836512f7172c53e5cc11ae7`](https://github.com/honojs/vite-plugins/commit/5153b84779b279274836512f7172c53e5cc11ae7) Thanks [@mo36924](https://github.com/mo36924)! - fix: Fixed problem with source map not working when reading entry files

## 0.18.1

### Patch Changes

- [#212](https://github.com/honojs/vite-plugins/pull/212) [`01d28ca426646f4b75754767baeb41a11e0d8dfd`](https://github.com/honojs/vite-plugins/commit/01d28ca426646f4b75754767baeb41a11e0d8dfd) Thanks [@gobengo](https://github.com/gobengo)! - dev-server plugin getRequestListener fetchCallback now always returns Promise<Response> instead of sometimes returning Promise<null>

## 0.18.0

### Minor Changes

- [#202](https://github.com/honojs/vite-plugins/pull/202) [`3eae0ff4685f53067b32d78d1d9393bddce165eb`](https://github.com/honojs/vite-plugins/commit/3eae0ff4685f53067b32d78d1d9393bddce165eb) Thanks [@meck93](https://github.com/meck93)! - feat: add CSP support to vite's `injectClientScript` option

## 0.17.0

### Minor Changes

- [#191](https://github.com/honojs/vite-plugins/pull/191) [`1a9b6851c01ef17c3129a4432db96f67724ab966`](https://github.com/honojs/vite-plugins/commit/1a9b6851c01ef17c3129a4432db96f67724ab966) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: exlude files in `public` dir

## 0.16.0

### Minor Changes

- [#175](https://github.com/honojs/vite-plugins/pull/175) [`c44f9391cf145192b3632c6eb71b15a8d5d3178b`](https://github.com/honojs/vite-plugins/commit/c44f9391cf145192b3632c6eb71b15a8d5d3178b) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: add `loadModule` option

## 0.15.2

### Patch Changes

- [#173](https://github.com/honojs/vite-plugins/pull/173) [`840e6da43ba95bbfde767246f8ee071d8235f166`](https://github.com/honojs/vite-plugins/commit/840e6da43ba95bbfde767246f8ee071d8235f166) Thanks [@komapotter](https://github.com/komapotter)! - fix(dev-server): Add null check and error handling for proxy disposal in cloudflareAdapter

## 0.15.1

### Patch Changes

- [#170](https://github.com/honojs/vite-plugins/pull/170) [`4137d3fd60cb7189c485c7b73c46d64fb7adb0af`](https://github.com/honojs/vite-plugins/commit/4137d3fd60cb7189c485c7b73c46d64fb7adb0af) Thanks [@arisris](https://github.com/arisris)! - (fix) missing export for initial node, bun adapter in the package.json from the previous version

## 0.15.0

### Minor Changes

- [#167](https://github.com/honojs/vite-plugins/pull/167) [`044a023d63d1ce903aa6bab132b16d0799265766`](https://github.com/honojs/vite-plugins/commit/044a023d63d1ce903aa6bab132b16d0799265766) Thanks [@arisris](https://github.com/arisris)! - Add initial nodejs adapter

- [#166](https://github.com/honojs/vite-plugins/pull/166) [`714951ca854e949834f9b5375342684849f5c260`](https://github.com/honojs/vite-plugins/commit/714951ca854e949834f9b5375342684849f5c260) Thanks [@arisris](https://github.com/arisris)! - Add Initial bun adapter

### Patch Changes

- [#165](https://github.com/honojs/vite-plugins/pull/165) [`0a59fddeaeae3cc1222779035c1f2b1c4753f1e3`](https://github.com/honojs/vite-plugins/commit/0a59fddeaeae3cc1222779035c1f2b1c4753f1e3) Thanks [@arisris](https://github.com/arisris)! - Remove miniflare from deps, and add it to peer optional.

## 0.14.0

### Minor Changes

- [#161](https://github.com/honojs/vite-plugins/pull/161) [`6cb1002e01e7b7554b2efa873f8e46ca3d14c5fc`](https://github.com/honojs/vite-plugins/commit/6cb1002e01e7b7554b2efa873f8e46ca3d14c5fc) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: support `cf` property in Cloudflare adapter

## 0.13.1

### Patch Changes

- [#156](https://github.com/honojs/vite-plugins/pull/156) [`e62bf1b49d96cd2d59d98572a034bee7514cd00f`](https://github.com/honojs/vite-plugins/commit/e62bf1b49d96cd2d59d98572a034bee7514cd00f) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: set `navigator.userAgent` correctly

## 0.13.0

### Minor Changes

- [#152](https://github.com/honojs/vite-plugins/pull/152) [`1782639ce0b9dcc802d3ecbb5f14dd614b80f708`](https://github.com/honojs/vite-plugins/commit/1782639ce0b9dcc802d3ecbb5f14dd614b80f708) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: remove plugins

### Patch Changes

- [#150](https://github.com/honojs/vite-plugins/pull/150) [`a0c634394cf6dde72df8408d475598ccf35a9bc5`](https://github.com/honojs/vite-plugins/commit/a0c634394cf6dde72df8408d475598ccf35a9bc5) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: add `navigator.userAgent` value for the cloudflare adapter

## 0.12.2

### Patch Changes

- [#144](https://github.com/honojs/vite-plugins/pull/144) [`728099d899fab5ff81adb126fcd39e47e7f13051`](https://github.com/honojs/vite-plugins/commit/728099d899fab5ff81adb126fcd39e47e7f13051) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: handler cloudflare dispose error

## 0.12.1

### Patch Changes

- [#138](https://github.com/honojs/vite-plugins/pull/138) [`6dd041a94b955331e1bff049c8b9572d7b554d06`](https://github.com/honojs/vite-plugins/commit/6dd041a94b955331e1bff049c8b9572d7b554d06) Thanks [@yusukebe](https://github.com/yusukebe)! - use `ssrLoadModule` instead of Runtime API

## 0.12.0

### Minor Changes

- [#129](https://github.com/honojs/vite-plugins/pull/129) [`b4019f0f194d95a3e3d2a56aba649614b06a0135`](https://github.com/honojs/vite-plugins/commit/b4019f0f194d95a3e3d2a56aba649614b06a0135) Thanks [@alessandrojcm](https://github.com/alessandrojcm)! - Switched to executeEntrypoint instead of ssrLoadModule

### Patch Changes

- [#130](https://github.com/honojs/vite-plugins/pull/130) [`5b728da65de4b5588de07fd3d3656cbc09bf62df`](https://github.com/honojs/vite-plugins/commit/5b728da65de4b5588de07fd3d3656cbc09bf62df) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: add caches which to do nothing to cloudflare adapter

- [#127](https://github.com/honojs/vite-plugins/pull/127) [`ac6d6c4cc4089c5555ae539c7c5467779d15808a`](https://github.com/honojs/vite-plugins/commit/ac6d6c4cc4089c5555ae539c7c5467779d15808a) Thanks [@naporin0624](https://github.com/naporin0624)! - fixed typesVersions in `@hono/vite-dev-server/cloudflare`

## 0.11.1

### Patch Changes

- [#122](https://github.com/honojs/vite-plugins/pull/122) [`d58ad511026840b2c5cef17a6121e022110a20c2`](https://github.com/honojs/vite-plugins/commit/d58ad511026840b2c5cef17a6121e022110a20c2) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: bump `@hono/node-server`

## 0.11.0

### Minor Changes

- [#119](https://github.com/honojs/vite-plugins/pull/119) [`7365dc477f57ad2103d026b0e9b9fcbae9c1966b`](https://github.com/honojs/vite-plugins/commit/7365dc477f57ad2103d026b0e9b9fcbae9c1966b) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: supports Bun

## 0.10.0

### Minor Changes

- [#111](https://github.com/honojs/vite-plugins/pull/111) [`fcc98f92cd45df52ce34380414072d0b10e8c701`](https://github.com/honojs/vite-plugins/commit/fcc98f92cd45df52ce34380414072d0b10e8c701) Thanks [@tseijp](https://github.com/tseijp)! - Added `.mf` to `ignoreWatching` in `vite-plugin` to fix unnecessary server reloads on file changes. This update prevents the Vite server from restarting when `.mf` files are modified, improving development experience.

## 0.9.0

### Minor Changes

- [#108](https://github.com/honojs/vite-plugins/pull/108) [`939eee515adf974f7491710f003383127e9d94a1`](https://github.com/honojs/vite-plugins/commit/939eee515adf974f7491710f003383127e9d94a1) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: introduce Cloudflare Adapter

## 0.8.2

### Patch Changes

- [#105](https://github.com/honojs/vite-plugins/pull/105) [`0f44e181b1391754e369a8e07354213ac59ddb75`](https://github.com/honojs/vite-plugins/commit/0f44e181b1391754e369a8e07354213ac59ddb75) Thanks [@emirotin](https://github.com/emirotin)! - Add CSS to server excludes

## 0.8.1

### Patch Changes

- [#102](https://github.com/honojs/vite-plugins/pull/102) [`95564fe656d7e6ce590e7f9adf585837c0fe3736`](https://github.com/honojs/vite-plugins/commit/95564fe656d7e6ce590e7f9adf585837c0fe3736) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: add `/\?t\=\d+$/` to `exclude`

- [#100](https://github.com/honojs/vite-plugins/pull/100) [`10b50e61a5d5586173705fb5f3fb37480b23e0d5`](https://github.com/honojs/vite-plugins/commit/10b50e61a5d5586173705fb5f3fb37480b23e0d5) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: bump `@hono/node-server`

## 0.8.0

### Minor Changes

- [#96](https://github.com/honojs/vite-plugins/pull/96) [`88fe05f7a2e56f87e3ff12066104dcaee32372c5`](https://github.com/honojs/vite-plugins/commit/88fe05f7a2e56f87e3ff12066104dcaee32372c5) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: add `ignoreWatching` option

- [`6897fd999340a462935213a14f886566e264ec18`](https://github.com/honojs/vite-plugins/commit/6897fd999340a462935213a14f886566e264ec18) Thanks [@KaiSpencer](https://github.com/KaiSpencer)! - feat: add `adapter` and merge `env`

### Patch Changes

- [#98](https://github.com/honojs/vite-plugins/pull/98) [`ff1f0b65c47db8b7776dcee693f95f19060560c9`](https://github.com/honojs/vite-plugins/commit/ff1f0b65c47db8b7776dcee693f95f19060560c9) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: fixed `.wrangler` path

## 0.7.1

### Patch Changes

- [#90](https://github.com/honojs/vite-plugins/pull/90) [`73587e53d30eed82c4388ecfdc13ea5a1a019317`](https://github.com/honojs/vite-plugins/commit/73587e53d30eed82c4388ecfdc13ea5a1a019317) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: fix `plugin.env` type

## 0.7.0

### Minor Changes

- [#86](https://github.com/honojs/vite-plugins/pull/86) [`f9e3545753c8a3cb8e90cb8123b070c0a8966de2`](https://github.com/honojs/vite-plugins/commit/f9e3545753c8a3cb8e90cb8123b070c0a8966de2) Thanks [@jxom](https://github.com/jxom)! - Added `export` property to `devServer`.

## 0.6.1

### Patch Changes

- [#87](https://github.com/honojs/vite-plugins/pull/87) [`5d562cce8baf4f9ff405d6d15f654401c8b54b4d`](https://github.com/honojs/vite-plugins/commit/5d562cce8baf4f9ff405d6d15f654401c8b54b4d) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: bump `@hono/node-server`

## 0.6.0

### Minor Changes

- [#82](https://github.com/honojs/vite-plugins/pull/82) [`930fa87eeaef0a342bf4c7be5db6a31a5a4d6b46`](https://github.com/honojs/vite-plugins/commit/930fa87eeaef0a342bf4c7be5db6a31a5a4d6b46) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: bump `@hono/node-server`

## 0.5.1

### Patch Changes

- [#77](https://github.com/honojs/vite-plugins/pull/77) [`b397fdd438081f4a2b98a042ac2f974c9b63c449`](https://github.com/honojs/vite-plugins/commit/b397fdd438081f4a2b98a042ac2f974c9b63c449) Thanks [@rutan](https://github.com/rutan)! - fix: initialize Miniflare only on the first run

## 0.5.0

### Minor Changes

- [#63](https://github.com/honojs/vite-plugins/pull/63) [`10a7ab5da5e61cf314cc7566ddfa53552bf3172a`](https://github.com/honojs/vite-plugins/commit/10a7ab5da5e61cf314cc7566ddfa53552bf3172a) Thanks [@marbemac](https://github.com/marbemac)! - Leverage vite error handling. To leverage this, return client errors in development like in the example below:

  ```ts
  honoApp.get('*', async c => {
    try {
      // react, solid, etc
      const app = await renderClientApp(<App />);

      return new Response(app, { headers: { 'Content-Type': 'text/html' } });
    } catch (err: any) {
      // in dev, pass the error back to the vite dev server to display in the error overlay
      if (import.meta.env.DEV) return err;

      throw err;
    }
  });
  ```

## 0.4.1

### Patch Changes

- [#64](https://github.com/honojs/vite-plugins/pull/64) [`47f3a1073036b8da2a1b405466e9a9b6d5ff9c1f`](https://github.com/honojs/vite-plugins/commit/47f3a1073036b8da2a1b405466e9a9b6d5ff9c1f) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: peerDependencies

## 0.4.0

### Minor Changes

- [#53](https://github.com/honojs/vite-plugins/pull/53) [`4c0b96f908152ffc366ffba93a35e268008c0c4c`](https://github.com/honojs/vite-plugins/commit/4c0b96f908152ffc366ffba93a35e268008c0c4c) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: introduce Plugins

## 0.3.5

### Patch Changes

- [#51](https://github.com/honojs/vite-plugins/pull/51) [`296c6782531a0b6780154a47dd1ac7a78ed1b910`](https://github.com/honojs/vite-plugins/commit/296c6782531a0b6780154a47dd1ac7a78ed1b910) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: bump `@hono/node-server`

## 0.3.4

### Patch Changes

- [#47](https://github.com/honojs/vite-plugins/pull/47) [`0a8c34da171294376186f3bc716a9620e24d37df`](https://github.com/honojs/vite-plugins/commit/0a8c34da171294376186f3bc716a9620e24d37df) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: use `toString()` for the error message

## 0.3.3

### Patch Changes

- [#45](https://github.com/honojs/vite-plugins/pull/45) [`05b9841b69f140b52a08b08803d0f717a4caf025`](https://github.com/honojs/vite-plugins/commit/05b9841b69f140b52a08b08803d0f717a4caf025) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: handle invalid response

## 0.3.2

### Patch Changes

- [#43](https://github.com/honojs/vite-plugins/pull/43) [`c955dcfc7c42cf33b0c7c470ebcdb5c1f130e2f8`](https://github.com/honojs/vite-plugins/commit/c955dcfc7c42cf33b0c7c470ebcdb5c1f130e2f8) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: don't crash when ssrLoadModule throw the error

## 0.3.1

### Patch Changes

- [#39](https://github.com/honojs/vite-plugins/pull/39) [`1f8d212f0d194e90a7a4133d11d29667a69942ff`](https://github.com/honojs/vite-plugins/commit/1f8d212f0d194e90a7a4133d11d29667a69942ff) Thanks [@yusukebe](https://github.com/yusukebe)! - fix: update `peerDependencies`

## 0.3.0

### Minor Changes

- [#30](https://github.com/honojs/vite-plugins/pull/30) [`12a8b15`](https://github.com/honojs/vite-plugins/commit/12a8b15f9d7347d622342e8dd0466ed1f56b0e4d) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: introduce `env`

- [#36](https://github.com/honojs/vite-plugins/pull/36) [`6de0805`](https://github.com/honojs/vite-plugins/commit/6de08051e79f3b3dbebb7943dcb401ef47875b67) Thanks [@yusukebe](https://github.com/yusukebe)! - feat: support glob-matching for exclude option
