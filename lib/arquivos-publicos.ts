import { getCollection } from 'astro:content';
import { createHash } from 'node:crypto';
import type { APIRoute } from 'astro';

export async function arquivosPublicos(pastaPublica: string, titulo: string, prefixo = '') {
  const docs = await getCollection('docs', ({ data, id }) => !data.draft && (!prefixo || id === prefixo || id.startsWith(prefixo + '/')));
  const base = new URL(pastaPublica, import.meta.env.SITE);
  const paginas = docs.map((doc) => {
    const slug = prefixo ? doc.id.slice(prefixo.length).replace(/^\//, '') : doc.id;
    const pasta = !slug || slug === 'index' ? '' : slug + '/';
    const url = new URL(pasta, base).href;
    const arquivo = pasta + 'index.md';
    const markdown = new URL(arquivo, base).href;
    const texto = '# ' + doc.data.title + '\n\nFonte: ' + url + '\n\n' + doc.body.trim() + '\n';
    const sha256 = createHash('sha256').update(texto).digest('hex');
    return { arquivo, url, markdown, sha256, titulo: doc.data.title, texto };
  }).sort((a, b) => a.arquivo.localeCompare(b.arquivo));
  const indice = '# ' + titulo + '\n\n' + paginas.map(p => '- [' + p.titulo + '](' + p.markdown + ')').join('\n') + '\n';
  const manifesto = paginas.map(({url, markdown, sha256}) => ({url, markdown, sha256}));
  const rota = (arquivo: string, texto: string) => ({ params: { arquivo }, props: { texto } });
  return [
    ...paginas.map(p => rota(p.arquivo, p.texto)),
    rota('llms.txt', indice),
    rota('manifesto.json', JSON.stringify({ paginas: manifesto }, null, 2) + '\n'),
  ];
}

export const GET: APIRoute = ({ props }) => new Response(props.texto);
