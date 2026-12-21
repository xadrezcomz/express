// A biblioteca dos episódios de história: céu, Terra, nave, personagens, peças e tabuleiro.
// Tudo é desenhado por código (sem modelos baixados) e o "acaso" é sempre o mesmo, para o
// vídeo sair igual toda vez. Cada episódio (videos/historia/cenas/*.js) monta o que precisa
// com estas peças e cuida só da sua história.
import * as THREE from 'three';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';

// ---------------------------------------------------------------- utilidades de tempo
export function acaso(n) { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const suave = p => { p = clamp(p); return p * p * (3 - 2 * p); };
export const saida = p => { p = clamp(p); return 1 - Math.pow(1 - p, 3); };
export const vaiVem = p => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
export function molinha(p) { p = clamp(p); const c = 1.9; p = p - 1; return 1 + (c + 1) * p * p * p + c * p * p; }
// 0 -> 1 entre os segundos a e b
export const entre = (t, a, b) => clamp((t - a) / (b - a));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export { V };

function textura(cv, srgb = true) { const t = new THREE.CanvasTexture(cv); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function tela(l, a) { const cv = document.createElement('canvas'); cv.width = l; cv.height = a; return [cv, cv.getContext('2d')]; }

// ---------------------------------------------------------------- ruído (para Terra, nuvens...)
function hash3(x, y, z) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440670441);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function ruido3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = x - xi, fy = y - yi, fz = z - zi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const c = (a, b, d) => hash3(xi + a, yi + b, zi + d);
  const l = (a, b, p) => a + (b - a) * p;
  return l(l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
           l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
function fbm(x, y, z, oit = 5) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let k = 0; k < oit; k++) { s += a * ruido3(x * f, y * f, z * f); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}

// ---------------------------------------------------------------- céu
// Fundo de espaço: escuro, com um pouco de nebulosa e muitas estrelas.
export function ceu(forte = 0.5) {
  const [cv, g] = tela(4096, 2048);
  const f = g.createLinearGradient(0, 0, 0, 2048);
  f.addColorStop(0, '#05041a'); f.addColorStop(0.5, '#0a0828'); f.addColorStop(1, '#030210');
  g.fillStyle = f; g.fillRect(0, 0, 4096, 2048);
  g.globalCompositeOperation = 'lighter';
  const cores = ['160,107,255', '255,79,216', '46,230,255', '90,70,220'];
  for (let k = 0; k < 50; k++) {
    const x = 4096 * acaso(k), y = 500 + 1000 * acaso(k + 50), r = 150 + 480 * acaso(k + 99), a = (0.04 + 0.1 * acaso(k + 7)) * forte;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(' + cores[k % 4] + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + cores[k % 4] + ',0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let k = 0; k < 6000; k++) {
    const x = 4096 * acaso(k * 3 + 1), y = 2048 * acaso(k * 3 + 2), b = acaso(k * 3 + 3);
    g.fillStyle = 'rgba(255,255,255,' + (0.2 + 0.8 * b * b) + ')';
    g.beginPath(); g.arc(x, y, b > 0.985 ? 2.6 : b > 0.9 ? 1.6 : 0.9, 0, Math.PI * 2); g.fill();
  }
  const t = textura(cv); t.mapping = THREE.EquirectangularReflectionMapping; return t;
}

// estrelas 3D (dão profundidade quando a câmera anda)
export function estrelas(n = 1400, r0 = 60, r1 = 140) {
  const pos = new Float32Array(n * 3), cor = new Float32Array(n * 3);
  for (let k = 0; k < n; k++) {
    const u = acaso(k + 11) * 2 - 1, th = acaso(k + 23) * Math.PI * 2, r = r0 + (r1 - r0) * acaso(k + 37), s = Math.sqrt(1 - u * u);
    pos.set([r * s * Math.cos(th), r * u, r * s * Math.sin(th)], k * 3);
    const c = new THREE.Color([0xffffff, 0xc9b8ff, 0x9ff3ff, 0xffe3a8][k % 4]).multiplyScalar(1.6); cor.set([c.r, c.g, c.b], k * 3);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(cor, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.35, vertexColors: true, transparent: true, depthWrite: false }));
}

// um brilho redondo (sol, motor, pulso de rádio...)
const texBrilho = {};
export function brilho(cor, tam, op = 1, forca = 1.6) {
  if (!texBrilho[cor]) {
    const [cv, g] = tela(256, 256), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, cor + 'ff'); gr.addColorStop(0.22, cor + '99'); gr.addColorStop(0.55, cor + '22'); gr.addColorStop(1, cor + '00');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); texBrilho[cor] = textura(cv);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrilho[cor], transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.material.color.multiplyScalar(forca); s.scale.setScalar(tam); return s;
}

