// Ensino Médio: as posições já conferidas das outras séries, para montar aulas com texto próprio.
// Lê sistema/aulas/serie-N.js (gerados) e devolve cópias de passos e questões pelo id da aula.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const PASTA = path.join(__dirname, '..', '..', 'sistema', 'aulas');
const ctx = { window: {} };
for (const f of fs.readdirSync(PASTA).filter(f => /^serie-\d+\.js$/.test(f))) vm.runInNewContext(fs.readFileSync(path.join(PASTA, f), 'utf8'), ctx);
const AULA = {};
Object.values(ctx.window.AULAS).forEach(s => s.aulas.concat(s.extras || []).forEach(a => { AULA[a.id] = a; }));
const copia = o => JSON.parse(JSON.stringify(o));
function aula(id) { if (!AULA[id]) throw new Error('aula de origem inexistente: ' + id); return AULA[id]; }
// passo i da explicação da aula id, com outro texto (null mantém o original) e outros campos
function T(id, i, texto, extra) {
  const p = aula(id).teoria[i];
  if (!p) throw new Error('passo inexistente: ' + id + ' T' + i);
  return Object.assign(copia(p), texto ? { texto } : {}, extra || {});
}
// questão da aula id: 'E3' (exercício 3) ou 'D1' (desafio 1)
function Q(id, k, extra) {
  const a = aula(id), n = +k.slice(1), it = k[0] === 'E' ? a.exercicios.itens[n] : (a.avaliacao || [])[n];
  if (!it) throw new Error('questão inexistente: ' + id + ' ' + k);
  return Object.assign(copia(it), extra || {});
}
module.exports = { T, Q };
