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
