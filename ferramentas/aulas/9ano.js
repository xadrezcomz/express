// 9º ano (14 e 15 anos): estratégia de verdade e o primeiro torneio. 32 aulas, 4 bimestres de 8.
// Base: currículo de referência "Xadrez do Básico ao Primeiro Torneio" (estrutura de peões,
// profilaxia, análise de partidas e preparação para torneio).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida (a atividade).
// A aula 1 é uma revisão geral. O 5º ano já apresentou as estruturas de peões em posições simples;
// aqui elas aparecem em posições reais de abertura, com o plano de cada lado. As posições vêm de
// lances de verdade (notação em inglês aqui no código; na tela, a notação em português) e os lances
// pedidos foram conferidos com o Stockfish (ferramentas/confere-stockfish.js).
'use strict';
const { X, F, depoisDe, passo, mc, casa, lance, cor } = require('./base');
const revisaoBasica = require('./revisao');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances';
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
const azul = (de, para) => ({ de, para, cor: 'azul' });

// lances em notação algébrica (inglês) → lista UCI, a partir da inicial ou de uma posição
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
const comFen = (antes, pergunta, opcoes, correta, explicacao) => mc(pergunta, opcoes, correta, explicacao, { fen: P(antes) });

// linhas de abertura usadas nas estruturas
const PANOV = 'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O O-O Re1';
const TARRASCH = 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5';
const NIMZO = 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3';
const SVESH = 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6';
const PEND = 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 exd5 Bd3 Bb7 O-O c5 dxc5 bxc5';
const FRANCESA = 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3';
const INDIA = 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7';
const CARLSBAD = 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O Qc2 Nbd7 Nf3 Re8 O-O Nf8';
const ITALIANA = 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O';

