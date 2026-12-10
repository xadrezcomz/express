// Ensino Médio (1ª, 2ª e 3ª séries, 15 a 17 anos): uma grade só, para turmas que juntam as três séries.
// 32 aulas, 4 bimestres de 8. Pensada para quem começa do zero ou já joga: o 1º bimestre revê os
// fundamentos em ritmo de adolescente (regras, notação, mates básicos, abertura e padrões de mate);
// depois vêm as táticas, as aberturas e a estratégia, e os finais com a preparação para torneio.
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida (a atividade).
// Muitas posições vêm das aulas já conferidas das outras séries (em-fontes.js: T = passo, Q = questão,
// pelo id da aula de origem), com o texto reescrito para a idade; as posições novas foram conferidas
// pelas regras, pela busca de material (confere-taticas.js) e pelo Stockfish (confere-stockfish.js).
'use strict';
const { F, depoisDe, raios, setasPara, passo, cor, mc, mcEstado, casa, casaPeca, lance } = require('./base');
const { T, Q } = require('./em-fontes');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];

// ================================================================ 1º BIMESTRE: os fundamentos
{
  const R = F('Kh2 ka8 Re4 Bc3'), N = F('Kh1 ka8 Nd4'), MT = F('Kb6 kb8 Qe1');
  aula({ titulo: 'Boas-vindas: as peças, as regras e o objetivo', icone: '♟️', ilustra: 'festa',
    objetivo: 'Apresentar o ano e garantir que toda a turma domina o movimento das peças, o xeque-mate e o afogamento, venha de onde vier.',
    atividade: 'Duplas misturadas: quem já joga com quem está começando. Partida livre; o mais experiente explica os lances especiais quando aparecerem e, no fim, os dois apontam o melhor lance da partida.',
    abertura: 'Bem-vindos ao xadrez no Ensino Médio! Hoje a gente acerta a base, para todo mundo seguir junto.',
    teoria: [
      passo(ini, 'Bem-vindos! Neste ano: **fundamentos** no 1º bimestre, **táticas** no 2º, **aberturas e estratégia** no 3º e **finais e torneio** no 4º, com um torneio no fim de cada bimestre.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(R, 'A torre branca anda em linha reta, quantas casas quiser; o bispo branco anda na diagonal. A dama junta os dois movimentos.', { setas: [...raios(R, 'e4', 'verde'), ...raios(R, 'c3', 'verde')] }),
      passo(N, 'O cavalo branco anda em "L" (duas casas para um lado e uma para o outro) e é a única peça que pula as outras.', { setas: setasPara(N, 'd4', 'verde') }),
      passo(ini, 'O objetivo é o **xeque-mate**: atacar o rei sem que ele tenha como escapar. Se o rei **não** está em xeque e o jogador não tem nenhum lance, é **afogamento**: empate.', { pose: 'atencao' }),
      passo(MT, 'Sua vez: dê o xeque-mate com a dama branca!', { pose: 'curioso', interativo: { lance: 'e1e8', acerto: 'Xeque-mate! O rei branco tira as casas da 7ª fileira e a dama branca fecha a 8ª.' } }),
      passo(ini, 'Resumo: cada peça tem o seu movimento, o rei nunca pode ficar em xeque, e a partida termina no mate, no afogamento ou em outros empates que vamos ver.', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      casaPeca(F('Kh1 ka8 Nc5'), 'Toque numa casa onde o cavalo pode ir', 'c5'),
      casaPeca(F('Ka1 kh7 Bd5'), 'Toque numa casa onde o bispo pode ir', 'd5'),
      mcEstado(F('Kb6 kb8 Qd8', 'b'), XMA, EST3),
      mcEstado(F('Kb6 ka8 Qc7', 'b'), XMA, EST3),
      lance(F('Kg6 kg8 Rb1'), M1, ['b1b8'])
    ]),
    avaliacao: [
      lance(F('Kf7 kh8 Ra1'), M1, ['a1h1']),
      lance(F('Kc6 ka8 Qh7'), M1, ['h7b7']),
      mc('O rei preto não está em xeque e as pretas não têm nenhum lance. O resultado é…', ['Empate por afogamento', 'Vitória das brancas', 'As pretas passam a vez'], 0)
    ] });
}
{
  const ROQ = F('Ke1 Ra1 Rh1 Pa2 Pb2 Pc2 Pf2 Pg2 Ph2 ke8 pa7 pb7 pc7 pf7 pg7 ph7', 'w', 'KQ');
  const PROIB = F('Ke1 Rh1 Pg2 Ph2 ke8 bc4 pg7 ph7', 'w', 'K');
  const EP = depoisDe(['c7c5'], F('Kg1 kg8 Pd5 pc7', 'b'));
  aula({ titulo: 'Os lances especiais: roque, en passant e promoção', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Dominar os três lances especiais e as condições de cada um: quando o roque é proibido, quando vale o en passant e em que peça promover.',
    atividade: 'Partidas com "fiscal": a cada lance especial jogado, o adversário confere em voz alta se ele era permitido. Lance especial errado vale uma advertência.',
    abertura: 'Três regras que muita gente joga errado. Hoje elas ficam claras de vez.',
    teoria: [
      passo(ROQ, '**Roque**: o rei anda duas casas para o lado da torre, e a torre pula para o outro lado dele. É o único lance em que duas peças se mexem.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['g1', 'c1'], 'verde') }),
      passo(ROQ, 'Sua vez: faça o roque pequeno com as brancas!', { pose: 'curioso', interativo: { lance: 'e1g1', acerto: 'Roque pequeno (O-O): o rei branco em g1 e a torre branca em f1.' } }),
      passo(PROIB, 'O roque é **proibido** se o rei ou a torre já se mexeram, se o rei está em xeque, ou se ele passa ou cai numa casa atacada. Aqui o bispo preto ataca f1: nada de roque pequeno.', { pose: 'atencao', destaques: cor(['f1'], 'vermelho') }),
      passo(EP, '**En passant**: o peão preto pulou duas casas e parou ao lado do peão branco. O peão branco pode capturá-lo como se ele tivesse andado uma casa só.', { destaques: cor(['c5'], 'vermelho') }),
      passo(EP, 'Sua vez: capture en passant com o peão branco!', { interativo: { lance: 'd5c6', acerto: 'En passant! O peão branco vai para c6 e o peão preto de c5 sai do tabuleiro.' } }),
      passo(EP, 'O en passant só vale **no lance seguinte** ao pulo. Se você jogar outra coisa, perdeu a chance.', { pose: 'pensativo' }),
      passo(F('Kg2 ka3 Pb7'), '**Promoção**: o peão que chega à última fileira vira dama, torre, bispo ou cavalo, à escolha. Quase sempre, dama.', { destaques: cor(['b8'], 'amarelo') }),
      passo(F('Kg2 ka3 Pb7'), 'Sua vez: promova o peão branco a dama!', { pose: 'curioso', interativo: { lance: 'b7b8q', acerto: 'Dama nova em b8!' } }),
      passo(ini, 'Resumo: roque só com rei e torre parados e sem casa atacada no caminho; en passant só na hora; promoção na peça que for melhor.', { pose: 'aprovando' })
    ],
    exercicios: ex('Lances especiais', [
      lance(F('Ke1 Rh1 Pf2 Pg2 Ph2 ke8 pf7 pg7 ph7', 'w', 'K'), 'Faça o roque pequeno com as brancas', ['e1g1']),
      Q('2-07', 'E0'),
      lance(F('Kb1 kh5 Pg7'), 'Promova o peão branco a dama', ['g7g8q']),
      mc('O rei branco pode fazer o roque pequeno?', ['Não: a casa f1 está atacada pelo bispo preto', 'Sim: o rei não está em xeque'], 0, null, { fen: F('Ke1 Rh1 Pg2 Ph2 ke8 bc4 pf7 pg7', 'w', 'K') }),
      mc('O peão que chega à última fileira pode virar…', ['Dama, torre, bispo ou cavalo', 'Só dama', 'Qualquer peça, até rei'], 0)
    ]),
    avaliacao: [
      lance(F('Ke1 Ra1 Pa2 Pb2 Pc2 ke8 pa7 pb7 pc7', 'w', 'Q'), 'Faça o roque grande com as brancas', ['e1c1']),
      lance(depoisDe(['g2g4'], F('Kb1 kb8 Pg2 ph4')), 'Capture en passant com o peão preto', ['h4g3']),
      mc('O peão preto pulou duas casas e parou ao lado do seu peão. Você jogou outro lance. Ainda pode capturar en passant depois?', ['Não: só valia no lance seguinte ao pulo', 'Sim, a qualquer momento'], 0)
    ] });
}
{
  aula({ titulo: 'Notação e relógio: jogando como em torneio', icone: '✍️', ilustra: 'mapa',
    objetivo: 'Ler e escrever a partida na notação algébrica e usar o relógio de xadrez corretamente.',
    atividade: 'Partidas de 10 minutos para cada um, com súmula. No fim, as duplas trocam as súmulas e tentam reproduzir a partida do outro: se não der, alguém anotou errado.',
    abertura: 'Em torneio, todo lance é escrito e cada jogador tem um tempo. Vamos jogar do jeito oficial.',
    teoria: [
      passo(ini, 'Cada casa tem um nome: a **coluna** (letra de a até h) e a **fileira** (número de 1 a 8). Esta é a casa e4.', { pose: 'apresentando', ilustra: 'mapa', destaques: cor(['e4'], 'amarelo') }),
      passo(ini, 'As peças têm letras: **R** rei, **D** dama, **T** torre, **B** bispo e **C** cavalo. O peão não tem letra: o lance do peão é só a casa de chegada, como e4.', { pose: 'pensativo' }),
      passo(ini, 'Sua vez: jogue **Cf3** com as brancas.', { pose: 'curioso', interativo: { lance: 'g1f3', acerto: 'Cf3: o cavalo branco foi para f3.' } }),
      passo(ini, 'Os símbolos: **x** captura (Cxe5), **+** xeque, **#** mate, **O-O** roque pequeno, **O-O-O** roque grande e **e8=D** promoção.', { pose: 'pensativo' }),
      passo(ini, 'O **relógio** tem um lado para cada jogador, e só corre o tempo de quem está pensando. Jogue e aperte o relógio **com a mesma mão** que mexeu a peça.', { pose: 'atencao', ilustra: 'alarme' }),
      passo(ini, 'Se o seu tempo acabar, você perde, a não ser que o adversário não tenha material para dar mate: aí é empate.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: anote cada lance, aperte o relógio com a mão que jogou e guarde tempo para o fim da partida.', { pose: 'aprovando' })
    ],
    exercicios: ex('Notação e relógio', [
      casa(ini, 'Toque na casa e5', ['e5']),
      casa(ini, 'Toque na casa onde está a dama branca', ['d1']),
      Q('5-02', 'E0'),
      Q('5-02', 'E1'),
      Q('5-03', 'E2')
    ]),
    avaliacao: [
      Q('5-02', 'D1'),
      Q('5-03', 'D0'),
      mc('Como se anota o roque grande?', ['O-O-O', 'O-O', 'Rc1'], 0)
    ] });
}
{
  const ESC = F('Kh1 Ra5 Rb4 ke6');
  aula({ titulo: 'Os mates básicos: duas torres, dama e torre', icone: '📦', ilustra: 'escada',
    objetivo: 'Dar mate com duas torres (a escada), com dama e rei (a caixa) e com torre e rei (o corte e a oposição), sem cair no afogamento.',
    atividade: 'Treino em duplas: um fica só com o rei, o outro com rei e dama (depois rei e torre). Quem tem a peça tenta dar mate em menos de 20 lances; troquem os lados.',
    abertura: 'Ganhar material não basta: é preciso saber terminar. Hoje são os mates que todo jogador precisa saber.',
    teoria: [
      passo(ESC, 'Com **duas torres** o mate é uma **escada**: uma torre corta uma fileira, a outra dá xeque na fileira seguinte.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(ESC, 'Xeque, o rei preto sobe, xeque de novo... até a borda. Na última fileira, o xeque é mate.', { animacao: ['b4b6', 'e6e7', 'a5a7', 'e7e8', 'b6b8'] }),
      T('4-02', 0, 'Com **dama e rei**, a dama fica a um pulo de cavalo do rei preto e o prende numa **caixa**, que encolhe a cada lance.'),
      T('4-02', 2, 'Com o rei preto na borda, a dama branca espera e o **rei branco vem ajudar**.'),
      T('4-02', 3, null),
      T('4-02', 4, 'Sua vez: dê o xeque-mate com a dama branca!'),
      T('4-03', 1, 'Com **torre e rei**: a torre corta o rei preto e o rei branco fica em frente a ele, com uma casa entre os dois. Aí o xeque da torre é mate.'),
      T('4-03', 2, 'Sua vez: dê o xeque-mate com a torre branca!'),
      passo(ini, 'Resumo: escada com duas torres, caixa com a dama, oposição com a torre. E, antes de cada lance, a pergunta: **o rei dele ainda tem lance?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Mates básicos', [
      Q('4-02', 'E0'),
      Q('4-02', 'E1'),
      Q('4-03', 'E0'),
      Q('4-02', 'E3'),
      Q('4-03', 'E3'),
      mc('No mate com dama, por que não deixar o rei preto sem nenhum lance antes do mate?', ['Porque é afogamento: empate', 'Porque a dama fica presa', 'Não tem problema nenhum'], 0)
    ]),
    avaliacao: [
      Q('4-02', 'D0'),
      Q('4-03', 'D1'),
      Q('4-02', 'D2'),
      Q('4-03', 'D3')
    ] });
}
{
  aula({ titulo: 'A abertura: princípios e erros comuns', icone: '🚀', ilustra: 'foguete',
    objetivo: 'Começar bem a partida com os três princípios (centro, desenvolvimento e roque) e reconhecer os erros clássicos: dama cedo, a mesma peça várias vezes, peões demais e rei aberto.',
    atividade: 'Partidas em que os 8 primeiros lances de cada um são conferidos pelo colega: cada lance que fere um princípio vale um ponto para o adversário. Depois, partida livre.',
    abertura: 'Os primeiros lances decidem muitas partidas. Três princípios bastam para começar bem.',
    teoria: [
      T('7-03', 0, null),
      T('7-03', 1, null),
      T('7-03', 3, null),
      T('7-03', 4, null),
      T('7-03', 5, null),
      T('7-04', 0, null),
      T('7-04', 1, null),
      T('7-04', 4, null),
      passo(ini, 'Resumo: **centro**, **desenvolvimento** e **roque**; dama só com motivo, cada peça uma vez, poucos lances de peão e o rei protegido.', { pose: 'aprovando' })
    ],
    exercicios: ex('Princípios da abertura', [
      Q('7-03', 'E0'),
      Q('7-03', 'E1'),
      Q('7-03', 'E3'),
      Q('7-04', 'E0'),
      Q('7-04', 'E1'),
      Q('7-04', 'E3')
    ]),
    avaliacao: [
      Q('7-03', 'D0'),
      Q('7-04', 'D0'),
      Q('7-04', 'D1'),
      Q('7-03', 'D1')
    ] });
}
{
  aula({ titulo: 'O valor das peças: trocas e peças penduradas', icone: '⚖️', ilustra: 'moedas',
    objetivo: 'Usar a tabela de valores (peão 1, cavalo 3, bispo 3, torre 5, dama 9) para decidir trocas e encontrar as peças sem defesa, as suas e as do adversário.',
    atividade: 'Partidas com a "regra do placar": a cada captura, os dois dizem em voz alta o saldo de material (por exemplo, "+2 para as brancas"). Quem errar a conta perde um ponto.',
    abertura: 'Toda captura é uma conta. Hoje a gente aprende a fazer essa conta antes de jogar.',
    teoria: [
      T('2-06', 0, 'A tabela de valores: **peão 1**, **cavalo 3**, **bispo 3**, **torre 5** e **dama 9**. O rei não tem valor: sem ele, não há partida.', { pose: 'apresentando' }),
      T('2-06', 1, 'O cavalo branco (3) pode capturar a torre preta (5), mesmo com o peão preto defendendo.'),
      T('2-06', 2, 'Você dá 3 e recebe 5: é uma troca **boa** (+2).'),
      T('2-06', 3, 'Aqui é o contrário: a torre branca (5) captura o cavalo preto (3) e o peão preto recaptura a torre. Troca **ruim** (−2).'),
      T('2-06', 5, 'Sua vez: faça a troca boa! O bispo branco captura a torre preta.'),
      T('2-05', 0, 'Peça **pendurada** é a que está atacada e sem defesa: pode ser capturada de graça.'),
      T('2-05', 2, 'Sua vez: capture o bispo preto pendurado com a torre branca!'),
      passo(ini, 'Resumo: antes de capturar, some o que você dá e o que recebe. E, a cada lance do adversário, pergunte: **o que ficou sem defesa?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Valor e trocas', [
      Q('2-05', 'E0'),
      Q('2-05', 'E1'),
      Q('2-05', 'E2'),
      Q('2-06', 'E3'),
      Q('2-06', 'E4'),
      mc('Você entrega um bispo (3) e ganha uma torre (5). O saldo é…', ['+2', '−2', '0'], 0)
    ]),
    avaliacao: [
      Q('2-05', 'D0'),
      Q('2-06', 'D1'),
      Q('2-06', 'D3'),
      Q('2-05', 'D2')
    ] });
}
{
  aula({ titulo: 'Padrões de mate: corredor, beijo e sufocado', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Reconhecer os padrões de mate mais frequentes nas partidas: o mate do corredor, o mate do beijo da dama e o mate sufocado.',
    atividade: 'Caça aos padrões: partidas normais, mas cada mate de corredor, beijo ou sufocado vale 3 pontos no placar da turma. No fim, cada dupla mostra a posição do seu mate.',
    abertura: 'Os mesmos desenhos de mate aparecem em milhares de partidas. Quem conhece, enxerga em um segundo.',
    teoria: [
      T('2-20', 0, '**Mate do corredor**: o rei preto está preso na última fileira pelos próprios peões.', { pose: 'apresentando' }),
      T('2-20', 2, 'Sua vez: dê o mate do corredor com a torre branca!'),
      T('2-20', 3, 'A defesa é abrir uma **janela**: com o peão em h6, o rei preto ganha a casa h7.'),
      T('2-21', 3, '**Mate do beijo**: a dama encosta no rei, protegida por outra peça. Aqui, o bispo branco protege a casa h7.'),
      T('2-21', 4, null),
      T('2-19', 0, '**Mate sufocado**: o rei preto está cercado pelas próprias peças.'),
      T('2-19', 2, 'Só o cavalo, que pula, consegue dar esse xeque. Sua vez: dê o mate com o cavalo branco!'),
      passo(ini, 'Resumo: rei sem casa de fuga na última fileira (corredor), dama protegida encostada no rei (beijo) e rei cercado pelas próprias peças (sufocado).', { pose: 'aprovando' })
    ],
    exercicios: ex('Padrões de mate', [
      Q('2-20', 'E0'),
      Q('2-20', 'E1'),
      Q('2-21', 'E1'),
      Q('2-21', 'E2'),
      Q('2-19', 'E1'),
      Q('6-11', 'E0')
    ]),
    avaliacao: [
      Q('6-10', 'E1'),
      Q('2-21', 'D1'),
      Q('6-11', 'D0'),
      mc('Qual destes lances abre uma casa de fuga para o rei preto rocado em g8?', ['h6', 'a6', 'Te8'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 1º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar os fundamentos do bimestre e jogar o primeiro torneio da turma, com súmula e relógio.',
    atividade: 'Torneio suíço de 3 ou 4 rodadas (10 minutos para cada jogador), com súmula. Os resultados entram no ranking da turma.',
    abertura: 'Hoje é dia de torneio! Antes, um aquecimento com tudo o que vimos.',
    teoria: [
      passo(ini, 'Neste bimestre: as peças e as regras, os lances especiais, a notação e o relógio, os mates básicos, a abertura, o valor das peças e os padrões de mate.', { pose: 'apresentando', ilustra: 'trofeu' }),
      T('6-10', 3, 'Aquecimento: a torre branca entra na última fileira. Sua vez! Eu respondo pelas pretas.'),
      passo(ini, 'No torneio: anote todos os lances, aperte o relógio com a mesma mão e, a cada lance do adversário, pergunte **o que ele ameaça?**', { pose: 'atencao' }),
      passo(ini, 'Boa sorte e bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão do bimestre', [
      Q('4-03', 'E1'),
      Q('4-03', 'E2'),
      Q('2-20', 'D0'),
      Q('2-19', 'D1'),
      Q('4-02', 'E2'),
      Q('7-04', 'D2')
    ]),
    avaliacao: [
      Q('4-03', 'D0'),
      Q('2-21', 'D0'),
      Q('2-20', 'D1'),
      Q('4-02', 'D3')
    ] });
}

// ================================================================ 2º BIMESTRE: as táticas
{
  aula({ titulo: 'O garfo: um lance, dois ataques', icone: '🍴', ilustra: 'garfo',
    objetivo: 'Encontrar e executar garfos com todas as peças, principalmente o cavalo, e entender por que o garfo com xeque não tem defesa.',
    atividade: 'Partidas com "alerta de garfo": antes de jogar, cada um confere se o adversário tem algum garfo no próximo lance. Garfo aplicado vale ponto extra no placar.',
    abertura: 'A tática mais comum do xadrez: atacar duas coisas ao mesmo tempo.',
    teoria: [
      T('3-04', 0, 'O **garfo** é um ataque duplo: uma peça ataca duas ao mesmo tempo, e o adversário só consegue salvar uma.', { pose: 'apresentando' }),
      T('3-04', 1, 'O cavalo branco pula para b5: dá xeque no rei preto e ataca a torre preta.'),
      T('3-04', 2, 'O rei preto é obrigado a sair do xeque, e o cavalo branco captura a torre preta.'),
      T('3-04', 3, 'Sua vez: faça o garfo com o cavalo branco!'),
      T('3-04', 4, 'O garfo **real** ataca o rei e a dama ao mesmo tempo. É o mais forte de todos.'),
      T('3-05', 1, 'Toda peça garfa. O garfo de peão é ótimo porque o peão vale pouco: aqui ele ataca os dois cavalos pretos.'),
      T('3-05', 3, 'Sua vez: faça o garfo com a dama branca, dando xeque e atacando o bispo preto!'),
      passo(ini, 'Resumo: procure duas peças do adversário que uma peça sua possa atacar juntas. Se uma delas for o rei, melhor ainda.', { pose: 'aprovando' })
    ],
    exercicios: ex('Garfos', [
      Q('3-04', 'E0'),
      Q('3-04', 'E1'),
      Q('3-04', 'E3'),
      Q('3-04', 'E4'),
      Q('3-05', 'E0'),
      Q('3-05', 'E3')
    ]),
    avaliacao: [
      Q('3-04', 'D0'),
      Q('3-05', 'D1'),
      Q('3-05', 'D2'),
      Q('3-04', 'D2')
    ] });
}
{
  aula({ titulo: 'Cravada e espeto: as táticas de linha', icone: '📌', ilustra: 'alfinete',
    objetivo: 'Cravar uma peça na frente do rei ou da dama e aplicar o espeto, em que a peça mais valiosa está na frente e é obrigada a sair.',
    atividade: 'Partidas em que cada jogador, uma vez por partida, pode pedir "linha!": o adversário precisa dizer se há alguma cravada ou espeto na posição.',
    abertura: 'Bispo, torre e dama atacam em linha. Duas peças na mesma linha são um alvo.',
    teoria: [
      T('3-06', 0, 'A **cravada** prende uma peça na frente de outra mais valiosa. Se a peça da frente sair, a de trás é capturada.', { pose: 'apresentando' }),
      T('3-06', 1, null),
      T('3-06', 2, 'A torre preta não pode sair: o rei preto ficaria em xeque. É uma cravada **absoluta**.'),
      T('3-06', 4, 'Sua vez: crave a torre preta com o bispo branco!'),
      T('3-09', 0, 'O **espeto** é a cravada ao contrário: a peça mais valiosa está na frente.'),
      T('3-09', 1, 'A torre branca dá xeque em g8 e o rei preto precisa sair da frente…'),
      T('3-09', 2, null),
      T('3-09', 3, 'Sua vez: faça o espeto com o bispo branco!'),
      passo(ini, 'Resumo: duas peças do adversário na mesma linha? Se a mais valiosa está atrás, crave; se está na frente, espete.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cravadas e espetos', [
      Q('3-06', 'E0'),
      Q('3-06', 'E1'),
      Q('3-06', 'E4'),
      Q('3-09', 'E0'),
      Q('3-09', 'E1'),
      Q('3-09', 'E2')
    ]),
    avaliacao: [
      Q('3-06', 'D0'),
      Q('3-09', 'D1'),
      Q('3-09', 'D3'),
      Q('3-06', 'D2')
    ] });
}
{
  aula({ titulo: 'Ataque descoberto e xeque duplo', icone: '🎭', ilustra: 'raio',
    objetivo: 'Usar a peça da frente para descobrir o ataque da peça de trás, e reconhecer o xeque duplo, contra o qual só o rei pode se mexer.',
    atividade: 'Montagem em duplas: cada um monta no tabuleiro uma posição com um ataque descoberto escondido para o colega achar. Depois, partida livre.',
    abertura: 'Duas peças, uma atrás da outra: a da frente sai e as duas atacam juntas.',
    teoria: [
      T('3-11', 0, 'O bispo branco está na frente da torre branca, que fica "escondida" atrás dele.', { pose: 'apresentando' }),
      T('3-11', 1, 'O bispo branco sai dando xeque… e a torre branca passa a atacar a dama preta. É o **ataque descoberto**.'),
      T('3-11', 3, 'Sua vez: tire o bispo branco da frente dando xeque, e a torre branca ataca a dama preta!'),
      T('3-12', 0, 'No **xeque descoberto**, quem dá o xeque é a peça de trás.'),
      T('3-12', 1, 'O bispo branco sai e ataca a dama preta. Ao mesmo tempo, a torre branca dá xeque: o rei preto foge e a dama preta cai.'),
      T('3-13', 1, 'No **xeque duplo**, a peça que sai também dá xeque: o cavalo branco e a torre branca atacam o rei preto ao mesmo tempo.', { pose: 'surpreso' }),
      T('3-13', 2, 'Contra dois xeques não dá para tapar nem capturar os dois: o rei preto é obrigado a fugir.'),
      T('3-13', 4, 'Sua vez: dê um xeque duplo com o cavalo e a torre brancos!'),
      passo(ini, 'Resumo: peça sua na frente de uma torre, bispo ou dama? Tire-a com uma ameaça forte, de preferência um xeque.', { pose: 'aprovando' })
    ],
    exercicios: ex('Descobertos e xeque duplo', [
      Q('3-11', 'E0'),
      Q('3-11', 'E1'),
      Q('3-12', 'E0'),
      Q('3-12', 'E3'),
      Q('3-13', 'E0'),
      Q('3-13', 'E1')
    ]),
    avaliacao: [
      Q('3-11', 'D3'),
      Q('3-12', 'D1'),
      Q('3-13', 'D2'),
      Q('3-13', 'D3')
    ] });
}
{
  aula({ titulo: 'Remoção do defensor e desvio', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Encontrar a peça que defende tudo e eliminá-la (capturar) ou desviá-la (obrigá-la a sair), mesmo que isso custe material.',
    atividade: 'Partidas com a pergunta do defensor: antes de cada ataque, o jogador diz em voz alta qual peça do adversário defende o alvo.',
    abertura: 'Toda defesa tem um ponto fraco: a peça que está defendendo.',
    teoria: [
      T('6-05', 0, null),
      T('3-17', 0, 'A torre branca ataca o bispo preto, mas ele tem um defensor: o cavalo preto.'),
      T('3-17', 1, '**Remoção do defensor**: o cavalo branco captura o defensor, e o peão preto recaptura.'),
      T('3-17', 2, 'Agora o bispo preto ficou sem defesa, e a torre branca o captura de graça.'),
      T('6-05', 1, null),
      T('6-05', 2, null),
      T('6-05', 3, null),
      T('6-05', 4, null),
      passo(ini, 'Resumo: ache a peça que defende tudo. Depois capture-a ou obrigue-a a sair, mesmo que custe a sua dama.', { pose: 'aprovando' })
    ],
    exercicios: ex('Remoção e desvio', [
      Q('3-17', 'E0'),
      Q('3-17', 'E1'),
      Q('3-18', 'E0'),
      Q('3-18', 'E1'),
      Q('6-05', 'E0'),
      Q('6-05', 'E2')
    ]),
    avaliacao: [
      Q('3-17', 'D0'),
      Q('3-18', 'D1'),
      Q('6-05', 'D2'),
      Q('6-05', 'D0')
    ] });
}
{
  aula({ titulo: 'Atração, sobrecarga e lance intermediário', icone: '🧲', ilustra: 'quebracabeca',
    objetivo: 'Atrair uma peça do adversário para uma casa ruim, explorar a peça que defende duas coisas e lembrar do lance intermediário antes de recapturar.',
    atividade: 'Partidas com a regra "olhe antes de recapturar": depois de cada captura do adversário, o jogador conta até 10 e procura um xeque ou uma ameaça antes de recapturar.',
    abertura: 'Três ideias para levar a peça do adversário exatamente aonde você quer.',
    teoria: [
      T('6-06', 0, null),
      T('6-06', 1, null),
      T('6-06', 2, null),
      T('3-22', 1, null),
      T('3-22', 2, null),
      T('3-22', 4, null),
      T('3-22', 5, null),
      T('3-22', 6, null),
      passo(ini, 'Resumo: se a peça dele estivesse **naquela** casa haveria tática? Atraia. Faz dois trabalhos? Sobrecarregue. Vai recapturar? Olhe os xeques antes.', { pose: 'aprovando' })
    ],
    exercicios: ex('Atração e sobrecarga', [
      Q('6-06', 'E0'),
      Q('6-06', 'E1'),
      Q('3-19', 'E1'),
      Q('3-22', 'E0'),
      Q('3-22', 'E1'),
      Q('3-22', 'E2')
    ]),
    avaliacao: [
      Q('6-06', 'D1'),
      Q('3-22', 'D0'),
      Q('3-22', 'D1'),
      Q('6-06', 'D0')
    ] });
}
{
  aula({ titulo: 'Mate em 2 e as baterias', icone: '🔋', ilustra: 'alvo',
    objetivo: 'Resolver mates em 2 com método (xeques, respostas, mate) e usar baterias de dama com bispo ou cavalo contra o rei.',
    atividade: 'Desafio da turma: o professor projeta um mate em 2 a cada 5 minutos; quem resolver primeiro, mostrando todas as respostas das pretas, marca ponto. Entre um e outro, partida livre.',
    abertura: 'Mate em 2: o seu lance, a resposta dele e o mate. O segredo é considerar todas as respostas.',
    teoria: [
      T('6-09', 0, null),
      T('6-09', 1, null),
      T('6-09', 2, null),
      T('6-09', 3, null),
      T('6-12', 0, null),
      T('6-12', 1, null),
      T('6-12', 2, null),
      T('6-09', 4, null),
      passo(ini, 'Resumo: liste os xeques, confira todas as respostas e procure as baterias de dama com bispo ou cavalo mirando g7 e h7.', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate em 2', [
      Q('6-09', 'E0'),
      Q('6-09', 'E1'),
      Q('6-09', 'E2'),
      Q('6-09', 'E4'),
      Q('6-12', 'E4'),
      Q('6-12', 'E1')
    ]),
    avaliacao: [
      Q('6-09', 'D0'),
      Q('6-09', 'D1'),
      Q('6-09', 'D2'),
      Q('6-10', 'D0')
    ] });
}
{
  aula({ titulo: 'O ataque ao rei: f7 e o sacrifício em h7', icone: '⚔️', ilustra: 'perigo',
    objetivo: 'Atacar os pontos fracos do rei: a casa f7 no começo da partida e a casa h7 do rei rocado, com o sacrifício clássico do presente grego.',
    atividade: 'Partidas a partir de uma posição de roque (as duas partes rocadas). Quem conseguir um ataque com sacrifício em f7 ou h7 mostra a ideia para a turma no fim.',
    abertura: 'Toda posição de rei tem um ponto fraco. Hoje vamos atrás dele.',
    teoria: [
      T('6-19', 0, null),
      T('6-19', 1, null),
      T('6-19', 2, null),
      T('6-19', 4, null),
      T('6-20', 0, null),
      T('6-20', 1, null),
      T('6-20', 2, null),
      T('6-20', 4, null),
      passo(ini, 'Resumo: f7 no começo, h7 depois do roque. Antes de sacrificar, confira se as suas peças chegam a tempo e se o cavalo de f6 não está lá para defender.', { pose: 'aprovando' })
    ],
    exercicios: ex('Ataque ao rei', [
      Q('6-19', 'E0'),
      Q('6-19', 'E2'),
      Q('6-20', 'E0'),
      Q('6-20', 'E1'),
      Q('6-20', 'E2'),
      Q('6-12', 'D2')
    ]),
    avaliacao: [
      Q('6-19', 'D0'),
      Q('6-19', 'D2'),
      Q('6-20', 'D2'),
      Q('6-20', 'D3')
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 2º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar as táticas do bimestre (garfo, cravada, espeto, descobertos, remoção do defensor, desvio, atração, sobrecarga e mate em 2) e jogar o torneio.',
    atividade: 'Torneio suíço de 3 ou 4 rodadas (10 minutos para cada jogador). Partida ganha com uma tática do bimestre vale ser mostrada para a turma no fim.',
    abertura: 'Hoje é dia de torneio! Antes, uma bateria de táticas para esquentar.',
    teoria: [
      passo(ini, 'Neste bimestre: **garfo**, **cravada**, **espeto**, **ataque descoberto**, **xeque duplo**, **remoção do defensor**, **desvio**, **atração**, **sobrecarga** e **mate em 2**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      T('3-19', 3, 'Aquecimento: ofereça o bispo branco com xeque e atraia a dama preta!'),
      passo(ini, 'A pergunta de toda jogada: **xeques, capturas e ameaças**. Primeiro as suas, depois as dele.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte e bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão das táticas', [
      Q('3-04', 'D3'),
      Q('3-06', 'D3'),
      Q('3-09', 'E4'),
      Q('3-11', 'D0'),
      Q('3-17', 'D2'),
      Q('3-18', 'D3')
    ]),
    avaliacao: [
      Q('3-13', 'D1'),
      Q('3-19', 'D2'),
      Q('6-06', 'E2'),
      Q('3-28', 'D3')
    ] });
}

module.exports = A.concat(require('./em-b'));
