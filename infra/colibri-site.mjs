// Cloudflare route: colibri.genge.dev/* (proxied DNS).
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const paths = new Map([
      ['/', 'https://genge.dev/colibri/'],
      ['/beija-flor.webp', 'https://genge.dev/colibri/beija-flor.webp'],
    ]);
    const target = paths.get(url.pathname);
    if (!target) return new Response('Página não encontrada', { status: 404 });
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    return fetch(target, { method: request.method });
  },
};
