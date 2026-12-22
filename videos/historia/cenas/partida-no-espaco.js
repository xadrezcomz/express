// Episódio 1: a primeira partida de xadrez no espaço (Soyuz 9, junho de 1970).
// Três cenários: o espaço (a Terra e a nave), o lado de dentro da nave e o controle da missão.
// Cada [marca] do texto é uma tomada; a câmera corta ou anda conforme a história.
import * as THREE from 'three';
import { acaso, clamp, lerp, suave, saida, vaiVem, molinha, entre, V, ceu, estrelas, brilho, terra, nave, pessoa, pisca,
  piscadaEm, peca, zap, caraDoZap, tabuleiro, casa, paineisDeNave, telaDeControle, mapaDaTerra } from '../biblioteca.js';

export async function monta({ camera, hud, R, usaCena }) {
  const M = R.marcas;
  const ordem = Object.keys(M).sort((a, b) => M[a] - M[b]);
  const fimDe = n => { const i = ordem.indexOf(n); return i + 1 < ordem.length ? M[ordem[i + 1]] : R.duracao; };
  const fimDaFala = R.palavras.length ? R.palavras[R.palavras.length - 1].fim : R.duracao;
  const CENARIO = { abertura: 'fora', nave: 'fora', janela: 'fora', tabuleiro: 'dentro', noespaco: 'dentro', presas: 'dentro',
    flutuando: 'dentro', adversario: 'dentro', terra: 'fora', radio: 'fora', controle: 'sala', lance: 'fora', resposta: 'fora',
    fim: 'dentro', empate: 'dentro', primeira: 'fora', provou: 'fora', humano: 'fora', junto: 'fora' };

  const olha = (pos, alvo, fov) => { camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(alvo); };
  const anda = (a, b, p) => a.clone().lerp(b, p);

  // ================================================================ 1. o espaço
  const fora = new THREE.Scene();
  fora.background = ceu(0.4);
  fora.add(estrelas(1600, 300, 600));
  fora.add(new THREE.HemisphereLight(0x8aa0ff, 0x000000, 0.25));
  const sol = new THREE.DirectionalLight(0xfff4e0, 3.2); fora.add(sol); fora.add(sol.target);
  const brilhoSol = brilho('#fff1c4', 160, 1, 2.2), coroa = brilho('#ffb35a', 420, 0.7, 1.4);
  fora.add(brilhoSol, coroa);
  const RT = 40, mundo = terra(RT); fora.add(mundo);
  const soyuz = nave(); fora.add(soyuz);
  const lua = new THREE.Mesh(new THREE.SphereGeometry(9, 48, 32), new THREE.MeshStandardMaterial({ color: 0xbdb8c8, roughness: 1 }));
  lua.position.set(-120, 90, -260); fora.add(lua);
  // a estação no chão (de onde sai o rádio do controle da missão)
  const G = V(-3, 39.9, 5).normalize().multiplyScalar(RT + 0.05);
  const farol = brilho('#5affd0', 3, 1, 2); farol.position.copy(G); fora.add(farol);
  // as ondas do rádio: anéis que descem da nave até a Terra
  const ondas = [];
  for (let k = 0; k < 6; k++) {
    const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x5affd0).multiplyScalar(2.5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    o.rotation.x = Math.PI / 2; fora.add(o); ondas.push(o);
  }
  // o pulso de um lance (um cometa com rastro)
  const rastro = [];
  for (let k = 0; k < 14; k++) { const s = brilho(k ? '#ffd36b' : '#fff6d8', k ? 1.6 * (1 - k / 16) : 2.6, k ? 0.8 * (1 - k / 14) : 1, 2); fora.add(s); rastro.push(s); }
  // o Zap de capacete, para o final
  const zapFora = zap(); fora.add(zapFora);
  const capacete = new THREE.Mesh(new THREE.SphereGeometry(0.78, 40, 28), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.2, depthWrite: false }));
  capacete.position.set(0.05, 0.62, 0); zapFora.userData.corpo.add(capacete);
  const gola = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 12, 40), new THREE.MeshStandardMaterial({ color: 0xffc43d, metalness: 0.8, roughness: 0.3 }));
  gola.rotation.x = Math.PI / 2; gola.position.y = 0.05; zapFora.userData.corpo.add(gola);
  const reiDourado = peca('k', 'w'); reiDourado.scale.setScalar(0.55); fora.add(reiDourado);
  reiDourado.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.setHex(0xffd36b); m.material.emissive = new THREE.Color(0xffa020); m.material.emissiveIntensity = 0.3; m.material.metalness = 0.8; m.material.roughness = 0.25; } });
  const auraRei = brilho('#ffd36b', 1.8, 0.45, 1.3); fora.add(auraRei);

  // ================================================================ 2. dentro da nave (o módulo orbital é uma esfera)
  const dentro = new THREE.Scene();
  dentro.background = new THREE.Color(0x111418);
  const pain = paineisDeNave(3);
  [pain.mapa, pain.luz].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); });
  dentro.add(new THREE.Mesh(new THREE.SphereGeometry(3.2, 64, 48), new THREE.MeshStandardMaterial({ map: pain.mapa, emissiveMap: pain.luz, emissive: 0xffffff, emissiveIntensity: 1.6, roughness: 0.7, side: THREE.BackSide })));
  dentro.add(new THREE.HemisphereLight(0xfff1dd, 0x334455, 1.1));
  const luzTeto = new THREE.DirectionalLight(0xffe8c8, 2.2); luzTeto.position.set(0.6, 2.5, 1.4); luzTeto.castShadow = true;
  luzTeto.shadow.mapSize.set(1024, 1024); Object.assign(luzTeto.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 0.5, far: 6 });
  luzTeto.shadow.bias = -0.0005; dentro.add(luzTeto);
  const luzAzul = new THREE.PointLight(0x6fb8ff, 6, 6); dentro.add(luzAzul);
  const luzDrama1 = new THREE.PointLight(0xff4f78, 0, 4), luzDrama2 = new THREE.PointLight(0x2ee6ff, 0, 4); dentro.add(luzDrama1, luzDrama2);
  // a escotilha com a Terra lá fora
  const dirJan = V(0.32, 0.42, -1).normalize(), JAN = dirJan.clone().multiplyScalar(3.08);
  const [cvJ, gJ] = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; return [c, c.getContext('2d')]; })();
  gJ.fillStyle = '#02010a'; gJ.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 120; k++) { gJ.fillStyle = 'rgba(255,255,255,' + acaso(k) + ')'; gJ.fillRect(512 * acaso(k + 3), 300 * acaso(k + 5), 2, 2); }
  gJ.save(); gJ.beginPath(); gJ.arc(256, 820, 560, 0, 7); gJ.clip(); gJ.drawImage(mapaDaTerra(), 300, 150, 700, 350, -300, 250, 1100, 560); gJ.restore();
  const atm = gJ.createRadialGradient(256, 820, 540, 256, 820, 610); atm.addColorStop(0, 'rgba(120,190,255,0)'); atm.addColorStop(0.4, 'rgba(120,190,255,.9)'); atm.addColorStop(1, 'rgba(120,190,255,0)');
  gJ.fillStyle = atm; gJ.fillRect(0, 0, 512, 512);
  const texJ = new THREE.CanvasTexture(cvJ); texJ.colorSpace = THREE.SRGBColorSpace;
  const vidro = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48), new THREE.MeshBasicMaterial({ map: texJ, color: new THREE.Color(0.95, 0.95, 1) }));
  vidro.position.copy(JAN); vidro.lookAt(0, 0, 0); dentro.add(vidro);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.08, 14, 48), new THREE.MeshStandardMaterial({ color: 0x9aa3a8, metalness: 0.7, roughness: 0.35 }));
  aro.position.copy(JAN); aro.lookAt(0, 0, 0); dentro.add(aro);
  luzAzul.position.copy(JAN.clone().multiplyScalar(0.8));
  // o tabuleiro e as peças
  const ESC = 0.085, BX = V(0, -0.25, 0);
  const tab = tabuleiro(); tab.scale.setScalar(ESC); tab.position.copy(BX); dentro.add(tab);
  tab.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; });
  const pecasIni = [], pecasFim = [];
  const poe = (lista, tipo, cor, c) => {
    const p = peca(tipo, cor); p.position.copy(casa(c)); if (tipo === 'n') p.rotation.y = cor === 'w' ? 0.45 : -0.45 + Math.PI;
    p.traverse(m => { if (m.isMesh) m.castShadow = true; });
    const pino = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 12), new THREE.MeshStandardMaterial({ color: 0xffc43d, emissive: 0xffa020, emissiveIntensity: 0, metalness: 0.6 }));
    pino.position.copy(casa(c)); pino.position.y = -0.05; tab.add(pino);
    tab.add(p); lista.push({ p, pino, casa: c, tipo, cor }); return p;
  };
  'rnbqkbnr'.split('').forEach((t, i) => { poe(pecasIni, t, 'w', 'abcdefgh'[i] + '1'); poe(pecasIni, 'p', 'w', 'abcdefgh'[i] + '2'); poe(pecasIni, 'p', 'b', 'abcdefgh'[i] + '7'); poe(pecasIni, t, 'b', 'abcdefgh'[i] + '8'); });
  const reiB = poe(pecasFim, 'k', 'w', 'd4'), reiP = poe(pecasFim, 'k', 'b', 'f4');
  poe(pecasFim, 'p', 'w', 'c3'); poe(pecasFim, 'p', 'b', 'g5'); poe(pecasFim, 'p', 'w', 'b2'); poe(pecasFim, 'p', 'b', 'f6');
  pecasFim.forEach(x => { x.pino.visible = false; });
  // os dois cosmonautas
  const cosmoA = pessoa({ roupa: 0x4f6fd8, cabelo: 0x3a2414 }), cosmoB = pessoa({ roupa: 0xd8dce6, cabelo: 0xc89a5a, pele: 0xf4cfae, detalhe: 0xff4f78 });
  cosmoA.scale.setScalar(0.7); cosmoB.scale.setScalar(0.7); dentro.add(cosmoA, cosmoB);
  // o Zap, clandestino
  const zapDentro = zap(); zapDentro.scale.setScalar(0.3); dentro.add(zapDentro);

  // ================================================================ 3. o controle da missão
  const sala = new THREE.Scene();
  sala.background = new THREE.Color(0x05070c);
  const paredes = new THREE.Mesh(new THREE.BoxGeometry(16, 7, 14), new THREE.MeshStandardMaterial({ color: 0x1c2533, roughness: 0.9, side: THREE.BackSide }));
  paredes.position.set(0, 3.5, -1); sala.add(paredes);
  const telao = new THREE.Mesh(new THREE.PlaneGeometry(11, 5.5), new THREE.MeshBasicMaterial({ map: telaDeControle(), color: new THREE.Color(1.25, 1.25, 1.25) }));
  telao.position.set(0, 3.6, -7.9); sala.add(telao);
  sala.add(new THREE.HemisphereLight(0x8fb8ff, 0x101018, 0.7));
  const luzTela = new THREE.PointLight(0x7fd8ff, 30, 16); luzTela.position.set(0, 3.5, -5.5); sala.add(luzTela);
  const luzMesa = new THREE.SpotLight(0xffe2b0, 40, 8, 0.6, 0.5); luzMesa.position.set(1.5, 3.5, 3.5); luzMesa.target.position.set(0.4, 0.9, 2.2); sala.add(luzMesa, luzMesa.target);
  const mesaMat = new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.6 });
  const operadores = [];
  [-3.4, -0.4].forEach((z, fila) => [-3.6, 0, 3.6].forEach((x, k) => {
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(3, 0.9, 1.1), mesaMat); mesa.position.set(x, 0.45, z - 2); sala.add(mesa);
    const tel = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x4dff9a).multiplyScalar(0.9 + acaso(k + fila * 3) * 0.6) }));
    tel.position.set(x + (acaso(k) - 0.5), 1.2, z - 2.3); tel.rotation.x = -0.3; sala.add(tel);
    const op = pessoa({ roupa: [0xe8e8f0, 0x9aa7c0, 0xc8b89a][(k + fila) % 3], cabelo: [0x2a1a10, 0x6a4a2a, 0x1a1a1a][k % 3] });
    op.position.set(x + 0.4, -0.1, z - 1.2); op.rotation.y = Math.PI; op.scale.setScalar(1.05); sala.add(op); operadores.push(op);
    const fone = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.03, 8, 30, Math.PI), new THREE.MeshStandardMaterial({ color: 0x222222 })); fone.position.y = 0.02; op.userData.cabeca.add(fone);
  }));
  // a mesa da frente, com o tabuleiro e o microfone
  const mesaFrente = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 1.2), new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.5 }));
  mesaFrente.position.set(0.4, 0.45, 2.2); sala.add(mesaFrente);
  const tabSala = tabuleiro(); tabSala.scale.setScalar(0.07); tabSala.position.set(0.2, 0.93, 2.2); sala.add(tabSala);
  [['k', 'w', 'g1'], ['q', 'w', 'd1'], ['r', 'w', 'f1'], ['n', 'w', 'f3'], ['p', 'w', 'e4'], ['p', 'w', 'd4'], ['k', 'b', 'g8'], ['q', 'b', 'd8'], ['n', 'b', 'f6'], ['p', 'b', 'e5'], ['b', 'b', 'c5'], ['p', 'b', 'd6']]
    .forEach(([t, c, q]) => { const p = peca(t, c); p.position.copy(casa(q)); tabSala.add(p); });
  const micro = new THREE.Group(); micro.position.set(1.15, 0.9, 2.1); sala.add(micro);
  micro.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.04, 20), new THREE.MeshStandardMaterial({ color: 0x222 })), {}));
  const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8), new THREE.MeshStandardMaterial({ color: 0x888, metalness: 0.8 })); haste.position.y = 0.2; micro.add(haste);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshStandardMaterial({ color: 0x333, metalness: 0.6, roughness: 0.4 })); cab.position.y = 0.42; micro.add(cab);
  const ledMic = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3040).multiplyScalar(3) })); ledMic.position.set(0, 0.03, 0.11); micro.add(ledMic);

  // ================================================================ cada quadro
  function quadro(t) {
    let n = ordem[0];
    for (const k of ordem) if (M[k] <= t) n = k;
    const u = Math.max(0, t - M[n]), d = Math.max(0.3, fimDe(n) - M[n]), p = clamp(u / d);
    const anterior = ordem[ordem.indexOf(n) - 1];
    const lugar = CENARIO[n] || 'fora';
    usaCena(lugar === 'fora' ? fora : lugar === 'dentro' ? dentro : sala);
    // um clarão rápido quando muda de cenário
    if (anterior && CENARIO[anterior] !== lugar) hud.cortina(n === 'tabuleiro' ? 1 - suave(u / 0.35) : 0.75 * (1 - suave(u / 0.22)));

    if (lugar === 'fora') quadroFora(n, t, u, p);
    else if (lugar === 'dentro') quadroDentro(n, t, u, p);
    else quadroSala(n, t, u, p);

    // selo do canal: some no fecho
    const fecho = entre(t, fimDaFala + 0.25, fimDaFala + 0.75);
    if (fecho > 0) {
      hud.cartela('fecho', '<img src="../../img/logo.svg" alt=""><b>Xadrez <i>Express</i></b><em>@xadrezcomz</em><p>Siga para mais histórias do xadrez</p>', 'fecho', fecho, { escala: 0.94 + 0.06 * saida(fecho) });
      hud.selo(1 - fecho); hud.semLegenda();
    }
  }

  // ---------------------------------------------------------------- o espaço
  function quadroFora(n, t, u, p) {
    mundo.rotation.z = -0.25 - t * 0.012;           // a Terra girando: a nave "anda" sobre ela
    mundo.userData.nuvens.rotation.y = t * 0.004;
    const nascer = n === 'abertura' || n === 'primeira';
    // o sol: atrás da Terra (nascendo) ou de lado (iluminando tudo)
    const dirSol = nascer ? V(0.22, -0.02, -1).normalize() : V(0.75, 0.55, 0.45).normalize();
    sol.position.copy(dirSol).multiplyScalar(200); sol.target.position.set(0, 0, 0);
    brilhoSol.visible = coroa.visible = nascer;
    brilhoSol.scale.setScalar(n === 'primeira' ? 80 : 160); coroa.scale.setScalar(n === 'primeira' ? 260 : 420);
    // a nave: perto do "topo" da Terra
    soyuz.visible = n !== 'abertura';
    soyuz.position.set(0, 46, 0); soyuz.rotation.set(0.05 * Math.sin(t * 0.4), 0, 0.04 * Math.sin(t * 0.3));
    ondas.forEach(o => { o.visible = false; }); rastro.forEach(s => { s.visible = false; });
    zapFora.visible = reiDourado.visible = auraRei.visible = false;
    farol.visible = ['radio', 'lance', 'resposta'].includes(n);
    farol.material.opacity = 0.6 + 0.4 * Math.sin(t * 8);

    if (n === 'abertura') {
      const cam = anda(V(-2, 46.8, 17), V(-1, 47.4, 12.5), vaiVem(u / 3.5));
      olha(cam, V(0, 40.5, -30), 50);
      const pos = cam.clone().addScaledVector(dirSol, 600); brilhoSol.position.copy(pos); coroa.position.copy(pos);
      coroa.material.opacity = 0.55 + 0.25 * suave(u / 2);
      const o = entre(u, 0.15, 0.6) * (1 - entre(u, 2.6, 3.0));
      hud.cartela('data', '<small>VOCÊ SABIA?</small>JUNHO DE 1970', 'data', o, { escala: 0.9 + 0.1 * saida(entre(u, 0.15, 0.8)) });
    } else if (n === 'nave') {
      soyuz.position.x = lerp(-22, 0, saida(u / 1.8)) + u * 0.25;
      soyuz.rotation.z += 0.25 * (1 - saida(u / 1.8));
      olha(anda(V(11, 50.5, 18), V(9, 49.6, 15), vaiVem(p)), V(soyuz.position.x * 0.6, 45.3, 0), 46);
      const o = entre(u, 0.9, 1.3) * (1 - entre(p, 0.92, 1));
      hud.cartela('soyuz', 'SOYUZ 9<small>EM ÓRBITA DA TERRA</small>', 'rotulo', o, { x: 70, y: 560, dy: (1 - saida(entre(u, 0.9, 1.3))) * 30 });
    } else if (n === 'janela') {
      soyuz.position.x = 0.2;
      const W = soyuz.userData.janela.getWorldPosition(new THREE.Vector3()), nrm = V(0, 0.33, 0.94).normalize();
      const fimCam = W.clone().addScaledVector(nrm, 0.45);
      olha(anda(V(9, 49.6, 15), fimCam, vaiVem(p)), anda(V(0.5, 46, 0), W, suave(p * 1.3)), 46);
      hud.cortina(entre(p, 0.78, 1));
    } else if (n === 'terra') {
      soyuz.position.x = 0.3;
      olha(anda(V(-5.5, 49.2, 6), V(-4.5, 48.6, 4.5), vaiVem(p)), V(3, 38.5, -7), 55);
    } else if (n === 'radio' || n === 'lance' || n === 'resposta') {
      soyuz.position.x = 0.3;
      if (n === 'radio') olha(anda(V(-13, 49.5, 19), V(-11.5, 49, 17), vaiVem(p)), V(-0.5, 43.2, 1.5), 46);
      else olha(anda(V(11, 48.6, 17), V(10, 48.2, 15.5), vaiVem(p)), V(-0.5, 43.2, 2), 50);
      const A = soyuz.localToWorld(V(2.3, 1.6, 0.1));
      if (n === 'radio') {
        ondas.forEach((o, k) => {
          const f = ((u * 0.9 + k / ondas.length) % 1);
          o.visible = true; o.position.lerpVectors(A, G, f); o.scale.setScalar(0.3 + 2.6 * f);
          o.material.opacity = Math.sin(f * Math.PI) * 0.9;
        });
      } else {
        // um lance sobe da Terra até a nave (e a resposta volta)
        const ida = n === 'lance', f = saida(entre(u, 0.15, 1.5));
        const de = ida ? G : A, para = ida ? A : G, meio = de.clone().add(para).multiplyScalar(0.5).add(V(ida ? -3 : 3, 3, 3));
        const curva = new THREE.QuadraticBezierCurve3(de, meio, para);
        rastro.forEach((s, k) => {
          const q = f - k * 0.025; s.visible = q > 0 && f < 1;
          if (s.visible) s.position.copy(curva.getPoint(clamp(q)));
          s.material.color.set(ida ? 0xffd36b : 0x5affd0).multiplyScalar(2);
        });
        // a chegada: um anel que se abre
        const chegou = entre(u, 1.5, 2.1);
        if (chegou > 0 && chegou < 1) { const o = ondas[0]; o.visible = true; o.position.copy(para); o.scale.setScalar(0.4 + 2.5 * chegou); o.material.opacity = 1 - chegou; o.rotation.x = Math.PI / 2; }
      }
    } else if (n === 'primeira') {
      const ida = vaiVem(p);
      soyuz.position.set(lerp(0.5, 5, ida), lerp(46, 46.8, ida), lerp(0, -16, ida));
      soyuz.rotation.y = -0.4 * ida;
      const cam = V(-3, 47.2, 15);
      olha(cam, anda(V(0, 44, -6), V(2, 42.5, -28), suave(p)), 50);
      const pos = cam.clone().addScaledVector(dirSol, 600); brilhoSol.position.copy(pos); coroa.position.copy(pos);
      coroa.material.opacity = 0.6 + 0.35 * suave(p);
      const o = entre(u, 0.4, 0.9) * (1 - entre(p, 0.9, 1));
      hud.cartela('marco', '<b>1ª</b>partida de xadrez<br>fora da Terra', 'marco', o, { escala: 0.9 + 0.1 * saida(entre(u, 0.4, 1)) });
    } else {
      // provou / humano / junto: o Zap de capacete, flutuando com o rei dourado
      soyuz.position.set(5, 46.8, -16); soyuz.rotation.y = -0.4;
      zapFora.visible = reiDourado.visible = auraRei.visible = true;
      const Z = V(0, 47.3, 6 + 0.1 * Math.sin(t * 0.9));
      zapFora.position.copy(Z); zapFora.position.y += 0.12 * Math.sin(t * 1.3);
      zapFora.rotation.set(0.12 * Math.sin(t * 0.8), -0.25 + 0.12 * Math.sin(t * 0.5), 0.1 * Math.sin(t * 0.7));
      const ang = t * 1.4;
      reiDourado.position.set(Z.x + 1.25 * Math.cos(ang), Z.y + 0.5 + 0.25 * Math.sin(ang * 1.3), Z.z + 1.0 * Math.sin(ang));
      reiDourado.rotation.set(0.3 * Math.sin(t), t * 1.2, 0.2);
      auraRei.position.copy(reiDourado.position); auraRei.position.y += 0.35;
      const sorri = n === 'junto' ? entre(u, 0.2, 0.5) : 0;
      caraDoZap(zapFora, { piscar: Math.max(piscadaEm(t, 4), n === 'junto' ? Math.sin(entre(u, 0.9, 1.25) * Math.PI) : 0), espanto: 0.15 - 0.15 * sorri, olharX: -0.3, olharY: 0.2 });
      if (n === 'provou') olha(anda(V(1.0, 48.0, 11.8), V(0.8, 47.9, 10.8), vaiVem(p)), V(0.3, 47.75, 6), 46);
      else if (n === 'humano') olha(anda(V(0.8, 47.9, 10.8), V(4, 70, 120), vaiVem(entre(u, 0, Math.max(1.5, (fimDe(n) - M[n]) * 1.1)))), anda(V(0.3, 47.75, 6), V(0, 25, 0), vaiVem(p)), 46);
      else {
        olha(anda(V(1.0, 48.0, 10.6), V(0.8, 47.9, 9.9), vaiVem(entre(u, 0, 2))), V(0.3, 47.8, 6), 44);
        zapFora.userData.corpo.position.y = 0.15 * Math.abs(Math.sin(entre(u, 0.2, 1.2) * Math.PI * 2));
      }
    }
  }

  // ---------------------------------------------------------------- dentro da nave
  function quadroDentro(n, t, u, p) {
    const final = n === 'fim' || n === 'empate';
    pecasIni.forEach(x => { x.p.visible = !final; x.pino.visible = !final; });
    pecasFim.forEach(x => { x.p.visible = final; });
    // os cosmonautas flutuam devagar
    [[cosmoA, -0.78, 0.5, 0], [cosmoB, 0.8, -0.55, 1.7]].forEach(([c, x, ry, fase]) => {
      c.position.set(x, -0.98 + 0.03 * Math.sin(t * 1.1 + fase), -0.5);
      c.rotation.set(0.04 * Math.sin(t * 0.7 + fase), ry, 0.05 * Math.sin(t * 0.9 + fase));
      const u2 = c.userData;
      pisca(u2.olhos, piscadaEm(t, fase * 3 + 1));
      u2.bracos[0].rotation.set(0, 0, -0.3 - 0.1 * Math.sin(t + fase)); u2.bracos[1].rotation.set(0, 0, 0.3 + 0.1 * Math.sin(t * 1.2 + fase));
      u2.pernas[0].rotation.x = 0.25 * Math.sin(t * 0.8 + fase); u2.pernas[1].rotation.x = -0.25 * Math.sin(t * 0.8 + fase);
      u2.cabeca.rotation.set(0.12, 0, 0);
    });
    tab.position.copy(BX); tab.position.y += 0.01 * Math.sin(t * 1.3);
    tab.rotation.set(0, 0, 0); tab.scale.setScalar(ESC);
    luzDrama1.intensity = luzDrama2.intensity = 0;
    zapDentro.visible = false;
    pecasIni.forEach(x => { x.p.position.y = 0.1; x.p.rotation.z = 0; x.pino.material.emissiveIntensity = 0; });

    if (n === 'tabuleiro' || n === 'noespaco' || n === 'presas' || n === 'flutuando' || n === 'adversario') {
      // o tabuleiro abre como uma maleta e as peças pulam para o lugar
      const ab = n === 'tabuleiro' ? molinha(entre(u, 0.15, 0.9)) : 1;
      tab.rotation.x = -Math.PI / 2 * (1 - ab); tab.scale.setScalar(ESC * (0.3 + 0.7 * clamp(ab * 1.2)));
      pecasIni.forEach((x, k) => {
        const ent = n === 'tabuleiro' ? molinha(entre(u, 0.7 + (k % 16) * 0.035, 1.05 + (k % 16) * 0.035)) : 1;
        x.p.scale.setScalar(Math.max(0.001, ent)); x.p.position.y = 0.1 + (1 - clamp(ent)) * 1.5;
      });
      // os cosmonautas mexem nas peças
      cosmoA.userData.bracos[1].rotation.set(-0.9 - 0.2 * Math.sin(t * 2), 0, 0.2);
      cosmoB.userData.bracos[0].rotation.set(-0.8 - 0.15 * Math.sin(t * 1.7 + 1), 0, -0.2);
    }
    if (n === 'tabuleiro') {
      olha(anda(V(0.1, 0.35, 2.7), V(0.05, 0.25, 2.3), vaiVem(p)), V(0, -0.35, -0.2), 58);
    } else if (n === 'noespaco') {
      const a = lerp(-0.15, 0.4, vaiVem(p));
      olha(V(2.2 * Math.sin(a), 0.32, 2.2 * Math.cos(a)), V(0, -0.35, -0.15), 58);
      // o Zap aparece atrás da borda do tabuleiro, de olhos arregalados
      zapDentro.visible = true;
      zapDentro.position.set(0.5, lerp(-0.85, -0.42, molinha(entre(u, 0.25, 0.75))), 0.25); zapDentro.rotation.set(0, -2.85, 0);
      caraDoZap(zapDentro, { espanto: entre(u, 0.6, 0.9), piscar: piscadaEm(t, 2), olharX: 0.2, olharY: 0.3 });
    } else if (n === 'presas') {
      // close nas peças: elas tentam subir e o pino puxa de volta
      olha(anda(V(0.55, 0.12, 0.85), V(0.42, 0.05, 0.7), vaiVem(p)), V(0, -0.27, -0.05), 52);
      pecasIni.forEach((x, k) => {
        const f = (u * 1.6 + acaso(k) * 0.6) % 1.2, sobe = f < 1 ? Math.sin(f * Math.PI) * Math.exp(-f * 2) : 0;
        x.p.position.y = 0.1 + sobe * 1.4; x.p.rotation.z = 0.15 * sobe * (acaso(k + 3) - 0.5);
        x.pino.material.emissiveIntensity = 2.5 * entre(u, 0.2, 0.6);
      });
      zapDentro.visible = true; zapDentro.position.set(0.5, -0.42, 0.25); zapDentro.rotation.set(0, -2.85, 0);
      caraDoZap(zapDentro, { espanto: 0.3, piscar: piscadaEm(t, 2), olharX: 0.3, olharY: -0.2 });
    } else if (n === 'flutuando') {
      // ...mas o Zap não tem pino: sai flutuando, girando
      const f = saida(entre(u, 0.05, 2.4));
      zapDentro.visible = true;
      const Z = V(lerp(0.5, 0.15, f), lerp(-0.42, 0.55, f), lerp(0.25, 0.55, f));
      zapDentro.position.copy(Z); zapDentro.rotation.set(1.2 * f, -2.85 + 0.8 * f, 2.6 * f * f);
      caraDoZap(zapDentro, { espanto: 1, piscar: 0, olharX: Math.sin(t * 9) * 0.6, olharY: Math.cos(t * 7) * 0.6 });
      cosmoB.userData.bracos[0].rotation.set(-2.2 * suave(entre(u, 0.4, 1.2)), 0, -0.5);
      cosmoB.userData.cabeca.rotation.set(-0.35 * suave(entre(u, 0.2, 0.8)), 0.4, 0);
      olha(V(0, 0.15, 2.5), anda(V(0.1, -0.25, 0), V(0.1, 0.25, 0.2), suave(entre(u, 0, 2))), 58);
    } else if (n === 'adversario') {
      // todos olham para a escotilha... lá fora, a Terra
      [cosmoA, cosmoB].forEach(c => c.userData.cabeca.rotation.set(-0.5 * suave(entre(u, 0, 0.6)), (c === cosmoA ? 0.2 : 0.9) * suave(entre(u, 0, 0.6)), 0));
      const alvo = anda(V(0, -0.3, -0.2), JAN, vaiVem(entre(u, 0.2, 1.4)));
      olha(anda(V(0, 0.3, 2.4), JAN.clone().multiplyScalar(0.55), vaiVem(entre(u, 0.4, d2(n)))), alvo, 58);
    } else {
      // o fim: só os reis, frente a frente, com luz de duelo
      luzDrama1.intensity = 1.1 * suave(u / 0.6); luzDrama2.intensity = 1.1 * suave(u / 0.6); hud.bloom(0.45);
      const pB = casa('d4').multiplyScalar(ESC).add(BX), pP = casa('f4').multiplyScalar(ESC).add(BX);
      luzDrama1.position.set(pP.x + 0.3, pP.y + 0.3, pP.z + 0.2); luzDrama2.position.set(pB.x - 0.3, pB.y + 0.3, pB.z + 0.2);
      reiB.position.copy(casa('d4')); reiP.position.copy(casa('f4')); reiB.rotation.set(0, 0, 0); reiP.rotation.set(0, 0, 0); reiB.scale.setScalar(1); reiP.scale.setScalar(1);
      if (n === 'fim') {
        // tensão: os reis tremem um pouquinho
        reiB.rotation.z = 0.04 * Math.sin(t * 23) * entre(u, 0.5, 1.5); reiP.rotation.z = 0.04 * Math.sin(t * 21 + 1) * entre(u, 0.5, 1.5);
        olha(anda(V(-0.05, -0.12, 0.95), V(0, -0.15, 0.75), vaiVem(p)), V(0, -0.24, 0.0), 46);
      } else {
        // EMPATE: os reis pulam um no outro e voltam
        const b = Math.sin(entre(u, 0.05, 0.45) * Math.PI);
        reiB.position.x += 0.75 * b; reiP.position.x -= 0.75 * b;
        reiB.position.y += 0.6 * b; reiP.position.y += 0.6 * b;
        reiB.rotation.z = -0.3 * b; reiP.rotation.z = 0.3 * b;
        const tremor = (1 - entre(u, 0.45, 0.9)) * (u > 0.45 ? 1 : 0);
        olha(V(-0.03 + 0.01 * tremor * Math.sin(t * 60), -0.14 + 0.008 * tremor * Math.cos(t * 55), 0.8), V(0, -0.24, 0.0), 48);
        const o = entre(u, 0.4, 0.55) * (1 - entre(u, 1.8, 2.1));
        hud.cartela('empate', '<span>EMPATE!</span>', 'impacto', o, { escala: 0.4 + 0.6 * molinha(entre(u, 0.4, 0.8)) });
        if (u > 0.4 && u < 0.6) hud.cortina(0.6 * (1 - entre(u, 0.4, 0.6)));
        // o Zap, de queixo caído, espiando por trás
        zapDentro.visible = true; zapDentro.scale.setScalar(0.22);
        zapDentro.position.set(0.32, lerp(-0.6, -0.2, molinha(entre(u, 0.7, 1.1))), -0.05); zapDentro.rotation.set(0, -2.75, 0);
        caraDoZap(zapDentro, { espanto: 1, piscar: 0, olharX: -0.2, olharY: -0.4 });
      }
    }
    if (!(n === 'empate')) zapDentro.scale.setScalar(0.3);
  }
  const d2 = n => Math.max(0.6, fimDe(n) - M[n]);

  // ---------------------------------------------------------------- o controle da missão
  function quadroSala(n, t, u, p) {
    operadores.forEach((op, k) => {
      op.userData.cabeca.rotation.set(0.1 * Math.sin(t * 0.8 + k), 0.15 * Math.sin(t * 0.5 + k * 2), 0);
      op.userData.bracos.forEach((b, l) => b.rotation.set(-1.1 + 0.12 * Math.sin(t * 3 + k + l), 0, (l ? 1 : -1) * 0.2));
    });
    ledMic.visible = Math.sin(t * 6) > -0.3;
    olha(anda(V(1.3, 1.9, 4.3), V(0.2, 3.6, 8.5), vaiVem(p)), anda(V(0.4, 1.0, 2.2), V(0, 2.6, -6), vaiVem(p)), 52);
    const o = entre(u, 0.3, 0.7) * (1 - entre(p, 0.9, 1));
    hud.cartela('controle', 'CONTROLE DA MISSÃO<small>TERRA · 1970</small>', 'rotulo', o, { x: 70, y: 560, dy: (1 - saida(entre(u, 0.3, 0.7))) * 30 });
  }

  // ---------------------------------------------------------------- a trilha e os efeitos (videos/historia/som.py)
  function sons() {
    const e = [], f = (t, tipo, extra = {}) => e.push(Object.assign({ t, tipo }, extra));
    const dd = n => fimDe(n) - M[n];
    f(0, 'whoosh_grave', { vol: 0.9 }); f(M.abertura + 0.15, 'brilho', { vol: 0.5 });
    f(M.nave - 0.2, 'ronco', { d: 3.2, vol: 0.8 }); f(M.nave + 0.1, 'whoosh', { d: 1.6, vol: 0.6 }); f(M.nave + 0.9, 'blips', { vol: 0.4 });
    f(M.janela + 0.2, 'riser', { d: dd('janela') - 0.2, vol: 0.55 });
    f(M.tabuleiro, 'corte', { vol: 0.8 }); f(M.tabuleiro + 0.3, 'clunk', { vol: 0.7 });
    for (let k = 0; k < 16; k++) f(M.tabuleiro + 1.0 + k * 0.035, 'clac', { vol: 0.35 });
    f(M.noespaco + 0.35, 'pop', { vol: 0.5 }); f(M.noespaco + 0.65, 'brilho', { d: 1.0, vol: 0.35 });
    f(M.presas + 0.3, 'sino', { f: 1760, vol: 0.5 }); f(M.presas + 0.45, 'sino', { f: 2349, vol: 0.35 });
    for (let k = 0; k < 6; k++) f(M.presas + 0.7 + k * 0.45, 'clac', { vol: 0.25 });
    f(M.flutuando + 0.05, 'apito', { d: 1.8, vol: 0.45 });
    f(M.adversario + 0.2, 'whoosh', { d: 1.4, vol: 0.4 });
    f(M.terra, 'corte', { vol: 0.8 }); f(M.terra + 0.05, 'boom', { vol: 0.4 });
    f(M.radio, 'bipes', { d: dd('radio'), vol: 0.5 });
    f(M.controle, 'corte', { vol: 0.6 }); f(M.controle, 'telemetria', { d: dd('controle'), vol: 0.35 }); f(M.controle + 0.3, 'blips', { vol: 0.4 });
    f(M.lance, 'corte', { vol: 0.5 }); f(M.lance + 0.15, 'cometa', { d: 1.4, vol: 0.6 }); f(M.lance + 1.5, 'sino', { f: 1568, vol: 0.4 });
    f(M.resposta + 0.15, 'cometa', { d: 1.4, vol: 0.6 }); f(M.resposta + 1.5, 'sino', { f: 1175, vol: 0.4 });
    f(M.fim, 'corte', { vol: 0.6 }); f(M.fim + 0.2, 'coracao', { d: dd('fim') - 0.1, vol: 0.7 });
    f(M.empate + 0.22, 'impacto', { vol: 1.0 }); f(M.empate + 0.85, 'boing', { vol: 0.35 });
    f(M.primeira, 'corte', { vol: 0.6 }); f(M.primeira + 0.1, 'ronco', { d: 4, vol: 0.4 });
    f(M.provou, 'brilho', { vol: 0.35 });
    f(M.humano, 'whoosh', { d: 2.2, vol: 0.5 });
    f(M.junto + 0.95, 'sino', { f: 2093, vol: 0.4 });
    f(fimDaFala + 0.3, 'brilho', { d: 1.6, vol: 0.6 });
    const musica = [{ t: 0, parte: 'intro' }, { t: M.tabuleiro, parte: 'dentro' }, { t: M.terra, parte: 'pulso' },
      { t: M.fim, parte: 'tensao' }, { t: M.empate + 0.22, parte: 'silencio' }, { t: M.primeira, parte: 'final' }];
    return { musica, efeitos: e };
  }

  return { cenas: [fora, dentro, sala], quadro, sons };
}