// ---------------------------------------------------------------- a Terra
let canvasTerra = null;
export function mapaDaTerra() {
  if (canvasTerra) return canvasTerra;
  const L = 1536, A = 768, [cv, g] = tela(L, A), img = g.createImageData(L, A), d = img.data;
  for (let j = 0; j < A; j++) {
    const lat = (0.5 - j / A) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < L; i++) {
      const lon = i / L * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const n = fbm(x * 1.7 + 5, y * 1.7, z * 1.7), m = fbm(x * 4 + 9, y * 4, z * 4, 3);
      let r, gg, b;
      if (n > 0.53) {                                     // terra: verde e marrom
        const s = clamp((m - 0.35) * 2.5);
        r = lerp(58, 150, s); gg = lerp(130, 120, s); b = lerp(60, 70, s);
        if (n > 0.62) { r += 20; gg += 10; b += 5; }
      } else {                                            // mar, mais claro perto da costa
        const c = clamp((n - 0.43) / 0.1);
        r = lerp(14, 40, c); gg = lerp(52, 130, c); b = lerp(140, 200, c);
      }
      if (Math.abs(lat) > 1.15 + 0.1 * (m - 0.5)) { r = 235; gg = 242; b = 255; }   // gelo nos polos
      const o = (j * L + i) * 4; d[o] = r; d[o + 1] = gg; d[o + 2] = b; d[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return (canvasTerra = cv);
}
function mapaDasNuvens() {
  const L = 1024, A = 512, [cv, g] = tela(L, A), img = g.createImageData(L, A), d = img.data;
  for (let j = 0; j < A; j++) {
    const lat = (0.5 - j / A) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < L; i++) {
      const lon = i / L * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const c = fbm(x * 3 + 20, y * 5, z * 3, 5);
      const o = (j * L + i) * 4; d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = 255 * clamp((c - 0.5) / 0.2) * 0.9;
    }
  }
  g.putImageData(img, 0, 0); return cv;
}
// o brilho azul da atmosfera, mais forte na borda
function atmosfera(raio, cor, forca) {
  return new THREE.Mesh(new THREE.SphereGeometry(raio, 64, 48), new THREE.ShaderMaterial({
    uniforms: { cor: { value: new THREE.Color(cor) }, forca: { value: forca } },
    vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }',
    fragmentShader: 'uniform vec3 cor; uniform float forca; varying vec3 n; varying vec3 v; void main(){ float f = pow(1.-abs(dot(n,v)), 2.6); gl_FragColor = vec4(cor*f*forca, f); }',
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
  }));
}
export function terra(raio = 30) {
  const g = new THREE.Group();
  const chao = new THREE.Mesh(new THREE.SphereGeometry(raio, 128, 96), new THREE.MeshStandardMaterial({ map: textura(mapaDaTerra()), roughness: 0.75, metalness: 0 }));
  g.add(chao);
  const nuvens = new THREE.Mesh(new THREE.SphereGeometry(raio * 1.012, 96, 72), new THREE.MeshStandardMaterial({ map: textura(mapaDasNuvens()), transparent: true, roughness: 1, depthWrite: false }));
  g.add(nuvens);
  g.add(atmosfera(raio * 1.035, 0x5fb4ff, 1.9));
  g.userData = { chao, nuvens };
  return g;
}

