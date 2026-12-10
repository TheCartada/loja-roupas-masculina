// main.js — só o essencial. Sem Lenis/GSAP.
// O capítulo do lookbook é CSS puro (sticky). Este arquivo não esconde conteúdo.

(function () {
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
