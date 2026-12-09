// 7º ano, aulas 17 a 32: as defesas contra 1.e4 (Siciliana, Francesa, Caro-Kann, Escandinava) e o
// Gambito da Dama, com 1.d4 e as armadilhas famosas. As armadilhas foram conferidas com o Stockfish.
'use strict';
const { X, depoisDe, passo, mc, casa, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance';
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
const verd = (de, para) => ({ de, para, cor: 'verde' });
const azul = (de, para) => ({ de, para, cor: 'azul' });
const CENTRO = ['d4', 'd5', 'e4', 'e5'];
function U(s, de) {
  let pos = X.deFEN(de && de !== ini ? de : X.INICIO);
  return s.trim().split(/\s+/).map(t => {
    const l = X.deSAN(pos, t);
    if (!l) throw new Error('lance ilegal ou ambíguo: ' + t + ' em "' + s + '"');
    pos = X.joga(pos, l);
    return X.uci(l);
  });
}
const P = s => (s ? depoisDe(U(s)) : ini);
const J = (antes, s, pergunta, dica, explicacao) => lance(P(antes), pergunta, U(s, P(antes)), dica, explicacao);
const anima = (antes, s) => U(s, P(antes));

// ================================================================ 3º BIMESTRE: contra 1.e4
const SA = 'e4 c5 Nf3 d6 d4 cxd4 Nxd4', SN = SA + ' Nf6 Nc3';
{
  aula({ titulo: 'A Defesa Siciliana', icone: '🌋', ilustra: 'raio',
    objetivo: 'Conhecer a Siciliana (1.e4 c5): as pretas lutam por d4 com o peão c, trocam um peão da ala por um peão central e ganham a coluna c.',
    atividade: 'Partidas com 1.e4 c5. As pretas tentam trocar o peão c pelo peão d branco; depois da partida, os dois contam os peões centrais de cada lado.',
    abertura: 'A resposta mais jogada contra 1.e4 nos torneios: a Siciliana!',
    teoria: [
      passo(ini, 'A **Siciliana**: 1.e4 c5. É a defesa mais jogada contra 1.e4. O peão preto de c5 vigia a casa d4.', { pose: 'apresentando', ilustra: 'raio', animacao: ['e2e4', 'c7c5'] }),
      passo(P('e4 c5'), 'Diferente de 1...e5, a posição não fica simétrica: as pretas jogam pela ala da dama e as brancas pela ala do rei.', { setas: [verm('c5', 'd4'), verm('e4', 'd5')] }),
      passo(P('e4 c5 Nf3 d6 d4'), 'Sua vez: capture o peão branco de d4 com o peão preto!', { pose: 'curioso', interativo: { lance: 'c5d4', acerto: 'Troca de um peão da ala por um peão do centro!' } }),
      passo(P(SA), 'Depois da troca, as pretas têm dois peões centrais (d e e) contra um das brancas. E a coluna c ficou aberta para a torre preta.', { destaques: [{ casas: ['d6', 'e7'], cor: 'verde' }, { casas: ['e4'], cor: 'azul' }, { casas: ['c8', 'c7', 'c6', 'c5', 'c4', 'c3', 'c2'], cor: 'amarelo' }] }),
      passo(P(SA), 'As brancas ganham tempo e espaço: as peças brancas saem rápido. É uma luta de ataque contra ataque.', { animacao: anima(SA, 'Nf6 Nc3') }),
      passo(ini, 'Resumo: Siciliana é 1.e4 c5. As pretas trocam o peão c pelo peão d e jogam pela coluna c.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Siciliana', [
      J('e4', 'c5', 'Jogue o lance da Siciliana com as pretas'),
      J('e4 c5 Nf3 Nc6 d4', 'cxd4', 'Capture o peão branco de d4 com o peão preto'),
      mc('Na Siciliana aberta, as pretas trocam o peão c pelo peão…', ['d das brancas', 'h das brancas'], 0),
      casa(P(SN + ' a6'), 'Toque no peão branco que o cavalo preto de f6 ataca', ['e4']),
      mc('Quantos peões centrais (nas colunas d e e) as pretas têm?', ['1', '2', '3'], 1, null, { fen: P(SA + ' a6') })
    ]),
    avaliacao: [
      J('e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', 'Nf6', 'Jogue o cavalo preto que ataca o peão branco de e4'),
      mc('A Siciliana começa com…', ['1.e4 c5', '1.e4 e5', '1.d4 d5'], 0),
      mc('Depois da troca em d4, qual coluna fica boa para a torre preta?', ['A coluna c', 'A coluna h'], 0),
      lance(ini, 'Jogue a Siciliana aberta com as brancas: e4, Cf3, d4 e Cxd4 (eu respondo pelas pretas)', U(SA))
    ] });
}
{
  const DR = P(SN + ' g6 Be3 Bg7 f3 O-O Qd2 Nc6');
  aula({ titulo: 'Siciliana aberta: Najdorf e Dragão', icone: '🐉', ilustra: 'foguete',
    objetivo: 'Conhecer as variantes principais da Siciliana aberta (Najdorf e Dragão) e o plano de roques opostos: cada lado ataca o rei do outro.',
    atividade: 'Partidas começando na Siciliana aberta (até 5.Cc3). As pretas escolhem: Najdorf (5...a6) ou Dragão (5...g6).',
    abertura: 'Najdorf e Dragão: duas variantes famosas e cheias de ataque!',
    teoria: [
      passo(P(SA + ' Nf6'), 'Sua vez: desenvolva o cavalo branco de b1 para c3, defendendo o peão de e4!', { pose: 'curioso', interativo: { lance: 'b1c3', acerto: 'Esta é a posição básica da Siciliana aberta.' } }),
      passo(P(SN), 'Agora as pretas escolhem. A **Najdorf** (5...a6) prepara ...e5 e ...b5. Era a preferida de Fischer e de Kasparov.', { pose: 'apresentando', setas: [amar('a7', 'a6'), azul('e7', 'e5'), azul('b7', 'b5')] }),
      passo(P(SN), 'O **Dragão** (5...g6): o bispo preto vai para g7 e mira a diagonal longa, até o rei branco.', { animacao: anima(SN, 'g6 Be3 Bg7'), setas: [verm('g7', 'b2')] }),
      passo(DR, 'O plano das brancas no Dragão: roque grande e ataque com os peões da ala do rei (h4, h5, g4).', { setas: [amar('e1', 'c1'), verm('h2', 'h5'), verm('g2', 'g4')] }),
      passo(DR, 'O plano das pretas: torre na coluna c e ataque com os peões da ala da dama, contra o rei branco.', { setas: [verm('b7', 'b5'), verm('a7', 'a5')], destaques: [{ casas: ['c8'], cor: 'azul' }] }),
      passo(ini, 'Resumo: com roques opostos, é uma corrida. Quem abre o rei adversário primeiro costuma vencer.', { pose: 'aprovando', ilustra: 'corrida' })
    ],
    exercicios: ex('Najdorf e Dragão', [
      J(SN + ' g6 Be3', 'Bg7', 'Jogue o lance do Dragão: o bispo preto para g7'),
      mc('Na Variante do Dragão, o bispo preto fica em…', ['g7', 'b4'], 0),
      mc('Na Najdorf, as pretas jogam…', ['5...a6', '5...h5'], 0),
      J(SN + ' g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7', 'O-O-O', 'Faça o roque grande com as brancas'),
      casa(P(SN + ' a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 Nbd7 g4'), 'Toque na casa onde o rei branco fica depois do roque grande', ['c1'])
    ]),
    avaliacao: [
      J(SN + ' a6 Be3', 'e5', 'Avance o peão preto para e5, atacando o cavalo branco'),
      mc('Quando os reis rocam em lados opostos…', ['Os dois atacam com os peões contra o rei do outro', 'A partida acaba empatada'], 0),
      J(SN + ' a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O', 'O-O-O', 'Faça o roque grande com as brancas'),
      mc('Qual campeão mundial adorava a Najdorf?', ['Bobby Fischer', 'Nenhum'], 0)
    ] });
}
{
  const MO = P('e4 c5 d4 cxd4 c3'), SI = P('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3');
  aula({ titulo: 'Siciliana: o Gambito Smith-Morra e as armadilhas', icone: '🪤', ilustra: 'alarme',
    objetivo: 'Conhecer o Gambito Smith-Morra (as brancas dão um peão por desenvolvimento) e as armadilhas mais famosas da Siciliana.',
    atividade: 'Partidas com o Smith-Morra (1.e4 c5 2.d4 cxd4 3.c3). As brancas aceitam ficar com um peão a menos e tentam atacar rápido.',
    abertura: 'Um gambito contra a Siciliana... e armadilhas para os dois lados!',
    teoria: [
      passo(P('e4 c5 d4 cxd4'), 'O **Gambito Smith-Morra**: as brancas dão o peão de c3 para abrir linhas e desenvolver rápido.', { pose: 'apresentando', ilustra: 'alarme', animacao: anima('e4 c5 d4 cxd4', 'c3 dxc3 Nxc3') }),
      passo(P('e4 c5 d4 cxd4 c3 dxc3 Nxc3'), 'Em troca do peão, as peças brancas saem rápido, e as colunas c e d ficam abertas para as torres brancas.', { setas: [verd('g1', 'f3'), verd('d1', 'd7')], destaques: [{ casas: ['c4'], cor: 'verde' }] }),
      passo(SI, 'A **Armadilha Siberiana**: as brancas atacaram o cavalo preto com h3. Mas há um lance que ganha a partida...', { setas: [verm('h3', 'g4')] }),
      passo(SI, 'Sua vez: ache o lance das pretas!', { pose: 'curioso', interativo: { lance: 'c6d4', acerto: 'O cavalo preto ataca a dama branca, e se o peão pega em g4, vem a dama preta em h2: mate!' } }),
      passo(P(SN + ' g6 Be3 Ng4 Bb5+'), 'No Dragão, cuidado com ...Cg4 cedo: o bispo branco dá xeque em b5, e depois do bloqueio a dama branca captura o cavalo preto.', { animacao: anima(SN + ' g6 Be3 Ng4 Bb5+', 'Bd7 Qxg4') }),
      passo(ini, 'Resumo: um gambito dá tempo e colunas abertas; e nas armadilhas, o segredo é ver os xeques e as ameaças de mate.', { pose: 'aprovando' })
    ],
    exercicios: ex('Smith-Morra e armadilhas', [
      J('e4 c5 d4 cxd4 c3 dxc3', 'Nxc3', 'Recupere o peão: pegue em c3 com o cavalo branco'),
      J(SN + ' g6 Be3 Ng4', 'Bb5+', 'Ache o lance forte das brancas'),
      J('e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bc4 Nf6 e5 dxe5', 'Bxf7+', 'Ache a tática das brancas'),
      J('e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 e5 Ne4', 'Qg4', 'Ache o lance forte das brancas'),
      mc('No Smith-Morra, as brancas dão um peão para…', ['Ganhar tempo e abrir colunas para as torres', 'Trocar as damas'], 0)
    ]),
    avaliacao: [
      J('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6 e5 dxe5', 'Qxd8+', 'Troque as damas com xeque'),
      J('e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bc4 Nf6', 'e5', 'Avance o peão branco para e5 e ataque o cavalo preto'),
      mc('Na Armadilha Siberiana, o cavalo preto em d4 ameaça…', ['A dama branca, e o mate em h2', 'Só um peão'], 0),
      mc('Gambito Smith-Morra: 1.e4 c5 2.d4 cxd4 3…', ['c3', 'Cf3', 'Dxd4'], 0)
    ] });
}
{
  const AL = P('e4 c5 c3');
  aula({ titulo: 'Siciliana Alapin: 2.c3', icone: '🧱', ilustra: 'muro',
    objetivo: 'Conhecer a Alapin (2.c3), um jeito simples de jogar contra a Siciliana: as brancas preparam d4 para ter dois peões no centro.',
    atividade: 'Partidas com 1.e4 c5 2.c3. As brancas tentam montar o centro com d4; as pretas escolhem 2...d5 ou 2...Cf6.',
    abertura: 'Uma arma simples contra a Siciliana: a Alapin!',
    teoria: [
      passo(P('e4 c5'), 'A **Alapin**: 2.c3. As brancas preparam d4. Se as pretas trocam, as brancas recapturam com o peão e ficam com dois peões no centro.', { pose: 'apresentando', ilustra: 'muro', animacao: ['c2c3'], setas: [amar('d2', 'd4')] }),
      passo(AL, 'Resposta 1: 2...d5. As pretas atacam e4 na hora; depois da troca, a dama preta recaptura em d5.', { animacao: anima('e4 c5 c3', 'd5 exd5 Qxd5 d4') }),
      passo(AL, 'Resposta 2: 2...Cf6. O cavalo preto ataca e4. As brancas avançam o peão e o cavalo preto vai para d5.', { animacao: anima('e4 c5 c3', 'Nf6 e5 Nd5 d4 cxd4 cxd4') }),
      passo(P('e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4'), 'Agora as brancas têm dois peões no centro, d4 e e5, e as pretas atacam esses peões com as peças.', { destaques: [{ casas: ['d4', 'e5'], cor: 'amarelo' }], setas: [verm('b8', 'c6'), verm('d7', 'd6')] }),
      passo(P('e4 c5 c3 d5 exd5 Qxd5 d4'), 'Sua vez: desenvolva o cavalo preto atacando o peão branco de d4!', { pose: 'curioso', interativo: { lance: 'b8c6', acerto: 'Pressão em d4!' } }),
      passo(ini, 'Resumo: na Alapin, c3 prepara d4. As pretas respondem com ...d5 ou ...Cf6, atacando o centro.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Alapin', [
      J('e4 c5 c3 d5 exd5 Qxd5', 'd4', 'Avance o peão branco para d4'),
      J('e4 c5 c3 Nf6 e5', 'Nd5', 'Fuja com o cavalo preto para d5'),
      mc('Na Alapin, para que serve 2.c3?', ['Preparar d4 e ter dois peões no centro', 'Atacar o rei preto'], 0),
      J('e4 c5 c3 d5', 'exd5', 'Capture o peão preto de d5'),
      mc('Qual é esta abertura?', ['Siciliana Alapin', 'Francesa', 'Gambito da Dama'], 0, null, { fen: P('e4 c5 c3 Nf6') })
    ]),
    avaliacao: [
      J('e4 c5 c3 d5 exd5', 'Qxd5', 'Capture o peão branco de d5 com a dama preta'),
      J('e4 c5 c3 Nf6 e5 Nd5', 'd4', 'Avance o peão branco para d4'),
      mc('Na Alapin, se as pretas trocam em d4, as brancas recapturam com…', ['O peão de c3', 'O rei'], 0),
      mc('Contra 2.c3, uma boa resposta das pretas é…', ['2...d5', '2...h5'], 0)
    ] });
}
{
  const FR = P('e4 e6 d4 d5'), AV = P('e4 e6 d4 d5 e5'), MB = P('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4');
  aula({ titulo: 'A Defesa Francesa', icone: '🇫🇷', ilustra: 'muro',
    objetivo: 'Conhecer a Francesa (1.e4 e6 2.d4 d5): a corrente de peões, o ataque à base da corrente com ...c5 e o bispo preto de c8, que fica preso.',
    atividade: 'Partidas com 1.e4 e6 2.d4 d5. Depois de cada partida, os dois apontam a corrente de peões e a base dela.',
    abertura: 'Uma defesa sólida como um muro: a Francesa!',
    teoria: [
      passo(ini, 'A **Francesa**: 1.e4 e6 e depois 2...d5. As pretas atacam e4 com o peão de d5, defendido pelo peão de e6.', { pose: 'apresentando', ilustra: 'muro', animacao: U('e4 e6 d4 d5') }),
      passo(FR, 'Se as brancas avançam o peão para e5, forma-se uma **corrente de peões**: d4 defende e5.', { animacao: anima('e4 e6 d4 d5', 'e5'), setas: [verd('d4', 'e5')] }),
      passo(AV, 'Sua vez: ataque a corrente branca pela base: avance o peão preto para c5!', { pose: 'curioso', interativo: { lance: 'c7c5', acerto: 'A base da corrente é d4. Quem ataca a base enfraquece a corrente toda!' } }),
      passo(P('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3'), 'Mais pressão em d4: o cavalo preto e a dama preta em b6. As brancas defendem com c3 e o cavalo branco.', { animacao: anima('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3', 'Qb6'), setas: [verm('c6', 'd4'), verm('c5', 'd4')] }),
      passo(AV, 'O problema da Francesa: o bispo preto de c8 fica preso atrás dos peões de e6 e d5.', { destaques: [{ casas: ['c8'], cor: 'vermelho' }, { casas: ['e6', 'd5'], cor: 'amarelo' }] }),
      passo(MB, 'Uma armadilha: se o cavalo preto pega o peão de d4, o bispo branco dá xeque em b5 e descobre a dama branca contra a dama preta.', { animacao: anima('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4', 'Nxd4 Nxd4 Qxd4 Bb5+'), setas: [verm('d1', 'd4')] }),
      passo(ini, 'Resumo: na Francesa, ataque a base da corrente (d4) com ...c5, e cuide do bispo de c8.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Francesa', [
      J('e4 e6 d4', 'd5', 'Avance o peão preto para d5, atacando o peão branco de e4'),
      casa(P('e4 e6 d4 d5 e5 c5 c3'), 'Toque no peão branco da base da corrente', ['d4']),
      J('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4', 'Nc3', 'Desenvolva o cavalo branco de b1 para c3, sem pegar nada'),
      J('e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7', 'Qg4', 'Ataque o peão preto de g7 com a dama branca'),
      mc('Na Francesa, qual bispo preto costuma ficar preso atrás dos peões?', ['O de c8', 'O de f8'], 0)
    ]),
    avaliacao: [
      J('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4', 'Bb5+', 'Ache a tática das brancas'),
      mc('Qual é esta abertura?', ['Francesa', 'Caro-Kann', 'Siciliana'], 0, null, { fen: P('e4 e6 d4 d5 Nc3 Nf6') }),
      J('e4 e6 d4 d5 e5 c5 Nf3', 'Nc6', 'Desenvolva o cavalo preto atacando o peão branco de d4'),
      mc('Numa corrente de peões, o melhor ponto para atacar é…', ['A base', 'A ponta'], 0)
    ] });
}
{
  const CK = P('e4 c6 d4 d5'), TR = P('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6');
  aula({ titulo: 'A Caro-Kann', icone: '🏔️', ilustra: 'escudo',
    objetivo: 'Conhecer a Caro-Kann (1.e4 c6 2.d4 d5): como a Francesa, mas o bispo preto de c8 sai antes de ...e6. E duas armadilhas famosas.',
    atividade: 'Partidas com 1.e4 c6. Com as pretas, o objetivo é tirar o bispo de c8 (para f5 ou g4) antes de jogar ...e6.',
    abertura: 'A Caro-Kann: a defesa dos jogadores pacientes!',
    teoria: [
      passo(ini, 'A **Caro-Kann**: 1.e4 c6 e depois 2...d5. O peão preto de c6 defende d5.', { pose: 'apresentando', ilustra: 'escudo', animacao: U('e4 c6 d4 d5') }),
      passo(CK, 'A vantagem sobre a Francesa: o bispo preto de c8 tem caminho livre, porque o peão de e7 ainda não saiu.', { destaques: [{ casas: ['f5', 'g4'], cor: 'verde' }] }),
      passo(P('e4 c6 d4 d5 Nc3 dxe4 Nxe4'), 'Sua vez: leve o bispo preto até f5, atacando o cavalo branco!', { pose: 'curioso', interativo: { lance: 'c8f5', acerto: 'O bispo saiu antes de ...e6. É a Caro-Kann clássica!' } }),
      passo(TR, 'Uma armadilha famosa: o cavalo preto de d7 tapou o peão de e7, e a dama branca está na coluna e. Um cavalo branco dá mate!', { animacao: anima('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6', 'Nd6#') }),
      passo(P('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Bc4 Ngf6 Ng5 e6 Qe2'), 'Outra: o cavalo branco em g5 mira f7 e e6. Se as pretas jogam ...h6 sem cuidado, vem o sacrifício em f7.', { setas: [verm('g5', 'f7'), verm('e2', 'e6')] }),
      passo(ini, 'Resumo: na Caro-Kann, primeiro o bispo de c8 sai, depois ...e6. E cuidado com a coluna e quando o rei ainda está no centro.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Caro-Kann', [
      J('e4 c6 d4', 'd5', 'Avance o peão preto para d5'),
      J('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Bc4 Ngf6 Ng5 e6 Qe2 h6', 'Nxf7', 'Ache o sacrifício das brancas'),
      J('e4 c6 d4 d5 e5', 'Bf5', 'Leve o bispo preto até f5 antes de jogar ...e6'),
      mc('Na Caro-Kann, as pretas tiram o bispo de c8 antes de ...e6 porque…', ['Depois de ...e6 o bispo ficaria preso', 'O bispo de c8 não tem valor'], 0),
      mc('Qual é esta abertura?', ['Caro-Kann', 'Francesa', 'Escandinava'], 0, null, { fen: P('e4 c6 Nc3 d5') })
    ]),
    avaliacao: [
      J('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 h6 Qe2 Ngf6', 'Nd6#', M1),
      J('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5', 'Ng3', 'Ataque o bispo preto com o cavalo branco, levando-o para g3'),
      mc('A Caro-Kann começa com…', ['1.e4 c6', '1.e4 e6', '1.d4 c6'], 0),
      mc('Na armadilha do mate em d6, o que tapava o rei preto?', ['O cavalo preto de d7, que fechou a saída', 'A dama preta'], 0)
    ] });
}
{
  const SC = P('e4 d5 exd5 Qxd5');
  aula({ titulo: 'A Escandinava', icone: '🛶', ilustra: 'corre',
    objetivo: 'Conhecer a Escandinava (1.e4 d5): as pretas atacam e4 no primeiro lance, a dama preta sai cedo e as brancas ganham tempo atacando a dama.',
    atividade: 'Partidas com 1.e4 d5. Com as brancas, o objetivo é atacar a dama preta enquanto desenvolve; com as pretas, levar a dama para um lugar seguro (a5 ou d6) e desenvolver.',
    abertura: 'Uma abertura que ataca no primeiro lance: a Escandinava!',
    teoria: [
      passo(ini, 'A **Escandinava**: 1.e4 d5. As pretas atacam o peão de e4 logo no primeiro lance.', { pose: 'apresentando', ilustra: 'corre', animacao: ['e2e4', 'd7d5'], setas: [verm('d5', 'e4')] }),
      passo(P('e4 d5'), 'As brancas capturam, e a dama preta recaptura. A dama preta saiu cedo... e vai ser atacada.', { animacao: anima('e4 d5', 'exd5 Qxd5') }),
      passo(SC, 'Sua vez: desenvolva o cavalo branco atacando a dama preta!', { pose: 'curioso', interativo: { lance: 'b1c3', acerto: 'Desenvolvimento com ganho de tempo!' } }),
      passo(P('e4 d5 exd5 Qxd5 Nc3'), 'A dama preta vai para a5, d6 ou d8. Em a5, ela crava o cavalo branco de c3.', { destaques: [{ casas: ['a5', 'd6', 'd8'], cor: 'azul' }] }),
      passo(P('e4 d5'), 'Outro jeito: 2...Cf6. As pretas recapturam o peão depois com o cavalo, sem tirar a dama.', { animacao: anima('e4 d5', 'exd5 Nf6 d4 Nxd5') }),
      passo(ini, 'Resumo: na Escandinava, as brancas ganham tempo atacando a dama; as pretas precisam desenvolver rápido.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Escandinava', [
      mc('Depois de 1.e4 d5, o que as brancas jogam quase sempre?', ['2.exd5, capturando o peão', '2.h4'], 0),
      J('e4 d5 exd5', 'Qxd5', 'Capture o peão branco de d5 com a dama preta'),
      J('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3', 'Bf5', 'Leve o bispo preto até f5'),
      mc('Na Escandinava, por que as brancas ganham tempo?', ['Porque desenvolvem as peças atacando a dama preta', 'Porque têm mais peões'], 0),
      mc('Qual é esta abertura?', ['Escandinava', 'Siciliana', 'Italiana'], 0, null, { fen: P('e4 d5 exd5 Nf6') })
    ]),
    avaliacao: [
      J('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6', 'Bd2', 'Desenvolva o bispo branco de c1 para d2, defendendo o cavalo cravado'),
      mc('A Escandinava começa com…', ['1.e4 d5', '1.d4 d5', '1.e4 e5'], 0),
      J('e4 d5 exd5 Nf6 d4', 'Nxd5', 'Capture o peão branco de d5 com o cavalo preto'),
      mc('Na Escandinava, para onde a dama preta costuma ir depois de 3.Cc3?', ['a5, d6 ou d8', 'h1'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do 3º bimestre: contra 1.e4', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar a Siciliana (aberta, Smith-Morra e Alapin), a Francesa, a Caro-Kann e a Escandinava.',
    atividade: 'Torneio relâmpago temático: as pretas sorteiam a defesa (Siciliana, Francesa, Caro-Kann ou Escandinava) e a partida começa nela.',
    abertura: 'Revisão das defesas contra 1.e4 e torneio!',
    teoria: [
      passo(P('e4'), 'Contra 1.e4, as pretas têm várias defesas: 1...c5, 1...e6, 1...c6, 1...d5.', { pose: 'apresentando', setas: [azul('c7', 'c5'), azul('e7', 'e6'), azul('c7', 'c6'), azul('d7', 'd5')] }),
      passo(P(SA), 'A **Siciliana**: o peão c troca pelo peão d e a coluna c fica para a torre preta.', { destaques: [{ casas: ['c8', 'c7', 'c6', 'c5', 'c4', 'c3', 'c2'], cor: 'amarelo' }] }),
      passo(P('e4 e6 d4 d5 e5'), 'A **Francesa**: a corrente de peões. Ataque a base com ...c5.', { setas: [amar('c7', 'c5')] }),
      passo(P('e4 c6 d4 d5 Nc3 dxe4 Nxe4'), 'A **Caro-Kann**: o bispo de c8 sai antes de ...e6.', { destaques: [{ casas: ['f5'], cor: 'verde' }] }),
      passo(ini, 'A **Escandinava**: a dama preta sai cedo e as brancas ganham tempo. Agora, o torneio!', { pose: 'aprovando', ilustra: 'trofeu' })
    ],
    exercicios: ex('Revisão', [
      mc('Qual é esta abertura?', ['Francesa', 'Caro-Kann', 'Siciliana'], 1, null, { fen: P('e4 c6 d4 d5 e5 Bf5') }),
      J('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6', 'Nd6#', M1),
      J(SN + ' g6 Be3 Ng4', 'Bb5+', 'Ache o lance forte das brancas'),
      mc('Qual é esta abertura?', ['Escandinava', 'Siciliana', 'Francesa'], 2, null, { fen: P('e4 e6 d4 d5 Nc3 Bb4') }),
      J('e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 Bb4 e5 Ne4', 'Qg4', 'Ache o lance forte das brancas')
    ]),
    avaliacao: [
      J('e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bc4 Nf6 e5 dxe5', 'Bxf7+', 'Ache a tática das brancas'),
      J('e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4', 'Bb5+', 'Ache a tática das brancas'),
      mc('1.e4 c5 2.c3 é a…', ['Siciliana Alapin', 'Defesa Francesa'], 0),
      mc('Na Francesa, a base da corrente branca é o peão de…', ['d4', 'e5'], 0)
    ] });
}

// ================================================================ 4º BIMESTRE: o Gambito da Dama e as armadilhas
const GD = 'd4 d5 c4';
{
  aula({ titulo: '1.d4 e o Gambito da Dama', icone: '👑', ilustra: 'coroa',
    objetivo: 'Conhecer 1.d4 e o Gambito da Dama (1.d4 d5 2.c4): as brancas oferecem o peão de c4 para tirar o peão preto do centro.',
    atividade: 'Partidas começando em 1.d4 d5 2.c4. As pretas escolhem: aceitar (2...dxc4) ou recusar (2...e6 ou 2...c6).',
    abertura: 'Hoje a gente muda de família: as aberturas fechadas, com 1.d4!',
    teoria: [
      passo(ini, 'Com **1.d4**, as brancas também lutam pelo centro. O peão de d4 já nasce defendido pela dama branca.', { pose: 'apresentando', ilustra: 'coroa', animacao: ['d2d4', 'd7d5'], setas: [verd('d1', 'd4')] }),
      passo(P('d4 d5'), 'O **Gambito da Dama**: 2.c4. O peão de c4 ataca o peão preto de d5.', { animacao: ['c2c4'], setas: [verm('c4', 'd5')] }),
      passo(P(GD), 'Ideia: se as pretas trocam (2...dxc4), as brancas ficam com mais peões no centro. É um "gambito", mas as brancas recuperam o peão fácil.', { setas: [verm('d5', 'c4'), amar('e2', 'e4')] }),
      passo(P(GD), 'As pretas podem recusar: 2...e6 (Gambito da Dama Recusado) ou 2...c6 (Defesa Eslava), defendendo d5 com um peão.', { setas: [azul('e7', 'e6'), azul('c7', 'c6')] }),
      passo(P('d4 d5'), 'Sua vez: jogue o Gambito da Dama: o peão branco para c4!', { pose: 'curioso', interativo: { lance: 'c2c4', acerto: 'O Gambito da Dama: uma das aberturas mais respeitadas da história.' } }),
      passo(ini, 'Resumo: 1.d4 d5 2.c4. As pretas aceitam, recusam com ...e6 ou jogam a Eslava com ...c6.', { pose: 'aprovando' })
    ],
    exercicios: ex('O Gambito da Dama', [
      lance(ini, 'Jogue o Gambito da Dama com as brancas: d4 e depois c4 (eu respondo pelas pretas)', U(GD)),
      J('d4 d5 Nf3 Nf6 c4', 'e6', 'Recuse o gambito: defenda o peão de d5 com o peão preto de e6'),
      mc('No Gambito da Dama, o peão de c4 ataca…', ['O peão preto de d5', 'O rei preto'], 0),
      J('d4 d5 c4 Nf6 Nc3', 'c6', 'Jogue como na Defesa Eslava: defenda o peão de d5 com o peão preto de c6'),
      mc('O Gambito da Dama é uma abertura…', ['Fechada', 'Aberta'], 0)
    ]),
    avaliacao: [
      mc('Qual é esta abertura?', ['Gambito da Dama Recusado', 'Siciliana', 'Italiana'], 0, null, { fen: P(GD + ' e6 Nc3 Nf6') }),
      J('d4 d5 c4 c6 Nf3', 'dxc4', 'Capture o peão branco de c4'),
      mc('Qual é esta abertura?', ['Defesa Eslava', 'Francesa', 'Escocesa'], 0, null, { fen: P(GD + ' c6 Nf3 Nf6') }),
      mc('O Gambito da Dama é "falso" porque…', ['As brancas recuperam o peão com facilidade', 'Ninguém perde peão nenhum'], 0)
    ] });
}
{
  const GA = P(GD + ' dxc4'), TR = P(GD + ' dxc4 e3 b5 a4 c6 axb5 cxb5');
  aula({ titulo: 'Gambito da Dama Aceito', icone: '🎁', ilustra: 'presente',
    objetivo: 'Saber jogar o Gambito da Dama Aceito: as brancas recuperam o peão com o bispo, e as pretas não devem tentar segurá-lo com ...b5.',
    atividade: 'Partidas começando em 1.d4 d5 2.c4 dxc4. As brancas tentam recuperar o peão; se as pretas segurarem com ...b5, procurem a armadilha da aula.',
    abertura: 'As pretas aceitaram o presente. E agora?',
    teoria: [
      passo(GA, 'O **Gambito da Dama Aceito**: as pretas pegam o peão. As brancas jogam e3 ou e4 e o bispo branco recupera o peão.', { pose: 'apresentando', ilustra: 'presente', setas: [amar('e2', 'e3')], destaques: [{ casas: ['c4'], cor: 'verde' }] }),
      passo(GA, 'O jeito tranquilo: e3, o bispo branco recupera em c4, e as duas partes desenvolvem.', { animacao: anima(GD + ' dxc4', 'e3 Nf6 Bxc4 e6 Nf3 c5 O-O') }),
      passo(P(GD + ' dxc4 e3'), 'Cuidado com a ganância: as pretas defendem o peão com ...b5, as brancas atacam com a4...', { animacao: anima(GD + ' dxc4 e3', 'b5 a4 c6 axb5 cxb5') }),
      passo(TR, '...e a dama branca aparece em f3, atacando a torre preta de a8 pela diagonal longa! A torre preta está perdida.', { animacao: anima(GD + ' dxc4 e3 b5 a4 c6 axb5 cxb5', 'Qf3'), setas: [verm('f3', 'a8')] }),
      passo(P(GD + ' dxc4 e3 Nf6'), 'Sua vez: recupere o peão: capture em c4 com o bispo branco!', { pose: 'curioso', interativo: { lance: 'f1c4', acerto: 'Peão recuperado e bispo desenvolvido!' } }),
      passo(ini, 'Resumo: no Gambito Aceito, as brancas recuperam o peão; as pretas não devem segurar o peão com ...b5.', { pose: 'aprovando' })
    ],
    exercicios: ex('O Gambito Aceito', [
      J(GD + ' dxc4 e3 b5 a4 a6 axb5 axb5', 'Rxa8', 'Ache o lance forte das brancas'),
      J(GD + ' dxc4 e4 Nf6 e5 Nd5', 'Bxc4', 'Capture o peão preto de c4 com o bispo branco'),
      J(GD + ' dxc4 e3 b5', 'a4', 'Ataque o peão preto de b5 com o peão branco de a'),
      mc('No Gambito da Dama Aceito, segurar o peão de c4 com ...b5…', ['É perigoso: a diagonal longa e a torre de a8 ficam fracas', 'É sempre bom'], 0),
      mc('Com que peça as brancas costumam recuperar o peão de c4?', ['O bispo de f1', 'O rei'], 0)
    ]),
    avaliacao: [
      J(GD + ' dxc4 e4 b5 a4 c6 axb5 cxb5', 'Nc3', 'Desenvolva o cavalo branco de b1 para c3, atacando o peão preto de b5'),
      J(GD + ' dxc4 Nf3 Nf6 e3 e6', 'Bxc4', 'Capture o peão preto de c4 com o bispo branco'),
      mc('Qual é esta abertura?', ['Gambito da Dama Aceito', 'Gambito da Dama Recusado'], 0, null, { fen: P(GD + ' dxc4 Nf3') }),
      mc('No Gambito Aceito, a dama branca em f3 atacou…', ['A torre preta de a8', 'O rei preto'], 0)
    ] });
}
{
  const GR = P(GD + ' e6 Nc3 Nf6 Bg5'), EL = P(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5');
  aula({ titulo: 'Gambito da Dama Recusado e a armadilha do Elefante', icone: '🐘', ilustra: 'alarme',
    objetivo: 'Conhecer o Gambito da Dama Recusado (2...e6), a cravada do bispo branco em g5 e a armadilha do Elefante, em que a "cravada" é falsa.',
    atividade: 'Partidas começando no Gambito Recusado (1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Bg5). Quem armar a armadilha do Elefante mostra para a turma.',
    abertura: 'Hoje: um gambito recusado... e um elefante que esmaga quem não presta atenção!',
    teoria: [
      passo(P(GD + ' e6'), 'O **Gambito da Dama Recusado**: 2...e6. As pretas mantêm o peão de d5, firme.', { pose: 'apresentando', destaques: [{ casas: ['e6', 'd5'], cor: 'verde' }] }),
      passo(P(GD + ' e6'), 'Os lances principais: Cc3, Cf6 e o bispo branco em g5, que crava o cavalo preto que defende d5.', { animacao: anima(GD + ' e6', 'Nc3 Nf6 Bg5') }),
      passo(GR, 'O bispo branco ataca o cavalo preto de f6. Se o cavalo sai, a dama preta fica exposta: é uma cravada.', { setas: [verm('g5', 'f6'), verm('f6', 'd8')] }),
      passo(EL, 'A **armadilha do Elefante**: o cavalo branco pegou o peão de d5, achando que o cavalo preto estava cravado. Mas...', { pose: 'atencao', ilustra: 'alarme' }),
      passo(EL, 'Sua vez: capture o cavalo branco de d5 com o cavalo preto, mesmo "cravado"!', { pose: 'curioso', interativo: { lance: 'f6d5', acerto: 'Se o bispo branco pega a dama, vem ...Bb4+ e as pretas recuperam a dama com uma peça a mais!' } }),
      passo(P(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5'), 'Olhe: o bispo branco pega a dama, o bispo preto dá xeque, e no fim as pretas ficam com uma peça a mais.', { animacao: anima(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5', 'Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8') }),
      passo(ini, 'Resumo: no Gambito Recusado, o peão de d5 fica firme. E uma cravada só vale se a peça de trás vale mais e não há um contragolpe!', { pose: 'aprovando' })
    ],
    exercicios: ex('O Gambito Recusado', [
      J(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8', 'Bb4+', 'Dê o xeque do bispo preto que recupera a dama'),
      J(GD + ' e6 Nc3 Nf6', 'Bg5', 'Leve o bispo branco até g5, cravando o cavalo preto'),
      mc('No Gambito Recusado, as pretas jogam 2…', ['...e6', '...dxc4'], 0),
      J(GD + ' e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4', 'Bxc4', 'Recupere o peão: pegue em c4 com o bispo branco'),
      mc('Na armadilha do Elefante, as pretas ficam com…', ['Uma peça a mais', 'Um peão a menos'], 0)
    ]),
    avaliacao: [
      J(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 e3 Be7 cxd5 exd5 Nxd5', 'Nxd5', 'Ache o lance das pretas que ganha uma peça'),
      J(GD + ' e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6', 'Bh4', 'Recue o bispo branco para h4, mantendo a cravada'),
      mc('Qual é esta abertura?', ['Gambito da Dama Recusado', 'Gambito da Dama Aceito'], 0, null, { fen: P(GD + ' e6 Nf3 Nf6') }),
      mc('No Gambito Recusado, o bispo branco em g5 crava…', ['O cavalo preto de f6 contra a dama preta', 'O rei preto'], 0)
    ] });
}
{
  const SL = P(GD + ' c6'), AB = P(GD + ' e5');
  aula({ titulo: 'Eslava e Contragambito Albin', icone: '🧊', ilustra: 'raio',
    objetivo: 'Conhecer a Defesa Eslava (2...c6), sólida, e o Contragambito Albin (2...e5), arriscado, com a armadilha de Lasker e a promoção a cavalo.',
    atividade: 'Partidas começando em 1.d4 d5 2.c4: metade das mesas com a Eslava (2...c6), metade com o Albin (2...e5).',
    abertura: 'Uma defesa sólida e um contra-ataque maluco!',
    teoria: [
      passo(SL, 'A **Eslava**: 2...c6. O peão de c6 defende d5, e o bispo preto de c8 continua livre, como na Caro-Kann.', { pose: 'apresentando', destaques: [{ casas: ['c6', 'd5'], cor: 'verde' }, { casas: ['f5'], cor: 'amarelo' }] }),
      passo(SL, 'Os lances principais: as duas partes desenvolvem os cavalos, e as pretas às vezes pegam o peão de c4.', { animacao: anima(GD + ' c6', 'Nf3 Nf6 Nc3 dxc4 a4 Bf5') }),
      passo(AB, 'O **Contragambito Albin**: 2...e5! As pretas dão um peão para atacar.', { setas: [verm('d4', 'e5')], ilustra: 'raio' }),
      passo(AB, 'A **armadilha de Lasker**: o peão preto avança, e se as brancas não tomam cuidado...', { animacao: anima(GD + ' e5', 'dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2') }),
      passo(P(GD + ' e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2'), 'Sua vez: promova o peão preto capturando o cavalo branco... a **cavalo**, com xeque!', { pose: 'curioso', interativo: { lance: 'f2g1n', acerto: 'Promoção a cavalo com xeque! Se fosse dama, não seria xeque e as brancas teriam tempo.' } }),
      passo(ini, 'Resumo: a Eslava é sólida; o Albin é arriscado. E às vezes o melhor é promover a cavalo!', { pose: 'aprovando' })
    ],
    exercicios: ex('Eslava e Albin', [
      J(GD + ' e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4', 'exf2+', 'Ache o lance forte das pretas'),
      J(GD + ' c6 Nf3 Nf6 Nc3 dxc4', 'a4', 'Avance o peão branco de a para impedir ...b5'),
      mc('Na Eslava, o peão de c6 defende…', ['O peão de d5', 'O rei preto'], 0),
      J(GD + ' e5 dxe5', 'd4', 'Avance o peão preto para d4'),
      mc('Na armadilha de Lasker, as pretas promovem a…', ['Cavalo', 'Dama'], 0)
    ]),
    avaliacao: [
      J(GD + ' e5 dxe5 d4 Nf3', 'Nc6', 'Defenda o peão preto de d4 com o cavalo preto'),
      mc('Qual é esta abertura?', ['Defesa Eslava', 'Contragambito Albin'], 1, null, { fen: P(GD + ' e5 dxe5 d4') }),
      J(GD + ' c6 Nf3 Nf6 Nc3 dxc4 a4', 'Bf5', 'Leve o bispo preto até f5'),
      mc('O Albin é um gambito das…', ['Pretas', 'Brancas'], 0)
    ] });
}
{
  const LO = P('d4 d5 Bf4'), EN = P('d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3');
  aula({ titulo: 'O Sistema Londres e as armadilhas com 1.d4', icone: '🎡', ilustra: 'predio',
    objetivo: 'Conhecer o Sistema Londres, um plano fácil com 1.d4 e o bispo em f4, e as armadilhas Englund e Budapeste.',
    atividade: 'Partidas com o Londres: as brancas montam d4, Bf4, e3, Cf3, Bd3, c3, Cbd2 e roque, sem importar o que as pretas façam. Depois, conferem se conseguiram.',
    abertura: 'Um plano que funciona contra quase tudo: o Sistema Londres!',
    teoria: [
      passo(ini, 'O **Sistema Londres**: d4 e o bispo branco logo em f4, antes de e3. Assim o bispo não fica preso.', { pose: 'apresentando', ilustra: 'predio', animacao: ['d2d4', 'd7d5', 'c1f4'] }),
      passo(LO, 'O plano é sempre o mesmo: e3, Cf3, Bd3, c3, Cbd2 e roque. Uma "pirâmide" de peões em c3, d4 e e3.', { animacao: anima('d4 d5 Bf4', 'Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O Bd3'), destaques: [{ casas: ['c3', 'd4', 'e3'], cor: 'amarelo' }] }),
      passo(EN, 'A **armadilha Englund** (1.d4 e5): se as brancas fazem lances descuidados, a dama preta come peões e o bispo preto crava.', { animacao: anima('d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3', 'Bb4 Qd2 Bxc3 Qxc3 Qc1#') }),
      passo(P('d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4'), 'Sua vez: o **Gambito Budapeste**. As brancas pegaram o bispo preto, mas há um mate de cavalo!', { pose: 'curioso', interativo: { lance: 'e5d3', acerto: 'Mate! O cavalo preto ataca o rei, e o peão de e2 tapa a fuga.' } }),
      passo(ini, 'Resumo: o Londres é um plano simples e sólido. E contra gambitos estranhos, desenvolva com calma e cuide do rei!', { pose: 'aprovando' })
    ],
    exercicios: ex('Londres e armadilhas', [
      J('d4 d5', 'Bf4', 'Jogue o lance do Sistema Londres: o bispo branco para f4'),
      J('d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2', 'Bxc3', 'Ache a tática das pretas'),
      J('d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3', 'Qc1#', M1),
      mc('No Sistema Londres, por que o bispo vai para f4 antes de e3?', ['Para não ficar preso atrás do peão de e3', 'Para dar mate'], 0),
      J('d4 d5 Bf4 Nf6', 'e3', 'Avance o peão branco para e3, montando a pirâmide do Londres')
    ]),
    avaliacao: [
      J('d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6', 'Bg3', 'Recue o bispo branco para g3, sem trocar'),
      mc('A pirâmide de peões do Londres fica em…', ['c3, d4 e e3', 'a4, b4 e c4'], 0),
      J('d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4', 'Qb4+', 'Dê o xeque da dama preta que ataca o peão de b2'),
      mc('Contra gambitos estranhos, o melhor é…', ['Desenvolver as peças com calma e cuidar do rei', 'Pegar todos os peões'], 0)
    ] });
}
{
  aula({ titulo: 'Festival de armadilhas', icone: '🎪', ilustra: 'festa',
    objetivo: 'Revisar as armadilhas do ano: Légal, o cavalo em d4, a Petrov, a Arca de Noé, a Siberiana, a Caro-Kann, o Elefante, Lasker e Budapeste.',
    atividade: 'Gincana: cada dupla recebe uma armadilha sorteada e precisa montá-la no tabuleiro, jogando os lances desde o começo, e mostrar para a turma.',
    abertura: 'Hoje é festa: todas as armadilhas do ano!',
    teoria: [
      passo(ini, 'Uma armadilha boa tem uma **isca** (um peão, uma peça "cravada") e um **golpe** escondido.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(P('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5'), 'Légal: a isca é a dama branca. Se o bispo preto pega, vem o mate.', { setas: [verm('c4', 'f7'), verm('c3', 'd5')] }),
      passo(P('e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2'), 'A Petrov: copiar duas vezes deixa a coluna e aberta, e a dama preta cai com um xeque descoberto.', { setas: [verm('e2', 'e8')] }),
      passo(P(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5'), 'O Elefante: a isca é o peão de d5; a "cravada" é falsa.', { setas: [verm('f6', 'd5')], destaques: [{ casas: ['b4'], cor: 'azul' }] }),
      passo(ini, 'A regra de ouro: antes de pegar algo de graça, pergunte **por que** o adversário deixou.', { pose: 'pensativo', ilustra: 'lupa' }),
      passo(ini, 'Agora, a gincana das armadilhas!', { pose: 'aprovando' })
    ],
    exercicios: ex('Armadilhas', [
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1', 'Qxe4+', 'Ache o xeque forte da dama preta'),
      J('e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6', 'Nc6+', 'Ache o lance das brancas que ganha a dama preta'),
      J('e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3', 'Nd4', 'Ache o lance das pretas'),
      J('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4', 'c5', 'Ache o lance das pretas que começa a prender o bispo branco'),
      J(GD + ' dxc4 e3 b5 a4 c6 axb5 cxb5', 'Qf3', 'Ache o lance forte das brancas'),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6', 'Nxf7', 'Ache o lance forte das brancas')
    ]),
    avaliacao: [
      J('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1', 'Bxf7+ Ke7 Nd5#', 'Dê xeque-mate em 2 lances'),
      J(GD + ' e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2', 'fxg1=N+', 'Ache o lance das pretas'),
      J('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Bc4 Ngf6 Ng5 e6 Qe2 h6', 'Nxf7', 'Ache o sacrifício das brancas'),
      mc('Antes de pegar uma peça ou um peão "de graça", você deve…', ['Perguntar por que o adversário deixou', 'Pegar sem pensar'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do ano e o seu repertório', icone: '📒', ilustra: 'mapa',
    objetivo: 'Revisar as aberturas do ano e montar um repertório pessoal: uma abertura com as brancas, uma defesa contra 1.e4 e uma contra 1.d4.',
    atividade: 'Cada aluno escreve o seu repertório numa ficha (brancas, contra 1.e4, contra 1.d4) e joga duas partidas usando-o: uma de brancas e uma de pretas.',
    abertura: 'Um ano de aberturas! Hoje cada um escolhe as suas.',
    teoria: [
      passo(ini, 'Um **repertório** é a lista das aberturas que você joga. Basta começar com três escolhas.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(P('e4 e5 Nf3 Nc6'), '1) Com as brancas: por exemplo 1.e4 e a Italiana (Bc4), a Escocesa (d4) ou a Espanhola (Bb5).', { setas: [amar('d2', 'd4')], destaques: [{ casas: ['c4', 'b5'], cor: 'amarelo' }] }),
      passo(P('e4'), '2) Com as pretas contra 1.e4: 1...e5, a Siciliana, a Francesa, a Caro-Kann ou a Escandinava.', { setas: [azul('e7', 'e5'), azul('c7', 'c5'), azul('e7', 'e6'), azul('c7', 'c6'), azul('d7', 'd5')] }),
      passo(P('d4'), '3) Com as pretas contra 1.d4: 1...d5 e, contra 2.c4, o Gambito Recusado (...e6) ou a Eslava (...c6).', { setas: [azul('d7', 'd5')] }),
      passo(ini, 'Mais importante que decorar lances: entender os **princípios** (centro, desenvolvimento, roque) e as **ideias** de cada abertura.', { pose: 'pensativo', destaques: [{ casas: CENTRO, cor: 'amarelo' }] }),
      passo(ini, 'Resumo: escolha poucas aberturas, entenda as ideias e jogue muitas partidas com elas!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão do ano', [
      mc('Qual é esta abertura?', ['Italiana', 'Espanhola', 'Escocesa'], 0, null, { fen: P('e4 e5 Nf3 Nc6 Bc4 Nf6') }),
      mc('Qual é esta abertura?', ['Siciliana', 'Francesa', 'Caro-Kann'], 0, null, { fen: P('e4 c5 Nc3 Nc6') }),
      mc('Qual é esta abertura?', ['Gambito da Dama Aceito', 'Eslava', 'Londres'], 2, null, { fen: P('d4 Nf6 Bf4 e6 e3') }),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2', 'd5', 'Avance o peão preto para d5 e ataque o centro'),
      J('e4 e6 d4 d5 e5', 'c5', 'Ataque a corrente branca pela base: o peão preto para c5'),
      mc('Um bom repertório para começar tem…', ['Uma abertura de brancas, uma defesa contra 1.e4 e uma contra 1.d4', 'Vinte aberturas decoradas'], 0)
    ]),
    avaliacao: [
      lance(ini, 'Jogue a Espanhola com as brancas: e4, Cf3 e Bb5 (eu respondo pelas pretas)', U('e4 e5 Nf3 Nc6 Bb5')),
      J('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6', 'O-O-O', 'Faça o roque grande com as brancas'),
      J('e4 e5 Qh5 Nc6 Bc4 Nf6', 'Qxf7#', M1),
      mc('Os três princípios da abertura são…', ['Centro, desenvolvimento e roque', 'Dama cedo, peões e xeques'], 0)
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento: aberturas temáticas', icone: '🏅', ilustra: 'trofeu',
    objetivo: 'Encerrar o ano com um torneio em que cada rodada começa numa abertura estudada, colocando em prática os princípios e as ideias do ano.',
    atividade: 'Torneio temático (suíço ou todos contra todos): em cada rodada, a partida começa na abertura sorteada (Italiana, Espanhola, Siciliana, Francesa, Caro-Kann ou Gambito da Dama). Anotação obrigatória.',
    abertura: 'O grande torneio de aberturas do 7º ano!',
    teoria: [
      passo(ini, 'Hoje é o **torneio de encerramento**! Cada rodada começa numa abertura que a gente estudou.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Regras: anote todos os lances, use o relógio e, no fim da partida, aperte a mão do adversário.', { pose: 'atencao' }),
      passo(P('e4 e5 Nf3 Nc6 Bc4'), 'Na abertura, lembre: centro, desenvolvimento, roque... e cuidado com as armadilhas!', { setas: [verm('c4', 'f7')] }),
      passo(ini, 'Depois da partida, os dois analisam juntos: onde a abertura acabou? Quem se desenvolveu melhor?', { pose: 'pensativo', ilustra: 'lupa' }),
      passo(ini, 'Parabéns pelo ano! No 8º ano, a gente vai aprender os finais que todo enxadrista precisa saber.', { pose: 'aprovando', ilustra: 'festa' })
    ],
    exercicios: ex('Aquecimento', [
      J('e4 e5 Nf3 d6 Bc4 Nc6 Nc3 Bg4 h3 Bh5 Nxe5 Bxd1', 'Bxf7+ Ke7 Nd5#', 'Dê xeque-mate em 2 lances'),
      J('e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6', 'Nd6#', M1),
      J('d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4', 'Nd3#', M1),
      mc('No torneio, a anotação dos lances…', ['É obrigatória', 'É proibida'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4', 'd5', 'Ache o garfo de peão das pretas'),
      J(GD + ' e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5', 'Nxd5', 'Ache o lance das pretas que ganha uma peça'),
      J('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6', 'Qb3', 'Ache o ataque duplo da dama branca'),
      mc('Depois do torneio, o melhor jeito de melhorar é…', ['Analisar as próprias partidas', 'Esquecer as partidas'], 0)
    ] });
}

module.exports = A;
