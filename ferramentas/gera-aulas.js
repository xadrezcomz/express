// Gera sistema/aulas/serie-N.js a partir de ferramentas/aulas/Nano.js (32 aulas, 4 bimestres de 8).
// Uso: node ferramentas/gera-aulas.js 2      (o 1º ano continua com gera-aulas-1ano.js)
// Com COLETA=1, lista todos os problemas de uma vez. Com PARCIAL=1, aceita um ano ainda incompleto (rascunho).
'use strict';
const fs = require('fs'), path = require('path');
const { PROBLEMAS, repeticoes, tamanho } = require('./aulas/base');
const N = String(process.argv[2] || '');
const SERIES = {
  2: { idade: '7 e 8 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. Segurança das peças no 1º bimestre; começar bem a partida no 2º; mates rápidos e padrões de mate no 3º; ataque duplo e garfos no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Revisão e segurança das peças', 'Começando bem a partida', 'Mates rápidos e padrões de mate', 'Primeiras táticas: ataque duplo e garfos'] },
  3: { idade: '8 e 9 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano das táticas: garfo e cravada no 1º bimestre; espeto, ataque descoberto e xeque duplo no 2º; remoção do defensor, desvio, atração e sobrecarga no 3º; mates em 1 e em 2 no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Revisão, garfos e cravadas', 'Espeto, ataque descoberto e xeque duplo', 'Remoção do defensor e desvio', 'Mate em 1 e mate em 2'] },
  4: { idade: '9 e 10 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano dos finais: mates básicos, peão passado, quadrado e promoção no 1º bimestre; oposição, casas-chave e zugzwang no 2º; finais de peões e rei ativo no 3º; peças contra peões e afogamento no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Revisão, mates básicos e o peão que vira dama', 'Oposição, casas-chave e zugzwang', 'Finais de peões e rei ativo', 'Peças contra peões e afogamento'] },
  5: { idade: '10 e 11 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano da estratégia e dos torneios: anotação, relógio, empates e regras de torneio no 1º bimestre; peças no lugar certo (colunas abertas, 7ª fileira, bispo bom e ruim, casas fortes) no 2º; estrutura de peões no 3º; plano, trocas e análise no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Revisão e regras de torneio', 'As peças no lugar certo', 'Estrutura de peões', 'O plano e a partida inteira'] },
  6: { idade: '11 e 12 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano das combinações: táticas, sacrifícios, eliminação do defensor, desvio e atração no 1º bimestre; mates em 2 (corredor, sufocado, baterias, torre e cavalo, sacrifício de dama, dois bispos e os mates clássicos de Greco, Damiano, dragona e Lolli) no 2º; mates em 3, caça ao rei, f7, h7 e sacrifícios para abrir o rei no 3º; o ataque ao rei rocado e a defesa no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Revisão e combinações', 'Mates em 2', 'Mates em 3 e sacrifícios clássicos', 'O ataque ao rei rocado'] },
  7: { idade: '12 e 13 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano das aberturas: os princípios (centro, desenvolvimento, roque), os erros comuns e os nomes das aberturas no 1º bimestre; a Abertura Italiana e as partidas abertas (Escocesa, Espanhola, Petrov) no 2º; as defesas contra 1.e4 (Siciliana, Francesa, Caro-Kann e Escandinava) no 3º; o Gambito da Dama, 1.d4 e as armadilhas famosas no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas), muitas vezes começando na abertura do dia.',
    bimestres: ['Revisão e os princípios da abertura', 'A Abertura Italiana e as partidas abertas', 'Contra 1.e4: a Siciliana e outras defesas', 'O Gambito da Dama e as armadilhas'] },
  8: { idade: '13 e 14 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano dos finais: oposição, casas-chave, rei ativo, passado afastado, ruptura e corrida de peões no 1º bimestre; os finais de torre (corte do rei, Lucena, Philidor, torre ativa, Tarrasch e táticas) no 2º; peças menores e dama (bispo de cor errada, cavalo contra peão, bispos de cores opostas, dama contra peão, mate de dois bispos, fortalezas) no 3º; técnica e estudos famosos (trocar quando está na frente, zugzwang, triangulação, Réti e Saavedra) no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas), muitas vezes começando de uma posição de final.',
    bimestres: ['Revisão e finais de peões', 'Finais de torre', 'Peças menores e dama nos finais', 'Técnica e estudos famosos'] },
  9: { idade: '14 e 15 anos',
    descricao: 'Aula 1 de revisão geral para os alunos novos. O ano do enxadrista de torneio: estrutura de peões em posições reais de abertura (isolado, dobrados, pendentes, atrasado, cadeia, ataque de minoria, casas fracas e rupturas) no 1º bimestre; o pensamento (o que o adversário quer, profilaxia, pior peça, lances candidatos, trocas, defesa ativa e checagem de segurança) no 2º; análise de partidas famosas (a Imortal, Réti x Tartakower, a caça ao rei de Lasker, a Partida do Século de Fischer), das próprias partidas e com o computador no 3º; preparação para o torneio (regras da FIDE, relógio, repertório, sistemas de torneio, rating e preparação) no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Revisão e estrutura de peões', 'Profilaxia e o pensamento do enxadrista', 'Análise de partidas', 'Preparação para o torneio'] },
  em: { idade: '15 a 17 anos (1ª, 2ª e 3ª séries juntas)',
    descricao: 'Uma grade só para as três séries do Ensino Médio, que costumam ter aula juntas; serve para quem começa do zero e para quem já joga. Fundamentos em ritmo acelerado no 1º bimestre (regras, lances especiais, notação e relógio, mates básicos, abertura, valor das peças e padrões de mate); as táticas no 2º; aberturas e estratégia no 3º; finais, cálculo e preparação para torneio no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).',
    bimestres: ['Os fundamentos', 'As táticas', 'Aberturas e estratégia', 'Finais e o jogador de torneio'] }
};
if (!SERIES[N]) { console.error('uso: node ferramentas/gera-aulas.js <ano>  (anos prontos: ' + Object.keys(SERIES).join(', ') + ')'); process.exit(1); }
const POR_BIMESTRE = 8;
const ARQ = N === 'em' ? 'em' : N + 'ano', NOME = N === 'em' ? 'Ensino Médio' : N + 'º ano';
const aulas = require('./aulas/relembra')(require('./aulas/' + ARQ), 8);
aulas.forEach((a, i) => { const nome = 'aula ' + (i + 1) + ' (' + a.titulo + ')'; PROBLEMAS.push(...repeticoes(a, nome), ...tamanho(a, nome)); });
if (aulas.length !== 4 * POR_BIMESTRE && !process.env.PARCIAL) PROBLEMAS.push(NOME + ' precisa de 32 aulas, tem ' + aulas.length);
// aulas extras prontas (ferramentas/aulas/Nano-extras.js, opcional): temas a mais, fora das 32 do ano
const arqExtras = path.join(__dirname, 'aulas', ARQ + '-extras.js');
const extras = fs.existsSync(arqExtras) ? require(arqExtras) : [];
extras.forEach((a, i) => { const nome = 'extra ' + (i + 1) + ' (' + a.titulo + ')'; PROBLEMAS.push(...repeticoes(a, nome), ...tamanho(a, nome)); });
if (PROBLEMAS.length) { console.error(PROBLEMAS.join('\n')); process.exit(1); }
const serie = Object.assign({ serie: N, nome: NOME }, SERIES[N], {
  aulas: aulas.map((a, i) => Object.assign({ id: N + '-' + String(i + 1).padStart(2, '0'), semana: i + 1, bimestre: Math.floor(i / POR_BIMESTRE) + 1 }, a))
}, extras.length ? { extras: extras.map((a, i) => Object.assign({ id: N + '-x' + String(i + 1).padStart(2, '0'), extra: true }, a)) } : {});
// nenhum lance pedido pode ter outra resposta tão boa quanto a da solução (veja confere-taticas.js)
const taticas = require('./confere-taticas').confereSerie({ aulas: serie.aulas.concat(serie.extras || []) });
if (taticas.length) { console.error(taticas.join('\n')); process.exit(1); }
const out = path.join(__dirname, '..', 'sistema', 'aulas', 'serie-' + N + '.js');
fs.writeFileSync(out, '// Gerado por ferramentas/gera-aulas.js ' + N + ' — não edite à mão.\nwindow.AULAS = window.AULAS || {};\nwindow.AULAS[\'' + N + '\'] = ' + JSON.stringify(serie, null, 1) + ';\n');
console.log('ok:', serie.aulas.length, 'aulas' + (extras.length ? ' + ' + extras.length + ' extras' : ''), '→', path.relative(process.cwd(), out));
