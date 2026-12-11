// Ajudantes para escrever as aulas do sistema (sistema/aulas/serie-N.js).
// Tudo o que dá para calcular sai das regras (js/xadrez.js): casas que a peça alcança, setas,
// peças atacadas, se é xeque, mate ou afogamento. Cada posição é conferida aqui mesmo:
// um rei de cada cor e o lado que não joga nunca fica em xeque.
'use strict';
const path = require('path');
const X = require(path.join(__dirname, '..', '..', 'js', 'xadrez.js'));

const COL = 'abcdefgh';
const VAZIO = '8/8/8/8/8/8/8/8 w - - 0 1';
const fenDe = f => (f === 'vazio' ? VAZIO : f === 'inicial' ? X.INICIO : f);
const oposto = c => (c === 'w' ? 'b' : 'w');

// Com COLETA=1 no ambiente, junta todos os problemas em vez de parar no primeiro (veja gera-aulas-1ano.js).
const PROBLEMAS = [];
function falha(msg) {
  if (process.env.COLETA) { const onde = (new Error().stack.split('\n').find(l => /aulas[\\/]\d?ano-/.test(l)) || '').replace(/.*[\\/]/, '').replace(/\)$/, ''); PROBLEMAS.push(onde + '  ' + msg); return; }
  throw new Error(msg);
}

// Posição a partir de uma lista de peças: F('Kh1 ka8 Rd4') — maiúscula branca, minúscula preta.
function F(spec, vez = 'w', roque = '-') {
  const casas = Array(64).fill('');
  spec.split(/\s+/).filter(Boolean).forEach(t => {
    const p = t[0], c = t.slice(1);
    if (!/^[KQRBNPkqrbnp]$/.test(p) || !/^[a-h][1-8]$/.test(c)) falha('peça inválida: ' + t);
    const i = X.casaParaIndice(c);
    if (casas[i]) falha('casa repetida: ' + t + ' em ' + spec);
    casas[i] = p;
  });
  const fen = X.paraFEN({ casas, vez, roque: roque === '-' ? '' : roque, ep: -1 });
  confere(fen, spec);
  return fen;
}
// Posição depois de uma sequência de lances a partir da inicial
function depoisDe(lances, inicio) {
  let pos = X.deFEN(fenDe(inicio || 'inicial'));
  for (const u of lances) {
    const l = X.deUCI(pos, u);
    if (!l) { falha('lance ilegal ' + u + ' em ' + lances.join(' ')); break; }
    pos = X.joga(pos, l);
  }
  return X.paraFEN(pos);
}
function confere(fen, onde) {
  const pos = X.deFEN(fenDe(fen));
  const K = pos.casas.filter(p => p === 'K').length, k = pos.casas.filter(p => p === 'k').length;
  if (pos.casas.some(Boolean) && (K !== 1 || k !== 1)) falha('posição sem um rei de cada cor: ' + (onde || fen));
  if (pos.casas.some(Boolean) && X.emXeque(pos, oposto(pos.vez))) falha('o lado que não joga está em xeque: ' + (onde || fen));
  return pos;
}

