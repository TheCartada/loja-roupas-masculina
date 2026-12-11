// main.js — hidratação dos seeds, WhatsApp e sistema de movimento progressivo.
// Base sem JS: conteúdo 100% visível. Com CSS scroll-timeline quando suportado
// e fallback via IntersectionObserver + requestAnimationFrame.

(function () {
  /* ---------- dados da loja ---------- */
  // Fonte única: js/demo-data.js (carregado antes deste arquivo).
  // O WhatsApp fica em LOJA_WHATSAPP; troque lá pelo número real da loja.
  var demo = typeof window.LOJA_DEMO !== 'undefined' ? window.LOJA_DEMO : null;
  var whatsapp = typeof window.LOJA_WHATSAPP !== 'undefined' ? window.LOJA_WHATSAPP : '';
  var consultaMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  var suportaScrollTimeline =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('animation-timeline', 'scroll()') &&
    CSS.supports('animation-timeline', 'view()');

  function limitar(valor, min, max) {
    return Math.min(max, Math.max(min, valor));
  }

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

  function whatsappValido() {
    return /^\d{10,15}$/.test(String(whatsapp || '').trim());
  }

  function montarLinkWhatsApp(mensagem) {
    if (!whatsappValido()) return '#contato';
    var texto = encodeURIComponent(mensagem)
      .replace(/%5B/g, '[')
      .replace(/%5D/g, ']');
    return 'https://wa.me/' + String(whatsapp).trim() + '?text=' + texto;
  }

  /* ---------- modo demonstração: sem número real, o botão mostra a mensagem ---------- */
  var dialogDemo = document.getElementById('demo-dialog');
  var dialogMensagem = dialogDemo ? dialogDemo.querySelector('[data-mensagem-demo]') : null;
  var botaoOrigemDialog = null;

  function abrirDialogDemo(origem, mensagem) {
    if (!dialogDemo || !dialogMensagem) return;
    botaoOrigemDialog = origem;
    dialogMensagem.textContent = mensagem;
    if (typeof dialogDemo.showModal === 'function') {
      if (!dialogDemo.open) dialogDemo.showModal();
    } else {
      dialogDemo.setAttribute('open', '');
    }
  }

  if (dialogDemo) {
    var fecharDialogDemo = function () {
      if (typeof dialogDemo.close === 'function' && dialogDemo.open) {
        dialogDemo.close();
      } else {
        dialogDemo.removeAttribute('open');
      }
      if (botaoOrigemDialog) botaoOrigemDialog.focus();
      botaoOrigemDialog = null;
    };
    dialogDemo.querySelectorAll('[data-fechar-dialog]').forEach(function (botao) {
      botao.addEventListener('click', fecharDialogDemo);
    });
    dialogDemo.addEventListener('close', function () {
      if (botaoOrigemDialog) botaoOrigemDialog.focus();
      botaoOrigemDialog = null;
    });
    dialogDemo.addEventListener('click', function (evento) {
      if (evento.target === dialogDemo) fecharDialogDemo();
    });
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

    // Sincroniza nomes das cenas no indicador do lookbook a partir dos seeds.
    if (demo.cenas && demo.cenas.length) {
      document.querySelectorAll('[data-cena-link]').forEach(function (link) {
        var idx = Number(link.getAttribute('data-cena-link'));
        if (demo.cenas[idx] && demo.cenas[idx].titulo) {
          var rotulo = link.querySelector('span:last-child');
          if (rotulo) rotulo.textContent = demo.cenas[idx].titulo;
        }
      });
    }

    // Chips de tamanho vêm da mesma fonte dos produtos.
    document.querySelectorAll('[data-chips]').forEach(function (grupo) {
      var produto = acharProduto(grupo.getAttribute('data-chips'));
      if (!produto || !produto.tamanhos) return;

      var nomeGrupo = 'tam-' + grupo.getAttribute('data-chips');
      var primeiro = grupo.querySelector('input');
      if (primeiro && primeiro.name) nomeGrupo = primeiro.name;
      var marcado = grupo.querySelector('input[type="radio"]:checked');
      var selecionado = marcado ? marcado.value : '';

      grupo.setAttribute('data-chip-count', String(produto.tamanhos.length));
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

  function sinalizarBotaoAtualizado(link) {
    if (consultaMovimento.matches) return;
    link.classList.remove('is-atualizado');
    // Força reflow para reiniciar feedback sutil quando usuário troca de chip.
    void link.offsetWidth;
    link.classList.add('is-atualizado');
  }

  function avisoDoBotao(link) {
    var raiz = link.closest('.peca, .produto__info');
    return raiz ? raiz.querySelector('.tamanho__aviso') : null;
  }

  function aplicarLinksWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach(function (link) {
      var msg = link.getAttribute('data-msg') || 'Olá! Quero falar com a loja.';
      link.href = montarLinkWhatsApp(msg);
      link.addEventListener('click', function (evento) {
        if (whatsappValido()) return;
        evento.preventDefault();
        abrirDialogDemo(link, msg);
      });
    });

    // A camisa em destaque tem dois seletores (cartão e seção Produto): um marcado marca o outro.
    ['tam-produto-card', 'tam-produto'].forEach(function (grupoNome) {
      document.querySelectorAll('input[name="' + grupoNome + '"]').forEach(function (input) {
        input.addEventListener('change', function () {
          var outroGrupo = grupoNome === 'tam-produto-card' ? 'tam-produto' : 'tam-produto-card';
          var outro = document.querySelector(
            'input[name="' + outroGrupo + '"][value="' + input.value + '"]'
          );
          if (outro) outro.checked = true;
          document
            .querySelectorAll('[data-wa-produto][data-tam-grupo="' + outroGrupo + '"]')
            .forEach(function (outroLink) {
              outroLink.dispatchEvent(new Event('atualizar-tamanho'));
            });
        });
      });
    });

    document.querySelectorAll('[data-wa-produto]').forEach(function (link) {
      var produto = acharProduto(link.getAttribute('data-produto'));
      var peca = produto ? produto.nome : (link.getAttribute('data-peca') || 'Peça');
      var grupoNome = link.getAttribute('data-tam-grupo');
      var selectId = link.getAttribute('data-tam');
      var select = selectId ? document.getElementById(selectId) : null;
      var aviso = avisoDoBotao(link);

      function atualizar(foiInteracao) {
        var tamanho = tamanhoEscolhido(link);
        link.href = montarLinkWhatsApp(mensagemPedido(peca, tamanho));
        if (tamanho) {
          link.removeAttribute('aria-disabled');
          link.textContent = 'Pedir no WhatsApp';
          if (aviso) {
            aviso.textContent = '';
            aviso.hidden = true;
          }
        } else {
          link.setAttribute('aria-disabled', 'true');
          link.textContent = 'Escolha um tamanho';
        }
        if (foiInteracao) sinalizarBotaoAtualizado(link);
      }

      link.addEventListener('atualizar-tamanho', function () { atualizar(false); });

      link.addEventListener('click', function (evento) {
        if (!tamanhoEscolhido(link)) {
          evento.preventDefault();
          if (aviso) {
            aviso.textContent = 'Escolha um tamanho para continuar.';
            aviso.hidden = false;
          }
          var primeiro = grupoNome
            ? document.querySelector('input[name="' + grupoNome + '"]')
            : null;
          if (primeiro) primeiro.focus();
          return;
        }
        if (!whatsappValido()) {
          evento.preventDefault();
          abrirDialogDemo(link, mensagemPedido(peca, tamanhoEscolhido(link)));
        }
      });

      atualizar(false);
      if (select) {
        select.addEventListener('change', function () { atualizar(true); });
      }
      if (grupoNome) {
        document.querySelectorAll('input[name="' + grupoNome + '"]').forEach(function (input) {
          input.addEventListener('change', function () { atualizar(true); });
        });
      }
    });
  }

  /* ---------- reveal ao rolar (IntersectionObserver) ---------- */
  function aplicarReveal() {
    if (consultaMovimento.matches || typeof window.IntersectionObserver === 'undefined') return;

    var elementos = document.querySelectorAll('[data-reveal], .cena, .cena__painel');
    if (!elementos.length) return;

    document.documentElement.classList.add('js-reveal');

    var observador = new window.IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    var alturaJanela = window.innerHeight || document.documentElement.clientHeight;
    elementos.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < alturaJanela * 0.94 && rect.bottom > 0) {
        el.classList.add('is-visible');
      } else {
        observador.observe(el);
      }
    });
  }

  /* ---------- scroll-spy, header, WhatsApp flutuante e fallback de scroll-timeline ---------- */
  function iniciarSistemaDeScroll() {
    var root = document.documentElement;
    var header = document.querySelector('.site-header');
    var hero = document.getElementById('hero');
    var waFlutuante = document.querySelector('.wa-flutuante');
    var tabelaMedidas = document.querySelector('#produto .tabela');
    var historiaTexto = document.querySelector('#historia .historia__texto');
    var contatoSec = document.getElementById('contato');
    var cartadaSec = document.getElementById('quero-uma-loja-dessa');
    var footerEl = document.querySelector('.site-footer');
    var produtoFoto = document.querySelector('.produto__foto');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
    var cenas = Array.prototype.slice.call(document.querySelectorAll('.cena'));
    var cenaAtualEl = document.querySelector('[data-cena-atual]');
    var cenaNomeEl = document.querySelector('[data-cena-nome]');
    var cenaLinks = Array.prototype.slice.call(document.querySelectorAll('[data-cena-link]'));
    var capituloEl = document.querySelector('.capitulo');
    var hudEl = document.querySelector('.capitulo__hud');
    var botoesProduto = Array.prototype.slice.call(
      document.querySelectorAll('.peca__wa, .produto__cta')
    );

    var secoesNav = navLinks.map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      return sec ? { link: link, sec: sec } : null;
    }).filter(Boolean).sort(function (a, b) {
      return a.sec.offsetTop - b.sec.offsetTop;
    });

    var cenaTitulos = cenas.map(function (cena, idx) {
      if (demo && demo.cenas && demo.cenas[idx] && demo.cenas[idx].titulo) {
        return demo.cenas[idx].titulo;
      }
      var h3 = cena.querySelector('h3');
      return h3 ? h3.textContent.trim() : 'Cena ' + (idx + 1);
    });

    var ultimoCenaIdx = -1;
    var agendado = false;

    function atualizarEstadoScroll() {
      agendado = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      var reduzido = consultaMovimento.matches;

      // 1. Header encolhe e ganha fundo translúcido ao rolar
      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 24);
      }

      // 2. Botão flutuante WhatsApp aparece depois do hero e cede espaço ao fim da página / tabelas
      if (waFlutuante) {
        var passouHero = hero
          ? hero.getBoundingClientRect().bottom < Math.max(120, vh * 0.32)
          : scrollY > 360;
        var noFim =
          (contatoSec && contatoSec.getBoundingClientRect().top < vh - 16) ||
          (cartadaSec && cartadaSec.getBoundingClientRect().top < vh - 16) ||
          (footerEl && footerEl.getBoundingClientRect().top < vh);
        var cobreTabela = tabelaMedidas && (function () {
          var tr = tabelaMedidas.getBoundingClientRect();
          return tr.height > 0 && tr.bottom > vh - 96 && tr.top < vh - 4;
        })();
        var cobreHistoria = historiaTexto && (function () {
          var hr = historiaTexto.getBoundingClientRect();
          return hr.height > 0 && hr.bottom > vh - 96 && hr.top < vh - 4;
        })();
        var cobreBotaoProduto = botoesProduto.some(function (el) {
            var r = el.getBoundingClientRect();
            return r.height > 0 && r.bottom > vh - 120 && r.top < vh - 4;
          });
        waFlutuante.classList.toggle('is-visible', Boolean(
          passouHero && !noFim && !cobreTabela && !cobreHistoria && !cobreBotaoProduto
        ));
      }

      // 3. Menu com seção ativa destacada conforme o scroll
      if (secoesNav.length) {
        var headerH = header ? header.offsetHeight : 80;
        var linhaAtivacao = headerH + vh * 0.34;
        var ativo = null;

        for (var i = 0; i < secoesNav.length; i += 1) {
          var rect = secoesNav[i].sec.getBoundingClientRect();
          if (rect.top <= linhaAtivacao) ativo = secoesNav[i];
        }

        // Limpa destaque se ainda estiver no topo do hero antes da primeira seção relevante
        if (ativo && ativo.sec.getBoundingClientRect().bottom < headerH) {
          ativo = null;
        }

        secoesNav.forEach(function (item) {
          var ehAtivo = ativo && item.link === ativo.link;
          item.link.classList.toggle('is-active', Boolean(ehAtivo));
          if (ehAtivo) {
            item.link.setAttribute('aria-current', 'location');
          } else {
            item.link.removeAttribute('aria-current');
          }
        });
      }

      // 4. Contador 01 / 02 / 03 do lookbook acompanhando o scroll
      if (cenas.length && capituloEl) {
        var cenaIdx = 0;
        var gatilho = vh * 0.45;
        for (var c = 0; c < cenas.length; c += 1) {
          if (cenas[c].getBoundingClientRect().top <= gatilho) {
            cenaIdx = c;
          }
        }

        if (cenaIdx !== ultimoCenaIdx) {
          ultimoCenaIdx = cenaIdx;
          if (cenaAtualEl) cenaAtualEl.textContent = '0' + (cenaIdx + 1);
          if (cenaNomeEl && cenaTitulos[cenaIdx]) cenaNomeEl.textContent = cenaTitulos[cenaIdx];
          cenaLinks.forEach(function (cl) {
            var idxLink = Number(cl.getAttribute('data-cena-link'));
            if (idxLink === cenaIdx) {
              cl.setAttribute('aria-current', 'step');
            } else {
              cl.removeAttribute('aria-current');
            }
          });
        }

        var capRect = capituloEl.getBoundingClientRect();
        var capTotal = Math.max(1, capRect.height - vh);
        var capP = limitar(-capRect.top / capTotal, 0, 1);
        root.style.setProperty('--capitulo-p', (0.12 + capP * 0.88).toFixed(3));

        // O painel preso não pode vazar sobre a Coleção quando o capítulo acaba.
        if (hudEl) {
          var headerHAtual = header ? header.offsetHeight : 80;
          hudEl.classList.toggle('capitulo__hud--oculto', capRect.bottom <= headerHAtual + 8);
        }
      }

      // 5. Fallback em JS quando CSS scroll-timeline não é suportado
      if (!suportaScrollTimeline && !reduzido) {
        root.style.setProperty('--scroll-p', limitar(scrollY / maxScroll, 0, 1).toFixed(4));

        if (hero) {
          var heroRect = hero.getBoundingClientRect();
          var heroP = limitar(-heroRect.top / Math.max(1, heroRect.height), 0, 1);
          root.style.setProperty('--hero-p', heroP.toFixed(4));
        }

        cenas.forEach(function (cena) {
          var r = cena.getBoundingClientRect();
          var distancia = vh + r.height;
          var p = limitar((vh - r.top) / Math.max(1, distancia), 0, 1);
          cena.style.setProperty('--scene-p', p.toFixed(4));
        });

        if (produtoFoto) {
          var pr = produtoFoto.getBoundingClientRect();
          var centro = pr.top + pr.height / 2;
          var norm = limitar((vh / 2 - centro) / (vh / 2 + pr.height / 2), -1, 1);
          root.style.setProperty('--produto-p', norm.toFixed(4));
        }
      }
    }

    function solicitarAtualizacao() {
      if (agendado) return;
      agendado = true;
      window.requestAnimationFrame(atualizarEstadoScroll);
    }

    window.addEventListener('scroll', solicitarAtualizacao, { passive: true });
    window.addEventListener('resize', solicitarAtualizacao, { passive: true });
    atualizarEstadoScroll();

    // Scroll suave nos âncoras com foco acessível no destino
    document.querySelectorAll('a[href^="#"]').forEach(function (ancora) {
      // Botões de WhatsApp no modo demonstração têm href "#contato" provisório;
      // quem manda neles é o diálogo de demonstração, não a rolagem suave.
      if (ancora.hasAttribute('data-wa') || ancora.hasAttribute('data-wa-produto')) return;
      var hash = ancora.getAttribute('href');
      if (!hash || hash.length < 2) return;
      ancora.addEventListener('click', function (evento) {
        var destino = document.getElementById(hash.slice(1));
        if (!destino) return;
        evento.preventDefault();
        destino.scrollIntoView({
          behavior: consultaMovimento.matches ? 'auto' : 'smooth',
          block: 'start'
        });
        if (window.history && window.history.pushState) {
          window.history.pushState(null, '', hash);
        }
        if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
        try {
          destino.focus({ preventScroll: true });
        } catch (e) {
          // Navegadores sem suporte a preventScroll ignoram o foco programático.
        }
      });
    });
  }

  aplicarDadosDemo();
  aplicarLinksWhatsApp();
  aplicarReveal();
  iniciarSistemaDeScroll();

  function aplicarMovimento() {
    document.documentElement.classList.toggle('reduced-motion', consultaMovimento.matches);
    if (consultaMovimento.matches) {
      document.documentElement.classList.remove('js-reveal');
    } else {
      aplicarReveal();
    }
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
