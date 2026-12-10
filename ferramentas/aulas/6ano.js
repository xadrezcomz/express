// 6º ano (11 e 12 anos): combinações. 32 aulas, 4 bimestres de 8. Base: currículo de referência
// "Xadrez do Básico ao Primeiro Torneio" (sacrifícios, mates em 2 e 3, ataque ao rei rocado).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida, com a atividade
// prática da aula. A aula 1 é uma revisão geral, porque todo ano chegam alunos novos.
// Todas as combinações e mates foram conferidos com o Stockfish (ferramentas/confere-stockfish.js):
// o lance pedido é o melhor, com folga, e nos mates em 2 e 3 cada lance branco é o único que mantém o
// mate no prazo. Muitas posições de exercício vêm em pares espelhados (colunas a↔h), que valem igual.
'use strict';
const { F, depoisDe, raios, passo, cor, mc, mcEstado, casa, casaPeca, lance, lancesQueDaoXeque } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances', M3 = 'Dê xeque-mate em 3 lances';
const ACHE = 'Ache a tática das brancas', COMB = 'Ache a combinação das brancas';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
// espelho das colunas (a↔h): a mesma ideia do outro lado do tabuleiro
const ESP = s => s.replace(/([a-h])([1-8])/g, (m, c, r) => String.fromCharCode(201 - c.charCodeAt(0)) + r);
// "peças | vez | lances" (formato das listas conferidas pelo Stockfish)
function G(linha, pergunta, espelho) {
  const l = espelho ? ESP(linha) : linha, [spec, vez, sol] = l.split('|').map(s => s.trim());
  return lance(F(spec, vez || 'w'), pergunta, sol.split(/\s+/));
}
// quantos lances dão xeque: a resposta sai das regras
function mcXeques(fen) {
  const n = lancesQueDaoXeque(fen).length, k = n % 3;
  const op = [n - 1 >= 0 ? n - 1 : n + 2, n, n + 1].map(String);
  const ordem = k === 0 ? [op[1], op[0], op[2]] : k === 1 ? [op[0], op[1], op[2]] : [op[2], op[0], op[1]];
  return mc('Quantos lances das brancas dão xeque?', ordem, ordem.indexOf(String(n)), null, { fen });
}

// ---------------------------------------------------------------- posições conferidas
// mates do corredor (a peça preta tapa a última fileira e é capturada)
const CORREDOR = [
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Rb2 Rb7 qb6 | w | b7b8 b6b8 b2b8',
  'kg8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Ra2 Bh4 rb3 rh5 | w | a2a8 b3b8 a8b8',
  'kh8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Rc6 Rc1 qf5 | w | c6c8 f5c8 c1c8',
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Rc3 Nh8 ra4 rd4 | w | c3c8 d4d8 c8d8',
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Rb1 Nf1 qd7 | w | b1b8 d7e8 b8e8',
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Qe5 Bh1 qe4 bb1 | w | e5b8 e4e8 b8e8',
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph2 Rc5 Qg5 ba1 qd2 pf3 | w | c5c8 d2d8 c8d8',
  'kg8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Rg6 Rc3 re6 pb6 rf6 | w | c3c8 e6e8 c8e8',
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Rd7 Rb3 rd4 na7 rf5 | w | b3b8 a7c8 b8c8',
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph2 Rb3 Rc5 Rd4 rc7 qe6 | w | d4d8 e6e8 d8e8'
];
// combinações que ganham material (o primeiro lance é um sacrifício)
const SAC = {
  atraiDama: ['kg8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Nd6 Re3 qa8 | w | e3e8 a8e8 d6e8',
    'kg8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Rb7 Nd7 qf4 ph3 | w | b7b8 f4b8 d7b8',
    'kg8 pf7 pg6 ph7 Kg1 Pf2 Pg2 Ph3 Rb4 Na2 Bf4 ph5 qe8 | w | b4b8 e8b8 f4b8'],
  damaF8: ['kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph2 Be5 Qb8 qf6 | w | b8f8 g8f8 e5f6',
    'kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph2 Qe8 Na5 pf5 qb3 | w | e8f8 g8f8 a5b3',
    'kg8 pf7 pg7 ph7 rf8 nf6 Kg1 Pf2 Pg2 Ph2 Qd8 Rf1 qa1 | w | d8f8 g8f8 f1a1',
    'kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph2 Qc8 Rd5 nh1 qe5 | w | c8f8 g8f8 d5e5',
    'kg8 pf7 pg7 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Qb4 Rh5 pb5 rg5 na6 | w | b4f8 g8f8 h5g5',
    'kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph2 Ra1 Qd8 nh4 qe3 | w | d8f8 g8f8 f2e3'],
  bispoF7: ['kg8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Qb8 Bc4 nf8 rc1 ne1 | w | c4f7 g8f7 b8f4',
    'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Bh5 Rh6 Nf5 nc7 pd5 qh3 | w | h5f7 g8f7 h6h3',
    'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg2 Ph2 Qa8 Rb8 Be6 qb4 nd4 | w | e6f7 g8f7 a8d5'],
  outras: ['kg8 pf7 pg7 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Rc4 Nb6 Ne4 rh4 | w | e4f6 g7f6 c4h4',
    'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg3 Ph2 Bb8 Ng6 Nc6 Qe2 ba8 qd7 | w | c6e7 d7e7 g6e7',
    'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg2 Ph3 Qf6 Bc1 Bd5 pe5 qb3 | w | f6f7 f8f7 d5b3',
    'kg8 pf7 pg7 ph7 rf8 be7 Kh1 Pg2 Ph2 Pf2 Nf4 Qe8 Bd4 qd5 | w | e8f8 e7f8 f4d5',
    'kg8 pf7 pg6 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Bb4 Na4 Ra6 Ba3 rd4 bd6 | w | a6d6 d4d6 b4d6']
};
// mates em 2 variados
const MATE2 = ['kg8 pf7 pg7 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Nc6 Rd8 ba4 | w | c6e7 g8h8 d8f8',
  'kh8 pg7 ph7 rf8 pf7 Kh1 Pg2 Ph2 Pf2 Nc4 Bd4 Rg3 qa5 | w | d4g7 h8g8 g7e5',
  'kg8 pf7 pg6 ph7 Kg1 Pf2 Pg2 Ph3 Qa7 Be8 bf1 rg5 bb8 | w | a7f7 g8h8 f7f8',
  'kh8 pg7 ph7 rf8 pf7 Kg1 Pf2 Pg2 Ph3 Qc5 Bb2 nh6 rf3 | w | c5f8 h6g8 b2g7',
  'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg3 Ph2 Bf6 Qe5 Rg6 rh5 qe4 | w | g6g7 g8h8 g7g5',
  'kg8 pf7 pg6 ph7 Kg1 Pf2 Pg3 Ph2 Re5 Qd6 qb2 bg7 na4 | w | e5e8 g7f8 d6f8',
  'kh8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Qf5 Nd5 rd2 ba3 bb1 | w | f5c8 a3f8 c8f8'];

