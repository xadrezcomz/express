// As aulas de revisão (do bimestre, do ano, o encerramento e as "caças") não podem ser só um aviso
// de torneio: a teoria delas relembra, com o tabuleiro, a ideia principal de cada aula do período.
// Cada lembrete é o passo-chave da aula original (o primeiro com setas, casas marcadas ou animação),
// com o nome da aula na frente. Como as posições já foram conferidas na aula original, continuam certas.
'use strict';
const { LIMITE } = require('./base');

const ehGenerico = f => !f || f === 'inicial' || f === 'vazio';
const pos = f => String(f || '').split(' ')[0];
const BIM = /^Revisão (?:e (?:mini-)?torneio )?do (\d)º bimestre/;
const ANO = /^Revisão do ano/;
const FIM = /^(Torneio|Festa) de encerramento/;
const CACA = /^Caça/;
const ehRevisao = a => a.revisaoGeral || BIM.test(a.titulo) || ANO.test(a.titulo) || FIM.test(a.titulo) || CACA.test(a.titulo);

function passoChave(a, proibidas) {
  return (a.teoria || []).find(p => !ehGenerico(p.fen) && (p.setas || p.destaques || p.animacao) && !p.interativo && !proibidas.has(pos(p.fen)));
}
// escolhe n aulas espalhadas pela lista
function espalha(lista, n) {
  if (lista.length <= n) return lista;
  const out = [];
  for (let k = 0; k < n; k++) out.push(lista[Math.round((k + 0.5) * lista.length / n - 0.5)]);
  return [...new Set(out)];
}

module.exports = function aplicaRevisoes(aulas, porBimestre) {
  aulas.forEach((a, i) => {
    if (a.relembra === false || a.revisaoGeral || !ehRevisao(a)) return;
    const bim = Math.floor(i / porBimestre);
    const fontes = j => j !== i && aulas[j] && !ehRevisao(aulas[j]);
    let ids = [];
    const m = BIM.exec(a.titulo);
    if (m) { const b = Number(m[1]) - 1; for (let j = b * porBimestre; j < (b + 1) * porBimestre; j++) if (fontes(j)) ids.push(j); }
    else if (ANO.test(a.titulo)) { for (let b = 0; b < 4; b++) { const l = []; for (let j = b * porBimestre; j < (b + 1) * porBimestre; j++) if (fontes(j)) l.push(j); ids.push(...espalha(l, 2)); } }
    else if (FIM.test(a.titulo)) { for (let b = 0; b < 4; b++) { const l = []; for (let j = b * porBimestre; j < (b + 1) * porBimestre; j++) if (fontes(j)) l.push(j); ids.push(...espalha(l, 1)); } }
    else { for (let j = bim * porBimestre; j < i; j++) if (fontes(j)) ids.push(j); ids = ids.slice(-5); }
    const vaga = LIMITE.teoria - (a.teoria || []).length;
    ids = espalha(ids, Math.max(0, vaga));
    // posições dos exercícios e do desafio desta aula não podem aparecer na explicação
    const proibidas = new Set([...((a.exercicios || {}).itens || []), ...(a.avaliacao || [])].map(x => x.fen).filter(f => !ehGenerico(f)).map(pos));
    const novos = [];
    for (const j of ids) {
      const p = passoChave(aulas[j], proibidas);
      if (!p) continue;
      const copia = Object.assign({}, p, { texto: '**Aula ' + (j + 1) + ', ' + aulas[j].titulo + ':** ' + p.texto });
      delete copia.ilustra; delete copia.pose;
      novos.push(copia);
    }
    if (!novos.length) return;
    novos[0] = Object.assign({}, novos[0], { pose: 'pensativo' });
    a.teoria = [a.teoria[0], ...novos, ...a.teoria.slice(1)];
  });
  return aulas;
};