// casas para onde a peça da casa c pode ir (com a cor dela; a casa de um rei nunca conta)
function vai(fen, c) {
  const pos = X.deFEN(fenDe(fen)), i = X.casaParaIndice(c), p = pos.casas[i];
  if (!p) falha('sem peça em ' + c);
  pos.vez = X.corDa(p);
  return [...new Set(X.lances(pos).filter(l => l.de === i && !/k/i.test(l.captura || '')).map(l => X.indiceParaCasa(l.para)))];
}
// setas de movimento: uma por direção, até a última casa alcançada naquela direção
function raios(fen, c, cor, filtro) {
  const alvo = new Set(vai(fen, c)), x0 = COL.indexOf(c[0]), y0 = Number(c[1]), setas = [];
  for (const [dx, dy] of [[0, 1], [0, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    if (filtro === 'reto' && dx && dy) continue;
    if (filtro === 'diagonal' && !(dx && dy)) continue;
    let x = x0 + dx, y = y0 + dy, fim = null;
    while (x >= 0 && x < 8 && y >= 1 && y <= 8 && alvo.has(COL[x] + y)) { fim = COL[x] + y; x += dx; y += dy; }
    if (fim) setas.push({ de: c, para: fim, cor: cor || 'azul' });
  }
  return setas;
}
// setas de uma peça que não anda em linha (cavalo, rei, peão): uma para cada casa
const setasPara = (fen, c, cor) => vai(fen, c).map(p => ({ de: c, para: p, cor: cor || 'azul' }));

// peças da cor `cor` que o adversário pode capturar agora
function atacadas(fen, cor) {
  const pos = X.deFEN(fenDe(fen)); pos.vez = oposto(cor);
  return [...new Set(X.lances(pos).filter(l => l.captura && !/k/i.test(l.captura)).map(l => X.indiceParaCasa(l.para)))].sort();
}
// 'Xeque', 'Xeque-mate', 'Empate por afogamento' ou 'Nada'
function estado(fen) {
  const pos = X.deFEN(fenDe(fen)), sem = X.lances(pos).length === 0, xq = X.emXeque(pos);
  return xq && sem ? 'Xeque-mate' : xq ? 'Xeque' : sem ? 'Empate por afogamento' : 'Nada';
}
const legal = (fen, uci) => !!X.deUCI(X.deFEN(fenDe(fen)), uci);
function lancesQueDaoXeque(fen) {
  const pos = X.deFEN(fenDe(fen));
  return X.lances(pos).filter(l => X.emXeque(X.joga(pos, l))).map(X.uci);
}
function daMate(fen, linha) {
  let pos = X.deFEN(fenDe(fen));
  for (const u of linha) { const l = X.deUCI(pos, u); if (!l) return false; pos = X.joga(pos, l); }
  return X.ehMate(pos);
}

const LINHA = { claras: [], escuras: [] };
for (let x = 0; x < 8; x++) for (let y = 1; y <= 8; y++) LINHA[(x + y) % 2 === 0 ? 'claras' : 'escuras'].push(COL[x] + y);
const fileira = n => [...COL].map(c => c + n);
const coluna = c => [1, 2, 3, 4, 5, 6, 7, 8].map(n => c + n);

// ------------------------------------------------------------------ passos e exercícios
const passo = (fen, texto, extra) => Object.assign({ fen, texto }, extra || {});
const cor = (casas, c) => [{ casas, cor: c || 'verde' }];
const verde = casas => cor(casas, 'verde');
function mc(pergunta, opcoes, correta, explicacao, extra) {
  if (!(correta >= 0 && correta < opcoes.length)) falha('correta fora das opções: ' + pergunta);
  return Object.assign({ tipo: 'multipla', pergunta, opcoes, correta }, explicacao ? { explicacao } : {}, extra || {});
}
// múltipla escolha sobre o estado da posição: a resposta certa sai das regras
function mcEstado(fen, pergunta, opcoes, explicacao) {
  const e = estado(fen), k = opcoes.indexOf(e);
  if (k < 0) falha('"' + pergunta + '": pelas regras é ' + e + ', e não está nas opções (' + fen + ')');
  return mc(pergunta, opcoes, k, explicacao, { fen });
}
const casa = (fen, pergunta, resposta, dica, explicacao) => {
  if (fen !== 'vazio' && fen !== 'inicial') confere(fen, pergunta);
  return Object.assign({ tipo: 'casa', fen, pergunta, resposta: [].concat(resposta) }, dica ? { dica } : {}, explicacao ? { explicacao } : {});
};
const GENERO = { rei: 'o', bispo: 'o', cavalo: 'o', 'peão': 'o', dama: 'a', torre: 'a' };
function comCor(texto, fen, origem) {
  const p = X.deFEN(fenDe(fen)).casas[X.casaParaIndice(origem)], branca = p === p.toUpperCase();
  return texto.replace(/(rei|bispo|cavalo|peão|dama|torre)(?! (branc|pret))/, (m, nome) => nome + ' ' + (GENERO[nome] === 'o' ? (branca ? 'branco' : 'preto') : (branca ? 'branca' : 'preta')));
}
// "toque numa casa onde a peça pode ir": a resposta são todas as casas que ela alcança
const casaPeca = (fen, pergunta, origem, dica, explicacao) => Object.assign(casa(fen, comCor(pergunta, fen, origem), vai(fen, origem), dica, explicacao), { origem });
// "toque na peça branca que está atacada": a resposta sai das regras
function casaAtacada(fen, pergunta, dica) {
  const r = atacadas(fen, 'w');
  if (!r.length) falha('nenhuma peça branca atacada: ' + fen);
  return casa(fen, pergunta, r, dica);
}
function lance(fen, pergunta, solucao, dica, explicacao) {
  confere(fen, pergunta);
  let pos = X.deFEN(fenDe(fen));
  for (const u of solucao) { const l = X.deUCI(pos, u); if (!l) { falha('"' + pergunta + '": lance ilegal ' + u); return { tipo: 'autoral', fen, pergunta, solucao }; } pos = X.joga(pos, l); }
  if (/mate/i.test(pergunta) && !X.ehMate(pos)) falha('"' + pergunta + '": não termina em mate');
  if (/^Dê xeque/i.test(pergunta) && !/mate/i.test(pergunta)) {
    const xs = lancesQueDaoXeque(fen);
    if (xs.length !== 1 || xs[0] !== solucao[0]) falha('"' + pergunta + '": os lances que dão xeque são ' + xs.join(' '));
  }
  if (/^Fuja do xeque/i.test(pergunta)) {
    const todos = X.lances(X.deFEN(fenDe(fen))).map(X.uci);
    if (todos.length !== 1) falha('"' + pergunta + '": há ' + todos.length + ' lances legais');
  }
  return Object.assign({ tipo: 'autoral', fen, pergunta, solucao }, dica ? { dica } : {}, explicacao ? { explicacao } : {});
}

// Exercício e desafio precisam ser posições NOVAS: não podem repetir uma posição que a explicação
// já mostrou com setas, destaques, lance ou pergunta, nem repetir outro exercício da mesma aula.
// (Tabuleiro vazio e posição inicial valem só se a pergunta e a resposta forem diferentes.)
function repeticoes(a, nome) {
  const out = [], pos = f => String(f || '').split(' ')[0];
  const generico = f => !f || f === 'vazio' || f === 'inicial' || pos(f) === pos(X.INICIO) || pos(f) === '8/8/8/8/8/8/8/8';
  const resp = it => JSON.stringify([it.pergunta, [].concat(it.resposta || it.solucao || []).slice().sort(), it.correta, it.setas, it.destaques]);
  const mostrados = (a.teoria || []).map((p, i) => ({ k: pos(p.fen), i: i + 1, mostrou: !!(p.setas || p.destaques || p.animacao || p.interativo || p.rotulos), r: p.interativo ? JSON.stringify([].concat(p.interativo.lance || p.interativo.casa || [])) : '' }));
  const ex = (a.exercicios && a.exercicios.itens) || [], des = a.avaliacao || [];
  const todos = ex.map((x, i) => ['exercício ' + (i + 1), x]).concat(des.map((x, i) => ['desafio ' + (i + 1), x]));
  const vistos = new Map();
  for (const [lab, it] of todos) {
    if (!it.fen) continue;
    const k = pos(it.fen);
    if (!generico(it.fen)) {
      const t = mostrados.find(m => m.k === k && m.mostrou);
      if (t) out.push(`${nome}: ${lab} repete a posição do passo ${t.i} da explicação`);
    } else {
      const t = mostrados.find(m => m.k === k && m.r && m.r === JSON.stringify([].concat(it.resposta || it.solucao || [])));
      if (t) out.push(`${nome}: ${lab} repete a pergunta do passo ${t.i} da explicação`);
    }
    const kk = generico(it.fen) ? k + resp(it) : k;
    if (vistos.has(kk)) out.push(`${nome}: ${lab} repete a posição do ${vistos.get(kk)}`);
    else vistos.set(kk, lab);
  }
  return out;
}

// Cabe nos 20 a 25 minutos de teoria (a outra metade da aula de 50 minutos é partida)
// A aula 1 (revisão geral do básico) mostra cada peça e cada regra num passo próprio: pode ter mais passos.
const LIMITE = { teoria: 12, revisaoGeral: 27, exercicios: 6, desafios: 4 };
function tamanho(a, nome) {
  const out = [], t = (a.teoria || []).length, e = ((a.exercicios || {}).itens || []).length, d = (a.avaliacao || []).length;
  const lt = a.revisaoGeral ? LIMITE.revisaoGeral : LIMITE.teoria;
  if (t > lt) out.push(`${nome}: ${t} passos de explicação (máximo ${lt})`);
  if (e > LIMITE.exercicios) out.push(`${nome}: ${e} exercícios (máximo ${LIMITE.exercicios})`);
  if (d > LIMITE.desafios) out.push(`${nome}: ${d} desafios (máximo ${LIMITE.desafios})`);
  if (!a.atividade) out.push(`${nome}: falta a atividade da parte prática`);
  return out;
}

module.exports = { tamanho, LIMITE, repeticoes, X, F, depoisDe, confere, vai, raios, setasPara, atacadas, estado, legal, lancesQueDaoXeque, daMate,
  PROBLEMAS, claras: LINHA.claras, escuras: LINHA.escuras, fileira, coluna, passo, cor, verde, mc, mcEstado, casa, casaPeca, casaAtacada, lance, falha };