// ---------------------------------------------------------------- a nave (no jeito das Soyuz)
function texturaPainelSolar() {
  const [cv, g] = tela(512, 128);
  g.fillStyle = '#0d1d4a'; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) {
    const gr = g.createLinearGradient(0, j * 32, 0, j * 32 + 30);
    gr.addColorStop(0, '#2a5bd6'); gr.addColorStop(1, '#173a99');
    g.fillStyle = gr; g.fillRect(i * 32 + 2, j * 32 + 2, 28, 28);
  }
  return textura(cv);
}
export function nave() {
  const g = new THREE.Group();
  const verde = new THREE.MeshStandardMaterial({ color: 0x9aa87c, roughness: 0.55, metalness: 0.25 });
  const cinza = new THREE.MeshStandardMaterial({ color: 0xd9dde4, roughness: 0.4, metalness: 0.5 });
  const escuro = new THREE.MeshStandardMaterial({ color: 0x2b2f3a, roughness: 0.6, metalness: 0.6 });
  const ouro = new THREE.MeshStandardMaterial({ color: 0xe8b54a, roughness: 0.3, metalness: 0.9 });
  // módulo de serviço (atrás), com o motor
  const servico = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.35, 2.6, 48), cinza); servico.rotation.z = Math.PI / 2; servico.position.x = -1.6; g.add(servico);
  [-0.6, 0.5].forEach(x => { const f = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, 0.18, 48), escuro); f.rotation.z = Math.PI / 2; f.position.x = -1.6 + x; g.add(f); });
  const bocal = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.7, 0.7, 32, 1, true), escuro); bocal.rotation.z = Math.PI / 2; bocal.position.x = -3.25; g.add(bocal);
  // módulo de descida (o "sino" do meio)
  const sino = new THREE.Mesh(new THREE.LatheGeometry([V(1.25, 0), V(1.2, 0.5), V(1.0, 1.2), V(0.75, 1.6), V(0, 1.62)].map(p => new THREE.Vector2(p.x, p.y)), 48), verde);
  sino.rotation.z = -Math.PI / 2; sino.position.x = -0.3; g.add(sino);
  // módulo orbital (a esfera da frente), com a janela
  const orbital = new THREE.Mesh(new THREE.SphereGeometry(1.05, 48, 32), verde); orbital.position.x = 2.2; g.add(orbital);
  const janela = new THREE.Mesh(new THREE.CircleGeometry(0.26, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a0).multiplyScalar(1.05) }));
  janela.position.set(2.2, 0.35, 0.99); janela.lookAt(2.2 + 0, 0.35 + 0.33, 0.99 + 0.95); g.add(janela);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 10, 40), cinza); aro.position.copy(janela.position); aro.quaternion.copy(janela.quaternion); g.add(aro);
  const sonda = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.6, 16), ouro); sonda.rotation.z = -Math.PI / 2; sonda.position.x = 3.5; g.add(sonda);
  // painéis solares
  const tex = texturaPainelSolar();
  [1, -1].forEach(lado => {
    const braco = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), escuro); braco.position.set(-1.9, 0, lado * 1.7); braco.rotation.x = Math.PI / 2; g.add(braco);
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 4.2), [escuro, escuro, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3, metalness: 0.6, emissive: 0x0a1a55, emissiveIntensity: 0.6 }), escuro, escuro, escuro]);
    p.position.set(-1.9, 0, lado * 4.2); g.add(p);
  });
  // antenas
  [[2.2, 1.0, 0.2, 0.3], [-0.8, 1.1, -0.3, -0.4], [2.6, -0.8, -0.5, 2.5]].forEach(([x, y, z, r]) => {
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.3, 6), ouro); a.position.set(x, y + 0.5, z); a.rotation.z = r; g.add(a);
  });
  g.userData = { janela, antena: V(2.3, 1.6, 0.1) };
  return g;
}

