// 8º ano (13 e 14 anos): finais. 32 aulas, 4 bimestres de 8. Base: currículo de referência
// "Xadrez do Básico ao Primeiro Torneio" (finais de peões, Lucena, Philidor, peças menores e estudos).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida, muitas vezes
// começando de uma posição de final (a atividade da aula). A aula 1 é uma revisão geral.
// O 4º ano já ensinou os finais básicos (oposição, quadrado, torre atrás do passado); aqui eles
// voltam mais fundo. Os finais de rei e peão são conferidos pela tabela exata (ferramentas/finais.js),
// os de peões por busca, e os de torre e de peças pelo Stockfish (ferramentas/confere-stockfish.js).
'use strict';
const { F, depoisDe, passo, mc, mcEstado, casa, lance, cor } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const livre = it => Object.assign(it, { livre: true });   // a busca curta de material não vê o truque; o Stockfish confere
const VENCE = 'As brancas jogam e vencem. Qual é o lance do rei branco?';
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
const verd = (de, para) => ({ de, para, cor: 'verde' });
const azul = (de, para) => ({ de, para, cor: 'azul' });

// ================================================================ 1º BIMESTRE: revisão e finais de peões
{
  const QM = F('Kf6 kh8 Qa7'), KC = F('Kd3 kd8 Pe4'), RM = F('Kg6 kg8 Rb1');
  aula({ titulo: 'Revisão geral: mates, regras e finais', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) os mates básicos, o afogamento, a oposição e as casas-chave.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Primeiro, cada um dá o mate de dama e o de torre no outro; depois, partida livre.',
    abertura: 'Bem-vindos ao 8º ano! Este é o ano dos finais. Antes, a gente relembra o básico.',
    teoria: [
      passo(ini, 'Bem-vindos ao 8º ano: o ano dos **finais**, a parte da partida em que sobram poucas peças e cada lance conta! Antes, vamos relembrar.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(QM, 'A dama branca dá mate encostada no rei preto, protegida pelo rei branco: aqui, na casa g7.', { destaques: cor(['g7'], 'amarelo') }),
      passo(RM, 'Sua vez: dê o mate com a torre branca! O rei branco segura as casas da frente.', { pose: 'curioso', interativo: { lance: 'b1b8', acerto: 'Mate de torre!' } }),
      passo(KC, 'O peão branco de e4 tem três **casas-chave**: d6, e6 e f6. Se o rei branco pisar numa delas, o peão vira dama.', { destaques: cor(['d6', 'e6', 'f6'], 'verde') }),
      passo(ini, 'Neste ano: finais de peões mais difíceis, os finais de torre (Lucena e Philidor), as peças menores e os estudos famosos.', { pose: 'atencao' }),
      passo(ini, 'Resumo: mate de dama e de torre, cuidado com o afogamento, oposição e casas-chave. Agora, os finais!', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      lance(F('Kf6 kh8 Qd7'), M1, ['d7g7']),
      lance(F('Kd6 kd8 Ra2'), M1, ['a2a8']),
      lance(F('Kd4 kd7 Pe4'), VENCE, ['d4d5'], 'Ponha o rei branco na frente do rei preto, com uma casa entre eles.'),
      mcEstado(F('Kf7 kh8 Qg6', 'b'), XMA, EST3),
      mc('Oposição é quando…', ['Os reis ficam frente a frente com uma casa entre eles, e quem joga precisa ceder', 'Os reis ficam lado a lado'], 0)
    ]),
    avaliacao: [
      lance(F('Kg6 kh8 Qc2'), M1, ['c2c8']),
      lance(F('Kf4 kd7 Pe4'), VENCE, ['f4f5']),
      mcEstado(F('Kb6 ka8 Qc7', 'b'), XMA, EST3),
      mc('No final, com poucas peças, o rei…', ['Vira uma peça forte: vai para o centro e ajuda', 'Deve ficar escondido no canto'], 0)
    ] });
}
{
  const OP = F('Kd4 kd6 Pd3'), K4 = F('Kc2 kh8 Pd4'), K5 = F('Kc3 kh8 Pd5'), LO = F('Kd2 kd6 Ph2'), IN = F('Kf4 kf7 Pe4');
  aula({ titulo: 'Oposição e casas-chave', icone: '🧍', ilustra: 'aperto',
    objetivo: 'Usar a oposição (de perto e de longe) e as casas-chave para vencer o final de rei e peão contra rei.',
    atividade: 'Rei e peão contra rei, em duplas: um tenta promover, o outro tenta empatar. Comecem com o peão branco em e4, o rei branco em e3 e o rei preto em e6; depois troquem de lado.',
    abertura: 'Quem tem que jogar perde! Vamos entender por quê.',
    teoria: [
      passo(OP, 'Os reis frente a frente, com **uma casa** entre eles: é a **oposição**. Quem tem que jogar precisa ceder o caminho.', { pose: 'apresentando', ilustra: 'aperto', destaques: cor(['d5'], 'amarelo') }),
      passo(K4, 'Com o peão branco em d4, as **casas-chave** são c6, d6 e e6: duas fileiras na frente dele.', { destaques: cor(['c6', 'd6', 'e6'], 'verde') }),
      passo(K5, 'Com o peão branco na 5ª fileira, as casas-chave são seis: c6, d6, e6, c7, d7 e e7.', { destaques: cor(['c6', 'd6', 'e6', 'c7', 'd7', 'e7'], 'verde') }),
      passo(LO, 'A oposição também vale **de longe**: na mesma coluna, com 3 casas entre os reis, quem joga também precisa ceder.', { pose: 'pensativo', destaques: cor(['d3', 'd4', 'd5'], 'amarelo') }),
      passo(IN, 'Sua vez: tome a oposição com o rei branco e vença!', { pose: 'curioso', interativo: { lance: 'f4f5', acerto: 'Oposição! O rei preto tem que ceder.' } }),
      passo(ini, 'Resumo: leve o rei branco para uma **casa-chave**. Para chegar lá, **tome a oposição**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Oposição', [
      casa(F('Kb2 kh7 Pe4'), 'Toque numa casa-chave do peão branco', ['d6', 'e6', 'f6']),
      lance(F('Kd5 kf6 Pe4'), VENCE, ['d5d6'], 'd6 é uma casa-chave.'),
      lance(F('Kg4 kg7 Pe4'), VENCE, ['g4g5']),
      mc('Rei branco em e5, rei preto em e7, e as brancas jogam. Quem tem a oposição?', ['As pretas', 'As brancas'], 0),
      lance(F('Kc4 kf7 Pe4'), VENCE, ['c4d5'])
    ]),
    avaliacao: [
      lance(F('Ke3 kg5 Pe4'), VENCE, ['e3d4']),
      lance(F('Kg5 kf8 Pe4'), VENCE, ['g5f6']),
      casa(F('Ka1 kh8 Pd5'), 'Toque numa casa-chave do peão branco', ['c6', 'd6', 'e6', 'c7', 'd7', 'e7']),
      mc('Rei branco em e2, rei preto em e6, e as brancas jogam. Quem tem a oposição?', ['As pretas', 'As brancas'], 0)
    ] });
}
{
  const CE = F('Kg1 kg8 Pa2 Pb2 Pf2 pa7 pb7 pf7'), AT = F('Ke5 kg7 Pa3 pc6 ph6'), IN = F('Kd5 kh8 Pa5 pe6 pg6');
  aula({ titulo: 'O rei ativo: atacar os peões', icone: '🤴', ilustra: 'coroa',
    objetivo: 'Centralizar o rei no final e usá-lo para atacar os peões fracos do adversário.',
    atividade: 'Partidas a partir de um final de peões: cada lado com o rei em g1/g8 e peões em a, b e f. Quem centralizar o rei primeiro costuma ganhar um peão.',
    abertura: 'No final, o rei sai da toca e vira um guerreiro!',
    teoria: [
      passo(CE, 'No final, sem damas, o rei não corre perigo de mate. Então ele vai para o **centro**, onde alcança os dois lados.', { pose: 'apresentando', ilustra: 'coroa', destaques: cor(['d4', 'e4', 'd5', 'e5'], 'verde') }),
      passo(AT, 'Um rei ativo ataca os peões que ninguém defende. O rei branco de e5 já mira o peão preto de c6… e o de h6 está longe dele.', { setas: [verm('e5', 'd6')] }),
      passo(AT, 'O rei branco caminha até o peão preto e o come: Rd6 e Rxc6.', { animacao: ['e5d6', 'g7g6', 'd6c6'] }),
      passo(IN, 'Sua vez: capture o peão preto com o rei branco!', { pose: 'curioso', interativo: { lance: 'd5e6', acerto: 'Peão ganho! O rei ativo faz a diferença.' } }),
      passo(ini, 'Antes de atacar, conte: o rei preto consegue defender o peão a tempo? Se não, vá buscá-lo.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: no final, **centralize o rei** e use-o para **atacar os peões** fracos.', { pose: 'aprovando' })
    ],
    exercicios: ex('Rei ativo', [
      lance(F('Kd4 kh8 Pa5 pc5 pg6'), 'Capture o peão preto com o rei branco', ['d4c5']),
      lance(F('Ke4 ka8 Ph5 pa6 pf5'), 'Capture o peão preto com o rei branco', ['e4f5']),
      mc('No final, onde o rei fica melhor?', ['No centro do tabuleiro', 'No canto, atrás dos peões'], 0),
      lance(F('Kf5 ka8 Ph5 pe5 pc6'), 'Capture o peão preto com o rei branco', ['f5e5']),
      mc('Por que o rei pode sair no final?', ['Com poucas peças, quase não há perigo de mate', 'Porque ele anda duas casas'], 0)
    ]),
    avaliacao: [
      lance(F('Kc4 kh8 Pa5 pb5 pg6'), 'Capture o peão preto com o rei branco', ['c4b5']),
      lance(F('Kf4 ka8 Ph5 pg5 pc6'), 'Capture o peão preto com o rei branco', ['f4g5']),
      mc('Rei branco no centro, rei preto no canto. Quem costuma ganhar o final de peões?', ['Quem tem o rei no centro', 'Quem tem o rei no canto'], 0)
    ] });
}
{
  const PA = F('Kd4 kd6 Pa4 Pg3 Ph4 pg6 ph5'), PA2 = F('Kd4 kb6 Pg3 Ph4 pg6 ph5');
  aula({ titulo: 'O peão passado afastado', icone: '🎈', ilustra: 'foguete',
    objetivo: 'Usar o peão passado longe dos outros para desviar o rei adversário e ganhar os peões do outro lado.',
    atividade: 'Partidas a partir de um final com um peão a mais numa ala: brancas com peões em a, g e h; pretas com g e h. As brancas tentam usar o peão de a como isca.',
    abertura: 'Um peão longe de tudo vale ouro: ele é uma isca!',
    teoria: [
      passo(PA, 'O peão branco de a4 é um **peão passado afastado**: longe dos outros peões e sem peão preto para pará-lo.', { pose: 'apresentando', ilustra: 'foguete', destaques: cor(['a4'], 'amarelo') }),
      passo(PA, 'Ele avança. O rei preto tem que correr para pará-lo…', { animacao: ['a4a5', 'd6c6', 'a5a6', 'c6b6', 'a6a7', 'b6a7'] }),
      passo(PA2, '…e o rei branco, livre, vai comer os peões pretos do outro lado: g6 e h5.', { setas: [verd('d4', 'e5')], destaques: cor(['g6', 'h5'], 'vermelho') }),
      passo(ini, 'O peão afastado é uma **isca**: ele vale um peão, mas puxa o rei adversário para longe.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: com um peão passado afastado, **avance-o para desviar o rei** e ataque do outro lado.', { pose: 'aprovando' })
    ],
    exercicios: ex('O peão afastado', [
      mc('Peão passado afastado é…', ['Um peão passado longe dos outros peões', 'Um peão que ainda não andou'], 0),
      lance(F('Ke4 ke6 Pb4 Pg3 Ph3 pg6 ph7'), 'Avance o peão passado afastado das brancas', ['b4b5']),
      mc('Para que serve o peão passado afastado?', ['Para desviar o rei adversário', 'Para proteger o próprio rei'], 0),
      lance(F('Kc6 kh8 Pa5 pa6 Pg5 pg6'), 'Leve o rei branco para b6, atacando o peão preto de a6', ['c6b6'])
    ]),
    avaliacao: [
      lance(F('Kd3 kd5 Pa3 Pf2 Pg2 pf7 pg7'), 'Avance o peão passado afastado das brancas', ['a3a4']),
      mc('O rei preto foi pegar o peão de a. O que o rei branco faz?', ['Vai comer os peões do outro lado', 'Vai proteger o peão de a'], 0),
      lance(F('Kf5 kb8 Ph5 ph6 Pc4 pc5'), 'Leve o rei branco para g6, atacando o peão preto de h6', ['f5g6'])
    ] });
}
{
  const RU = F('Kg1 kg8 Pa5 Pb5 Pc5 pa7 pb7 pc7');
  aula({ titulo: 'Ruptura: três peões contra três', icone: '💥', ilustra: 'raio',
    objetivo: 'Conhecer a ruptura de peões: sacrificar peões para abrir caminho a um deles até a promoção.',
    atividade: 'Cada dupla monta a posição da ruptura (peões em a5, b5, c5 contra a7, b7, c7, reis em g1 e g8) e joga duas vezes, trocando de cor.',
    abertura: 'Três peões contra três, e um deles passa! Como?',
    teoria: [
      passo(RU, 'Três peões brancos contra três peões pretos, os reis longe. Parece bloqueado… mas as brancas jogam e vencem!', { pose: 'apresentando', ilustra: 'raio' }),
      passo(RU, 'A **ruptura**: b6! Se axb6, então c6; se cxb6, então a6. Um peão branco passa.', { animacao: ['b5b6', 'a7b6', 'c5c6', 'b7c6', 'a5a6'] }),
      passo(depoisDe(['b5b6', 'a7b6', 'c5c6', 'b7c6', 'a5a6'], RU), 'Agora ninguém para o peão branco de a6: ele vai virar dama.', { setas: [amar('a6', 'a7')], destaques: cor(['a8'], 'verde') }),
      passo(RU, 'Sua vez: faça a ruptura!', { pose: 'curioso', interativo: { lance: 'b5b6', acerto: 'Ruptura! Um peão branco vai passar.' } }),
      passo(ini, 'Antes de romper, confira: os reis estão longe? Se o rei adversário chegar a tempo, a ruptura falha.', { pose: 'atencao' }),
      passo(ini, 'Resumo: na ruptura, **sacrifique peões** para abrir caminho a um deles. O peão do meio vai primeiro.', { pose: 'aprovando' })
    ],
    exercicios: ex('Ruptura', [
      lance(F('Kh1 kh8 Pa5 Pb5 Pc5 pa7 pb7 pc7'), 'As brancas jogam e vencem. Qual é o lance?', ['b5b6']),
      mc('Na ruptura de três contra três, qual peão avança primeiro?', ['O do meio', 'O da ponta'], 0),
      lance(F('Ka1 ka8 Pf5 Pg5 Ph5 pf7 pg7 ph7'), 'As brancas jogam e vencem. Qual é o lance?', ['g5g6']),
      mc('A ruptura funciona melhor quando…', ['Os reis estão longe dos peões', 'O rei adversário está do lado'], 0)
    ]),
    avaliacao: [
      lance(F('Kh2 kh7 Pa5 Pb5 Pc5 pa7 pb7 pc7'), 'As brancas jogam e vencem. Qual é o lance?', ['b5b6']),
      lance(F('Kb2 kb7 Pf5 Pg5 Ph5 pf7 pg7 ph7'), 'As brancas jogam e vencem. Qual é o lance?', ['g5g6']),
      mc('Na ruptura, as brancas…', ['Sacrificam peões para um deles passar', 'Trocam todos os peões'], 0)
    ] });
}
{
  const CO = F('Kg1 ka1 Pf5 pb4'), SQ = F('Kh1 kf4 Pa4 ph3'), PX = F('Kh1 kg8 Pa7 pc2', 'w');
  aula({ titulo: 'Corrida de peões: quem chega primeiro', icone: '🏁', ilustra: 'corrida',
    objetivo: 'Contar os lances numa corrida de peões e saber quando a dama nova dá xeque ou ataca a outra.',
    atividade: 'Corridas em duplas: cada um com um peão passado longe do rei adversário. Antes de mexer, cada um conta em voz alta quantos lances faltam para promover.',
    abertura: 'Dois peões correndo para virar dama. Quem ganha?',
    teoria: [
      passo(CO, 'Corrida: o peão branco de f5 e o peão preto de b4 correm para promover. As brancas jogam.', { pose: 'apresentando', ilustra: 'corrida', setas: [amar('f5', 'f6'), azul('b4', 'b3')] }),
      passo(CO, 'Conte: o peão branco precisa de 3 lances, o preto também. Quem joga primeiro promove primeiro.', { animacao: ['f5f6', 'b4b3', 'f6f7', 'b3b2', 'f7f8q'] }),
      passo(PX, 'Às vezes, a dama nova chega com **xeque** ou ataca a dama do adversário. Aqui, a8=D e o peão preto de c2 ainda não promoveu.', { destaques: cor(['a8'], 'amarelo') }),
      passo(SQ, 'Lembre a **regra do quadrado**: o rei preto de f4 está fora do quadrado do peão branco de a4? Então o peão corre sozinho.', { pose: 'pensativo', destaques: cor(['a4', 'a8', 'e8', 'e4'], 'verde') }),
      passo(ini, 'Antes de correr, conte os lances dos dois peões. E veja onde a dama nova vai aparecer.', { pose: 'atencao' }),
      passo(ini, 'Resumo: numa corrida, **conte os lances**. Promover com xeque ganha um tempo precioso.', { pose: 'aprovando' })
    ],
    exercicios: ex('Corrida', [
      mc('Peão branco em f5 e peão preto em b4, as brancas jogam. Quem promove primeiro?', ['As brancas', 'As pretas'], 0),
      lance(F('Kh2 ka1 Pg6 pb3'), 'Corra: avance o peão branco', ['g6g7']),
      mc('Por que promover com xeque é bom?', ['O adversário perde um lance para sair do xeque', 'Porque a dama fica mais forte'], 0),
      lance(F('Kh3 kb8 Pg7 pc3'), 'Promova o peão branco a dama', ['g7g8q'])
    ]),
    avaliacao: [
      lance(F('Kh1 ka2 Ph6 pb4'), 'Corra: avance o peão branco', ['h6h7']),
      mc('Peão branco em h6 e peão preto em c4, as pretas jogam. Quem promove primeiro?', ['As pretas', 'As brancas'], 0),
      mc('A regra do quadrado diz se…', ['O rei alcança o peão a tempo', 'O peão pode andar duas casas'], 0)
    ] });
}
{
  const ES = F('Ka2 ke4 Qb5 qh7'), IN = F('Kg1 kc7 Qe3 qh7');
  aula({ titulo: 'Dama contra dama: o espeto', icone: '🍢', ilustra: 'alfinete',
    objetivo: 'Depois da corrida de peões, ganhar a dama do adversário com um espeto ou com um xeque que ataca as duas peças.',
    atividade: 'Partidas de rei e dama contra rei e dama, começando com as damas longe uma da outra. Quem achar um espeto ganha a partida.',
    abertura: 'As duas viraram dama. E agora? Atenção ao espeto!',
    teoria: [
      passo(ES, 'Depois da corrida, as duas damas estão no tabuleiro. O rei preto de e4 e a dama preta de h7 estão na mesma diagonal. Perigo para as pretas!', { pose: 'apresentando', ilustra: 'alfinete' }),
      passo(ES, 'O **espeto**: a dama branca dá xeque, o rei preto sai… e a dama preta fica sem defesa.', { animacao: ['b5b1', 'e4d4', 'b1h7'] }),
      passo(IN, 'Sua vez: ache o espeto da dama branca! O rei preto e a dama preta estão na mesma fileira.', { pose: 'curioso', interativo: { lance: 'e3a7', acerto: 'Espeto! O rei sai e a dama preta cai.' } }),
      passo(ini, 'Num final de damas, procure sempre: xeque com ataque à dama, espeto na mesma linha ou na mesma diagonal.', { pose: 'atencao' }),
      passo(ini, 'Resumo: depois da corrida, **olhe as linhas**: o rei e a dama do adversário alinhados dão um espeto.', { pose: 'aprovando' })
    ],
    exercicios: ex('Espeto de dama', [
      lance(F('Ka1 ke5 Qh6 qb8'), 'Ache o espeto da dama branca', ['h6h2']),
      mc('Espeto é…', ['Atacar uma peça que, ao sair, deixa outra atrás dela ser capturada', 'Prender uma peça na frente do rei'], 0),
      lance(F('Kh1 kd5 Qa6 qg8'), 'Ache o espeto da dama branca', ['a6a2'])
    ]),
    avaliacao: [
      lance(F('Kh4 kc6 Qa3 qg2'), 'Ache o espeto da dama branca', ['a3a8']),
      mc('Num final de damas, o que você procura primeiro?', ['Xeques que atacam a dama do adversário', 'Trocar logo as damas'], 0)
    ] });
}
{
  const OP = F('Ke3 ke6 Pe4');
  aula({ titulo: 'Revisão e torneio do 1º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar oposição, rei ativo, passado afastado, ruptura e corrida de peões, e jogar o torneio do bimestre.',
    atividade: 'Torneio da turma, em partidas normais. Quem vencer um final de peões ganha um ponto extra na tabela de finais.',
    abertura: 'Hora de juntar tudo: os finais de peões!',
    teoria: [
      passo(OP, 'Neste bimestre: **oposição** e casas-chave, o **rei ativo**, o **passado afastado**, a **ruptura** e a **corrida** de peões.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'No torneio, quando sobrarem só reis e peões, pare e conte: corrida, quadrado, oposição.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      lance(F('Kd4 kd7 Pc4'), VENCE, ['d4d5']),
      lance(F('Kh2 kh8 Pa5 Pb5 Pc5 pa7 pb7 pc7'), 'As brancas jogam e vencem. Qual é o lance?', ['b5b6']),
      lance(F('Ke5 ka8 Ph5 pd5 pb6'), 'Capture o peão preto com o rei branco', ['e5d5']),
      lance(F('Ka8 ke4 Qh3 qb1'), 'Ache o espeto da dama branca', ['h3h7']),
      mc('Peão passado afastado serve para…', ['Desviar o rei adversário', 'Proteger o rei'], 0)
    ]),
    avaliacao: [
      lance(F('Kd3 kf6 Pd4'), VENCE, ['d3c4']),
      lance(F('Kb1 ka8 Pf5 Pg5 Ph5 pf7 pg7 ph7'), 'As brancas jogam e vencem. Qual é o lance?', ['g5g6']),
      mc('Na ruptura de três contra três, qual peão avança primeiro?', ['O do meio', 'O da ponta'], 0)
    ] });
}

// ================================================================ 2º BIMESTRE: finais de torre
{
  const TP = F('Kc2 kg6 Pc4 Ra1'), TA = F('Kg2 kf6 Rd1 pd3');
  aula({ titulo: 'Torre e peão: cortar o rei', icone: '✂️', ilustra: 'muro',
    objetivo: 'Revisar a torre contra o peão e o corte do rei, a ideia que abre todos os finais de torre.',
    atividade: 'Partidas de torre e peão contra torre. Quem tem o peão começa cortando o rei adversário com a torre.',
    abertura: 'Os finais de torre são os mais comuns de todos. Vamos começar pelo corte!',
    teoria: [
      passo(TP, 'Os finais de torre são os mais comuns no xadrez. A primeira ideia: **cortar o rei**. A torre branca numa coluna faz uma muralha.', { pose: 'apresentando', ilustra: 'muro' }),
      passo(TP, 'Sua vez: corte o rei preto, levando a torre branca para e1!', { pose: 'curioso', interativo: { lance: 'a1e1', acerto: 'Rei cortado! Ele não passa da coluna e.' } }),
      passo(depoisDe(['a1e1'], TP), 'Agora o rei preto não atravessa a coluna e, e o rei branco escolta o peão.', { destaques: cor(['e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'], 'vermelho') }),
      passo(TA, 'Contra o peão do adversário, a torre fica **atrás** dele. A torre branca de d1 já segura o peão preto de d3.', { destaques: cor(['d3'], 'vermelho') }),
      passo(ini, 'Quanto mais longe o rei adversário ficar cortado, mais fácil. Uma coluna já ajuda; duas é ainda melhor.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: nos finais de torre, **corte o rei** e ponha a torre **atrás do peão passado**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cortar o rei', [
      lance(F('Kc2 kh5 Pc4 Rb1'), 'Corte o rei preto: leve a torre branca para g1', ['b1g1']),
      lance(F('Ke2 ka6 Pe4 Rh1'), 'Corte o rei preto: leve a torre branca para d1', ['h1d1']),
      mc('A torre corta o rei adversário numa…', ['Coluna ou fileira', 'Diagonal'], 0),
      lance(F('Kh2 kg7 Rc1 pc3'), 'Capture o peão preto com a torre branca', ['c1c3'])
    ]),
    avaliacao: [
      lance(F('Kf2 kb5 Pf4 Rh1'), 'Corte o rei preto: leve a torre branca para e1', ['h1e1']),
      lance(F('Kd2 kh6 Pd4 Ra1'), 'Corte o rei preto: leve a torre branca para g1', ['a1g1']),
      mc('Contra o peão passado do adversário, a torre fica…', ['Atrás dele', 'Na frente do próprio rei'], 0)
    ] });
}
{
  const LU = F('Kb8 kd7 Pb7 Rc1 ra2'), L2 = depoisDe(['c1d1', 'd7e7'], LU), L3 = depoisDe(['c1d1', 'd7e7', 'd1d4', 'a2a1', 'b8c7', 'a1c1', 'c7b6', 'c1b1', 'b6c6', 'b1c1', 'c6b5', 'c1b1'], LU);
  aula({ titulo: 'A posição de Lucena: construir a ponte', icone: '🌉', ilustra: 'escada',
    objetivo: 'Vencer o final de torre e peão contra torre na posição de Lucena, construindo a ponte com a torre.',
    atividade: 'Cada dupla monta a posição de Lucena (rei branco em b8, peão b7, torre c1; rei preto d7, torre a2) e joga até o fim. Depois troca de cor.',
    abertura: 'O final de torre mais importante para vencer: a ponte de Lucena!',
    teoria: [
      passo(LU, 'A posição de **Lucena**: o peão branco está na 7ª fileira e o rei branco na frente dele, mas a torre preta não deixa o rei sair do canto.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(LU, 'Primeiro, a torre branca dá xeque e **afasta o rei preto**: Td1+ e o rei preto vai para e7.', { animacao: ['c1d1', 'd7e7'] }),
      passo(L2, 'Agora o segredo: a torre branca vai para a **4ª fileira**, em d4. É a **ponte**.', { destaques: cor(['d4'], 'amarelo') }),
      passo(L3, 'O rei branco sai e a torre preta dá xeques. Quando o rei chega a b5, a torre branca entra em b4 e tapa os xeques: a ponte está feita!', { pose: 'atencao', animacao: ['d4b4'] }),
      passo(L2, 'Sua vez: construa a ponte! Leve a torre branca para d4.', { pose: 'curioso', interativo: { lance: 'd1d4', acerto: 'A ponte! Agora o rei branco sai do canto.' } }),
      passo(ini, 'Resumo de Lucena: 1) xeque para afastar o rei; 2) torre na 4ª fileira; 3) rei sai, e a torre **tapa os xeques**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Lucena', [
      mc('Na posição de Lucena, para onde vai a torre branca para fazer a ponte?', ['Para a 4ª fileira', 'Para a 8ª fileira'], 0),
      lance(F('Kg8 ke7 Pg7 Rf1 rh2'), 'Afaste o rei preto: leve a torre branca para e1, com xeque', ['f1e1']),
      lance(F('Kg8 kd7 Pg7 Re1 rh2'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['e1e4']),
      mc('Para que serve a ponte?', ['Para tapar os xeques da torre adversária', 'Para dar mate'], 0),
      lance(F('Kc8 kf7 Pc7 Re1 rb2'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['e1e4'])
    ]),
    avaliacao: [
      lance(F('Kd8 kf7 Pd7 Re1 rc2'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['e1e4']),
      lance(F('Kf8 kd7 Pf7 Re1 rg2'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['e1e4']),
      mc('O primeiro passo de Lucena é…', ['Dar xeque para afastar o rei adversário', 'Avançar o peão'], 0)
    ] });
}
{
  const PH = F('Kd5 ke8 Pe5 Ra7 rh6', 'b'), P3 = F('Kd5 ke8 Pe6 Ra7 rb6', 'b');
  aula({ titulo: 'A posição de Philidor: a defesa da 3ª fileira', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Empatar o final de torre e peão contra torre com a defesa de Philidor: torre na 3ª fileira e, quando o peão avançar, xeques por trás.',
    atividade: 'Cada dupla monta a posição de Philidor e joga: um tenta vencer, o outro defende com a torre na 6ª fileira (a 3ª dele). Depois troca.',
    abertura: 'Do outro lado da mesa: como empatar com uma torre contra torre e peão!',
    teoria: [
      passo(PH, 'Agora quem defende são as pretas. O rei preto está na frente do peão branco. A defesa de **Philidor**: a torre preta fica na 6ª fileira (a **3ª fileira** dela).', { pose: 'apresentando', ilustra: 'escudo', destaques: cor(['a6', 'b6', 'c6', 'd6', 'e6', 'f6', 'g6', 'h6'], 'azul') }),
      passo(PH, 'Assim, o rei branco não consegue chegar à 6ª fileira: a torre preta dá xeque.', { setas: [verm('d5', 'd6')] }),
      passo(P3, 'Se o peão branco avançar para e6, ele tira o abrigo do rei branco. Aí a torre preta vai para trás e dá **xeques por trás**.', { pose: 'atencao', animacao: ['b6b1'] }),
      passo(ini, 'O rei branco não tem onde se esconder dos xeques: é empate.', { pose: 'pensativo' }),
      passo(ini, 'Resumo de Philidor: 1) torre na **3ª fileira** (a sua); 2) quando o peão avançar, **xeques por trás**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Philidor', [
      lance(F('Kd4 kd8 Pd5 Rb7 rh1', 'b'), 'Defenda: leve a torre preta para a 6ª fileira', ['h1h6']),
      mc('Na defesa de Philidor, a torre fica…', ['Na 3ª fileira de quem defende', 'Colada no próprio rei'], 0),
      lance(F('Kf5 kf8 Pf6 Rh7 rc6', 'b'), 'Defenda: leve a torre preta para a 1ª fileira, para dar xeques por trás', ['c6c1']),
      mc('Quando o peão avança para a 6ª fileira, a torre que defende…', ['Vai para trás e dá xeques', 'Fica parada'], 0)
    ]),
    avaliacao: [
      lance(F('Kc4 kc8 Pc5 Rh7 ra1', 'b'), 'Defenda: leve a torre preta para a 6ª fileira', ['a1a6']),
      lance(F('Kd5 kd8 Pd6 Rh7 rg6', 'b'), 'Defenda: leve a torre preta para a 1ª fileira, para dar xeques por trás', ['g6g1']),
      mc('Lucena é para vencer. Philidor é para…', ['Empatar', 'Vencer também'], 0)
    ] });
}
{
  const R7 = F('Kg2 kg8 Ra1 pa7 pb7 pf7 pg7 Pf2 Pg3', 'w'), R7b = F('Kg2 kg8 Rb7 pa7 pf7 ph7 Pf2 Pg3 Ph2');
  aula({ titulo: 'A torre ativa e a 7ª fileira', icone: '⚔️', ilustra: 'aguia',
    objetivo: 'Deixar a torre ativa no final: atacando peões, de preferência na 7ª fileira.',
    atividade: 'Partidas de final de torre com peões dos dois lados. Antes de cada lance, pergunte: minha torre está atacando ou só defendendo?',
    abertura: 'Torre parada é torre fraca. Ataque!',
    teoria: [
      passo(R7, 'Nos finais de torre, a torre **ativa** vale mais que um peão. A torre branca quer entrar na 7ª fileira.', { pose: 'apresentando', ilustra: 'aguia', destaques: cor(['a7', 'b7', 'f7', 'g7'], 'vermelho') }),
      passo(R7b, 'Na **7ª fileira**, a torre branca ataca os peões pretos de lado e prende o rei preto na última fileira.', { setas: [verm('b7', 'a7'), verm('b7', 'f7')] }),
      passo(R7b, 'Ela ganha um peão: Txa7.', { animacao: ['b7a7'] }),
      passo(ini, 'Uma torre passiva, só defendendo um peão, deixa o adversário mandar no jogo.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: **torre ativa**, atacando peões. Na **7ª fileira**, ela é ainda mais forte.', { pose: 'aprovando' })
    ],
    exercicios: ex('Torre ativa', [
      lance(F('Kg1 kg8 Rd1 rb8 pa7 pf7 pg7 Pa2 Pf2 Pg2'), 'Leve a torre branca para a 7ª fileira', ['d1d7']),
      lance(F('Kg2 kg8 Rc7 pa7 pf7 pg7 Pf2 Pg3'), 'Ganhe um peão preto com a torre branca', ['c7a7']),
      mc('Nos finais de torre, a torre fica melhor…', ['Ativa, atacando peões', 'Passiva, atrás dos próprios peões'], 0),
      lance(F('Kh2 kh8 Re1 pa7 pb6 pg7 Pg2 Ph3'), 'Leve a torre branca para a 7ª fileira', ['e1e7'])
    ]),
    avaliacao: [
      lance(F('Kg1 kh8 Rb7 pa7 pg7 Pg2 Ph2'), 'Ganhe um peão preto com a torre branca', ['b7a7']),
      lance(F('Kf1 kg8 Rc1 rb8 pa7 pf7 pg7 Pa2 Pf2 Pg2'), 'Leve a torre branca para a 7ª fileira', ['c1c7']),
      mc('Na 7ª fileira, a torre…', ['Ataca os peões e prende o rei na última fileira', 'Fica presa'], 0)
    ] });
}
{
  const TR = F('Kg2 kg7 Pa5 Ra1 ra8'), TB = F('Kg2 kg7 Pa4 Ra1 rb8'), TC = F('Kg2 kg7 Pa6 Ra1 ra7');
  aula({ titulo: 'Torre atrás do peão passado (Tarrasch)', icone: '🚂', ilustra: 'trem',
    objetivo: 'Entender a regra de Tarrasch: a torre fica atrás do peão passado, seja ele seu ou do adversário.',
    atividade: 'Partidas de torre e peão passado de a contra torre, com peões dos dois lados no flanco do rei. Quem tem o peão de a põe a torre atrás dele.',
    abertura: 'A regra de ouro dos finais de torre: atrás do peão passado!',
    teoria: [
      passo(TB, 'A regra de **Tarrasch**: a torre fica **atrás** do peão passado. A torre branca de a1 empurra o peão branco de a4.', { pose: 'apresentando', ilustra: 'trem', setas: [verd('a1', 'a3')] }),
      passo(TR, 'Quando a torre preta para o peão pela frente, ela fica **presa**, só olhando o peão. Já a torre branca, atrás, está livre.', { pose: 'pensativo', destaques: cor(['a8'], 'vermelho') }),
      passo(TC, 'Repare: a cada passo que o peão branco avança, a torre branca de trás **ganha casas**, e a torre preta da frente **perde casas**.', { destaques: cor(['a7'], 'vermelho') }),
      passo(ini, 'E contra o peão passado do adversário? A mesma coisa: a torre vai para **atrás** dele e o persegue.', { pose: 'atencao' }),
      passo(ini, 'Resumo de Tarrasch: **torre atrás do peão passado**, seu ou dele.', { pose: 'aprovando' })
    ],
    exercicios: ex('Tarrasch', [
      lance(F('Kg2 kg7 Pb4 Rh1 rb8'), 'Leve a torre branca para b1, atrás do peão branco', ['h1b1']),
      mc('Qual torre fica mais forte?', ['A que está atrás do peão passado', 'A que está na frente do peão passado'], 0),
      lance(F('Kg2 kg7 Re1 pc4 rc8'), 'Leve a torre branca para c1, atrás do peão preto', ['e1c1']),
      mc('A cada passo do peão, a torre de trás…', ['Ganha casas', 'Perde casas'], 0)
    ]),
    avaliacao: [
      lance(F('Kh2 kh7 Pd4 Rf1 rd8'), 'Leve a torre branca para d1, atrás do peão branco', ['f1d1']),
      lance(F('Kg1 kf7 Rh8 pa3 rb2'), 'Leve a torre branca para a8, atrás do peão preto', ['h8a8']),
      mc('A regra de Tarrasch vale para…', ['O seu peão passado e o do adversário', 'Só o seu peão passado'], 0)
    ] });
}
{
  const ES = F('Kh1 kf6 Ra8 rf2 Pg3'), DV = F('Kg3 kf7 Ra8 Pa7 ra2');
  aula({ titulo: 'Táticas de final de torre', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Reconhecer as táticas mais comuns dos finais de torre: o espeto pela fileira e o truque do desvio com o peão na 7ª.',
    atividade: 'Caça às táticas: em partidas de final de torre, cada vez que a torre adversária ficar na mesma linha do rei dela, procurem o espeto.',
    abertura: 'Até no final, com poucas peças, as táticas decidem!',
    teoria: [
      passo(DV, 'O peão branco de a7 quer promover, mas a torre branca está na frente dele e a torre preta vigia a coluna a.', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(DV, 'O truque: a torre branca vai para h8! Agora o peão ameaça promover. Se a torre preta come o peão, vem o **espeto** na 7ª fileira: Th7+ e a torre preta cai.', { animacao: ['a8h8', 'a2a7', 'h8h7', 'f7e6', 'h7a7'] }),
      passo(ES, 'O **espeto** de torre: rei e torre do adversário na mesma linha. A torre branca dá xeque, o rei sai e a torre preta cai.', { pose: 'atencao', setas: [verm('a8', 'f8')], animacao: ['a8f8', 'f6e5', 'f8f2'] }),
      passo(ini, 'Antes de cada lance num final de torre, confira: o rei e a torre dele estão na mesma linha?', { pose: 'pensativo' }),
      passo(ini, 'Resumo: **espeto** quando rei e torre se alinham, e o **desvio** com o peão na 7ª.', { pose: 'aprovando' })
    ],
    exercicios: ex('Táticas de torre', [
      livre(lance(F('Kg1 ke7 Ra8 Pa7 ra2'), 'Ache o truque da torre branca', ['a8h8'])),
      lance(F('Kh2 kc6 Re8 rc2 Pg2'), 'Ache o espeto da torre branca', ['e8c8']),
      mc('O espeto de torre acontece quando…', ['O rei e a torre do adversário estão na mesma linha', 'Os dois reis estão em oposição'], 0),
      lance(F('Kh1 kb6 Re8 rb2 Pg2'), 'Ache o espeto da torre branca', ['e8b8'])
    ]),
    avaliacao: [
      livre(lance(F('Kf3 kf7 Ra8 Pa7 ra1'), 'Ache o truque da torre branca', ['a8h8'])),
      lance(F('Kg2 kd5 Ra8 rd2 Pf2'), 'Ache o espeto da torre branca', ['a8d8']),
      mc('No truque do desvio, a torre branca sai da frente do peão para…', ['Liberar o peão e preparar o espeto na 7ª fileira', 'Proteger o rei'], 0)
    ] });
}
{
  const L = F('Ke8 kc7 Pe7 Rf1 rd2'), PH = F('Kc5 kc8 Pc4 Ra7 rh1', 'b');
  aula({ titulo: 'Lucena ou Philidor? Casos práticos', icone: '🧭', ilustra: 'mapa',
    objetivo: 'Reconhecer, numa posição de torre e peão contra torre, se é caso de Lucena (vencer) ou de Philidor (empatar), e jogar o plano certo.',
    atividade: 'Sorteio de posições: o professor monta Lucena ou Philidor; a dupla diz qual é antes de jogar, e joga o plano certo.',
    abertura: 'Ponte ou 3ª fileira? Vamos treinar os dois!',
    teoria: [
      passo(L, 'Peão branco na 7ª, rei branco na frente dele, rei preto cortado: é **Lucena**. As brancas vencem com a ponte.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(PH, 'Rei preto na frente do peão, torre preta pronta para a 3ª fileira: é **Philidor**. As pretas empatam.', { pose: 'pensativo' }),
      passo(PH, 'Sua vez: jogue como Philidor! Leve a torre preta para a 6ª fileira.', { pose: 'curioso', interativo: { lance: 'h1h6', acerto: 'Philidor! O rei branco não passa.' } }),
      passo(ini, 'Regra prática: rei de quem defende **na frente do peão** → empate. Rei cortado e peão na 7ª → vitória.', { pose: 'atencao' }),
      passo(ini, 'Resumo: **Lucena** para vencer (ponte na 4ª), **Philidor** para empatar (3ª fileira e xeques por trás).', { pose: 'aprovando' })
    ],
    exercicios: ex('Lucena ou Philidor?', [
      mc('Peão branco na 7ª, rei branco na frente dele, rei preto cortado. É…', ['Lucena: as brancas vencem', 'Philidor: empate'], 0),
      lance(F('Kc8 ke7 Pc7 Rd2 rb3'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['d2d4']),
      mc('Rei preto na frente do peão branco, torre preta na 3ª fileira dela. É…', ['Philidor: empate', 'Lucena: as brancas vencem'], 0),
      lance(F('Ke4 ke8 Pe5 Rb7 rh1', 'b'), 'Defenda: leve a torre preta para a 6ª fileira', ['h1h6'])
    ]),
    avaliacao: [
      lance(F('Kf8 kd7 Pf7 Re2 rg3'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['e2e4']),
      lance(F('Kf5 kf8 Pf6 Ra7 rd6', 'b'), 'Defenda: leve a torre preta para a 1ª fileira, para dar xeques por trás', ['d6d1']),
      mc('Na ponte de Lucena, a torre tapa…', ['Os xeques da torre adversária', 'O caminho do próprio peão'], 0)
    ] });
}
{
  const LU = F('Kb8 kd7 Pb7 Rc1 ra3');
  aula({ titulo: 'Revisão e torneio do 2º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar os finais de torre: corte do rei, Lucena, Philidor, torre ativa, Tarrasch e as táticas, e jogar o torneio do bimestre.',
    atividade: 'Torneio da turma. Em cada rodada, a primeira partida começa num final de torre sorteado (Lucena ou Philidor); a segunda é normal.',
    abertura: 'Os finais de torre são os mais comuns: hora de mostrar o que aprendemos!',
    teoria: [
      passo(LU, 'Neste bimestre: **cortar o rei**, **Lucena** (a ponte), **Philidor** (a 3ª fileira), a **torre ativa**, **Tarrasch** e as **táticas**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'No torneio: num final de torre, lembre que a torre ativa vale muito. Defenda com a torre trabalhando!', { pose: 'atencao' }),
      passo(ini, 'Boa sorte!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      lance(F('Ke2 kh5 Pe4 Ra1'), 'Corte o rei preto: leve a torre branca para g1', ['a1g1']),
      lance(F('Kc8 ke7 Pc7 Rd1 rb2'), 'Leve a torre branca para a 4ª fileira: construa a ponte', ['d1d4']),
      lance(F('Kc5 kd8 Pd5 Ra7 rg1', 'b'), 'Defenda: leve a torre preta para a 6ª fileira', ['g1g6']),
      lance(F('Kh1 ka5 Rd8 ra2 Pg2'), 'Ache o espeto da torre branca', ['d8a8']),
      mc('A torre fica melhor atrás ou na frente do peão passado?', ['Atrás', 'Na frente'], 0)
    ]),
    avaliacao: [
      livre(lance(F('Kg4 ke7 Ra8 Pa7 ra1'), 'Ache o truque da torre branca', ['a8h8'])),
      lance(F('Kg1 kg8 Re1 rb8 pa7 pf7 pg7 Pa2 Pf2 Pg2'), 'Leve a torre branca para a 7ª fileira', ['e1e7']),
      mc('Philidor serve para…', ['Empatar', 'Vencer'], 0)
    ] });
}

module.exports = A.concat(require('./8ano-b'));
