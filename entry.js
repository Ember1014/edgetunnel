import inner from './_worker.js';
export default {
  async fetch(request, env, ctx) {
    try {
      return await inner.fetch(request, env, ctx);
    } catch (e) {
      return new Response('WRAP_ERR ' + (e && (e.stack || e.message || String(e))), { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
  }
};