// ================================================================ 1º BIMESTRE: revisão e combinações
{
  const Q = F('Kh1 ka8 Qd4'), GA = F('Kh1 kf8 Ne6 qc7', 'b');
  aula({ titulo: 'Revisão geral: as peças, as regras e as táticas', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate, o afogamento e as táticas básicas.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre; quando aparecer uma tática, o veterano mostra o nome dela.',
    abertura: 'Bem-vindos ao 6º ano! Este é o ano das combinações, mas antes a gente relembra tudo.',
    teoria: [
      passo(ini, 'Bem-vindos ao 6º ano: o ano das **combinações**! Antes, vamos relembrar tudo.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(Q, 'A dama branca anda reto e na diagonal, como a torre e o bispo juntos: é a peça mais forte.', { setas: raios(Q, 'd4', 'verde') }),
      passo(F('Kh1 kh7 Pc7'), 'Sua vez: promova o peão branco a dama!', { pose: 'curioso', interativo: { lance: 'c7c8q', acerto: 'Dama nova!' } }),
      passo(GA, 'As táticas: o **garfo** ataca duas peças de uma vez. Aqui o cavalo branco ataca o rei preto e a dama preta!', { setas: [verm('e6', 'f8'), verm('e6', 'c7')] }),
      passo(ini, 'Neste ano, a gente junta as táticas em **combinações**: lances fortes, muitas vezes com sacrifício, que obrigam o adversário e terminam em mate ou em ganho de material.', { pose: 'atencao' }),
      passo(ini, 'Resumo: as peças, as regras e as táticas. Agora, ao trabalho!', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      casaPeca(F('Kh1 ka8 Nd5'), 'Toque numa casa onde o cavalo pode ir', 'd5'),
      mcEstado(F('Kf6 kh8 Qg7', 'b'), XMA, EST3),
      lance(F('Kg1 Pf2 Pg2 Ph2 Rd1 kg8 pf7 pg7 ph7 qb3'), M1, ['d1d8']),
      lance(F('Kg1 Pf2 Pg2 Ph2 Nd5 kg8 qc6 pf7 pg7 ph7'), 'Ache o garfo do cavalo branco', ['d5e7']),
      mc('O que é uma combinação?', ['Uma peça que anda em L', 'Uma sequência forçada de lances, muitas vezes com sacrifício'], 1)
    ]),
    avaliacao: [
      lance(F('Kg1 Pg2 Ph2 Ng5 kh8 rg8 pg7 ph7 qa5'), M1, ['g5f7']),
      lance(F('Kg1 Pg2 Ph2 Ra1 kd6 qh6'), 'Ache o espeto da torre branca', ['a1a6']),
      mcEstado(F('Ka6 ka8 Qc7', 'b'), XMA, EST3),
      mc('Afogamento é…', ['Empate', 'Vitória de quem afogou'], 0)
    ] });
}
{
  const CR = F('Kg1 Pg2 Ph2 Bb5 Pd4 ke8 nc6 pa7 pb7 ph7'), ES = F('Kg1 Pg2 Ph2 Bd1 kd5 qg8 pa7');
  const XD = F('Kg1 Pg2 Ph2 Re1 Ne4 ke8 qc8 pa7 pf7 pg7 ph7'), DE = F('Kg1 Pg2 Ph2 Bd3 Ne4 kh7 qc8 pg7 pf7');
  aula({ titulo: 'Revisão das táticas', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Relembrar garfo, cravada, espeto, ataque descoberto e xeque duplo: as peças que formam as combinações.',
    atividade: 'Caça às táticas: nas partidas da turma, quem achar uma tática (sua ou do adversário) anota o nome dela na súmula.',
    abertura: 'Antes das combinações, as táticas que já conhecemos!',
    teoria: [
      passo(ini, 'Hoje: as táticas que você já conhece. Elas são as **peças** das combinações!', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(CR, 'A **cravada**: o cavalo preto não pode sair, porque o rei preto ficaria em xeque. Sua vez: ataque o cavalo cravado com o peão branco!', { pose: 'curioso', interativo: { lance: 'd4d5', acerto: 'O cavalo preto cravado não tem como fugir!' } }),
      passo(ES, 'O **espeto**: o bispo branco dá xeque, o rei preto sai, e a dama preta, que estava atrás, fica exposta.', { animacao: ['d1b3', 'd5d4', 'b3g8'] }),
      passo(XD, 'O **xeque duplo**: o cavalo branco salta para d6, dá xeque e ainda abre a torre branca. Contra dois xeques, só o rei pode fugir.', { animacao: ['e4d6', 'e8d7', 'd6c8'] }),
      passo(DE, 'Sua vez: **ataque descoberto**! O cavalo branco sai, o bispo branco dá xeque, e o cavalo ataca a dama preta.', { pose: 'curioso', interativo: { lance: 'e4d6', acerto: 'Descoberto! A dama preta cai.' } }),
      passo(ini, 'Resumo: garfo, cravada, espeto, descoberto e xeque duplo. Procure sempre os **xeques**, as **capturas** e as **ameaças**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Ache a tática', [
      lance(F('Kh1 Pg2 Ph2 Nb5 ke8 ra8 ph7 pg7'), ACHE, ['b5c7']),
      lance(F('Kg1 Pg2 Ph2 Re1 Pd3 ke8 ne5 pd6 pa7 ph7'), ACHE, ['d3d4']),
      lance(F('Kg1 Pg2 Ph2 Pd4 Rf1 Bb1 kg8 nc6 ne6 rb8 pg7 ph7 pa7'), ACHE, ['d4d5']),
      mc('Num xeque duplo, o adversário…', ['Pode capturar uma das peças', 'Só pode mover o rei'], 1),
      G('Kg1 Pg2 Ph2 Ra1 kd6 qh6 | w | a1a6', ACHE, true)
    ]),
    avaliacao: [
      lance(F('Kg1 Pg2 Ph2 Bb2 Re5 kh8 qb8 ph7 pf7'), M1, ['e5e8']),
      G('Kg1 Pg2 Ph2 Bd3 Ne4 kh7 qc8 pg7 pf7 | w | e4d6', ACHE, true),
      G('Kg1 Pf2 Pg2 Ph2 Nd5 kg8 qc6 pf7 pg7 ph7 | w | d5e7', ACHE, true),
      mc('Qual tática ataca duas peças ao mesmo tempo?', ['O garfo', 'O roque'], 0)
    ] });
}
{
  const C = F('Kg1 Pg2 Ph2 Pa2 Pb2 Rf1 Nd4 kg8 rf8 qc7 pg7 ph7 pa7 pb7');
  aula({ titulo: 'O que é uma combinação', icone: '🧩', ilustra: 'quebracabeca',
    objetivo: 'Entender a combinação: uma tática que quase funciona, e o sacrifício que a faz funcionar.',
    atividade: 'Partidas com o "radar de sacrifício": antes de cada lance, o aluno pergunta se algum sacrifício faria uma tática funcionar.',
    abertura: 'Hoje a gente aprende a dar peças de presente... para ganhar mais!',
    teoria: [
      passo(ini, '**Combinação** é uma sequência de lances **forçados**, quase sempre com um **sacrifício**, que termina em mate ou em ganho de material.', { pose: 'apresentando', ilustra: 'quebracabeca' }),
      passo(C, 'Olhe: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6, no rei e na dama pretos.', { setas: [amar('d4', 'e6'), verm('e6', 'f8'), verm('e6', 'c7')] }),
      passo(C, 'O sacrifício leva o rei preto para lá: a torre branca captura em f8 com xeque, e o rei preto é obrigado a recapturar.', { animacao: ['f1f8', 'g8f8'] }),
      passo(depoisDe(['f1f8', 'g8f8'], C), 'Agora vem o garfo: o cavalo branco salta para e6 com xeque e ganha a dama preta!', { animacao: ['d4e6', 'f8e7', 'e6c7'] }),
      passo(C, 'Sua vez: comece a combinação! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'f1f8', acerto: 'Sacrifício! O rei preto vai para f8, e o garfo vem a seguir.' } }),
      passo(ini, 'Toda combinação tem uma **ideia** (o garfo), um **obstáculo** (o rei preto não estava em f8) e um **sacrifício** que tira o obstáculo.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: veja a tática que quase funciona. Depois pergunte: que sacrifício faz ela funcionar?', { pose: 'aprovando' })
    ],
    exercicios: ex('Combinações', [
      G('Kg1 Pg2 Ph2 Pa2 Pb2 Rf1 Nd4 kg8 rf8 qc7 pg7 ph7 pa7 pb7 | w | f1f8', COMB, true),
      G(SAC.atraiDama[0], COMB),
      G(SAC.atraiDama[1], COMB),
      mc('Numa combinação, o sacrifício serve para…', ['Forçar o adversário a fazer o que você quer', 'Dar peças de presente sem motivo'], 0),
      G(SAC.damaF8[0], COMB)
    ]),
    avaliacao: [
      G(SAC.atraiDama[0], COMB, true),
      G(SAC.damaF8[1], COMB),
      G(SAC.atraiDama[2], COMB),
      mc('As três partes de uma combinação são…', ['Abertura, meio e final', 'A ideia, o obstáculo e o sacrifício'], 1)
    ] });
}
{
  const S = F('Kg1 Pg2 Ph2 Qd5 Nh6 kh8 rf8 pg7 ph7 pa7'), XS = lancesQueDaoXeque(S);
  aula({ titulo: 'Lances forçados: xeques, capturas e ameaças', icone: '🔍', ilustra: 'lupa',
    objetivo: 'Procurar as combinações pelos lances que mais forçam: primeiro os xeques, depois as capturas, depois as ameaças.',
    atividade: 'Partidas com a regra do "XCA": antes de jogar, o aluno conta em voz baixa os xeques, as capturas e as ameaças que tem.',
    abertura: 'Quem força, manda! Hoje a gente aprende a procurar os lances que forçam.',
    teoria: [
      passo(ini, 'Numa combinação, o adversário tem pouca escolha. Os lances que mais **forçam** são os **xeques**: ele precisa responder.', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(ini, 'A ordem para procurar: **xeques**, depois **capturas**, depois **ameaças**. Olhe todos, até os que parecem malucos!', { pose: 'pensativo' }),
      passo(S, `Aqui as brancas têm ${XS.length} lances que dão xeque. Um deles parece maluco: a dama branca em g8!`, { setas: XS.map(u => amar(u.slice(0, 2), u.slice(2, 4))) }),
      passo(S, 'A torre preta é obrigada a capturar a dama branca... e o cavalo branco dá mate em f7! O rei preto fica sufocado pelas próprias peças.', { animacao: ['d5g8', 'f8g8', 'h6f7'] }),
      passo(S, 'Sua vez: faça a combinação! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'd5g8', acerto: 'O xeque maluco era o certo!' } }),
      passo(ini, 'Resumo: xeques, capturas e ameaças. Quem só olha os lances "normais" não acha as combinações.', { pose: 'aprovando' })
    ],
    exercicios: ex('Os lances que forçam', [
      mcXeques(F('Kg1 Pf2 Pg2 Ph2 Qd1 Nc3 kg8 pf7 pg7 ph7 rd8')),
      G(CORREDOR[0], M2),
      G(CORREDOR[1], M2),
      mc('Na hora de procurar uma combinação, o que se olha primeiro?', ['Os lances de peão', 'Os xeques'], 1),
      mcXeques(F('Kg1 Pf2 Pg2 Ph2 Rd1 Bc4 kg8 pf7 pg7 ph7'))
    ]),
    avaliacao: [
      G(CORREDOR[2], M2),
      G(CORREDOR[0], M2, true),
      mcXeques(F('Kh1 Pg2 Ph2 Qb3 Ne5 kg8 pf7 pg7 ph7 rf8')),
      mc('A ordem para procurar é…', ['Xeques, capturas e ameaças', 'Ameaças, peões e roque'], 0)
    ] });
}
{
  const DV = F('Kg1 Pf2 Pg2 Ph2 Qb8 Rd1 kg8 rf8 ne7 pf7 pg7 ph7 pa7'), OV = F('Kg1 Pf2 Pg2 Ph2 Qe2 Re1 kg8 pf7 pg7 ph7 re8 qd8');
  aula({ titulo: 'Eliminação do defensor e desvio', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Achar a peça que defende tudo e eliminá-la (ou desviá-la) com um sacrifício.',
    atividade: 'Partidas em que, a cada 5 lances, os dois param e apontam a peça adversária mais importante na defesa.',
    abertura: 'Toda defesa tem uma peça que segura tudo. Hoje a gente tira ela do caminho!',
    teoria: [
      passo(ini, 'Muitas vezes uma peça adversária faz um trabalho importante: defende uma casa ou outra peça. **Eliminar** é capturá-la; **desviar** é obrigá-la a sair.', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(DV, 'A torre preta de f8 defende a última fileira. Sem ela, a torre branca daria mate em d8.', { setas: [amar('d1', 'd8')], destaques: cor(['f8'], 'vermelho') }),
      passo(DV, 'A dama branca elimina a defensora com xeque, e o rei preto é obrigado a recapturar...', { animacao: ['b8f8', 'g8f8'] }),
      passo(depoisDe(['b8f8', 'g8f8'], DV), '...e agora a torre branca dá mate em d8! O cavalo preto não alcança d8.', { animacao: ['d1d8'] }),
      passo(OV, 'Aqui a dama preta defende a torre preta de e8. Sua vez: capture a torre preta com a dama branca! Se a dama preta recapturar, ela sai de d8.', { pose: 'curioso', interativo: { lance: 'e2e8', acerto: 'A dama preta é desviada para e8, e a torre branca dá mate!' } }),
      passo(depoisDe(['e2e8', 'd8e8'], OV), 'A dama preta recapturou: a torre branca captura em e8, e é mate.', { animacao: ['e1e8'] }),
      passo(ini, 'Resumo: ache a peça que defende tudo. Depois elimine ou desvie essa peça, mesmo que custe a sua dama!', { pose: 'aprovando' })
    ],
    exercicios: ex('Tire o defensor', [
      G('Kg1 Pf2 Pg2 Ph2 Qb8 Rd1 kg8 rf8 ne7 pf7 pg7 ph7 pa7 | w | b8f8 g8f8 d1d8', M2, true),
      G('Kg1 Pf2 Pg2 Ph2 Qe2 Re1 kg8 pf7 pg7 ph7 re8 qd8 | w | e2e8 d8e8 e1e8', M2, true),
      G(SAC.damaF8[2], COMB),
      mc('Eliminar o defensor é…', ['Capturar a peça que defende', 'Defender a sua peça'], 0),
      G(SAC.damaF8[3], COMB)
    ]),
    avaliacao: [
      G(SAC.damaF8[4], COMB),
      G(CORREDOR[3], M2),
      G(SAC.damaF8[2], COMB, true),
      mc('A torre preta defende a última fileira. Um bom plano é…', ['Eliminar ou desviar essa torre', 'Ignorar a torre'], 0, null, { fen: F('Kg1 Rd1 Qb4 Pf2 Pg2 Ph2 kg8 re8 pf7 pg7 ph7') })
    ] });
}
{
  const AN = F('Kg1 Pf2 Pg2 Ne7 Qh5 Re3 kh8 pg7 ph7 pf7 pa7 rd8');
  aula({ titulo: 'Atração: trazer a peça para a armadilha', icone: '🧲', ilustra: 'aperto',
    objetivo: 'Usar o sacrifício para atrair o rei ou a dama adversária para uma casa ruim: onde há mate ou garfo.',
    atividade: 'Partidas com caça ao sacrifício: quem conseguir uma atração ganha um ponto extra na súmula da turma.',
    abertura: 'Hoje a gente aprende a pôr uma isca no tabuleiro!',
    teoria: [
      passo(ini, '**Atração**: com um sacrifício, você obriga uma peça adversária a ir para uma casa ruim, onde ela sofre um garfo ou leva mate.', { pose: 'apresentando', ilustra: 'aperto' }),
      passo(AN, 'Este é o mate de **Anastácia**: o cavalo branco de e7 guarda as casas de fuga, e falta só trazer o rei preto para h7.', { destaques: cor(['g8', 'g6'], 'vermelho') }),
      passo(AN, 'A dama branca se sacrifica em h7! O rei preto é obrigado a capturar, e a torre branca dá mate em h3.', { animacao: ['h5h7', 'h8h7', 'e3h3'] }),
      passo(AN, 'Sua vez: faça o sacrifício de atração! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'h5h7', acerto: 'Atraído! Agora a torre branca dá o mate.' } }),
      passo(F('Kg1 Pf2 Pg2 Ph3 Nd6 Re3 qa8 kg8 pf7 pg7 ph7'), 'A atração também ganha material: a torre branca se oferece em e8, a dama preta captura... e o cavalo branco a captura.', { animacao: ['e3e8', 'a8e8', 'd6e8'] }),
      passo(ini, 'Resumo: se a peça adversária estivesse **naquela** casa, haveria um mate ou um garfo? Então atraia ela para lá!', { pose: 'aprovando' })
    ],
    exercicios: ex('Atração', [
      G('Kg1 Pf2 Pg2 Ne7 Qh5 Re3 kh8 pg7 ph7 pf7 pa7 rd8 | w | h5h7 h8h7 e3h3', M2, true),
      G(SAC.atraiDama[1], COMB, true),
      G(SAC.atraiDama[2], COMB, true),
      mc('Na atração, o sacrifício…', ['Leva a peça adversária para uma casa ruim', 'Protege o seu rei'], 0),
      G(MATE2[0], M2)
    ]),
    avaliacao: [
      G(MATE2[0], M2, true),
      G(SAC.atraiDama[0], COMB, true),
      lance(F('Kg1 Pf2 Pg2 Ph2 Ne7 Rd5 kh7 pf7 pg7 pa7 qb2'), M1, ['d5h5']),
      mc('Atrair o rei para uma casa onde há garfo é…', ['Uma atração', 'Um roque'], 0)
    ] });
}
{
  const B = F('Kh1 Pg2 Ph2 Pf2 Qb8 Bc4 kg8 pf7 pg7 ph7 nf8 rc1 ne1');
  aula({ titulo: 'Sacrifício para ganhar material', icone: '💰', ilustra: 'moedas',
    objetivo: 'Entregar uma peça para ganhar outra maior: calcular até o fim e contar o material.',
    atividade: 'Partidas valendo pontos de material: no fim, cada um conta quanto material ganhou com táticas.',
    abertura: 'Dar uma peça e receber duas: bom negócio! Mas só se a conta fechar.',
    teoria: [
      passo(ini, 'Um sacrifício só é bom se, no fim, você **recebe mais** do que deu. Antes de sacrificar, faça a conta!', { pose: 'apresentando', ilustra: 'moedas' }),
      passo(B, 'A torre preta de c1 parece segura, porque o peão de f7 tapa a coluna f. O bispo branco captura em f7 com xeque!', { setas: [amar('c4', 'f7')] }),
      passo(B, 'O rei preto captura o bispo branco... e a dama branca dá xeque em f4, atacando também a torre preta de c1. Garfo!', { animacao: ['c4f7', 'g8f7', 'b8f4'], setas: [verm('f4', 'f7'), verm('f4', 'c1')] }),
      passo(B, 'Sua vez: faça o sacrifício do bispo branco! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'c4f7', acerto: 'O bispo branco abre caminho para o garfo da dama!' } }),
      passo(ini, 'A conta: as brancas deram um bispo (3) e ganharam um peão (1) e uma torre (5). Lucro!', { pose: 'pensativo' }),
      passo(ini, 'Resumo: sacrifique só depois de calcular a resposta forçada do adversário e contar o material no fim.', { pose: 'aprovando' })
    ],
    exercicios: ex('Combinações', [
      G(SAC.bispoF7[1], COMB),
      G(SAC.bispoF7[2], COMB),
      G(SAC.outras[0], COMB),
      mc('As brancas deram um bispo (3) e ganharam uma torre (5). O saldo é…', ['Mais 2 pontos', 'Menos 2 pontos'], 0),
      G(SAC.outras[1], COMB)
    ]),
    avaliacao: [
      G(SAC.outras[2], COMB),
      G(SAC.outras[3], COMB),
      G(SAC.bispoF7[1], COMB, true),
      mc('Antes de sacrificar, você deve…', ['Calcular as respostas e contar o material', 'Jogar rápido'], 0)
    ] });
}
{
  aula({ titulo: 'Caça às combinações', icone: '🏹', ilustra: 'trofeu',
    objetivo: 'Revisar o bimestre: achar combinações misturadas, de mate e de material.',
    atividade: 'Torneio relâmpago da turma. Entre as rodadas, desafio em equipes: cada equipe resolve combinações no tabuleiro grande.',
    abertura: 'Fim do bimestre: caça às combinações!',
    teoria: [
      passo(ini, 'Fim do bimestre: **caça às combinações**! Vale tudo que aprendemos: eliminação, desvio, atração e sacrifício.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'O método: **xeques, capturas, ameaças**. Ache a tática que quase funciona e o sacrifício que a faz funcionar.', { pose: 'pensativo' }),
      passo(F('Kh1 Pg2 Ph2 Pf2 Rc6 Rc1 qf5 kh8 pf7 pg7 ph7'), 'Sua vez: a dama preta guarda c8. Como tirar ela de lá?', { pose: 'curioso', interativo: { lance: 'c6c8', acerto: 'Se a dama preta capturar, a outra torre branca dá mate!' } }),
      passo(ini, 'Resumo: em toda posição, procure. As combinações estão escondidas, esperando quem procura!', { pose: 'aprovando' })
    ],
    exercicios: ex('Caça', [
      G(SAC.outras[4], COMB),
      G(CORREDOR[4], M2),
      G(SAC.damaF8[5], COMB),
      G(MATE2[1], M2),
      G(SAC.bispoF7[0], COMB, true),
      mc('Qual é a ordem para procurar combinações?', ['Peões, cavalos e bispos', 'Xeques, capturas e ameaças'], 1)
    ]),
    avaliacao: [
      G(SAC.damaF8[5], COMB, true),
      G(CORREDOR[5], M2),
      G(SAC.outras[1], COMB, true),
      G(MATE2[1], M2, true)
    ] });
}

// ================================================================ 2º BIMESTRE: mates em 2
{
  const R = F('Kh1 Pg2 Ph2 Pf2 Rc6 Rc1 qf5 kh8 pf7 pg7 ph7');
  aula({ titulo: 'Mate em 2: o método', icone: '🪜', ilustra: 'escada',
    objetivo: 'Resolver o mate em 2: o primeiro lance forte, todas as respostas do adversário e o mate para cada uma.',
    atividade: 'Partidas com o desafio do "dois lances à frente": antes de dar xeque, o aluno diz como o adversário vai responder.',
    abertura: 'Agora o mate em 2 de verdade: com sacrifícios!',
    teoria: [
      passo(ini, 'No **mate em 2**, você joga, o adversário responde **do jeito que quiser**, e você dá mate. O seu primeiro lance precisa funcionar contra **todas** as respostas.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(R, 'O método: 1) liste os xeques; 2) para cada xeque, veja **todas** as respostas; 3) se toda resposta leva ao mate, achou!', { pose: 'pensativo', setas: [amar('c6', 'c8')] }),
      passo(R, 'A torre branca dá xeque em c8. A única resposta é a dama preta capturar... e a outra torre branca recaptura com mate.', { animacao: ['c6c8', 'f5c8', 'c1c8'] }),
      passo(F('Kg1 Pf2 Pg2 Ph3 Rb2 Rb7 qb6 kh8 pf7 pg7 ph7'), 'Sua vez: as torres brancas e a última fileira. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'b7b8', acerto: 'A dama preta precisa capturar, e a outra torre branca dá mate!' } }),
      passo(ini, 'Cuidado com as respostas escondidas: o rei pode fugir, uma peça pode **tapar** o xeque ou **capturar** a sua peça.', { pose: 'atencao' }),
      passo(ini, 'Resumo: primeiro lance forte, todas as respostas, mate em cada uma.', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate em 2', [
      G(CORREDOR[6], M2),
      G(CORREDOR[7], M2),
      G(MATE2[2], M2),
      mc('No mate em 2, o primeiro lance precisa…', ['Funcionar contra todas as respostas', 'Funcionar contra a resposta mais fácil'], 0),
      G(CORREDOR[1], M2, true)
    ]),
    avaliacao: [
      G(CORREDOR[6], M2, true),
      G(MATE2[2], M2, true),
      G(CORREDOR[8], M2),
      mc('Uma peça pode impedir o mate se…', ['Tapar o xeque ou capturar a peça que dá xeque', 'For um peão'], 0)
    ] });
}
{
  const BR = F('Kg1 Pf2 Pg2 Ph2 Rd1 kg8 pf7 pg7 ph7 qa5');
  aula({ titulo: 'O mate do corredor', icone: '🚪', ilustra: 'corredor',
    objetivo: 'Reconhecer o rei preso atrás dos próprios peões e dar o mate na última fileira, mesmo com defensores.',
    atividade: 'Partidas com "alarme do corredor": quem deixar o rei sem casa de fuga e levar mate no corredor explica o erro para a dupla.',
    abertura: 'O rei atrás dos próprios peões está num corredor sem saída!',
    teoria: [
      passo(ini, 'O **mate do corredor**: o rei preto está atrás dos próprios peões, sem casa para fugir. Uma torre ou a dama na última fileira dá mate.', { pose: 'apresentando', ilustra: 'corredor' }),
      passo(BR, 'Aqui, se a torre branca fosse para d8, a dama preta a capturaria: a dama preta defende a última fileira.', { setas: [amar('d1', 'd8'), { de: 'a5', para: 'd8', cor: 'azul' }] }),
      passo(F('Kg1 Pf2 Pg2 Ph3 Rc3 Nh8 ra4 rd4 kg8 pf7 pg7 ph7'), 'Com **duas** peças na fileira, o defensor não dá conta: a torre branca dá xeque em c8, a torre preta tapa em d8... e é capturada com mate.', { animacao: ['c3c8', 'd4d8', 'c8d8'] }),
      passo(F('Kg1 Pf2 Pg3 Ph2 Rb1 Nf1 qd7 kh8 pf7 pg7 ph7'), 'Sua vez: a torre branca entra na última fileira. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'b1b8', acerto: 'A dama preta tapa, e a torre branca captura com mate!' } }),
      passo(ini, 'A defesa do corredor é abrir uma **casa de fuga**: um peão do roque avança uma casa (h3 ou h6).', { pose: 'atencao' }),
      passo(ini, 'Resumo: rei sem casa de fuga + última fileira aberta = mate do corredor.', { pose: 'aprovando' })
    ],
    exercicios: ex('Corredor', [
      G(CORREDOR[9], M2),
      G(CORREDOR[2], M2, true),
      G(CORREDOR[3], M2, true),
      casa(F('Kg1 Pf2 Pg2 Ph2 kg8 pf7 pg7 ph7 rd8'), 'Toque num peão branco que pode abrir uma casa de fuga para o rei branco', ['f2', 'g2', 'h2']),
      G(CORREDOR[4], M2, true)
    ]),
    avaliacao: [
      G(CORREDOR[5], M2, true),
      G(CORREDOR[7], M2, true),
      G(CORREDOR[9], M2, true),
      mc('Para evitar o mate do corredor, você…', ['Abre uma casa de fuga para o rei', 'Avança todos os peões'], 0)
    ] });
}
{
  const S1 = F('Kh1 Pg2 Ph2 Ne5 kh8 rg8 pg7 ph7 qd4'), FI = F('Kg1 Pg2 Ph2 Qc4 Nf7 kg8 rd8 pg7 ph7 pa7 pb7');
  aula({ titulo: 'O mate sufocado', icone: '🐴', ilustra: 'cavalinho',
    objetivo: 'Dar o mate sufocado com o cavalo, e a combinação de Philidor que obriga o rei a ficar preso.',
    atividade: 'Partidas com bônus: quem der um mate com o cavalo ganha um ponto extra na súmula da turma.',
    abertura: 'O rei cercado pelas próprias peças: só o cavalo alcança!',
    teoria: [
      passo(ini, 'O **mate sufocado**: o rei está cercado pelas **próprias** peças, e o cavalo, que pula por cima, dá o mate.', { pose: 'apresentando', ilustra: 'cavalinho' }),
      passo(S1, 'O rei preto em h8 está preso pela torre preta e pelos peões pretos. O cavalo branco salta para f7: mate!', { animacao: ['e5f7'], destaques: cor(['g8', 'g7', 'h7'], 'vermelho') }),
      passo(FI, 'A combinação de **Philidor**: o cavalo branco salta para h6 com xeque duplo, e o rei preto vai para h8.', { animacao: ['f7h6', 'g8h8'] }),
      passo(depoisDe(['f7h6', 'g8h8'], FI), 'Agora a dama branca se sacrifica em g8! A torre preta é obrigada a capturar (o rei não pode, porque o cavalo branco guarda g8)...', { animacao: ['c4g8', 'd8g8'] }),
      passo(depoisDe(['f7h6', 'g8h8', 'c4g8', 'd8g8'], FI), '...e o cavalo branco dá o mate sufocado em f7!', { animacao: ['h6f7'] }),
      passo(FI, 'Sua vez: faça a combinação de Philidor inteira, até o mate! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'f7h6', acerto: 'Xeque duplo! Agora o sacrifício da dama.' } }),
      passo(ini, 'Resumo: rei no canto, cercado pelas próprias peças? Procure o cavalo e o sacrifício que fecha a última casa.', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate sufocado', [
      lance(F('Kg1 Pg2 Ph2 Ng5 kh8 rg8 pg7 ph7 qa5'), M1, ['g5f7']),
      G('Kg1 Pg2 Ph2 Qd5 Nh6 kh8 rf8 pg7 ph7 pa7 | w | d5g8 f8g8 h6f7', M2),
      G('Kh1 Pg2 Ph2 Ne5 kh8 rg8 pg7 ph7 qd4 | w | e5f7', M1, true),
      mc('No mate sufocado, o rei está cercado…', ['Pelas próprias peças', 'Pelas peças do adversário'], 0),
      G('Kg1 Pg2 Ph2 Qd5 Nh6 kh8 rf8 pg7 ph7 pa7 | w | d5g8 f8g8 h6f7', M2, true)
    ]),
    avaliacao: [
      G('Kg1 Pg2 Ph2 Ng5 kh8 rg8 pg7 ph7 qa5 | w | g5f7', M1, true),
      G('Kg1 Pg2 Ph2 Qb3 Nf7 kg8 ra8 pg7 ph7 pa7 pb7 | w | f7h6 g8h8 b3g8 a8g8 h6f7', M3),
      G(MATE2[3], M2),
      mc('Qual peça dá o mate sufocado?', ['O cavalo', 'A torre'], 0)
    ] });
}
{
  const QB = F('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 kg8 rf8 pf7 pg7 ph7 nb8'), QG = F('Kg1 Pf2 Pg2 Ph2 Bb2 Qg4 kg8 rf8 pf7 pg7 ph7');
  aula({ titulo: 'As baterias: dama com bispo, dama com cavalo', icone: '⚡', ilustra: 'raio',
    objetivo: 'Montar a bateria (duas peças na mesma linha) contra h7 e g7 e dar o mate com a dama protegida.',
    atividade: 'Partidas com "caça à bateria": quem montar uma bateria contra o roque adversário avisa a dupla, que precisa defender.',
    abertura: 'Duas peças juntas na mesma linha: uma bateria de ataque!',
    teoria: [
      passo(ini, 'Uma **bateria** são duas peças na mesma linha, uma atrás da outra. A da frente ataca; a de trás protege.', { pose: 'apresentando', ilustra: 'raio' }),
      passo(QB, 'A dama branca e o bispo branco estão na diagonal que vai até h7. A dama branca captura em h7, protegida pelo bispo branco: mate!', { setas: [amar('c2', 'h7')], animacao: ['d3h7'] }),
      passo(QG, 'A bateria também funciona na outra diagonal: o bispo branco de b2 mira g7, e a dama branca captura lá com mate.', { setas: [amar('b2', 'g7')], animacao: ['g4g7'] }),
      passo(F('Kg1 Pf2 Pg2 Ph2 Ng5 Qh5 kg8 rf8 pf7 pg7 ph7'), 'Sua vez: o cavalo branco protege h7. Dê o mate!', { pose: 'curioso', interativo: { lance: 'h5h7', acerto: 'A dama protegida pelo cavalo: mate!' } }),
      passo(ini, 'Por isso o cavalo preto de f6 é tão importante: ele defende h7. Sem ele, o roque fica fraco.', { pose: 'atencao' }),
      passo(ini, 'Resumo: dama na frente, bispo ou cavalo protegendo, alvo em h7 ou g7.', { pose: 'aprovando' })
    ],
    exercicios: ex('Baterias', [
      G('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 kg8 rf8 pf7 pg7 ph7 nb8 | w | d3h7', M1, true),
      G('Kg1 Pf2 Pg2 Ph2 Bb2 Qg4 kg8 rf8 pf7 pg7 ph7 | w | g4g7', M1, true),
      G('Kg1 Pf2 Pg2 Ph2 Ng5 Qh5 kg8 rf8 pf7 pg7 ph7 | w | h5h7', M1, true),
      mc('Numa bateria, a peça de trás…', ['Protege a da frente', 'Fica parada sem função'], 0),
      G(MATE2[4], M2)
    ]),
    avaliacao: [
      G(MATE2[3], M2, true),
      G(MATE2[4], M2, true),
      lance(F('Kg1 Pf2 Pg2 Ph2 Pf6 Qh6 kg8 rf8 pf7 pg6 ph7 pa7'), M1, ['h6g7']),
      mc('Qual peça preta costuma defender h7?', ['O cavalo de f6', 'A torre de a8'], 0)
    ] });
}
{
  const AR = F('Kg1 Pf2 Pg2 Ph2 Nf6 Rb7 kh8 pa7 rd8');
  aula({ titulo: 'Torre e cavalo: os mates árabe e de Anastácia', icone: '🏜️', ilustra: 'mapa',
    objetivo: 'Dar mate com a torre e o cavalo juntos: o cavalo guarda as casas de fuga e a torre dá o golpe.',
    atividade: 'Minipartidas: brancas com rei, torre e cavalo contra rei e peões; quem montar o mate árabe primeiro vence.',
    abertura: 'Torre e cavalo: uma dupla que dá mates bonitos!',
    teoria: [
      passo(ini, 'A torre e o cavalo formam uma dupla de mate: o **cavalo guarda** as casas de fuga, e a **torre dá o xeque**.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(AR, 'O **mate árabe**: o cavalo branco de f6 protege h7 e guarda g8. A torre branca chega em h7: mate!', { setas: [amar('b7', 'h7')], destaques: cor(['g8', 'h7'], 'verde') }),
      passo(AR, 'Sua vez: dê o mate árabe!', { pose: 'curioso', interativo: { lance: 'b7h7', acerto: 'Mate árabe!' } }),
      passo(F('Kg1 Pf2 Pg2 Ph2 Ne7 Rd5 kh7 pf7 pg7 pa7 qb2'), 'O **mate de Anastácia**: o cavalo branco de e7 guarda g8 e g6, e a torre branca dá o mate pela coluna h.', { animacao: ['d5h5'], destaques: cor(['g8', 'g6'], 'verde') }),
      passo(ini, 'Os dois mates aparecem depois de sacrifícios: a dama se entrega para abrir a coluna ou atrair o rei.', { pose: 'atencao' }),
      passo(ini, 'Resumo: cavalo guarda, torre bate. Procure essa dupla perto do rei adversário!', { pose: 'aprovando' })
    ],
    exercicios: ex('Torre e cavalo', [
      G('Kg1 Pf2 Pg2 Ph2 Nf6 Rb7 kh8 pa7 rd8 | w | b7h7', M1, true),
      G('Kg1 Pf2 Pg2 Ph2 Ne7 Rd5 kh7 pf7 pg7 pa7 qb2 | w | d5h5', M1, true),
      G(MATE2[0], M2),
      mc('No mate árabe, o cavalo…', ['Guarda as casas de fuga e protege a torre', 'Dá o xeque'], 0),
      G('Kg1 Pf2 Pg2 Ne7 Qh5 Re3 kh8 pg7 ph7 pf7 pa7 rd8 | w | h5h7 h8h7 e3h3', M2)
    ]),
    avaliacao: [
      G('Kg1 Pf2 Pg2 Ne7 Qh5 Re3 kh8 pg7 ph7 pf7 pa7 rd8 | w | h5h7 h8h7 e3h3', M2, true),
      G(MATE2[0], M2, true),
      lance(F('Kg1 Pf2 Pg2 Ph2 Nf6 Rc7 kh8 pa7 pb6 rd8'), M1, ['c7h7']),
      mc('No mate de Anastácia, a torre dá o mate…', ['Pela coluna h', 'Pela diagonal'], 0)
    ] });
}
{
  const QS = F('Kg1 Pf2 Pg2 Ph2 Qe2 Re1 kg8 pf7 pg7 ph7 re8 qd8');
  aula({ titulo: 'O sacrifício de dama', icone: '👑', ilustra: 'coroa',
    objetivo: 'Entregar a peça mais forte quando ela abre caminho para um mate forçado.',
    atividade: 'Partidas com o "desafio da dama": antes de trocar ou perder a dama, o aluno confere se não existe um mate com o sacrifício.',
    abertura: 'A dama vale 9... mas o mate vale a partida inteira!',
    teoria: [
      passo(ini, 'A dama é a peça mais forte, mas o **mate** vale mais que tudo. Se o sacrifício da dama força o mate, ele é o melhor lance!', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(QS, 'A dama branca captura a torre preta em e8 com xeque. Se a dama preta recapturar, a torre branca dá mate.', { animacao: ['e2e8', 'd8e8', 'e1e8'] }),
      passo(F('Kg1 Pf2 Pg2 Ph2 Qb8 Rd1 kg8 rf8 ne7 pf7 pg7 ph7 pa7'), 'Aqui a dama branca se entrega em f8 para que a torre branca dê mate em d8.', { animacao: ['b8f8', 'g8f8', 'd1d8'] }),
      passo(F('Kg1 Pf2 Pg2 Ph3 Qc5 Bb2 nh6 rf3 kh8 pg7 ph7 rf8 pf7'), 'Sua vez: um sacrifício de dama com mate em 2! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'c5f8', acerto: 'A dama branca se foi, mas o bispo branco dá mate em g7!' } }),
      passo(ini, 'Resumo: não se apegue à dama. Se o sacrifício leva ao mate forçado, entregue!', { pose: 'aprovando' })
    ],
    exercicios: ex('Sacrifício de dama', [
      G(MATE2[5], M2),
      G(MATE2[6], M2),
      G('Kg1 Pf2 Pg2 Ph2 Qe2 Re1 kg8 pf7 pg7 ph7 re8 qd8 | w | e2e8 d8e8 e1e8', M2, true),
      mc('Sacrificar a dama é bom quando…', ['Leva a um mate forçado', 'O adversário está distraído'], 0),
      G(MATE2[5], M2, true)
    ]),
    avaliacao: [
      G(MATE2[6], M2, true),
      G('Kg1 Pg2 Ph2 Qd5 Nh6 kh8 rf8 pg7 ph7 pa7 | w | d5g8 f8g8 h6f7', M2),
      G('Kg1 Pf2 Pg2 Ph2 Qb8 Rd1 kg8 rf8 ne7 pf7 pg7 ph7 pa7 | w | b8f8 g8f8 d1d8', M2, true),
      mc('O mate vale…', ['A partida inteira', '9 pontos, como a dama'], 0)
    ] });
}
{
  const BO = F('Kg1 Pf2 Pg2 Ph2 Qf3 Be2 Bf4 kc8 rd8 nd7 pa7 pb7 pc6 pf7 pg7 ph7 rh8');
  const BB = F('Kg1 Pg2 Ph2 Ba5 Bc4 kh8 ph7 pa7 ra8');
  aula({ titulo: 'Os dois bispos: o mate de Boden', icone: '✨', ilustra: 'estrela',
    objetivo: 'Dar mate com os dois bispos cruzando as diagonais, e o sacrifício que abre o caminho (mate de Boden).',
    atividade: 'Partidas com o par de bispos: quem ainda tiver os dois bispos no meio da partida tenta usar as diagonais contra o rei adversário.',
    abertura: 'Dois bispos, duas diagonais, um X que prende o rei!',
    teoria: [
      passo(ini, 'Os **dois bispos** juntos cobrem as casas claras e as escuras. Cruzando as diagonais, eles fazem um **X** que prende o rei.', { pose: 'apresentando', ilustra: 'estrela' }),
      passo(BB, 'O bispo branco de c4 guarda g8. O outro bispo branco vai para c3 e dá mate pela grande diagonal.', { setas: [{ de: 'c4', para: 'g8', cor: 'verde' }], animacao: ['a5c3'] }),
      passo(BO, 'O mate de **Boden**: o rei preto rocou do lado da dama. A dama branca se sacrifica em c6, com xeque!', { animacao: ['f3c6', 'b7c6'] }),
      passo(depoisDe(['f3c6', 'b7c6'], BO), 'O peão preto capturou e abriu a diagonal: o bispo branco vai para a6, e é mate. Os dois bispos fazem o X!', { animacao: ['e2a6'], setas: [{ de: 'f4', para: 'b8', cor: 'verde' }] }),
      passo(BO, 'Sua vez: faça o mate de Boden! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'f3c6', acerto: 'Sacrifício! Agora o bispo branco dá o mate.' } }),
      passo(ini, 'Resumo: dois bispos em diagonais cruzadas prendem o rei. Às vezes um sacrifício abre a diagonal que falta.', { pose: 'aprovando' })
    ],
    exercicios: ex('Os dois bispos', [
      lance(depoisDe(['c3f6', 'g7f6'], F(ESP('Kg1 Pf2 Pg2 Ph2 Qf3 Be2 Bf4 kc8 rd8 nd7 pa7 pb7 pc6 pf7 pg7 ph7 rh8'))), M1, ['d2h6']),
      G('Kg1 Pg2 Ph2 Ba5 Bc4 kh8 ph7 pa7 ra8 | w | a5c3', M1, true),
      mc('Os dois bispos juntos cobrem…', ['Só as casas claras', 'As casas claras e as escuras'], 1),
      G(MATE2[1], M2)
    ]),
    avaliacao: [
      G('Kg1 Pf2 Pg2 Ph2 Qf3 Be2 Bf4 kc8 rd8 nd7 pa7 pb7 pc6 pf7 pg7 ph7 rh8 | w | f3c6 b7c6 e2a6', M2, true),
      G(MATE2[1], M2, true),
      G(MATE2[3], M2, true),
      mc('No mate de Boden, o sacrifício da dama serve para…', ['Abrir a diagonal para o bispo', 'Trocar as damas'], 0)
    ] });
}
{
  const GRECO = 'Kg1 Pg2 Ph2 Bc4 Ra3 kh8 pg7 pa7 pb7 rb8 | w | a3h3',
    DAMIANO = 'Kb1 Pa2 Pb2 Qh1 Pg6 kg8 rf8 pf7 pa7 pb7 | w | h1h7',
    DRAGONA = 'Kg1 Pg2 Ph2 Qb3 ke8 rd8 rf8 pa7 pb7 pg7 ph7 | w | b3e6',
    LOLLI = 'Kg1 Pf6 Qe3 Pg2 Ph2 Pf2 kg8 rf8 pf7 pg6 ph7 pa7 pb7 ra8 | w | e3h6 a8b8 h6g7';
  const pos = l => F(l.split('|')[0].trim()), lan = l => l.split('|')[2].trim().split(/\s+/);
  aula({ titulo: 'Festival de mates em 2 e os mates clássicos', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar o bimestre (corredor, sufocado, baterias, sacrifício de dama, dois bispos) e conhecer quatro mates clássicos com nome: Greco, Damiano, dragona e Lolli.',
    atividade: 'Festival em estações: cada mesa tem um mate (os do bimestre e os quatro clássicos); as duplas passam por todas e depois jogam partidas.',
    abertura: 'Fim do bimestre: festival de mates em 2, com quatro mates clássicos novos!',
    teoria: [
      passo(ini, 'Fim do bimestre: **festival de mates em 2**! E hoje entram quatro mates clássicos com nome: **Greco**, **Damiano**, **dragona** e **Lolli**.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(pos(GRECO), 'Mate de **Greco**: o bispo branco tira a casa g8 do rei preto, e a torre branca fecha a coluna h.', { destaques: cor(['g8'], 'vermelho'), animacao: lan(GRECO) }),
      passo(pos(DAMIANO), 'Mate de **Damiano**: o peão branco de g6 protege a dama branca em h7, colada no rei preto.', { animacao: lan(DAMIANO) }),
      passo(pos(DRAGONA), 'Mate da **dragona**: o rei preto fica preso entre as próprias torres, como as dragonas no ombro de um uniforme.', { animacao: lan(DRAGONA) }),
      passo(pos(LOLLI), 'Mate de **Lolli**: o peão branco de f6 protege a dama branca em g7. Sua vez: mate em 2!', { pose: 'curioso', interativo: { lance: 'e3h6', acerto: 'A dama ameaça g7, e as pretas não conseguem defender!' } }),
      passo(ini, 'Lembre o método: o primeiro lance forte, **todas** as respostas, o mate para cada uma.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: quem conhece os padrões acha o mate mais rápido. Bom festival!', { pose: 'aprovando' })
    ],
    exercicios: ex('Festival', [
      G(GRECO, M1, true),
      G(DAMIANO, M1, true),
      G(DRAGONA, M1, true),
      G('Kg1 Pg2 Ph2 Pf2 Qd2 Pf6 kg8 rf8 pf7 pg6 ph7 pa7 pb7 ra8 nb8 | w | d2h6 g6g5 h6g7', M2),
      G(CORREDOR[8], M2, true),
      mc('No mate de Lolli, quem protege a dama branca em g7?', ['O peão branco de f6', 'O rei branco', 'Ninguém'], 0)
    ]),
    avaliacao: [
      G(LOLLI, M2, true),
      G(MATE2[5], M2, true),
      G('Kg1 Pf2 Pg2 Ph2 Qf3 Be2 Bf4 kc8 rd8 nd7 pa7 pb7 pc6 pf7 pg7 ph7 rh8 | w | f3c6 b7c6 e2a6', M2),
      mc('No mate da dragona, o que prende o rei preto?', ['As próprias peças pretas, dos dois lados', 'Os peões brancos'], 0)
    ] });
}

module.exports = A.concat(require('./6ano-b'));
