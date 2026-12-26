# carolinecortes.github.io

Site profissional de Caroline Cortes de Souza. Astro (estático), somente em português.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
npm run preview
```

## Onde editar

- **Todo o conteúdo**: `src/data/site.ts` (textos, trajetória, formação, contato).
- **OAB**: preencha `site.oab` (aparece no Contato e no rodapé).
- **Foto**: coloque a imagem em `public/` e informe o caminho em `site.photo` (ex.: `'/retrato.webp'`). Sem foto, o Hero exibe o monograma.
- **Cores e tipografia**: tokens no início de `src/styles/global.css`.
- **Fundo animado**: `src/scripts/ambient.js` (constantes no topo; `SPEED` e `LINK_DISTANCE` controlam a intensidade).

## Publicação (GitHub Pages)

1. Crie, na conta GitHub `carolinecortes`, o repositório `carolinecortes.github.io`.
2. Em *Settings → Pages*, selecione **GitHub Actions** como fonte.
3. Envie o código para a branch `main`; o workflow `.github/workflows/deploy.yml` faz o build e a publicação.
