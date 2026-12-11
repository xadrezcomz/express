// 6º ano, aulas 17 a 32: mates em 3, sacrifícios clássicos e o ataque ao rei rocado.
// Todas as posições de lance foram conferidas com o Stockfish (veja 6ano.js).
'use strict';
const { F, depoisDe, passo, cor, mc, casa, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances', M3 = 'Dê xeque-mate em 3 lances';
const COMB = 'Ache a combinação das brancas', DEF = 'As pretas têm uma ameaça terrível. Defenda!';
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
const ESP = s => s.replace(/([a-h])([1-8])/g, (m, c, r) => String.fromCharCode(201 - c.charCodeAt(0)) + r);
function G(linha, pergunta, espelho) {
  const l = espelho ? ESP(linha) : linha, [spec, vez, sol] = l.split('|').map(s => s.trim());
  return lance(F(spec, vez || 'w'), pergunta, sol.split(/\s+/));
}
const pos = linha => F(linha.split('|')[0].trim());

// ---------------------------------------------------------------- posições conferidas
const M3C = [ // mates em 3 na última fileira: as peças pretas tapam e são capturadas
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Bh1 Ra2 Ra1 qb5 pc6 bd7 | w | a2a8 b5b8 a8b8 d7e8 b8e8',
  'kg8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Bc1 Qa4 Nb6 qb3 rd7 ne7 | w | a4a8 e7c8 a8c8 d7d8 c8d8',
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Ne5 Rb2 Rd5 ng6 qa5 ph5 | w | b2b8 a5d8 d5d8 g6f8 d8f8',
  'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph2 Bf1 Rb6 Nd6 re4 bc3 rc6 | w | b6b8 c6c8 b8c8 e4e8 c8e8',
  'kh8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Rc2 Bg4 Rd6 qf6 re3 na1 | w | c2c8 f6d8 d6d8 e3e8 d8e8',
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Ra2 Nc7 nc6 re5 | w | a2a8 c6d8 a8d8 e5e8 d8e8',
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Rh3 Rh1 Ra1 qc4 rd6 | w | a1a8 c4c8 a8c8 d6d8 c8d8',
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Qb2 Rg2 rc7 qe5 | w | b2b8 c7c8 b8c8 e5e8 c8e8',
  'kh8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Nd3 Qa8 Bd8 qe3 nd7 ra2 | w | d8a5 d7b8 a8b8 e3e8 b8e8'
];
const M3X = [ // mates em 3 com xeques seguidos
  'kg8 pf7 pg6 ph7 Kg1 Pf2 Pg3 Ph2 Rd1 Re4 Bb4 Bg5 pa7 rd5 qd3 | w | e4e8 g8g7 b4f8 g7g8 f8h6',
  'kg8 pf7 pg7 ph7 rf8 be7 Kg1 Pf2 Pg2 Ph3 Rg3 Be4 Be5 nb1 | w | g3g7 g8h8 g7h7 h8g8 h7h8',
  'kg8 pf7 pg7 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Re4 Rg3 Rg5 bg1 qd3 pf5 | w | g5g7 g8h8 g7h7 h8h7 e4h4',
  'kg8 pf7 pg6 ph7 Kh1 Pg2 Ph2 Pf2 Qd1 Bg5 qh5 bg4 | w | d1d8 g8g7 g5f6 g7h6 d8f8',
  'kg8 pf7 pg6 ph7 Kh1 Pg2 Ph2 Pf2 Bc5 Qb6 Nd7 rd6 qf6 ra4 | w | b6b8 f6d8 b8d8 g8g7 d8f8',
  'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Re1 Bf6 Rg6 pc6 qc5 bg2 | w | e1e8 c5f8 g6g7 g8h8 e8f8'
];
const NE7 = [ // o cavalo em e7: xeque, o rei vai para o canto, e o mate na última fileira
  'kg8 pf7 pg7 ph7 rf8 nf6 Kh1 Pg2 Ph2 Pf2 Ra8 Nf3 Nf5 bd7 | w | f5e7 g8h8 a8f8 f6g8 f8g8',
  'kg8 pf7 pg7 ph7 rf8 nf6 Kh1 Pg2 Ph2 Pf2 Rd8 Bf3 Nc6 pa7 na5 pe2 | w | c6e7 g8h8 d8f8 f6g8 f8g8',
  'kg8 pf7 pg7 ph7 rf8 nf6 Kg1 Pf2 Pg2 Ph2 Nf5 Qd8 na3 pc5 ne4 | w | f5e7 g8h8 d8f8 f6g8 f8g8',
  'kg8 pf7 pg7 ph7 rf8 nf6 Kg1 Pf2 Pg2 Ph3 Nc8 Ra8 Nd7 bh4 | w | c8e7 g8h8 a8f8 f6g8 f8g8',
  'kg8 pf7 pg6 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Re8 Nh5 pe4 rg7 | w | h5f6 g8h8 e8f8 g7g8 f8g8',
  'kg8 pf7 pg7 ph7 rf8 be7 Kg1 Pf2 Pg2 Ph3 Ng5 Nc6 Nd6 Nd1 bf5 na8 | w | c6e7 g8h8 g5f7 f8f7 d6f7'
];
const NE7M2 = [
  'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg3 Ph2 Qb8 Nc8 Ba6 qg4 | w | c8e7 g8h8 b8f8',
  'kg8 pf7 pg7 ph7 rf8 be7 Kg1 Pf2 Pg2 Ph3 Bg6 Qc8 Nd5 nc4 rh4 | w | d5e7 g8h8 c8f8',
  'kg8 pf7 pg7 ph7 rf8 be7 Kg1 Pf2 Pg3 Ph2 Ng6 Qa8 nd3 | w | g6e7 g8h8 a8f8',
  'kg8 pf7 pg7 ph7 rf8 be7 Kh1 Pg2 Ph2 Pf2 Re8 Bh3 Nf5 Bg6 rh5 nc5 | w | f5e7 g8h8 e8f8'
];
const F7 = { // o ponto f7
  m2: ['kg8 pf7 pg6 ph7 Kh1 Pg2 Ph2 Pf2 Nd8 Qf4 Ng7 rd4 qc3 | w | f4f7 g8h8 f7f8',
    'kg8 pf7 pg7 ph7 rf8 nf6 Kh1 Pg2 Ph2 Pf2 Be2 Bh5 Qg6 Re8 rh3 bb2 nd3 | w | e8f8 g8f8 g6f7'],
  m3: ['kg8 pf7 pg7 ph7 rf8 nf6 Kh1 Pg2 Ph2 Pf2 Rc2 Ne5 Rc8 Bh5 pd5 bb1 nd4 | w | h5f7 g8h8 c8f8 f6g8 f8g8',
    'kg8 pf7 pg7 ph7 rf8 nf6 Kh1 Pg2 Ph2 Pf2 Be8 Rd7 Rd8 pd6 nb4 ra2 | w | e8f7 g8h8 d8f8 f6g8 f8g8'],
  sac: ['kg8 pf7 pg6 ph7 Kg1 Pf2 Pg2 Ph3 Bc5 Rb1 Bb3 ne8 qb8 pf6 | w | b3f7 g8f7 b1b8',
    'kg8 pf7 pg7 ph7 rf8 be7 Kg1 Pf2 Pg2 Ph3 Bd1 Qd6 Bd5 qd3 | w | d5f7 g8f7 d6d3',
    'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg3 Ph2 Bh8 Qb8 Bb3 qb2 | w | b3f7 g8f7 b8b2']
};
const ABRE = { // sacrifícios que abrem o rei
  m2: ['kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg2 Ph3 Be5 Rc8 Rg6 qd7 ph5 | w | g6g7 g8h8 c8f8',
    'kg8 pf7 pg7 ph7 rf8 be7 Kg1 Pf2 Pg3 Ph2 Rg5 Ra2 Qh6 Ne8 qd5 nh5 rc4 | w | g5g7 h5g7 h6g7'],
  m3: ['kg8 pf7 pg7 ph7 rf8 nf6 Kg1 Pf2 Pg2 Ph3 Rc4 Ne4 Rd8 nb6 bb5 pc3 | w | e4f6 g7f6 c4g4 g8h8 d8f8'],
  sac: ['kg8 pf7 pg7 ph7 rf8 nf6 Kg1 Pf2 Pg2 Ph3 Qd8 Ra4 Rg6 Bh4 qd2 rc4 | w | g6g7 g8g7 h4f6',
    'kg8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Re1 Ne4 Nd3 re8 ra3 | w | e4f6 g7f6 e1e8',
    'kh8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph2 Nh5 Bd4 Nc6 qg6 | w | d4g7 g6g7 h5g7']
};
const DESC = [ // descobertos e xeques duplos no ataque
  'kh8 pg7 ph7 rf8 pf7 Kh1 Pg2 Ph2 Pf2 Rg5 Bh6 Nc3 pf4 rc6 | w | h6g7 h8g8 g7f6',
  'kg8 pf7 pg7 ph7 rf8 Kg1 Pf2 Pg3 Ph2 Bf6 Qe5 Rg6 rh5 qe4 | w | g6g7 g8h8 g7g5',
  'kh8 pg7 ph7 rf8 pf7 Kh1 Pg2 Ph2 Pf2 Nc4 Bd4 Rg3 qa5 | w | d4g7 h8g8 g7e5'
];
const F6 = { // o defensor de f6
  m2: ['Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 Ne4 kg8 rf8 nf6 be7 pf7 pg7 ph7 qd8 pa7 ra8 | w | e4f6 g7f6 d3h7',
    'Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 Ne4 kg8 rf8 nf6 bd6 pf7 pg7 ph7 qc7 pa7 ra8 | w | e4f6 g7f6 d3h7',
    'kg8 pf7 pg7 ph7 rf8 nf6 Kg1 Pf2 Pg2 Ph2 Qe7 Ne2 Nh5 Rg6 bd7 nb3 qa5 | w | h5f6 g8h8 e7f8'],
  t: ['Kg1 Pf2 Pg2 Ph2 Pa2 Qd3 Bb1 Bg5 Rd1 kg8 rf8 nf6 be7 qc7 pf7 pg7 ph7 pa7 | w | g5f6',
    'Kb1 Pa2 Pb2 Pc3 Qd3 Bc2 Pg4 Rd1 Nf3 kg8 rf8 ra8 nf6 qe7 pf7 pg7 ph7 pa7 pb7 | w | g4g5']
};
const FRACO = { // peões do roque enfraquecidos
  m1: 'Kg1 Pf2 Pg2 Ph2 Pf6 Qh6 kg8 rf8 pf7 pg6 ph7 pa7 | w | h6g7',
  m2: 'Kg1 Pf2 Pg2 Ph2 Pf6 Qd2 kg8 rf8 pf7 pg6 ph7 pa7 ra8 | w | d2h6 a7a6 h6g7',
  m3: ['kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph3 Bf6 Bb2 Qh4 pf5 na2 qb5 | w | h4h6 b5f1 g1f1 a2c3 h6g7',
    'kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph3 Bh6 Qg5 nf6 rh2 | w | g5f6 h2g2 g1g2 f8e8 f6g7']
};
const COLUNA = { // colunas abertas contra o rei
  m1: 'Kg1 Pf2 Pg2 Rh3 Qh5 kg8 rf8 pf7 pg7 pa7 | w | h5h8',
  m2: 'kg8 pf7 pg6 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Rh6 Ng4 Bc3 pa2 pa3 nd3 | w | g4f6 g8h8 h6h7'
};
const DEFESA = ['kg8 pf7 pg6 ph7 Kg1 Pf2 Pg2 Ph2 Bb1 Rh4 Nb2 qe2 pg3 | w | h2g3',
  'kg8 pf7 pg7 ph6 Kg1 Pf2 Pg3 Ph2 Rg2 Rh3 qf3 | w | g1h1'];
const LEGAL = depoisDe(['e2e4', 'e7e5', 'g1f3', 'd7d6', 'f1c4', 'c8g4', 'b1c3', 'g7g6', 'f3e5', 'g4d1']);
const GREGO = F('Kg1 Pa2 Pb2 Pc3 Pd4 Pe5 Pf2 Pg2 Ph2 Ra1 Rf1 Bc1 Bd3 Nf3 Qd1 kg8 ra8 rf8 bd7 bb6 nc6 qc7 pa7 pb7 pd5 pe6 pf7 pg7 ph7');

// ================================================================ 3º BIMESTRE: mates em 3 e sacrifícios clássicos
{
  const P = pos(M3C[0]);
  aula({ titulo: 'Mate em 3: só lances forçados', icone: '3️⃣', ilustra: 'tres',
    objetivo: 'Calcular o mate em 3 usando só lances que forçam: xeques que deixam o adversário com uma resposta.',
    atividade: 'Partidas com "lance anunciado": quando achar um xeque, o aluno anuncia a resposta que espera antes de jogar.',
    abertura: 'Três lances à frente: parece difícil, mas com xeques fica fácil!',
    teoria: [
      passo(ini, 'No **mate em 3** você joga três lances. O segredo: quase sempre são **xeques**, que deixam o adversário com uma resposta só.', { pose: 'apresentando', ilustra: 'tres' }),
      passo(P, 'A torre branca dá xeque em a8. A dama preta precisa tapar em b8.', { animacao: ['a2a8', 'b5b8'] }),
      passo(depoisDe(['a2a8', 'b5b8'], P), 'A torre branca captura a dama preta com xeque. Agora o bispo preto tapa em e8...', { animacao: ['a8b8', 'd7e8'] }),
      passo(depoisDe(['a2a8', 'b5b8', 'a8b8', 'd7e8'], P), '...e a torre branca captura o bispo preto: mate! Cada xeque deixou as pretas com uma resposta só.', { animacao: ['b8e8'] }),
      passo(pos(M3C[5]), 'Sua vez: um mate em 3 pela última fileira. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'a2a8', acerto: 'Xeque! As pretas só podem tapar. Continue!' } }),
      passo(ini, 'Para calcular, imagine o tabuleiro depois de cada lance. Se o adversário tiver muitas respostas, procure outro xeque.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: xeque, resposta forçada, xeque, resposta forçada, mate.', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate em 3', [
      G(M3C[1], M3),
      G(M3C[7], M3),
      G(M3C[3], M3),
      mc('No mate em 3, os lances que mais ajudam são…', ['Os xeques que deixam uma resposta só', 'Os lances de peão'], 0),
      G(M3C[0], M3, true)
    ]),
    avaliacao: [
      G(M3C[7], M3, true),
      G(M3C[6], M3),
      G(M3C[5], M3, true),
      mc('Se o adversário tem muitas respostas para o seu xeque…', ['Procure outro lance mais forçado', 'Jogue assim mesmo'], 0)
    ] });
}
{
  const P = pos(M3X[2]);
  aula({ titulo: 'A caça ao rei: xeques seguidos', icone: '🏹', ilustra: 'aguia',
    objetivo: 'Perseguir o rei com xeques seguidos até a casa onde ele leva mate, mesmo entregando peças.',
    atividade: 'Partidas com "caça ao rei": quem conseguir dar três xeques seguidos ganha um ponto extra na súmula da turma.',
    abertura: 'Hoje o rei adversário vai ser caçado pelo tabuleiro!',
    teoria: [
      passo(ini, 'Na **caça ao rei**, você dá xeque atrás de xeque, tirando o rei do abrigo, até a casa onde ele leva mate.', { pose: 'apresentando', ilustra: 'aguia' }),
      passo(P, 'A torre branca captura em g7 com xeque. O rei preto vai para h8.', { animacao: ['g5g7', 'g8h8'] }),
      passo(depoisDe(['g5g7', 'g8h8'], P), 'A torre branca captura em h7 com xeque! O rei preto é obrigado a capturar...', { animacao: ['g7h7', 'h8h7'] }),
      passo(depoisDe(['g5g7', 'g8h8', 'g7h7', 'h8h7'], P), '...e a outra torre branca dá mate em h4. O rei preto foi puxado para fora do abrigo!', { animacao: ['e4h4'] }),
      passo(pos(M3X[1]), 'Sua vez: as torres e os bispos brancos caçam o rei preto. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'g3g7', acerto: 'Xeque! Continue a caça.' } }),
      passo(ini, 'Resumo: tire os peões que protegem o rei com xeques, e as suas peças fazem o resto.', { pose: 'aprovando' })
    ],
    exercicios: ex('Caça ao rei', [
      G(M3X[0], M3),
      G(M3X[3], M3),
      G(M3X[4], M3),
      mc('Na caça ao rei, cada lance deve ser…', ['Um xeque, de preferência', 'Um lance de defesa'], 0),
      G(M3X[1], M3, true)
    ]),
    avaliacao: [
      G(M3X[5], M3),
      G(M3X[2], M3, true),
      G(M3X[0], M3, true),
      mc('O rei sem os peões do roque fica…', ['Exposto aos xeques', 'Mais seguro'], 0)
    ] });
}
{
  aula({ titulo: 'O ponto fraco f7', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Atacar f7 (e f2): a casa que só o rei defende no começo da partida, e o alvo de muitos sacrifícios.',
    atividade: 'Partidas começando com 1.e4 e5 2.Cf3 Cc6 3.Bc4: as brancas procuram o ataque em f7, e as pretas cuidam da defesa.',
    abertura: 'Existe uma casa que só o rei defende no começo: f7!',
    teoria: [
      passo(ini, 'No começo da partida, a casa **f7** só é defendida pelo rei preto (e f2, pelo rei branco). Por isso ela é o alvo preferido!', { pose: 'apresentando', ilustra: 'alvo', destaques: cor(['f7', 'f2'], 'vermelho') }),
      passo(LEGAL, 'O **mate de Légal**: as pretas capturaram a dama branca em d1. Mas o bispo branco captura em f7 com xeque...', { animacao: ['c4f7', 'e8e7'] }),
      passo(depoisDe(['c4f7', 'e8e7'], LEGAL), '...e o cavalo branco dá mate em d5! Os cavalos e o bispo brancos cercam o rei preto.', { animacao: ['c3d5'] }),
      passo(LEGAL, 'Sua vez: faça o mate de Légal! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'c4f7', acerto: 'Xeque em f7! Agora o cavalo branco dá o mate.' } }),
      passo(pos(F7.sac[0]), 'No meio-jogo, f7 continua sendo um alvo: o bispo branco se sacrifica em f7, e a torre branca ganha a dama preta em b8.', { animacao: ['b3f7', 'g8f7', 'b1b8'] }),
      passo(ini, 'Resumo: ataque f7 com o bispo, o cavalo e a dama. E não esqueça de defender o seu f2!', { pose: 'aprovando' })
    ],
    exercicios: ex('O ponto f7', [
      G(F7.m2[0], M2),
      G(F7.m2[1], M2),
      G(F7.sac[1], COMB),
      mc('No começo da partida, f7 é defendida só…', ['Pelo rei preto', 'Pela dama preta'], 0),
      G(F7.m3[0], M3)
    ]),
    avaliacao: [
      G(F7.sac[2], COMB),
      G(F7.m3[1], M3),
      G(F7.m2[0], M2, true),
      mc('Qual casa as brancas precisam cuidar no começo?', ['f2', 'a2'], 0)
    ] });
}
{
  const QB = pos(F6.m2[0]);
  aula({ titulo: 'O sacrifício em h7', icone: '🎁', ilustra: 'presente',
    objetivo: 'Conhecer o "presente grego" (o bispo em h7) e os mates em h7 com a dama e o bispo.',
    atividade: 'Partidas com a "regra do h7": antes de rocar, o aluno confere se o adversário pode sacrificar em h7.',
    abertura: 'Um presente que ninguém quer receber: o bispo em h7!',
    teoria: [
      passo(ini, 'O **presente grego** é um sacrifício clássico: o bispo branco captura em h7 com xeque, para abrir o rei preto.', { pose: 'apresentando', ilustra: 'presente' }),
      passo(GREGO, 'As condições: bispo branco mirando h7, cavalo branco pronto para g5, dama branca para h5, e nenhum cavalo preto em f6.', { setas: [amar('d3', 'h7'), { de: 'f3', para: 'g5', cor: 'verde' }] }),
      passo(GREGO, 'O bispo branco captura em h7, o rei preto captura, o cavalo branco dá xeque em g5, e a dama branca chega em h5 ameaçando mate em h7.', { animacao: ['d3h7', 'g8h7', 'f3g5', 'h7g8', 'd1h5'] }),
      passo(QB, 'Um primo do presente grego: o cavalo branco captura em f6 com xeque, a dama e o bispo brancos já miram h7.', { animacao: ['e4f6', 'g7f6', 'd3h7'] }),
      passo(pos(F6.m2[1]), 'Sua vez: tire o cavalo preto de f6 e dê o mate em h7! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'e4f6', acerto: 'Xeque! Agora a dama branca entra em h7.' } }),
      passo(ini, 'Resumo: bispo mirando h7, cavalo e dama perto, e nenhum defensor em f6: cuidado com o presente grego!', { pose: 'aprovando' })
    ],
    exercicios: ex('O alvo h7', [
      G('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 kg8 rf8 pf7 pg7 ph7 nb8 | w | d3h7', M1),
      G(F6.m2[0], M2, true),
      G('kg8 pf7 pg7 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Nh5 Re1 Bc5 Bb1 qa1 ph4 | w | b1h7 g8h7 e1a1', COMB),
      mc('O presente grego funciona melhor quando…', ['Não há cavalo preto em f6', 'O rei preto não rocou'], 0),
      G(F6.m2[1], M2, true)
    ]),
    avaliacao: [
      G('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 kg8 rf8 pf7 pg7 ph7 nb8 | w | d3h7', M1, true),
      G('Kg1 Pf2 Pg2 Ph2 Ng5 Qh5 kg8 rf8 pf7 pg7 ph7 | w | h5h7', M1),
      G(F6.m2[2], M2),
      mc('No presente grego, o bispo branco é sacrificado em…', ['h7', 'a7'], 0)
    ] });
}
{
  const P = pos(DESC[0]);
  aula({ titulo: 'Descobertos e xeques duplos no ataque', icone: '💥', ilustra: 'raio',
    objetivo: 'Usar o xeque descoberto e o xeque duplo para atacar o rei: a peça da frente sai e a de trás dá xeque.',
    atividade: 'Partidas com "alarme do descoberto": quando duas peças da mesma cor ficarem alinhadas com o rei adversário, a dupla avisa.',
    abertura: 'Uma peça abre o caminho, a outra dá o xeque!',
    teoria: [
      passo(ini, 'No **xeque descoberto**, a peça da frente sai do caminho e a de trás dá xeque. A peça que saiu fica livre para capturar o que quiser!', { pose: 'apresentando', ilustra: 'raio' }),
      passo(P, 'A torre branca de g5 mira o rei preto, mas o bispo branco está no meio. O bispo captura em g7 com xeque!', { setas: [amar('g5', 'g8')], animacao: ['h6g7', 'h8g8'] }),
      passo(depoisDe(['h6g7', 'h8g8'], P), 'Agora o bispo branco sai de g7 com **xeque descoberto** da torre branca, e vai para f6: mate!', { animacao: ['g7f6'] }),
      passo(pos(DESC[1]), 'Sua vez: a torre branca captura em g7 e abre o caminho do bispo branco. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'g6g7', acerto: 'Xeque descoberto! Agora a torre branca escolhe a casa do mate.' } }),
      passo(ini, 'No **xeque duplo**, as duas peças dão xeque ao mesmo tempo: o rei é obrigado a fugir, porque não dá para tapar ou capturar duas peças.', { pose: 'atencao' }),
      passo(ini, 'Resumo: peças alinhadas com o rei adversário são uma arma. Mova a da frente com uma ameaça!', { pose: 'aprovando' })
    ],
    exercicios: ex('Descobertos', [
      G(DESC[2], M2),
      G(DESC[0], M2, true),
      G(M3X[1], M3),
      mc('Contra um xeque duplo, o adversário…', ['Só pode mover o rei', 'Pode tapar um dos xeques'], 0),
      G(DESC[1], M2, true)
    ]),
    avaliacao: [
      G(DESC[2], M2, true),
      G(M3X[1], M3, true),
      lance(F('Kg1 Pg2 Ph2 Bb2 Re5 kh8 qb8 ph7 pf7'), M1, ['e5e8']),
      mc('No xeque descoberto, quem dá o xeque é…', ['A peça de trás', 'Sempre o cavalo'], 0)
    ] });
}
{
  const P = pos(ABRE.m2[0]);
  aula({ titulo: 'Sacrifícios para abrir o rei', icone: '🔨', ilustra: 'muro',
    objetivo: 'Entregar uma peça nos peões do roque (g7, h7, f7) para abrir caminho até o rei.',
    atividade: 'Partidas de ataque: as brancas começam com uma peça a mais perto do roque preto e tentam abri-lo com sacrifícios.',
    abertura: 'Os peões do roque são o muro do rei. Hoje a gente derruba o muro!',
    teoria: [
      passo(ini, 'Os peões do roque (f7, g7, h7) são o **muro** do rei. Um sacrifício que derruba o muro abre caminho para as outras peças.', { pose: 'apresentando', ilustra: 'muro' }),
      passo(P, 'A torre branca captura em g7 com xeque: o bispo branco de e5 apoia. O rei preto vai para h8.', { animacao: ['g6g7', 'g8h8'] }),
      passo(depoisDe(['g6g7', 'g8h8'], P), 'O muro caiu: a outra torre branca captura em f8 com mate!', { animacao: ['c8f8'] }),
      passo(pos(ABRE.m3[0]), 'Sua vez: o cavalo branco se sacrifica em f6 com xeque, e o peão g7 sai do lugar. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'e4f6', acerto: 'O muro abriu! Agora a torre branca entra pela coluna g.' } }),
      passo(ini, 'Antes de sacrificar, conte: quantas peças suas chegam perto do rei? Quantas defendem? Se você tem mais, o sacrifício costuma funcionar.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: derrube o muro com um sacrifício quando as suas peças estão prontas para entrar.', { pose: 'aprovando' })
    ],
    exercicios: ex('Abrindo o rei', [
      G(ABRE.m2[1], M2),
      G(ABRE.m2[0], M2, true),
      G(ABRE.sac[0], COMB),
      mc('O sacrifício contra o roque funciona melhor quando…', ['Você tem mais peças perto do rei que o adversário', 'O adversário tem todas as peças perto do rei'], 0),
      G(ABRE.sac[1], COMB)
    ]),
    avaliacao: [
      G(ABRE.sac[2], COMB),
      G(ABRE.m3[0], M3, true),
      G(ABRE.sac[1], COMB, true),
      mc('Os peões f7, g7 e h7 são…', ['O muro do rei preto', 'Peões sem importância'], 0)
    ] });
}
{
  const P = pos(NE7[0]);
  aula({ titulo: 'O cavalo em e7 e a última fileira', icone: '🐴', ilustra: 'cavalinho',
    objetivo: 'Usar o xeque do cavalo em e7 (ou f6) para empurrar o rei ao canto e dar mate na última fileira.',
    atividade: 'Minipartidas: brancas com torre e cavalo contra o roque preto; quem achar o xeque do cavalo e o mate primeiro vence.',
    abertura: 'O cavalo dá xeque, o rei vai para o canto... e a torre faz o resto!',
    teoria: [
      passo(ini, 'Um padrão que se repete: o **cavalo** dá xeque em e7, o rei preto vai para o canto h8, e uma torre ou a dama dá mate na **última fileira**.', { pose: 'apresentando', ilustra: 'cavalinho' }),
      passo(P, 'O cavalo branco dá xeque em e7. O rei preto só pode ir para h8.', { animacao: ['f5e7', 'g8h8'], setas: [verm('e7', 'g8')] }),
      passo(depoisDe(['f5e7', 'g8h8'], P), 'A torre branca captura em f8 com xeque; o cavalo preto tapa em g8... e a torre branca captura de novo: mate!', { animacao: ['a8f8', 'f6g8', 'f8g8'] }),
      passo(pos(NE7M2[0]), 'Sua vez: o cavalo branco e a dama branca. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'c8e7', acerto: 'Xeque! O rei preto vai para o canto, e a dama branca dá o mate.' } }),
      passo(ini, 'Resumo: cavalo em e7 com xeque + peça pesada na última fileira = mate. Procure esse padrão!', { pose: 'aprovando' })
    ],
    exercicios: ex('Cavalo em e7', [
      G(NE7M2[1], M2),
      G(NE7M2[2], M2),
      G(NE7[1], M3),
      mc('Depois do xeque do cavalo em e7, o rei preto costuma ir para…', ['h8', 'a8'], 0),
      G(NE7[2], M3)
    ]),
    avaliacao: [
      G(NE7M2[3], M2),
      G(NE7[3], M3),
      G(NE7[4], M3),
      G(NE7[0], M3, true)
    ] });
}
{
  aula({ titulo: 'Desafios de mate em 3', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar o bimestre: mates em 3 pela última fileira, caça ao rei, f7, h7, descobertos e sacrifícios.',
    atividade: 'Campeonato de problemas em equipes, depois torneio relâmpago da turma.',
    abertura: 'Fim do bimestre: o campeonato de mates em 3!',
    teoria: [
      passo(ini, 'Fim do bimestre: **campeonato de mates em 3**! Valem todos os padrões que aprendemos.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Lembre: xeques que deixam uma resposta só, sacrifícios que abrem o rei e peças alinhadas com o rei adversário.', { pose: 'pensativo' }),
      passo(pos(M3C[8]), 'Um desafio especial: aqui o primeiro lance **não** é xeque! O bispo branco sai e prepara a ameaça. Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'd8a5', acerto: 'Um lance quieto e forte! Agora a dama branca entra na última fileira.' } }),
      passo(ini, 'Resumo: os xeques vêm primeiro, mas às vezes um lance quieto prepara o mate. Bom campeonato!', { pose: 'aprovando' })
    ],
    exercicios: ex('Campeonato', [
      G(M3C[7], M3),
      G(M3X[4], M3, true),
      G(NE7[0], M3, true),
      G(F7.m3[0], M3, true),
      G(M3C[1], M3, true),
      mc('Num mate em 3, o primeiro lance…', ['Quase sempre é xeque, mas pode ser um lance quieto', 'Nunca é xeque'], 0)
    ]),
    avaliacao: [
      G(M3C[6], M3, true),
      G(M3X[3], M3, true),
      G(NE7[1], M3, true),
      G(M3C[8], M3, true)
    ] });
}

// ================================================================ 4º BIMESTRE: o ataque ao rei rocado
{
  const R = F('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 Ng5 Rf1 kg8 rf8 pf7 pg7 ph7 qa5 ra8 pa7 pb7 bc8 nb8');
  aula({ titulo: 'Quando atacar o rei rocado', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Reconhecer os sinais para o ataque: suas peças perto do rei, defensores longe e peões do roque enfraquecidos.',
    atividade: 'Partidas com pausa no lance 15: os dois contam as peças perto de cada rei e dizem quem pode atacar.',
    abertura: 'Antes de atacar o rei, a gente conta as tropas!',
    teoria: [
      passo(ini, 'Atacar o rei rocado é a parte mais emocionante do xadrez. Mas antes de atacar, procure os **sinais**.', { pose: 'apresentando', ilustra: 'castelo' }),
      passo(R, 'Sinal 1: **suas peças perto do rei**. Aqui a dama, o bispo e o cavalo brancos miram h7.', { setas: [amar('d3', 'h7'), amar('g5', 'h7')] }),
      passo(R, 'Sinal 2: **defensores longe**. As peças pretas estão do outro lado: nenhum cavalo preto em f6 para defender h7.', { destaques: cor(['b8', 'c8', 'a8', 'a5'], 'azul') }),
      passo(R, 'Sinal 3: **peões do roque enfraquecidos** (que já avançaram) ou casas vazias perto do rei.', { pose: 'pensativo' }),
      passo(R, 'Sua vez: com tantas peças brancas perto do rei preto, há mate em 1!', { pose: 'curioso', interativo: { lance: 'd3h7', acerto: 'Mate! As tropas brancas estavam perto, e as pretas longe.' } }),
      passo(ini, 'Resumo: mais atacantes que defensores perto do rei? Hora de atacar!', { pose: 'aprovando' })
    ],
    exercicios: ex('Os sinais', [
      casa(F('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 kg8 rf8 nf6 pf7 pg7 ph7'), 'Toque na peça preta que defende h7', ['f6']),
      mc('Qual é um bom sinal para atacar o rei rocado?', ['Muitas peças suas perto dele', 'O seu rei sem defesa'], 0),
      G(F6.m2[2], M2, true),
      casa(F('Kg1 Pf2 Pg2 Ph2 Qd2 kg8 rf8 pf7 pg6 ph7'), 'Toque no peão preto do roque que já avançou', ['g6']),
      G(NE7M2[0], M2, true)
    ]),
    avaliacao: [
      G(NE7M2[1], M2, true),
      mc('Se o adversário tem mais defensores perto do rei do que você tem atacantes…', ['É melhor preparar mais o ataque', 'Sacrifique tudo'], 0),
      G(NE7M2[2], M2, true),
      mc('Peões do roque que já avançaram deixam…', ['Casas fracas perto do rei', 'O rei mais seguro sempre'], 0)
    ] });
}
{
  const P = pos(F6.t[0]);
  aula({ titulo: 'O cavalo de f6: o grande defensor', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Eliminar, desviar ou expulsar o cavalo de f6, o defensor mais importante do roque.',
    atividade: 'Partidas com a "caça ao cavalo de f6": as brancas tentam trocar, atacar ou expulsar o cavalo preto de f6.',
    abertura: 'O cavalo de f6 é o guarda-costas do rei. Sem ele, h7 cai!',
    teoria: [
      passo(ini, 'O cavalo preto de **f6** defende h7 e as casas perto do rei. Ele é o guarda-costas do roque.', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(P, 'A dama e o bispo brancos miram h7, mas o cavalo preto de f6 defende. O bispo branco de g5 elimina o defensor!', { setas: [amar('b1', 'h7'), verm('g5', 'f6')], animacao: ['g5f6'] }),
      passo(P, 'Se as pretas recapturarem em f6, a dama branca dá mate em h7. Por isso o bispo branco de g5 ganha uma peça.', { pose: 'pensativo' }),
      passo(pos(F6.t[1]), 'Outra forma: **expulsar** o cavalo com um peão. Sua vez: ataque o cavalo preto de f6!', { pose: 'curioso', interativo: { lance: 'g4g5', acerto: 'O cavalo preto precisa sair, e h7 fica sem defesa!' } }),
      passo(ini, 'As três formas: **eliminar** o cavalo (capturar), **desviar** (obrigar a sair) ou **expulsar** (atacar com um peão).', { pose: 'atencao' }),
      passo(ini, 'Resumo: no ataque ao roque, o primeiro alvo é o cavalo de f6!', { pose: 'aprovando' })
    ],
    exercicios: ex('O defensor', [
      G(F6.m2[0], M2),
      G(F6.m2[2], M2),
      G(F6.t[0], COMB, true),
      casa(F('Kg1 Pf2 Pg2 Ph2 Qd3 Bc2 Rf1 kg8 rf8 nf6 bd6 pf7 pg7 ph7'), 'Toque no defensor mais importante do roque preto', ['f6']),
      G(F6.m2[1], M2, true)
    ]),
    avaliacao: [
      G(F6.t[1], COMB, true),
      G(F6.m2[1], M2),
      G(F6.m2[2], M2, true),
      mc('Atacar o cavalo de f6 com um peão é…', ['Expulsar o defensor', 'Defender o seu rei'], 0)
    ] });
}
{
  const P = pos(FRACO.m2);
  aula({ titulo: 'Os peões do roque enfraquecidos', icone: '🕳️', ilustra: 'aperto',
    objetivo: 'Aproveitar as casas fracas que aparecem quando os peões do roque avançam (g6, h6): o mate em g7 e em h7.',
    atividade: 'Partidas em que as pretas começam com o peão em g6: as brancas procuram o mate em g7, e as pretas aprendem a defender.',
    abertura: 'Quando o peão do roque anda, fica um buraco. Hoje a gente entra por ele!',
    teoria: [
      passo(ini, 'Quando um peão do roque avança, ele deixa **casas fracas** que nenhum peão defende mais. Elas viram portas de entrada.', { pose: 'apresentando', ilustra: 'aperto' }),
      passo(P, 'O peão preto foi para g6, e as casas f6 e h6 ficaram fracas. O peão branco já ocupa f6 e protege g7.', { destaques: cor(['f6', 'h6'], 'vermelho') }),
      passo(P, 'A dama branca vai para h6 (sem xeque!) e ameaça mate em g7. As pretas não conseguem defender.', { animacao: ['d2h6', 'a7a6', 'h6g7'] }),
      passo(P, 'Sua vez: entre pela casa fraca! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'd2h6', acerto: 'Ameaça de mate em g7: não tem defesa!' } }),
      passo(ini, 'Por isso, não avance os peões do seu roque sem motivo: cada avanço deixa um buraco perto do rei.', { pose: 'atencao' }),
      passo(ini, 'Resumo: peão do roque avançado = casa fraca. Ponha a dama e um peão ou bispo lá perto!', { pose: 'aprovando' })
    ],
    exercicios: ex('Casas fracas', [
      G(FRACO.m1, M1, true),
      G(FRACO.m2, M2, true),
      G(FRACO.m3[0], M3),
      casa(F('Kg1 Pf2 Pg2 Ph2 Qd2 kg8 rf8 pf7 pg6 ph7'), 'Toque numa casa fraca perto do rei preto, que nenhum peão preto defende', ['f6', 'h6']),
      G(FRACO.m3[1], M3)
    ]),
    avaliacao: [
      G(FRACO.m1, M1),
      G(FRACO.m3[0], M3, true),
      G(FRACO.m3[1], M3, true),
      mc('Avançar os peões do roque sem motivo…', ['Deixa casas fracas perto do rei', 'Deixa o rei mais seguro'], 0)
    ] });
}
{
  const P = pos(M3X[2]);
  aula({ titulo: 'Colunas abertas contra o rei', icone: '🛣️', ilustra: 'rua',
    objetivo: 'Usar as colunas abertas perto do rei (g e h) para levar torres e dama ao ataque.',
    atividade: 'Partidas com torres: quem abrir uma coluna perto do rei adversário tenta dobrar as torres nela.',
    abertura: 'Uma coluna aberta perto do rei é uma estrada direto para o ataque!',
    teoria: [
      passo(ini, 'Uma **coluna aberta** perto do rei adversário (g ou h) é uma estrada para as torres e a dama chegarem ao ataque.', { pose: 'apresentando', ilustra: 'rua' }),
      passo(pos(COLUNA.m1), 'A coluna h está aberta: a torre branca de h3 protege a dama branca, que dá mate em h8.', { setas: [amar('h3', 'h8')], animacao: ['h5h8'] }),
      passo(P, 'As torres brancas abrem a coluna h com sacrifícios, e a última torre dá o mate por ela.', { animacao: ['g5g7', 'g8h8', 'g7h7', 'h8h7', 'e4h4'] }),
      passo(pos(COLUNA.m2), 'Sua vez: o cavalo branco dá xeque e a torre branca entra pela coluna h! Eu respondo pelas pretas.', { pose: 'curioso', interativo: { lance: 'g4f6', acerto: 'Xeque! Agora a torre branca captura em h7 com mate.' } }),
      passo(ini, 'Resumo: abra uma coluna perto do rei e leve as peças pesadas para ela.', { pose: 'aprovando' })
    ],
    exercicios: ex('Colunas abertas', [
      G(COLUNA.m1, M1, true),
      G(COLUNA.m2, M2, true),
      G(M3X[2], M3, true),
      mc('As peças que mais gostam de colunas abertas são…', ['As torres e a dama', 'Os cavalos'], 0),
      G(M3X[1], M3)
    ]),
    avaliacao: [
      G(M3X[1], M3, true),
      G(ABRE.m2[1], M2, true),
      G(M3X[5], M3, true),
      mc('Dobrar as torres numa coluna aberta é…', ['Pôr uma atrás da outra na mesma coluna', 'Trocar as duas torres'], 0)
    ] });
}
{
  const P = pos(F6.t[1]);
  aula({ titulo: 'O avanço dos peões contra o roque', icone: '🌊', ilustra: 'corrida',
    objetivo: 'Entender quando avançar os peões contra o rei adversário: com os reis em lados diferentes e o seu rei seguro.',
    atividade: 'Partidas com roques em lados opostos (um rocado pequeno, o outro grande): quem avança os peões primeiro contra o rei adversário?',
    abertura: 'Os peões também atacam: uma onda de peões contra o roque!',
    teoria: [
      passo(ini, 'Quando os reis rocam em **lados diferentes**, os peões podem avançar contra o rei adversário sem descobrir o seu próprio rei.', { pose: 'apresentando', ilustra: 'corrida' }),
      passo(P, 'Aqui o rei branco está do outro lado, em b1. O peão branco de g4 pode avançar e expulsar o cavalo preto de f6.', { setas: [amar('g4', 'g5'), verm('g5', 'f6')] }),
      passo(P, 'Sua vez: avance o peão branco e expulse o defensor!', { pose: 'curioso', interativo: { lance: 'g4g5', acerto: 'O cavalo preto sai e h7 fica sem defesa!' } }),
      passo(F('Kg1 Qd1 Pa2 Pb2 Pf2 Pg4 Ph2 kg8 qd8 bd6 pa7 pb7 pf7 pg7 ph7', 'b'), 'Com os reis do **mesmo lado**, cuidado: avançar os peões do roque abre o seu próprio rei. Aqui o peão branco foi para g4 e o rei branco ficou exposto: a dama preta pode entrar em h4 e o bispo preto mira h2.', { pose: 'atencao', setas: [verm('d8', 'h4'), verm('d6', 'h2')], destaques: cor(['f3', 'h3'], 'vermelho') }),
      passo(F('Kc1 Qd2 Rd1 Pa2 Pb2 Pc2 Pg4 Ph4 kg8 qd8 rf8 pa5 pb4 pc7 pf7 pg7 ph7'), 'Nesse tipo de partida é uma corrida: as brancas avançam os peões de g e h contra o rei preto, e as pretas avançam os peões de a e b contra o rei branco. Quem abrir primeiro o rei adversário costuma ganhar. Cada lance conta!', { pose: 'pensativo', setas: [amar('g4', 'g5'), amar('h4', 'h5'), { de: 'a5', para: 'a4', cor: 'azul' }, { de: 'b4', para: 'b3', cor: 'azul' }] }),
      passo(ini, 'Resumo: reis em lados diferentes? Avance os peões contra o rei adversário, rápido!', { pose: 'aprovando' })
    ],
    exercicios: ex('Os peões no ataque', [
      mc('Avançar os peões contra o rei adversário é mais seguro quando…', ['Os reis rocaram em lados diferentes', 'Os reis rocaram do mesmo lado'], 0),
      G(F6.t[1], COMB, true),
      casa(F('Kb1 Pa2 Pb2 Pc2 Pg4 Ph4 kg8 rf8 nf6 pf7 pg7 ph7'), 'Toque no peão branco que pode expulsar o cavalo preto de f6', ['g4']),
      G(FRACO.m2, M2),
      mc('Num ataque com roques opostos, o que mais importa é…', ['A velocidade', 'Ter o bispo bom'], 0)
    ]),
    avaliacao: [
      casa(F('Kc1 Pa2 Pb2 Pc2 Pg4 Ph4 kg8 rf8 ng6 pf7 pg7 ph7'), 'Toque no peão branco que pode avançar e atacar o cavalo preto de g6', ['h4']),
      G(ABRE.m2[1], M2),
      G(F6.m2[0], M2, true),
      mc('Com os dois reis do mesmo lado, avançar os peões do seu roque…', ['Pode abrir o seu próprio rei', 'É sempre bom'], 0)
    ] });
}
{
  const P = pos(DEFESA[0]);
  aula({ titulo: 'Como se defender do ataque', icone: '🧱', ilustra: 'escudo',
    objetivo: 'Defender o próprio rei: ver a ameaça do adversário, abrir casa de fuga, trocar o atacante e não avançar os peões do roque à toa.',
    atividade: 'Partidas com "ameaça anunciada": antes de jogar, o aluno diz em voz baixa o que o adversário ameaça.',
    abertura: 'Saber atacar é ótimo. Saber se defender ganha muitas partidas!',
    teoria: [
      passo(ini, 'Antes de cada lance, pergunte: **o que o adversário ameaça?** Muitas partidas se perdem por não ver a ameaça.', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(P, 'Aqui a dama preta ameaça mate em e1. O que fazer? O peão branco de h2 captura em g3 e abre a casa h2 para o rei branco.', { setas: [verm('e2', 'e1')], animacao: ['h2g3'] }),
      passo(pos(DEFESA[1]), 'Sua vez: a dama preta ameaça mate em d1. Só um lance salva as brancas!', { pose: 'curioso', interativo: { lance: 'g1h1', acerto: 'O rei branco foge para o canto e a torre branca de g2 guarda a primeira fileira.' } }),
      passo(F('Kg1 Rd1 Pa2 Pf2 Pg2 Ph2 kg8 re8 pa7 pf7 pg7 ph7'), 'Primeira defesa: a **casa de fuga**. A torre preta ameaça mate na primeira fileira. Com o peão branco de h2 em h3, o rei branco ganha a casa h2 para fugir.', { pose: 'pensativo', setas: [verm('e8', 'e1'), amar('h2', 'h3')], destaques: cor(['h2'], 'verde') }),
      passo(F('Kg1 Be2 Rf1 Pa2 Pf2 Pg2 Ph2 kg8 qh4 ng4 pa7 pf7 pg7 ph7'), 'Segunda defesa: **trocar** a peça que ataca. A dama e o cavalo pretos ameaçam mate em h2. O bispo branco captura o cavalo preto em g4 e o ataque perde a força.', { setas: [verm('h4', 'h2'), verm('g4', 'h2'), amar('e2', 'g4')] }),
      passo(F('Kg1 Nd2 Rf1 Pa2 Pf2 Pg2 Ph2 kg8 qh4 bd6 pa7 pf7 pg7 ph7'), 'Terceira defesa: **trazer** um defensor para perto do rei. A dama e o bispo pretos miram h2. O cavalo branco vai para f3, defende h2 e ainda ataca a dama preta.', { setas: [verm('h4', 'h2'), verm('d6', 'h2'), amar('d2', 'f3')], destaques: cor(['h2'], 'verde') }),
      passo(F('Kg1 Qd1 Pa2 Pb2 Pf4 Pg4 Ph3 kg8 qd8 bd6 pa7 pb7 pf7 pg7 ph7', 'b'), 'E não avance os peões do roque sem necessidade: eles são o muro do seu rei. Aqui os peões brancos avançaram e o rei branco ficou sem muro: a dama preta entra em h4 e o bispo preto ataca f4.', { pose: 'atencao', setas: [verm('d8', 'h4'), verm('d6', 'f4')], destaques: cor(['g3', 'h2'], 'vermelho') }),
      passo(ini, 'Resumo: veja a ameaça, procure a defesa, e só depois pense no seu ataque.', { pose: 'aprovando' })
    ],
    exercicios: ex('Defesa', [
      G(DEFESA[0], DEF, true),
      G(DEFESA[1], DEF, true),
      mc('A primeira pergunta antes de cada lance é…', ['O que o adversário ameaça?', 'Qual peça é mais bonita?'], 0),
      casa(F('Kg1 Pf2 Pg2 Ph2 Rd1 kg8 re8 pf7 pg7 ph7'), 'As pretas ameaçam mate na primeira fileira. Toque num peão branco que pode abrir uma casa de fuga', ['f2', 'g2', 'h2']),
      mc('Uma boa defesa contra o ataque é…', ['Trocar as peças que atacam o seu rei', 'Avançar os peões do roque'], 0)
    ]),
    avaliacao: [
      mc('Contra a ameaça de mate do corredor, você…', ['Abre uma casa de fuga para o rei', 'Ignora a ameaça'], 0),
      casa(F('Kg1 Pf2 Pg2 Ph2 Rc1 Qd2 kg8 qe4 bc6 pf7 pg7 ph7'), 'Toque na casa onde as pretas ameaçam dar mate', ['g2']),
      mc('Por que não avançar os peões do roque sem motivo?', ['Eles são o muro do seu rei', 'Porque peão não anda'], 0),
      mc('Quando o adversário ataca, trazer peças para perto do rei…', ['Ajuda a defender', 'Atrapalha'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do ano: festival de combinações', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar o ano: táticas, combinações, mates em 2 e em 3, e o ataque ao rei rocado.',
    atividade: 'Festival em estações (uma por tema do ano); depois, partidas com bônus para quem fizer uma combinação.',
    abertura: 'Revisão do ano: um festival com todas as combinações!',
    teoria: [
      passo(ini, 'Revisão do ano! Táticas, combinações, **mates em 2 e em 3** e o **ataque ao rei rocado**.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(ini, 'O caminho de toda combinação: xeques, capturas e ameaças; a tática que quase funciona; o sacrifício que a faz funcionar.', { pose: 'pensativo' }),
      passo(pos(NE7[3]), 'Sua vez: cavalo, torre e última fileira, num mate em 3. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'c8e7', acerto: 'Xeque! Agora a torre branca entra em f8.' } }),
      passo(ini, 'Resumo: quem procura combinações em toda partida acaba achando. Parabéns pelo ano!', { pose: 'aprovando' })
    ],
    exercicios: ex('Festival', [
      G(F7.sac[1], COMB, true),
      G(F6.m2[0], M2),
      G(DESC[0], M2),
      G(M3C[3], M3, true),
      G(FRACO.m2, M2),
      mc('Qual destes é um sacrifício clássico contra o roque?', ['O bispo em h7', 'O peão em a3'], 0)
    ]),
    avaliacao: [
      G(ABRE.sac[0], COMB, true),
      G(M3C[7], M3, true),
      G(NE7M2[3], M2, true),
      G(F7.m2[1], M2, true)
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Encerrar o ano com um torneio oficial: relógio, anotação e muitas combinações.',
    atividade: 'Torneio de encerramento em 5 rodadas (sistema suíço), com relógio e anotação, e entrega dos certificados do ano.',
    abertura: 'Último dia do ano: torneio e festa!',
    teoria: [
      passo(ini, 'Último dia: **torneio de encerramento**, com relógio, anotação e as regras oficiais.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Lembre: antes de cada lance, veja a ameaça do adversário. Depois procure os xeques, as capturas e as ameaças!', { pose: 'pensativo' }),
      passo(ini, 'Parabéns pelo ano! Bom torneio!', { pose: 'comemorando' })
    ],
    exercicios: ex('Aquecimento', [
      G(F7.m2[0], M2),
      G(COLUNA.m1, M1),
      mc('O mate em 2 precisa funcionar contra…', ['Todas as respostas do adversário', 'A resposta mais fácil'], 0)
    ]),
    avaliacao: [
      G(NE7M2[0], M2),
      mc('Peça tocada…', ['Peça jogada', 'Pode trocar'], 0)
    ] });
}

module.exports = A;
