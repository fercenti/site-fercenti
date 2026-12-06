# Site Fercenti

Site institucional da Fercenti em HTML, CSS e JavaScript puros. Publicado em https://fercenti.com.br (Hostinger).

## Estrutura

```
index.html
css/     base.css (cores e fontes) · layout.css (seções) · components.css (botões, cards, efeitos)
js/      main.js (menu, header, botão do WhatsApp) · animations.js (efeitos visuais)
assets/  img/ (imagens) · brand/ (logo e favicon)
.claude/ servidor local para visualizar o site (não vai para a hospedagem)
```

## Como trabalhar

1. Alterar os arquivos nesta pasta.
2. Visualizar localmente: `node .claude/serve.js` e abrir http://localhost:5500
3. Aprovado, registrar a versão no Git (commit).
4. Publicar na Hostinger: enviar apenas `index.html`, `css/`, `js/` e `assets/` para fercenti.com.br.

## Dicas rápidas

- Cores e fontes do site todo: bloco `:root` em `css/base.css`.
- Link do WhatsApp: procure por `wa.me` no `index.html`.
- Efeito do mouse (luz + inclinação): adicione `data-tilt` em qualquer caixa.
- Animação de entrada: adicione `data-reveal="up"` (ou `left`, `right`, `zoom`).