// ---------------------------------------------------------------- personagens
// Um cosmonauta (ou qualquer pessoa) de desenho: cabeça grande, olhos que piscam, braços que mexem.
export function pessoa({ roupa = 0x4f6fd8, pele = 0xf1c29a, cabelo = 0x4a2c1a, detalhe = 0xffd36b } = {}) {
  const g = new THREE.Group();
  const mRoupa = new THREE.MeshStandardMaterial({ color: roupa, roughness: 0.6 });
  const mPele = new THREE.MeshStandardMaterial({ color: pele, roughness: 0.6 });
  const mCabelo = new THREE.MeshStandardMaterial({ color: cabelo, roughness: 0.8 });
  const mPreto = new THREE.MeshStandardMaterial({ color: 0x14102a, roughness: 0.3 });
  const mBranco = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.42, 8, 24), mRoupa); corpo.position.y = 0.55; g.add(corpo);
  const emblema = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshStandardMaterial({ color: detalhe, emissive: detalhe, emissiveIntensity: 0.4 }));
  emblema.position.set(-0.12, 0.72, 0.265); g.add(emblema);
  const cabeca = new THREE.Group(); cabeca.position.y = 1.18; g.add(cabeca);
  cabeca.add(new THREE.Mesh(new THREE.SphereGeometry(0.27, 32, 24), mPele));
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.285, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.42), mCabelo); cab.rotation.x = -0.35; cabeca.add(cab);
  const olhos = [];
  [-1, 1].forEach(l => {
    const o = new THREE.Group(); o.position.set(l * 0.095, 0.03, 0.235);
    const branco = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), mBranco); branco.scale.z = 0.6; o.add(branco);
    const pupila = new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 12), mPreto); pupila.position.z = 0.035; o.add(pupila);
    cabeca.add(o); olhos.push(o);
  });
  const boca = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.013, 8, 20, Math.PI), mPreto); boca.position.set(0, -0.09, 0.25); boca.rotation.z = Math.PI; cabeca.add(boca);
  const bracos = [];
  [-1, 1].forEach(l => {
    const ombro = new THREE.Group(); ombro.position.set(l * 0.3, 0.85, 0);
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.36, 6, 12), mRoupa); b.position.y = -0.22; ombro.add(b);
    const mao = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), mPele); mao.position.y = -0.46; ombro.add(mao);
    ombro.rotation.z = l * 0.25; g.add(ombro); bracos.push(ombro);
  });
  const pernas = [];
  [-1, 1].forEach(l => {
    const q = new THREE.Group(); q.position.set(l * 0.13, 0.2, 0);
    const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.36, 6, 12), mRoupa); p.position.y = -0.22; q.add(p);
    const bota = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), mPreto); bota.scale.set(1, 0.7, 1.4); bota.position.set(0, -0.46, 0.04); q.add(bota);
    g.add(q); pernas.push(q);
  });
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  g.userData = { cabeca, olhos, bracos, pernas, boca };
  return g;
}
// piscar: 0 aberto, 1 fechado
export function pisca(olhos, f) { olhos.forEach(o => { o.scale.y = Math.max(0.08, 1 - f); }); }
// um piscar natural de tempos em tempos (determinístico)
export function piscadaEm(t, semente = 0) {
  const per = 2.6 + acaso(semente) * 1.4, fase = ((t + semente * 0.77) % per) / per;
  return fase > 0.96 ? Math.sin((fase - 0.96) / 0.04 * Math.PI) : 0;
}

