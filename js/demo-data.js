// demo-data.js — DADOS FICTÍCIOS DA LOJA DEMONSTRAÇÃO.
// Este é o único lugar para trocar os dados pelos de uma loja real.
// O index.html repete os mesmos valores como fallback sem JavaScript;
// ao trocar aqui, a página hidrata sozinha (nome, contato, links e produtos).
// Checklist de troca no README.

/* --------------------------------------------------------------
   WhatsApp da loja — NÃO é um número real.
   Trocar pelo número real da loja: só dígitos, com DDD (ex.: 5583999999999).
   -------------------------------------------------------------- */
var LOJA_WHATSAPP = ''; // número real da loja aqui: só dígitos, com DDD (ex.: 5583999999999)

var LOJA_DEMO = {
  nome: 'Alameda — Roupas Masculinas',
  nomeCurto: 'Alameda',
  frase: 'Vestir bem, sem complicar.',
  posicionamento:
    'Peças de linho e algodão para o dia a dia em João Pessoa: caimento leve, cor neutra e zero complicação.',
  bairroCidade: 'Manaíra, João Pessoa — PB',
  endereco: 'Rua das Acácias, 123 — Manaíra',
  enderecoCompleto: 'Rua das Acácias, 123 — Manaíra, João Pessoa — PB',
  referencia: 'Perto da praça principal do bairro — entra, prova e sai.',
  horarios: 'seg a sex 9h às 19h, sáb 9h às 14h',
  instagram: '@alameda.demo',
  entrega: 'Enviamos para todo o Brasil',
  pagamento: 'Pix, parcelamento em até 3x sem juros e boleto',

  historia: [
    'A Alameda nasceu de uma ideia simples: poucas peças, bem escolhidas, que resolvem o dia inteiro.',
    'A gente escolhe tecido pelo toque e pelo caimento, prova cada modelagem e atende quem entra sem pressa — do primeiro look ao último ajuste.'
  ],

  cenas: [
    {
      titulo: 'Chegar',
      vidro: 'Camisa de linho e calça chino: o básico que resolve antes de qualquer compromisso.',
      texto:
        'Linho leve e calça de algodão com caimento reto. Peças que vestem bem no calor de João Pessoa e não pedem combinação complicada.'
    },
    {
      titulo: 'Provar',
      vidro: 'Sobrecamisa de algodão encorpado, para sobrepor sem pesar.',
      texto:
        'A sobrecamisa marrom fecha o look quando a noite esfria. Corte reto, ombro solto e espaço para vestir por cima da camisa.'
    },
    {
      titulo: 'Sair',
      vidro: 'O mesmo look, agora com sapato de couro — pronto para sair.',
      texto:
        'Troca o tênis pelo sapato de couro e o look do almoço vira o do jantar. Sem trocar de roupa, sem exagerar.'
    }
  ],

  produtos: [
    {
      id: 'peca-1',
      nome: 'Sapato de couro marrom',
      preco: 'R$ 349,90',
      tamanhos: ['38', '39', '40', '41', '42', '43'],
      descricao: 'Couro marrom, bico redondo e sola baixa — fecha o look do trabalho ao jantar.'
    },
    {
      id: 'peca-2',
      nome: 'Calça chino',
      preco: 'R$ 269,90',
      tamanhos: ['38', '40', '42', '44', '46', '48'],
      descricao: 'Algodão marrom com caimento reto; vai do casual ao compromisso.'
    },
    {
      id: 'peca-3',
      nome: 'Sobrecamisa',
      preco: 'R$ 399,90',
      tamanhos: ['P', 'M', 'G', 'GG'],
      descricao: 'Algodão encorpado, ombro solto e cor marrom para sobrepor à noite.'
    },
    {
      id: 'produto',
      nome: 'Camisa de linho bege',
      preco: 'R$ 329,90',
      tamanhos: ['P', 'M', 'G', 'GG'],
      descricao: 'A mesma camisa do lookbook, em linho bege de trama aberta e caimento leve.'
    }
  ],

  // Tabela de medidas (cm) — Peito / Comprimento
  medidas: [
    { tamanho: 'P', peito: '104', comprimento: '68' },
    { tamanho: 'M', peito: '108', comprimento: '70' },
    { tamanho: 'G', peito: '112', comprimento: '72' },
    { tamanho: 'GG', peito: '116', comprimento: '74' }
  ]
};