// ================================================================ 1º BIMESTRE: estrutura de peões
{
  const CO = F('Kg1 Pf2 Pg2 Ph2 Re1 kg8 pf7 pg7 ph7');
  aula({ revisaoGeral: true, titulo: 'Revisão geral: táticas, finais e aberturas', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) as táticas, os mates, os finais e os princípios de abertura, e apresentar o ano: estratégia, análise e torneio.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre com relógio (10 minutos para cada); depois, os dois olham juntos o lance que decidiu a partida.',
    abertura: 'Bem-vindos ao 9º ano! O ano de pensar como um enxadrista de torneio.',
    teoria: [
      passo(ini, 'Bem-vindos ao 9º ano! Neste ano: **estrutura de peões**, **profilaxia** (pensar no plano do adversário), **análise** de partidas famosas e a **preparação para o torneio**.', { pose: 'apresentando', ilustra: 'festa' }),
      ...revisaoBasica(),
      passo(P(PANOV), 'Um gostinho do ano: os peões formam o **esqueleto** da posição. Eles quase não voltam atrás e decidem onde as peças ficam bem. Aqui, o peão branco de d4 está sozinho: é um **peão isolado**.', { destaques: cor(['d4'], 'amarelo') }),
      passo(ini, 'E uma pergunta para fazer a cada lance, o ano inteiro: **o que o adversário quer fazer?** É a base da profilaxia.', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      lance(F('Kg1 Pg2 Ph2 Nd5 kg8 qc6 pg7 ph7'), 'Ache o garfo do cavalo branco', ['d5e7']),
      lance(F('Kg1 Pf2 Pg2 Ph2 Rd1 Qd5 kg8 pf7 pg7 ph7 rd8 qb6'), M2, ['d5d8', 'b6d8', 'd1d8']),
      lance(F('Kd4 kd7 Pe4'), 'As brancas jogam e vencem. Qual é o lance do rei branco?', ['d4d5']),
      mc('Na abertura, o mais importante é…', ['Desenvolver as peças, lutar pelo centro e rocar', 'Mexer a dama logo'], 0)
    ]),
    avaliacao: [
      lance(F('Kh1 Pg2 Ph2 Rc1 kg8 pf7 pg7 ph7 qa2'), 'Dê xeque-mate em 1 lance', ['c1c8']),
      mc('A posição de Lucena é para…', ['Vencer, construindo a ponte', 'Empatar'], 0),
      mc('Profilaxia é…', ['Pensar no plano do adversário e impedi-lo', 'Trocar todas as peças'], 0)
    ] });
}
{
  const IS = P(PANOV), TA = P(TARRASCH + ' cxd4 Nxd4');
  aula({ titulo: 'O peão isolado: atacar e bloquear', icone: '🧍', ilustra: 'alvo',
    objetivo: 'Jogar com e contra o peão isolado da dama: quem o tem ataca e prepara a ruptura d4-d5; quem joga contra bloqueia a casa da frente e troca peças.',
    atividade: 'Partidas a partir da posição do peão isolado (Caro-Kann, Ataque Panov). Um lado ataca com o peão isolado, o outro bloqueia; depois troquem.',
    abertura: 'Um peão sozinho no centro: força ou fraqueza? Depende de quem joga!',
    teoria: [
      passo(IS, 'O peão branco de d4 é **isolado**: não há peão branco nas colunas c e e para protegê-lo.', { pose: 'apresentando', ilustra: 'alvo', destaques: cor(['d4'], 'amarelo') }),
      passo(IS, 'A vantagem de quem tem o isolado: **espaço** e casas boas para as peças (e5 e c5), e colunas semiabertas para as torres.', { destaques: cor(['e5', 'c5'], 'verde') }),
      passo(IS, 'A fraqueza: a casa da frente, **d5**, nunca pode ser atacada por um peão branco. É a casa ideal para uma peça preta **bloquear**.', { destaques: cor(['d5'], 'azul') }),
      passo(TA, 'Do outro lado: aqui o isolado é preto (em d5), e o cavalo branco de d4 está na frente dele, bloqueando.', { destaques: cor(['d5'], 'vermelho') }),
      passo(ini, 'Com o isolado: **ataque**, mantenha as peças e procure a ruptura **d4-d5**. Contra o isolado: **bloqueie** a casa da frente e **troque peças**: no final, o isolado é só fraco.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: o isolado é forte no meio-jogo e fraco no final.', { pose: 'aprovando' })
    ],
    exercicios: ex('O peão isolado', [
      casa(P(PANOV + ' Bf6'), 'Toque no peão branco isolado', ['d4']),
      J(TARRASCH + ' cxd4', 'Nxd4', 'Recupere o peão: pegue em d4 com o cavalo branco, na frente do peão isolado'),
      mc('Contra o peão isolado, o melhor é…', ['Bloquear a casa da frente e trocar peças', 'Trocar todos os peões'], 0),
      casa(P(TARRASCH + ' cxd4 Nxd4 h6'), 'Toque no peão preto isolado', ['d5'])
    ]),
    avaliacao: [
      mc('Quem tem o peão isolado deve…', ['Atacar e manter as peças no tabuleiro', 'Trocar as peças e ir para o final'], 0),
      comFen(PANOV + ' Bf6 Be4', 'Qual casa é a melhor para as pretas bloquearem o peão branco isolado?', ['d5', 'e5'], 0),
      mc('No final, o peão isolado costuma ser…', ['Uma fraqueza', 'Uma força'], 0)
    ] });
}
{
  const NI = P(NIMZO), PE = P(PEND);
  aula({ titulo: 'Peões dobrados e peões pendentes', icone: '👥', ilustra: 'tres',
    objetivo: 'Avaliar os peões dobrados (fraqueza em troca de colunas e do par de bispos) e os peões pendentes (c e d lado a lado, sem vizinhos), e saber quando avançá-los.',
    atividade: 'Partidas a partir da Defesa Nimzo-Índia com os peões dobrados (1.d4 Cf6 2.c4 e6 3.Cc3 Bb4 4.a3 Bxc3+ 5.bxc3). Quem ficou com os dobrados tenta usar o par de bispos.',
    abertura: 'Peão dobrado é sempre ruim? Nem sempre!',
    teoria: [
      passo(NI, 'Na Nimzo-Índia, as pretas trocam o bispo pelo cavalo e as brancas ficam com **peões dobrados** em c3 e c4.', { pose: 'apresentando', ilustra: 'tres', destaques: cor(['c3', 'c4'], 'amarelo') }),
      passo(NI, 'Em troca, as brancas têm o **par de bispos** e a coluna b semiaberta. Os dobrados são um alvo (sobretudo c4), mas também controlam casas do centro.', { destaques: cor(['b4', 'd4', 'd5'], 'verde') }),
      passo(PE, '**Peões pendentes**: os peões pretos de c5 e d5, lado a lado, sem peões nas colunas b e e. Eles controlam o centro…', { destaques: cor(['c5', 'd5'], 'amarelo') }),
      passo(PE, '…mas podem virar alvos. O avanço de um deles cria uma casa fraca para o adversário. O avanço certo, na hora certa, abre linhas para o ataque.', { pose: 'pensativo', destaques: cor(['b4', 'e4'], 'vermelho') }),
      passo(ini, 'Resumo: **dobrados** = fraqueza com compensação; **pendentes** = força no centro, mas cuidado com os ataques.', { pose: 'aprovando' })
    ],
    exercicios: ex('Dobrados e pendentes', [
      casa(P(NIMZO + ' O-O'), 'Toque num peão branco dobrado', ['c3', 'c4']),
      casa(P('e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6'), 'Toque num peão preto dobrado', ['c6', 'c7']),
      casa(P(PEND + ' Rc1'), 'Toque num peão preto pendente', ['c5', 'd5']),
      mc('Na Nimzo-Índia, a compensação das brancas pelos dobrados é…', ['O par de bispos', 'Um peão a mais'], 0)
    ]),
    avaliacao: [
      mc('Peões pendentes são…', ['Dois peões lado a lado nas colunas c e d, sem peões vizinhos', 'Dois peões na mesma coluna'], 0),
      comFen(PEND + ' Qe2', 'Os peões pretos de c5 e d5 são…', ['Pendentes', 'Dobrados'], 0),
      mc('O que acontece quando um peão pendente avança?', ['Ele deixa para trás uma casa fraca', 'Ele vira dama'], 0)
    ] });
}
{
  const SV = P(SVESH), FR = P(FRANCESA);
  aula({ titulo: 'Peão atrasado e cadeia de peões', icone: '⛓️', ilustra: 'escada',
    objetivo: 'Reconhecer o peão atrasado e a casa fraca na frente dele (a Siciliana Sveshnikov), e atacar a base de uma cadeia de peões (a Francesa).',
    atividade: 'Partidas começando na Francesa Avanço (1.e4 e6 2.d4 d5 3.e5 c5). As pretas atacam a base d4; as brancas defendem a cadeia.',
    abertura: 'Cadeia de peões: onde está o ponto fraco? Na base!',
    teoria: [
      passo(SV, 'Na Siciliana Sveshnikov, o peão preto de d6 é **atrasado**: não pode avançar com segurança e nenhum peão preto o protege.', { pose: 'apresentando', ilustra: 'escada', destaques: cor(['d6'], 'amarelo') }),
      passo(SV, 'Na frente dele, a casa **d5** é fraca para as pretas: o cavalo branco adora ir para lá.', { destaques: cor(['d5'], 'verde') }),
      passo(FR, 'Na Francesa Avanço, os peões brancos de d4 e e5 formam uma **cadeia**. O peão da frente é protegido pelo de trás.', { destaques: cor(['d4', 'e5'], 'amarelo') }),
      passo(FR, 'O ponto fraco é a **base** da cadeia, o peão de d4: ninguém de peão o protege. As pretas o atacam com c5, o cavalo e a dama.', { setas: [verm('c5', 'd4'), verm('c6', 'd4')] }),
      passo(ini, 'Resumo: na frente do **peão atrasado** há uma **casa fraca**; numa **cadeia**, ataque a **base**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Atrasado e cadeia', [
      J(SVESH + ' Bg5 a6 Na3 b5 Bxf6 gxf6', 'Nd5', 'Leve o cavalo branco de c3 para d5, a casa fraca das pretas'),
      casa(P(FRANCESA + ' Qb6'), 'Toque na base da cadeia de peões brancos', ['d4']),
      J(FRANCESA + ' Bd7 a3', 'Qb6', 'Ataque a base da cadeia: leve a dama preta para b6'),
      mc('O peão atrasado é fraco porque…', ['Não pode avançar e nenhum peão o protege', 'Já avançou demais'], 0)
    ]),
    avaliacao: [
      J(INDIA + ' Ne1 Nd7 Nd3', 'f5', 'Ataque a base da cadeia branca: avance o peão preto para f5'),
      mc('Numa cadeia de peões, o melhor alvo é…', ['A base', 'O peão da frente'], 0),
      comFen(SVESH + ' Bg5 a6 Na3', 'Qual casa é a fraqueza das pretas nesta posição?', ['d5', 'f5'], 0)
    ] });
}
{
  const CB = P(CARLSBAD + ' Rab1');
  aula({ titulo: 'O ataque de minoria', icone: '🐜', ilustra: 'soldado',
    objetivo: 'Conhecer a estrutura Carlsbad (Gambito da Dama, variante das trocas) e o ataque de minoria: dois peões contra três, para criar uma fraqueza no lado da dama das pretas.',
    atividade: 'Partidas começando na estrutura Carlsbad. As brancas fazem o ataque de minoria (b4-b5); as pretas procuram jogo no lado do rei.',
    abertura: 'Dois peões atacando três? Parece estranho, mas funciona!',
    teoria: [
      passo(CB, 'A estrutura **Carlsbad**: no lado da dama, as brancas têm dois peões (a e b) e as pretas três (a, b e c).', { pose: 'apresentando', ilustra: 'soldado', destaques: cor(['a2', 'b2', 'a7', 'b7', 'c6'], 'amarelo') }),
      passo(CB, 'O **ataque de minoria**: as brancas avançam b4 e b5, com a minoria (2 peões) contra a maioria (3).', { setas: [amar('b2', 'b4')] }),
      passo(CB, 'Depois de b5 e a troca em c6, o peão preto de c6 (ou de d5) fica **fraco**, e as peças brancas o atacam.', { destaques: cor(['c6', 'd5'], 'vermelho') }),
      passo(ini, 'Enquanto isso, as pretas costumam jogar no lado do **rei**, com as peças. É uma corrida de planos!', { pose: 'pensativo' }),
      passo(ini, 'Resumo: na Carlsbad, as brancas fazem o **ataque de minoria** para criar uma fraqueza no lado da dama.', { pose: 'aprovando' })
    ],
    exercicios: ex('Ataque de minoria', [
      J(CARLSBAD + ' Rab1 Ng6', 'b4', 'Comece o ataque de minoria: avance o peão branco de b2 para b4'),
      mc('No ataque de minoria, as brancas atacam com…', ['Dois peões contra três', 'Três peões contra dois'], 0),
      J(CARLSBAD + ' Rab1 Ng6 b4 a6 a4 Bd6', 'b5', 'Continue o ataque de minoria: avance o peão branco para b5'),
      mc('O objetivo do ataque de minoria é…', ['Criar um peão fraco no lado da dama das pretas', 'Dar mate no rei preto'], 0)
    ]),
    avaliacao: [
      comFen(CARLSBAD + ' Rab1 Ng6 b4', 'Qual peão das brancas vai avançar em seguida no ataque de minoria?', ['O de b4, para b5', 'O de h2, para h4'], 0),
      mc('A estrutura Carlsbad aparece em qual abertura?', ['Gambito da Dama, variante das trocas', 'Defesa Siciliana'], 0),
      mc('Enquanto as brancas fazem o ataque de minoria, as pretas costumam…', ['Procurar jogo no lado do rei', 'Ficar paradas'], 0)
    ] });
}
{
  const SV = P(SVESH + ' Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5'), IT = P(ITALIANA);
  aula({ titulo: 'Casas fracas e postos avançados', icone: '🏕️', ilustra: 'castelo',
    objetivo: 'Encontrar as casas fracas do adversário (que nenhum peão dele pode atacar) e transformá-las em postos avançados para as peças, principalmente o cavalo.',
    atividade: 'Caça às casas fracas: em cada partida, depois do 10º lance, os dois jogadores param e apontam uma casa fraca do adversário.',
    abertura: 'Uma casa que nenhum peão pode atacar: lugar perfeito para um cavalo!',
    teoria: [
      passo(SV, 'O cavalo branco de d5 está num **posto avançado**: no campo das pretas, protegido, e nenhum peão preto pode expulsá-lo.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['d5'], 'verde') }),
      passo(SV, 'Uma **casa fraca** é a que nenhum peão do dono pode mais atacar. Ela aparece quando os peões avançam: peão não volta atrás!', { destaques: cor(['f5'], 'vermelho') }),
      passo(IT, 'Por isso, antes de avançar um peão, pergunte: **que casas eu deixo para trás?**', { pose: 'pensativo' }),
      passo(ini, 'O cavalo é a peça que mais gosta de postos avançados: lá ele ataca muitas casas e não pode ser expulso.', { pose: 'atencao' }),
      passo(ini, 'Resumo: ache as **casas fracas** dele e ocupe-as com as suas peças, de preferência um cavalo.', { pose: 'aprovando' })
    ],
    exercicios: ex('Postos avançados', [
      mc('Posto avançado é uma casa…', ['No campo do adversário, protegida, que nenhum peão dele pode atacar', 'Na primeira fileira'], 0),
      J(SVESH + ' Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3', 'Bg5', 'Jogue Bg5: as pretas tentam trocar o bispo pelo cavalo forte de d5'),
      mc('Qual peça mais gosta de um posto avançado?', ['O cavalo', 'A torre'], 0),
      comFen(SVESH + ' Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5', 'Depois de ...f5, qual casa continua sendo a grande fraqueza das pretas?', ['d5', 'e4'], 0)
    ]),
    avaliacao: [
      mc('Casa fraca é a que…', ['Nenhum peão do dono pode mais atacar', 'Está vazia'], 0),
      mc('Por que pensar antes de avançar um peão?', ['Peão não volta atrás e deixa casas fracas', 'Porque o peão vale pouco'], 0),
      comFen(SVESH + ' Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5 Bd3', 'Onde está o cavalo branco forte?', ['Em d5, no posto avançado', 'Em a3'], 0)
    ] });
}
{
  const IS = P(PANOV + ' Bf6 Be4 Nce7'), KI = P(INDIA + ' Ne1 Nd7 Nd3 f5');
  aula({ titulo: 'Rupturas: abrir linhas com peões', icone: '💥', ilustra: 'raio',
    objetivo: 'Usar a ruptura de peões no meio-jogo para abrir linhas para as peças: a ruptura d4-d5 do peão isolado e as rupturas f5 e c5 contra as cadeias.',
    atividade: 'Partidas a partir da Índia do Rei com os centros fechados. Cada lado escolhe a sua ruptura (pretas f5, brancas c5) e a prepara antes de jogar.',
    abertura: 'Peões travados? Uma ruptura abre o jogo!',
    teoria: [
      passo(KI, 'Na Índia do Rei, os centros estão travados. As pretas rompem com **f5**, atacando a base da cadeia branca (e4).', { pose: 'apresentando', ilustra: 'raio', destaques: cor(['f5', 'e4'], 'vermelho') }),
      passo(KI, 'As brancas respondem com a sua ruptura no lado da dama: **c5**, contra o peão preto de d6.', { destaques: cor(['c4', 'd6'], 'azul') }),
      passo(IS, 'Com o peão isolado, a ruptura é **d4-d5**: ela abre linhas para as peças brancas, que estão mais ativas.', { destaques: cor(['d4', 'd5'], 'amarelo') }),
      passo(ini, 'Antes de romper, **prepare**: as peças precisam estar prontas para usar as linhas que vão abrir.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: a **ruptura** abre linhas. Rompa no lado onde suas peças estão mais fortes.', { pose: 'aprovando' })
    ],
    exercicios: ex('Rupturas', [
      J(INDIA + ' Ne1 Nd7 f3', 'f5', 'Rompa com o peão preto: avance para f5'),
      mc('Na Índia do Rei com o centro fechado, as brancas rompem no…', ['Lado da dama, com c5', 'Lado do rei, com f4'], 0),
      J(FRANCESA + ' Qb6 a3 Bd7 b4 cxd4 cxd4 Rc8 Be3 Nge7 Bd3 Nf5 Bxf5 exf5 Nc3 Be6 O-O h6', 'Nh4', 'Jogue Ch4: o cavalo branco ataca o peão preto de f5'),
      mc('Antes de uma ruptura, é preciso…', ['Preparar as peças para usar as linhas abertas', 'Trocar as damas'], 0)
    ]),
    avaliacao: [
      J(INDIA + ' Nd2 a5 Rb1 Nd7 a3', 'f5', 'Rompa com o peão preto: avance para f5'),
      mc('Ruptura é…', ['Um avanço de peão que abre linhas', 'Uma troca de damas'], 0),
      mc('Com o peão isolado em d4, a ruptura das brancas é…', ['d4-d5', 'b2-b4'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 1º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar as estruturas de peões (isolado, dobrados, pendentes, atrasado, cadeia, Carlsbad, casas fracas e rupturas) e jogar o torneio do bimestre.',
    atividade: 'Torneio da turma com relógio. Depois de cada partida, os dois dizem qual estrutura de peões apareceu.',
    abertura: 'Os peões contam a história da partida. Vamos revisar!',
    teoria: [
      passo(P(PEND), 'Neste bimestre: **isolado**, **dobrados**, **pendentes**, **atrasado** e **casa fraca**, **cadeia**, **ataque de minoria** e **rupturas**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'No torneio: quando não souber o que fazer, olhe os peões. Eles dizem onde estão as fraquezas e para onde vão as peças.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      casa(P(PANOV + ' Bf6 Be4'), 'Toque no peão branco isolado', ['d4']),
      casa(P(NIMZO + ' c5'), 'Toque num peão branco dobrado', ['c3', 'c4']),
      J(FRANCESA + ' Bd7 Be2', 'Qb6', 'Ataque a base da cadeia: leve a dama preta para b6'),
      J(CARLSBAD + ' Rab1 Bd6', 'b4', 'Comece o ataque de minoria: avance o peão branco de b2 para b4'),
      mc('Contra o peão isolado, a casa ideal para bloquear é…', ['A casa da frente dele', 'A casa de trás'], 0)
    ]),
    avaliacao: [
      casa(P(SVESH + ' Bg5 a6'), 'Toque no peão preto atrasado', ['d6']),
      mc('Numa cadeia de peões, ataque…', ['A base', 'O peão da frente'], 0),
      mc('Ataque de minoria: quantos peões contra quantos?', ['Dois contra três', 'Três contra dois'], 0)
    ] });
}

// ================================================================ 2º BIMESTRE: profilaxia e o pensamento
{
  const SC = P('e4 e5 Bc4 Nc6 Qh5'), IT = P(ITALIANA);
  aula({ titulo: 'O que o adversário quer?', icone: '👀', ilustra: 'lupa',
    objetivo: 'Criar o hábito de, antes de cada lance, perguntar qual é a ameaça do último lance do adversário.',
    atividade: 'Partidas com uma regra: antes de jogar, cada um diz em voz alta o que o lance do adversário ameaça. Quem esquecer de dizer perde 30 segundos no relógio.',
    abertura: 'A pergunta mais importante do xadrez: o que ele quer?',
    teoria: [
      passo(SC, 'A dama branca foi para h5. O que ela quer? Ela e o bispo branco miram o peão preto de f7: a ameaça é **Dxf7**, com mate!', { pose: 'apresentando', ilustra: 'lupa', setas: [verm('h5', 'f7'), verm('c4', 'f7')] }),
      passo(SC, 'Quem não pergunta, cai. Quem pergunta, defende: g6 ou De7 protegem o peão.', { destaques: cor(['f7'], 'azul') }),
      passo(IT, 'Nem toda ameaça é tática. Às vezes o adversário quer **cravar** uma peça, **trocar** a sua melhor peça ou **ganhar espaço**.', { pose: 'pensativo' }),
      passo(ini, 'Antes de cada lance, três perguntas: o que ele **ameaça**? O que ele **quer fazer depois**? E só então: o que **eu** quero?', { pose: 'atencao' }),
      passo(ini, 'Resumo: **leia o lance do adversário** antes de pensar no seu.', { pose: 'aprovando' })
    ],
    exercicios: ex('O que ele quer?', [
      J('e4 e5 Bc4 Nc6 Qf3', 'Nf6', 'Defenda o peão de f7: leve o cavalo preto para f6, tapando a dama branca'),
      comFen('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5', 'O que o cavalo branco de g5 pode fazer agora?', ['Capturar em f7, atacando a dama e a torre pretas', 'Dar mate em h7'], 0),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5', 'd5', 'Defenda-se com contra-ataque: avance o peão preto para d5, fechando a diagonal do bispo branco'),
      mc('Antes de pensar no seu lance, pergunte…', ['O que o lance do adversário ameaça', 'Qual peça é a mais bonita'], 0)
    ]),
    avaliacao: [
      comFen('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', 'Qual é a ideia tática das brancas aqui?', ['Cxe5: o bispo preto de g4 fica sem defesa e há o mate de Légal', 'Nenhuma'], 0),
      comFen('d4 d5 Bf4 Nf6 e3 c5 Nd2 Qb6', 'O que a dama preta de b6 ataca?', ['O peão branco de b2', 'O rei branco'], 0),
      mc('Ameaça não é só tática. Ela também pode ser…', ['Um plano: ganhar espaço, trocar uma peça boa, cravar', 'Uma regra do torneio'], 0)
    ] });
}
{
  const IT = P(ITALIANA), H3 = P(ITALIANA + ' h3');
  aula({ titulo: 'Profilaxia: impedir o plano do adversário', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Fazer lances profiláticos: impedir antes de acontecer uma cravada, uma ameaça de mate no corredor ou a melhor jogada do adversário.',
    atividade: 'Partidas em que cada jogador, uma vez por partida, anota um lance profilático que fez (ou poderia ter feito). No fim, a dupla compara.',
    abertura: 'O melhor remédio é a prevenção!',
    teoria: [
      passo(IT, 'Na Abertura Italiana, as pretas gostariam de jogar Bg4, cravando o cavalo branco de f3 contra a dama.', { pose: 'apresentando', ilustra: 'escudo', setas: [verm('c8', 'g4')] }),
      passo(H3, 'A **profilaxia**: h3! Agora o bispo preto não pode mais ir para g4. As brancas impediram o plano antes de ele acontecer.', { destaques: cor(['g4'], 'azul') }),
      passo(F('Kg1 Pf2 Pg2 Ph3 Re1 Qd2 kg8 pf7 pg7 ph7 re8 qd7'), 'Outro lance profilático famoso: abrir uma **casa de fuga** para o rei (aqui h3 já foi jogado), para nunca levar mate no corredor.', { destaques: cor(['h2'], 'verde') }),
      passo(ini, 'O grande mestre da profilaxia foi **Aron Nimzowitsch**, e depois **Tigran Petrosian**, campeão mundial: eles impediam os planos do adversário antes de pensar nos próprios.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: descubra o plano do adversário e **impeça-o antes**. É a profilaxia.', { pose: 'aprovando' })
    ],
    exercicios: ex('Profilaxia', [
      J(ITALIANA + ' Re1 a6', 'h3', 'Jogue h3: impeça a cravada do bispo preto em g4'),
      lance(F('Kg1 Pf2 Pg2 Ph2 Rd1 Qc2 kg8 pf7 pg7 ph7 rd8 qc7'), 'Jogue h3: abra uma casa de fuga para o rei branco', ['h2h3']),
      mc('Lance profilático é…', ['Um lance que impede o plano do adversário', 'Um lance que dá xeque'], 0),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O h3 a6 Re1', 'h6', 'Jogue h6: impeça o cavalo branco de ir para g5')
    ]),
    avaliacao: [
      lance(F('Kg1 Pf2 Pg2 Ph3 Rd1 Qe2 kg8 pf7 pg7 ph7 rd8 qc7', 'b'), 'Jogue h6: abra uma casa de fuga para o rei preto', ['h7h6']),
      mc('Qual campeão mundial ficou famoso pela profilaxia?', ['Tigran Petrosian', 'Paul Morphy'], 0),
      mc('O lance h3 na Italiana serve para…', ['Impedir o bispo preto de ir para g4', 'Atacar o rei preto'], 0)
    ] });
}
{
  const PIOR = P(ITALIANA + ' a4 a5 Re1 Ne7 Nbd2 Ng6 Nf1 h6 Ng3');
  aula({ titulo: 'A pior peça e a manobra', icone: '🔧', ilustra: 'escada',
    objetivo: 'Encontrar a pior peça e levá-la, com uma manobra de vários lances, para uma casa melhor (como o caminho Cb1-d2-f1-g3 na Italiana).',
    atividade: 'Partidas lentas: duas vezes por partida, antes de jogar, cada um aponta a sua pior peça e diz para onde ela deveria ir.',
    abertura: 'Uma peça ruim é como um jogador no banco de reservas!',
    teoria: [
      passo(ini, 'Quando não há tática nem plano claro, pergunte: **qual é a minha pior peça?** Melhorar a pior peça quase sempre é um bom lance.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(PIOR, 'Na Italiana, o cavalo branco de b1 não tinha uma boa casa. Ele fez a **manobra** b1-d2-f1-g3 e agora mira f5 e h5.', { destaques: cor(['g3', 'f5', 'h5'], 'verde') }),
      passo(PIOR, 'O cavalo preto fez o mesmo do outro lado: c6-e7-g6. Manobras assim, de 3 ou 4 lances, são típicas das posições fechadas.', { destaques: cor(['g6'], 'azul') }),
      passo(ini, 'Uma peça ruim pode ser: um bispo preso atrás dos próprios peões, um cavalo na borda, uma torre sem coluna.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: ache a **pior peça** e faça a **manobra** para levá-la a uma casa boa.', { pose: 'aprovando' })
    ],
    exercicios: ex('A pior peça', [
      J(ITALIANA + ' a4 a5 Re1 Ne7', 'Nbd2', 'Comece a manobra: leve o cavalo branco de b1 para d2'),
      J(ITALIANA + ' a4 a5 Re1 Ne7 Nbd2 Ng6', 'Nf1', 'Continue a manobra: leve o cavalo branco de d2 para f1'),
      mc('Qual destas costuma ser uma peça ruim?', ['Um bispo preso atrás dos próprios peões', 'Uma torre numa coluna aberta'], 0),
      J(ITALIANA + ' a4 a5 Re1', 'Ne7', 'Comece a manobra das pretas: leve o cavalo preto de c6 para e7, a caminho de g6')
    ]),
    avaliacao: [
      mc('Sem tática e sem plano claro, um bom lance é…', ['Melhorar a pior peça', 'Avançar um peão qualquer'], 0),
      comFen(ITALIANA + ' a4 a5 Re1 Ne7 Nbd2 Ng6 Nf1 h6', 'Para onde vai o cavalo branco de f1 na manobra?', ['Para g3, mirando f5 e h5', 'De volta para b1'], 0),
      mc('Uma manobra é…', ['Uma sequência de lances para levar uma peça a uma casa melhor', 'Uma troca de peças'], 0)
    ] });
}
{
  const C1 = F('Kh1 kc6 Re8 rc2 Pg2'), C2 = F('Ka1 ke5 Qh6 qb8');
  aula({ titulo: 'Lances candidatos e cálculo', icone: '🤔', ilustra: 'quebracabeca',
    objetivo: 'Calcular com método: listar os lances candidatos (xeques, capturas e ameaças primeiro), calcular cada um até o fim e só então escolher.',
    atividade: 'Partidas com relógio mais lento. Antes de cada captura ou xeque, o jogador anota na súmula os candidatos que considerou.',
    abertura: 'Grandes jogadores não calculam tudo: calculam os lances certos!',
    teoria: [
      passo(ini, 'Os **lances candidatos** são os lances que merecem ser calculados. Comece pelos lances **forçantes**: **xeques**, **capturas** e **ameaças**.', { pose: 'apresentando', ilustra: 'quebracabeca' }),
      passo(C1, 'Aqui, um xeque merece atenção: a torre branca em c8 dá xeque e mira a torre preta de c2, atrás do rei preto.', { setas: [verm('e8', 'c8')] }),
      passo(C1, 'Calcule até o fim: Tc8+, o rei preto sai da coluna, e Txc2.', { animacao: ['e8c8', 'c6d5', 'c8c2'] }),
      passo(ini, 'Método: 1) liste os candidatos; 2) calcule cada um até uma posição tranquila; 3) compare e escolha. **Não jogue o primeiro lance que vier à cabeça.**', { pose: 'pensativo' }),
      passo(C2, 'Sua vez: liste os xeques da dama branca e ache o que ganha a dama preta!', { pose: 'curioso', interativo: { lance: 'h6h2', acerto: 'Espeto! O rei preto sai e a dama preta cai.' } }),
      passo(ini, 'Resumo: **xeques, capturas e ameaças** primeiro. Calcule até o fim e só então jogue.', { pose: 'aprovando' })
    ],
    exercicios: ex('Candidatos', [
      lance(F('Kh1 kd6 Rf8 rd2 Pg2'), 'Ache o espeto da torre branca', ['f8d8']),
      lance(F('Kg1 Pf2 Pg2 Ph2 Re1 Qe4 kg8 pf7 pg7 ph7 re8 qc6'), M2, ['e4e8', 'c6e8', 'e1e8']),
      mc('Quais lances você examina primeiro?', ['Xeques, capturas e ameaças', 'Lances de peão de torre'], 0),
      lance(F('Kh1 kd5 Qa6 qg8'), 'Ache o espeto da dama branca', ['a6a2'])
    ]),
    avaliacao: [
      lance(F('Kg1 Pg2 Ph2 Nf5 kg8 qc6 pg7 ph7'), 'Ache o garfo do cavalo branco', ['f5e7']),
      mc('Calcular "até o fim" quer dizer até…', ['Uma posição tranquila, sem capturas nem xeques pendentes', 'O fim da partida'], 0),
      mc('Por que não jogar o primeiro lance que vem à cabeça?', ['Pode haver um candidato melhor', 'Porque o relógio não deixa'], 0)
    ] });
}
{
  const BB = P('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2');
  aula({ titulo: 'Trocas certas e trocas erradas', icone: '🔄', ilustra: 'balanca',
    objetivo: 'Decidir as trocas pela posição, não pelo valor das peças: trocar a peça ativa do adversário, guardar as suas peças boas e trocar o bispo bom dele.',
    atividade: 'Partidas em que, a cada troca, quem a fez explica: qual peça boa ou ruim saiu do tabuleiro?',
    abertura: 'Bispo por cavalo vale 3 por 3. Mas nem toda troca é igual!',
    teoria: [
      passo(ini, 'Uma troca "igual" no valor pode ser boa ou ruim. Pergunte: **qual peça sai**? A mais ativa ou a mais passiva?', { pose: 'apresentando', ilustra: 'balanca' }),
      passo(BB, 'Na Espanhola, as brancas guardam o bispo de casas claras recuando-o para c2: ele é o melhor atacante delas. As pretas queriam trocá-lo com o cavalo.', { destaques: cor(['c2'], 'verde'), setas: [azul('a5', 'c4')] }),
      passo(F('Kg1 Ne2 Pa2 Pb2 Pd3 Pf2 Pg2 Ph2 kg8 nd4 pa7 pb7 pc5 pd6 pe5 pf7 pg7 ph7'), 'Regras práticas: troque a **melhor peça** do adversário. Aqui o cavalo preto de d4 é o rei do tabuleiro, e nenhum peão branco pode expulsá-lo: o cavalo branco se troca por ele.', { pose: 'pensativo', setas: [amar('e2', 'd4')], destaques: cor(['d4'], 'vermelho') }),
      passo(F('Kg1 Be2 Nf3 Pa2 Pb2 Pc4 Pd5 Pe4 Pf2 Pg2 Ph2 kg8 nd7 bg4 pa7 pb7 pc5 pd6 pe5 pf7 pg7 ph7'), 'Troque também a sua **pior peça** pela melhor dele. O bispo branco de e2 é ruim, preso atrás dos peões em casas claras; o bispo preto de g4 está ativo. Se o bispo preto capturar em f3, o bispo branco recaptura e sai do muro de peões. E quem defende troca os atacantes, para o ataque perder a força.', { setas: [verm('g4', 'f3')], destaques: cor(['e2'], 'amarelo') }),
      passo(F('Ke3 ke5 Rd1 rd5 Pa4 Pg3 Ph3 pg6 ph5'), 'E lembre: quem tem **vantagem de material** quer trocar peças. Aqui as brancas têm um peão a mais: a torre branca captura em d5 e o final de peões fica fácil. Quem tem espaço evita trocas que aliviam o adversário.', { pose: 'atencao', setas: [amar('d1', 'd5')] }),
      passo(ini, 'Resumo: troque pensando em **quem fica melhor depois**, não só no valor das peças.', { pose: 'aprovando' })
    ],
    exercicios: ex('Trocas', [
      mc('Quem está se defendendo, de um ataque, deve…', ['Trocar as peças que atacam', 'Evitar todas as trocas'], 0),
      comFen('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5', 'Por que as brancas recuaram o bispo para c2 em vez de deixá-lo ser trocado?', ['É a melhor peça de ataque delas', 'Porque o bispo vale mais que o cavalo'], 0),
      mc('Com vantagem de material, você…', ['Troca peças', 'Evita trocas'], 0),
      J('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5', 'Bc2', 'Guarde o bispo bom: leve o bispo branco para c2')
    ]),
    avaliacao: [
      mc('Qual é uma boa troca?', ['A sua pior peça pela melhor peça dele', 'A sua melhor peça pela pior dele'], 0),
      mc('Duas peças valem o mesmo número de pontos. A troca é sempre igual?', ['Não: depende de qual peça é mais ativa', 'Sim, sempre'], 0),
      mc('Quem tem menos espaço costuma querer…', ['Trocar peças para respirar', 'Manter todas as peças'], 0)
    ] });
}
{
  aula({ titulo: 'Defesa ativa e o contra-ataque', icone: '⚔️', ilustra: 'escudo',
    objetivo: 'Defender com atividade: contra-atacar em vez de só proteger, criar ameaças próprias e usar o xeque perpétuo para salvar posições ruins.',
    atividade: 'Partidas começando com um peão a menos para um lado. Quem está atrás tenta criar ameaças e contra-atacar, em vez de só defender.',
    abertura: 'A melhor defesa às vezes é… um ataque!',
    teoria: [
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5'), 'O cavalo branco ameaça Cxf7. Defender só com ...d5 e depois ...Ca5 é a linha clássica: as pretas **contra-atacam** o bispo branco em vez de esperar.', { pose: 'apresentando', ilustra: 'escudo', setas: [verm('g5', 'f7')] }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5'), '**Defesa passiva**: só proteger. **Defesa ativa**: proteger criando uma ameaça. Aqui, depois de ...d5 e exd5, o cavalo preto vai para a5 e ataca o bispo branco: as brancas também precisam se preocupar.', { pose: 'pensativo', setas: [verm('a5', 'c4')] }),
      passo(F('Kh1 Pg2 Ph2 Qg5 kh8 pf7 ph7 qa3 rb2'), 'Perdendo muito material? Procure o **xeque perpétuo**: a dama branca dá xeques sem parar e a partida termina empatada. Quando a posição está ruim, não desista: complique, crie ameaças, procure o perpétuo ou o afogamento.', { animacao: ['g5d8', 'h8g7', 'd8g5', 'g7f8', 'g5d8'] }),
      passo(ini, 'Resumo: defenda com **ameaças próprias**. Perdendo, procure o **perpétuo**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Defesa ativa', [
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', 'Na5', 'Contra-ataque: leve o cavalo preto para a5, atacando o bispo branco'),
      mc('Defesa ativa é…', ['Defender criando ameaças próprias', 'Só proteger as peças'], 0),
      lance(F('Kh1 Pg2 Ph2 Qf6 kg8 pf7 ph7 qa3 rb2'), 'Salve o empate: dê xeque com a dama branca em g5', ['f6g5']),
      mc('Xeque perpétuo é…', ['Xeques sem fim, que levam ao empate', 'Um xeque-mate'], 0)
    ]),
    avaliacao: [
      lance(F('Kh1 Pg2 Ph2 Qc7 kg8 pf7 ph7 qa3 rb2'), 'Salve o empate: dê xeque com a dama branca em d8', ['c7d8']),
      mc('Com a posição perdida, o melhor é…', ['Complicar e procurar perpétuo ou afogamento', 'Desistir logo'], 0),
      mc('Por que a defesa ativa costuma ser melhor?', ['O adversário também precisa se defender', 'Porque é mais bonita'], 0)
    ] });
}
{
  aula({ titulo: 'Caça aos erros: o lance de segurança', icone: '🚨', ilustra: 'alarme',
    objetivo: 'Antes de cada lance, fazer a checagem de segurança: o lance deixa alguma peça sem defesa? Abre uma diagonal para o meu rei? Permite um xeque com garfo?',
    atividade: 'Partidas com a "regra do sentar sobre a mão": antes de jogar, o jogador põe a mão embaixo da perna e faz a checagem de segurança em voz baixa.',
    abertura: 'Antes de soltar a peça: está tudo seguro?',
    teoria: [
      passo(ini, 'A maioria das partidas entre jogadores do mesmo nível é decidida por um **erro grosseiro**: uma peça deixada sem defesa, um mate esquecido.', { pose: 'apresentando', ilustra: 'alarme' }),
      passo(ini, '**Checagem de segurança**, antes de soltar a peça: 1) Que peças minhas ficam sem defesa? 2) Que xeques ele terá? 3) Que capturas ele terá?', { pose: 'atencao' }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nd4'), 'Exemplo: as brancas pegam o peão de e5 sem checar. E vem ...Dg5!, atacando o cavalo branco e o peão de g2 ao mesmo tempo.', { animacao: U('Nxe5 Qg5', P('e4 e5 Nf3 Nc6 Bc4 Nd4')) }),
      passo(ini, 'A checagem leva poucos segundos e economiza partidas inteiras. Faça sempre, até virar hábito.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: antes de soltar a peça, **xeques, capturas e peças sem defesa** do adversário.', { pose: 'aprovando' })
    ],
    exercicios: ex('Caça aos erros', [
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5', 'Qg5', 'Puna o erro: leve a dama preta para g5, com ataque duplo'),
      mc('A primeira pergunta da checagem de segurança é…', ['Que peças minhas ficam sem defesa?', 'Qual é o meu plano para o final?'], 0),
      J('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', 'Nxe5', 'Puna o erro: capture em e5 com o cavalo branco'),
      mc('Erro grosseiro é…', ['Um erro que perde material ou a partida de uma vez', 'Um lance lento'], 0)
    ]),
    avaliacao: [
      J('d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5', 'Nxd5', 'Puna o erro: pegue em d5 com o cavalo preto'),
      mc('Quanto tempo leva a checagem de segurança?', ['Poucos segundos', 'Meia hora'], 0),
      mc('A checagem de segurança olha…', ['Os xeques e as capturas do adversário', 'Só os meus ataques'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 2º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar o pensamento do enxadrista: a pergunta "o que ele quer?", a profilaxia, a pior peça, os lances candidatos, as trocas, a defesa ativa e a checagem de segurança.',
    atividade: 'Torneio da turma com relógio. Em cada partida, o jogador marca na súmula (com um asterisco) um lance em que fez profilaxia ou a checagem de segurança.',
    abertura: 'Pensar bem é o que separa o bom jogador do jogador que só sabe as regras!',
    teoria: [
      passo(P(ITALIANA + ' h3'), 'Neste bimestre: **o que ele quer?**, **profilaxia**, **pior peça**, **lances candidatos**, **trocas certas**, **defesa ativa** e **checagem de segurança**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'No torneio: pergunte o que ele quer, liste os candidatos e faça a checagem antes de soltar a peça.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      J(ITALIANA + ' Nbd2', 'h6', 'Jogue h6: impeça o cavalo branco de ir para g5'),
      lance(F('Kh1 kb6 Rf8 rb2 Pg2'), 'Ache o espeto da torre branca', ['f8b8']),
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7', 'Qxg2', 'Puna o erro: capture o peão branco de g2 com a dama preta'),
      mc('Lances candidatos: quais primeiro?', ['Xeques, capturas e ameaças', 'Lances de peão'], 0)
    ]),
    avaliacao: [
      lance(F('Kh1 Pg2 Ph2 Qe7 kg8 pf7 ph7 qa3 rb2'), 'Salve o empate: dê xeque com a dama branca em d8', ['e7d8']),
      mc('Profilaxia é…', ['Impedir o plano do adversário antes que aconteça', 'Atacar sempre'], 0),
      mc('Sem tática e sem plano, melhore…', ['A pior peça', 'A melhor peça'], 0)
    ] });
}

module.exports = A.concat(require('./9ano-b'));
