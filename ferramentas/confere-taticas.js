// Confere se cada lance pedido nas aulas é o ÚNICO bom lance da posição (nenhuma pergunta ambígua).
// Uso: node ferramentas/confere-taticas.js 3     (confere sistema/aulas/serie-3.js)
// Para cada exercício de lance (que não seja de mate), uma busca curta por material diz quanto cada
// lance ganha. O lance da solução precisa ser o melhor, e nenhum outro lance pode ganhar o mesmo.
// Para "mate em 2", o primeiro lance precisa forçar o mate contra qualquer defesa, e ser o único.
'use strict';
const path = require('path'), fs = require('fs');
const X = require(path.join(__dirname, '..', 'js', 'xadrez.js'));
const F = require('./finais');
const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const mat = pos => pos.casas.reduce((s, p) => s + (p ? (p === p.toUpperCase() ? 1 : -1) * V[p.toLowerCase()] : 0), 0);
const MATE = 1000;
function busca(pos, prof, a, b) {               // negamax: valor para o lado que joga
  if (prof < -4) return (pos.vez === 'w' ? 1 : -1) * mat(pos);
  const ls = X.lances(pos);
  if (!ls.length) return X.emXeque(pos, pos.vez) ? -MATE - prof : 0;
  const parado = (pos.vez === 'w' ? 1 : -1) * mat(pos);
  let melhor = -Infinity, lista = ls;
  if (prof <= 0) { melhor = parado; if (melhor >= b) return melhor; a = Math.max(a, melhor); lista = ls.filter(l => l.captura || l.promo); }
  for (const l of lista) {
    const v = -busca(X.joga(pos, l), prof - 1, -b, -a);
    if (v > melhor) melhor = v; if (v > a) a = v; if (a >= b) break;
  }
  return melhor;
}
function mateEm(pos, n) {                       // o lado que joga dá mate em até n lances?
  for (const l of X.lances(pos)) { const d = X.joga(pos, l); if (X.ehMate(d)) return true; }
  if (n <= 1) return false;
  return X.lances(pos).some(l => forca(X.joga(pos, l), n - 1));
}
function forca(dep, n) {                         // depois do lance, toda defesa leva ao mate em n
  const rs = X.lances(dep); if (!rs.length) return X.ehMate(dep);
  return rs.every(r => mateEm(X.joga(dep, r), n));
}
const PROF = +process.env.PROF || 3;
// Pergunta que já diz o lance ("leve a dama para d2", "Promova", "Jogue Cf3") ou que pede uma defesa.
const EXPLICITA = /==[a-h][1-8]==|\b(para|até|em) (a casa )?[a-h][1-8]\b|comece|crave|roque|^(Sua vez: )?(promova|avance|jogue|no final|corra|capture en passant|leve)|fuja|salve|defenda|proteja|evite|tire|tape/i;
const MAXPECAS = 12;   // posições de abertura (tabuleiro cheio) não são táticas de material
function confere(it, onde) {
  if (!/\//.test(it.fen || '')) return [];                 // 'inicial' e 'vazio' não são táticas
  const pos = X.deFEN(it.fen), sol = it.solucao, out = [];
  if (pos.casas.filter(Boolean).length > MAXPECAS) return out;
  const primeiro = X.deUCI(pos, sol[0]);
  const final = !/==[a-h][1-8]==/.test(it.pergunta) && it.fen.split(' ')[3] === '-';   // exercício de movimento ou en passant: só material
  if (final && F.ehKPK(it.fen)) return confereKPK(it, onde, pos);
  if (final && F.soPeoes(it.fen)) return conferePeoes(it, onde);
  if (/mate/i.test(it.pergunta)) {
    const n = Math.ceil(sol.length / 2);
    if (n < 2) return out;
    const dep = X.joga(pos, primeiro);
    if (!forca(dep, n - 1)) out.push(`${onde}: "${it.pergunta}" — ${sol[0]} não força o mate contra todas as defesas`);
    const outros = X.lances(pos).filter(l => X.uci(l) !== sol[0] && (X.ehMate(X.joga(pos, l)) || forca(X.joga(pos, l), n - 1))).map(X.uci);
    if (outros.length) out.push(`${onde}: "${it.pergunta}" — outros lances também dão mate: ${outros.join(' ')}`);
    return out;
  }
  const notas = X.lances(pos).map(l => ({ u: X.uci(l), v: -busca(X.joga(pos, l), PROF - 1, -Infinity, Infinity) })).sort((x, y) => y.v - x.v);
  const s = notas.find(x => x.u === sol[0]), base = (pos.vez === 'w' ? 1 : -1) * mat(pos);
  // Pergunta que já diz o lance ("leve a dama para d2", "Promova", "Jogue Cf3") ou que pede uma defesa:
  // basta não existir lance claramente melhor.
  // "Dê xeque" e "Capture o/a ..." já são conferidos em base.js e valida-aprender.js (alvo único).
  if (/^(Sua vez: )?(dê xeque|capture (?!en passant))/i.test(it.pergunta)) return out;
  if (EXPLICITA.test(it.pergunta)) {
    if (s.v < notas[0].v - 0.5) out.push(`${onde}: "${it.pergunta}" — ${sol[0]} vale ${s.v - base}, mas ${notas[0].u} vale ${notas[0].v - base}`);
    return out;
  }
  if (s.v - base < 1) out.push(`${onde}: "${it.pergunta}" — ${sol[0]} não ganha material (${s.v - base})`);
  const rivais = notas.filter(x => x.u !== sol[0] && x.v >= s.v - 0.5 && x.v - base >= 1).map(x => x.u + '(' + (x.v - base) + ')');
  if (rivais.length) out.push(`${onde}: "${it.pergunta}" — ${sol[0]} ganha ${s.v - base}, mas também ganham: ${rivais.join(' ')}`);
  return out;
}
// Final de rei e peão contra rei: resultado exato pela tabela (finais.js). O lance pedido precisa
// manter o melhor resultado (vitória para o lado do peão, empate para o outro) e, se a pergunta não
// disser o lance, ser o único que mantém.

function confereKPK(it, onde, pos) {
  const peao = pos.casas.some(p => p === 'P') ? 'w' : 'b', meu = pos.vez === peao, out = [];
  const nota = l => {                                       // 1 = bom para quem joga
    const d = X.joga(pos, l), fen = X.paraFEN(d);
    if (F.ehKPK(fen)) { const r = F.kpk(fen); return meu ? +(r === 'vence') : +(r === 'empate'); }
    if (!meu) return 1;                                     // capturou o peão: empate garantido
    if (!X.lances(d).length) return +X.ehMate(d);          // promoveu: mate é vitória, afogamento não
    return +(-busca(d, 1, -Infinity, Infinity) >= 4);       // a peça nova sobrevive?
  };
  const notas = X.lances(pos).map(l => ({ u: X.uci(l), v: nota(l) }));
  const s = notas.find(x => x.u === it.solucao[0]), melhor = Math.max(...notas.map(x => x.v));
  const alvo = meu ? 'vence' : 'empata';
  if (!s) return [`${onde}: lance ${it.solucao[0]} ilegal`];
  if (!melhor) out.push(`${onde}: "${it.pergunta}" — nenhum lance ${alvo} nesta posição`);
  else if (s.v < melhor) out.push(`${onde}: "${it.pergunta}" — ${s.u} não ${alvo}, mas ${notas.filter(x => x.v === melhor).map(x => x.u).join(' ')} ${alvo}`);
  else if (!EXPLICITA.test(it.pergunta)) {
    const rivais = notas.filter(x => x.v === melhor && x.u !== s.u).map(x => x.u);
    if (rivais.length) out.push(`${onde}: "${it.pergunta}" — ${s.u} ${alvo}, mas também ${alvo}: ${rivais.join(' ')}`);
  }
  return out;
}
// Finais só de reis e peões (mais de um peão): busca exata limitada (finais.js), guardada em
// ferramentas/finais-cache.json porque é lenta. O lance pedido precisa ter o melhor resultado
// e, se a pergunta não disser o lance, ser o único com esse resultado (dentro do horizonte da busca).
const CACHE = path.join(__dirname, 'finais-cache.json');
let cache = null;
function notasCache(fen) {
  if (!cache) cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
  if (!cache[fen]) { F.limpa(); cache[fen] = F.notasPeoes(fen, 12); fs.writeFileSync(CACHE, JSON.stringify(cache, null, 0).replace(/},"/g, '},\n"')); }
  return cache[fen];
}
function conferePeoes(it, onde) {
  const notas = notasCache(it.fen), u = it.solucao[0], out = [];
  if (!(u in notas)) return [`${onde}: lance ${u} não conferido`];
  const vals = Object.values(notas).filter(v => v !== null), melhor = Math.max(...vals), nome = { 1: 'vence', 0: 'empata', '-1': 'perde' };
  if (notas[u] !== melhor) out.push(`${onde}: "${it.pergunta}" — ${u} ${nome[notas[u]]}, mas ${Object.keys(notas).filter(k => notas[k] === melhor).join(' ')} ${nome[melhor]}`);
  else if (!EXPLICITA.test(it.pergunta) && !/^(Sua vez: )?capture/i.test(it.pergunta)) {
    const rivais = Object.keys(notas).filter(k => k !== u && notas[k] === melhor);
    if (melhor < 1) out.push(`${onde}: "${it.pergunta}" — nenhum lance vence (na busca)`);
    else if (rivais.length) out.push(`${onde}: "${it.pergunta}" — ${u} vence, mas também vencem: ${rivais.join(' ')}`);
  }
  return out;
}
function confereSerie(S) {
  let prob = [];
  S.aulas.forEach(a => {
    const itens = [...((a.exercicios || {}).itens || []).map((x, i) => ['ex' + (i + 1), x]), ...(a.avaliacao || []).map((x, i) => ['des' + (i + 1), x])];
    (a.teoria || []).forEach((t, i) => { if (t.interativo && t.interativo.lance && t.fen !== 'inicial') itens.push(['passo' + (i + 1), { tipo: 'autoral', fen: t.fen, pergunta: t.texto, solucao: [].concat(t.interativo.lance) }]); });
    itens.filter(([, x]) => x.tipo === 'autoral' && !x.livre).forEach(([k, x]) => { prob = prob.concat(confere(x, `${a.id} ${k}`)); });
  });
  return prob;
}
if (require.main !== module) { module.exports = { busca, mat, forca, mateEm, confere, confereSerie }; return; }
const serie = process.argv[2] || '3';
global.window = {}; eval(fs.readFileSync(path.join(__dirname, '..', 'sistema', 'aulas', `serie-${serie}.js`), 'utf8'));
const S0 = global.window.AULAS[serie], prob = confereSerie({ aulas: S0.aulas.concat(S0.extras || []) });
prob.forEach(p => console.log(p));
console.log(prob.length ? `${prob.length} itens para revisar` : `ok: série ${serie} sem lance ambíguo`);
process.exitCode = prob.length ? 1 : 0;
