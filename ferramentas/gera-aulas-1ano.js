// Gera sistema/aulas/serie-1.js (32 aulas do 1º ano, 4 bimestres de 8) a partir de ferramentas/aulas/1ano.js,
// que monta a grade do ano com o banco de aulas curtas de 1ano-a.js e 1ano-b.js.
// Uso: node ferramentas/gera-aulas-1ano.js
'use strict';
const fs = require('fs'), path = require('path');
const { PROBLEMAS, repeticoes, tamanho } = require('./aulas/base');
const aulas = require('./aulas/relembra')(require('./aulas/1ano'), 8);
const POR_BIMESTRE = 8;
aulas.forEach((a, i) => PROBLEMAS.push(...repeticoes(a, 'aula ' + (i + 1) + ' (' + a.titulo + ')'), ...tamanho(a, 'aula ' + (i + 1) + ' (' + a.titulo + ')')));
if (PROBLEMAS.length) { console.error(PROBLEMAS.join('\n')); process.exit(1); }
if (aulas.length !== 4 * POR_BIMESTRE) throw new Error('o 1º ano precisa de 32 aulas, tem ' + aulas.length);
const serie = {
  serie: '1', nome: '1º ano', idade: '6 e 7 anos',
  descricao: 'Todas as peças no 1º bimestre; xeque, mate e a primeira partida no 2º; mates e segurança das peças no 3º; táticas e finais no 4º. A última aula de cada bimestre é revisão e cobre a semana perdida com feriado.',
  bimestres: ['O tabuleiro e todas as peças', 'Xeque, mate e a primeira partida', 'Mates e segurança das peças', 'Táticas e finais'],
  aulas: aulas.map((a, i) => Object.assign({ id: '1-' + String(i + 1).padStart(2, '0'), semana: i + 1, bimestre: Math.floor(i / POR_BIMESTRE) + 1 }, a))
};
// nenhum lance pedido pode ter outra resposta tão boa quanto a da solução (veja confere-taticas.js)
const taticas = require('./confere-taticas').confereSerie(serie);
if (taticas.length) { console.error(taticas.join('\n')); process.exit(1); }
const out = path.join(__dirname, '..', 'sistema', 'aulas', 'serie-1.js');
fs.writeFileSync(out, '// Gerado por ferramentas/gera-aulas-1ano.js — não edite à mão.\nwindow.AULAS = window.AULAS || {};\nwindow.AULAS[\'1\'] = ' + JSON.stringify(serie, null, 1) + ';\n');
console.log('ok:', serie.aulas.length, 'aulas →', path.relative(process.cwd(), out));
