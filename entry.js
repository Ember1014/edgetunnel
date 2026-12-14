export default {
  async fetch(request, env, ctx) {
    try {
      const m = await import('./_worker.js');
      return await m.default.fetch(request, env, ctx);
    } catch (e) {
      return new Response('MODERR ' + (e && (e.stack || e.message || String(e))), { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
  }
};