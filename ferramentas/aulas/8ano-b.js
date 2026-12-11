// 8º ano, aulas 17 a 32: peças menores e dama nos finais (bispo de cor errada, cavalo contra peão,
// bispos de cores opostas, dama contra peão, mate de dois bispos, afogamento) e a técnica com os
// estudos famosos (Réti e Saavedra) e a triangulação. As posições foram conferidas com o Stockfish e, nas de rei e
// peão contra rei, com a tabela exata (ferramentas/finais.js).
'use strict';
const { F, depoisDe, passo, mc, mcEstado, lance, cor } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const livre = it => Object.assign(it, { livre: true });   // a busca curta de material não vê o truque; o Stockfish confere
const VENCE = 'As brancas jogam e vencem. Qual é o lance do rei branco?';
const SALVA = 'Salve o empate: qual é o lance do rei preto?';
const PARA = c => 'Pare o peão preto: leve o cavalo branco para ' + c;
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
const verd = (de, para) => ({ de, para, cor: 'verde' });

// ================================================================ 3º BIMESTRE: peças menores e dama
{
  const ER = F('Kf5 kh8 Ph5 Bd3'), CE = F('Kf5 kh8 Ph5 Be3'), AF = F('Kf6 kh8 Ph6 Be4');
  aula({ titulo: 'Bispo e peão de torre: a cor errada', icone: '🎨', ilustra: 'empate',
    objetivo: 'Saber que bispo e peão de torre só vencem se o bispo controla a casa de promoção; senão, o rei no canto empata.',
    atividade: 'Duplas: rei, bispo e peão de torre contra rei. Joguem uma vez com o bispo da cor certa e outra com o da cor errada, e comparem.',
    abertura: 'Uma peça e um peão a mais… e é empate! Como pode?',
    teoria: [
      passo(ER, 'O peão branco de h5 vai promover em h8, uma casa **escura**. O bispo branco anda nas casas **claras**: ele nunca vai controlar h8.', { pose: 'apresentando', ilustra: 'empate', destaques: cor(['h8'], 'vermelho') }),
      passo(ER, 'Com o rei preto no canto, ninguém o tira de lá. É **empate**, mesmo com uma peça e um peão a mais!', { pose: 'surpreso' }),
      passo(CE, 'Com o bispo de casas **escuras**, ele controla h8 e expulsa o rei preto do canto: as brancas vencem.', { destaques: cor(['h8'], 'verde') }),
      passo(AF, 'Cuidado com o afogamento: com o rei preto preso no canto, as brancas precisam deixar uma casa livre para ele.', { pose: 'atencao', destaques: cor(['g8'], 'amarelo') }),
      passo(ini, 'Isso só acontece com o **peão de torre** (colunas a e h). Com os outros peões, bispo e peão costumam vencer.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: peão de torre + bispo que **não controla a casa de promoção** = empate, se o rei adversário chegar ao canto.', { pose: 'aprovando' })
    ],
    exercicios: ex('A cor do bispo', [
      mc('O peão branco de h vai promover em h8, uma casa escura. Qual bispo branco vence?', ['O de casas escuras', 'O de casas claras'], 0),
      mcEstado(F('Kc7 ka8 Pa7 Bd4', 'b'), XMA, EST3),
      mc('Peão branco de a e bispo branco de casas escuras. A casa a8 é clara. Com o rei preto em a8, é…', ['Empate', 'Vitória das brancas'], 0),
      lance(F('Kf4 kg6 Ph4 Bc4', 'b'), 'Salve o empate: leve o rei preto para h7, a caminho do canto', ['g6h7'])
    ]),
    avaliacao: [
      mcEstado(F('Kf7 kh8 Ph7 Bc2', 'b'), XMA, EST3),
      mc('A regra da cor errada vale para qual peão?', ['Só o peão de torre', 'Qualquer peão'], 0),
      mc('Com o bispo da cor errada, o rei que defende deve…', ['Correr para o canto da promoção', 'Atacar o bispo'], 0)
    ] });
}
{
  const CN = F('Kh8 ka8 Nd3 pc2'), PT = F('Kh8 ka6 Nf4 pb2'), IN = F('Kh7 kb5 Nf5 pe3');
  aula({ titulo: 'Cavalo contra peão', icone: '🐴', ilustra: 'cavalinho',
    objetivo: 'Parar um peão passado com o cavalo, vigiando a casa da frente do peão e a casa de promoção.',
    atividade: 'Duplas: cavalo e rei contra rei e peão. Quem tem o cavalo tenta parar o peão; o outro tenta promover. Troquem de lado.',
    abertura: 'O cavalo pula para todo lado… será que ele para um peão?',
    teoria: [
      passo(CN, 'O cavalo branco de d3 vigia c1, a casa de promoção do peão preto. Se o peão virar dama, o cavalo a captura.', { pose: 'apresentando', ilustra: 'cavalinho', destaques: cor(['c1'], 'verde') }),
      passo(CN, 'O cavalo também pode ficar **na frente** do peão, bloqueando: o peão não anda mais.', { pose: 'pensativo' }),
      passo(PT, 'Mais difícil: o peão preto de b2 está quase lá. O cavalo branco corre para vigiar b1.', { animacao: ['f4d3'], destaques: cor(['b1'], 'verde') }),
      passo(IN, 'Sua vez: o cavalo branco pode simplesmente comer o peão preto. Coma!', { pose: 'curioso', interativo: { lance: 'f5e3', acerto: 'Peão capturado: empate!' } }),
      passo(ini, 'O pior caso é o **peão de torre** na 7ª, com o rei dele ajudando: o cavalo pode chegar tarde.', { pose: 'atencao' }),
      passo(ini, 'Resumo: para parar o peão, o cavalo **vigia a casa de promoção** ou **bloqueia** o peão.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cavalo contra peão', [
      lance(F('Kh7 ka6 Nf6 pd3'), PARA('e4'), ['f6e4']),
      mc('Para parar o peão, o cavalo…', ['Vigia a casa de promoção ou bloqueia o peão', 'Fica longe e espera'], 0),
      lance(F('Kh8 ka6 Ng5 pc3'), PARA('e4'), ['g5e4']),
      mc('Qual peão é o mais difícil para o cavalo?', ['O peão de torre', 'O peão do centro'], 0)
    ]),
    avaliacao: [
      lance(F('Kh8 ka7 Ng4 pd3'), PARA('e3'), ['g4e3']),
      mc('O cavalo branco vigia a casa de promoção. Se o peão preto virar dama…', ['O cavalo a captura', 'As pretas vencem'], 0),
      mc('Bloquear o peão é…', ['Pôr uma peça na casa da frente dele', 'Dar xeque no rei'], 0)
    ] });
}
{
  const AB = F('Ke3 ke6 Bd3 Pa3 Pb2 Pg3 Ph2 nd6 pa6 pb7 pg6 ph7');
  aula({ titulo: 'Bispo contra cavalo', icone: '⚖️', ilustra: 'balanca',
    objetivo: 'Comparar bispo e cavalo no final: o bispo é melhor com peões nos dois lados e o jogo aberto; o cavalo, com o jogo fechado.',
    atividade: 'Partidas de bispo contra cavalo, com peões nos dois lados do tabuleiro. Depois troquem: quem ficou com o bispo agora fica com o cavalo.',
    abertura: 'Os dois valem 3 pontos. Mas no final, quem é melhor?',
    teoria: [
      passo(AB, 'Peões nos **dois lados** do tabuleiro: o bispo branco de longo alcance vigia as duas alas ao mesmo tempo. O cavalo preto é lento.', { pose: 'apresentando', ilustra: 'balanca' }),
      passo(AB, 'O cavalo precisa de vários lances para ir de um lado ao outro. O bispo atravessa o tabuleiro num lance só.', { setas: [verd('d3', 'g6'), verd('d3', 'a6')] }),
      passo(F('Kf2 Be2 Pc4 Pd5 Pe4 Pg3 Ph2 kf7 nd7 pc5 pd6 pe5 pg6 ph7', 'b'), 'Com o jogo **fechado** (peões travados no centro), o cavalo pula os peões e fica melhor que o bispo. Aqui o cavalo preto vai para b6 e ataca o peão branco de c4.', { pose: 'pensativo', setas: [amar('d7', 'b6')], destaques: cor(['c4'], 'vermelho') }),
      passo(F('Kf2 Be2 Pc4 Pd5 Pe4 Pg3 Ph2 kf7 nd7 pc5 pd6 pe5 pg6 ph7', 'b'), 'E o bispo fica **ruim** quando os próprios peões estão nas casas da cor dele. Os peões brancos de c4, d5 e e4 estão em casas brancas, a cor do bispo branco: ele fica preso atrás deles e não ataca nada.', { pose: 'atencao', destaques: cor(['c4', 'd5', 'e4'], 'vermelho').concat(cor(['e2'], 'amarelo')) }),
      passo(ini, 'Resumo: **jogo aberto e peões nos dois lados → bispo**. **Jogo fechado → cavalo**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Bispo ou cavalo?', [
      mc('Peões nos dois lados do tabuleiro e o centro aberto. Quem é melhor?', ['O bispo', 'O cavalo'], 0),
      lance(F('Kg1 kg8 Bc4 pf7 pa6 Pa2'), 'Ganhe um peão preto com o bispo branco', ['c4a6']),
      mc('Peões travados no centro, jogo fechado. Quem costuma ser melhor?', ['O cavalo', 'O bispo'], 0),
      lance(F('Kg1 kg8 Nd5 rc8 Ph2'), 'Ache o garfo do cavalo branco', ['d5e7'])
    ]),
    avaliacao: [
      mc('Bispo "ruim" é aquele que…', ['Fica preso atrás dos próprios peões, na cor dele', 'Já foi trocado'], 0),
      lance(F('Kg2 kg8 Bb2 pa3 ph6 Ph2'), 'Ganhe um peão preto com o bispo branco', ['b2a3']),
      mc('Por que o bispo é bom com peões nos dois lados?', ['Ele atravessa o tabuleiro num lance', 'Ele pula as peças'], 0)
    ] });
}
{
  const OC = F('Kf4 kd6 Pc4 Pd5 Bd3 bf6'), BL = F('Ke4 ke7 Pd5 Pa4 Bc4 bd6');
  aula({ titulo: 'Bispos de cores opostas', icone: '☯️', ilustra: 'empate',
    objetivo: 'Saber que, nos finais de bispos de cores opostas, quem defende muitas vezes empata mesmo com um ou dois peões a menos, bloqueando nas casas do seu bispo.',
    atividade: 'Duplas: bispos de cores opostas, um lado com um peão a mais. Quem defende tenta montar o bloqueio; depois troquem.',
    abertura: 'Dois peões a mais e é empate? Com bispos de cores opostas, pode!',
    teoria: [
      passo(OC, 'O bispo branco anda nas casas claras; o bispo preto, nas **escuras**. São **bispos de cores opostas**: eles nunca se encontram.', { pose: 'apresentando', ilustra: 'empate' }),
      passo(OC, 'As brancas têm dois peões a mais, mas o rei preto e o bispo preto **bloqueiam** nas casas escuras: os peões brancos não passam. É empate!', { pose: 'surpreso', destaques: cor(['c5', 'd6'], 'azul') }),
      passo(BL, 'A ideia de quem defende: parar os peões numa casa da **cor do seu bispo**, onde o bispo adversário não alcança.', { destaques: cor(['d6'], 'azul') }),
      passo(ini, 'Para quem ataca, a esperança é ter peões passados **bem separados**, um de cada lado.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: bispos de cores opostas → **muito empate**. Quem defende bloqueia na cor do seu bispo.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cores opostas', [
      mc('Bispo branco de casas claras e bispo preto de casas escuras. Eles…', ['Nunca se encontram', 'Podem se trocar'], 0),
      mc('Com bispos de cores opostas e um peão a mais, o resultado mais comum é…', ['Empate', 'Vitória fácil'], 0),
      mc('O bispo preto é de casas escuras. Onde ele deve bloquear o peão branco?', ['Numa casa escura', 'Numa casa clara'], 0)
    ]),
    avaliacao: [
      mc('Quem ataca com bispos de cores opostas precisa de…', ['Peões passados bem separados', 'Peões juntos no mesmo lado'], 0),
      mc('Por que é tão difícil vencer?', ['O bispo de quem ataca não alcança as casas do bloqueio', 'Os bispos valem pouco'], 0)
    ] });
}
{
  const QP = F('Kh8 kd1 Qe4 pd2'), QT = F('Kg5 kb1 Qe3 pa2'), CA = F('Kh8 kb3 Qd6 pd2');
  aula({ titulo: 'Dama contra peão na 7ª fileira', icone: '👸', ilustra: 'coroa',
    objetivo: 'Vencer com a dama contra um peão na 7ª: xeques e cravadas até o rei ficar na frente do peão, e então aproximar o rei. Conhecer as exceções do peão de torre e de bispo.',
    atividade: 'Duplas: dama contra peão na 7ª (peão preto em d2). Quem tem a dama tem 20 lances para ganhar o peão.',
    abertura: 'Uma dama contra um peão quase promovendo. Moleza? Nem sempre!',
    teoria: [
      passo(QP, 'O peão preto de d2 quer promover. O rei preto está na **frente** dele, em d1: agora o peão não pode andar.', { pose: 'apresentando', ilustra: 'coroa', destaques: cor(['d1'], 'amarelo') }),
      passo(QP, 'A técnica: com xeques e cravadas, a dama força o rei preto a ficar na frente do peão. Assim o rei branco ganha **tempo** para se aproximar.', { pose: 'pensativo' }),
      passo(QP, 'Repita: força o rei para a frente do peão, aproxima o rei branco um passo. No fim, o peão cai.', { setas: [verd('h8', 'g7')] }),
      passo(QT, 'A exceção: **peão de torre** (ou de bispo). O rei preto vai para o canto e, se a dama tirar o peão, é **afogamento**!', { pose: 'atencao', destaques: cor(['a1'], 'vermelho') }),
      passo(CA, 'Sua vez: capture o peão preto com a dama branca! O rei preto se afastou dele.', { pose: 'curioso', interativo: { lance: 'd6d2', acerto: 'Peão capturado! Agora é mate de dama.' } }),
      passo(ini, 'Resumo: dama contra peão na 7ª **vence**, menos com peão de torre ou de bispo, que podem empatar.', { pose: 'aprovando' })
    ],
    exercicios: ex('Dama contra peão', [
      mc('Para a dama vencer o peão na 7ª, o rei preto precisa ficar…', ['Na frente do peão, perdendo tempo', 'Longe do peão'], 0),
      lance(F('Kh8 kb4 Qf6 pf2'), 'Capture o peão preto com a dama branca', ['f6f2']),
      mc('Qual peão na 7ª pode empatar contra a dama?', ['O peão de torre ou de bispo', 'O peão do centro'], 0),
      mcEstado(F('Kg6 ka1 Qb3 pa2', 'b'), XMA, EST3)
    ]),
    avaliacao: [
      lance(F('Kh7 kb5 Qg4 pe2'), 'Capture o peão preto com a dama branca', ['g4e2']),
      mc('Enquanto o rei preto fica na frente do peão, o rei branco…', ['Se aproxima um passo', 'Fica parado'], 0),
      mc('Com o peão de torre, o rei preto no canto e a dama tirando o peão, é…', ['Afogamento: empate', 'Mate'], 0)
    ] });
}
{
  const DB = F('Kg6 kh8 Be6 Bd2');
  const CN = F('Ke6 ke8 Bd5 Bd4');
  aula({ titulo: 'Mate com dois bispos', icone: '🗡️', ilustra: 'estrela',
    objetivo: 'Dar o mate com os dois bispos e o rei: empurrar o rei adversário para um canto e fechar com os bispos lado a lado.',
    atividade: 'Duplas: rei e dois bispos contra rei, começando com o rei preto no centro. Quem tem os bispos tenta dar mate em até 30 lances.',
    abertura: 'Dois bispos juntos fazem uma parede diagonal!',
    teoria: [
      passo(CN, 'Os dois bispos brancos, **lado a lado**, fazem uma parede diagonal que o rei preto não atravessa.', { pose: 'apresentando', ilustra: 'estrela' }),
      passo(CN, 'Com o rei branco ajudando, a parede empurra o rei preto para a **borda** e depois para um **canto**.', { pose: 'pensativo' }),
      passo(DB, 'No canto, o mate: o rei branco segura g7 e h7, o bispo branco de e6 segura g8, e o outro dá o xeque na diagonal longa.', { destaques: cor(['g8', 'g7', 'h7'], 'vermelho') }),
      passo(DB, 'Sua vez: dê o mate com o bispo branco de casas escuras!', { pose: 'curioso', interativo: { lance: 'd2c3', acerto: 'Mate com dois bispos!' } }),
      passo(ini, 'Cuidado com o **afogamento**: antes de cada lance, veja se o rei preto ainda tem uma casa.', { pose: 'atencao' }),
      passo(ini, 'Resumo: bispos **lado a lado**, rei ajudando, rei preto para o **canto**, e mate na diagonal.', { pose: 'aprovando' })
    ],
    exercicios: ex('Dois bispos', [
      lance(F('Kb6 ka8 Bf4 Bc4'), M1, ['c4d5']),
      mc('Os dois bispos dão mate empurrando o rei para…', ['Um canto', 'O centro'], 0),
      lance(F('Kc2 ka1 Bb3 Bf4'), M1, ['f4e5']),
      mcEstado(F('Kg6 kh8 Bf6 Bf7', 'b'), XMA, EST3)
    ]),
    avaliacao: [
      lance(F('Kf2 kh1 Bf4 Bc4'), M1, ['c4d5']),
      mc('Os bispos funcionam melhor…', ['Lado a lado, como uma parede', 'Bem separados'], 0),
      mc('Antes de cada lance no mate de dois bispos, confira…', ['Se o rei preto ainda tem casa para não afogar', 'Se os bispos estão protegidos pelo rei'], 0)
    ] });
}
{
  const AF = F('Kc6 ka8 Pa6', 'b'), RD = F('Ke5 ke7 Pe4', 'b');
  aula({ titulo: 'Salvar o empate: afogamento e fortaleza', icone: '🪤', ilustra: 'perigo',
    objetivo: 'Defender finais perdidos: correr para o canto, tomar a oposição na frente do peão e usar o afogamento para salvar o meio ponto.',
    atividade: 'Partidas de rei e peão contra rei e de bispo da cor errada: quem está em desvantagem joga para empatar. Empate vale ponto na tabela da aula!',
    abertura: 'Perdendo? Calma: às vezes dá para salvar o empate!',
    teoria: [
      passo(RD, 'Quem defende rei contra rei e peão: fique **na frente do peão** e tome a **oposição**.', { pose: 'apresentando', ilustra: 'perigo', destaques: cor(['e6'], 'azul') }),
      passo(RD, 'Aqui o rei preto vai para e8! Depois, se o rei branco vier para a 6ª fileira, o rei preto toma a oposição.', { animacao: ['e7e8'] }),
      passo(AF, 'O afogamento salva: o rei preto no canto, o peão branco de torre na frente. Se as brancas errarem, não sobra lance para as pretas.', { pose: 'atencao' }),
      passo(ini, 'Uma **fortaleza** é uma posição que o adversário não consegue romper, mesmo com mais material: o bispo da cor errada é uma delas.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: na defesa, **rei na frente do peão**, **oposição**, **canto** e atenção ao **afogamento**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Salvar o empate', [
      lance(F('Kd5 kd8 Pd4', 'b'), SALVA, ['d8d7']),
      lance(F('Kd4 kd6 Pe4', 'b'), SALVA, ['d6e6']),
      mc('Fortaleza é…', ['Uma posição que o adversário não consegue romper', 'Um castelo de torres'], 0),
      lance(F('Kf4 kf8 Pe4', 'b'), SALVA, ['f8e8'])
    ]),
    avaliacao: [
      lance(F('Kc5 kc8 Pe4', 'b'), SALVA, ['c8c7']),
      lance(F('Kg4 kg6 Pe4', 'b'), SALVA, ['g6f6']),
      mc('Contra rei e peão, o rei que defende deve ficar…', ['Na frente do peão', 'Do lado do peão'], 0)
    ] });
}
{
  const R = F('Kd4 ke6 Pe4');
  aula({ titulo: 'Revisão e torneio do 3º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar os finais de peças menores e dama: cor errada, cavalo contra peão, bispo contra cavalo, cores opostas, dama contra peão, dois bispos e as defesas.',
    atividade: 'Torneio da turma, em partidas normais. Quem salvar um empate num final difícil ganha um ponto extra na tabela de finais.',
    abertura: 'Bispos, cavalos e damas no final: vamos revisar!',
    teoria: [
      passo(R, 'Neste bimestre: **cor errada**, **cavalo contra peão**, **bispo contra cavalo**, **cores opostas**, **dama contra peão**, **dois bispos** e **salvar o empate**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'No torneio: antes de trocar peças no final, pense em qual final vai sobrar.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      mc('Peão de h, bispo branco de casas claras e o rei preto em h8. É…', ['Empate', 'Vitória das brancas'], 0),
      lance(F('Kh8 ka5 Nf5 pd3'), PARA('e3'), ['f5e3']),
      lance(F('Kg6 kh8 Bh7 Be3'), M1, ['e3d4']),
      lance(F('Ke4 ke6 Pd4', 'b'), SALVA, ['e6d6'])
    ]),
    avaliacao: [
      mc('Bispos de cores opostas, um peão a mais. O resultado mais comum é…', ['Empate', 'Vitória'], 0),
      lance(F('Kh6 kc5 Qb7 pg2'), 'Capture o peão preto com a dama branca', ['b7g2']),
      mc('Dama contra peão de torre na 7ª, com o rei preto no canto, costuma ser…', ['Empate', 'Vitória'], 0)
    ] });
}

// ================================================================ 4º BIMESTRE: técnica e estudos famosos
{
  const TR = F('Ke3 ke5 Rd1 rd5 Pa4 Pg3 Ph3 pg6 ph5');
  aula({ titulo: 'Trocar peças quando está na frente', icone: '🔄', ilustra: 'balanca',
    objetivo: 'Usar a regra de ouro: quem tem vantagem de material troca peças (não peões) e entra num final mais fácil de vencer.',
    atividade: 'Partidas com um peão a mais para um lado. Quem está na frente tenta trocar peças; quem está atrás tenta evitar as trocas.',
    abertura: 'Está ganhando? Então troque!',
    teoria: [
      passo(TR, 'As brancas têm um peão a mais. Com as torres no tabuleiro, as pretas ainda lutam. Sem elas, o final de peões fica fácil.', { pose: 'apresentando', ilustra: 'balanca' }),
      passo(TR, 'A regra: quem está na frente **troca peças**. Aqui, Txd5+ e o rei preto recaptura.', { animacao: ['d1d5', 'e5d5'] }),
      passo(depoisDe(['d1d5', 'e5d5'], TR), 'Agora o peão branco de a é um passado afastado: o rei preto vai atrás dele e o rei branco come os peões do outro lado.', { destaques: cor(['a4'], 'amarelo') }),
      passo(F('Kb5 ka8 Pa5'), 'Mas **não troque peões**: quanto menos peões, mais fácil o empate para quem está atrás. Aqui sobrou só o peão branco de a, e o rei preto chegou ao canto a8: é empate, mesmo com o peão a mais.', { pose: 'atencao', destaques: cor(['a8'], 'vermelho') }),
      passo(F('Ke3 ke5 Rd1 rd5 Pa4 Pg3 Ph3 pg6 ph5', 'b'), 'E quem está atrás faz o contrário: **evita as trocas** e procura complicar. Se fosse a vez das pretas, a torre preta sairia da coluna d para não ser trocada.', { pose: 'pensativo', setas: [{ de: 'd5', para: 'a5', cor: 'azul' }] }),
      passo(ini, 'Resumo: na frente, **troque peças, guarde os peões**. Atrás, evite as trocas.', { pose: 'aprovando' })
    ],
    exercicios: ex('Trocar ou não?', [
      mc('Você tem um peão a mais. O que trocar?', ['Peças', 'Peões'], 0),
      lance(F('Kf3 kf6 Re1 re5 Pa4 Pg3 Ph4 pg6 ph5'), 'Capture a torre preta e entre no final de peões', ['e1e5']),
      mc('Você tem um peão a menos. O que você faz?', ['Evita trocar peças', 'Troca tudo'], 0),
      lance(F('Kd3 kd6 Rc1 rc5 Pb4 Pg3 Ph3 pg6 ph7'), 'Capture a torre preta e entre no final de peões', ['c1c5'])
    ]),
    avaliacao: [
      lance(F('Ke2 ke6 Rd2 rd5 Pa3 Pg2 Ph2 pg7 ph7'), 'Capture a torre preta e entre no final de peões', ['d2d5']),
      mc('Por que não trocar peões quando está na frente?', ['Com poucos peões, é mais fácil empatar', 'Porque peão vale pouco'], 0),
      mc('Um peão a mais num final de peões costuma…', ['Vencer', 'Empatar sempre'], 0)
    ] });
}
{
  const Z = F('Kd5 kd7 Pd4', 'b'), Z2 = F('Kd5 kd7 Pd4');
  aula({ titulo: 'Zugzwang: a obrigação de jogar', icone: '⏳', ilustra: 'aperto',
    objetivo: 'Reconhecer o zugzwang nos finais: posições em que qualquer lance piora, e usar o lance de espera para passar a vez ao adversário.',
    atividade: 'Duplas: o professor monta posições de rei e peão. Antes de jogar, a dupla diz: quem está em zugzwang?',
    abertura: 'Às vezes, a melhor jogada seria não jogar!',
    teoria: [
      passo(Z, '**Zugzwang**: as pretas jogam e qualquer lance piora. O rei preto tem que sair da frente, e o rei branco entra.', { pose: 'apresentando', ilustra: 'aperto' }),
      passo(Z2, 'Mesma posição, mas as brancas jogam: agora elas é que estão presas. O rei branco tem que recuar e é empate.', { pose: 'pensativo' }),
      passo(F('Kd5 kd7 Pd4 Ph3 ph5'), 'O lance de **espera** (ou de **tempo**): um lance que não muda nada, só para passar a vez ao adversário. Aqui as brancas jogam, mas têm um peão em h3 que pode andar.', { pose: 'atencao', setas: [amar('h3', 'h4')] }),
      passo(F('Kd5 kd7 Pd4 Ph3 ph5'), 'O peão branco vai para h4 e agora as pretas é que jogam: o rei preto tem que sair da frente e o rei branco entra. No final de peões, um peão que ainda pode andar uma casa é uma reserva de tempo valiosa. Não gaste à toa!', { pose: 'pensativo', animacao: ['h3h4', 'd7c7', 'd5e6'] }),
      passo(ini, 'Resumo: **zugzwang** = obrigação de jogar que piora. Use lances de **espera** para pôr o adversário nele.', { pose: 'aprovando' })
    ],
    exercicios: ex('Zugzwang', [
      lance(F('Kd4 kc6 Pe4'), VENCE, ['d4e5']),
      mc('Zugzwang é…', ['Ter que jogar quando qualquer lance piora', 'Estar em xeque'], 0),
      lance(F('Kf4 kd6 Pe4'), VENCE, ['f4f5']),
      mc('Lance de espera serve para…', ['Passar a vez ao adversário', 'Dar xeque'], 0)
    ]),
    avaliacao: [
      lance(F('Kc5 kd8 Pe4'), VENCE, ['c5d6']),
      mc('Num final de peões, um peão que ainda pode andar é…', ['Uma reserva de tempo', 'Um peão fraco'], 0),
      lance(F('Kf5 kd7 Pe4'), VENCE, ['f5f6'])
    ] });
}
{
  const PL = F('Kg2 kg7 Ra1 ra8 Pa4 Pf2 Pg3 pf7 pg6');
  aula({ titulo: 'O plano no final', icone: '🧠', ilustra: 'mapa',
    objetivo: 'Juntar as ideias do ano num plano: centralizar o rei, ativar a torre, criar e empurrar o peão passado.',
    atividade: 'Partidas a partir de um final de torres com um peão passado. Antes de começar, cada um escreve o plano em três passos.',
    abertura: 'No final, quem tem plano vence. Quem não tem, fica perdido!',
    teoria: [
      passo(PL, 'Um final de torres com um peão passado para as brancas. Qual é o plano?', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(PL, 'Passo 1: a torre branca **atrás** do peão passado (Tarrasch). Ela já está lá!', { destaques: cor(['a1', 'a4'], 'verde') }),
      passo(PL, 'Passo 2: o **rei** sobe para ajudar. Passo 3: o peão **avança**, com a torre empurrando.', { setas: [verd('g2', 'f3'), amar('a4', 'a5')] }),
      passo(ini, 'Sempre faça três perguntas: onde está meu rei? Minha torre está ativa? Tenho um peão passado?', { pose: 'pensativo' }),
      passo(ini, 'Resumo do plano: **rei ativo**, **torre ativa**, **peão passado avançando**.', { pose: 'aprovando' })
    ],
    exercicios: ex('O plano', [
      mc('Qual é o primeiro passo do plano num final?', ['Ativar o rei e as peças', 'Trocar todos os peões'], 0),
      lance(F('Kg2 kg7 Ra1 ra8 Pa5 Pf2 Pg3 pf7 pg6'), 'Avance o peão passado das brancas', ['a5a6']),
      lance(F('Kg2 kg7 Rh1 rb8 Pb4 Pf2 Pg3 pf7 pg6'), 'Leve a torre branca para b1, atrás do peão passado', ['h1b1']),
      mc('Três perguntas do final: rei ativo, torre ativa e…', ['Peão passado', 'Roque'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 kg8 Rc1 rc8 Pc4 Pf2 Pg2 pf7 pg7'), 'Avance o peão passado das brancas', ['c4c5']),
      mc('A torre fica melhor…', ['Atrás do peão passado', 'Na frente dele'], 0),
      mc('O rei no final deve…', ['Ir para o centro e ajudar', 'Ficar no canto'], 0)
    ] });
}
{
  const RE = F('Kh8 ka6 Pc6 ph5');
  aula({ titulo: 'O estudo de Réti', icone: '🪄', ilustra: 'estrela',
    objetivo: 'Conhecer o estudo de Réti (1921): o rei branco persegue dois objetivos ao mesmo tempo, andando na diagonal, e salva uma posição que parece perdida.',
    atividade: 'Cada dupla monta o estudo de Réti e tenta empatar com as brancas. Depois, o professor mostra a solução e todos repetem.',
    abertura: 'Um rei que parece longe de tudo… e salva a partida!',
    teoria: [
      passo(RE, 'O estudo de **Réti**: o rei branco de h8 parece longe do peão preto de h5 e longe de ajudar o peão branco de c6. As brancas jogam e empatam!', { pose: 'apresentando', ilustra: 'estrela' }),
      passo(RE, 'O segredo: o rei anda na **diagonal**, chegando mais perto do peão preto **e** do peão branco ao mesmo tempo.', { setas: [amar('h8', 'g7')] }),
      passo(RE, 'Rg7, h4, Rf6! Agora, se o peão preto correr, o rei branco entra no quadrado; se o rei preto pegar o peão de c6, o rei branco chega a tempo.', { animacao: ['h8g7', 'h5h4', 'g7f6', 'h4h3', 'f6e7', 'h3h2', 'c6c7'] }),
      passo(ini, 'Na diagonal, o rei anda tão rápido quanto em linha reta: ele pode **cuidar de duas coisas** de uma vez.', { pose: 'pensativo' }),
      passo(ini, 'Resumo de Réti: o rei na **diagonal** persegue dois objetivos ao mesmo tempo.', { pose: 'aprovando' })
    ],
    exercicios: ex('Réti', [
      mc('No estudo de Réti, o rei branco anda…', ['Na diagonal, perto dos dois peões', 'Em linha reta atrás do peão'], 0),
      lance(F('Ka8 kh6 Pf6 pa5'), 'Salve o empate: leve o rei branco para b7', ['a8b7']),
      mc('Por que a diagonal é boa para o rei?', ['Ele anda tão rápido quanto em linha reta e cuida de duas coisas', 'Porque o bispo não alcança'], 0)
    ]),
    avaliacao: [
      lance(F('Ka3 kh1 Ph4 pc3', 'b'), 'Salve o empate: leve o rei preto para g2', ['h1g2']),
      mc('O estudo de Réti ensina que o rei pode…', ['Perseguir dois objetivos ao mesmo tempo', 'Andar duas casas'], 0)
    ] });
}
{
  const SA = F('Kb6 ka1 Pc6 rd5'), S5 = F('Kc2 ka1 Pc7 rd4');
  aula({ titulo: 'A posição de Saavedra', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Conhecer a posição de Saavedra (1895): a subpromoção a torre para evitar o afogamento e vencer.',
    atividade: 'Cada dupla monta a posição de Saavedra e joga até o fim. Quem chegar à subpromoção ganha um ponto extra.',
    abertura: 'Promover a… torre? Sim! Às vezes a dama empata e a torre vence!',
    teoria: [
      passo(SA, 'A posição de **Saavedra**: o peão branco de c6 quer promover. A torre preta vai dar xeques.', { pose: 'apresentando', ilustra: 'castelo' }),
      passo(SA, 'c7! A torre preta dá xeques e o rei branco sobe até c2, fugindo dos xeques.', { animacao: ['c6c7', 'd5d6', 'b6b5', 'd6d5', 'b5b4', 'd5d4', 'b4b3', 'd4d3', 'b3c2', 'd3d4'] }),
      passo(S5, 'Agora a armadilha: se c8=D, a torre preta vai para c4 com xeque e, se a dama captura, o rei preto fica **afogado**!', { pose: 'atencao', destaques: cor(['c4'], 'vermelho') }),
      passo(S5, 'A solução: c8=**T**! Promover a **torre**: sem dama, não há afogamento.', { pose: 'surpreso', animacao: ['c7c8r'] }),
      passo(depoisDe(['c7c8r', 'd4a4', 'c2b3'], S5), 'Depois da torre, a torre preta foge para a4 e o rei branco ataca: Rb3! Ameaça mate em c1 e a torre preta. As brancas vencem.', { destaques: cor(['c1', 'a4'], 'vermelho') }),
      passo(ini, 'Resumo de Saavedra: antes de promover, veja se a dama **afoga** o rei. Às vezes, a **torre** é melhor!', { pose: 'aprovando' })
    ],
    exercicios: ex('Saavedra', [
      mc('Em Saavedra, por que não promover a dama?', ['A torre preta força o afogamento', 'A dama seria capturada de graça'], 0),
      lance(F('Kb6 ka1 Pc7 rd8'), 'Capture a torre preta', ['c7d8q']),
      mc('Subpromoção é…', ['Promover a uma peça que não é a dama', 'Promover duas vezes'], 0)
    ]),
    avaliacao: [
      mc('Na posição de Saavedra, o peão branco vira…', ['Torre', 'Dama'], 0),
      mc('Antes de promover a dama, o que você confere?', ['Se o rei adversário fica afogado', 'Se a dama está protegida'], 0)
    ] });
}
{
  // conferido pela busca exata de finais de peões (ferramentas/finais.js) e pelo Stockfish:
  // Kb5 × Kb7 é zugzwang mútuo; de b4 (rei preto em c7) só Ka5 vence, Kb5 empata
  const Z = F('Kb5 kb7 Pd5 pd6', 'b'), ZB = F('Kb5 kb7 Pd5 pd6'), T = F('Kb4 kc7 Pd5 pd6');
  aula({ titulo: 'Triangulação: perder um tempo', icone: '🔺', ilustra: 'tres',
    objetivo: 'Reconhecer o zugzwang mútuo (quem tem a vez perde) e usar a triangulação: o rei faz um caminho de dois lances em vez de um para passar a vez ao adversário.',
    atividade: 'Duplas: montem a posição dos peões de d5 e d6 com o rei branco em b4 e o rei preto em c7. Um tenta vencer com as brancas, o outro defende; depois troquem.',
    abertura: 'Às vezes, no final, quem tem a vez perde. E se desse para passar a vez?',
    teoria: [
      passo(Z, 'Peões travados em d5 e d6. Rei branco em b5, rei preto em b7, e as **pretas jogam**: qualquer lance do rei preto abre caminho para o rei branco entrar, ganhar o peão de d6 e vencer.', { pose: 'apresentando', ilustra: 'tres', destaques: cor(['d6'], 'vermelho') }),
      passo(ZB, 'A mesma posição com as **brancas** jogando é empate: o rei branco precisa sair de b5 e o preto se ajeita. Quem tem a vez perde: é o **zugzwang mútuo**.', { pose: 'pensativo', destaques: cor(['b5', 'b7'], 'amarelo') }),
      passo(T, 'Agora o rei branco está em b4. O lance direto, rei em b5, é um erro: o rei preto responde b7 e a vez fica com as brancas. Empate!', { setas: [verm('b4', 'b5'), { de: 'c7', para: 'b7', cor: 'azul' }] }),
      passo(T, '**Triangulação**: o rei branco vai a a5 e só depois a b5. Gasta dois lances em vez de um, e chega a b5 com as **pretas** jogando!', { destaques: cor(['b4', 'a5', 'b5'], 'amarelo'), animacao: ['b4a5', 'c7b7', 'a5b5'] }),
      passo(F('Kg4 kf7 Pe5 pe6'), 'Sua vez: o mesmo do outro lado do tabuleiro. Faça a triangulação!', { pose: 'curioso', interativo: { lance: 'g4h5', acerto: 'Triângulo! Agora quem fica sem lance bom é o rei preto.' } }),
      passo(ini, 'Resumo: se a posição boa precisa das **pretas** jogando, faça o rei dar a volta por um triângulo para passar a vez.', { pose: 'aprovando' })
    ],
    exercicios: ex('Triangulação', [
      lance(F('Ka4 kc7 Pd5 pd6'), VENCE, ['a4a5']),
      lance(F('Kh4 kf7 Pe5 pe6'), VENCE, ['h4h5']),
      lance(F('Kb5 kc7 Pd5 pd6', 'b'), SALVA, ['c7b7']),
      mc('O que é zugzwang mútuo?', ['Uma posição em que quem tem a vez perde', 'Uma posição em que os dois reis estão em xeque', 'Um empate por afogamento'], 0),
      mc('Para que serve a triangulação?', ['Para passar a vez ao adversário', 'Para ganhar um peão a mais', 'Para dar xeque'], 0)
    ]),
    avaliacao: [
      lance(F('Kg5 kf7 Pe5 pe6', 'b'), SALVA, ['f7g7']),
      lance(F('Ka5 kc7 Pd5 pd6'), VENCE, ['a5a6']),
      mc('No triângulo b4, a5, b5, quantos lances o rei branco gasta para chegar a b5?', ['Dois', 'Um', 'Três'], 0)
    ] });
}
{
  const R = F('Kd4 kd6 Pe3');
  aula({ titulo: 'Revisão do ano: festival de finais', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar os finais do ano: peões, torre, peças menores, dama, técnica e estudos famosos.',
    atividade: 'Festival de finais: cada aluno escolhe seu final favorito do ano e o ensina a um colega no tabuleiro.',
    abertura: 'Que ano! Vamos relembrar os finais mais bonitos.',
    teoria: [
      passo(R, '1º bimestre: **finais de peões** (oposição, rei ativo, passado afastado, ruptura e corrida).', { pose: 'apresentando', ilustra: 'festa' }),
      passo(ini, '2º bimestre: **finais de torre** (corte do rei, Lucena, Philidor, torre ativa e Tarrasch).', { pose: 'pensativo' }),
      passo(ini, '3º bimestre: **peças menores e dama** (cor errada, cavalo contra peão, cores opostas, dois bispos).', { pose: 'pensativo' }),
      passo(ini, '4º bimestre: **técnica** (trocar quando está na frente, zugzwang, o plano) e os estudos de **Réti** e **Saavedra**.', { pose: 'atencao' }),
      passo(ini, 'Resumo: no final, **o rei é forte**, a **técnica** decide e conhecer as posições-chave poupa muito tempo.', { pose: 'aprovando' })
    ],
    exercicios: ex('Festival', [
      lance(F('Kg5 kf7 Pe4'), VENCE, ['g5f5']),
      lance(F('Kd8 kf7 Pd7 Re2 rc1'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['e2e4']),
      lance(F('Ke5 ke8 Pe4 Rb7 rh1', 'b'), 'Defenda: leve a torre preta para a 6ª fileira', ['h1h6']),
      lance(F('Kb3 ka1 Be4 Bh6'), M1, ['h6g7']),
      mc('Lucena vence com a ponte. Philidor…', ['Empata com a torre na 3ª fileira', 'Vence com xeques'], 0)
    ]),
    avaliacao: [
      lance(F('Kh1 kh7 Pa5 Pb5 Pc5 pa7 pb7 pc7'), 'As brancas jogam e vencem. Qual é o lance?', ['b5b6']),
      mc('Em Saavedra, o peão vira…', ['Torre, para evitar o afogamento', 'Dama'], 0),
      mc('No final, o rei…', ['É uma peça forte e ativa', 'Fica escondido'], 0)
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Encerrar o ano com um torneio, aplicando nos finais tudo o que foi aprendido.',
    atividade: 'Torneio de encerramento da turma, em partidas normais. Quem vencer um final de torre ou salvar um empate difícil ganha um ponto extra na tabela de finais.',
    abertura: 'O último torneio do ano. Joguem até o fim: os finais decidem!',
    teoria: [
      passo(ini, 'O torneio de encerramento! Lembrem: o jogo só acaba no **mate** ou no **empate**. Joguem o final com calma.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Num final difícil, procurem a posição-chave: Lucena, Philidor, oposição, cor errada…', { pose: 'pensativo' }),
      passo(ini, 'Boa sorte, e parabéns pelo ano!', { pose: 'comemorando' })
    ],
    exercicios: ex('Aquecimento', [
      livre(lance(F('Kh3 ke7 Ra8 Pa7 ra2'), 'Ache o truque da torre branca', ['a8h8'])),
      lance(F('Kd2 ke5 Pe2'), VENCE, ['d2e3']),
      mc('Bispos de cores opostas costumam…', ['Empatar', 'Vencer'], 0)
    ]),
    avaliacao: [
      lance(F('Kf6 kh8 Qb7'), M1, ['b7g7']),
      mc('O que fazer no final com vantagem?', ['Trocar peças e guardar os peões', 'Trocar todos os peões'], 0)
    ] });
}

module.exports = A;
