// Player das aulas do sistema do professor: abre a aula em tela cheia (para o projetor ou o tablet),
// com o professor-avatar, o tabuleiro do site, a teoria passo a passo, os exercícios da turma e o
// desafio final. Usa motor/xadrez.js e motor/tabuleiro.js (os mesmos da seção Aprender do site).
//
//   AulaPlayer.abre(aula, { serie: '1º ano', base: 'aulas/', aoRegistrar: function () { ... } });
(function () {
  'use strict';
  var X = window.Xadrez;
  var FEN = { vazio: '8/8/8/8/8/8/8/8 w - - 0 1', inicial: X.INICIO };
  var ACERTOS = ['Isso aí!', 'Mandou bem!', 'Boa! Olho de enxadrista.', 'Exatamente!', 'Muito bem, turma!'];
  var ERROS = ['Não é esse. Olha de novo!', 'Quase! Tenta outro.', 'Hmm, esse não. Respira e procura.', 'Esse não resolve. Tenta mais uma.'];
  var POSES_EXPLICAR = ['explicando', 'gesto-aponta', 'mostrando', 'gesto-aqui', 'gesto-oferece', 'gesto-vem', 'gesto-convida', 'gesto-pensa'];
  var VARIA = {
    apresentando: ['apresentando', 'gesto-cinco'], comemorando: ['comemorando', 'vibrando', 'joinha', 'piscadinha'],
    aprovando: ['aprovando', 'joinha', 'humilde'], surpreso: ['surpreso', 'espanto'], atencao: ['atencao', 'espera', 'duvida'],
    pensativo: ['pensativo', 'confuso', 'gesto-pensa'], curioso: ['curioso', 'gesto-convida', 'mostrando']
  };
  // ilustrações animadas: [emojis, animação]
  var ILUSTRA = {
    escada: ['🪜', 'sobe'], coroa: ['👑', 'pulsa'], trem: ['🚂', 'anda'], escorregador: ['🛝', 'pula'], cavalinho: ['🐴', 'pula'],
    soldado: ['💂', 'pula'], castelo: ['🏰', 'pulsa'], beijo: ['😘', 'pulsa'], garfo: ['🍴', 'treme'], alfinete: ['📌', 'treme'],
    lupa: ['🔍', 'anda'], aguia: ['🦅', 'voa'], moedas: ['🪙🪙🪙', 'pula'], escudo: ['🛡️', 'pulsa'], alvo: ['🎯', 'gira'],
    trofeu: ['🏆', 'pula'], aperto: ['🤝', 'pulsa'], estrela: ['⭐⭐⭐', 'pula'], rua: ['🛣️', 'anda'], predio: ['🏢', 'sobe'],
    endereco: ['🏠', 'pula'], raio: ['⚡', 'treme'], perigo: ['🚨', 'treme'], corredor: ['🚪', 'treme'], empate: ['🫧🤝', 'pulsa'],
    festa: ['🎉🎈🎊', 'pula'], nham: ['😋', 'pulsa'], presente: ['🎁', 'treme'], alarme: ['⏰', 'treme'], balanca: ['⚖️', 'treme'],
    quebracabeca: ['🧩', 'gira'], corrida: ['🏃', 'anda'], corre: ['🏃', 'anda'], mapa: ['🗺️', 'pulsa'], pastor: ['🐑', 'pula'],
    muro: ['🧱🧱', 'pula'], foguete: ['🚀', 'voa'], mao: ['✋', 'treme'], silencio: ['🤫', 'pulsa']
  };

  function el(tag, classe, html) { var e = document.createElement(tag); if (classe) e.className = classe; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function formata(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>'); }
  function fen(f) { return FEN[f] || f || FEN.vazio; }
  function oposto(c) { return c === 'w' ? 'b' : 'w'; }
  function sorteia(l) { return l[Math.floor(Math.random() * l.length)]; }
  function vez(cor) { return '<i class="bolinha' + (cor === 'b' ? ' pretas' : '') + '"></i>' + (cor === 'b' ? 'Pretas jogam' : 'Brancas jogam'); }
  // vale o lance exato ou um equivalente (capturar na mesma casa, ou o mesmo tipo de peça na mesma casa)
  function vale(pos, l, esperado) {
    if (X.uci(l) === esperado) return true;
    var e = X.deUCI(pos, esperado);
    if (!e || l.para !== e.para) return false;
    if (e.promo && l.promo !== e.promo) return false;
    return e.captura || e.enPassant ? !!(l.captura || l.enPassant) : l.peca === e.peca;
  }

  var aberto = null;
  function abre(aula, op) {
    fecha();
    op = op || {};
    var base = op.base || 'aulas/', timers = [], vezDaTela = 0;
    function depois(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; }
    function limpaTimers() { timers.splice(0).forEach(clearTimeout); }

    var raiz = el('div', 'aula-player tt-' + (op.tabuleiro || 'express') + ' pc-' + (op.pecas || 'express'));
    raiz.setAttribute('role', 'dialog');
    raiz.setAttribute('aria-label', aula.titulo);
    var topo = el('div', 'ap-topo');
    topo.appendChild(el('span', 'ap-icone', esc(aula.icone || '♟️')));
    topo.appendChild(el('div', 'ap-tit', '<small>' + esc((op.serie || '') + (aula.semana ? ' · Aula ' + aula.semana : '')) + '</small><b>' + esc(aula.titulo) + '</b>'));
    var etapas = el('div', 'ap-etapas');
    var NOMES = [['capa', 'Início'], ['teoria', 'Teoria'], ['exercicios', 'Exercícios'], ['desafio', 'Desafio']], botoesEtapa = {}, feitas = {};
    NOMES.forEach(function (n) {
      var b = el('button', 'ap-etapa', n[1]); b.type = 'button';
      b.addEventListener('click', function () { vai(n[0]); });
      botoesEtapa[n[0]] = b; etapas.appendChild(b);
    });
    topo.appendChild(etapas);
    var bTela = el('button', 'ap-x', '⛶'); bTela.type = 'button'; bTela.title = 'Tela cheia (F)';
    bTela.addEventListener('click', telaCheia);
    var bFecha = el('button', 'ap-x', '✕'); bFecha.type = 'button'; bFecha.title = 'Fechar (Esc)';
    bFecha.addEventListener('click', fecha);
    topo.appendChild(bTela); topo.appendChild(bFecha);
    var corpo = el('div', 'ap-corpo');
    raiz.appendChild(topo); raiz.appendChild(corpo);
    document.body.appendChild(raiz);
    document.documentElement.style.overflow = 'hidden';

    function telaCheia() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (raiz.requestFullscreen) raiz.requestFullscreen().catch(function () {});
    }
    var teclaAtual = null;
    function tecla(ev) {
      if (ev.key === 'Escape' && !document.fullscreenElement) { fecha(); return; }
      if (ev.key === 'f' || ev.key === 'F') { telaCheia(); return; }
      if (teclaAtual) teclaAtual(ev);
    }
    document.addEventListener('keydown', tecla);
    aberto = { fecha: function () { limpaTimers(); document.removeEventListener('keydown', tecla); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); raiz.remove(); document.documentElement.style.overflow = ''; } };

    // ------------------------------------------------------------ peças da tela
    var faltam = {};
    function poeAvatar(img, pose) {
      var lista = [pose, 'explicando'].filter(function (p, i, a) { return p && !faltam[p] && a.indexOf(p) === i; });
      (function tenta(k) {
        if (k >= lista.length) { img.onerror = null; img.src = base + 'avatar/placeholder.svg'; return; }
        img.onerror = function () { faltam[lista[k]] = true; tenta(k + 1); };
        img.src = base + 'avatar/' + (op.camiseta && op.camiseta !== 'express' ? op.camiseta + '/' : '') + lista[k] + '.webp';
      })(0);
    }
    function professor() {
      var caixa = el('div', 'prof'), img = el('img', 'prof-avatar'), balao = el('div', 'prof-balao'), n = 0, ultima = '';
      img.alt = ''; caixa.appendChild(img); caixa.appendChild(balao);
      return {
        el: caixa,
        fala: function (texto, pose) {
          var v = VARIA[pose];
          if (v) { pose = v[n++ % v.length]; if (pose === ultima) pose = v[n++ % v.length]; }
          ultima = pose; poeAvatar(img, pose);
          balao.innerHTML = formata(texto);
          balao.classList.remove('fala'); void balao.offsetWidth; balao.classList.add('fala');
        }
      };
    }
    function ilustracao() {
      var caixa = el('div', 'ap-ilustra');
      return {
        el: caixa,
        mostra: function (nome) {
          var d = ILUSTRA[nome];
          caixa.className = 'ap-ilustra';
          if (!d && nome !== 'tres') { caixa.innerHTML = ''; return; }
          caixa.innerHTML = nome === 'tres' ? '<span class="tres">1</span><span class="tres">2</span><span class="tres">3</span>'
            : Array.from(d[0]).filter(function (c) { return !/[️‍]/.test(c); }).map(function (c) { return '<span>' + c + '</span>'; }).join('');
          void caixa.offsetWidth;
          caixa.className = 'ap-ilustra entra an-' + (d ? d[1] : 'pula');
        }
      };
    }
    function botao(html, classe, f) { var b = el('button', 'ap-bt ' + (classe || ''), html); b.type = 'button'; b.addEventListener('click', f); return b; }
    function palco() {
      corpo.innerHTML = ''; corpo.classList.remove('com-opcoes', 'questao');
      var tab = el('div', 'ap-tab'), moldura = el('div'), lado = el('div', 'ap-lado');
      tab.appendChild(moldura); corpo.appendChild(tab); corpo.appendChild(lado);
      var T = new window.Tabuleiro(moldura, { pecas: base + (op.pecas && op.pecas !== 'express' ? 'pecas-' + op.pecas + '/' : 'pecas/') });
      return { T: T, tab: tab, moldura: moldura, lado: lado };
    }
    function selo(moldura) { var s = el('div', 'tab-certo', '✓'); moldura.appendChild(s); depois(function () { s.remove(); }, 1300); }
    function confete() {
      var c = el('div', 'ap-confete'), cores = ['#ffd36b', '#2ee6ff', '#ff4fd8', '#7cff5a', '#a06bff', '#fff'];
      for (var i = 0; i < 90; i++) {
        var p = el('i');
        p.style.left = Math.random() * 100 + '%';
        p.style.background = cores[i % cores.length];
        p.style.animationDuration = (2 + Math.random() * 2.5) + 's';
        p.style.animationDelay = Math.random() * .8 + 's';
        c.appendChild(p);
      }
      raiz.appendChild(c); depois(function () { c.remove(); }, 5500);
    }

    // ------------------------------------------------------------ navegação entre etapas
    function vai(etapa) {
      limpaTimers(); vezDaTela++; teclaAtual = null;
      Object.keys(botoesEtapa).forEach(function (k) { botoesEtapa[k].classList.toggle('atual', k === etapa); botoesEtapa[k].classList.toggle('feita', !!feitas[k] && k !== etapa); });
      if (etapa === 'capa') capa();
      else if (etapa === 'teoria') teoria();
      else if (etapa === 'exercicios') questoes((aula.exercicios || {}).itens || [], 'exercicios', (aula.exercicios || {}).instrucao);
      else if (etapa === 'desafio') questoes(aula.avaliacao || [], 'desafio');
      else fim(etapa);
    }

    function capa() {
      corpo.innerHTML = '';
      var c = el('div', 'ap-capa');
      c.appendChild(el('div', 'grande', esc(aula.icone || '♟️')));
      c.appendChild(el('div', 'sem', esc((op.serie || '') + (aula.semana ? ' · Aula ' + aula.semana : '') + (aula.bimestre ? ' · ' + aula.bimestre + 'º bimestre' : ''))));
      c.appendChild(el('h1', '', esc(aula.titulo)));
      var prof = professor(); c.appendChild(prof.el);
      prof.fala(aula.abertura || 'Vamos começar?', 'apresentando');
      var bs = el('div', 'botoes');
      bs.appendChild(botao('Começar ▶', 'ouro pulsa', function () { vai('teoria'); }));
      bs.appendChild(botao('📋 Plano da aula', '', plano));
      c.appendChild(bs);
      corpo.appendChild(c);
      teclaAtual = function (ev) { if (ev.key === 'ArrowRight' || ev.key === 'Enter') vai('teoria'); };
      function plano() {
        var p = el('div', 'ap-plano');
        p.innerHTML = '<div><b>Objetivo</b>' + esc(aula.objetivo || '') + '</div>' +
          '<div><b>Roteiro (50 min)</b>Abertura e teoria no projetor (15 min) · Exercícios com a turma (10 min) · Atividade (15 min) · Desafio final (10 min)</div>' +
          (aula.atividade ? '<div><b>Atividade em sala</b>' + esc(aula.atividade) + '</div>' : '') +
          '<div><b>Na tela</b>' + (aula.teoria || []).length + ' passos de teoria · ' + (((aula.exercicios || {}).itens || []).length) + ' exercícios · ' + (aula.avaliacao || []).length + ' desafios</div>';
        bs.replaceWith(p);
        var b2 = el('div', 'botoes'); b2.appendChild(botao('Começar ▶', 'ouro', function () { vai('teoria'); })); c.appendChild(b2);
      }
    }

    function teoria() {
      var passos = aula.teoria || [], i = 0, feitos = {}, errosNoPasso = 0, vezDoPasso = 0;
      var P = palco(), T = P.T, prof = professor(), il = ilustracao();
      var cont = el('div', 'ap-cont', '<span></span><div class="ap-barra"><i></i></div>');
      var quem = el('p', 'ap-vez');
      var nav = el('div', 'ap-nav');
      var antes = botao('‹', '', function () { mostra(i - 1); });
      var segue = botao('Próximo ›', 'ouro', function () {
        if (segue.disabled) return;
        if (i < passos.length - 1) mostra(i + 1); else { feitas.teoria = true; vai('exercicios'); }
      });
      nav.appendChild(antes); nav.appendChild(segue);
      [cont, il.el, quem, prof.el, nav].forEach(function (e) { P.lado.appendChild(e); });
      function libera(sim) { segue.disabled = !sim; segue.classList.toggle('pulsa', !!(sim && passos[i].interativo && feitos[i])); }
      function mostra(k) {
        if (k < 0 || k >= passos.length) return;
        i = k; vezDoPasso++; errosNoPasso = 0;
        var meu = vezDoPasso, passo = passos[i];
        cont.firstChild.textContent = 'Explicação · passo ' + (i + 1) + ' de ' + passos.length;
        cont.querySelector('i').style.width = ((i + 1) / passos.length * 100) + '%';
        antes.disabled = i === 0;
        segue.textContent = i === passos.length - 1 ? 'Exercícios ›' : 'Próximo ›';
        T.modo('nenhum');
        T.posicao(fen(passo.fen), passo.lado || 'w');
        P.tab.hidden = false;
        var pose = passo.pose || POSES_EXPLICAR[i % POSES_EXPLICAR.length];
        prof.fala(passo.texto, pose);
        il.mostra(passo.ilustra || (i === 0 ? aula.ilustra : ''));
        var marcas = { destaques: passo.destaques, setas: passo.setas, rotulos: passo.rotulos };
        var lances = (passo.animacao || []).slice();
        (function anima() {
          if (meu !== vezDoPasso) return;
          if (!lances.length) { T.desenho(marcas); return; }
          depois(function () { if (meu === vezDoPasso) T.joga(lances.shift(), anima); }, 700);
        })();
        var it = passo.interativo;
        quem.innerHTML = it && it.lance ? vez(T.estado().vez) : '';
        libera(!it || feitos[i]);
        if (!it) return;
        function acertou() {
          feitos[i] = true; T.modo('nenhum'); selo(P.moldura);
          prof.fala(it.acerto || sorteia(ACERTOS), 'comemorando');
          libera(true);
        }
        function errou(texto) {
          errosNoPasso++;
          prof.fala(it.erro || texto, 'atencao');
          if (errosNoPasso >= 2) {
            if (it.casa) T.marcaCasas('dica', [it.casa]);
            else T.desenho({ setas: [{ de: it.lance.slice(0, 2), para: it.lance.slice(2, 4), cor: 'verde' }] });
          }
        }
        if (it.casa) {
          T.modo('casa', { aoTocar: function (c) {
            if (c === it.casa) { T.marcaCasas('dica', []); T.marcaCasas('certa', [c]); acertou(); return; }
            T.marcaCasas('errou', [c]); depois(function () { T.marcaCasas('errou', []); }, 700);
            errou('Essa é a ==' + c + '==. Quase! Tenta de novo.');
          } });
        } else if (it.lance) {
          // o lance só vale depois que a animação do passo terminar
          var espera = function () {
            if (meu !== vezDoPasso) return;
            if (lances.length) { depois(espera, 300); return; }
            var antesDoLance = T.estado(), certo = X.deUCI(antesDoLance, it.lance), daMate = certo && X.ehMate(X.joga(antesDoLance, certo));
            T.modo('lance', { cor: antesDoLance.vez, aoTentar: function (l) {
              if (vale(T.estado(), l, it.lance) || (daMate && X.ehMate(X.joga(T.estado(), l)))) { T.aplica(l); acertou(); }
              else { T.erra(l); errou(sorteia(ERROS)); }
            } });
          };
          espera();
        }
      }
      teclaAtual = function (ev) {
        if (ev.key === 'ArrowRight' && !segue.disabled) segue.click();
        if (ev.key === 'ArrowLeft') mostra(i - 1);
      };
      mostra(0);
    }

    // exercícios (sem nota) e desafio final (com placar)
    function questoes(itens, etapa, instrucaoGeral) {
      if (!itens.length) { feitas[etapa] = true; vai(etapa === 'exercicios' ? 'desafio' : 'fim'); return; }
      var res = {}, j = 0, item, linha, passo, erros, viu, dicas, terminou, vezDoItem = 0;
      var P = palco(), T = P.T, prof = professor();
      corpo.classList.add('questao');
      var rotulo = el('div', 'ap-rotulo');
      var trilha = el('ol', 'ap-trilha');
      itens.forEach(function (_, k) { trilha.appendChild(el('li', '', String(k + 1))); });
      var faixa = el('div', 'ap-faixa'), perg = el('div', 'ap-pergunta'), quem = el('p', 'ap-vez');
      faixa.appendChild(perg); faixa.appendChild(quem);
      var opcoes = el('div', 'ap-opcoes'); opcoes.hidden = true;
      var acoes = el('div', 'ap-acoes');
      var bDica = botao('💡 Dica', '', dica), bSol = botao('Ver solução', '', verSolucao), bProx = botao('Próximo ›', 'ouro', proximo);
      [bDica, bSol, bProx].forEach(function (b) { acoes.appendChild(b); });
      [rotulo, trilha, faixa, prof.el, opcoes, acoes].forEach(function (e) { P.lado.appendChild(e); });

      function marcaTrilha() {
        var nCertos = Object.keys(res).filter(function (k) { return res[k] === 'certo'; }).length;
        rotulo.innerHTML = '<b>' + (etapa === 'desafio' ? 'Desafio' : 'Exercício') + ' ' + (j + 1) + ' de ' + itens.length + '</b>' +
          (etapa === 'desafio' ? '<span>' + nCertos + (nCertos === 1 ? ' acerto' : ' acertos') + ' até agora</span>' : '<span>sem nota: é para treinar</span>');
        Array.prototype.forEach.call(trilha.children, function (b, k) {
          var r = res[k];
          b.className = (k === j ? 'atual' : '') + (r === 'certo' ? ' certo' : r === 'errado' ? ' errado' : '');
          b.textContent = r === 'certo' ? '✓' : r === 'errado' ? '✗' : String(k + 1);
        });
      }
      function botoes() {
        bProx.hidden = !terminou; bDica.hidden = bSol.hidden = terminou;
        bProx.textContent = j === itens.length - 1 ? (etapa === 'desafio' ? 'Ver resultado ›' : 'Desafio final ›') : 'Próximo ›';
        if (terminou) bProx.classList.add('pulsa'); else bProx.classList.remove('pulsa');
      }
      function carrega(k) {
        j = k; vezDoItem++; item = itens[k];
        erros = 0; viu = false; dicas = 0; terminou = false; passo = 0;
        var meu = vezDoItem;
        marcaTrilha(); botoes();
        perg.textContent = item.pergunta || instrucaoGeral || 'Faça o melhor lance';
        opcoes.hidden = true; P.tab.hidden = false;
        corpo.classList.toggle('com-opcoes', item.tipo === 'multipla');
        if (item.tipo === 'multipla') {
          quem.innerHTML = '';
          P.tab.hidden = !item.fen;
          T.posicao(fen(item.fen), item.lado || 'w');
          T.desenho({ destaques: item.destaques, setas: item.setas });
          T.modo('nenhum');
          opcoes.innerHTML = ''; opcoes.hidden = false;
          item.opcoes.forEach(function (texto, n) {
            var b = el('button', 'ap-opcao', '<b>' + 'ABCD'[n] + '</b><span>' + esc(texto) + '</span>'); b.type = 'button';
            b.addEventListener('click', function () {
              if (terminou) return;
              if (n === item.correta) { b.classList.add('certa'); Array.prototype.forEach.call(opcoes.children, function (o) { o.disabled = true; }); acertou(); return; }
              b.classList.add('errada'); b.disabled = true; errou();
            });
            opcoes.appendChild(b);
          });
          prof.fala(item.fen ? 'Olhem bem a posição e escolham.' : 'Pensem bem e escolham.', 'curioso');
          return;
        }
        if (item.tipo === 'casa') {
          var cor = 'w';
          if (item.origem) { var p = X.deFEN(fen(item.fen)).casas[X.casaParaIndice(item.origem)]; cor = p && p === p.toUpperCase() ? 'w' : 'b'; }
          quem.innerHTML = item.origem ? vez(cor) : '';
          T.posicao(fen(item.fen), item.lado || 'w');
          if (item.origem) T.marcaCasas('origem', [item.origem]);
          prof.fala(item.origem ? 'Toquem na casa certa, ou arrastem a peça até lá.' : 'Toquem na casa certa.', 'curioso');
          T.modo('casa', { aoTocar: tocou, origem: item.origem });
          return;
        }
        linha = item.tipo === 'lichess' ? item.lances : item.solucao;
        var inicio = X.deFEN(fen(item.fen)), corJ = item.tipo === 'lichess' ? oposto(inicio.vez) : inicio.vez;
        quem.innerHTML = vez(corJ);
        T.posicao(fen(item.fen), corJ);
        T.modo('nenhum');
        prof.fala(linha.length > 1 ? 'Sua vez. Eu respondo pelo adversário!' : 'Sua vez. Achem o lance!', 'curioso');
        if (item.tipo === 'lichess') depois(function () { if (meu === vezDoItem) T.joga(linha[0], function () { passo = 1; suaVez(); }); }, 650);
        else suaVez();
      }
      function suaVez() { T.modo('lance', { cor: T.estado().vez, aoTentar: tentou }); }
      function tentou(l) {
        var antes = T.estado(), esperado = linha[passo], dep = X.joga(antes, l);
        if (vale(antes, l, esperado) || X.ehMate(dep)) {
          T.aplica(l);
          if (X.ehMate(dep) || passo + 1 >= linha.length) { acertou(); return; }
          passo++; T.modo('nenhum');
          prof.fala('Boa! Continua...', 'comemorando');
          var meu = vezDoItem;
          depois(function () { if (meu === vezDoItem) T.joga(linha[passo], function () { passo++; suaVez(); }); }, 650);
          return;
        }
        T.erra(l); errou();
      }
      function tocou(c) {
        if ((item.resposta || []).indexOf(c) >= 0) { T.marcaCasas('dica', []); T.marcaCasas('certa', [c]); acertou(); return; }
        T.marcaCasas('errou', [c]); depois(function () { T.marcaCasas('errou', []); }, 700);
        errou('Essa é a ==' + c + '==. ' + sorteia(ERROS));
      }
      function errou(t) {
        erros++;
        if (!res[j]) { res[j] = 'errado'; marcaTrilha(); }
        prof.fala(t || sorteia(ERROS), 'atencao');
      }
      function acertou() {
        terminou = true; T.modo('nenhum');
        if (!erros && !viu) res[j] = 'certo';
        marcaTrilha(); botoes(); selo(P.moldura);
        if (!P.tab.hidden) { P.moldura.classList.add('venceu'); depois(function () { P.moldura.classList.remove('venceu'); }, 900); }
        prof.fala((erros ? 'Achou! Errar antes faz parte do caminho.' : sorteia(ACERTOS)) + (item.explicacao ? ' ' + item.explicacao : ''), 'comemorando');
      }
      function dica() {
        dicas++;
        if (item.tipo === 'multipla') { prof.fala(item.dica || 'Descarte primeiro a opção que com certeza está errada.', 'pensativo'); return; }
        if (item.tipo === 'casa') {
          if (dicas === 1 && item.dica) prof.fala(item.dica, 'pensativo');
          else { T.marcaCasas('dica', item.resposta); prof.fala('Olhem as casas piscando.', 'explicando'); }
          return;
        }
        var e = linha[passo];
        if (dicas === 1) { T.marcaCasas('dica', [e.slice(0, 2)]); prof.fala(item.dica || 'Olhem bem para esta peça.', 'pensativo'); }
        else { T.desenho({ setas: [{ de: e.slice(0, 2), para: e.slice(2, 4), cor: 'verde' }] }); prof.fala('A seta mostra o caminho.', 'explicando'); }
      }
      function verSolucao() {
        viu = true; res[j] = 'errado'; terminou = true; botoes(); marcaTrilha();
        vezDoItem++; var meu = vezDoItem;
        T.modo('nenhum');
        if (item.tipo === 'multipla') {
          Array.prototype.forEach.call(opcoes.children, function (o, n) { o.disabled = true; if (n === item.correta) o.classList.add('certa'); });
          prof.fala('Era **' + esc(item.opcoes[item.correta]) + '**. ' + (item.explicacao || ''), 'explicando');
        } else if (item.tipo === 'casa') {
          T.marcaCasas('certa', item.resposta);
          prof.fala(item.explicacao || 'As casas certas estão marcadas em verde.', 'explicando');
        } else {
          var resto = linha.slice(passo);
          prof.fala(item.explicacao || 'Olhem a solução.', 'explicando');
          (function anda() {
            if (meu !== vezDoItem || !resto.length) return;
            depois(function () { if (meu === vezDoItem) T.joga(resto.shift(), anda); }, 700);
          })();
        }
      }
      function proximo() {
        if (!terminou) return;
        if (j < itens.length - 1) { carrega(j + 1); return; }
        feitas[etapa] = true;
        if (etapa === 'exercicios') vai('desafio');
        else {
          var certos = Object.keys(res).filter(function (k) { return res[k] === 'certo'; }).length;
          fim('fim', certos, itens.length);
        }
      }
      teclaAtual = function (ev) { if ((ev.key === 'ArrowRight' || ev.key === 'Enter') && terminou) proximo(); };
      carrega(0);
    }

    function fim(_, certos, total) {
      corpo.innerHTML = '';
      Object.keys(botoesEtapa).forEach(function (k) { botoesEtapa[k].classList.remove('atual'); botoesEtapa[k].classList.toggle('feita', !!feitas[k]); });
      var c = el('div', 'ap-capa');
      c.appendChild(el('div', 'grande', '🏆'));
      c.appendChild(el('h1', '', 'Aula concluída!'));
      if (total) c.appendChild(el('div', 'nota', 'A turma acertou <b>' + certos + ' de ' + total + '</b> desafios'));
      var prof = professor(); c.appendChild(prof.el);
      prof.fala(total && certos === total ? 'Gabaritou o desafio! Que turma campeã!' : 'Parabéns, turma! Na próxima semana tem mais.', 'comemorando');
      var bs = el('div', 'botoes');
      if (op.aoRegistrar) bs.appendChild(botao('✔ Registrar aula e liberar conquista', 'ouro', function () { fecha(); op.aoRegistrar(); }));
      bs.appendChild(botao('↺ Rever a teoria', '', function () { vai('teoria'); }));
      bs.appendChild(botao('Fechar', '', fecha));
      c.appendChild(bs);
      corpo.appendChild(c);
      confete();
    }

    vai(op.etapa || 'capa');
  }
  function fecha() { if (aberto) { aberto.fecha(); aberto = null; } }

  window.AulaPlayer = { abre: abre, fecha: fecha, ilustracoes: Object.keys(ILUSTRA).concat('tres') };
})();
