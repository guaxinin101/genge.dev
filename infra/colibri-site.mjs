// Cloudflare route: colibri.genge.dev/* (proxied DNS).
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== '/') return new Response('Página não encontrada', { status: 404 });
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    return fetch('https://genge.dev/colibri/', { method: request.method });
  },
};
