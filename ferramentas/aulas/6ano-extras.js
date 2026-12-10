// 6º ano, aulas extras prontas (fora das 32 do ano): temas a mais para aprofundar.
// As posições marcadas "Lichess" vêm do banco de puzzles do Lichess (lichess.org/training,
// domínio público, CC0): partidas reais, conferidas aqui pelo Stockfish (confere-stockfish.js).
'use strict';
const { F, passo, cor, mc, lance } = require('./base');

const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const ACHE = 'Ache a tática das brancas', M2 = 'Dê xeque-mate em 2 lances';

const A = [];
{
  const RX = F('Kg1 Qc1 Rd8 Pf2 Pg2 Ph2 kg7 pf7 pg6 ph7 qd2 rd5');
  const IN = '4r2n/6RP/8/8/4k1K1/8/8/8 w - - 0 1';                       // Lichess eAHH6
  A.push({ titulo: 'Raio-X e interferência', icone: '🩻', ilustra: 'raio',
    objetivo: 'Conhecer duas táticas de linha: o raio-X (a peça defende ou ataca através de uma peça do adversário) e a interferência (uma peça entra no meio da linha de defesa do adversário).',
    atividade: 'Caça em duplas: em cada partida, procurem linhas (colunas, fileiras e diagonais) com duas peças. Tem raio-X? Dá para entrar no meio da linha de defesa?',
    abertura: 'Hoje são duas táticas de linha: o raio-X e a interferência.',
    teoria: [
      passo(ini, 'Duas táticas de **linha**: o **raio-X** e a **interferência**. As duas acontecem em colunas, fileiras e diagonais.', { pose: 'apresentando', ilustra: 'raio' }),
      passo(RX, '**Raio-X**: a torre branca de d8 enxerga d2 **através** da torre preta de d5, como num raio-X.', { pose: 'pensativo', destaques: [...cor(['d8'], 'amarelo'), ...cor(['d5'], 'azul'), ...cor(['d2'], 'vermelho')] }),
      passo(RX, 'A dama branca captura a dama preta. A torre preta recaptura, sai do caminho… e a torre branca de d8 captura de volta!', { animacao: ['c1d2', 'd5d2', 'd8d2'] }),
      passo(F('Kg1 Ph3 Pa2 Pb2 Pg2 Rd1 Qa8 kg8 pf7 pg7 ph7 pc5 qd8 rd4'), 'Sua vez: a torre branca de d1 enxerga d8 através da torre preta. Mate em 2!', { pose: 'curioso', interativo: { lance: 'a8d8', acerto: 'A torre preta recaptura e a torre branca dá o mate em d8!' } }),
      passo(IN, '**Interferência**: a torre preta de e8 defende o cavalo preto de h8 pela 8ª fileira.', { destaques: [...cor(['e8'], 'azul'), ...cor(['h8'], 'vermelho'), ...cor(['g8'], 'amarelo')] }),
      passo(IN, 'A torre branca entra em g8, no meio do caminho. Se a torre preta capturar, o peão branco captura e vira dama. Se não capturar, a torre branca captura o cavalo!', { animacao: ['g7g8', 'e8e7', 'g8h8'] }),
      passo('r2n4/2RP4/p2k4/3p4/5PP1/2P5/P7/4K3 w - - 0 1', 'Sua vez: a torre preta de a8 defende o cavalo preto de d8. Ponha a torre branca no meio do caminho!', { pose: 'curioso', interativo: { lance: 'c7c8', acerto: 'Interferência! O cavalo preto perdeu o defensor.' } }),  // Lichess JqWak
      passo(ini, 'Resumo: **raio-X** é ver através de uma peça; **interferência** é cortar a linha de defesa do adversário.', { pose: 'aprovando' })
    ],
    exercicios: ex('Raio-X e interferência', [
      lance('r2n1k2/PR3p1p/2p3p1/2Pp2P1/3P3P/4KP2/8/8 w - - 0 1', ACHE, ['b7b8']),          // Lichess BISMg
      lance(F('Kc1 Qb4 Bh2 Pa2 Pb2 kg8 qd6 bg3 pf7 pg7 ph7'), ACHE, ['b4d6']),
      lance('2Qq3k/6pp/8/4p3/3r4/6K1/PP5P/3R4 w - - 0 1', M2, ['c8d8', 'd4d8', 'd1d8']),     // Lichess 4Pc3C
      lance('r4n1k/4RP1p/8/6P1/p5KP/8/P7/8 w - - 0 1', ACHE, ['e7e8']),                       // Lichess 5OGEr
      lance(F('Kb1 Qf1 Re8 Pc2 Pb2 Pa2 kb7 pc7 pb6 pa7 qe2 re5'), ACHE, ['f1e2']),
      mc('Na interferência, a peça branca…', ['Entra no meio da linha entre a peça preta e a peça que ela defende', 'Captura o rei preto', 'Volta para a casa de saída'], 0)
    ]),
    avaliacao: [
      lance('r2r4/2RP1pp1/4pk1p/8/8/5P2/5PKP/2R5 w - - 0 1', ACHE, ['c7c8']),                // Lichess KCaKF
      lance('2Rr3k/p2r2pp/6p1/8/8/4PP2/P7/3R1K2 w - - 0 1', M2, ['c8d8', 'd7d8', 'd1d8']),    // Lichess 2f5PZ
      lance(F('Kf1 Qg4 Ba2 Ph2 Pg2 kb8 qe6 bb3 pc7 pb7 pa7'), ACHE, ['g4e6']),
      mc('No raio-X, a peça…', ['Ataca ou defende através de uma peça do adversário', 'Pula por cima das peças, como o cavalo'], 0)
    ] });
}
module.exports = A;
