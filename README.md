# Apertô

Página do Apertô: o seu celular vira um painel de atalhos do PC.
O download do app fica em [Releases](https://github.com/VitorGHDO/aperto-site/releases/latest).

## Rodar no PC

```
npm install
npm run dev
```

Abre em http://localhost:4321/aperto-site/

## Onde mexer

- `src/config.ts`: versão, tamanho e link de download
- `src/components/`: uma seção da página por arquivo
- `src/components/Personalize.tsx` e `Carrossel.tsx`: as partes interativas (React)
- `src/styles/global.css`: cores, fontes e peças como a "tecla"
- `src/assets/img/`: fotos (o Astro converte para webp sozinho)
- `public/video/editor.mp4`: vídeo do editor

Cada push na `main` publica o site no GitHub Pages (`.github/workflows/deploy.yml`).
