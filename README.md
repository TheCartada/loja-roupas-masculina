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
├── index.html         # hero, lookbook, coleção, produto, história, contato, convite CARTADA
└── js/
    ├── demo-data.js   # dados fictícios da loja (fonte única) — trocar aqui
    └── main.js        # hidrata os seeds, monta links de WhatsApp, reduced-motion
```

## Placeholders e lookbook

As fotos apontam para os nomes finais (`assets/hero.jpg`, `assets/lookbook-1.jpg`, etc.).
Enquanto os arquivos não existem, o CSS mostra um bloco com a cor do token, o formato certo e o nome do arquivo; o layout não quebra. O request da imagem retorna 404 até a foto ser salva — isso é esperado.

O lookbook usa só CSS (`position: sticky`) no desktop. No celular, no toque e com `prefers-reduced-motion: reduce`, ele vira imagem → texto, sem pin.

## Dados da demonstração (seeds)

Esta é uma **loja demonstração** para portfólio: os dados são fictícios e ficam concentrados em `js/demo-data.js` (fonte única). O `index.html` repete os mesmos valores como fallback para funcionar sem JavaScript; com JS, a página se atualiza a partir do arquivo.

- Loja: **Alameda — Roupas Masculinas**
- Frase: **Vestir bem, sem complicar.**
- Bairro/cidade: **Manaíra, João Pessoa — PB**
- Endereço: **Rua das Acácias, 123 — Manaíra**
- Referência: **perto da praça principal do bairro**
- Horários: **seg a sex 9h às 19h, sáb 9h às 14h**
- Instagram: **@alameda.demo**
- Pagamento: **Pix, parcelamento em até 3x sem juros e boleto**
- Entrega: **Enviamos para todo o Brasil**
- Produtos: Sapato de couro marrom (R$ 349,90), Calça chino (R$ 269,90), Sobrecamisa (R$ 399,90) e Camisa de linho bege (R$ 329,90)
- Medidas (peito/comprimento): P 104/68, M 108/70, G 112/72, GG 116/74

### Trocar pelos dados de uma loja real

1. Edite `js/demo-data.js`: nome, contato, pagamento, produtos, tamanhos, medidas, cenas e história. Com JS ligado, a página se atualiza sozinha.
2. Atualize o mesmo texto no `index.html` se quiser consistência também sem JavaScript — cada campo tem `data-demo="..."` indicando a origem.
3. Troque `LOJA_WHATSAPP` em `js/demo-data.js` pelo número real da loja (só dígitos, com DDD). **Não existe número real neste repositório.**
4. Troque as 5 fotos em `assets/` e revise os `alt` se o cenário mudar.
5. Antes de publicar uma loja real, remova o selo **“Loja demonstração — dados fictícios”** e o aviso do rodapé.

Não inventar avaliações, depoimentos, prêmios ou número de clientes.

## Migrar para React depois

- Cada `<section id="...">` em `index.html` vira um componente.
- `css/tokens.css` vira o tema (variáveis → tema do React).
- `css/base.css` vira estilos globais.
- `js/main.js` vira hooks/efeitos por componente, mantendo o `prefers-reduced-motion`.
- Não misturar estilo inline no JSX — manter os tokens.

## Imagens geradas (complemento)

Nano Banana é só complemento, não é a base do design.
Gerar cenários e assets depois da estrutura pronta, com a mesma paleta e luz, e salvar em `assets/` com nome da peça/cena.
