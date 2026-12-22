// O motor dos episódios de história. Abre a cena do episódio (cenas/NOME.js), desenha a
// legenda palavra por palavra e as cartelas, e entrega cada quadro ao videos/historia.js.
// Como no palco das lições, tudo é função do tempo t: o vídeo sai igual toda vez.
import * as THREE from 'three';
import { EffectComposer } from '../vendor/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/jsm/postprocessing/OutputPass.js';

const render = new THREE.WebGLRenderer({ canvas: document.getElementById('cena3d'), antialias: true, preserveDrawingBuffer: true });
render.setPixelRatio(0.75);                  // desenha em 810x1440 e amplia: bem mais rápido sem placa de vídeo
render.setSize(1080, 1920, false);
render.shadowMap.enabled = true;
render.shadowMap.type = THREE.PCFSoftShadowMap;
render.toneMapping = THREE.NeutralToneMapping;
render.outputColorSpace = THREE.SRGBColorSpace;

const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.05, 3000);
const composer = new EffectComposer(render);
composer.setPixelRatio(0.75); composer.setSize(1080, 1920);
const passe = new RenderPass(new THREE.Scene(), camera);
composer.addPass(passe);
// o brilho só pega o que passa de 1 (luzes, janelas, motores): o resto fica nítido
const bloom = new UnrealBloomPass(new THREE.Vector2(540, 960), 0.85, 0.55, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// ---------------------------------------------------------------- o que a cena pode pedir à tela
const elCartelas = document.getElementById('cartelas'), elCortina = document.getElementById('cortina');
const elLegenda = document.getElementById('legenda'), elSelo = document.getElementById('selo');
const cartelas = {};
let pedido = null;
const hud = {
  // uma cartela (texto por cima do vídeo): o = 0..1 (aparece/some), escala opcional
  cartela(id, html, classe, o, extra = {}) { pedido.cartelas[id] = { html, classe, o, extra }; },
  cortina(o, preta = false) { pedido.cortina = { o, preta }; },
  semLegenda() { pedido.legenda = false; },
  selo(o) { pedido.selo = o; },
  bloom(forca) { pedido.bloom = forca; }
};
function aplicaHud() {
  Object.keys(cartelas).forEach(id => { if (!pedido.cartelas[id]) cartelas[id].hidden = true; });
  Object.entries(pedido.cartelas).forEach(([id, c]) => {
    let el = cartelas[id];
    if (!el) { el = cartelas[id] = document.createElement('div'); elCartelas.appendChild(el); }
    if (el.dataset.html !== c.html) { el.innerHTML = c.html; el.dataset.html = c.html; }
    el.className = 'cartela ' + c.classe;
    el.hidden = c.o <= 0.001;
    el.style.opacity = Math.min(1, c.o);
    const s = c.extra.escala != null ? c.extra.escala : 1, dy = c.extra.dy || 0;
    el.style.transform = 'translateY(' + dy + 'px) scale(' + s + ')';
    if (c.extra.x != null) el.style.setProperty('--x', c.extra.x + 'px');
    if (c.extra.y != null) el.style.setProperty('--y', c.extra.y + 'px');
  });
  elCortina.style.opacity = pedido.cortina ? pedido.cortina.o : 0;
  elCortina.classList.toggle('preta', !!(pedido.cortina && pedido.cortina.preta));
  elSelo.style.opacity = pedido.selo;
  bloom.strength = pedido.bloom;
}

// ---------------------------------------------------------------- legenda
let blocos = [];
function montaBlocos(palavras) {
  blocos = []; let atual = [];
  palavras.forEach((w, i) => {
    atual.push(w);
    const fimFrase = /[.,!?…:;]$/.test(w.p);
    if (atual.length >= 3 || fimFrase || i === palavras.length - 1) { blocos.push(atual); atual = []; }
  });
  blocos.forEach((b, k) => { b.ini = b[0].ini - 0.06; b.fim = k + 1 < blocos.length ? blocos[k + 1][0].ini - 0.06 : b[b.length - 1].fim + 0.8; });
}
let legendaFeita = '';
function legenda(t) {
  const b = pedido.legenda === false ? null : blocos.find(x => t >= x.ini && t < x.fim);
  if (!b) { elLegenda.hidden = true; legendaFeita = ''; return; }
  elLegenda.hidden = false;
  const chave = b[0].ini + '';
  if (legendaFeita !== chave) {
    elLegenda.innerHTML = b.map(w => '<span>' + w.p.replace(/[<&]/g, '') + '</span>').join('');
    legendaFeita = chave;
  }
  const spans = elLegenda.children;
  b.forEach((w, i) => {
    const prox = b[i + 1] ? b[i + 1].ini : b.fim, s = spans[i];
    const dita = t >= w.ini && t < prox, ja = t >= w.ini;
    s.className = dita ? 'dita' : '';
    s.style.opacity = ja ? 1 : 0.35;
    const p = Math.min(1, Math.max(0, (t - w.ini) / 0.14));
    s.style.transform = 'scale(' + (ja ? (1 + 0.12 * Math.sin(p * Math.PI)) : 0.92) + ')';
  });
}

// ---------------------------------------------------------------- a ponte com o historia.js
let episodio = null;
window.XEH = {
  async prepara(R) {
    const mod = await import('./cenas/' + R.cena + '.js');
    document.getElementById('seloEp').textContent = R.episodio ? 'EP. ' + R.episodio : '';
    episodio = await mod.monta({ THREE, render, camera, hud, R, usaCena: s => { passe.scene = s; } });
    montaBlocos(R.palavras);
    await document.fonts.ready;
    (episodio.cenas || []).forEach(s => render.compile(s, camera));
  },
  sons() { return episodio.sons ? episodio.sons() : { musica: [], efeitos: [] }; },
  quadro(t) {
    pedido = { cartelas: {}, cortina: null, legenda: true, selo: 1, bloom: 0.85 };
    episodio.quadro(t);
    aplicaHud();
    legenda(t);
    composer.render();
    return true;
  }
};
