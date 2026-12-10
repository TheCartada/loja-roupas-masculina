// main.js — só o essencial. Sem Lenis/GSAP.
// O capítulo do lookbook é CSS puro (sticky). Este arquivo não esconde conteúdo.

(function () {
  /* ---------- dados da loja ---------- */
  // Fonte única: js/demo-data.js (carregado antes deste arquivo).
  // O WhatsApp fica em LOJA_WHATSAPP; troque lá pelo número real da loja.
  var demo = typeof window.LOJA_DEMO !== 'undefined' ? window.LOJA_DEMO : null;
  var whatsapp = typeof window.LOJA_WHATSAPP !== 'undefined' ? window.LOJA_WHATSAPP : '';

  function valorPorCaminho(obj, caminho) {
    return caminho.split('.').reduce(function (atual, chave) {
      return atual == null ? atual : atual[chave];
    }, obj);
  }

  function acharProduto(id) {
    if (!demo || !demo.produtos || !id) return null;
    for (var i = 0; i < demo.produtos.length; i += 1) {
      if (demo.produtos[i].id === id) return demo.produtos[i];
    }
    return null;
  }

  function montarLinkWhatsApp(mensagem) {
    var texto = encodeURIComponent(mensagem)
      .replace(/%5B/g, '[')
      .replace(/%5D/g, ']');
    return 'https://wa.me/' + whatsapp + '?text=' + texto;
  }

  function mensagemPedido(peca, tamanho) {
    return 'Olá! Quero pedir: ' + peca +
      ' - Tamanho: ' + (tamanho || '[__]') +
      '\nNome: [__]' +
      '\nEndereço para entrega ou retirada: [__]';
  }

  /* ---------- hidrata os seeds de js/demo-data.js ---------- */
  function aplicarDadosDemo() {
    if (!demo) return;

    document.querySelectorAll('[data-demo]').forEach(function (el) {
      var valor = valorPorCaminho(demo, el.getAttribute('data-demo'));
      if (valor != null && valor !== '') el.textContent = String(valor);
    });

    document.querySelectorAll('[data-demo-href]').forEach(function (el) {
      var tipo = el.getAttribute('data-demo-href');
      if (tipo === 'instagram') {
        el.href = 'https://instagram.com/' + String(demo.instagram).replace(/^@/, '');
      } else if (tipo === 'maps') {
        el.href = 'https://maps.google.com/?q=' +
          encodeURIComponent(demo.enderecoCompleto || demo.endereco);
      }
    });

    // Opções de tamanho vêm da mesma fonte dos produtos.
    document.querySelectorAll('select[data-tamanhos]').forEach(function (select) {
      var produto = acharProduto(select.getAttribute('data-tamanhos'));
      if (!produto || !produto.tamanhos) return;

      var selecionado = select.value;
      select.innerHTML = '';

      var vazio = document.createElement('option');
      vazio.value = '';
      vazio.textContent = '[__]';
      select.appendChild(vazio);

      produto.tamanhos.forEach(function (tamanho) {
        var opcao = document.createElement('option');
        opcao.textContent = tamanho;
        select.appendChild(opcao);
      });

      select.value = selecionado;
    });

    document.title = demo.nome + ' · ' + demo.bairroCidade;
    var descricao = document.querySelector('meta[name="description"]');
    if (descricao) {
      descricao.setAttribute(
        'content',
        demo.nome + ' — roupas masculinas em ' + demo.bairroCidade +
          '. Coleção, medidas em cm, ' + demo.pagamento + '. Chama no WhatsApp.'
      );
    }
  }

  /* ---------- links de WhatsApp (mensagem pré-preenchida) ---------- */
  function aplicarLinksWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach(function (link) {
      var msg = link.getAttribute('data-msg') || 'Olá! Quero falar com a loja.';
      link.href = montarLinkWhatsApp(msg);
    });

    document.querySelectorAll('[data-wa-produto]').forEach(function (link) {
      var produto = acharProduto(link.getAttribute('data-produto'));
      var peca = produto ? produto.nome : (link.getAttribute('data-peca') || 'Peça');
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

  aplicarDadosDemo();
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