// ---------------------------------------------------------------- as peças (no desenho do site)
const S = 1.3;
const Y = y => (92 - y) / 100 * S, Rr = r => r / 100 * S;
function torno(pts, liso) {
  let v = pts.map(([r, y]) => new THREE.Vector2(Rr(r), Y(y)));
  if (liso) v = new THREE.SplineCurve(v).getPoints(28);
  return new THREE.LatheGeometry(v, 40);
}
export const MAT = {
  w: new THREE.MeshStandardMaterial({ color: 0xfbfaff, roughness: 0.34, metalness: 0.02 }),
  b: new THREE.MeshStandardMaterial({ color: 0x2c2290, roughness: 0.3, metalness: 0.08 }),
  ouro: new THREE.MeshStandardMaterial({ color: 0xffc43d, roughness: 0.28, metalness: 0.75, emissive: 0x6b4500, emissiveIntensity: 0.35 }),
  detW: new THREE.MeshStandardMaterial({ color: 0x5a45c9, roughness: 0.4 }),
  detB: new THREE.MeshStandardMaterial({ color: 0xffd36b, roughness: 0.35, metalness: 0.4, emissive: 0x6b4500, emissiveIntensity: 0.4 })
};
function malha(g, geo, mat, y) {
  const m = new THREE.Mesh(geo, mat); if (y != null) m.position.y = y;
  m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
function silhuetaCavalo() {
  const f = new THREE.Shape(), P = (x, y) => [(x - 50) / 100 * S, Y(y)];
  f.moveTo(...P(33, 72)); f.bezierCurveTo(...P(33, 55), ...P(46, 49), ...P(42, 37));
  [[32, 45], [24, 38], [37, 17], [46, 21], [49, 12], [57, 20]].forEach(p => f.lineTo(...P(...p)));
  f.bezierCurveTo(...P(72, 27), ...P(75, 47), ...P(70, 72)); f.closePath();
  return { f, P };
}
export function peca(tipo, cor) {
  const g = new THREE.Group(), mat = MAT[cor], det = cor === 'w' ? MAT.detW : MAT.detB;
  malha(g, torno([[0, 92], [27, 92], [30, 90], [30, 82], [28, 80], [0, 80]]), mat);
  malha(g, torno([[0, 80], [22, 80], [22, 72], [0, 72]]), MAT.ouro);
  const corpoBaixo = () => torno([[0, 72], [19, 72], [15, 58], [0, 58]]);
  if (tipo === 'p') {
    malha(g, torno([[0, 72], [18, 72], [9, 42], [0, 42]]), mat);
    malha(g, new THREE.SphereGeometry(Rr(14), 40, 28), mat, Y(30));
  } else if (tipo === 'r') {
    malha(g, torno([[0, 72], [19, 72], [16, 38], [0, 38]]), mat);
    malha(g, torno([[0, 38], [23, 38], [23, 24], [0, 24]]), mat);
    for (let k = 0; k < 4; k++) malha(g, new THREE.CylinderGeometry(Rr(23), Rr(23), Y(16) - Y(24), 16, 1, false, k * Math.PI / 2 + 0.3, Math.PI / 2 - 0.6), mat, (Y(16) + Y(24)) / 2);
  } else if (tipo === 'b') {
    malha(g, torno([[0, 72], [17, 72], [9, 56], [0, 56]]), mat);
    malha(g, torno([[0, 56.5], [11, 56], [15, 49], [16.5, 40], [15, 31], [11, 22], [5, 16], [0, 14]], true), mat);
    malha(g, new THREE.SphereGeometry(Rr(5), 24, 16), mat, Y(11));
    const corte = malha(g, new THREE.BoxGeometry(Rr(4.5), Rr(19), Rr(10)), det, Y(32)); corte.position.z = Rr(12.5); corte.rotation.z = -0.62;
  } else if (tipo === 'q') {
    malha(g, corpoBaixo(), mat);
    malha(g, torno([[0, 58], [16, 58], [21, 48], [26, 34], [22, 33], [12, 40], [0, 42]], true), mat);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, b = malha(g, new THREE.SphereGeometry(Rr(5), 20, 14), mat, Y(29)); b.position.x = Math.cos(a) * Rr(25); b.position.z = Math.sin(a) * Rr(25); }
    malha(g, torno([[0, 44], [6, 40], [4, 26], [0, 25]]), mat);
    malha(g, new THREE.SphereGeometry(Rr(5.5), 24, 16), MAT.ouro, Y(21));
  } else if (tipo === 'k') {
    malha(g, corpoBaixo(), mat);
    malha(g, torno([[0, 58], [14, 58], [18, 46], [20, 38], [16, 33.5], [8, 31], [0, 30.5]], true), mat);
    malha(g, new THREE.BoxGeometry(Rr(8), Rr(25), Rr(8)), MAT.ouro, Y(18.5));
    malha(g, new THREE.BoxGeometry(Rr(22), Rr(8), Rr(8)), MAT.ouro, Y(17));
  } else if (tipo === 'n') {
    const { f, P } = silhuetaCavalo(), esp = Rr(20);
    const geo = new THREE.ExtrudeGeometry(f, { depth: esp, bevelEnabled: true, bevelThickness: Rr(4), bevelSize: Rr(3.5), bevelSegments: 5, curveSegments: 24 });
    geo.translate(0, 0, -esp / 2); malha(g, geo, mat);
    [1, -1].forEach(l => { const o = malha(g, new THREE.SphereGeometry(Rr(3.4), 16, 12), det); o.position.set(...P(44, 29), l * (esp / 2 + Rr(4))); o.scale.z = 0.4; });
  }
  return g;
}

