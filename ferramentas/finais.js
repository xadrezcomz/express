// Tabela exata do final rei e peão contra rei (KPK), calculada de trás para frente.
// Diz, para qualquer posição com um rei de cada cor e um único peão, se o lado do peão vence
// (promove sem perder o peão, ou dá mate) ou se é empate. Serve para conferir as lições de finais:
// o lance pedido precisa ser o único que mantém o melhor resultado.
// Uso: const { kpk } = require('./finais'); kpk(fen) → 'vence' | 'empate' (para o lado do peão)
'use strict';
const sq = (f, r) => f + 8 * r, F = s => s & 7, R = s => s >> 3;
const adj = (a, b) => a !== b && Math.abs(F(a) - F(b)) <= 1 && Math.abs(R(a) - R(b)) <= 1;
const VIZ = [];
for (let s = 0; s < 64; s++) { VIZ[s] = []; for (let t = 0; t < 64; t++) if (adj(s, t)) VIZ[s].push(t); }
const ataquePeao = (p, s) => R(s) === R(p) + 1 && Math.abs(F(s) - F(p)) === 1;   // peão branco sobe
// índice: rei branco, rei preto, peão (casas 8..55), vez (0 brancas, 1 pretas)
const idx = (wk, bk, p, v) => ((wk * 64 + bk) * 48 + (p - 8)) * 2 + v;
const N = 64 * 64 * 48 * 2;
const VENCE = 1, NADA = 0, ILEGAL = 2;
let T = null;

// depois da promoção (pretas jogam): a nova peça está segura e as pretas não ficam afogadas?
function promoBoa(wk, bk, q, dama) {
  if (adj(bk, q) && !adj(wk, q)) return false;               // o rei preto captura a peça nova
  const ataca = (s) => {                                       // a peça nova (ou o rei branco) ataca s?
    if (adj(wk, s)) return true;
    const df = Math.sign(F(s) - F(q)), dr = Math.sign(R(s) - R(q));
    const reta = F(s) === F(q) || R(s) === R(q), diag = Math.abs(F(s) - F(q)) === Math.abs(R(s) - R(q));
    if (s === q || !(reta || (dama && diag))) return false;
    for (let c = q + df + 8 * dr; c !== s; c += df + 8 * dr) if (c === wk) return false;
    return true;
  };
  const xeque = ataca(bk);
  const fugas = VIZ[bk].filter(s => s !== wk && (!ataca(s) || (s === q && !adj(wk, q))));
  return fugas.length > 0 || xeque;                           // sem fuga e sem xeque é afogamento
}
function lancesBrancas(wk, bk, p) {                            // → lista de [wk, p] (p = -1: promoveu bem)
  const out = [];
  for (const t of VIZ[wk]) if (t !== p && !adj(t, bk)) out.push([t, p]);
  const f = p + 8;
  if (f !== wk && f !== bk) {
    if (R(f) === 7) { if (promoBoa(wk, bk, f, true) || promoBoa(wk, bk, f, false)) out.push([wk, -1]); else out.push([wk, -2]); }
    else {
      out.push([wk, f]);
      const g = p + 16;
      if (R(p) === 1 && g !== wk && g !== bk) out.push([wk, g]);
    }
  }
  return out;
}
function lancesPretas(wk, bk, p) {                             // → lista de casas do rei preto (-1: captura o peão)
  const out = [];
  for (const t of VIZ[bk]) {
    if (adj(t, wk) || ataquePeao(p, t)) continue;
    if (t === p) { if (!adj(wk, p)) out.push(-1); continue; }
    out.push(t);
  }
  return out;
}
function monta() {
  T = new Uint8Array(N);
  for (let wk = 0; wk < 64; wk++) for (let bk = 0; bk < 64; bk++) for (let p = 8; p < 56; p++) {
    const ruim = wk === bk || wk === p || bk === p || adj(wk, bk);
    T[idx(wk, bk, p, 0)] = ruim || ataquePeao(p, bk) ? ILEGAL : NADA;     // brancas jogam com o rei preto em xeque
    T[idx(wk, bk, p, 1)] = ruim ? ILEGAL : NADA;
  }
  for (let mudou = true; mudou;) {
    mudou = false;
    for (let wk = 0; wk < 64; wk++) for (let bk = 0; bk < 64; bk++) for (let p = 8; p < 56; p++) {
      const iw = idx(wk, bk, p, 0);
      if (T[iw] === NADA && lancesBrancas(wk, bk, p).some(([w, q]) => q === -1 || (q >= 0 && T[idx(w, bk, q, 1)] === VENCE))) { T[iw] = VENCE; mudou = true; }
      const ib = idx(wk, bk, p, 1);
      if (T[ib] === NADA) {
        const ls = lancesPretas(wk, bk, p);
        const vence = ls.length ? ls.every(b => b >= 0 && T[idx(wk, b, p, 0)] === VENCE) : ataquePeao(p, bk);   // sem lances: mate (xeque) ou afogamento
        if (vence) { T[ib] = VENCE; mudou = true; }
      }
    }
  }
}
// Lê o FEN só com dois reis e um peão; devolve null se não for KPK.
function le(fen) {
  const [tab, vez] = fen.split(' '); const pc = {};
  let r = 7, f = 0, n = 0;
  for (const ch of tab) {
    if (ch === '/') { r--; f = 0; continue; }
    if (/\d/.test(ch)) { f += +ch; continue; }
    if (!/[KkPp]/.test(ch)) return null;
    if (pc[ch] !== undefined) return null;
    pc[ch] = sq(f, r); f++; n++;
  }
  if (n !== 3 || pc.K === undefined || pc.k === undefined || (pc.P === undefined) === (pc.p === undefined)) return null;
  if (pc.P !== undefined) return { wk: pc.K, bk: pc.k, p: pc.P, v: vez === 'w' ? 0 : 1, peao: 'w' };
  const m = s => sq(F(s), 7 - R(s));                           // espelha: o lado do peão vira as brancas
  return { wk: m(pc.k), bk: m(pc.K), p: m(pc.p), v: vez === 'b' ? 0 : 1, peao: 'b' };
}
function kpk(fen) {
  const e = le(fen); if (!e) return null;
  if (!T) monta();
  const v = T[idx(e.wk, e.bk, e.p, e.v)];
  return v === ILEGAL ? 'ilegal' : v === VENCE ? 'vence' : 'empate';
}
module.exports = { kpk, ehKPK: fen => !!le(fen) };

