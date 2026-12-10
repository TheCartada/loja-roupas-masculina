# DESIGN.md — Loja de roupas masculina

Template CARTADA para pequenas lojas. Pesquisa de estilos em `docs/pesquisa-estilos.html`.

## Tese

Design primeiro. A imagem gerada (Nano Banana) é só complemento.
A filosofia, a estrutura e a identidade vêm desta pesquisa; os assets gerados entram depois, onde couberem.

Não copiar o layout genérico de IA: gradiente + 3 cards com ícone + "Nossos diferenciais".

## Paleta

Restrita. Uma cor de acento, usada 1 vez por tela.

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#f2f2eb` | fundo claro |
| `--paper-2` | `#e9e7db` | fundo secundário |
| `--ink` | `#2b1d13` | texto |
| `--ink-soft` | `#55432f` | texto secundário |
| `--brown` | `#3d2c22` | marrom quente |
| `--accent` | `#a34a24` | terracota, só CTA / destaque |
| `--line` | `#c9c2ae` | linhas 1px |
| `--panel` | `#211812` | painel escuro |
| `--panel-ink` | `#f2ead9` | texto sobre painel |
| `--glass` | `rgba(24, 17, 12, 0.72)` | painel de vidro, texto curto |
| `--glass-ink` | `#f5efe2` | texto sobre vidro |

Cor saturada vive só dentro da fotografia, nunca no chrome da UI.

## Tipografia

- Display: Playfair Display (títulos, 900 / itálico para ênfase)
- Texto/UI: Archivo (corpo, botões)
- Rótulos: IBM Plex Mono, 10–12px, caixa alta, tracking `0.12–0.42em`

Hierarquia por escala, não por cor. Display gigante com `clamp()`, micro-rótulos em caixa alta, corpo 15–17px.

## Grade

Grade assimétrica de 12 colunas, não grade uniforme de 3 cards.
Imagens em retrato alto, legendas fora do eixo, margens largas.
Numeração de seção: `01 — Hero`, `02 — Lookbook`, `03 — Coleção`, etc.

## O efeito de scroll

Um único capítulo de scroll, depois acaba. 3 cenas no máximo.

1. **A — Painel opaco sobre foto fixa:** o mais legível. Usar no hero e nas transições.
2. **B — Painel translúcido sobre foto:** só texto curto + botão, nunca parágrafo longo. `background: rgba(24,17,12,0.72)` + `backdrop-filter: blur(10px)`.
3. **C — Foto pinada + texto rolando:** 1 vez, no lookbook. Foto fixa com `position: sticky`, blocos de texto passam por cima.

Regras: 2–3 camadas no máximo. Nunca pinar no celular. Sem JS, a página é imagem → texto, completa.

## Conversão (não remover)

- Catálogo em texto, com preço e tamanhos — nunca só em imagem/PDF
- Foto com modelo em contexto real + vários ângulos + detalhe de tecido
- Tabela de medidas em cm por peça
- WhatsApp com mensagem pré-preenchida, Pix, parcelamento, boleto
- Guest checkout, endereço por CEP
- Mais de 70% do tráfego é mobile no Brasil (fontes em `docs/pesquisa-estilos.html`)

## Copiar / evitar

Copiar: 1 ideia por loja, foto real no hero, painel sólido sobre foto, capítulo em 3 cenas, preço em texto, galeria com legenda por peça.

Evitar: foto de stock no hero, carrossel automático, contador animado, selos genéricos, depoimento inventado, parallax em todas as seções, esconder preço/WhatsApp atrás de animação.

## Acessibilidade

- `prefers-reduced-motion: reduce` desliga parallax, Lenis e GSAP. Versão estática completa.
- Contraste forte, foco visível, alvos de toque ≥ 44px.
- `alt` em cada foto dizendo o que há nela.
- `background-attachment: fixed` não funciona no iOS Safari — usar `sticky`.
