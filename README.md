# CÓDIGO DE RUPTURA

Site institucional e informativo feito com React, Vite e React Router DOM sobre misoginia, homofobia, racismo e transfobia na história e no mercado da tecnologia.

## Alterar o nome do site

Basta editar `nomeSite` em `src/configuracoes/configSite.jsx`.

## Como rodar no VS Code

1. Extraia o arquivo ZIP e abra a pasta `codigo-de-ruptura` no VS Code.
2. Abra o terminal integrado (`Ctrl + '`).
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Suba o servidor local:
   ```bash
   npm run dev
   ```
5. Para gerar a versão de produção:
   ```bash
   npm run build
   ```

## Rotas

- `/` — Início
- `/misoginia` — Misoginia (Stephanie Shirley)
- `/homofobia` — Homofobia (Alan Turing)
- `/racismo` — Racismo (Katherine Johnson)
- `/transfobia` — Transfobia (Lynn Conway)
- `/biografias/stephanie-shirley`
- `/biografias/alan-turing`
- `/biografias/katherine-johnson`
- `/biografias/lynn-conway`
- `*` — Página não encontrada (404)
