// 3º ano (8 e 9 anos): o ano das táticas. 32 aulas, 4 bimestres de 8. Base: currículo de referência
// "Xadrez do Básico ao Primeiro Torneio" (aulas 9 a 12: garfo, cravada, espeto, ataque descoberto,
// xeque duplo, remoção do defensor, desvio, mates em 1 e em 2).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria (até 8 passos de explicação, 5 exercícios
// e 4 desafios) e o resto é partida, com a atividade prática da aula. A aula 1 é uma revisão geral,
// porque todo ano chegam alunos novos que ainda não sabem jogar.
//
// As posições de tática foram geradas e conferidas por busca: em cada uma, só UM lance ganha
// (ferramentas/confere-taticas.js roda no gerador e barra qualquer exercício com duas respostas).
'use strict';
const { F, depoisDe, raios, setasPara, passo, cor, mc, mcEstado, casa, casaPeca, casaAtacada, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const verm = (de, para) => ({ de, para, cor: 'vermelho' });

// ================================================================ 1º BIMESTRE: revisão, garfos e cravadas
{
  const R = F('Kh1 ka8 Rc3 Bf5'), Q = F('Kh1 ka8 Qe3'), NK = F('Kd3 kh8 Ne5'), RO = F('Ke1 Rh1 ka8', 'w', 'K');
  aula({ titulo: 'Revisão geral: as peças e as regras', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate e os lances especiais.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances especiais quando aparecerem.',
    abertura: 'Bem-vindos ao 3º ano! Este é o ano das táticas, mas antes a gente relembra tudo.',
    teoria: [
      passo(ini, 'Bem-vindos ao 3º ano, o ano das **táticas**! Antes, vamos relembrar tudo do começo.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(R, 'A torre branca anda reto e o bispo branco anda na diagonal, quantas casas quiser.', { setas: [...raios(R, 'c3', 'verde'), ...raios(R, 'f5', 'verde')] }),
      passo(Q, 'A dama branca junta as duas: anda reto e na diagonal.', { setas: raios(Q, 'e3', 'verde') }),
      passo(NK, 'O cavalo branco pula em L, e o rei branco anda só uma casa.', { setas: [...setasPara(NK, 'e5', 'verde'), ...setasPara(NK, 'd3', 'verde')] }),
      passo(RO, 'Lances especiais: o **roque** (rei e torre juntos), o **en passant** e a **promoção** do peão.', { animacao: ['e1g1'] }),
      passo(F('Kf6 kf8 Rb1'), 'O objetivo é o **xeque-mate**. Sua vez: dê o mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'b1b8', acerto: 'Xeque-mate!' } }),
      passo(ini, 'Resumo: cada peça tem o seu jeito de andar, e quem dá xeque-mate vence. Bora jogar!', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      casaPeca(F('Kh1 ka8 Nc4'), 'Toque numa casa onde o cavalo pode ir', 'c4'),
      casaPeca(F('Ka1 kh8 Bd5'), 'Toque numa casa onde o bispo pode ir', 'd5'),
      mc('Qual peça nunca pode ser capturada?', ['O rei', 'A dama', 'A torre'], 0),
      lance(F('Ke6 ke8 Rh2'), 'Dê xeque-mate com a torre branca', ['h2h8']),
      lance(F('Kh1 ka8 Pf7'), 'Promova o peão branco: escolha a dama', ['f7f8q'])
    ]),
    avaliacao: [
      casaPeca(F('Ka1 kh8 Re4'), 'Toque numa casa onde a torre pode ir', 'e4'),
      lance(F('Kg6 kh8 Qc2'), 'Dê xeque-mate com a dama branca', ['c2c8']),
      mc('No roque, quais peças andam juntas?', ['O rei e a torre', 'O rei e a dama'], 0),
      mc('Afogamento é…', ['Empate', 'Vitória de quem afogou'], 0)
    ] });
}
{
  const BOA = F('Kg1 kg8 Bc4 rf7'), RUIM = F('Kg1 kh8 Qb3 pb7 bc8');
  aula({ titulo: 'Revisão: o valor das peças e as trocas', icone: '🪙', ilustra: 'moedas',
    objetivo: 'Relembrar quanto vale cada peça e saber quando uma troca é boa ou ruim.',
    atividade: 'Partidas com placar de pontos: a cada captura, a dupla anota os pontos ganhos e perdidos.',
    abertura: 'Cada peça tem um valor. Quem sabe contar, troca bem!',
    teoria: [
      passo(ini, 'Cada peça tem um **valor**: peão 1, cavalo 3, bispo 3, torre 5 e dama 9.', { pose: 'apresentando', ilustra: 'moedas' }),
      passo(ini, 'O rei não tem preço: se ele cair, acabou o jogo!', { destaques: cor(['e1', 'e8'], 'amarelo') }),
      passo(BOA, 'Troca boa: o bispo branco (3) captura a torre preta (5). Ganho de 2 pontos!', { animacao: ['c4f7', 'g8f7'] }),
      passo(RUIM, 'Troca ruim: a dama branca (9) captura um peão (1) e o bispo preto captura a dama.', { pose: 'atencao', animacao: ['b3b7', 'c8b7'] }),
      passo(F('Kg1 kh8 Bb2 rg7 ph7'), 'Sua vez: troque o bispo branco pela torre preta, capturando em ==g7==.', { pose: 'curioso', interativo: { lance: 'b2g7', acerto: 'Troca boa!' } }),
      passo(ini, 'Resumo: antes de trocar, some os pontos. Dê peça barata, ganhe peça cara!', { pose: 'aprovando' })
    ],
    exercicios: ex('Valor das peças', [
      mc('Quanto vale a torre?', ['5 pontos', '3 pontos', '9 pontos'], 0),
      mc('Trocar o seu bispo pela torre do adversário é…', ['Bom: você ganha 2 pontos', 'Ruim: você perde 2 pontos'], 0),
      lance(F('Kg1 kg8 Nc3 rd5 pe6'), 'Capture a torre preta', ['c3d5']),
      mc('Vale a pena a dama branca capturar o peão preto de d7?', ['Não: o bispo preto captura a dama', 'Sim, peão de graça'], 0, null, { fen: F('Kg1 kg8 Qd3 pd7 bc8') }),
      mc('Cavalo (3) por dama (9): quantos pontos você ganha?', ['6', '3', '9'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 kg8 Re1 qe6 pf7'), 'Capture a dama preta', ['e1e6']),
      mc('Qual troca é boa para você?', ['O seu bispo pela torre dele', 'A sua torre pelo bispo dele', 'A sua dama pelo cavalo dele'], 0),
      mc('Um cavalo e um bispo juntos valem…', ['6 pontos', '10 pontos'], 0),
      lance(F('Kg1 kh8 Bc4 rf7 pg7'), 'Capture a torre preta', ['c4f7'])
    ] });
}
{
  const H = F('Kg1 kg8 Re1 be4 pf7'), S = F('Kg1 kg8 Nc3 Bf4 qb4');
  aula({ titulo: 'Revisão: peças penduradas e a pergunta mágica', icone: '🕵️', ilustra: 'lupa',
    objetivo: 'Achar peças penduradas (atacadas e sem defesa) dos dois lados e perguntar, a cada lance, o que o adversário ameaça.',
    atividade: 'Partidas com a pergunta mágica: antes de jogar, o aluno diz em voz alta o que o outro ameaça.',
    abertura: 'Antes de cada lance, duas perguntas: o que ele ameaça? Tem peça pendurada?',
    teoria: [
      passo(ini, 'Antes de cada lance, duas perguntas: **o que ele ameaça?** e **tem peça pendurada?**', { pose: 'pensativo', ilustra: 'lupa' }),
      passo(H, 'Peça **pendurada** é a que está atacada e ninguém defende. O bispo preto está assim!', { destaques: cor(['e4'], 'vermelho'), setas: [verm('e1', 'e4')] }),
      passo(H, 'Sua vez: capture o bispo preto pendurado, levando a torre branca para ==e4==.', { pose: 'curioso', interativo: { lance: 'e1e4', acerto: 'Bispo de graça!' } }),
      passo(S, 'Agora é o contrário: a dama preta ameaça o cavalo branco, que está sem defesa.', { pose: 'atencao', setas: [verm('b4', 'c3')] }),
      passo(S, 'Sua vez: salve o cavalo branco, levando ele para ==d5==.', { pose: 'curioso', interativo: { lance: 'c3d5', acerto: 'Cavalo salvo!' } }),
      passo(ini, 'Resumo: capture o que está pendurado do lado dele e salve o que está pendurado do seu.', { pose: 'aprovando' })
    ],
    exercicios: ex('Pendurada?', [
      casaAtacada(F('Kg1 kg8 Bd3 Nc3 rd8'), 'Toque na peça branca que está atacada'),
      lance(F('Kg1 kh8 Rc1 nc6 pa7'), 'Capture o cavalo preto', ['c1c6']),
      mc('Qual peça preta está pendurada?', ['O bispo preto', 'O cavalo preto'], 0, null, { fen: F('Kg1 kg8 Rd1 bd6 nc6 pb7') }),
      lance(F('Kg1 kg8 Ne4 Pg2 bb7'), 'Salve o cavalo branco do bispo preto: leve ele para g5', ['e4g5']),
      mc('Qual é a pergunta mágica?', ['O que ele ameaça?', 'Quanto tempo falta?'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 kg8 Qe1 bb4 pc7'), 'Capture o bispo preto', ['e1b4']),
      lance(F('Kg1 kh8 Bc4 Pg2 nd6'), 'Salve o bispo branco do cavalo preto: leve ele para b3', ['c4b3']),
      mc('Uma peça pendurada é…', ['Uma peça atacada e sem defesa', 'Uma peça que não pode se mexer'], 0),
      casaAtacada(F('Kg1 kg8 Rd2 Bb5 qd6'), 'Toque na peça branca que a dama preta ataca')
    ] });
}
{
  const G = F('Kb1 kc7 Nd4 rc3 bc8'), G2 = depoisDe(['d4b5'], G), R = F('Kf2 kc8 Nc4 qe4');
  aula({ titulo: 'O garfo do cavalo', icone: '🍴', ilustra: 'garfo',
    objetivo: 'Achar garfos de cavalo com xeque: o rei precisa fugir e o cavalo captura a outra peça.',
    atividade: 'Gincana do garfo: nas partidas, cada garfo de cavalo encontrado vale uma estrela no quadro.',
    abertura: 'O cavalo é o rei do garfo. Hoje vamos caçar garfos com xeque!',
    teoria: [
      passo(G, 'O cavalo é o rei do **garfo**: ele ataca em várias direções ao mesmo tempo.', { pose: 'apresentando', ilustra: 'garfo' }),
      passo(G, 'O cavalo branco pula para b5: dá xeque no rei preto e ataca a torre preta!', { animacao: ['d4b5'] }),
      passo(G2, 'O rei preto precisa fugir primeiro. Depois, o cavalo branco captura a torre.', { setas: [verm('b5', 'c7'), verm('b5', 'c3')] }),
      passo(F('Kg3 kf7 Nc6 qd7 rc1'), 'Sua vez: faça o garfo com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'c6e5', acerto: 'Garfo com xeque!' } }),
      passo(R, 'Garfo **real**: xeque no rei e ataque na dama. É o garfo mais forte de todos!', { pose: 'surpreso', animacao: ['c4d6'] }),
      passo(ini, 'Dica: procure as casas de onde o cavalo dá xeque. Alguma delas ataca outra peça?', { pose: 'atencao' }),
      passo(ini, 'Resumo: garfo com xeque não tem defesa. O rei foge e o cavalo captura!', { pose: 'aprovando' })
    ],
    exercicios: ex('Garfo do cavalo', [
      lance(F('Kh3 kf8 Ng5 rd8 be8'), 'Faça o garfo com o cavalo branco', ['g5e6']),
      lance(F('Kh2 kd7 Nf7 rd3 bd2'), 'Faça o garfo com o cavalo branco', ['f7e5']),
      mc('Garfo real é quando o cavalo ataca…', ['O rei e a dama', 'Dois peões'], 0),
      lance(F('Kh1 ka7 Ne7 qb6 rd7'), 'Faça o garfo com o cavalo branco', ['e7c8']),
      lance(F('Ka1 kb6 Nc3 qb8 rf4'), 'Faça o garfo com o cavalo branco', ['c3d5'])
    ]),
    avaliacao: [
      lance(F('Kg1 ke6 Nd3 ra2 bb7'), 'Faça o garfo com o cavalo branco', ['d3c5']),
      lance(F('Kg1 ke7 Nh4 rd4 ba3'), 'Faça o garfo com o cavalo branco', ['h4f5']),
      mc('Por que o garfo com xeque é tão forte?', ['O adversário precisa salvar o rei primeiro', 'Porque o cavalo vale mais que a torre'], 0),
      lance(F('Kg1 ka6 Nc6 qd7'), 'Faça o garfo com o cavalo branco', ['c6b8'])
    ] });
}
{
  const P = F('Kb1 ka8 Pe2 nd4 nf4'), B = F('Kc3 kb8 Ba3 ra7 ne5'), D = F('Kh3 kg8 Qc3 ng7 ba4');
  aula({ titulo: 'Garfo de todas as peças', icone: '🔱', ilustra: 'garfo',
    objetivo: 'Fazer garfos com o peão, o bispo, a torre e a dama, e não só com o cavalo.',
    atividade: 'Partidas com desafio: tentar fazer um garfo com uma peça que não seja o cavalo.',
    abertura: 'Não é só o cavalo: toda peça pode garfar!',
    teoria: [
      passo(P, 'Toda peça pode fazer **garfo**. O peão branco, por exemplo, ataca duas casas!', { pose: 'apresentando', ilustra: 'garfo' }),
      passo(P, 'O peão branco avança e ataca os dois cavalos pretos. Um deles vai cair!', { animacao: ['e2e3'] }),
      passo(B, 'O bispo branco também garfa: em d6, ele dá xeque e ataca o cavalo preto.', { animacao: ['a3d6'] }),
      passo(D, 'Sua vez: faça o garfo com a dama branca, dando xeque e atacando o bispo preto!', { pose: 'curioso', interativo: { lance: 'c3c4', acerto: 'Garfo de dama!' } }),
      passo(ini, 'A torre e até o rei fazem garfo. Procure sempre duas peças na mira!', { pose: 'atencao' }),
      passo(ini, 'Resumo: qualquer peça garfa. O garfo de peão é ótimo: o peão vale pouco!', { pose: 'aprovando' })
    ],
    exercicios: ex('Garfos', [
      lance(F('Kb2 kg6 Pc2 nd4 bb4'), 'Faça o garfo com o peão branco', ['c2c3']),
      lance(F('Kf1 ke6 Bc2 ra2 ne2'), 'Faça o garfo com o bispo branco', ['c2b3']),
      lance(F('Kf2 kc8 Rb5 na3 bc3'), 'Faça o garfo com a torre branca', ['b5c5']),
      lance(F('Kb1 kg8 Qd3 nb3 ba4'), 'Faça o garfo com a dama branca', ['d3c4']),
      mc('Quais peças podem fazer garfo?', ['Todas as peças', 'Só o cavalo'], 0)
    ]),
    avaliacao: [
      lance(F('Kf2 kh6 Pg2 nh4 bf4'), 'Faça o garfo com o peão branco', ['g2g3']),
      lance(F('Kf1 kg7 Bd2 rd6 na1'), 'Faça o garfo com o bispo branco', ['d2c3']),
      lance(F('Kc1 ke7 Ra3 nc6 be1'), 'Faça o garfo com a torre branca', ['a3e3']),
      lance(F('Ke3 kc8 Qh1 na2 bg4'), 'Faça o garfo com a dama branca', ['h1a8'])
    ] });
}
{
  const C = F('Kb2 ke8 Bf5 ne2 rf7'), C2 = depoisDe(['f5g6'], C);
  aula({ titulo: 'A cravada', icone: '📌', ilustra: 'alfinete',
    objetivo: 'Cravar uma peça na frente do rei: ela não pode sair do lugar, e vira alvo fácil.',
    atividade: 'Partidas com caça à cravada: quem cravar uma peça do adversário marca um ponto extra.',
    abertura: 'Hoje a gente prende peças com um alfinete: a cravada!',
    teoria: [
      passo(C, 'A **cravada** prende uma peça na frente do rei, como um alfinete.', { pose: 'apresentando', ilustra: 'alfinete' }),
      passo(C, 'O bispo branco vai para g6. Agora a torre preta está na frente do rei preto.', { animacao: ['f5g6'] }),
      passo(C2, 'A torre preta não pode sair: o rei ficaria em xeque, e isso é proibido!', { pose: 'atencao', setas: [verm('g6', 'e8')] }),
      passo(C2, 'Peça cravada é alvo fácil: o bispo branco captura a torre na próxima jogada.', { animacao: ['e8d8', 'g6f7'] }),
      passo(F('Kd1 kh8 Bc1 nb1 rg7'), 'Sua vez: crave a torre preta com o bispo branco!', { pose: 'curioso', interativo: { lance: 'c1b2', acerto: 'Cravada!' } }),
      passo(ini, 'Bispo, torre e dama cravam, porque andam em linha. Cavalo, rei e peão não cravam.', { pose: 'atencao' }),
      passo(ini, 'Resumo: alinhe a sua peça com a peça dele e o rei. A peça do meio fica presa!', { pose: 'aprovando' })
    ],
    exercicios: ex('Crave!', [
      lance(F('Kh2 kb6 Ba1 nd3 rc5'), 'Crave a torre preta com o bispo branco', ['a1d4']),
      lance(F('Kc2 kd6 Bg1 nh8 re5'), 'Crave a torre preta com o bispo branco', ['g1h2']),
      lance(F('Kd2 kf7 Rb6 nc7 bf1'), 'Crave o cavalo preto com a torre branca', ['b6b7']),
      mc('Quais peças podem cravar?', ['Bispo, torre e dama', 'Cavalo e peão'], 0),
      lance(F('Kd1 kc8 Qh6 nd7 bg8'), 'Crave o bispo preto com a dama branca', ['h6h8'])
    ]),
    avaliacao: [
      lance(F('Kc1 kg7 Bd6 ng2 rf6'), 'Crave a torre preta com o bispo branco', ['d6e5']),
      lance(F('Kd1 kh6 Qa1 ne6 bd8'), 'Crave o cavalo preto com a dama branca', ['a1a6']),
      mc('Uma peça cravada na frente do rei pode sair do lugar?', ['Não: deixaria o rei em xeque', 'Sim, quando quiser'], 0),
      lance(F('Kd1 kh7 Bb5 na1 rg6'), 'Crave a torre preta com o bispo branco', ['b5d3'])
    ] });
}
{
  const CR = F('Kb3 ka6 Bh4 nc3 qa5'), CR2 = depoisDe(['h4e1'], CR), AL = F('Kg1 ke8 Bb5 Pd4 nc6 pb7');
  aula({ titulo: 'Cravada contra a dama e o ataque à peça cravada', icone: '📍', ilustra: 'alfinete',
    objetivo: 'Cravar uma peça na frente da dama (cravada relativa) e atacar a peça cravada com um peão.',
    atividade: 'Partidas com a regra do alfinete: quem cravar uma peça tenta atacá-la de novo, de preferência com um peão.',
    abertura: 'A cravada também funciona contra a dama. E a peça cravada vira alvo!',
    teoria: [
      passo(CR, 'Às vezes, atrás da peça cravada não está o rei, e sim a **dama**.', { pose: 'apresentando', ilustra: 'alfinete' }),
      passo(CR, 'O bispo branco vai para e1 e crava o cavalo preto na frente da dama preta.', { animacao: ['h4e1'] }),
      passo(CR2, 'Se o cavalo sair, o bispo captura a dama. Sair é permitido, mas custa caro: é a cravada **relativa**.', { pose: 'atencao', setas: [verm('e1', 'a5')] }),
      passo(F('Ke2 ka7 Bf6 nd2 qc1'), 'Sua vez: crave o cavalo preto contra a dama com o bispo branco!', { pose: 'curioso', interativo: { lance: 'f6g5', acerto: 'Cravada!' } }),
      passo(AL, 'Peça cravada é alvo: ataque ela com um peão! O cavalo preto não pode fugir.', { destaques: cor(['c6'], 'vermelho') }),
      passo(AL, 'Sua vez: ataque o cavalo preto cravado, avançando o peão branco até ==d5==.', { pose: 'curioso', interativo: { lance: 'd4d5', acerto: 'O cavalo está perdido!' } }),
      passo(ini, 'Resumo: cravou? Agora ataque a peça cravada, de preferência com um peão!', { pose: 'aprovando' })
    ],
    exercicios: ex('Cravada contra a dama', [
      lance(F('Kf3 kd6 Bh4 ne3 qa7'), 'Crave o cavalo preto com o bispo branco', ['h4f2']),
      lance(F('Ke2 ka7 Rb6 ne3 qg3'), 'Crave o cavalo preto com a torre branca', ['b6b3']),
      mc('Na cravada relativa, a peça que fica atrás é…', ['A dama ou outra peça valiosa', 'O rei'], 0),
      lance(F('Kh3 ka7 Rd1 ng3 qg8'), 'Crave o cavalo preto com a torre branca', ['d1g1']),
      mc('O cavalo preto está cravado. Contra qual peça?', ['A dama preta', 'O rei preto'], 0, null, { fen: F('Kg1 kg8 Bg5 nf6 qd8') })
    ]),
    avaliacao: [
      lance(F('Kf2 kc8 Bg2 ne2 qd1'), 'Crave o cavalo preto com o bispo branco', ['g2f3']),
      lance(F('Kf2 kd7 Re5 nf3 qh3'), 'Crave o cavalo preto com a torre branca', ['e5e3']),
      mc('Atrás da peça cravada está o rei. A cravada é…', ['Absoluta: a peça não pode sair', 'Relativa: a peça pode sair'], 0),
      mc('Qual é a melhor peça para atacar uma peça cravada?', ['O peão, porque vale pouco', 'A dama, porque é forte'], 0)
    ] });
}
{
  const G = F('Ka1 kh7 Ne6 qg6'), C = F('Ka1 ka8 Bd1 nd6 rd5');
  aula({ titulo: 'Revisão e mini-torneio do 1º bimestre', icone: '🏆', ilustra: 'coroa',
    objetivo: 'Revisar garfos e cravadas e jogar o primeiro mini-torneio do ano.',
    atividade: 'Mini-torneio da turma em 3 rodadas (sistema suíço). Cada garfo ou cravada feito na partida vale um aplauso!',
    abertura: 'Revisão rápida e depois: mini-torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: **garfo** (atacar duas peças) e **cravada** (prender uma peça na frente de outra).', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(G, 'Garfo: o cavalo branco dá xeque no rei preto e ataca a dama preta ao mesmo tempo.', { animacao: ['e6f8'] }),
      passo(C, 'Cravada: o bispo branco prende o cavalo preto na frente do rei preto.', { animacao: ['d1f3'] }),
      passo(ini, 'Resumo: em cada lance, procure um garfo ou uma cravada. Bom mini-torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Garfo ou cravada', [
      lance(F('Kh1 kf6 Ng7 rd6 bh2'), 'Faça o garfo com o cavalo branco', ['g7e8']),
      lance(F('Kh1 ka7 Ba3 ng5 rb6'), 'Crave a torre preta com o bispo branco', ['a3c5']),
      lance(F('Kd1 ke7 Ba5 rg8 na3'), 'Faça o garfo com o bispo branco', ['a5b4']),
      lance(F('Kd3 ka8 Rc2 na4 bf4'), 'Crave o cavalo preto com a torre branca', ['c2a2']),
      lance(F('Ka2 kf6 Nd2 rh8 bg3'), 'Faça o garfo com o cavalo branco', ['d2e4'])
    ]),
    avaliacao: [
      lance(F('Ka1 kh7 Ne8 qd7 rh3'), 'Faça o garfo com o cavalo branco', ['e8f6']),
      lance(F('Kg3 ke6 Bc2 nc7 rd5'), 'Crave a torre preta com o bispo branco', ['c2b3']),
      lance(F('Kh2 ke7 Rh5 na2 be2'), 'Faça o garfo com a torre branca', ['h5e5']),
      lance(F('Kh2 ka6 Qb4 nc6 bh6'), 'Crave o cavalo preto com a dama branca', ['b4d6'])
    ] });
}

module.exports = A;
