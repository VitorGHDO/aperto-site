// Dados que mudam a cada versão: troque aqui e vale para o site todo.
export const VERSAO = '0.5.1';
export const TAMANHO = '106 MB'; // do instalador (Aperto-Setup.exe)
// Botão principal: o instalador (aparece em "Aplicativos instalados", com desinstalador)
export const LINK_DOWNLOAD = 'https://github.com/VitorGHDO/aperto-site/releases/latest/download/Aperto-Setup.exe';
// Opção portátil: o .zip, para quem prefere não instalar
export const LINK_PORTATIL = 'https://github.com/VitorGHDO/aperto-site/releases/latest/download/Aperto-windows.zip';

// Junta o caminho base do site (/aperto-site) com um arquivo da pasta public/
export const caminho = (arquivo: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${arquivo}`;

// Formulário de sugestões e reclamações (enviado pelo Web3Forms).
// A chave NÃO é o email: ela só diz ao Web3Forms para qual email mandar, e pode ficar pública.
// Pegue a sua em https://web3forms.com (digita o email lá e a chave chega na caixa de entrada).
// Vazio = o formulário aparece desligado, com um aviso.
export const WEB3FORMS_CHAVE = 'd7447d19-ee89-4503-b293-7b678f865c16';
