import { arquivosPublicos } from '../../../lib/arquivos-publicos';
export { GET } from '../../../lib/arquivos-publicos';
export const getStaticPaths = () => arquivosPublicos('/piloto-gen/', 'Central experimental da Genge');
