// Confere os exercícios de lance com o Stockfish (opcional: precisa do programa instalado).
// Uso: STOCKFISH=/caminho/do/stockfish node ferramentas/confere-stockfish.js 6   (confere sistema/aulas/serie-6.js)
// Para cada exercício de lance (e cada passo interativo), o Stockfish compara a solução com o melhor lance:
// - a solução não pode mudar o resultado (de ganho para empate, de empate para perda);
// - não pode existir um mate curto (em até 3) que a solução deixa passar;
// - se a pergunta não diz o lance e a solução não ganha, ela não pode ficar muito atrás do melhor.
// (Uma tática que ganha a dama vale, mesmo que o motor ache um mate em 12: para o aluno, ela é a lição.)
// A ambiguidade entre lances parecidos fica com o conferidor de táticas (confere-taticas.js), que conta material:
// em posições de ensino enxutas (só o cavalo contra a torre) o motor vê tudo como empate.
'use strict';
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const X = require(path.join(__dirname, '..', 'js', 'xadrez.js'));
const EXPLICITA = /==[a-h][1-8]==|\b(para|até|em) (a casa )?[a-h][1-8]\b|comece|crave|roque|^(Sua vez: )?(promova|avance|jogue|no final|corra|capture en passant|leve)|fuja|salve|defenda|proteja|evite|tire|tape|^(Sua vez: )?capture/i;
const PROF = +process.env.PROF || 16, GAP = +process.env.GAP || 150;

function motor(bin) {
  const p = spawn(bin, [], { stdio: ['pipe', 'pipe', 'ignore'] });
  let buf = '', espera = null;
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); espera && espera(l); } });
  const manda = c => p.stdin.write(c + '\n');
  manda('uci'); manda('setoption name Threads value 2');
  return {
    analisa(fen, so, multi) {
      return new Promise(ok => {
        const linhas = {};
        espera = l => {
          const m = /score (cp|mate) (-?\d+).* pv (\S+)/.exec(l), k = (/ multipv (\d+)/.exec(l) || [0, 1])[1];
          if (m && !/ (lower|upper)bound/.test(l)) linhas[k] = { tipo: m[1], v: +m[2], lance: m[3] };
          if (l.startsWith('bestmove')) { espera = null; ok([linhas[1], linhas[2]].filter(Boolean)); }
        };
        manda('ucinewgame'); manda('setoption name MultiPV value ' + (multi || 1)); manda('position fen ' + fen); manda('go depth ' + PROF + (so ? ' searchmoves ' + so : ''));
      });
    },
    fim() { manda('quit'); }
  };
}
// valor em centipeões (mate vira um número grande)
const cp = l => !l ? -99999 : l.tipo === 'mate' ? (l.v > 0 ? 100000 - l.v : -100000 - l.v) : l.v;
// resultado: 1 ganho, 0 equilibrado, -1 perdido
const res = v => v > 300 ? 1 : v < -300 ? -1 : 0;

// mate em 2 ou 3: em cada vez das brancas, o lance da solução é o único que mantém o mate no prazo
// (no último lance o player aceita qualquer mate); as respostas pretas precisam ser defesas legais
async function confereMate(m, it, onde) {
  const out = [], sol = it.solucao;
  let pos = X.deFEN(it.fen);
  for (let i = 0; i < sol.length; i++) {
    const resta = Math.ceil((sol.length - i) / 2), l = X.deUCI(pos, sol[i]);
    if (!l) { out.push(`${onde}: lance ilegal ${sol[i]}`); break; }
    if (i % 2 === 0 && resta > 1) {
      const [l1, l2] = await m.analisa(X.paraFEN(pos), null, 2);
      const mate = x => x && x.tipo === 'mate' && x.v > 0 && x.v <= resta;
      if (!l1 || l1.lance !== sol[i] || !mate(l1)) out.push(`${onde}: "${it.pergunta}" — no lance ${i / 2 + 1}, o Stockfish joga ${l1 && l1.lance} (${l1 && l1.tipo} ${l1 && l1.v}), não ${sol[i]}`);
      else if (mate(l2)) out.push(`${onde}: "${it.pergunta}" — no lance ${i / 2 + 1}, ${l2.lance} também dá mate em ${l2.v}`);
    }
    pos = X.joga(pos, l);
  }
  if (!X.ehMate(pos)) out.push(`${onde}: "${it.pergunta}" — a linha não termina em mate`);
  return out;
}

async function confereSerie(S, bin) {
  const m = motor(bin), out = [];
  for (const a of S.aulas.concat(S.extras || [])) {
    const itens = [...((a.exercicios || {}).itens || []).map((x, i) => ['ex' + (i + 1), x]), ...(a.avaliacao || []).map((x, i) => ['des' + (i + 1), x])];
    (a.teoria || []).forEach((t, i) => { if (t.interativo && t.interativo.lance && t.fen !== 'inicial') itens.push(['passo' + (i + 1), { tipo: 'autoral', fen: t.fen, pergunta: t.texto, solucao: [].concat(t.interativo.lance) }]); });
    for (const [k, it] of itens) {
      if (it.tipo !== 'autoral' || !/\//.test(it.fen || '')) continue;
      const pos = X.deFEN(it.fen), sol = it.solucao[0];
      if (/mate/i.test(it.pergunta) && it.solucao.length === 1) continue;     // mate em 1: o player aceita qualquer mate
      if (/mate/i.test(it.pergunta)) { out.push(...await confereMate(m, it, `${a.id} ${k}`)); continue; }
      const [l1] = await m.analisa(it.fen);
      if (!l1 || l1.lance === sol) continue;
      const [ls] = await m.analisa(it.fen, sol);
      const vb = cp(l1), vs = cp(ls), onde = `${a.id} ${k}: "${it.pergunta}" (${sol})`;
      if (res(vs) < res(vb)) out.push(`${onde} — muda o resultado: vale ${vs}, o melhor (${l1.lance}) vale ${vb}`);
      else if (vb > 99996 && vs < 90000) out.push(`${onde} — há mate em ${100000 - vb} com ${l1.lance}`);
      else if (!EXPLICITA.test(it.pergunta) && res(vs) < 1 && vb - vs > GAP) out.push(`${onde} — o Stockfish prefere ${l1.lance} (${vb} contra ${vs})`);
    }
  }
  m.fim();
  return out;
}
module.exports = { confereSerie };
if (require.main === module) {
  const bin = process.env.STOCKFISH;
  if (!bin || !fs.existsSync(bin)) { console.error('defina STOCKFISH=/caminho/do/stockfish'); process.exit(1); }
  const n = process.argv[2] || '6';
  global.window = {}; eval(fs.readFileSync(path.join(__dirname, '..', 'sistema', 'aulas', `serie-${n}.js`), 'utf8'));
  confereSerie(global.window.AULAS[n], bin).then(p => {
    p.forEach(x => console.log(x));
    console.log(p.length ? `${p.length} itens para revisar` : `ok: série ${n} conferida pelo Stockfish`);
    process.exitCode = p.length ? 1 : 0;
  });
}
