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

    // Chips de tamanho vêm da mesma fonte dos produtos.
    document.querySelectorAll('[data-chips]').forEach(function (grupo) {
      var produto = acharProduto(grupo.getAttribute('data-chips'));
      if (!produto || !produto.tamanhos) return;

      var nomeGrupo = 'tam-' + grupo.getAttribute('data-chips');
      var primeiro = grupo.querySelector('input');
      if (primeiro && primeiro.name) nomeGrupo = primeiro.name;
      var marcado = grupo.querySelector('input[type="radio"]:checked');
      var selecionado = marcado ? marcado.value : '';

      grupo.innerHTML = '';

      produto.tamanhos.forEach(function (tamanho) {
        var rotulo = document.createElement('label');
        rotulo.className = 'chip';

        var entrada = document.createElement('input');
        entrada.type = 'radio';
        entrada.name = nomeGrupo;
        entrada.value = tamanho;
        if (tamanho === selecionado) entrada.checked = true;

        var texto = document.createElement('span');
        texto.textContent = tamanho;

        rotulo.appendChild(entrada);
        rotulo.appendChild(texto);
        grupo.appendChild(rotulo);
      });
    });

    // Opções de tamanho (fallback para <select>, se existir) vêm da mesma fonte.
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
  function tamanhoEscolhido(link) {
    var grupo = link.getAttribute('data-tam-grupo');
    if (grupo) {
      var marcado = document.querySelector('input[name="' + grupo + '"]:checked');
      return marcado ? marcado.value : '';
    }
    var selectId = link.getAttribute('data-tam');
    var select = selectId ? document.getElementById(selectId) : null;
    return select && select.value ? select.value : '';
  }

  function aplicarLinksWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach(function (link) {
      var msg = link.getAttribute('data-msg') || 'Olá! Quero falar com a loja.';
      link.href = montarLinkWhatsApp(msg);
    });

    document.querySelectorAll('[data-wa-produto]').forEach(function (link) {
      var produto = acharProduto(link.getAttribute('data-produto'));
      var peca = produto ? produto.nome : (link.getAttribute('data-peca') || 'Peça');
      var grupoNome = link.getAttribute('data-tam-grupo');
      var selectId = link.getAttribute('data-tam');
      var select = selectId ? document.getElementById(selectId) : null;

      function atualizar() {
        link.href = montarLinkWhatsApp(mensagemPedido(peca, tamanhoEscolhido(link)));
      }

      atualizar();
      if (select) select.addEventListener('change', atualizar);
      if (grupoNome) {
        document.querySelectorAll('input[name="' + grupoNome + '"]').forEach(function (input) {
          input.addEventListener('change', atualizar);
        });
      }
    });
  }

  /* ---------- reveal ao rolar: uma vez por elemento ---------- */
  function aplicarReveal() {
    var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduzido.matches || typeof window.IntersectionObserver === 'undefined') return;

    var elementos = document.querySelectorAll('[data-reveal]');
    if (!elementos.length) return;

    document.documentElement.classList.add('js-reveal');

    var observador = new window.IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    elementos.forEach(function (el) { observador.observe(el); });
  }

  aplicarDadosDemo();
  aplicarLinksWhatsApp();
  aplicarReveal();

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
    var figura = img.closest('.foto, .peca__midia');
    if (figura) figura.classList.add('foto--sem-imagem', 'peca__midia--sem-imagem');
  }

  function observarImagem(img) {
    if (img.complete && img.naturalWidth === 0) marcarSemImagem(img);

    img.addEventListener('error', function () {
      marcarSemImagem(img);
    });

    img.addEventListener('load', function () {
      var figura = img.closest('.foto, .peca__midia');
      if (figura) figura.classList.remove('foto--sem-imagem', 'peca__midia--sem-imagem');
    });
  }

  document.querySelectorAll('.foto img, .peca__midia img').forEach(observarImagem);
})();
