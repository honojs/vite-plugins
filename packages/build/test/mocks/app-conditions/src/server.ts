import { runtime } from '#runtime'

export default {
  fetch: () => new Response(runtime),
}