// O Zap: o cavalinho da série. A silhueta do cavalo do site, com olhos grandes de desenho.
// Ele olha para +x (o focinho) e os olhos ficam dos dois lados da cabeça.
export function zap() {
  const ext = new THREE.Group(), g = new THREE.Group(); ext.add(g);     // ext: posição; g: pulo e "amassado"
  const { f, P } = silhuetaCavalo(), esp = Rr(22);
  const geo = new THREE.ExtrudeGeometry(f, { depth: esp, bevelEnabled: true, bevelThickness: Rr(5), bevelSize: Rr(4), bevelSegments: 6, curveSegments: 28 });
  geo.translate(0, 0, -esp / 2);
  const branco = new THREE.MeshStandardMaterial({ color: 0xfbfaff, roughness: 0.32 });
  malha(g, geo, branco);
  malha(g, torno([[0, 92], [27, 92], [30, 90], [30, 82], [28, 80], [0, 80]]), branco);
  malha(g, torno([[0, 80], [22, 80], [22, 72], [0, 72]]), MAT.ouro);
  // a crina dourada
  const crina = new THREE.CubicBezierCurve3(V(...P(58, 24), 0), V(...P(64, 33), 0), V(...P(66, 46), 0), V(...P(62, 62), 0));
  const c = malha(g, new THREE.TubeGeometry(crina, 30, Rr(3.4), 10), MAT.ouro);
  // olhos grandes (branco, íris roxa, pupila e o brilhinho)
  const olhos = [], pupilas = [];
  const mB = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const mI = new THREE.MeshStandardMaterial({ color: 0x6a4cff, roughness: 0.25, emissive: 0x2a1a80, emissiveIntensity: 0.5 });
  const mP = new THREE.MeshStandardMaterial({ color: 0x0c0820, roughness: 0.2 });
  const mL = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(1.5) });
  [1, -1].forEach(l => {
    const o = new THREE.Group(); o.position.set(...P(45, 28), l * (esp / 2 + Rr(3)));
    const bo = new THREE.Mesh(new THREE.SphereGeometry(Rr(9), 28, 20), mB); bo.scale.z = 0.55; o.add(bo);
    const pu = new THREE.Group(); pu.position.set(Rr(1.5), 0, l * Rr(4.2)); o.add(pu);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(Rr(5.2), 24, 16), mI); iris.scale.z = 0.4; pu.add(iris);
    const pp = new THREE.Mesh(new THREE.SphereGeometry(Rr(3), 20, 14), mP); pp.scale.z = 0.4; pp.position.z = l * Rr(0.9); pu.add(pp);
    const luz = new THREE.Mesh(new THREE.SphereGeometry(Rr(1.3), 12, 10), mL); luz.position.set(Rr(1.6), Rr(1.8), l * Rr(1.6)); pu.add(luz);
    g.add(o); olhos.push(o); pupilas.push(pu);
  });
  // a boca: um risco que vira um "O" de espanto
  const boca = new THREE.Mesh(new THREE.SphereGeometry(Rr(3), 16, 12), mP); boca.position.set(...P(40, 16), 0); boca.scale.set(1.2, 0.35, esp / Rr(3) * 0.62); g.add(boca);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  ext.userData = { corpo: g, olhos, pupilas, boca, crina: c };
  return ext;
}
// a cara do Zap: piscar 0..1, espanto 0..1 (olhos e boca abertos), olhar (deslocamento das pupilas)
export function caraDoZap(z, { piscar = 0, espanto = 0, olharX = 0, olharY = 0 } = {}) {
  const u = z.userData;
  u.olhos.forEach(o => { o.scale.set(1 + 0.25 * espanto, Math.max(0.08, (1 + 0.3 * espanto) * (1 - piscar)), 1); });
  u.pupilas.forEach(p => { p.position.x = Rr(1.5) + olharX * Rr(3); p.position.y = olharY * Rr(3); p.scale.setScalar(1 - 0.25 * espanto); });
  u.boca.scale.y = 0.35 + 1.1 * espanto; u.boca.scale.x = 1.2 - 0.3 * espanto;
}

// ---------------------------------------------------------------- tabuleiro (8x8, casas de 1 unidade)
export function tabuleiro() {
  const g = new THREE.Group();
  const moldura = new THREE.Mesh(new RoundedBoxGeometry(9.1, 0.5, 9.1, 4, 0.2), new THREE.MeshStandardMaterial({ color: 0x2a1f7a, roughness: 0.5 }));
  moldura.position.y = -0.25; moldura.receiveShadow = true; moldura.castShadow = true; g.add(moldura);
  const gc = new RoundedBoxGeometry(0.96, 0.12, 0.96, 3, 0.07);
  const mc = new THREE.MeshStandardMaterial({ color: 0xece7ff, roughness: 0.5 }), me = new THREE.MeshStandardMaterial({ color: 0x7462e6, roughness: 0.5 });
  for (let l = 0; l < 8; l++) for (let c = 0; c < 8; c++) {
    const m = new THREE.Mesh(gc, (c + l) % 2 ? me : mc); m.position.set(c - 3.5, 0.04, l - 3.5); m.receiveShadow = true; g.add(m);
  }
  return g;
}
// casa "e4" -> posição no tabuleiro
export function casa(nome) { return V('abcdefgh'.indexOf(nome[0]) - 3.5, 0.1, 8 - Number(nome[1]) - 3.5); }

