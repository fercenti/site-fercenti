# Site Fercenti

Site institucional da **Fercenti Tecnologia**, empresa que conecta gestão, tráfego pago e experiências digitais para fazer negócios crescerem.

**No ar em:** [fercenti.com.br](https://fercenti.com.br)

---

## Sobre o projeto

O site anterior foi criado no construtor por IA da Hostinger (Horizons). Ele cumpria o papel, mas era difícil de manter: qualquer ajuste dependia do construtor, e o código gerado não era pensado para ser editado por uma pessoa.

Este projeto reconstrói o site do zero em **HTML, CSS e JavaScript puros**. O conteúdo e a identidade visual foram preservados. O objetivo era ter um código limpo e organizado, que qualquer pessoa consiga entender e alterar, sem perder a sofisticação visual.

### Objetivos

- **Manutenção simples:** cada arquivo tem uma única responsabilidade, e cores e fontes ficam centralizadas em variáveis.
- **Sem dependências:** nenhum framework, biblioteca ou etapa de build. Os arquivos que estão no repositório são exatamente os que vão para o servidor.
- **Performance:** imagens otimizadas, scripts carregados sem bloquear a página e animações pausadas quando saem da tela.
- **Experiência visual marcante:** efeitos interativos que reforçam a ideia de tecnologia e conexão da marca.

---

## Tecnologias

| Camada | Tecnologia | Uso |
|---|---|---|
| Estrutura | **HTML5 semântico** | `header`, `main`, `section`, `article`, `nav`, `footer` e atributos ARIA |
| Estilo | **CSS3** | Variáveis CSS (*custom properties*), Grid, Flexbox, `clamp()` para tipografia fluida, `backdrop-filter`, `mask-image`, animações com `@keyframes` |
| Interação | **JavaScript (ES6+)** | `IntersectionObserver`, Canvas 2D, `requestAnimationFrame`, Pointer Events |
| Tipografia | **Google Fonts** | Space Grotesk (títulos) e Manrope (textos) |
| Imagens | **Magnific (IA generativa)** | Imagens abstratas criadas a partir da paleta da marca |
| Hospedagem | **Hostinger** | Hospedagem web com SSL e CDN |
| Versionamento | **Git + GitHub** | Histórico de versões e backup do código |

---

## Estrutura

```
site-fercenti/
├── index.html            Página única com todas as seções
├── css/
│   ├── base.css          Variáveis da marca, reset e tipografia
│   ├── layout.css        Header, seções, rodapé e responsividade
│   └── components.css    Botões, cards, etapas e efeitos
├── js/
│   ├── main.js           Header, menu mobile, navegação ativa e botão do WhatsApp
│   └── animations.js     Efeitos visuais (cada efeito em uma função independente)
├── assets/
│   ├── img/              Imagens das seções (JPG otimizado)
│   └── brand/            Logo e favicon
└── .claude/              Servidor local de desenvolvimento (não vai para a hospedagem)
```

### Seções da página

1. **Início:** apresentação com rede de partículas interativa
2. **Soluções:** gestão inteligente, tráfego pago, landing pages e sites profissionais
3. **Sobre:** posicionamento e diferenciais da Fercenti
4. **Método:** as quatro etapas de trabalho (Entender, Planejar, Construir, Evoluir)
5. **Contato:** chamada para conversa via WhatsApp e e-mail

---

## Identidade visual

As cores ficam definidas uma única vez em `css/base.css` (bloco `:root`). Para mudar uma cor no site inteiro, basta alterar uma linha.

| Cor | Hex | Uso |
|---|---|---|
| Grafite profundo | `#151C24` | Textos principais e rodapé |
| Off-white | `#F2F3F1` | Fundo principal |
| Azul petróleo | `#243B50` | Títulos e áreas de destaque |
| Cinza azulado | `#687783` | Textos de apoio |
| Verde fechado | `#477A60` | Botões e conversão |
| Verde acinzentado | `#D5E1D8` | Realces suaves |
| Verde luminoso | `#2BD39A` | Destaques sobre fundo escuro |

---

## Efeitos visuais

Todos os efeitos foram escritos à mão, sem bibliotecas:

- **Rede de partículas** no topo da página, desenhada em Canvas, que reage ao movimento do mouse
- **Títulos que surgem palavra por palavra** e elementos que aparecem conforme a rolagem
- **Parallax** suave nas imagens
- **Luz que segue o cursor e inclinação 3D** nas caixas (ativado com o atributo `data-tilt`)
- **Linha do método** que avança com a rolagem e acende cada etapa
- **Botões magnéticos**, que acompanham levemente o cursor
- **Faixa com texto em movimento contínuo**, barra de progresso de leitura e header que muda ao rolar
- **Botão flutuante do WhatsApp**, que aparece junto com o topo e some na seção de contato

### Acessibilidade e performance

- Respeita a preferência do sistema por **menos movimento** (`prefers-reduced-motion`): as animações são desativadas.
- Efeitos de mouse ficam desligados em telas de toque.
- A animação do topo pausa quando sai da tela, para economizar bateria.
- As imagens foram convertidas e comprimidas (de ~1 MB para 30–60 KB cada).
- Navegação por teclado com foco visível, textos alternativos e rótulos ARIA.

---

## Como rodar localmente

Requisito: [Node.js](https://nodejs.org) instalado.

```bash
node .claude/serve.js
```

Depois, abra **http://localhost:5500** no navegador.

> O site também abre direto pelo `index.html`, mas o servidor local garante que tudo funcione como na hospedagem.

---

## Fluxo de trabalho

1. **Alterar** os arquivos localmente.
2. **Validar** no navegador (`localhost:5500`), no computador e no celular.
3. **Registrar** a versão com um commit no Git e enviar ao GitHub.
4. **Publicar** na Hostinger, enviando somente `index.html`, `css/`, `js/` e `assets/`.

### Guia rápido de edição

| Quero... | Onde |
|---|---|
| Trocar cores ou fontes | `css/base.css`, bloco `:root` |
| Alterar textos | `index.html` |
| Trocar o link do WhatsApp | `index.html`, procure por `wa.me` |
| Colocar o efeito de mouse em uma caixa | Adicione `data-tilt` na tag |
| Animar a entrada de um elemento | Adicione `data-reveal="up"` (ou `left`, `right`, `zoom`) |
| Desligar um efeito | Comente a chamada no final de `js/animations.js` |

---

## Como foi feito

O site foi desenvolvido com o **Claude Code** (Anthropic) como assistente de programação, a partir do conteúdo e da identidade visual do site original. As imagens das seções foram geradas no **Magnific** com base na paleta oficial da marca. Cada etapa foi revisada e aprovada visualmente antes da publicação.

---

© Fercenti Tecnologia. Todos os direitos reservados.
