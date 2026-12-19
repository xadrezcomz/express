// Xadrez com Z — os efeitos da página: o voo das peças no topo, a frase que troca, a tela que inclina,
// os números que contam, as entradas ao rolar, a régua das ligas, a criptografia e o brilho dos preços.
// Tudo feito aqui, sem biblioteca. Quem pede menos movimento no aparelho vê a página parada.
(function () {
  'use strict';
  var CALMO = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TOQUE = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var TAU = Math.PI * 2;

  // ------------------------------------------------------------ barra de leitura (uma conta por quadro, no máximo)
  var barra = document.querySelector('.progresso i'), alturaTotal = 1, pedido = false;
  function mede() { alturaTotal = Math.max(1, document.documentElement.scrollHeight - innerHeight); }
  function leitura() { pedido = false; if (barra) barra.style.transform = 'scaleX(' + Math.min(1, scrollY / alturaTotal) + ')'; }
  addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(leitura); } }, { passive: true });
  addEventListener('resize', mede); addEventListener('load', function () { mede(); leitura(); });
  if ('ResizeObserver' in window) new ResizeObserver(mede).observe(document.body);
  mede(); leitura();

  // ------------------------------------------------------------ o voo das peças
  // Peças brancas voando pelo topo com rastro dourado e fagulhas. No computador, a peça mais perto do mouse vai atrás
  // dele e um clique dá impulso em todas; no celular, o toque chama a mais perto. Feito para ser leve: o brilho de cada
  // peça é desenhado uma vez só, as fagulhas têm limite e o desenho para quando o topo sai da tela.
  (function voo() {
    var heroi = document.getElementById('heroi'), tela = document.getElementById('voo');
    if (!heroi || !tela || !tela.getContext) return;
    var ctx = tela.getContext('2d'), W = 0, H = 0, dpr = 1, larguraAntes = 0;
    var nomes = TOQUE ? ['wn', 'wq', 'wr', 'wb'] : ['wk', 'wq', 'wr', 'wb', 'wn', 'wp'];
    var cores = [[255, 187, 51], [255, 214, 120], [240, 165, 0], [255, 140, 60], [190, 160, 255], [120, 220, 255]];
    var MAX_FAG = TOQUE ? 70 : 220, RASTRO = TOQUE ? 16 : 26;
    var pecas = [], fagulhas = [], estrelas = [], mouse = null, visivel = true, ultimo = 0;

    function medida(forca) {
      var w = heroi.clientWidth, h = heroi.clientHeight;
      // no celular a barra do navegador some e volta mudando só a altura: aí não refaz nada
      if (!forca && w === larguraAntes && Math.abs(h - H) < 120) return;
      larguraAntes = w; W = w; H = h;
      dpr = Math.min(TOQUE ? 1.5 : 2, devicePixelRatio || 1);
      tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr); tela.style.width = W + 'px'; tela.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      estrelas = [];
      for (var i = 0; i < Math.min(TOQUE ? 28 : 90, Math.round(W * H / 9000)); i++) estrelas.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .3, f: Math.random() * TAU });
    }
    // cada peça vira um desenho pronto, já com o brilho, para não calcular sombra a cada quadro
    function sprite(img, tam, cor) {
      var m = 16, c = document.createElement('canvas'), k = dpr;
      c.width = (tam + m * 2) * k; c.height = (tam + m * 2) * k;
      var g = c.getContext('2d'); g.scale(k, k);
      g.shadowColor = 'rgba(' + cor.join(',') + ',.8)'; g.shadowBlur = 16;
      g.drawImage(img, m, m, tam, tam);
      return { c: c, m: m };
    }
    nomes.forEach(function (n, i) {
      var p = { x: 0, y: 0, vx: 0, vy: 0, a: 0, alvo: null, rastro: [], cor: cores[i % cores.length], sp: null,
        tam: (TOQUE ? 32 : 44) * (n === 'wp' ? .85 : 1), ritmo: .6 + Math.random() * .6, fase: Math.random() * TAU };
      var img = new Image(); img.onload = function () { p.sp = sprite(img, p.tam, p.cor); }; img.src = '../img/pecas-express/' + n + '.svg';
      pecas.push(p);
    });
    function sorteiaAlvo(p) { p.alvo = { x: W * (.05 + Math.random() * .9), y: H * (.08 + Math.random() * .84) }; }
    medida(true);
    pecas.forEach(function (p) { p.x = Math.random() * W; p.y = Math.random() * H; sorteiaAlvo(p); });
    var espera; addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(function () { medida(false); }, 150); });

    function maisPerto(x, y) {
      var m = null, d = 1e9;
      pecas.forEach(function (p) { var q = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y); if (q < d) { d = q; m = p; } });
      return m;
    }
    function ponto(e) { var r = tela.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    if (!TOQUE) {
      heroi.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') mouse = ponto(e); });
      heroi.addEventListener('pointerleave', function () { mouse = null; });
    }
    heroi.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a,button')) return;
      var q = ponto(e);
      if (e.pointerType === 'mouse') pecas.forEach(function (p) { p.vx *= 2.6; p.vy *= 2.6; });
      else { var p = maisPerto(q.x, q.y); p.alvo = q; p.vx *= 1.8; p.vy *= 1.8; }
      for (var i = 0; i < (TOQUE ? 12 : 26); i++) solta(q.x, q.y, [255, 200, 90], 3.2);
    }, { passive: true });

    function solta(x, y, cor, forca) {
      if (fagulhas.length >= MAX_FAG) return;
      var a = Math.random() * TAU, v = Math.random() * (forca || 1);
      fagulhas.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, cor: 'rgb(' + cor.join(',') + ')', r: Math.random() * 2 + .8 });
    }

    function passo(t) {
      var dt = Math.min(48, t - (ultimo || t)) / 16.7; ultimo = t;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      for (var i = 0; i < estrelas.length; i++) {
        var s = estrelas[i]; ctx.globalAlpha = .15 + .35 * (.5 + .5 * Math.sin(t / 900 + s.f));
        ctx.fillRect(s.x, s.y, s.r * 1.6, s.r * 1.6);
      }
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
        p.rastro.unshift({ x: p.x, y: p.y + p.tam * .28 }); if (p.rastro.length > RASTRO) p.rastro.pop();
        if (Math.random() < .35 + v / 10) solta(p.x - p.vx * 3, p.y + p.tam * .3 - p.vy * 3, p.cor, .6 + v * .2);
      });
      ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      pecas.forEach(function (p) {
        var n = p.rastro.length, c = p.cor[0] + ',' + p.cor[1] + ',' + p.cor[2];
        for (var i = 1; i < n; i += (TOQUE ? 1 : 1)) {
          var a = p.rastro[i - 1], b = p.rastro[i], k = 1 - i / n;
          ctx.strokeStyle = 'rgba(' + c + ',' + (k * .5).toFixed(2) + ')';
          ctx.lineWidth = p.tam * .3 * k + 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      });
      for (var j = fagulhas.length - 1; j >= 0; j--) {
        var f = fagulhas[j];
        f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .96; f.vy *= .96; f.vida -= .024 * dt;
        if (f.vida <= 0) { fagulhas.splice(j, 1); continue; }
        ctx.globalAlpha = f.vida; ctx.fillStyle = f.cor;
        var r = f.r * f.vida + .4; ctx.fillRect(f.x - r, f.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      pecas.forEach(function (p) {
        if (!p.sp) return;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        var lado = p.tam + p.sp.m * 2; ctx.drawImage(p.sp.c, -lado / 2, -lado / 2, lado, lado);
        ctx.restore();
      });
      if (visivel) requestAnimationFrame(passo);
    }
    if (CALMO) { setTimeout(function () { ultimo = 0; passo(0); visivel = false; }, 300); return; }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var antes = visivel; visivel = es[0].isIntersecting;
      if (visivel && !antes) { ultimo = 0; requestAnimationFrame(passo); }
    }).observe(heroi);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visivel) { ultimo = 0; requestAnimationFrame(passo); } });
    requestAnimationFrame(passo);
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
      falta.textContent = !prox ? 'Lenda, a liga mais alta! 🔥'
        : t >= L[1] ? 'Meta batida! Sobe para ' + prox[0] + ' no fim da quinzena 🎉' : 'faltam ' + (L[1] - t) + ' 🏆 para a ' + prox[0];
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