// ---------------------------------------------------------------- texturas de cenário
// Painéis de nave, com botões e luzinhas (as luzinhas vão no emissiveMap, para brilhar).
export function paineisDeNave(semente = 1) {
  const [cv, g] = tela(2048, 1024), [cl, gl] = tela(2048, 1024);
  g.fillStyle = '#7d8f86'; g.fillRect(0, 0, 2048, 1024);
  gl.fillStyle = '#000'; gl.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 6; j++) {
    const x = i * 128, y = j * 170, k = i * 7 + j * 13 + semente * 101;
    g.fillStyle = ['#8a9c92', '#71837a', '#94a59a', '#66766e'][Math.floor(acaso(k) * 4)];
    g.fillRect(x + 4, y + 4, 120, 162);
    g.strokeStyle = 'rgba(20,30,25,.6)'; g.lineWidth = 3; g.strokeRect(x + 4, y + 4, 120, 162);
    const tipo = Math.floor(acaso(k + 1) * 4);
    if (tipo === 0) {               // mostrador redondo
      g.fillStyle = '#20262a'; g.beginPath(); g.arc(x + 64, y + 70, 36, 0, 7); g.fill();
      g.strokeStyle = '#e8e2c8'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 64, y + 70); g.lineTo(x + 64 + 28 * Math.cos(acaso(k + 2) * 6), y + 70 + 28 * Math.sin(acaso(k + 2) * 6)); g.stroke();
    } else if (tipo === 1) {        // fileira de botões que acendem
      for (let b = 0; b < 4; b++) {
        const cor = ['#ffcf5a', '#5affb0', '#ff5a7a', '#5ad8ff'][Math.floor(acaso(k + b) * 4)];
        g.fillStyle = '#2a2f33'; g.fillRect(x + 18 + b * 25, y + 40, 18, 18);
        if (acaso(k + b + 9) > 0.35) { gl.fillStyle = cor; gl.fillRect(x + 20 + b * 25, y + 42, 14, 14); g.fillStyle = cor; g.fillRect(x + 20 + b * 25, y + 42, 14, 14); }
      }
      g.fillStyle = '#2a2f33'; g.fillRect(x + 18, y + 90, 92, 46);
    } else if (tipo === 2) {        // telinha verde
      g.fillStyle = '#0b1a12'; g.fillRect(x + 18, y + 30, 92, 70);
      gl.strokeStyle = '#4dff9a'; gl.lineWidth = 3; gl.beginPath();
      for (let s = 0; s <= 30; s++) gl.lineTo(x + 20 + s * 3, y + 65 + 22 * Math.sin(s * 0.5 + k));
      gl.stroke();
    } else {                        // interruptores
      for (let b = 0; b < 3; b++) { g.fillStyle = '#d8d2bc'; g.fillRect(x + 26 + b * 30, y + 60, 10, 40); g.fillStyle = '#2a2f33'; g.fillRect(x + 22 + b * 30, y + 96, 18, 10); }
    }
  }
  const mapa = textura(cv), luz = textura(cl);
  return { mapa, luz };
}

// a tela grande do controle da missão: o mapa da Terra com a órbita da nave
export function telaDeControle() {
  const [cv, g] = tela(1536, 768);
  g.drawImage(mapaDaTerra(), 0, 0, 1536, 768);
  g.fillStyle = 'rgba(4,20,40,.72)'; g.fillRect(0, 0, 1536, 768);
  g.strokeStyle = 'rgba(90,220,255,.25)'; g.lineWidth = 2;
  for (let i = 0; i <= 12; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 768); g.stroke(); }
  for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(0, j * 128); g.lineTo(1536, j * 128); g.stroke(); }
  g.strokeStyle = '#ffd36b'; g.lineWidth = 6; g.beginPath();
  for (let x = 0; x <= 1536; x += 8) g.lineTo(x, 384 - 220 * Math.sin(x / 1536 * Math.PI * 2 + 0.6));
  g.stroke();
  g.fillStyle = '#5affd0'; g.font = '700 44px "Chakra Petch", monospace'; g.fillText('СОЮЗ-9 · SOYUZ 9', 40, 70);
  g.font = '600 32px "Chakra Petch", monospace'; g.fillText('ÓRBITA 0042 · 1970', 40, 120);
  const t = textura(cv); return t;
}
