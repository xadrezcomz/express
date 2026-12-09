// 2º ano (7 e 8 anos): 32 aulas, 4 bimestres de 8. Base: currículo de referência "Xadrez do Básico ao
// Primeiro Torneio" (aulas 5 a 8: contar atacantes, peças penduradas, en passant, fases da partida,
// planejamento, mates rápidos e princípios de abertura), mais os primeiros passos das táticas.
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria (até 8 passos de explicação, 5 exercícios
// e 4 desafios) e o resto é partida, com a atividade prática da aula. A aula 1 é uma revisão geral,
// porque todo ano chegam alunos novos que ainda não sabem jogar.
'use strict';
const { F, depoisDe, raios, setasPara, fileira, passo, cor, mc, mcEstado, casa, casaPeca, casaAtacada, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial', vz = 'vazio';
const EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const XMA = 'Xeque, mate ou afogamento?';
const ex = (instrucao, itens) => ({ instrucao, itens });

// ================================================================ 1º BIMESTRE: revisão e segurança das peças
{
  const P1 = F('Kh1 kh8 Rb3 Bf4'), P2 = F('Kh1 kh8 Qd3'), P3 = F('Kc2 kh8 Ne4'), P4 = F('Kh1 ka8 Pe4 nd5'), M = F('Kg6 kg8 Ra1');
  aula({ titulo: 'Revisão geral: o tabuleiro e as peças', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) o tabuleiro, o movimento de cada peça e o objetivo do jogo.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances.',
    abertura: 'Bem-vindos ao 2º ano! Hoje a gente relembra tudo, do começo.',
    teoria: [
      passo(ini, 'Bem-vindos ao 2º ano! Quem é novo, fica tranquilo: hoje a gente relembra tudo do começo.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(ini, 'O tabuleiro tem 64 casas, e o canto da direita é sempre claro. As brancas começam.', { destaques: cor(['h1', 'a8'], 'amarelo') }),
      passo(P1, 'A torre branca anda reto, e o bispo branco anda na diagonal.', { setas: [...raios(P1, 'b3', 'verde'), ...raios(P1, 'f4', 'verde')] }),
      passo(P2, 'A dama branca anda reto e na diagonal: é a peça mais forte!', { setas: raios(P2, 'd3', 'verde') }),
      passo(P3, 'O cavalo branco pula em L, e o rei branco anda só uma casa.', { setas: [...setasPara(P3, 'e4', 'verde'), ...setasPara(P3, 'c2', 'verde')] }),
      passo(P4, 'O peão branco anda para a frente e captura na diagonal.', { setas: setasPara(P4, 'e4', 'verde') }),
      passo(M, 'O objetivo é o **xeque-mate**. Sua vez: dê o mate com a torre branca em ==a8==!', { pose: 'curioso', interativo: { lance: 'a1a8', acerto: 'Xeque-mate!' } }),
      passo(ini, 'Resumo: cada peça tem o seu jeito de andar, e quem dá xeque-mate vence. Bora jogar!', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando as peças', [
      casaPeca(F('Ka1 kh8 Rf5'), 'Toque numa casa onde a torre pode ir', 'f5'),
      casaPeca(F('Kh1 ka8 Bc5'), 'Toque numa casa onde o bispo pode ir', 'c5'),
      casaPeca(F('Ka1 kh8 Ne5'), 'Toque numa casa onde o cavalo pode ir', 'e5'),
      mc('Quem começa a partida?', ['As brancas', 'As pretas'], 0),
      lance(F('Kb6 kb8 Rh1'), 'Dê xeque-mate com a torre branca', ['h1h8'])
    ]),
    avaliacao: [
      casaPeca(F('Kh1 ka8 Qe3'), 'Toque numa casa onde a dama pode ir', 'e3'),
      casaPeca(F('Kh1 ka8 Pc2'), 'Toque numa casa onde o peão pode ir', 'c2'),
      mc('Qual peça anda em L?', ['O cavalo', 'O bispo', 'A torre'], 0),
      lance(F('Kg6 kh8 Qb1'), 'Dê xeque-mate com a dama branca', ['b1b8'])
    ] });
}
{
  const X1 = F('Kb1 ke8 Re2', 'b');
  aula({ titulo: 'Xeque, mate e afogamento', icone: '👑', ilustra: 'coroa',
    objetivo: 'Diferenciar xeque, xeque-mate e afogamento, e lembrar os três jeitos de sair do xeque.',
    atividade: 'Partidas valendo: quem der xeque avisa "xeque!". Quem afogar o rei do adversário, empata.',
    abertura: 'Xeque, mate ou afogamento? Hoje ninguém mais confunde!',
    teoria: [
      passo(X1, '**Xeque** é quando o rei está atacado. Aqui a torre branca ataca o rei preto!', { setas: [{ de: 'e2', para: 'e8', cor: 'vermelho' }] }),
      passo(X1, 'Para sair do xeque: **fugir**, **tapar** ou **capturar**. Aqui o rei preto foge.', { animacao: ['e8d7'] }),
      passo(F('Kg6 kg8 Ra8', 'b'), '**Xeque-mate**: o rei está em xeque e não tem como escapar. Fim de jogo!', { pose: 'surpreso', setas: [{ de: 'a8', para: 'g8', cor: 'vermelho' }] }),
      passo(F('Kf7 kh8 Qg6', 'b'), '**Afogamento**: não é xeque, mas o rei preto não tem nenhum lance. É empate!', { pose: 'atencao', destaques: cor(['g8', 'g7', 'h7'], 'vermelho') }),
      passo(F('Kb6 kb8 Rd2'), 'Sua vez: dê xeque-mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'd2d8', acerto: 'Mate na última fileira!' } }),
      passo(ini, 'Resumo: xeque ataca, mate vence, afogamento empata. Cuidado para não afogar!', { pose: 'aprovando' })
    ],
    exercicios: ex('Xeque, mate ou afogamento', [
      mcEstado(F('Ke6 ke8 Qe7', 'b'), XMA, EST3),
      mcEstado(F('Kb3 ka1 Qc2', 'b'), XMA, EST3),
      mcEstado(F('Kd1 kd8 Ra8', 'b'), XMA, EST3),
      lance(F('Kg6 kg8 Rd1'), 'Dê xeque-mate com a torre branca', ['d1d8']),
      mc('Quando o rei afogado não tem lance, o jogo…', ['Empata', 'Termina com vitória de quem afogou'], 0)
    ]),
    avaliacao: [
      mcEstado(F('Kc7 ka8 Ra1', 'b'), XMA, EST3),
      mcEstado(F('Kc6 ka8 Qb6', 'b'), XMA, EST3),
      mcEstado(F('Kh1 kf8 Rf3', 'b'), XMA, EST3),
      lance(F('Kg6 kh8 Qa3'), 'Dê xeque-mate com a dama branca', ['a3f8'])
    ] });
}
{
  const E4 = depoisDe(['e2e4', 'e7e5']), C = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6']);
  aula({ titulo: 'Anotação: escrevendo a partida', icone: '✏️', ilustra: 'lupa',
    objetivo: 'Anotar lances: a letra da peça (R, D, T, B, C) e a casa de chegada; peão é só a casa; x, + e #.',
    atividade: 'Partidas anotadas: cada aluno escreve os 6 primeiros lances numa folhinha e confere com o colega.',
    abertura: 'Todo jogador de torneio anota a partida. Hoje você aprende!',
    teoria: [
      passo(vz, 'Todo jogador de torneio **anota** a partida. Assim dá para rever os lances depois!', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(vz, 'Cada casa tem um nome: a letra da coluna e o número da fileira. Esta é ==e4==.', { destaques: cor(['e4'], 'amarelo'), rotulos: ['e4'] }),
      passo(ini, 'Cada peça tem uma letra: **R** rei, **D** dama, **T** torre, **B** bispo e **C** cavalo.'),
      passo(ini, 'O peão não tem letra: escreve só a casa. As brancas jogam ==e4==.', { animacao: ['e2e4'] }),
      passo(E4, 'Peça: letra + casa. O cavalo vai para f3: escrevemos **Cf3**.', { animacao: ['g1f3'] }),
      passo(C, 'Sua vez: jogue **Bc4**, o bispo branco na casa c4!', { pose: 'curioso', interativo: { lance: 'f1c4', acerto: 'Bc4! Anotado.' } }),
      passo(ini, 'Captura leva um **x**: Cxe5 quer dizer "cavalo captura em e5". Xeque é **+** e mate é **#**.', { pose: 'atencao' }),
      passo(ini, 'Resumo: letra da peça + casa. Peão, só a casa. x captura, + xeque, # mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Anotação', [
      mc('Como se anota "o cavalo vai para f3"?', ['Cf3', 'f3C', 'Tf3'], 0),
      mc('Qual é a letra da torre?', ['T', 'R', 'D'], 0),
      lance(depoisDe(['d2d4', 'd7d5']), 'Jogue Cc3: o cavalo branco na casa c3', ['b1c3']),
      lance(depoisDe(['e2e4', 'c7c5']), 'Jogue Cf3: o cavalo branco na casa f3', ['g1f3']),
      casa(vz, 'Toque na casa d5', ['d5'])
    ]),
    avaliacao: [
      mc('O que quer dizer Bxe5?', ['O bispo captura em e5', 'O bispo vai para e5 sem capturar', 'O peão captura em e5'], 0),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'd7d6']), 'Jogue Bb5: o bispo branco na casa b5', ['f1b5']),
      mc('Qual sinal mostra xeque-mate?', ['#', '+', 'x'], 0),
      casa(vz, 'Toque na casa g7', ['g7'])
    ] });
}
{
  const P = F('Kg1 kg8 Nc3 Rd1 pd5 pe6'), P2 = F('Kg1 kg8 Nc3 pd5 pe6 pc6'), P3 = F('Kg1 kg8 Ne3 pf5 ph7');
  aula({ titulo: 'Contando atacantes e defensores', icone: '🧮', ilustra: 'moedas',
    objetivo: 'Antes de capturar, contar quantas peças atacam e quantas defendem.',
    atividade: 'Partidas com a "conta em voz alta": antes de capturar, o aluno diz "atacam 2, defendem 1".',
    abertura: 'Antes de capturar, a gente conta!',
    teoria: [
      passo(P, 'Antes de capturar, **conte**: quantas peças atacam e quantas defendem?', { pose: 'pensativo' }),
      passo(P, 'Atacam o peão preto de d5: o cavalo e a torre brancos. São **2 atacantes**.', { setas: [{ de: 'c3', para: 'd5', cor: 'verde' }, { de: 'd1', para: 'd5', cor: 'verde' }] }),
      passo(P, 'Defende o peão: o peão preto de e6. É **1 defensor**.', { destaques: cor(['e6'], 'azul') }),
      passo(P, '2 contra 1: quem tem mais, ganha! Olha a troca:', { animacao: ['c3d5', 'e6d5', 'd1d5'] }),
      passo(P2, 'Agora é 1 contra 2: se o cavalo branco capturar, ele se perde. Melhor esperar!', { pose: 'atencao', destaques: cor(['c6', 'e6'], 'azul') }),
      passo(P3, 'Sua vez: ninguém defende este peão preto. Capture com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'e3f5', acerto: 'Peão de graça!' } }),
      passo(ini, 'Resumo: conte atacantes e defensores. Mais atacantes? Pode capturar!', { pose: 'aprovando' })
    ],
    exercicios: ex('Contando', [
      mc('Quantas peças brancas atacam o peão preto de e5?', ['1', '2', '3'], 1, 'O cavalo de f3 e a torre de e1.', { fen: F('Kg1 kg8 Nf3 Re1 pe5 pd6') }),
      mc('Quantas peças pretas defendem o peão preto de e5?', ['1', '2'], 1, 'Os peões de d6 e de f6.', { fen: F('Kg1 kg8 Nf3 Re1 pe5 pd6 pf6') }),
      mc('O cavalo branco pode capturar o peão preto de d5 sem perder nada?', ['Sim', 'Não, o peão está defendido'], 1, null, { fen: F('Kg1 kg8 Nb4 pd5 pc6') }),
      lance(F('Kg1 kg8 Nd2 Rc1 pc4 pb5'), 'Ganhe o peão preto: comece capturando com o cavalo branco', ['d2c4']),
      mc('2 atacantes contra 1 defensor: vale capturar?', ['Sim', 'Não'], 0)
    ]),
    avaliacao: [
      mc('Quantas peças brancas atacam o cavalo preto de d5?', ['1', '2', '3'], 2, null, { fen: F('Kh1 kg8 Nb4 Bf3 Rd1 nd5 pe6') }),
      lance(F('Kg1 kg8 Bb2 Nc4 pe5 pd6'), 'Ganhe o peão de e5: comece capturando com o bispo branco', ['b2e5']),
      mc('1 atacante contra 2 defensores: o que fazer?', ['Capturar mesmo assim', 'Esperar e trazer mais atacantes'], 1),
      mc('Quantas peças pretas defendem o bispo preto de c5?', ['Nenhuma', '1', '2'], 2, null, { fen: F('Kh1 kg8 Nd3 bc5 pb6 pd6') })
    ] });
}
{
  const P = F('Kg1 kg8 Rd1 bd6 pf7 pg7 ph7'), P2 = F('Kg1 kg8 Ne4 bc6');
  aula({ titulo: 'Peças penduradas', icone: '🎁', ilustra: 'lupa',
    objetivo: 'Achar peças sem proteção, as do adversário (para capturar) e as suas (para salvar).',
    atividade: 'Caça ao presente: a cada lance da partida, a dupla procura uma peça pendurada dos dois lados.',
    abertura: 'Peça sozinha é presente. Vamos caçar!',
    teoria: [
      passo(P, 'Peça **pendurada** é a que ninguém protege. Ela pode ser capturada de graça!', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(P, 'O bispo preto está sozinho, e a torre branca ataca ele.', { setas: [{ de: 'd1', para: 'd6', cor: 'vermelho' }] }),
      passo(P, 'Sua vez: capture o bispo preto com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d6', acerto: 'Presente aceito: mais 3 moedinhas!' } }),
      passo(P2, 'E as suas peças? Aqui o cavalo branco está pendurado: o bispo preto ataca!', { pose: 'atencao', setas: [{ de: 'c6', para: 'e4', cor: 'vermelho' }] }),
      passo(P2, 'Sua vez: salve o cavalo branco, levando ele para ==g5==.', { interativo: { lance: 'e4g5', acerto: 'Salvo!' } }),
      passo(ini, 'Truque do detetive: a cada lance, pergunte "o que ficou sem proteção?".', { pose: 'pensativo' }),
      passo(ini, 'Resumo: capture as peças penduradas dele e proteja as suas!', { pose: 'aprovando' })
    ],
    exercicios: ex('Peças penduradas', [
      lance(F('Kg1 kh8 Bb2 nf6'), 'Capture o cavalo preto pendurado com o bispo branco', ['b2f6']),
      lance(F('Kg1 kg8 Qd1 rd7'), 'Capture a torre preta pendurada com a dama branca', ['d1d7']),
      casaAtacada(F('Kg1 kg8 Nc5 bf8'), 'Toque na peça branca pendurada que está atacada'),
      mc('O bispo preto está pendurado?', ['Sim', 'Não, o peão preto protege'], 1, null, { fen: F('Kh1 kg8 Rd1 bd6 pe7') }),
      lance(F('Kg1 kg8 Re4 bc6'), 'Salve a torre branca: leve ela para e1', ['e4e1'])
    ]),
    avaliacao: [
      lance(F('Kg1 kg8 Nd4 qb5'), 'Capture a dama preta pendurada com o cavalo branco', ['d4b5']),
      casaAtacada(F('Kg1 kg8 Bd3 rd8'), 'Toque na peça branca pendurada que está atacada'),
      mc('Qual peça preta está pendurada?', ['O cavalo preto', 'O bispo preto'], 0, null, { fen: F('Kg1 kg8 Rc1 nc5 be5 pf6') }),
      mc('O que é uma peça pendurada?', ['Uma peça sem proteção', 'Uma peça que já foi capturada'], 0)
    ] });
}
{
  const P = F('Kg1 kg8 Nc3 rd5 pe6'), P2 = F('Kg1 kg8 Rd1 nd5 pe6'), P3 = F('Kg1 kh8 Bc3 rf6 pg7');
  aula({ titulo: 'Trocas boas e trocas ruins', icone: '⚖️', ilustra: 'moedas',
    objetivo: 'Comparar o valor das peças antes de trocar: dar menos e ganhar mais.',
    atividade: 'Partidas com placar de moedinhas: cada captura soma o valor da peça no placar da dupla.',
    abertura: 'Peão 1, cavalo 3, bispo 3, torre 5, dama 9. Vamos fazer negócio!',
    teoria: [
      passo(ini, 'Lembra do valor? Peão 1, cavalo 3, bispo 3, torre 5 e dama 9.', { ilustra: 'moedas' }),
      passo(P, 'O cavalo branco (3) pode capturar a torre preta (5), mesmo com o peão preto defendendo.', { setas: [{ de: 'c3', para: 'd5', cor: 'verde' }] }),
      passo(P, 'Dá 3 e ganha 5: troca **boa**!', { animacao: ['c3d5', 'e6d5'] }),
      passo(P2, 'Aqui a torre branca (5) captura o cavalo preto (3) e o peão captura a torre: troca **ruim**!', { pose: 'atencao', animacao: ['d1d5', 'e6d5'] }),
      passo(F('Kg1 kg8 Bb2 bg7'), 'Bispo por bispo: 3 por 3. É uma troca **igual**.', { animacao: ['b2g7', 'g8g7'] }),
      passo(P3, 'Sua vez: faça a troca boa! O bispo branco captura a torre preta.', { pose: 'curioso', interativo: { lance: 'c3f6', acerto: 'Deu 3, ganhou 5!' } }),
      passo(ini, 'Resumo: antes de trocar, some as moedinhas. Dê menos e ganhe mais!', { pose: 'aprovando' })
    ],
    exercicios: ex('Trocas', [
      mc('Torre (5) por cavalo (3): a troca é…', ['Boa', 'Ruim', 'Igual'], 1),
      mc('Cavalo por bispo: a troca é…', ['Boa', 'Ruim', 'Igual'], 2),
      mc('O bispo branco pode capturar o cavalo preto?', ['Sim, é uma troca igual', 'Não, perde peça'], 0, null, { fen: F('Kg1 kg8 Bb5 nc6 pb7') }),
      lance(F('Kg1 kg8 Ne4 rd6 pc7'), 'Faça a troca boa: o cavalo branco captura a torre preta', ['e4d6']),
      mc('A dama branca deve capturar o peão preto de e5?', ['Sim', 'Não: o peão está defendido e a dama vale 9'], 1, null, { fen: F('Kg1 kg8 Qe2 pe5 pd6') })
    ]),
    avaliacao: [
      mc('Você dá um bispo (3) e ganha uma dama (9). A troca é…', ['Boa', 'Ruim'], 0),
      lance(F('Kg1 kg8 Pd4 nc5 pb6'), 'Faça a troca boa com o peão branco', ['d4c5']),
      mc('Qual troca é ruim para as brancas?', ['Dar a dama por uma torre', 'Dar uma torre pela dama', 'Dar um cavalo por uma torre'], 0),
      mc('A torre branca deve capturar o bispo preto?', ['Sim', 'Não, o peão preto defende o bispo'], 1, null, { fen: F('Kg1 kg8 Rc1 bc6 pb7') })
    ] });
}
{
  const S = F('Ke1 ke8 Pe5 pd7', 'b'), D = depoisDe(['d7d5'], S);
  aula({ titulo: 'En passant', icone: '🏃', ilustra: 'soldado',
    objetivo: 'Capturar en passant: o peão que pula duas casas pode ser capturado como se tivesse andado uma.',
    atividade: 'Batalha de Peões com en passant valendo (só peões e reis; vence quem promover primeiro).',
    abertura: 'Hoje tem uma captura secreta do peão!',
    teoria: [
      passo(S, 'Hoje vamos aprender uma captura especial do peão: o **en passant**, que quer dizer "de passagem".', { pose: 'apresentando', ilustra: 'soldado' }),
      passo(S, 'O peão preto pula duas casas e para do lado do peão branco…', { animacao: ['d7d5'] }),
      passo(D, '…e o peão branco captura como se o preto tivesse andado só uma casa!', { pose: 'surpreso', animacao: ['e5d6'] }),
      passo(D, 'Sua vez: capture en passant com o peão branco!', { pose: 'curioso', interativo: { lance: 'e5d6', acerto: 'En passant!' } }),
      passo(D, 'Regra 1: só vale **logo depois** do pulo de duas casas. Se esperar um lance, perde a chance.', { pose: 'atencao' }),
      passo(D, 'Regra 2: o peão branco que captura precisa estar na **5ª fileira** (o preto, na 4ª).', { destaques: cor(fileira(5), 'amarelo') }),
      passo(ini, 'Resumo: pulou duas casas e parou do lado? Capture de passagem, na hora!', { pose: 'aprovando' })
    ],
    exercicios: ex('En passant', [
      lance(depoisDe(['f7f5'], F('Kg1 kg8 Pe5 pf7', 'b')), 'Capture en passant com o peão branco', ['e5f6']),
      lance(depoisDe(['c7c5'], F('Kg1 kg8 Pb5 pc7', 'b')), 'Capture en passant com o peão branco', ['b5c6']),
      lance(depoisDe(['e2e4'], F('Kg1 kg8 Pe2 pd4')), 'Capture en passant com o peão preto', ['d4e3']),
      mc('O en passant pode ser feito dois lances depois?', ['Sim', 'Não, só logo depois do pulo'], 1),
      mc('O peão branco pode capturar en passant?', ['Sim', 'Não, o peão preto andou só uma casa'], 1, null, { fen: depoisDe(['d6d5'], F('Kg1 kg8 Pe5 pd6', 'b')) })
    ]),
    avaliacao: [
      lance(depoisDe(['g7g5'], F('Kg1 kb8 Ph5 pg7', 'b')), 'Capture en passant com o peão branco', ['h5g6']),
      lance(depoisDe(['b2b4'], F('Kg1 kg8 Pb2 pa4')), 'Capture en passant com o peão preto', ['a4b3']),
      mc('Para onde vai o peão que captura en passant?', ['Para a casa que o outro peão pulou', 'Para a casa do outro peão'], 0),
      mc('Em que fileira o peão branco precisa estar para capturar en passant?', ['5ª', '4ª', '7ª'], 0)
    ] });
}
aula({ titulo: 'Revisão e mini-torneio do 1º bimestre', icone: '🏆', ilustra: 'festa',
  objetivo: 'Revisar valor das peças, contar atacantes, peças penduradas, anotação e en passant.',
  atividade: 'Mini-torneio do bimestre: partidas anotadas, valendo estrelinha.',
  abertura: 'Revisão rápida e mini-torneio!',
  teoria: [
    passo(ini, 'Hoje é dia de revisão e mini-torneio!', { pose: 'comemorando', ilustra: 'festa' }),
    passo(F('Kg1 kg8 Re1 Nc4 pe5 pf6'), 'Conte: 2 atacantes contra 1 defensor no peão preto de e5.', { setas: [{ de: 'e1', para: 'e5', cor: 'verde' }, { de: 'c4', para: 'e5', cor: 'verde' }] }),
    passo(F('Kg1 kh8 Bb3 ne6'), 'Peça pendurada: o cavalo preto está sozinho!', { setas: [{ de: 'b3', para: 'e6', cor: 'vermelho' }] }),
    passo(depoisDe(['c7c5'], F('Kg1 kg8 Pd5 pc7', 'b')), 'E o en passant: o peão branco pode capturar em c6!', { animacao: ['d5c6'] }),
    passo(ini, 'Agora, mini-torneio! Anote os lances e procure peças penduradas.', { pose: 'aprovando' })
  ],
  exercicios: ex('Revisão', [
    lance(F('Kg1 kg8 Ra1 ba6'), 'Capture o bispo preto pendurado com a torre branca', ['a1a6']),
    mc('Quantas peças brancas atacam o peão preto de d5?', ['1', '2', '3'], 1, null, { fen: F('Kg1 kg8 Nf4 Bb3 pd5 pe6') }),
    lance(depoisDe(['e7e5'], F('Kg1 kg8 Pf5 pe7', 'b')), 'Capture en passant com o peão branco', ['f5e6']),
    mc('Qual troca é boa para as brancas?', ['Dar um cavalo e ganhar uma torre', 'Dar uma torre e ganhar um cavalo'], 0),
    mc('Como se anota "a torre vai para d1"?', ['Td1', 'Rd1', 'd1T'], 0)
  ]),
  avaliacao: [
    lance(F('Kg1 kg8 Nd5 qf6'), 'Capture a dama preta pendurada com o cavalo branco', ['d5f6']),
    lance(F('Kg1 kg8 Bd2 rh6'), 'Capture a torre preta pendurada com o bispo branco', ['d2h6']),
    mc('Quantos pontos vale a dama?', ['5', '9', '3'], 1),
    mc('O que se anota depois de um lance de xeque?', ['+', '#', 'x'], 0)
  ] });

// ================================================================ 2º BIMESTRE: começando bem a partida
{
  const MID = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1', 'g8f6', 'd2d3', 'd7d6']), END = F('Ke4 ke6 Pa5 ph6');
  aula({ titulo: 'As três fases da partida', icone: '🎬', ilustra: 'tres',
    objetivo: 'Conhecer abertura, meio-jogo e final, e o que fazer em cada fase.',
    atividade: 'Partida comentada: o professor para o jogo de tempos em tempos e a turma diz em que fase estão.',
    abertura: 'Toda partida é um filme: começo, meio e fim.',
    teoria: [
      passo(ini, 'Toda partida tem **três fases**, como um filme: começo, meio e fim.', { pose: 'apresentando', ilustra: 'tres' }),
      passo(ini, '**Abertura**: tirar as peças de casa, cuidar do centro e fazer o roque.', { animacao: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6'] }),
      passo(MID, '**Meio-jogo**: as peças estão fora e começam os ataques e as táticas.'),
      passo(MID, 'Sua vez: ataque! Leve o bispo branco para ==g5==, mirando o cavalo preto.', { pose: 'curioso', interativo: { lance: 'c1g5', acerto: 'Ataque no meio-jogo!' } }),
      passo(END, '**Final**: sobram poucas peças, e os peões correm para virar dama!', { destaques: cor(['a6', 'a7', 'a8'], 'amarelo') }),
      passo(END, 'No final, o rei branco vai para o meio ajudar: ele vira um guerreiro!', { setas: setasPara(END, 'e4', 'verde') }),
      passo(ini, 'Resumo: abertura (peças para fora), meio-jogo (ataques) e final (rei e peões)!', { pose: 'aprovando' })
    ],
    exercicios: ex('As fases', [
      mc('Em que fase tiramos as peças de casa?', ['Abertura', 'Meio-jogo', 'Final'], 0),
      mc('Em que fase estamos?', ['Abertura', 'Meio-jogo', 'Final'], 2, 'Sobraram só os reis e dois peões.', { fen: F('Kd4 kf6 Pc4 pg5') }),
      mc('Em que fase estamos?', ['Abertura', 'Meio-jogo', 'Final'], 0, null, { fen: depoisDe(['d2d4', 'd7d5']) }),
      mc('No final, o que o rei deve fazer?', ['Ficar escondido no canto', 'Ir para o meio ajudar'], 1),
      lance(F('Kd3 kf6 Pb4 ph5'), 'No final, avance o peão branco uma casa', ['b4b5'])
    ]),
    avaliacao: [
      mc('Em que fase estamos?', ['Abertura', 'Meio-jogo', 'Final'], 1, null, { fen: depoisDe(['d2d4', 'd7d5', 'c2c4', 'e7e6', 'b1c3', 'g8f6', 'c1g5', 'f8e7', 'e2e3', 'e8g8', 'g1f3', 'b8d7']) }),
      mc('Quantas fases tem uma partida?', ['2', '3', '4'], 1),
      mc('Em qual fase os peões correm para virar dama?', ['Abertura', 'Final'], 1),
      lance(F('Kc3 kg7 Pa5 ph7'), 'Corra com o peão branco para virar dama: avance uma casa', ['a5a6'])
    ] });
}
{
  const C1 = F('Kh1 kh8 Nd4 Na1');
  aula({ titulo: 'O centro', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Ocupar e controlar as casas centrais (d4, e4, d5, e5) com peões e peças.',
    atividade: 'Partidas com desafio: os 3 primeiros lances de cada aluno precisam mirar o centro.',
    abertura: 'Quem manda no centro, manda no jogo!',
    teoria: [
      passo(vz, 'O **centro** são as 4 casas do meio: d4, e4, d5 e e5.', { ilustra: 'alvo', destaques: cor(['d4', 'e4', 'd5', 'e5'], 'amarelo') }),
      passo(C1, 'Do centro, o cavalo branco alcança muito mais casas do que no canto!', { setas: [...setasPara(C1, 'd4', 'verde'), ...setasPara(C1, 'a1', 'verde')] }),
      passo(ini, 'Peões no centro: ==e4== e ==d4== são os melhores começos.', { setas: [{ de: 'e2', para: 'e4', cor: 'verde' }, { de: 'd2', para: 'd4', cor: 'verde' }] }),
      passo(ini, 'Sua vez: jogue o peão branco até ==d4==!', { pose: 'curioso', interativo: { lance: 'd2d4', acerto: 'Centro ocupado!' } }),
      passo(depoisDe(['e2e4', 'e7e5', 'g1f3']), 'O cavalo branco em f3 também cuida do centro: ele mira e5 e d4.', { setas: [{ de: 'f3', para: 'e5', cor: 'verde' }, { de: 'f3', para: 'd4', cor: 'verde' }] }),
      passo(depoisDe(['a2a4', 'e7e5', 'h2h4', 'd7d5']), 'Peões da beirada não ajudam: aqui as pretas mandam no centro!', { pose: 'atencao', destaques: cor(['e5', 'd5'], 'vermelho') }),
      passo(ini, 'Resumo: peões e peças mirando o centro desde o primeiro lance!', { pose: 'aprovando' })
    ],
    exercicios: ex('O centro', [
      casa(vz, 'Toque numa casa do centro', ['d4', 'e4', 'd5', 'e5']),
      mc('Qual é o melhor primeiro lance?', ['e4', 'a4', 'h4'], 0),
      lance(depoisDe(['d2d4', 'g8f6', 'g1f3', 'd7d5']), 'Jogue o peão branco até c4, atacando o centro', ['c2c4']),
      lance(depoisDe(['e2e4', 'e7e5']), 'Leve o cavalo branco para f3, mirando o centro', ['g1f3']),
      mc('Quem manda mais no centro?', ['As brancas', 'As pretas'], 0, null, { fen: depoisDe(['e2e4', 'a7a6', 'd2d4', 'h7h6']) })
    ]),
    avaliacao: [
      casa(vz, 'Toque na casa e5, uma das casas do centro', ['e5']),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6']), 'Jogue o peão branco até d4, atacando o centro', ['d2d4']),
      mc('Por que o centro é importante?', ['As peças ficam mais fortes no meio', 'Porque o rei mora lá'], 0),
      lance(depoisDe(['e2e4', 'd7d5']), 'Capture o peão preto do centro com o peão branco', ['e4d5'])
    ] });
}
{
  const DEV = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6']);
  aula({ titulo: 'Desenvolvendo cavalos e bispos', icone: '🐎', ilustra: 'cavalinho',
    objetivo: 'Tirar cavalos e bispos de casa nos primeiros lances, cada peça uma vez, mirando o centro.',
    atividade: 'Corrida do desenvolvimento: ganha ponto quem tirar as 4 peças menores primeiro, sem perder nenhuma.',
    abertura: 'Peças em casa não jogam. Bora desenvolver!',
    teoria: [
      passo(ini, '**Desenvolver** é tirar as peças de casa para elas entrarem no jogo.', { pose: 'apresentando', ilustra: 'cavalinho' }),
      passo(ini, 'Cavalos e bispos primeiro! São as peças rápidas.', { destaques: cor(['b1', 'g1', 'c1', 'f1'], 'amarelo') }),
      passo(depoisDe(['e2e4', 'e7e5']), 'Um bom jeito: os cavalos saem para f3 e c3.', { animacao: ['g1f3', 'b8c6', 'b1c3'] }),
      passo(DEV, 'O bispo branco sai para uma casa ativa, como c4 ou b5.', { setas: raios(DEV, 'f1', 'verde') }),
      passo(DEV, 'Sua vez: desenvolva o bispo branco para ==c4==!', { pose: 'curioso', interativo: { lance: 'f1c4', acerto: 'Bispo no jogo!' } }),
      passo(depoisDe(['g1f3', 'e7e5', 'f3g5', 'd7d5', 'g5f3', 'b8c6']), 'Mexer a mesma peça várias vezes é perder tempo: o cavalo branco foi e voltou!', { pose: 'atencao' }),
      passo(ini, 'Resumo: cavalos e bispos para fora, cada um uma vez, mirando o centro.', { pose: 'aprovando' })
    ],
    exercicios: ex('Desenvolvendo', [
      lance(depoisDe(['d2d4', 'd7d5']), 'Desenvolva o cavalo branco para f3', ['g1f3']),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'd7d6']), 'Desenvolva o bispo branco para c4', ['f1c4']),
      mc('Quais peças devemos desenvolver primeiro?', ['Cavalos e bispos', 'As torres', 'A dama'], 0),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3']), 'Desenvolva o cavalo preto para c6, defendendo o peão', ['b8c6']),
      mc('Quantas peças brancas já saíram de casa?', ['1', '2', '3'], 2, 'Os dois cavalos e o bispo de c4.', { fen: depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'b1c3', 'g8f6']) })
    ]),
    avaliacao: [
      lance(depoisDe(['d2d4', 'g8f6', 'c2c4', 'e7e6']), 'Desenvolva o cavalo branco para c3', ['b1c3']),
      mc('Mexer a mesma peça várias vezes no começo é…', ['Bom', 'Perder tempo'], 1),
      lance(depoisDe(['e2e4', 'c7c5', 'g1f3', 'd7d6']), 'Desenvolva o bispo branco para b5', ['f1b5']),
      mc('Qual lance desenvolve uma peça?', ['Cf3', 'h4', 'a3'], 0)
    ] });
}
{
  const R = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5']);
  const L = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1', 'g8f6', 'd2d3', 'd7d6', 'b1c3', 'c8g4', 'c1e3', 'e8g8', 'd1d2', 'd8d7']);
  aula({ titulo: 'Roque cedo e torres ligadas', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Fazer o roque cedo e ligar as torres, para elas jogarem juntas.',
    atividade: 'Partidas com meta: fazer o roque até o 10º lance. Quem não conseguir, explica o motivo.',
    abertura: 'Peças para fora, rei no castelo!',
    teoria: [
      passo(R, 'Peças fora? Hora do **roque**: o rei vai para o castelo!', { ilustra: 'castelo' }),
      passo(R, 'Rei e torre trocam de lugar num lance só.', { animacao: ['e1g1'] }),
      passo(R, 'Sua vez: faça o roque com o rei branco!', { pose: 'curioso', interativo: { lance: 'e1g1', acerto: 'Rei no castelo!' } }),
      passo(L, 'Torres **ligadas**: sem ninguém no meio, uma protege a outra.', { setas: [{ de: 'a1', para: 'e1', cor: 'verde' }] }),
      passo(L, 'Sua vez: leve a torre branca de f1 para ==e1==, a coluna do meio.', { interativo: { lance: 'f1e1', acerto: 'Torre no centro!' } }),
      passo(depoisDe(['e2e4', 'e7e5', 'e1e2']), 'Rei passeando no meio do tabuleiro é perigoso. Faça o roque cedo!', { pose: 'atencao' }),
      passo(ini, 'Resumo: desenvolva, faça o roque e ligue as torres!', { pose: 'aprovando' })
    ],
    exercicios: ex('Roque e torres', [
      lance(depoisDe(['d2d4', 'd7d5', 'g1f3', 'g8f6', 'e2e3', 'e7e6', 'f1d3', 'f8d6']), 'Faça o roque com o rei branco', ['e1g1']),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'g8f6', 'f1c4', 'f8c5', 'b1c3']), 'Faça o roque com o rei preto', ['e8g8']),
      mc('Quando fazer o roque?', ['Cedo, nos primeiros lances', 'Só no final'], 0),
      mc('As torres brancas estão ligadas?', ['Sim', 'Não, tem peças no meio'], 1, null, { fen: depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1']) }),
      lance(depoisDe(['d2d4', 'd7d5', 'b1c3', 'b8c6', 'c1f4', 'c8f5', 'd1d2', 'd8d7']), 'Faça o roque grande com o rei branco', ['e1c1'])
    ]),
    avaliacao: [
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'g8f6']), 'Faça o roque com o rei branco', ['e1g1']),
      mc('Torres ligadas são…', ['Torres sem peças entre elas', 'Torres na mesma casa'], 0),
      lance(depoisDe(['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6', 'b1c3', 'g7g6', 'c1e3', 'f8g7', 'f2f3', 'e8g8', 'd1d2', 'b8c6']), 'Faça o roque grande com o rei branco', ['e1c1']),
      mc('O rei branco está seguro?', ['Sim, fez o roque', 'Não, está no meio'], 1, null, { fen: depoisDe(['e2e4', 'e7e5', 'e1e2', 'd7d5']) })
    ] });
}
{
  const Q = depoisDe(['e2e4', 'e7e5', 'd1h5']), Q2 = depoisDe(['e2e4', 'e7e5', 'd1h5', 'g8f6']);
  aula({ titulo: 'Dama cedo demais? Cuidado!', icone: '👸', ilustra: 'coroa',
    objetivo: 'Entender por que a dama não deve sair cedo: ela vira alvo e faz o time perder tempo.',
    atividade: 'Partidas com regra especial: a dama só pode sair depois do 5º lance.',
    abertura: 'A dama é forte demais para ser perdida cedo!',
    teoria: [
      passo(Q, 'A dama é a peça mais forte… e justamente por isso não pode ser perdida!', { pose: 'atencao', ilustra: 'coroa' }),
      passo(Q, 'Saiu cedo? As pretas desenvolvem uma peça e já atacam a dama.', { animacao: ['g8f6'] }),
      passo(Q2, 'A dama branca precisa fugir: as brancas perdem tempo, e as pretas ganham um cavalo no jogo.', { setas: [{ de: 'f6', para: 'h5', cor: 'vermelho' }] }),
      passo(Q2, 'Sua vez: salve a dama branca, levando ela para ==f3==.', { pose: 'curioso', interativo: { lance: 'h5f3', acerto: 'Salva, mas perdeu tempo.' } }),
      passo(ini, 'Primeiro os cavalos e os bispos; a dama sai depois, com calma.', { pose: 'curioso' }),
      passo(ini, 'Resumo: dama cedo vira alvo. Desenvolva as peças pequenas primeiro!', { pose: 'aprovando' })
    ],
    exercicios: ex('A dama', [
      mc('Por que a dama não deve sair cedo?', ['Ela vira alvo e perde tempo', 'Ela é fraca'], 0),
      lance(depoisDe(['e2e4', 'e7e5', 'd1g4']), 'Ataque a dama branca: jogue o cavalo preto para f6', ['g8f6']),
      lance(depoisDe(['d2d4', 'd7d5', 'd1d3', 'b8c6', 'g1f3', 'c6b4']), 'Salve a dama branca do cavalo preto: leve ela para b3', ['d3b3']),
      mc('O que deve sair primeiro?', ['Os cavalos e os bispos', 'A dama'], 0),
      mc('Quantos lances a dama branca já fez?', ['1', '2', '3'], 2, null, { fen: depoisDe(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'h5f3', 'g8f6', 'f3e2']) })
    ]),
    avaliacao: [
      lance(depoisDe(['e2e4', 'c7c5', 'd1h5']), 'Ataque a dama branca: jogue o cavalo preto para f6', ['g8f6']),
      mc('A dama saiu cedo e foi atacada. Quem ganhou tempo?', ['Quem atacou a dama', 'Quem tirou a dama'], 0),
      mc('Qual é o melhor lance para as brancas aqui?', ['Cf3', 'Dh5', 'Dg4'], 0, 'Desenvolver o cavalo, atacando o peão.', { fen: depoisDe(['e2e4', 'e7e5']) }),
      mc('A dama ficou mais forte no começo ou no meio-jogo?', ['No meio-jogo, com as outras peças ajudando', 'No começo, sozinha'], 0)
    ] });
}
{
  const T1 = F('Kg1 kg8 Re1 bb4'), T2 = F('Kg1 kg8 Pf2 Pg2 Ph2 Ra3 qb6 pf7 pg7 ph7');
  aula({ titulo: 'Por que ele jogou ali?', icone: '🕵️', ilustra: 'lupa',
    objetivo: 'Depois de cada lance do adversário, perguntar: o que ele ameaça? E só depois fazer o seu lance.',
    atividade: 'Partidas com a "pergunta mágica": antes de jogar, o aluno diz em voz alta o que o outro ameaça.',
    abertura: 'A pergunta mágica do xadrez: por que ele jogou ali?',
    teoria: [
      passo(T1, 'O adversário jogou. Pergunta mágica: **por que ele jogou ali?**', { pose: 'pensativo', ilustra: 'lupa' }),
      passo(T1, 'O bispo preto chegou em b4 para atacar a torre branca!', { setas: [{ de: 'b4', para: 'e1', cor: 'vermelho' }] }),
      passo(T1, 'Sua vez: salve a torre branca, levando ela para ==e5==.', { pose: 'curioso', interativo: { lance: 'e1e5', acerto: 'Ameaça desfeita!' } }),
      passo(T2, 'E aqui? A dama preta ameaça ir para ==b1== e dar **xeque-mate**!', { pose: 'atencao', setas: [{ de: 'b6', para: 'b1', cor: 'vermelho' }] }),
      passo(T2, 'Sua vez: abra uma janela para o rei branco. Jogue o peão branco até ==h3==.', { interativo: { lance: 'h2h3', acerto: 'Agora o rei tem por onde fugir!' } }),
      passo(ini, 'Resumo: antes de jogar, pergunte o que ele ameaça. Depois, faça o seu plano!', { pose: 'aprovando' })
    ],
    exercicios: ex('O que ele ameaça?', [
      mc('O que o cavalo preto ameaça?', ['Capturar a torre branca', 'Dar xeque'], 0, null, { fen: F('Kg1 kg8 Rd1 nc3') }),
      casaAtacada(F('Kg1 kg8 Bd3 qa6'), 'Toque na peça branca que a dama preta ameaça'),
      lance(F('Kg1 kg8 Rc4 bf7'), 'Salve a torre branca do bispo preto: leve ela para c1', ['c4c1']),
      mc('Qual é a pergunta mágica?', ['Por que ele jogou ali?', 'Quanto tempo falta?'], 0),
      lance(F('Kg1 kg8 Pf2 Pg2 Ph2 Nc3 re5 pf7 pg7 ph7'), 'Abra uma janela para o rei branco: jogue o peão até g3', ['g2g3'])
    ]),
    avaliacao: [
      casaAtacada(F('Kg1 kg8 Nf3 Bb2 nd4'), 'Toque na peça branca que o cavalo preto ameaça'),
      mc('O que a torre preta ameaça?', ['Xeque-mate na primeira fileira', 'Capturar o cavalo branco'], 0, null, { fen: F('Kh1 kg8 Pg2 Ph2 Nc5 ra8') }),
      lance(F('Kh1 kg8 Pg2 Ph2 Bd4 rb8'), 'Abra uma janela para o rei branco: jogue o peão até h3', ['h2h3']),
      mc('Depois que o adversário joga, o que você faz primeiro?', ['Procura a ameaça dele', 'Joga bem rápido'], 0)
    ] });
}
{
  const P1 = F('Kg1 kg8 Ra1 Pa2 Pf2 Pg2 Ph2 pa7 pf7 pg7 ph7'), P2 = F('Kg1 kg8 Na1 Pf2 Pg2 Ph2 pf7 pg7 ph7'), P3 = F('Kg1 kg8 Rd1 pd5 pf7 pg7 ph7 Pf2 Pg2 Ph2');
  aula({ titulo: 'Um plano simples', icone: '🗺️', ilustra: 'mapa',
    objetivo: 'Fazer um plano: torre na coluna aberta, melhorar a pior peça ou atacar uma peça fraca.',
    atividade: 'Partidas com plano: antes do 10º lance, cada aluno escreve o seu plano em uma frase.',
    abertura: 'Peças fora, rei seguro… e agora? Agora tem plano!',
    teoria: [
      passo(ini, 'Peças fora, rei seguro… e agora? Agora a gente faz um **plano**!', { pose: 'pensativo', ilustra: 'mapa' }),
      passo(P1, 'Plano 1: a torre branca adora **coluna aberta**, sem peões. Vai para d1 e depois invade!', { animacao: ['a1d1', 'g8f8', 'd1d7'] }),
      passo(P2, 'Plano 2: melhore a sua **pior peça**. O cavalo branco do canto quer ir para o centro.', { animacao: ['a1b3', 'g8f8', 'b3d4'] }),
      passo(P3, 'Plano 3: ataque uma **peça fraca**, como um peão sozinho.', { setas: [{ de: 'd1', para: 'd5', cor: 'verde' }] }),
      passo(P3, 'Sua vez: capture o peão preto fraco com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d5', acerto: 'Plano cumprido!' } }),
      passo(ini, 'Resumo: coluna aberta, melhorar a pior peça ou atacar a peça fraca. Escolha um plano!', { pose: 'aprovando' })
    ],
    exercicios: ex('Planos', [
      lance(F('Kh1 kg8 Ra1 Pa2 Pb2 Pd3 pa7 pb7 pd6'), 'Leve a torre branca para a coluna c, que está aberta', ['a1c1']),
      mc('Qual é a pior peça branca?', ['O cavalo branco no canto', 'A torre branca na coluna aberta'], 0, null, { fen: F('Kg1 kg8 Nh1 Rd1 Pf2 Pg2 pf7 pg7') }),
      lance(F('Kg1 kg8 Nb1 Pf2 Pg2 Ph2 pf7 pg7 ph7'), 'Melhore a pior peça: leve o cavalo branco para d2', ['b1d2']),
      mc('O que é uma coluna aberta?', ['Uma coluna sem peões', 'Uma coluna sem reis'], 0),
      lance(F('Kg1 kg8 Re2 pc5 pf7 pg7 ph7 Pf2 Pg2 Ph2'), 'Ataque o peão fraco: leve a torre branca para c2', ['e2c2'])
    ]),
    avaliacao: [
      lance(F('Kg1 kg8 Ra1 Pa2 Pb2 Pc2 pa7 pb7 pc7'), 'Leve a torre branca para a coluna e, que está aberta', ['a1e1']),
      mc('Fazer um plano serve para…', ['Saber o que fazer nos próximos lances', 'Jogar mais rápido'], 0),
      lance(F('Kg1 kg8 Na3 Pf2 Pg2 Ph2 pf7 pg7 ph7'), 'Melhore o cavalo branco: leve ele para c4', ['a3c4']),
      mc('Qual peça preta é fraca?', ['O peão preto sozinho em d5', 'O peão preto de g7'], 0, null, { fen: F('Kg1 kg8 Rd1 Re1 pd5 pf7 pg7 ph7') })
    ] });
}
aula({ titulo: 'Revisão e torneio do 2º bimestre', icone: '🏆', ilustra: 'festa',
  objetivo: 'Revisar as fases, o centro, o desenvolvimento, o roque e a pergunta mágica.',
  atividade: 'Torneio do bimestre: 3 rodadas, partidas anotadas.',
  abertura: 'Três regrinhas de abertura e torneio!',
  teoria: [
    passo(ini, 'Revisão! A abertura tem três regrinhas: centro, desenvolver e roque.', { pose: 'apresentando', ilustra: 'tres' }),
    passo(ini, '1) Peão no centro.', { animacao: ['d2d4', 'd7d5'] }),
    passo(depoisDe(['d2d4', 'd7d5']), '2) Cavalos e bispos para fora.', { animacao: ['g1f3', 'g8f6', 'c1f4', 'c8f5'] }),
    passo(depoisDe(['d2d4', 'd7d5', 'g1f3', 'g8f6', 'c1f4', 'c8f5', 'e2e3', 'e7e6', 'f1d3']), '3) Roque! E a cada lance: o que ele ameaça?', { animacao: ['f8d6', 'e1g1'] }),
    passo(ini, 'Agora, torneio do bimestre. Boa sorte!', { pose: 'comemorando' })
  ],
  exercicios: ex('Revisão', [
    mc('Qual é a primeira regrinha da abertura?', ['Peão no centro', 'Dama para fora'], 0),
    lance(depoisDe(['c2c4', 'e7e5', 'b1c3', 'g8f6']), 'Desenvolva o cavalo branco para f3', ['g1f3']),
    lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6', 'd2d3', 'f8c5']), 'Faça o roque com o rei branco', ['e1g1']),
    casaAtacada(F('Kg1 kg8 Be3 nc4'), 'Toque na peça branca que o cavalo preto ameaça'),
    mc('Em que fase estamos?', ['Abertura', 'Meio-jogo', 'Final'], 2, null, { fen: F('Kc4 ke6 Pb4 pg6') })
  ]),
  avaliacao: [
    mc('Antes de jogar, o que perguntar?', ['O que ele ameaça?', 'Qual é a cor da casa?'], 0),
    lance(depoisDe(['d2d4', 'g8f6', 'c2c4', 'g7g6', 'b1c3', 'f8g7', 'e2e4', 'd7d6', 'g1f3']), 'Faça o roque com o rei preto', ['e8g8']),
    lance(depoisDe(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4']), 'Defenda o f7: jogue o peão preto até g6, atacando a dama branca', ['g7g6']),
    mc('Torres ligadas…', ['Protegem uma à outra', 'Não podem se mexer'], 0)
  ] });

module.exports = A;
