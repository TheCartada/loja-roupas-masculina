// main.js — só o essencial. Sem Lenis/GSAP.
// O capítulo do lookbook é CSS puro (sticky). Este arquivo não esconde conteúdo.

(function () {
  /* ---------- WhatsApp: número único da loja ---------- */
  // Troque APENAS esta constante quando tiver o número real (só dígitos, com DDD).
  // Mantida como placeholder de propósito — não inventar número.
  var WHATSAPP_NUMERO = '[PREENCHER COM DADO REAL: WhatsApp da loja com DDD]';

  function montarLinkWhatsApp(mensagem) {
    var texto = encodeURIComponent(mensagem)
      .replace(/%5B/g, '[')
      .replace(/%5D/g, ']');
    return 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + texto;
  }

  function mensagemPedido(peca, tamanho) {
    return 'Olá! Quero pedir: ' + peca +
      ' - Tamanho: ' + (tamanho || '[__]') +
      '\nNome: [__]' +
      '\nEndereço para entrega ou retirada: [__]';
  }

  function aplicarLinksWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach(function (link) {
      var msg = link.getAttribute('data-msg') || 'Olá! Quero falar com a loja.';
      link.href = montarLinkWhatsApp(msg);
    });

    document.querySelectorAll('[data-wa-produto]').forEach(function (link) {
      var peca = link.getAttribute('data-peca') || 'Peça';
      var selectId = link.getAttribute('data-tam');
      var select = selectId ? document.getElementById(selectId) : null;

      function atualizar() {
        var tamanho = select && select.value ? select.value : '';
        link.href = montarLinkWhatsApp(mensagemPedido(peca, tamanho));
      }

      atualizar();
      if (select) select.addEventListener('change', atualizar);
    });
  }
  aplicarLinksWhatsApp();

  var consultaMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

  function aplicarMovimento() {
    document.documentElement.classList.toggle('reduced-motion', consultaMovimento.matches);
  }
  aplicarMovimento();

  if (consultaMovimento.addEventListener) {
    consultaMovimento.addEventListener('change', aplicarMovimento);
  } else if (consultaMovimento.addListener) {
    consultaMovimento.addListener(aplicarMovimento);
  }

  // Ano no rodapé, se houver [data-ano]
  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();

  // Foto ausente: mantém o bloco placeholder do CSS no lugar da imagem quebrada.
  // O <img> continua no DOM com opacity 0, então o alt segue disponível.
  function marcarSemImagem(img) {
    var figura = img.closest('.foto');
    if (figura) figura.classList.add('foto--sem-imagem');
  }

  function observarImagem(img) {
    if (img.complete && img.naturalWidth === 0) marcarSemImagem(img);

    img.addEventListener('error', function () {
      marcarSemImagem(img);
    });

    img.addEventListener('load', function () {
      var figura = img.closest('.foto');
      if (figura) figura.classList.remove('foto--sem-imagem');
    });
  }

  document.querySelectorAll('.foto img').forEach(observarImagem);
})();
