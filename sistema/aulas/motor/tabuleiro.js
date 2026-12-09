// Um tabuleiro reutilizável, no visual do site (as mesmas classes do desafio do dia).
// Usa as regras de js/xadrez.js. Mostra posições, setas, casas destacadas e nomes de
// casas, anima lances e recebe o lance (ou o toque numa casa) de quem está jogando.
//
//   var t = new Tabuleiro(elemento, { pecas: '../img/pecas-express/' });
//   t.posicao('rnbqkbnr/... w KQkq - 0 1', 'w');       // FEN e de que lado se olha
//   t.desenho({ destaques: [{ casas: ['e4'], cor: 'verde' }], setas: [{ de: 'e2', para: 'e4', cor: 'azul' }], rotulos: ['e4'] });
//   t.joga('e2e4', depois);                            // anima um lance (texto UCI)
//   t.modo('lance', { cor: 'w', aoTentar: function (lance) { t.aplica(lance) ou t.erra(lance) } });
//   t.modo('casa', { aoTocar: function (casa) { ... } });
(function () {
  'use strict';
  var X = window.Xadrez;
  var VAZIO = '8/8/8/8/8/8/8/8 w - - 0 1';
  var CORES = { verde: '53,208,127', vermelho: '255,79,120', azul: '46,230,255', amarelo: '255,211,107', roxo: '160,107,255', rosa: '255,79,216' };
  var NOME_PT = { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C' };

  function nome(i) { return X.indiceParaCasa(i); }
  function indice(casa) { return X.casaParaIndice(casa); }

  function Tabuleiro(moldura, op) {
    op = op || {};
    var self = this, base = op.pecas || 'img/pecas-express/';
    moldura.classList.add('tab-moldura');
    moldura.innerHTML = '<div class="tabuleiro"><div class="casas"></div><div class="tab-marcas"></div><div class="tab-anota"></div>' +
      '<svg class="tab-setas" viewBox="0 0 8 8" aria-hidden="true"></svg><div class="pecas"></div>' +
      '<svg class="tab-anota-setas" viewBox="0 0 8 8" aria-hidden="true"></svg><div class="tab-promo" hidden></div></div>';
    var elTab = moldura.firstChild;
    function q(c) { return elTab.querySelector('.' + c); }
    var elCasas = q('casas'), elMarcas = q('tab-marcas'), elSetas = q('tab-setas'), elPecas = q('pecas'), elPromo = q('tab-promo');
    var elAnota = q('tab-anota'), elAnotaSetas = q('tab-anota-setas');
    var pos = X.deFEN(VAZIO), lado = 'w', casas = [], pecas = {};
    var atual = { tipo: 'nenhum' }, escolhida = -1, alvos = [], arrasto = null, ocupado = false, abertoEm = 0;
    // marcações do professor (botão direito, como nos sites de xadrez): setas e casas pintadas
    var anota = { setas: [], casas: {} }, risco = null, caneta = null;

    // ---------------------------------------------------------------- desenho
    function xy(i) { var x = i % 8, y = Math.floor(i / 8); return lado === 'b' ? [7 - x, 7 - y] : [x, y]; }
    function poe(el, i) { var p = xy(i); el.style.transform = 'translate(' + p[0] * 100 + '%,' + p[1] * 100 + '%)'; }
    function imagem(p) { return 'url(' + base + (p === p.toUpperCase() ? 'w' : 'b') + p.toLowerCase() + '.svg)'; }

    function montaCasas() {
      elCasas.innerHTML = ''; casas = [];
      for (var linha = 0; linha < 8; linha++) for (var col = 0; col < 8; col++) {
        var x = lado === 'b' ? 7 - col : col, y = lado === 'b' ? 7 - linha : linha, i = y * 8 + x;
        var c = document.createElement('div');
        c.className = 'casa' + ((x + y) % 2 === 0 ? ' clara' : '');
        if (col === 0) c.innerHTML += '<span class="coord fila">' + (8 - y) + '</span>';
        if (linha === 7) c.innerHTML += '<span class="coord coluna">' + 'abcdefgh'[x] + '</span>';
        elCasas.appendChild(c); casas[i] = c;
      }
    }
    function criaPeca(i, p) {
      var el = document.createElement('div');
      el.className = 'peca ' + (p === p.toUpperCase() ? 'branca' : 'preta');
      el.style.backgroundImage = imagem(p);
      poe(el, i);
      elPecas.appendChild(el); pecas[i] = el;
    }
    function montaPecas() {
      elPecas.innerHTML = ''; pecas = {};
      for (var i = 0; i < 64; i++) if (pos.casas[i]) criaPeca(i, pos.casas[i]);
    }
    function marca(classe, lista) {
      for (var i = 0; i < 64; i++) casas[i].classList.remove(classe);
      (lista || []).forEach(function (i) { if (i >= 0) casas[i].classList.add(classe); });
    }
    function marcaXeque() { marca('xeque', X.emXeque(pos) ? [X.casaDoRei(pos, pos.vez)] : []); }

    // Põe uma posição (texto FEN) e escolhe de que lado se olha ('w' ou 'b').
    this.posicao = function (fen, deQueLado) {
      pos = X.deFEN(fen || VAZIO);
      if (deQueLado && deQueLado !== lado) { lado = deQueLado; montaCasas(); }
      escolhida = -1; alvos = [];
      ['veio', 'foi', 'escolhida', 'pode', 'ocupada', 'dica', 'errou', 'certa', 'origem'].forEach(function (c) { marca(c, []); });
      montaPecas(); marcaXeque(); self.desenho(); self.limpaMarcas();
      elPromo.hidden = true;
    };
    this.estado = function () { return pos; };
    this.fen = function () { return X.paraFEN(pos); };
    this.lado = function () { return lado; };

    // Destaques, setas e nomes de casas. Chamar sem nada limpa tudo.
    //   destaques: [{ casas: ['d4', 'e4'], cor: 'verde' }]   setas: [{ de: 'a1', para: 'a8', cor: 'vermelho' }]
    //   rotulos: ['e4'] ou 'todas' (escreve o nome dentro da casa)
    this.desenho = function (d) {
      d = d || {};
      var html = '';
      (d.destaques || []).forEach(function (g) {
        var rgb = CORES[g.cor] || CORES.verde;
        (g.casas || []).forEach(function (casa) {
          var p = xy(indice(casa));
          html += '<i class="tab-destaque" style="left:' + p[0] * 12.5 + '%;top:' + p[1] * 12.5 + '%;--rgb:' + rgb + '"></i>';
        });
      });
      var nomes = d.rotulos === 'todas' ? Array.apply(null, Array(64)).map(function (_, i) { return nome(i); }) : (d.rotulos || []);
      nomes.forEach(function (casa) {
        var i = indice(casa), p = xy(i), x = i % 8, y = Math.floor(i / 8);
        html += '<b class="tab-rotulo' + ((x + y) % 2 === 0 ? ' clara' : '') + '" style="left:' + p[0] * 12.5 + '%;top:' + p[1] * 12.5 + '%">' + casa + '</b>';
      });
      elMarcas.innerHTML = html;
      var svg = '';
      (d.setas || []).forEach(function (s) { svg += seta(indice(s.de), indice(s.para), 'rgba(' + (CORES[s.cor] || CORES.verde) + ',.88)'); });
      elSetas.innerHTML = svg;
    };
    // Uma seta do centro da casa `de` ao centro da casa `para` (índices). Com `emL`, o salto do
    // cavalo vira uma seta dobrada, como nos sites de xadrez.
    function seta(de, para, cor, emL) {
      var a = xy(de), b = xy(para), p = [[a[0] + 0.5, a[1] + 0.5]], dx = b[0] - a[0], dy = b[1] - a[1];
      if (emL && Math.abs(dx * dy) === 2) p.push(Math.abs(dy) === 2 ? [a[0] + 0.5, b[1] + 0.5] : [b[0] + 0.5, a[1] + 0.5]);
      p.push([b[0] + 0.5, b[1] + 0.5]);
      function dir(u, v) { var x = v[0] - u[0], y = v[1] - u[1], n = Math.sqrt(x * x + y * y) || 1; return [x / n, y / n]; }
      var u0 = dir(p[0], p[1]), n = p.length, u = dir(p[n - 2], p[n - 1]), cabeca = 0.42;
      var fimx = p[n - 1][0] - u[0] * 0.16, fimy = p[n - 1][1] - u[1] * 0.16, bx = fimx - u[0] * cabeca, by = fimy - u[1] * cabeca;
      var d = 'M' + (p[0][0] + u0[0] * 0.18) + ',' + (p[0][1] + u0[1] * 0.18) + (n === 3 ? ' L' + p[1][0] + ',' + p[1][1] : '') + ' L' + bx + ',' + by;
      return '<path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width=".2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polygon points="' + fimx + ',' + fimy + ' ' + (bx - u[1] * 0.25) + ',' + (by + u[0] * 0.25) + ' ' + (bx + u[1] * 0.25) + ',' + (by - u[0] * 0.25) + '" fill="' + cor + '"/>';
    }

    // ---------------------------------------------------------------- marcações do professor
    // Botão direito numa casa pinta a casa; botão direito arrastado faz uma seta. A tecla segurada
    // escolhe a cor (Tabuleiro.CORES_MARCA). Repetir a mesma marca apaga; clique esquerdo apaga tudo.
    function desenhaAnota() {
      var html = '';
      Object.keys(anota.casas).forEach(function (i) {
        var p = xy(Number(i));
        html += '<i class="tab-anota-casa" style="left:' + p[0] * 12.5 + '%;top:' + p[1] * 12.5 + '%;--rgb:' + CORES_MARCA[anota.casas[i]].rgb + '"></i>';
      });
      elAnota.innerHTML = html;
      var svg = '';
      anota.setas.forEach(function (s) { svg += seta(s.de, s.para, 'rgba(' + CORES_MARCA[s.cor].rgb + ',.82)', true); });
      if (risco && risco.para >= 0 && risco.para !== risco.de) svg += seta(risco.de, risco.para, 'rgba(' + CORES_MARCA[risco.cor].rgb + ',.55)', true);
      elAnotaSetas.innerHTML = svg;
    }
    function corDaTecla(ev) {
      if (caneta) return caneta;
      var sh = ev.shiftKey, ct = ev.ctrlKey || ev.metaKey, al = ev.altKey;
      if ((sh && al) || (sh && ct)) return 'roxo';
      if (sh) return 'verde';
      if (ct) return 'vermelho';
      if (al) return 'azul';
      return 'laranja';
    }
    function fechaRisco(para) {
      var r = risco; risco = null;
      if (!r) return;
      if (para < 0) { desenhaAnota(); return; }
      if (para === r.de) {
        if (anota.casas[para] === r.cor) delete anota.casas[para]; else anota.casas[para] = r.cor;
      } else {
        var k = -1;
        anota.setas.forEach(function (s, n) { if (s.de === r.de && s.para === para) k = n; });
        var igual = k >= 0 && anota.setas[k].cor === r.cor;
        if (k >= 0) anota.setas.splice(k, 1);
        if (!igual) anota.setas.push({ de: r.de, para: para, cor: r.cor });
      }
      desenhaAnota();
    }
    this.limpaMarcas = function () { anota = { setas: [], casas: {} }; risco = null; desenhaAnota(); };
    this.temMarcas = function () { return anota.setas.length > 0 || Object.keys(anota.casas).length > 0; };
    // Caneta: com uma cor escolhida, o toque (dedo ou botão esquerdo) desenha em vez de mexer peças.
    this.caneta = function (cor) { if (cor !== undefined) { caneta = cor || null; elTab.classList.toggle('com-caneta', !!caneta); } return caneta; };

    // ---------------------------------------------------------------- lances
    // Anima o lance (objeto de js/xadrez.js) e atualiza a posição.
    this.aplica = function (l, depois) {
      var el = pecas[l.de], vitima = l.enPassant ? l.para + (pos.vez === 'w' ? 8 : -8) : l.para;
      if (pecas[vitima] && pecas[vitima] !== el) {
        var morta = pecas[vitima]; delete pecas[vitima];
        morta.classList.add('some'); setTimeout(function () { morta.remove(); }, 420);
      }
      if (el) { el.classList.remove('arrastando'); delete pecas[l.de]; pecas[l.para] = el; poe(el, l.para); }
      if (l.roque) {
        var deT = l.roque === 'curto' ? l.para + 1 : l.para - 2, paraT = l.roque === 'curto' ? l.para - 1 : l.para + 1;
        pecas[paraT] = pecas[deT]; delete pecas[deT]; poe(pecas[paraT], paraT);
      }
      if (l.promo && el) el.style.backgroundImage = imagem(pos.vez === 'w' ? l.promo.toUpperCase() : l.promo);
      pos = X.joga(pos, l);
      escolhida = -1; alvos = []; mostraAlvos();
      marca('veio', [l.de]); marca('foi', [l.para]); marca('dica', []); marca('errou', []);
      marcaXeque();
      if (depois) setTimeout(depois, 450);
    };
    // Anima um lance escrito em UCI ("e2e4", "e7e8q"). Devolve false se o lance não for legal.
    this.joga = function (uci, depois) {
      var l = X.deUCI(pos, uci);
      if (!l) return false;
      self.aplica(l, depois);
      return true;
    };
    // Lance que não vale: a peça vai até a casa, a casa fica vermelha e a peça volta sozinha.
    this.erra = function (l, depois) {
      var el = pecas[l.de], vitima = pecas[l.enPassant ? l.para + (pos.vez === 'w' ? 8 : -8) : l.para];
      ocupado = true; escolhida = -1; alvos = []; mostraAlvos();
      if (el) { el.classList.remove('arrastando'); poe(el, l.para); el.classList.add('errada'); }
      if (vitima && vitima !== el) vitima.classList.add('coberta');
      marca('errou', [l.para]);
      setTimeout(function () {
        if (el) { poe(el, l.de); el.classList.remove('errada'); }
        if (vitima) vitima.classList.remove('coberta');
        marca('errou', []); ocupado = false;
        if (depois) depois();
      }, 900);
    };
    // Marcas de apoio: 'dica' (casa piscando em ouro), 'certa' (verde) e 'errou' (vermelha).
    this.marcaCasas = function (classe, lista) { marca(classe, (lista || []).map(indice)); };

    // ---------------------------------------------------------------- quem pode mexer
    //   'nenhum'  só mostra
    //   'lance'   { cor: 'w'|'b', aoTentar(lance) }  o lance legal é entregue; quem chama decide se aplica ou erra
    //   'casa'    { aoTocar(casa), origem }          devolve o nome da casa tocada; com `origem`, a peça
    //                                                dessa casa pode ser tocada ou arrastada sem contar
    //   'editar'  { peca: 'Q'|'k'|...|'x'|null, aoMudar(fen) }  monta a posição: põe a peça escolhida,
    //                                                'x' apaga, null arrasta as peças para qualquer casa
    this.modo = function (tipo, opcoes) {
      atual = { tipo: tipo || 'nenhum', op: opcoes || {} };
      escolhida = -1; alvos = []; mostraAlvos();
      elTab.classList.toggle('interativo', atual.tipo !== 'nenhum');
      elPromo.hidden = true;
    };

    // ---------------------------------------------------------------- montar uma posição
    function mudou() {
      var c = pos.casas, r = '';
      if (c[60] === 'K' && c[63] === 'R') r += 'K';
      if (c[60] === 'K' && c[56] === 'R') r += 'Q';
      if (c[4] === 'k' && c[7] === 'r') r += 'k';
      if (c[4] === 'k' && c[0] === 'r') r += 'q';
      pos.roque = r; pos.ep = -1;
      montaPecas(); marcaXeque(); self.limpaMarcas();
      if (atual.op && atual.op.aoMudar) atual.op.aoMudar(X.paraFEN(pos));
    }
    function poePeca(i, p) {
      if (p && /p/i.test(p) && (i < 8 || i > 55)) return false; // peão não fica na 1ª nem na 8ª fileira
      if (p === 'K' || p === 'k') for (var k = 0; k < 64; k++) if (pos.casas[k] === p) pos.casas[k] = ''; // um rei de cada cor
      pos.casas[i] = p || '';
      return true;
    }
    this.vez = function (cor) { if (cor) { pos.vez = cor; marcaXeque(); if (atual.op && atual.op.aoMudar) atual.op.aoMudar(X.paraFEN(pos)); } return pos.vez; };
    this.editaPeca = function (p) { if (atual.tipo === 'editar') atual.op.peca = p; };

    function mostraAlvos() {
      for (var i = 0; i < 64; i++) casas[i].classList.remove('pode', 'ocupada');
      alvos.forEach(function (l) { casas[l.para].classList.add('pode'); if (pos.casas[l.para] || l.enPassant) casas[l.para].classList.add('ocupada'); });
      marca('escolhida', escolhida >= 0 ? [escolhida] : []);
    }
    function escolhe(i) {
      escolhida = i;
      alvos = i < 0 ? [] : X.lances(pos).filter(function (l) { return l.de === i; });
      mostraAlvos();
    }
    function minha(i) {
      var p = pos.casas[i];
      return p && X.corDa(p) === pos.vez && pos.vez === (atual.op.cor || pos.vez);
    }
    function tenta(de, para, pecaArrastada) {
      var opcoes = X.lances(pos).filter(function (l) { return l.de === de && l.para === para; });
      if (!opcoes.length) return false;
      if (opcoes.length > 1) { escolhePromo(opcoes, pecaArrastada); return true; }
      entrega(opcoes[0]);
      return true;
    }
    function entrega(l) { if (atual.op.aoTentar) atual.op.aoTentar(l); else self.aplica(l); }

    // promoção: as quatro peças aparecem sobre o tabuleiro para a pessoa escolher
    function escolhePromo(opcoes, el) {
      var cor = pos.vez, p = xy(opcoes[0].para);
      if (el) poe(el, opcoes[0].para);
      elPromo.innerHTML = '';
      elPromo.style.left = Math.min(p[0], 7) * 12.5 + '%';
      ['q', 'r', 'b', 'n'].forEach(function (t) {
        var l = opcoes.filter(function (o) { return o.promo === t; })[0];
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'tab-promo-peca';
        b.setAttribute('aria-label', { q: 'Dama', r: 'Torre', b: 'Bispo', n: 'Cavalo' }[t]);
        b.style.backgroundImage = imagem(cor === 'w' ? t.toUpperCase() : t);
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          // o mesmo toque que levou o peão até a casa cai em cima do seletor: esse não vale como escolha
          if (Date.now() - abertoEm < 400) return;
          elPromo.hidden = true; entrega(l);
        });
        elPromo.appendChild(b);
      });
      elPromo.hidden = false; abertoEm = Date.now();
    }

    // ---------------------------------------------------------------- toque e arrasto
    function casaNoPonto(cx, cy) {
      var r = elTab.getBoundingClientRect(), col = Math.floor((cx - r.left) / (r.width / 8)), lin = Math.floor((cy - r.top) / (r.height / 8));
      if (col < 0 || col > 7 || lin < 0 || lin > 7) return -1;
      return lado === 'b' ? (7 - lin) * 8 + (7 - col) : lin * 8 + col;
    }
    elTab.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    elTab.addEventListener('pointerdown', function (ev) {
      var i = casaNoPonto(ev.clientX, ev.clientY);
      if (i < 0) return;
      if (ev.button === 2 || (caneta && ev.button === 0)) {
        if (arrasto) return;
        risco = { de: i, para: i, cor: corDaTecla(ev), id: ev.pointerId };
        try { elTab.setPointerCapture(ev.pointerId); } catch (e) { /* tudo bem */ }
        ev.preventDefault();
        return;
      }
      if (ev.button !== 0) return;
      if (self.temMarcas()) self.limpaMarcas();
      if (ocupado || !elPromo.hidden || atual.tipo === 'nenhum') return;
      if (atual.tipo === 'editar') {
        var pe = atual.op.peca;
        if (pe === 'x') { if (pos.casas[i]) { pos.casas[i] = ''; mudou(); } return; }
        if (pe) { if (poePeca(i, pos.casas[i] === pe ? '' : pe)) mudou(); return; }
        if (!pos.casas[i]) return;
        arrasto = { i: i, el: pecas[i], x: ev.clientX, y: ev.clientY, mexeu: false, id: ev.pointerId, toque: ev.pointerType === 'touch', edita: true };
        try { elTab.setPointerCapture(ev.pointerId); } catch (e) { /* tudo bem */ }
        ev.preventDefault();
        return;
      }
      if (atual.tipo === 'casa') {
        // "onde esta peça pode ir?": tocar na peça só a escolhe (não conta como resposta),
        // e arrastá-la até uma casa vale como tocar nessa casa
        var org = atual.op.origem ? indice(atual.op.origem) : -1;
        if (i === org && pecas[i]) {
          marca('escolhida', [i]);
          arrasto = { i: i, el: pecas[i], x: ev.clientX, y: ev.clientY, mexeu: false, id: ev.pointerId, toque: ev.pointerType === 'touch', casa: true };
          try { elTab.setPointerCapture(ev.pointerId); } catch (e) { /* tudo bem */ }
          ev.preventDefault();
          return;
        }
        marca('escolhida', []);
        if (atual.op.aoTocar) atual.op.aoTocar(nome(i));
        return;
      }
      if (minha(i)) {
        var jaEra = escolhida === i;
        escolhe(i);
        arrasto = { i: i, el: pecas[i], x: ev.clientX, y: ev.clientY, mexeu: false, jaEra: jaEra, id: ev.pointerId, toque: ev.pointerType === 'touch' };
        try { elTab.setPointerCapture(ev.pointerId); } catch (e) { /* tudo bem */ }
        ev.preventDefault();
        return;
      }
      if (escolhida >= 0 && alvos.some(function (l) { return l.para === i; })) { tenta(escolhida, i); return; }
      escolhe(-1);
    });
    elTab.addEventListener('pointermove', function (ev) {
      if (risco && ev.pointerId === risco.id) {
        var pr = casaNoPonto(ev.clientX, ev.clientY);
        if (pr !== risco.para) { risco.para = pr; desenhaAnota(); }
        return;
      }
      if (!arrasto || ev.pointerId !== arrasto.id || !arrasto.el) return;
      if (!arrasto.mexeu && Math.abs(ev.clientX - arrasto.x) + Math.abs(ev.clientY - arrasto.y) < 7) return;
      arrasto.mexeu = true;
      var r = elTab.getBoundingClientRect(), c = r.width / 8;
      arrasto.el.classList.add('arrastando');
      arrasto.el.style.transform = 'translate(' + (ev.clientX - r.left - c / 2) + 'px,' + (ev.clientY - r.top - c * (arrasto.toque ? 1.1 : 0.5)) + 'px) scale(' + (arrasto.toque ? 1.45 : 1.08) + ')';
    });
    function solta(ev) {
      if (risco && ev.pointerId === risco.id) { fechaRisco(ev.type === 'pointerup' ? casaNoPonto(ev.clientX, ev.clientY) : -1); return; }
      if (!arrasto || ev.pointerId !== arrasto.id) return;
      var a = arrasto; arrasto = null;
      if (a.edita) {
        a.el.classList.remove('arrastando');
        if (!a.mexeu) { poe(a.el, a.i); return; }
        var ce = elTab.getBoundingClientRect().width / 8;
        var pa = ev.type === 'pointerup' ? casaNoPonto(ev.clientX, ev.clientY - (a.toque ? ce * 0.6 : 0)) : a.i;
        if (pa === a.i) { poe(a.el, a.i); return; }
        var p = pos.casas[a.i];
        pos.casas[a.i] = '';
        if (pa >= 0 && !poePeca(pa, p)) pos.casas[a.i] = p; // fora do tabuleiro: a peça sai
        mudou();
        return;
      }
      if (a.casa) {
        a.el.classList.remove('arrastando'); poe(a.el, a.i);
        if (!a.mexeu) return;
        marca('escolhida', []);
        var cc = elTab.getBoundingClientRect().width / 8;
        var dd = ev.type === 'pointerup' ? casaNoPonto(ev.clientX, ev.clientY - (a.toque ? cc * 0.6 : 0)) : -1;
        if (dd >= 0 && dd !== a.i && atual.op.aoTocar) atual.op.aoTocar(nome(dd));
        return;
      }
      if (!a.mexeu) { if (a.jaEra) escolhe(-1); return; }
      var c = elTab.getBoundingClientRect().width / 8;
      var para = ev.type === 'pointerup' ? casaNoPonto(ev.clientX, ev.clientY - (a.toque ? c * 0.6 : 0)) : -1;
      if (para < 0 || para === a.i || !tenta(a.i, para, a.el)) { a.el.classList.remove('arrastando'); poe(a.el, a.i); }
    }
    elTab.addEventListener('pointerup', solta);
    elTab.addEventListener('pointercancel', solta);

    montaCasas();
    this.posicao(op.fen || VAZIO, op.lado || 'w');
  }

  // O lance escrito em português (R rei, D dama, T torre, B bispo, C cavalo), como "Cxe5" ou "Dd8#".
  Tabuleiro.lancePT = function (pos, l) {
    var s;
    if (l.roque) s = l.roque === 'curto' ? 'O-O' : 'O-O-O';
    else {
      var t = l.peca.toUpperCase(), de = nome(l.de), para = nome(l.para);
      if (t === 'P') s = (l.captura || l.enPassant ? de[0] + 'x' : '') + para + (l.promo ? '=' + NOME_PT[l.promo.toUpperCase()] : '');
      else {
        var outros = X.lances(pos).filter(function (o) { return o.peca === l.peca && o.para === l.para && o.de !== l.de; }), dis = '';
        if (outros.length) {
          var mesmaColuna = outros.some(function (o) { return nome(o.de)[0] === de[0]; });
          var mesmaFileira = outros.some(function (o) { return nome(o.de)[1] === de[1]; });
          dis = !mesmaColuna ? de[0] : (!mesmaFileira ? de[1] : de);
        }
        s = NOME_PT[t] + dis + (l.captura ? 'x' : '') + para;
      }
    }
    var depois = X.joga(pos, l);
    return s + (X.ehMate(depois) ? '#' : (X.emXeque(depois) ? '+' : ''));
  };

  // Cores das marcações do professor e a tecla de cada uma (segurada junto com o botão direito).
  var CORES_MARCA = {
    laranja: { rgb: '255,170,0', tecla: 'sem tecla' },
    verde: { rgb: '60,200,90', tecla: 'Shift' },
    vermelho: { rgb: '235,55,70', tecla: 'Ctrl' },
    azul: { rgb: '40,140,255', tecla: 'Alt' },
    roxo: { rgb: '170,90,255', tecla: 'Shift + Alt' }
  };
  Tabuleiro.CORES_MARCA = CORES_MARCA;
  window.Tabuleiro = Tabuleiro;
})();
