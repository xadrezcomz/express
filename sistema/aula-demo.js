// Xadrez com Z — a aula de demonstração da página: um tabuleiro com passos, setas e casas marcadas,
// e no fim a vez do visitante (dar o xeque-mate com a torre branca). Escrita só para esta página.
(function () {
  'use strict';
  var tab = document.getElementById('demo-tab');
  if (!tab) return;
  var CALMO = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var balao = document.getElementById('demo-balao'), num = document.getElementById('demo-num'), prog = document.getElementById('demo-prog');
  var segue = document.getElementById('demo-segue'), volta = document.getElementById('demo-volta');
  var etapas = document.querySelectorAll('.demo-etapas i');
  var COLS = 'abcdefgh';

  // posição: rei branco em e6, rei preto em e8, torre branca em a1
  var INICIO = { e6: 'wk', e8: 'bk', a1: 'wr' };
  var PASSOS = [
    { txt: 'Nesta posição, as brancas têm o <b>rei</b> e a <b>torre</b>. O rei preto está sozinho na última fileira.', marca: { e6: 'ouro', a1: 'ouro', e8: 'azul' } },
    { txt: 'Os reis estão frente a frente, com uma casa entre eles: é a <b>oposição</b>. O rei preto não pode ir para d7, e7 nem f7.', marca: { e6: 'ouro', e8: 'azul', d7: 'nao', e7: 'nao', f7: 'nao' } },
    { txt: 'A torre branca anda em linha reta, quantas casas quiser. Pela coluna a, ela chega até a <b>última fileira</b>.', seta: ['a1', 'a8'], marca: { a1: 'ouro' } },
    { txt: '<b>Sua vez:</b> dê o xeque-mate com a torre branca! Toque na torre e depois na casa.', vez: true }
  ];
  var pos, passo = 0, escolhida = null, acabou = false;

  // ------------------------------------------------------------ montar o tabuleiro
  tab.innerHTML = '';
  var casas = {};
  for (var l = 8; l >= 1; l--) for (var c = 0; c < 8; c++) {
    var nome = COLS[c] + l, d = document.createElement('div');
    d.className = 'casa ' + ((c + l) % 2 ? 'clara' : 'escura');
    d.dataset.casa = nome; d.setAttribute('role', 'gridcell'); d.setAttribute('aria-label', nome);
    if (c === 0) d.insertAdjacentHTML('beforeend', '<span class="coord-l">' + l + '</span>');
    if (l === 1) d.insertAdjacentHTML('beforeend', '<span class="coord-c">' + COLS[c] + '</span>');
    casas[nome] = d; tab.appendChild(d);
  }
  var camadaSeta = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  camadaSeta.setAttribute('viewBox', '0 0 8 8'); camadaSeta.setAttribute('class', 'demo-setas'); camadaSeta.setAttribute('aria-hidden', 'true');
  camadaSeta.innerHTML = '<defs><marker id="ponta" markerWidth="3" markerHeight="3" refX="1.6" refY="1.5" orient="auto"><path d="M0 0 3 1.5 0 3z" fill="#f0a500"/></marker></defs>';
  tab.appendChild(camadaSeta);
  var camadaPecas = document.createElement('div'); camadaPecas.className = 'demo-pecas'; tab.appendChild(camadaPecas);

  function xy(n) { return { x: COLS.indexOf(n[0]), y: 8 - (+n[1]) }; }
  var imgs = {};
  function desenhaPecas() {
    Object.keys(imgs).forEach(function (k) { if (!pos[imgs[k].dataset.casa] || pos[imgs[k].dataset.casa] !== imgs[k].dataset.peca) { imgs[k].remove(); delete imgs[k]; } });
    Object.keys(pos).forEach(function (n) {
      var id = pos[n] + '@' + n;
      if (!imgs[id]) {
        var im = document.createElement('img'); im.src = '../img/pecas-express/' + pos[n] + '.svg'; im.alt = ''; im.className = 'peca';
        im.dataset.casa = n; im.dataset.peca = pos[n]; imgs[id] = im; camadaPecas.appendChild(im);
      }
      var p = xy(n); imgs[id].style.transform = 'translate(' + p.x * 100 + '%,' + p.y * 100 + '%)';
    });
  }
  function limpa() {
    Object.keys(casas).forEach(function (n) { casas[n].classList.remove('m-ouro', 'm-azul', 'm-nao', 'm-xeque', 'alvo', 'sel', 'pode'); });
    camadaSeta.querySelectorAll('line').forEach(function (x) { x.remove(); });
  }
  function seta(de, para) {
    var a = xy(de), b = xy(para), L = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    L.setAttribute('x1', a.x + .5); L.setAttribute('y1', a.y + .5);
    L.setAttribute('x2', b.x + .5 - dx / d * .35); L.setAttribute('y2', b.y + .5 - dy / d * .35);
    L.setAttribute('marker-end', 'url(#ponta)'); L.setAttribute('class', 'seta');
    camadaSeta.appendChild(L);
  }

  // ------------------------------------------------------------ passos
  function mostra() {
    var P = PASSOS[passo]; limpa(); escolhida = null; acabou = false;
    pos = Object.assign({}, INICIO); desenhaPecas();
    balao.innerHTML = P.txt; balao.classList.remove('certo', 'erro');
    if (!CALMO) { balao.classList.remove('entra'); void balao.offsetWidth; balao.classList.add('entra'); }
    num.textContent = 'Passo ' + (passo + 1) + ' de ' + PASSOS.length;
    prog.style.width = ((passo + 1) / PASSOS.length * 100) + '%';
    Object.keys(P.marca || {}).forEach(function (n) { casas[n].classList.add('m-' + P.marca[n]); });
    if (P.seta) seta(P.seta[0], P.seta[1]);
    volta.disabled = passo === 0;
    segue.textContent = P.vez ? 'Ver a resposta' : 'Próximo ›';
    etapas[0].classList.toggle('on', !P.vez); etapas[1].classList.toggle('on', !!P.vez);
    tab.classList.toggle('jogavel', !!P.vez);
    if (P.vez) casas.a1.classList.add('alvo');
  }
  segue.addEventListener('click', function () {
    if (acabou) { passo = 0; mostra(); return; }
    if (PASSOS[passo].vez) { joga('a8', true); return; }
    passo = Math.min(PASSOS.length - 1, passo + 1); mostra();
  });
  volta.addEventListener('click', function () { passo = Math.max(0, passo - 1); mostra(); });

  // ------------------------------------------------------------ a vez do visitante
  function destinos() {
    var r = [];
    for (var l = 2; l <= 8; l++) r.push('a' + l);
    for (var c = 1; c < 8; c++) r.push(COLS[c] + '1');
    return r;
  }
  function seleciona() {
    escolhida = 'a1'; casas.a1.classList.remove('alvo'); casas.a1.classList.add('sel');
    destinos().forEach(function (n) { casas[n].classList.add('pode'); });
  }
  function joga(para, resposta) {
    limpa(); escolhida = null; balao.classList.remove('certo', 'erro');
    delete pos.a1; pos[para] = 'wr'; desenhaPecas();
    if (para === 'a8') {
      acabou = true; tab.classList.remove('jogavel');
      casas.e8.classList.add('m-xeque'); seta('a1', 'a8');
      ['d7', 'e7', 'f7', 'd8', 'f8'].forEach(function (n) { casas[n].classList.add('m-nao'); });
      balao.innerHTML = resposta ? 'A resposta: <b>Ta8#</b>. A torre dá xeque na última fileira, e o rei branco tira as casas da frente. <b>Xeque-mate!</b>'
        : '<b>Xeque-mate!</b> 🎉 A torre dá xeque na última fileira, e o rei branco tira d7, e7 e f7. O rei preto não tem para onde ir.';
      balao.classList.add('certo'); segue.textContent = 'Recomeçar ↺';
      if (!resposta) festa();
    } else {
      balao.innerHTML = 'Quase! Em <b>' + para + '</b> não é xeque-mate. A torre precisa dar xeque <b>na fileira do rei preto</b>. Tente de novo.';
      balao.classList.add('erro');
      if (!CALMO) { tab.classList.remove('treme'); void tab.offsetWidth; tab.classList.add('treme'); }
      setTimeout(function () { if (acabou) return; delete pos[para]; pos.a1 = 'wr'; desenhaPecas(); casas.a1.classList.add('alvo'); }, 900);
    }
  }
  tab.addEventListener('click', function (e) {
    if (!PASSOS[passo].vez || acabou) return;
    var c = e.target.closest('.casa'); if (!c) return;
    var n = c.dataset.casa;
    if (n === 'a1') { seleciona(); return; }
    if (escolhida && destinos().indexOf(n) >= 0) joga(n);
  });
  // a torre também vai arrastando
  tab.addEventListener('pointerdown', function (e) {
    if (!PASSOS[passo].vez || acabou) return;
    var c = e.target.closest('.casa') || casaEm(e); if (!c || c.dataset.casa !== 'a1') return;
    var im = camadaPecas.querySelector('img[data-casa="a1"]'); if (!im) return;
    seleciona(); e.preventDefault();
    var r = tab.getBoundingClientRect(), lado = r.width / 8, moveu = false;
    function mexe(ev) { moveu = true; im.classList.add('arrasta'); im.style.transform = 'translate(' + (ev.clientX - r.left - lado / 2) + 'px,' + (ev.clientY - r.top - lado / 2) + 'px)'; }
    function solta(ev) {
      removeEventListener('pointermove', mexe); removeEventListener('pointerup', solta); im.classList.remove('arrasta');
      if (!moveu) { desenhaPecas(); return; }
      var alvo = casaEm(ev);
      if (alvo && alvo.dataset.casa !== 'a1' && destinos().indexOf(alvo.dataset.casa) >= 0) joga(alvo.dataset.casa);
      else desenhaPecas();
    }
    addEventListener('pointermove', mexe); addEventListener('pointerup', solta);
  });
  function casaEm(e) {
    var r = tab.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / (r.width / 8)), y = Math.floor((e.clientY - r.top) / (r.height / 8));
    if (x < 0 || x > 7 || y < 0 || y > 7) return null; return casas[COLS[x] + (8 - y)];
  }

  // ------------------------------------------------------------ confete do xeque-mate
  function festa() {
    if (CALMO) return;
    var cv = document.createElement('canvas'), palco = document.getElementById('demo'), r = palco.getBoundingClientRect();
    cv.className = 'confete'; cv.width = r.width; cv.height = r.height; palco.appendChild(cv);
    var g = cv.getContext('2d'), cores = ['#ffbb33', '#f0a500', '#ffffff', '#7c5cff', '#22c55e', '#ff5b8a'], ps = [];
    for (var i = 0; i < 140; i++) ps.push({ x: r.width / 2, y: r.height * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 3, a: Math.random() * 6, va: (Math.random() - .5) * .4, c: cores[i % cores.length], w: 6 + Math.random() * 6 });
    var t0 = performance.now();
    (function f(t) {
      g.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(function (p) { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); g.restore(); });
      if (t - t0 < 2600) requestAnimationFrame(f); else cv.remove();
    })(t0);
  }

  mostra();
})();
