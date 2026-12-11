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
    var soQuestoes = op.etapa === 'livre' || !!op.prova;   // tabuleiro livre, prova e desafio do dia: sem etapas nem cronômetro
    if (!soQuestoes) topo.appendChild(etapas);
    var bTela = el('button', 'ap-x', '⛶'); bTela.type = 'button'; bTela.title = 'Tela cheia (F)';
    bTela.addEventListener('click', telaCheia);
    var bFecha = el('button', 'ap-x', '✕'); bFecha.type = 'button'; bFecha.title = 'Fechar (Esc)';
    bFecha.addEventListener('click', fecha);
    // cronômetro da teoria (uns 20 minutos; o resto da aula é partida): começa ao entrar na teoria
    var relogio = el('button', 'ap-relogio'); relogio.type = 'button'; relogio.title = 'Tempo de teoria: clique (ou T) para pausar';
    var minutos = op.minutosTeoria || 20, resta = minutos * 60, rodando = false, tique = null;
    function mostraRelogio() {
      var m = Math.floor(Math.max(resta, 0) / 60), s2 = Math.max(resta, 0) % 60;
      relogio.innerHTML = resta > 0 ? '⏱ ' + m + ':' + (s2 < 10 ? '0' : '') + s2 + (rodando ? '' : ' <small>pausado</small>') : '⏰ Hora das partidas!';
      relogio.classList.toggle('pouco', resta > 0 && resta <= 120);
      relogio.classList.toggle('acabou', resta <= 0);
      relogio.classList.toggle('pausado', !rodando && resta > 0);
    }
    function liga(sim) {
      if (resta <= 0) return;
      rodando = sim; clearInterval(tique);
      if (sim) tique = setInterval(function () { resta--; if (resta <= 0) { rodando = false; clearInterval(tique); } mostraRelogio(); }, 1000);
      mostraRelogio();
    }
    relogio.addEventListener('click', function () { liga(!rodando); });
    mostraRelogio(); relogio.hidden = true;
    if (!soQuestoes) topo.appendChild(relogio);
    var bAjuda = el('button', 'ap-x', '?'); bAjuda.type = 'button'; bAjuda.title = 'Atalhos do teclado (?)';
    bAjuda.addEventListener('click', ajuda);
    if (op.etapa !== 'livre') topo.appendChild(bAjuda);
    topo.appendChild(bTela); topo.appendChild(bFecha);
    var corpo = el('div', 'ap-corpo');
    raiz.appendChild(topo); raiz.appendChild(corpo);
    document.body.appendChild(raiz);
    document.documentElement.style.overflow = 'hidden';

    function telaCheia() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (raiz.requestFullscreen) raiz.requestFullscreen().catch(function () {});
    }
    var teclaAtual = null, analisando = false;
    function ajuda() {
      var velho = raiz.querySelector('.ap-ajuda'); if (velho) { velho.remove(); return; }
      var a = el('div', 'ap-ajuda', '<div class="ap-ajuda-c"><b>Atalhos do teclado</b><dl>' +
        [['→ ou Enter', 'avança (próximo passo, próxima questão)'], ['←', 'volta um passo da teoria'], ['1 2 3 4', 'Início, Teoria, Exercícios, Desafio'],
          ['T', 'pausa ou continua o cronômetro da teoria'], ['F', 'tela cheia'], ['?', 'mostra ou esconde esta ajuda'], ['Esc', 'fecha a aula']]
          .map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl><small>Clique em qualquer lugar para fechar.</small></div>');
      a.addEventListener('click', function () { a.remove(); });
      raiz.appendChild(a);
    }
    function tecla(ev) {
      if (ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
      if (ev.key === 'Escape' && !document.fullscreenElement) { var h = raiz.querySelector('.ap-ajuda'); if (h) h.remove(); else fecha(); return; }
      if (ev.key === 'f' || ev.key === 'F') { telaCheia(); return; }
      if (op.etapa !== 'livre' && !analisando) {
        if (ev.key === '?') { ajuda(); return; }
        if (op.prova) { if (teclaAtual) teclaAtual(ev); return; }
        if ((ev.key === 't' || ev.key === 'T') && !relogio.hidden) { liga(!rodando); return; }
        var n = ['1', '2', '3', '4'].indexOf(ev.key);
        if (n >= 0) { vai(NOMES[n][0]); return; }
      }
      if (teclaAtual) teclaAtual(ev);
    }
    document.addEventListener('keydown', tecla);
    aberto = { fecha: function () { limpaTimers(); clearInterval(tique); document.removeEventListener('keydown', tecla); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); raiz.remove(); document.documentElement.style.overflow = ''; if (op.aoFechar) op.aoFechar(); } };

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
      var P = { T: T, tab: tab, moldura: moldura, lado: lado, aoAnalisar: null };
      tab.appendChild(ferramentas(P));
      return P;
    }

    // ------------------------------------------------------------ barra do tabuleiro: caneta e análise
    // As marcações funcionam sempre com o botão direito (cor pela tecla segurada). A caneta serve
    // para o toque (tablet, lousa digital): com uma cor escolhida, o dedo desenha em vez de mexer.
    var COR_MARCA = window.Tabuleiro.CORES_MARCA;
    function ferramentas(P) {
      var T = P.T, barra = el('div', 'ap-ferr'), cores = el('div', 'ap-canetas'), legenda = el('div', 'ap-legenda');
      legenda.hidden = true;
      legenda.innerHTML = '<b>Marcar o tabuleiro</b>' +
        '<p>Botão direito numa casa: pinta a casa. Botão direito arrastando: faz uma seta. Fazer de novo apaga. Clique esquerdo limpa tudo.</p>' +
        '<ul>' + Object.keys(COR_MARCA).map(function (c) { return '<li><i style="--rgb:' + COR_MARCA[c].rgb + '"></i>' + COR_MARCA[c].tecla + '</li>'; }).join('') + '</ul>' +
        '<p>No tablet: escolha uma cor da caneta e toque ou arraste com o dedo.</p>';
      Object.keys(COR_MARCA).forEach(function (c) {
        var b = el('button', 'ap-cor'); b.type = 'button'; b.dataset.cor = c;
        b.style.setProperty('--rgb', COR_MARCA[c].rgb);
        b.title = 'Caneta ' + c + ' (no mouse: botão direito + ' + COR_MARCA[c].tecla + ')';
        b.setAttribute('aria-label', b.title);
        b.addEventListener('click', function () {
          T.caneta(T.caneta() === c ? null : c);
          Array.prototype.forEach.call(cores.children, function (o) { o.classList.toggle('on', o.dataset.cor === T.caneta()); });
        });
        cores.appendChild(b);
      });
      var bLimpa = el('button', 'ap-ferr-bt', '🧽'); bLimpa.type = 'button'; bLimpa.title = 'Apagar as marcações';
      bLimpa.addEventListener('click', function () { T.limpaMarcas(); });
      var bAjuda = el('button', 'ap-ferr-bt', '?'); bAjuda.type = 'button'; bAjuda.title = 'Como marcar o tabuleiro';
      bAjuda.addEventListener('click', function () { legenda.hidden = !legenda.hidden; });
      var bAnalisa = el('button', 'ap-ferr-bt ap-analisa', '🔍 Analisar'); bAnalisa.type = 'button';
      bAnalisa.title = 'Mexer as peças, jogar variantes e editar a posição';
      bAnalisa.title = 'Abrir esta posição numa aba nova, para mexer as peças, jogar variantes e editar';
      bAnalisa.addEventListener('click', function () {
        if (P.analisando) return;
        // como nos sites de xadrez: a posição da tela abre numa aba nova (analise.html, ao lado do sistema)
        var url = (op.paginaAnalise || base.replace(/aulas\/?$/, '') + 'analise.html') + '#' + new URLSearchParams({
          fen: T.fen(), lado: T.lado(), tabuleiro: op.tabuleiro || 'express', pecas: op.pecas || 'express',
          titulo: aula.titulo + (aula.semana ? ' · Aula ' + aula.semana : '')
        }).toString();
        var aba = op.mesmaAba ? null : window.open(url, '_blank');
        if (aba) return;
        // sem aba nova (bloqueada pelo navegador): analisa aqui mesmo
        var volta = P.aoAnalisar ? P.aoAnalisar() : null;
        analise(P, T.fen(), volta);
      });
      [cores, bLimpa, bAjuda, bAnalisa].forEach(function (e) { barra.appendChild(e); });
      barra.appendChild(legenda);
      return barra;
    }

    // ------------------------------------------------------------ análise livre
    // Joga brancas e pretas a partir da posição da tela, guarda os lances (dá para voltar e seguir
    // outra variante) e monta posições novas. "Voltar à aula" devolve o passo como estava.
    var PALETA = ['K', 'Q', 'R', 'B', 'N', 'P', 'k', 'q', 'r', 'b', 'n', 'p'];
    function analise(P, inicio, volta) {
      var T = P.T, salvo = Array.prototype.slice.call(P.lado.childNodes), teclaSalva = teclaAtual;
      var hist = [{ fen: inicio }], idx = 0, pecasBase = base + (op.pecas && op.pecas !== 'express' ? 'pecas-' + op.pecas + '/' : 'pecas/');
      P.analisando = true; analisando = true;
      salvo.forEach(function (n) { n.remove(); });
      P.tab.classList.add('analisando');
      var painel = el('div', 'ap-analise');
      var quem = el('p', 'ap-vez'), lista = el('div', 'ap-lances');
      var nav = el('div', 'ap-an-nav');
      [['⏮', function () { mostraPos(0); }, 'Começo'], ['◀', function () { mostraPos(idx - 1); }, 'Voltar um lance (←)'],
        ['▶', function () { mostraPos(idx + 1); }, 'Avançar um lance (→)'], ['⏭', function () { mostraPos(hist.length - 1); }, 'Último lance']].forEach(function (d) {
        var b = botao(d[0], '', d[1]); b.title = d[2]; nav.appendChild(b);
      });
      var acoes = el('div', 'ap-an-acoes');
      acoes.appendChild(botao('✎ Editar posição', '', editar));
      acoes.appendChild(botao('⇅ Girar', '', function () { T.posicao(T.fen(), T.lado() === 'w' ? 'b' : 'w'); marcaUltimo(); }));
      acoes.appendChild(botao(volta ? '↩ Voltar à aula' : '✕ Fechar', 'ouro', sair));
      // editor de posição
      var editor = el('div', 'ap-editor'); editor.hidden = true;
      editor.appendChild(el('div', 'ap-an-tit', '<b>✎ Editar posição</b><span>Escolha uma peça e toque nas casas. Tocar de novo tira. Com ✋, arraste as peças (para fora do tabuleiro, ela sai).</span>'));
      var paleta = el('div', 'ap-paleta');
      var NOMES_PECA = { k: 'rei', q: 'dama', r: 'torre', b: 'bispo', n: 'cavalo', p: 'peão' };
      PALETA.map(function (p) { return [p, '', NOMES_PECA[p.toLowerCase()] + (p === p.toUpperCase() ? ' branco' : ' preto').replace(/o$/, /[aer]$/.test(NOMES_PECA[p.toLowerCase()]) && p.toLowerCase() !== 'p' ? 'a' : 'o')]; })
        .concat([['', '✋ Mover', 'Arrastar as peças'], ['x', '🗑 Apagar', 'Apagar peças']]).forEach(function (d) {
        var b = el('button', 'ap-pal' + (d[1] ? ' ferr' : '') + (d[0] === '' ? ' on' : ''), d[1]); b.type = 'button'; b.title = d[2]; b.dataset.p = d[0];
        if (d[1] === '') b.style.backgroundImage = 'url(' + pecasBase + (d[0] === d[0].toUpperCase() ? 'w' : 'b') + d[0].toLowerCase() + '.svg)';
        b.addEventListener('click', function () {
          T.editaPeca(d[0] || null);
          Array.prototype.forEach.call(paleta.children, function (o) { o.classList.toggle('on', o === b); });
        });
        paleta.appendChild(b);
      });
      editor.appendChild(paleta);
      var vezes = el('div', 'ap-an-acoes'), bW = botao(vez('w'), '', function () { T.vez('w'); }), bB = botao(vez('b'), '', function () { T.vez('b'); });
      vezes.appendChild(bW); vezes.appendChild(bB); editor.appendChild(vezes);
      var aviso = el('p', 'ap-aviso');
      var ed2 = el('div', 'ap-an-acoes');
      ed2.appendChild(botao('Posição inicial', '', function () { T.posicao(X.INICIO, T.lado()); conferePos(); }));
      ed2.appendChild(botao('Tabuleiro vazio', '', function () { T.posicao(FEN.vazio, T.lado()); conferePos(); }));
      ed2.appendChild(botao('✔ Pronto', 'ouro', pronto));
      editor.appendChild(ed2); editor.appendChild(aviso);
      var jogo = el('div', 'ap-an-jogo');
      jogo.appendChild(el('div', 'ap-an-tit', '<b>🔍 Análise livre</b><span>Mexam brancas e pretas à vontade. Voltem um lance e joguem outro para ver uma variante.</span>'));
      [quem, lista, nav, acoes].forEach(function (e) { jogo.appendChild(e); });
      painel.appendChild(jogo); painel.appendChild(editor);
      P.lado.appendChild(painel);

      function marcaUltimo() { var h = hist[idx]; if (h.uci) { T.marcaCasas('veio', [h.uci.slice(0, 2)]); T.marcaCasas('foi', [h.uci.slice(2, 4)]); } }
      function mostraPos(k) {
        if (k < 0 || k >= hist.length) return;
        idx = k; T.posicao(hist[k].fen, T.lado()); marcaUltimo(); livre(); desenha();
      }
      function livre() {
        T.modo('lance', { aoTentar: function (l) {
          var antes = T.estado(), san = window.Tabuleiro.lancePT(antes, l);
          T.aplica(l);
          hist = hist.slice(0, idx + 1);
          hist.push({ fen: T.fen(), uci: X.uci(l), san: san, vez: antes.vez });
          idx++; desenha();
        } });
      }
      function desenha() {
        var pos = T.estado(), html = '', num = Number((hist[0].fen.split(' ')[5]) || 1);
        if (X.ehMate(pos)) quem.innerHTML = '🏁 Xeque-mate! ' + (pos.vez === 'w' ? 'As pretas' : 'As brancas') + ' venceram.';
        else if (!X.lances(pos).length) quem.innerHTML = '🤝 Afogado: empate.';
        else quem.innerHTML = vez(pos.vez) + (X.emXeque(pos) ? ' · <b>xeque!</b>' : '');
        for (var k = 1; k < hist.length; k++) {
          var h = hist[k];
          if (h.vez === 'w') html += '<span class="n">' + num + '.</span>';
          else if (k === 1) html += '<span class="n">' + num + '...</span>';
          html += '<button type="button" data-k="' + k + '"' + (k === idx ? ' class="atual"' : '') + '>' + esc(h.san) + '</button>';
          if (h.vez === 'b') num++;
        }
        lista.innerHTML = html || '<span class="vazio">Os lances jogados aparecem aqui.</span>';
        Array.prototype.forEach.call(lista.querySelectorAll('button'), function (b) { b.addEventListener('click', function () { mostraPos(Number(b.dataset.k)); }); });
        var at = lista.querySelector('.atual'); if (at) at.scrollIntoView({ block: 'nearest' });
        nav.children[0].disabled = nav.children[1].disabled = idx === 0;
        nav.children[2].disabled = nav.children[3].disabled = idx === hist.length - 1;
      }
      function editar() {
        jogo.hidden = true; editor.hidden = false; aviso.textContent = '';
        Array.prototype.forEach.call(paleta.children, function (o) { o.classList.toggle('on', o.dataset.p === ''); });
        T.modo('editar', { peca: null, aoMudar: conferePos });
        conferePos();
      }
      function problema() {
        var pos = T.estado(), c = pos.casas.join('');
        if ((c.match(/K/g) || []).length !== 1 || (c.match(/k/g) || []).length !== 1) return 'Ponha um rei branco e um rei preto.';
        if (X.emXeque(pos, pos.vez === 'w' ? 'b' : 'w')) return 'O rei de quem não joga não pode estar em xeque: troque a vez ou mexa uma peça.';
        return '';
      }
      function conferePos() {
        var v = T.vez();
        bW.classList.toggle('on', v === 'w'); bB.classList.toggle('on', v === 'b');
        aviso.textContent = problema();
      }
      function pronto() {
        var p = problema();
        if (p) { aviso.textContent = p; return; }
        editor.hidden = true; jogo.hidden = false;
        hist = [{ fen: T.fen() }]; mostraPos(0);
      }
      function sair() {
        P.analisando = false; analisando = false;
        painel.remove(); P.tab.classList.remove('analisando');
        salvo.forEach(function (n) { P.lado.appendChild(n); });
        teclaAtual = teclaSalva;
        if (volta) volta(); else fecha();
      }
      teclaAtual = function (ev) {
        if (!editor.hidden) return;
        if (ev.key === 'ArrowLeft') mostraPos(idx - 1);
        else if (ev.key === 'ArrowRight') mostraPos(idx + 1);
        else if (ev.key === 'Home') mostraPos(0);
        else if (ev.key === 'End') mostraPos(hist.length - 1);
      };
      mostraPos(0);
    }
    // selo de acerto: preso ao tabuleiro e proporcional a ele (um quarto da largura), sem cobrir a pergunta
    function selo(moldura) {
      var tab = moldura.querySelector('.tabuleiro'); if (!tab || !tab.clientWidth) return;
      var s = el('div', 'tab-certo', '✓'); s.style.fontSize = Math.round(tab.clientWidth * 0.13) + 'px';
      tab.appendChild(s); depois(function () { s.remove(); }, 1300);
    }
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
      else if (etapa === 'teoria') { if (relogio.hidden) { relogio.hidden = false; liga(true); } teoria(); }
      else if (etapa === 'exercicios') questoes((aula.exercicios || {}).itens || [], 'exercicios', (aula.exercicios || {}).instrucao);
      else if (etapa === 'desafio') questoes(aula.avaliacao || [], 'desafio');
      else if (etapa === 'livre') { var P = palco(); if (op.lado) P.T.posicao(fen(op.fen || 'inicial'), op.lado); analise(P, fen(op.fen || 'inicial'), null); }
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
          '<div><b>Roteiro (50 min)</b>Teoria no projetor: a explicação passo a passo (20 a 25 min) · Prática (25 a 30 min): exercícios e desafio na tela, a atividade em sala e partidas entre os alunos</div>' +
          (aula.atividade ? '<div><b>Atividade em sala</b>' + esc(aula.atividade) + '</div>' : '') +
          '<div><b>Na tela</b>' + (aula.teoria || []).length + ' passos de teoria · ' + (((aula.exercicios || {}).itens || []).length) + ' exercícios · ' + (aula.avaliacao || []).length + ' desafios</div>';
        bs.replaceWith(p); c.classList.add('com-plano');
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
      P.aoAnalisar = function () { vezDoPasso++; limpaTimers(); return function () { mostra(i); }; };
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
      P.aoAnalisar = function () { vezDoItem++; limpaTimers(); return function () { carrega(j); }; };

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
      c.appendChild(el('h1', '', esc(op.fimTitulo || 'Aula concluída!')));
      if (total) c.appendChild(el('div', 'nota', 'A turma acertou <b>' + certos + ' de ' + total + '</b> ' + (op.prova ? (total > 1 ? 'questões' : 'questão') : 'desafios')));
      var prof = professor(); c.appendChild(prof.el);
      prof.fala(total && certos === total ? (op.prova ? 'Gabaritou! Que turma campeã!' : 'Gabaritou o desafio! Que turma campeã!') : (op.prova ? 'Parabéns, turma! Errar também ensina: vamos rever as que ficaram.' : 'Parabéns, turma! Na próxima semana tem mais.'), 'comemorando');
      var bs = el('div', 'botoes');
      if (op.aoRegistrar) bs.appendChild(botao('✔ Registrar aula e liberar conquista', 'ouro', function () { fecha(); op.aoRegistrar(); }));
      if ((aula.teoria || []).length) bs.appendChild(botao('↺ Rever a teoria', '', function () { vai('teoria'); }));
      bs.appendChild(botao('Fechar', '', fecha));
      c.appendChild(bs);
      corpo.appendChild(c);
      confete();
    }

    vai(op.etapa || 'capa');
  }
  function fecha() { if (aberto) { aberto.fecha(); aberto = null; } }

  // Tabuleiro livre, fora de uma aula: análise, variantes e montagem de posições.
  function tabuleiro(op) {
    op = op || {};
    var o = {}; Object.keys(op).forEach(function (k) { o[k] = op[k]; });
    o.etapa = 'livre';
    abre({ titulo: op.titulo ? 'Análise · ' + op.titulo : 'Tabuleiro livre', icone: op.titulo ? '🔍' : '♟️' }, o);
  }
  window.AulaPlayer = { abre: abre, fecha: fecha, tabuleiro: tabuleiro, ilustracoes: Object.keys(ILUSTRA).concat('tres') };
})();