// ---------------------------------------------------------------- finais só de reis e peões (vários peões)
// Busca exata com tabela de transposição: 1 = quem joga vence, 0 = empate (ou não provado), -1 = perde.
// Promoção: a dama nova vence se o rei adversário não puder capturá-la e o adversário não estiver
// prestes a promover também (aí o resultado fica 'incerto' e o exercício não deve usar a posição).
const KPK = module.exports.kpk;
function peoesLe(fen) {
  const [tab, vez] = fen.split(' '); const b = Array(64).fill('');
  let r = 7, f = 0;
  for (const ch of tab) {
    if (ch === '/') { r--; f = 0; continue; }
    if (/\d/.test(ch)) { f += +ch; continue; }
    if (!/[KkPp]/.test(ch)) return null;
    b[sq(f, r)] = ch; f++;
  }
  return { b, v: vez };
}
const doLado = (c, v) => c && (v === 'w' ? c === c.toUpperCase() : c === c.toLowerCase());
function atacada(b, s, por) {                      // a casa s é atacada pelo lado 'por'?
  const K = por === 'w' ? 'K' : 'k', P = por === 'w' ? 'P' : 'p', dr = por === 'w' ? -1 : 1;
  for (const t of VIZ[s]) if (b[t] === K) return true;
  const r = R(s) + dr;
  if (r >= 0 && r < 8) for (const df of [-1, 1]) { const f = F(s) + df; if (f >= 0 && f < 8 && b[sq(f, r)] === P) return true; }
  return false;
}
function gera(b, v) {                               // lances legais: [de, para]
  const out = [], o = v === 'w' ? 'b' : 'w', K = v === 'w' ? 'K' : 'k', P = v === 'w' ? 'P' : 'p', dr = v === 'w' ? 1 : -1;
  for (let s = 0; s < 64; s++) {
    if (b[s] === K) for (const t of VIZ[s]) { if (!doLado(b[t], v)) out.push([s, t]); }
    else if (b[s] === P) {
      const f1 = s + 8 * dr;
      if (!b[f1]) { out.push([s, f1]); const ini = v === 'w' ? 1 : 6, f2 = s + 16 * dr; if (R(s) === ini && !b[f2]) out.push([s, f2]); }
      for (const df of [-1, 1]) { const f = F(s) + df; if (f < 0 || f > 7) continue; const t = sq(f, R(s) + dr); if (doLado(b[t], o) && b[t].toLowerCase() === 'p') out.push([s, t]); }
    }
  }
  return out.filter(([s, t]) => { const c = b.slice(); c[t] = c[s]; c[s] = ''; return !atacada(c, c.indexOf(K), o); });
}
const INCERTO = 9;
function aposPromo(b, v, q) {                       // v acabou de promover em q; valor para v
  const o = v === 'w' ? 'b' : 'w', ko = b.indexOf(o === 'w' ? 'K' : 'k'), kv = b.indexOf(v === 'w' ? 'K' : 'k');
  if (adj(ko, q) && !adj(kv, q)) return 'captura';
  const Po = o === 'w' ? 'P' : 'p', ult = o === 'w' ? 6 : 1;
  if (b.some((c, s) => c === Po && R(s) === ult)) return INCERTO;
  // o adversário tem lance? (dama em q ataca em linha, bloqueada pelas peças)
  const ataqueQ = s => { if (s === q) return false; const df = Math.sign(F(s) - F(q)), dr = Math.sign(R(s) - R(q));
    if (!(F(s) === F(q) || R(s) === R(q) || Math.abs(F(s) - F(q)) === Math.abs(R(s) - R(q)))) return false;
    for (let c = q + df + 8 * dr; c !== s; c += df + 8 * dr) if (b[c]) return false; return true; };
  const c = b.slice(); c[q] = '';
  const temLance = gera(c, o).some(([s, t]) => { const d = c.slice(); d[t] = d[s]; d[s] = ''; const k = d.indexOf(o === 'w' ? 'K' : 'k'); return t !== q && !ataqueQ(k === s ? t : k) || (t === q && !adj(kv, q)); });
  return temLance || ataqueQ(ko) ? 1 : 0;
}
let TT = new Map();
function chave(b, v) { return b.map(c => c || '.').join('') + v; }
function contaPeoes(b) { return b.filter(c => c === 'P' || c === 'p').length; }
function resolve(b, v, prof) {
  if (!contaPeoes(b)) return 0;
  if (contaPeoes(b) === 1 && !b.some(c => c && !/[KkPp]/.test(c))) {
    const fen = paraFENsimples(b, v), r = KPK(fen); const temP = b.includes(v === 'w' ? 'P' : 'p');
    return r === 'empate' ? 0 : temP ? 1 : -1;
  }
  const k = chave(b, v), e = TT.get(k);
  if (e && (e.v !== 0 || e.p >= prof)) return e.v;
  const ls = gera(b, v); let melhor = -1, incerto = false;
  if (!ls.length) { const kk = b.indexOf(v === 'w' ? 'K' : 'k'); return atacada(b, kk, v === 'w' ? 'b' : 'w') ? -1 : 0; }
  if (prof <= 0) { TT.set(k, { v: 0, p: prof }); return 0; }
  for (const [s, t] of ls) {
    const c = b.slice(); c[t] = c[s]; c[s] = ''; let val;
    if ((c[t] === 'P' && R(t) === 7) || (c[t] === 'p' && R(t) === 0)) {
      const a = aposPromo(c, v, t);
      if (a === 'captura') { c[t] = ''; const ko = c.indexOf(v === 'w' ? 'k' : 'K'); c[ko] = ''; c[t] = v === 'w' ? 'k' : 'K'; val = resolve(c, v, prof - 2); }
      else if (a === INCERTO) { incerto = true; val = 0; }
      else val = a;
    } else val = -resolve(c, v === 'w' ? 'b' : 'w', prof - 1);
    if (val > melhor) melhor = val;
    if (melhor === 1) break;
  }
  TT.set(k, { v: melhor, p: prof });
  return melhor;
}
function paraFENsimples(b, v) {
  let fen = ''; for (let r = 7; r >= 0; r--) { let e = 0; for (let f = 0; f < 8; f++) { const c = b[sq(f, r)]; if (!c) e++; else { if (e) fen += e; e = 0; fen += c; } } if (e) fen += e; if (r) fen += '/'; }
  return fen + ' ' + v + ' - - 0 1';
}
// valor de cada lance (para quem joga): { uci: 1 | 0 | -1 }
function notasPeoes(fen, prof = 40) {
  const e = peoesLe(fen); if (!e) return null;
  const out = {};
  for (const [s, t] of gera(e.b, e.v)) {
    const c = e.b.slice(); c[t] = c[s]; c[s] = ''; let val;
    const u = 'abcdefgh'[F(s)] + (R(s) + 1) + 'abcdefgh'[F(t)] + (R(t) + 1);
    if ((c[t] === 'P' && R(t) === 7) || (c[t] === 'p' && R(t) === 0)) { const a = aposPromo(c, e.v, t); val = a === 'captura' ? null : a === INCERTO ? null : a; out[u + 'q'] = val; continue; }
    let v2 = 0; for (let d = 2; d <= prof; d += 2) { v2 = -resolve(c, e.v === 'w' ? 'b' : 'w', d); if (v2 !== 0) break; }
    out[u] = v2;
  }
  return out;
}
const soPeoes = fen => { const e = peoesLe(fen); return !!e && e.b.filter(Boolean).length > 2 && contaPeoes(e.b) > 0; };
module.exports.notasPeoes = notasPeoes;
module.exports.soPeoes = soPeoes;
module.exports.limpa = () => { TT = new Map(); };
