// Gera sistema/aulas/serie-1.js (52 aulas do 1º ano) a partir de ferramentas/aulas/1ano-*.js.
// Uso: node ferramentas/gera-aulas-1ano.js
'use strict';
const fs = require('fs'), path = require('path');
const { PROBLEMAS } = require('./aulas/base');
const aulas = [...require('./aulas/1ano-a'), ...require('./aulas/1ano-b')];
if (PROBLEMAS.length) { console.error(PROBLEMAS.join('\n')); process.exit(1); }
if (aulas.length !== 52) throw new Error('o 1º ano precisa de 52 aulas, tem ' + aulas.length);
const serie = {
  serie: '1', nome: '1º ano', idade: '6 e 7 anos',
  descricao: 'O tabuleiro, as peças, xeque, xeque-mate e a primeira partida completa. Linguagem de conversa, histórias e muito movimento.',
  bimestres: ['O reino do tabuleiro', 'Cavalo, peão e o valor das peças', 'Xeque e xeque-mate', 'Jogando de verdade'],
  aulas: aulas.map((a, i) => Object.assign({ id: '1-' + String(i + 1).padStart(2, '0'), semana: i + 1, bimestre: Math.floor(i / 13) + 1 }, a))
};
const out = path.join(__dirname, '..', 'sistema', 'aulas', 'serie-1.js');
fs.writeFileSync(out, '// Gerado por ferramentas/gera-aulas-1ano.js — não edite à mão.\nwindow.AULAS = window.AULAS || {};\nwindow.AULAS[\'1\'] = ' + JSON.stringify(serie, null, 1) + ';\n');
console.log('ok:', serie.aulas.length, 'aulas →', path.relative(process.cwd(), out));
