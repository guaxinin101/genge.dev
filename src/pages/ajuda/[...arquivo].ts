import { arquivosPublicos } from '../../../lib/arquivos-publicos';
export { GET } from '../../../lib/arquivos-publicos';
export const getStaticPaths = () => arquivosPublicos('/ajuda/', 'Central de ajuda da Genge', 'ajuda');
