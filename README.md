# Loja de roupas masculina — template CARTADA

Site one-page para pequena loja de roupas masculina, em HTML + CSS + JS puro primeiro, para migrar para React depois.

Pesquisa de estilos: `docs/pesquisa-estilos.html`
Regras de marca: `DESIGN.md`

## Rodar

```bash
# opção 1 — só abrir o arquivo
# abra index.html no navegador

# opção 2 — servidor local
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Estrutura

```
.
├── DESIGN.md
├── README.md
├── assets/            # fotos reais da loja — substituir os placeholders
├── css/
│   ├── tokens.css     # paleta, tipografia, espaçamento
│   └── base.css       # reset, tipografia base, botões, layout
├── docs/
│   └── pesquisa-estilos.html
├── index.html         # hero, lookbook, coleção, produto, história, contato
└── js/
    └── main.js        # só o essencial, respeita reduced-motion
```

## Placeholders e lookbook

As fotos apontam para os nomes finais (`assets/hero.jpg`, `assets/lookbook-1.jpg`, etc.).
Enquanto os arquivos não existem, o CSS mostra um bloco com a cor do token, o formato certo e o nome do arquivo; o layout não quebra. O request da imagem retorna 404 até a foto ser salva — isso é esperado.

O lookbook usa só CSS (`position: sticky`) no desktop. No celular, no toque e com `prefers-reduced-motion: reduce`, ele vira imagem → texto, sem pin.

## Preencher antes de publicar

Tudo marcado com `[PREENCHER COM DADO REAL]` em `index.html`:

- nome da loja, bairro/cidade
- WhatsApp + mensagem pré-preenchida
- endereço, horários
- tamanhos e tabela de medidas em cm
- preços: valores de referência (faixa Cattan/Polo), confirmar com a loja
- fotos reais (modelo em contexto real, vários ângulos, detalhe de tecido)

Não inventar avaliação ou depoimento. Os preços atuais são referências de mercado, não cotações oficiais.

## Migrar para React depois

- Cada `<section id="...">` em `index.html` vira um componente.
- `css/tokens.css` vira o tema (variáveis → tema do React).
- `css/base.css` vira estilos globais.
- `js/main.js` vira hooks/efeitos por componente, mantendo o `prefers-reduced-motion`.
- Não misturar estilo inline no JSX — manter os tokens.

## Imagens geradas (complemento)

Nano Banana é só complemento, não é a base do design.
Gerar cenários e assets depois da estrutura pronta, com a mesma paleta e luz, e salvar em `assets/` com nome da peça/cena.
