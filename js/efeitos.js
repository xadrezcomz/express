// Xadrez com Z — os efeitos da página: o voo das peças no topo, a frase que troca, a tela que inclina,
// os números que contam, as entradas ao rolar, a régua das ligas, a criptografia e o brilho dos preços.
// Tudo feito aqui, sem biblioteca. Quem pede menos movimento no aparelho vê a página parada.
(function () {
  'use strict';
  var CALMO = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TOQUE = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var TAU = Math.PI * 2;

  // ------------------------------------------------------------ barra de leitura
  var barra = document.querySelector('.progresso i');
  function leitura() {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (barra) barra.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  }
  addEventListener('scroll', leitura, { passive: true }); leitura();

  // ------------------------------------------------------------ o voo das peças
  // Seis peças brancas voando pelo topo com rastro dourado e fagulhas. No computador, a peça mais
  // perto do mouse vai atrás dele e um clique dá impulso em todas; no celular, o toque chama a mais perto.
  (function voo() {
    var heroi = document.getElementById('heroi'), tela = document.getElementById('voo');
    if (!heroi || !tela || !tela.getContext) return;
    var ctx = tela.getContext('2d'), W = 0, H = 0, dpr = 1;
    var nomes = TOQUE ? ['wn', 'wq', 'wr', 'wb'] : ['wk', 'wq', 'wr', 'wb', 'wn', 'wp'];
    var cores = [[255, 187, 51], [255, 214, 120], [240, 165, 0], [255, 140, 60], [190, 160, 255], [120, 220, 255]];
    var pecas = [], fagulhas = [], estrelas = [], mouse = null, visivel = true, ultimo = 0;

    function medida() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = heroi.clientWidth; H = heroi.clientHeight;
      tela.width = W * dpr; tela.height = H * dpr; tela.style.width = W + 'px'; tela.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      estrelas = [];
      for (var i = 0; i < Math.round(W * H / 9000); i++) estrelas.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .3, f: Math.random() * TAU });
    }
    nomes.forEach(function (n, i) {
      var img = new Image(); img.src = 'img/pecas/' + n + '.svg';
      pecas.push({ img: img, x: 0, y: 0, vx: 0, vy: 0, a: 0, alvo: null, rastro: [], cor: cores[i % cores.length],
        tam: (TOQUE ? 34 : 46) * (n === 'wp' ? .85 : 1), ritmo: .6 + Math.random() * .6, fase: Math.random() * TAU });
    });
    function sorteiaAlvo(p) { p.alvo = { x: W * (.05 + Math.random() * .9), y: H * (.08 + Math.random() * .84) }; }
    medida();
    pecas.forEach(function (p) { p.x = Math.random() * W; p.y = Math.random() * H; sorteiaAlvo(p); });
    addEventListener('resize', function () { medida(); });

    function maisPerto(x, y) {
      var m = null, d = 1e9;
      pecas.forEach(function (p) { var q = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y); if (q < d) { d = q; m = p; } });
      return m;
    }
    function ponto(e) { var r = tela.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    heroi.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') mouse = ponto(e); });
    heroi.addEventListener('pointerleave', function () { mouse = null; });
    heroi.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a,button')) return;
      var q = ponto(e);
      if (e.pointerType === 'mouse') pecas.forEach(function (p) { p.vx *= 2.6; p.vy *= 2.6; });
      else { var p = maisPerto(q.x, q.y); p.alvo = q; p.vx *= 1.8; p.vy *= 1.8; }
      for (var i = 0; i < 26; i++) solta(q.x, q.y, [255, 200, 90], 3.2);
    });

    function solta(x, y, cor, forca) {
      if (fagulhas.length > 320) return;
      var a = Math.random() * TAU, v = Math.random() * (forca || 1);
      fagulhas.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, cor: cor, r: Math.random() * 2 + .8 });
    }

    function passo(t) {
      var dt = Math.min(48, t - (ultimo || t)) / 16.7; ultimo = t;
      ctx.clearRect(0, 0, W, H);
      // estrelas piscando
      ctx.fillStyle = '#fff';
      estrelas.forEach(function (s) { ctx.globalAlpha = .15 + .35 * (.5 + .5 * Math.sin(t / 900 + s.f)); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill(); });
      ctx.globalAlpha = 1;
      var segue = mouse && maisPerto(mouse.x, mouse.y);
      pecas.forEach(function (p) {
        var alvo = p === segue ? mouse : p.alvo;
        var dx = alvo.x - p.x, dy = alvo.y - p.y, d = Math.hypot(dx, dy) || 1;
        if (p !== segue && d < 60) sorteiaAlvo(p);
        var forca = p === segue ? .32 : .09 * p.ritmo;
        p.vx += (dx / d) * forca * dt; p.vy += (dy / d) * forca * dt;
        p.vx += Math.cos(t / 1300 + p.fase) * .03; p.vy += Math.sin(t / 1100 + p.fase) * .03;
        var v = Math.hypot(p.vx, p.vy), max = p === segue ? 9 : 4.2;
        if (v > max) { p.vx *= max / v; p.vy *= max / v; v = max; }
        p.vx *= .985; p.vy *= .985;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.a += ((Math.atan2(p.vy, p.vx) + Math.PI / 2) * .18 - p.a) * .06;
        p.rastro.unshift({ x: p.x, y: p.y + p.tam * .28 }); if (p.rastro.length > 34) p.rastro.pop();
        if (Math.random() < .5 + v / 8) solta(p.x - p.vx * 3, p.y + p.tam * .3 - p.vy * 3, p.cor, .6 + v * .2);
      });
      // rastros: fita que afina, somando luz
      ctx.globalCompositeOperation = 'lighter';
      pecas.forEach(function (p) {
        for (var i = 1; i < p.rastro.length; i++) {
          var a = p.rastro[i - 1], b = p.rastro[i], k = 1 - i / p.rastro.length;
          ctx.strokeStyle = 'rgba(' + p.cor[0] + ',' + p.cor[1] + ',' + p.cor[2] + ',' + (k * .55) + ')';
          ctx.lineWidth = p.tam * .32 * k + 1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      });
      fagulhas = fagulhas.filter(function (f) {
        f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .96; f.vy *= .96; f.vida -= .022 * dt;
        if (f.vida <= 0) return false;
        ctx.fillStyle = 'rgba(' + f.cor[0] + ',' + f.cor[1] + ',' + f.cor[2] + ',' + f.vida + ')';
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * f.vida + .3, 0, TAU); ctx.fill();
        return true;
      });
      ctx.globalCompositeOperation = 'source-over';
      // as peças, com um halo
      pecas.forEach(function (p) {
        if (!p.img.complete) return;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.shadowColor = 'rgba(' + p.cor.join(',') + ',.75)'; ctx.shadowBlur = 22;
        ctx.drawImage(p.img, -p.tam / 2, -p.tam / 2, p.tam, p.tam);
        ctx.restore();
      });
      if (visivel) requestAnimationFrame(passo);
    }
    if (CALMO) { ultimo = 0; passo(0); return; }
    // para de desenhar quando o topo sai da tela
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var antes = visivel; visivel = es[0].isIntersecting;
      if (visivel && !antes) { ultimo = 0; requestAnimationFrame(passo); }
    }).observe(heroi);
    requestAnimationFrame(passo);
  })();

  // ------------------------------------------------------------ a frase do topo que troca
  (function troca() {
    var el = document.querySelector('.troca');
    if (!el || CALMO) return;
    var frases = el.dataset.frases.split('|'), i = 0;
    function escreve(txt, k, fim) { el.textContent = txt.slice(0, k); if (k < txt.length) setTimeout(function () { escreve(txt, k + 1, fim); }, 45); else fim(); }
    function apaga(fim) { var t = el.textContent; if (t.length) { el.textContent = t.slice(0, -1); setTimeout(function () { apaga(fim); }, 22); } else fim(); }
    function proxima() {
      setTimeout(function () { apaga(function () { i = (i + 1) % frases.length; escreve(frases[i], 0, proxima); }); }, 2400);
    }
    el.classList.add('digitando'); proxima();
  })();

  // ------------------------------------------------------------ a tela do topo inclina com o mouse
  (function inclina() {
    var area = document.getElementById('heroi'), tela = document.getElementById('heroi-tela');
    if (!area || !tela || TOQUE || CALMO) return;
    area.addEventListener('pointermove', function (e) {
      var r = area.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tela.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg'); tela.style.setProperty('--ry', (x * 10 - 6).toFixed(2) + 'deg');
    });
    area.addEventListener('pointerleave', function () { tela.style.removeProperty('--rx'); tela.style.removeProperty('--ry'); });
  })();

  // ------------------------------------------------------------ entradas ao rolar e números que contam
  var ver = 'IntersectionObserver' in window && !CALMO;
  var sel = '.problema .titulo,.dor,.ponte,.demo-txt,.demo-palco,.recursos .titulo,.recurso-txt,.recurso-img,.em-todo-lugar,.ligas-txt,.liga-painel,' +
    '.como .titulo,.passos li,.seg-txt,.seg-lista li,.planos .titulo,.intro,.preco,.escolas-in,.avatar-img,.avatar-txt,.faq details,.contato-in';
  if (ver) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ok'); obs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    document.querySelectorAll(sel).forEach(function (el) {
      var irmaos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.classList.add('rv'); el.style.setProperty('--atraso', Math.min(irmaos, 6) * 90 + 'ms'); obs.observe(el);
    });
  }
  // a linha do tempo dos passos se enche quando aparece
  var passos = document.querySelector('.passos');
  if (passos) { if (ver) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { passos.classList.add('anda'); o.disconnect(); } }, { threshold: .4 }).observe(passos); else passos.classList.add('anda'); }
  (function contadores() {
    var nums = document.querySelectorAll('[data-conta]');
    if (!ver) return;
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; o.unobserve(e.target);
        var el = e.target, fim = +el.dataset.conta, t0 = performance.now();
        (function anda(t) { var k = Math.min(1, (t - t0) / 1600), q = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(fim * q); if (k < 1) requestAnimationFrame(anda); })(t0);
      });
    }, { threshold: .2 });
    nums.forEach(function (n) { n.textContent = '0'; o.observe(n); });
  })();

  // ------------------------------------------------------------ a liga da temporada (troféus por quinzena)
  // Como no sistema: vitória 30, empate 15, derrota 5, presença 5; cada liga tem uma meta de troféus e quem bate a meta
  // sobe no fim da quinzena (aqui, logo depois, para o visitante ver). Sozinha, a liga vai jogando até alguém tocar.
  (function ligas() {
    var LIGAS = [['Bronze', 60, '#a8693a', '#e0a374'], ['Prata', 80, '#7d8a9c', '#d3dae6'], ['Ouro', 100, '#c99a06', '#ffd45c'],
      ['Platina', 120, '#13998c', '#5fe0c2'], ['Diamante', 140, '#2f74e0', '#a9bcff'], ['Mestre', 160, '#8a3fc2', '#c79bff'], ['Lenda', 0, '#d9345f', '#ff8a9b']];
    var painel = document.getElementById('liga');
    if (!painel) return;
    var $ = function (id) { return document.getElementById(id); };
    var nome = $('liga-nome'), tro = $('liga-trofeus'), letra = $('liga-letra'), prog = $('liga-prog'), falta = $('liga-falta'),
      esc = $('liga-escudo'), temp = $('liga-temporada'), ganho = $('liga-ganho'), botoes = $('liga-botoes');
    var liga = 0, t = 0, quinzena = 1, subindo = false, mexeu = false;
    function mostra() {
      var L = LIGAS[liga], prox = LIGAS[liga + 1];
      nome.textContent = L[0]; letra.textContent = L[0][0]; tro.textContent = t;
      temp.textContent = 'Temporada · ' + quinzena + 'ª quinzena';
      painel.style.setProperty('--liga', L[2]); painel.style.setProperty('--liga2', L[3]);
      prog.style.width = (prox ? Math.max(t ? 4 : 0, Math.min(100, t / L[1] * 100)) : 100) + '%';
      falta.textContent = !prox ? 'Liga Lenda, a mais alta! ' + t + ' 🏆 nesta quinzena'
        : t >= L[1] ? 'Meta batida! Sobe para ' + prox[0] + ' no fim da quinzena 🎉' : 'faltam ' + (L[1] - t) + ' 🏆 para subir para ' + prox[0];
      painel.querySelectorAll('.liga-trilha span').forEach(function (s, k) { s.classList.toggle('on', k === liga); });
    }
    function soma(n, rotulo) {
      if (subindo) return;
      t += n; mostra();
      if (!CALMO) {
        var b = document.createElement('span'); b.textContent = '+' + n + ' 🏆 ' + rotulo; ganho.appendChild(b);
        setTimeout(function () { b.remove(); }, 1400);
      }
      var L = LIGAS[liga];
      if (L[1] && t >= L[1]) {
        subindo = true;
        setTimeout(function () {
          liga++; t = 0; quinzena++; mostra(); subindo = false;
          if (!CALMO) { esc.classList.remove('sobe'); void esc.offsetWidth; esc.classList.add('sobe'); }
          if (liga === LIGAS.length - 1) setTimeout(function () { liga = 0; t = 0; quinzena = 1; mostra(); }, 4000);
        }, 1500);
      }
    }
    botoes.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      mexeu = true; soma(+b.dataset.t, b.dataset.r);
    });
    mostra();
    if (CALMO || !('IntersectionObserver' in window)) return;
    var rodando = false, seq = [30, 15, 30, 5, 30, 30, 5, 15];
    new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting || rodando) return; rodando = true;
      var k = 0;
      (function joga() {
        if (mexeu) return;
        var n = seq[k++ % seq.length];
        soma(n, n === 30 ? 'Vitória' : n === 15 ? 'Empate' : 'Presença');
        setTimeout(joga, 1100);
      })();
    }, { threshold: .4 }).observe(painel);
  })();

  // ------------------------------------------------------------ a criptografia: o dado se embaralha antes de sair
  (function cifra() {
    var el = document.getElementById('cifra-txt'), onde = document.getElementById('cifra-onde'), cad = document.getElementById('cadeado'), caixa = document.getElementById('cifra');
    if (!el) return;
    var claro = el.textContent, SIM = 'ABCDEFabcdef0123456789+/=xZqK', fase = 0;
    function cifrado() { var s = ''; for (var i = 0; i < claro.length; i++) s += SIM[(Math.random() * SIM.length) | 0]; return s; }
    var alvo = cifrado();
    function anima(de, para, fim) {
      var k = 0, n = claro.length;
      (function f() {
        var s = ''; for (var i = 0; i < n; i++) s += i < k ? para[i] : SIM[(Math.random() * SIM.length) | 0];
        el.textContent = s; k += 1;
        if (k <= n) setTimeout(f, 28); else fim();
      })();
    }
    function ciclo() {
      if (fase === 0) {
        onde.textContent = 'Cifrando no seu aparelho…'; cad.textContent = '🔒'; caixa.classList.add('fechada');
        alvo = cifrado(); anima(claro, alvo, function () { onde.textContent = 'Na nuvem: ninguém lê'; fase = 1; setTimeout(ciclo, 2600); });
      } else {
        onde.textContent = 'Com a sua senha, de volta no aparelho'; cad.textContent = '🔓'; caixa.classList.remove('fechada');
        anima(alvo, claro, function () { onde.textContent = 'No seu aparelho'; fase = 0; setTimeout(ciclo, 2400); });
      }
    }
    if (CALMO || !('IntersectionObserver' in window)) return;
    var foi = false;
    new IntersectionObserver(function (es) { if (es[0].isIntersecting && !foi) { foi = true; setTimeout(ciclo, 900); } }, { threshold: .5 }).observe(caixa);
  })();

  // ------------------------------------------------------------ o brilho que segue o mouse nos cartões
  document.querySelectorAll('.preco,.dor,.seg-lista li,.passos li').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
