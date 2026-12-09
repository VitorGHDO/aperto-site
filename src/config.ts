// Dados que mudam a cada versão: troque aqui e vale para o site todo.
export const VERSAO = '0.3.0';
export const TAMANHO = '144 MB';
export const LINK_DOWNLOAD = 'https://github.com/VitorGHDO/aperto-site/releases/latest/download/Aperto-windows.zip';

// Junta o caminho base do site (/aperto-site) com um arquivo da pasta public/
export const caminho = (arquivo: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${arquivo}`;
