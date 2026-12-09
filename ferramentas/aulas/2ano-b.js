// 2º ano (7 e 8 anos): aulas 17 a 32 — mates rápidos e padrões de mate (3º bimestre) e as primeiras
// táticas simples: ataque duplo e garfos (4º bimestre). Cravada, espeto e ataque descoberto ficam para
// o 3º ano (8 e 9 anos), como combinado na distribuição por idade.
'use strict';
const { F, depoisDe, cor, passo, mc, mcEstado, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const XMA = 'Xeque, mate ou afogamento?';
const ex = (instrucao, itens) => ({ instrucao, itens });

// ================================================================ 3º BIMESTRE: mates rápidos e padrões de mate
{
  const B = depoisDe(['f2f3', 'e7e5', 'g2g4']);
  aula({ titulo: 'O mate do bobo', icone: '🤡', ilustra: 'alvo',
    objetivo: 'Conhecer o mate mais rápido do xadrez (2 lances) e nunca cair nele.',
    atividade: 'Em duplas, montem o mate do bobo; depois, partidas sem mexer os peões f e g no começo.',
    abertura: 'O mate mais rápido do mundo!',
    teoria: [
      passo(ini, 'O mate mais rápido do xadrez tem só **2 lances**: é o mate do bobo!', { pose: 'surpreso', ilustra: 'alvo' }),
      passo(ini, 'As brancas mexem os peões errados e abrem o caminho até o rei.', { animacao: ['f2f3', 'e7e5', 'g2g4'] }),
      passo(B, 'Olha a diagonal aberta até o rei branco!', { setas: [{ de: 'd8', para: 'h4', cor: 'vermelho' }] }),
      passo(B, 'Sua vez: dê xeque-mate com a dama preta em ==h4==!', { pose: 'curioso', interativo: { lance: 'd8h4', acerto: 'Mate do bobo!' } }),
      passo(ini, 'Lição: não mexa os peões f e g na abertura. Eles protegem o rei!', { pose: 'atencao', destaques: cor(['f2', 'g2'], 'vermelho') }),
      passo(ini, 'Resumo: peões f e g abertos cedo deixam o rei sem defesa. Cuidado!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate do bobo', [
      lance(depoisDe(['f2f4', 'e7e6', 'g2g4']), 'Dê xeque-mate com a dama preta', ['d8h4']),
      lance(depoisDe(['e2e4', 'g7g5', 'b1c3', 'f7f6']), 'Dê xeque-mate com a dama branca', ['d1h5']),
      mc('Quais peões abrem o caminho para o mate do bobo?', ['Os peões f e g', 'Os peões d e e'], 0),
      mc('Em quantos lances acontece o mate do bobo?', ['2', '5', '10'], 0),
      lance(depoisDe(['f2f3', 'e7e6', 'g2g4']), 'Dê xeque-mate com a dama preta', ['d8h4'])
    ]),
    avaliacao: [
      lance(depoisDe(['g2g4', 'e7e5', 'f2f4']), 'Dê xeque-mate com a dama preta', ['d8h4']),
      lance(depoisDe(['e2e4', 'f7f6', 'd2d4', 'g7g5']), 'Dê xeque-mate com a dama branca', ['d1h5']),
      mc('Como evitar o mate do bobo?', ['Não mexer os peões f e g no começo', 'Tirar a dama cedo'], 0),
      mc('A dama preta pode dar mate em h4?', ['Sim', 'Não, o peão branco tapa em g3'], 1, null, { fen: depoisDe(['f2f3', 'e7e5', 'e2e4']) })
    ] });
}
{
  const P = depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']), D = depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5']);
  aula({ titulo: 'O mate do pastor e a defesa', icone: '🐑', ilustra: 'alvo',
    objetivo: 'Reconhecer o ataque da dama e do bispo ao f7 (ou f2) e saber defender.',
    atividade: 'Partidas em que as pretas treinam a defesa: se as brancas tentarem o pastor, as pretas precisam se defender.',
    abertura: 'O pastor ataca a casa mais fraca. Vamos aprender a defender!',
    teoria: [
      passo(ini, 'O mate do pastor ataca a casa mais fraca das pretas: ==f7==.', { destaques: cor(['f7'], 'vermelho') }),
      passo(ini, 'A dama e o bispo miram juntos no f7.', { animacao: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6'] }),
      passo(P, 'As pretas esqueceram de defender. Sua vez: dê o mate com a dama branca em ==f7==!', { pose: 'curioso', interativo: { lance: 'h5f7', acerto: 'Mate do pastor!' } }),
      passo(D, 'Como defender? O peão preto vai para g6 e ainda ataca a dama!', { animacao: ['g7g6'] }),
      passo(D, 'Outra defesa: a dama preta em e7 protege o f7.', { animacao: ['d8e7'] }),
      passo(ini, 'As brancas também têm uma casa fraca: ==f2==. Cuidado!', { pose: 'atencao', destaques: cor(['f2'], 'vermelho') }),
      passo(ini, 'Resumo: dama + bispo no f7 é perigo. Defenda com g6, De7 ou Cf6!', { pose: 'aprovando' })
    ],
    exercicios: ex('Pastor', [
      lance(depoisDe(['e2e4', 'e7e5', 'd1f3', 'b8c6', 'f1c4', 'd7d6']), 'Dê xeque-mate com a dama branca', ['f3f7']),
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'f8c5', 'd1h5']), 'Defenda o f7: jogue a dama preta até e7', ['d8e7']),
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'f8c5', 'd1f3']), 'Defenda o f7: jogue o cavalo preto até f6', ['g8f6']),
      mc('Qual é a casa mais fraca das pretas no começo?', ['f7', 'e5', 'a7'], 0),
      mc('Quais peças fazem o mate do pastor?', ['A dama e o bispo', 'A torre e o cavalo'], 0)
    ]),
    avaliacao: [
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1f3', 'f8c5']), 'Dê xeque-mate com a dama branca', ['f3f7']),
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1f3']), 'Defenda o f7: jogue o cavalo preto até f6', ['g8f6']),
      mc('Qual é a casa mais fraca das brancas no começo?', ['f2', 'e4', 'h2'], 0),
      mc('O peão preto em g6 defende e ainda…', ['Ataca a dama branca em h5', 'Dá xeque'], 0)
    ] });
}
{
  const S = F('Kb1 kh8 rg8 pg7 ph7 Ne5');
  aula({ titulo: 'O mate sufocado', icone: '🐴', ilustra: 'cavalinho',
    objetivo: 'Dar o mate do cavalo contra o rei cercado pelas próprias peças (o sonho do cavalo).',
    atividade: 'Montem o mate sufocado no tabuleiro; nas partidas, procurem reis sem casas para fugir.',
    abertura: 'O sonho do cavalo: um mate em que o rei fica sem ar!',
    teoria: [
      passo(S, 'O **mate sufocado**: o rei preto está cercado pelas próprias peças!', { ilustra: 'cavalinho', destaques: cor(['g8', 'g7', 'h7'], 'vermelho') }),
      passo(S, 'Só o cavalo consegue dar xeque pulando por cima de todo mundo.', { setas: [{ de: 'e5', para: 'f7', cor: 'verde' }] }),
      passo(S, 'Sua vez: dê o mate com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'e5f7', acerto: 'Sufocado!' } }),
      passo(ini, 'Dica: um rei sem casas para fugir está em perigo. Procure os xeques de cavalo!', { pose: 'atencao' }),
      passo(ini, 'Resumo: rei cercado pelas próprias peças + xeque de cavalo = mate sufocado!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate sufocado', [
      lance(F('Ka1 kh8 rg8 pg7 ph7 Nd6'), 'Dê xeque-mate com o cavalo branco', ['d6f7']),
      lance(F('Kh1 ka8 rb8 pa7 pb7 Nd5'), 'Dê xeque-mate com o cavalo branco', ['d5c7']),
      mc('O que é mate sufocado?', ['Mate de cavalo com o rei cercado pelas próprias peças', 'Mate com duas torres'], 0),
      lance(F('Kb1 kh8 rg8 pg7 ph7 Ng5'), 'Dê xeque-mate com o cavalo branco', ['g5f7']),
      mcEstado(F('Ka1 kh8 rg8 pg7 ph7 Nf7', 'b'), XMA, EST3)
    ]),
    avaliacao: [
      lance(F('Kh1 ka8 rb8 pa7 pb7 Ne6'), 'Dê xeque-mate com o cavalo branco', ['e6c7']),
      lance(F('Ka1 kh8 rg8 pg7 ph7 Nh6'), 'Dê xeque-mate com o cavalo branco', ['h6f7']),
      mcEstado(F('Ka1 kh8 rg8 pg7 Nf7', 'b'), XMA, EST3),
      mc('Qual peça dá o mate sufocado?', ['O cavalo', 'O bispo'], 0)
    ] });
}
{
  const C = F('Kg1 kg8 pf7 pg7 ph7 Rd1');
  aula({ titulo: 'O mate do corredor', icone: '🚪', ilustra: 'escudo',
    objetivo: 'Dar mate na última fileira quando os peões prendem o rei, e se defender abrindo uma janela.',
    atividade: 'Partidas com a regra da janela: cada um precisa abrir uma janela (h3 ou h6) depois do roque.',
    abertura: 'Os peões que protegem o rei também podem prendê-lo!',
    teoria: [
      passo(C, 'O rei preto está preso no **corredor** pelos próprios peões.', { ilustra: 'escudo', destaques: cor(['f7', 'g7', 'h7'], 'amarelo') }),
      passo(C, 'A torre branca entra na última fileira: xeque-mate!', { animacao: ['d1d8'] }),
      passo(C, 'Sua vez: dê o mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d8', acerto: 'Mate do corredor!' } }),
      passo(F('Kg1 kg8 pf7 pg7 ph6 Rd1'), 'A defesa é abrir uma **janela**: com o peão em h6, o rei preto foge por h7.', { destaques: cor(['h7'], 'verde') }),
      passo(ini, 'Dica: depois do roque, quando der tempo, abra uma janela para o seu rei.', { pose: 'atencao' }),
      passo(ini, 'Resumo: rei preso na última fileira? Torre ou dama dão o mate do corredor!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate do corredor', [
      lance(F('Kg1 kh8 pg7 ph7 Re2'), 'Dê xeque-mate com a torre branca', ['e2e8']),
      lance(F('Kh1 kg8 pf7 pg7 ph7 Qa1'), 'Dê xeque-mate com a dama branca', ['a1a8']),
      lance(F('Kh1 kb8 pa7 pb7 pc7 Re1'), 'Dê xeque-mate com a torre branca', ['e1e8']),
      mcEstado(F('Kg1 kg8 pf7 pg7 ph6 Re8', 'b'), XMA, EST3),
      mc('Como evitar o mate do corredor?', ['Abrir uma janela para o rei', 'Juntar mais peões na frente dele'], 0)
    ]),
    avaliacao: [
      lance(F('Kh1 kh8 pg7 ph7 Qd4'), 'Dê xeque-mate com a dama branca', ['d4d8']),
      lance(F('Kg1 kc8 pb7 pc7 pd7 Rh4'), 'Dê xeque-mate com a torre branca', ['h4h8']),
      mcEstado(F('Kg1 kg8 pf7 pg7 ph7 Ra8', 'b'), XMA, EST3),
      mc('Qual lance abre uma boa janela para o rei preto em g8?', ['h6', 'a6'], 0)
    ] });
}
{
  const K = F('Kg6 kg8 Qb7'), B = F('Ka1 kg8 rf8 pf7 pg7 Qh3 Bd3');
  aula({ titulo: 'O mate do beijo', icone: '😘', ilustra: 'beijo',
    objetivo: 'Dar mate com a dama colada no rei adversário, protegida por outra peça.',
    atividade: 'Caça ao beijo: em duplas, montem posições em que a dama protegida dá mate. Depois, partidas.',
    abertura: 'A dama dá um beijo no rei… e é mate!',
    teoria: [
      passo(K, 'O **mate do beijo**: a dama encosta no rei, e outra peça protege a dama.', { ilustra: 'beijo' }),
      passo(K, 'A dama branca vai para g7, protegida pelo rei branco.', { destaques: cor(['g7'], 'amarelo') }),
      passo(K, 'Sua vez: dê o beijo, xeque-mate com a dama branca!', { pose: 'curioso', interativo: { lance: 'b7g7', acerto: 'Beijo de mate!' } }),
      passo(B, 'O beijo também funciona com o bispo branco protegendo a dama.', { setas: [{ de: 'd3', para: 'h7', cor: 'vermelho' }] }),
      passo(B, 'Sua vez: dê o mate com a dama branca em ==h7==!', { interativo: { lance: 'h3h7', acerto: 'Mate com proteção do bispo!' } }),
      passo(ini, 'Resumo: dama encostada no rei e protegida por um amigo = mate do beijo!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate do beijo', [
      lance(F('Kf6 kf8 Qa7'), 'Dê xeque-mate com a dama branca', ['a7f7']),
      lance(F('Kc6 kc8 Qh2'), 'Dê xeque-mate com a dama branca', ['h2c7']),
      lance(F('Ka1 kh8 rf8 pg7 Qe4 Bd3'), 'Dê xeque-mate com a dama branca', ['e4h7']),
      mc('No mate do beijo, quem protege a dama?', ['Outra peça amiga', 'Ninguém'], 0),
      mcEstado(F('Kg6 kg8 Qg7', 'b'), XMA, EST3)
    ]),
    avaliacao: [
      lance(F('Kb6 kb8 Qh1'), 'Dê xeque-mate com a dama branca', ['h1b7']),
      lance(F('Kh1 kg8 rf8 pf7 pg7 Qd3 Bb1'), 'Dê xeque-mate com a dama branca', ['d3h7']),
      mcEstado(F('Kg6 kg8 Qe8', 'b'), XMA, EST3),
      mc('Por que a dama sozinha, encostada no rei, não dá mate?', ['O rei captura a dama', 'A dama não pode encostar no rei'], 0)
    ] });
}
{
  const E = F('Kh1 kd5 Ra3 Rb4');
  aula({ titulo: 'O rolo compressor: mate com duas torres', icone: '🪜', ilustra: 'escada',
    objetivo: 'Dar mate com duas torres, empurrando o rei fileira por fileira até a beirada.',
    atividade: 'Duplas: um joga com rei e duas torres, o outro só com o rei. Troquem de lado a cada mate.',
    abertura: 'Duas torres são um rolo compressor!',
    teoria: [
      passo(E, 'Com duas torres, o mate é um **rolo compressor**: uma segura, a outra empurra.', { ilustra: 'escada' }),
      passo(E, 'A torre de b4 segura a fileira 4. A outra dá xeque na fileira de cima.', { animacao: ['a3a5', 'd5d6'] }),
      passo(E, 'E de novo: as torres se revezam, fileira por fileira, até a beirada.', { animacao: ['a3a5', 'd5d6', 'b4b6', 'd6d7', 'a5a7', 'd7d8'] }),
      passo(F('Kh1 kd8 Ra7 Rb6'), 'Sua vez: dê o último xeque-mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'b6b8', acerto: 'O rolo passou!' } }),
      passo(E, 'Cuidado: se o rei preto chegar perto de uma torre, leve ela para longe, do outro lado.', { pose: 'atencao' }),
      passo(ini, 'Resumo: uma torre segura, a outra dá xeque. Fileira por fileira até o mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Duas torres', [
      lance(F('Kh1 kd8 Rb7 Ra6'), 'Dê xeque-mate com a torre branca', ['a6a8']),
      lance(F('Kh1 kg6 Ra5 Rb4'), 'Faça o rolo compressor até o xeque-mate', ['b4b6', 'g6g7', 'a5a7', 'g7g8', 'b6b8']),
      mcEstado(F('Kh1 kd8 Ra7 Rh8', 'b'), XMA, EST3),
      mc('Uma torre segura a fileira e a outra…', ['Dá xeque na fileira seguinte', 'Fica parada'], 0),
      lance(F('Kh8 kd1 Ra3 Rb2'), 'Dê xeque-mate com a torre branca', ['a3a1'])
    ]),
    avaliacao: [
      lance(F('Kh1 ke8 Ra7 Rb5'), 'Dê xeque-mate com a torre branca', ['b5b8']),
      lance(F('Ka8 ke1 Rh2 Rg3'), 'Dê xeque-mate com a torre branca', ['g3g1']),
      mcEstado(F('Ka1 ke8 Rh8 Rg6', 'b'), XMA, EST3),
      mc('O que fazer se o rei preto ataca uma das torres?', ['Levar a torre para longe, do outro lado', 'Deixar a torre lá'], 0)
    ] });
}
{
  const T1 = F('Kd3 kf5 Re1'), T2 = F('Kf6 kf8 Ra1');
  aula({ titulo: 'Rei e torre contra rei', icone: '♜', ilustra: 'castelo',
    objetivo: 'Dar mate com rei e torre: a caixinha que encolhe e os reis de frente.',
    atividade: 'Duplas: rei e torre contra rei, com 30 lances para dar o mate. Troquem de lado.',
    abertura: 'Só uma torre e o rei já dão mate. Vamos aprender a técnica!',
    teoria: [
      passo(T1, 'A torre branca faz uma **caixinha**: o rei preto não pode atravessar a linha dela.', { ilustra: 'castelo', destaques: cor(['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'g1', 'g8', 'h1', 'h8'], 'amarelo') }),
      passo(T1, 'O rei branco chega perto, e a caixinha vai **encolhendo**.', { animacao: ['d3d4', 'f5f4', 'e1e2'] }),
      passo(T2, 'No fim, os reis ficam **de frente**, e a torre dá xeque na beirada.', { destaques: cor(['f6', 'f8'], 'amarelo') }),
      passo(T2, 'Sua vez: dê o mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'a1a8', acerto: 'Mate com uma torre só!' } }),
      passo(ini, 'Resumo: caixinha, rei branco perto, reis de frente e xeque na beirada!', { pose: 'aprovando' })
    ],
    exercicios: ex('Rei e torre', [
      lance(F('Kd6 kd8 Rh1'), 'Dê xeque-mate com a torre branca', ['h1h8']),
      lance(F('Kb3 kb1 Rh7'), 'Dê xeque-mate com a torre branca', ['h7h1']),
      lance(F('Kc5 ka5 Rh1'), 'Dê xeque-mate com a torre branca', ['h1a1']),
      mc('Na hora do mate com a torre, os reis ficam…', ['De frente um para o outro', 'Encostados'], 0),
      mcEstado(F('Ke6 ke8 Rh8', 'b'), XMA, EST3)
    ]),
    avaliacao: [
      lance(F('Kf3 kh3 Ra1'), 'Dê xeque-mate com a torre branca', ['a1h1']),
      lance(F('Ke3 ke1 Rb7'), 'Dê xeque-mate com a torre branca', ['b7b1']),
      mcEstado(F('Kd6 kd8 Rh8', 'b'), XMA, EST3),
      mc('Para que serve a caixinha da torre?', ['Prender o rei e diminuir o espaço dele', 'Proteger o rei branco'], 0)
    ] });
}
aula({ titulo: 'Caça ao mate', icone: '🏹', ilustra: 'alvo',
  objetivo: 'Revisar os mates do bimestre: bobo, pastor, sufocado, corredor, beijo, duas torres e torre.',
  atividade: 'Caça ao mate em equipes: cada mate encontrado vale uma estrela. Depois, mini-torneio.',
  abertura: 'Hoje é caça ao mate!',
  teoria: [
    passo(ini, 'Hoje é caça ao mate! Lembra de todos?', { pose: 'comemorando', ilustra: 'alvo' }),
    passo(F('Kg1 kg8 pf7 pg7 ph7 Re1'), 'Corredor: os peões pretos prendem o rei.', { animacao: ['e1e8'] }),
    passo(F('Ka1 kh8 rg8 pg7 ph7 Nd8'), 'Sufocado: o cavalo branco pula e dá mate.', { animacao: ['d8f7'] }),
    passo(ini, 'Agora, caça ao mate. Valendo estrelinha!', { pose: 'aprovando' })
  ],
  exercicios: ex('Caça ao mate', [
    lance(F('Kh1 kg8 pf7 pg7 ph7 Qb3'), 'Dê xeque-mate com a dama branca', ['b3b8']),
    lance(F('Kb1 kh8 rg8 pg7 ph7 Nh6'), 'Dê xeque-mate com o cavalo branco', ['h6f7']),
    lance(depoisDe(['g2g4', 'e7e5', 'f2f4']), 'Dê xeque-mate com a dama preta', ['d8h4']),
    lance(F('Kh1 ke8 Ra7 Rb6'), 'Dê xeque-mate com a torre branca', ['b6b8']),
    lance(F('Kd6 kd8 Qa2'), 'Dê xeque-mate com a dama branca', ['a2a8'])
  ]),
  avaliacao: [
    lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'f8c5', 'd1h5', 'g8f6']), 'Dê xeque-mate com a dama branca', ['h5f7']),
    lance(F('Kg6 kh8 Qa3'), 'Dê xeque-mate com a dama branca', ['a3f8']),
    lance(F('Kg1 kg8 Pf2 Pg2 Ph2 re8', 'b'), 'Dê xeque-mate com a torre preta', ['e8e1']),
    mc('Qual mate usa o cavalo contra o rei cercado?', ['Sufocado', 'Corredor', 'Beijo'], 0)
  ] });

// ================================================================ 4º BIMESTRE: primeiras táticas (ataque duplo e garfos)
{
  const D = F('Kc2 kb8 Qa2 ne4 bg5'), D2 = depoisDe(['a2d5'], D);
  aula({ titulo: 'Ataque duplo', icone: '✌️', ilustra: 'garfo',
    objetivo: 'Atacar duas peças de uma vez: o adversário só consegue salvar uma.',
    atividade: 'Partidas com caça ao ataque duplo: quem achar um, levanta a mão e mostra para a turma.',
    abertura: 'Um ataque, dois alvos!',
    teoria: [
      passo(D, '**Ataque duplo**: uma peça ataca duas de uma vez!', { ilustra: 'garfo' }),
      passo(D, 'A dama branca vai para d5 e ataca o cavalo e o bispo pretos.', { animacao: ['a2d5'] }),
      passo(D2, 'As pretas só conseguem salvar uma das duas peças!', { setas: [{ de: 'd5', para: 'e4', cor: 'vermelho' }, { de: 'd5', para: 'g5', cor: 'vermelho' }] }),
      passo(D, 'Sua vez: faça o ataque duplo com a dama branca!', { pose: 'curioso', interativo: { lance: 'a2d5', acerto: 'Dois alvos!' } }),
      passo(ini, 'Os melhores alvos são as peças sem proteção.', { pose: 'atencao' }),
      passo(ini, 'Resumo: procure uma casa de onde a sua peça ataca duas do adversário!', { pose: 'aprovando' })
    ],
    exercicios: ex('Ataque duplo', [
      lance(F('Kh1 kg8 Qd1 na6 bh6'), 'Faça o ataque duplo com a dama branca', ['d1d6']),
      lance(F('Kh2 kg8 Rd1 na5 bh5'), 'Faça o ataque duplo com a torre branca', ['d1d5']),
      mc('Num ataque duplo, quantas peças são atacadas?', ['Uma', 'Duas'], 1),
      mc('A dama branca está fazendo ataque duplo?', ['Sim', 'Não'], 0, 'Ela ataca a torre de a7 e o bispo de h8.', { fen: F('Kh1 kg8 Qd4 ra7 bh8') }),
      lance(F('Kh1 kh8 Pd4 nc6 ne6'), 'Faça o ataque duplo com o peão branco', ['d4d5'])
    ]),
    avaliacao: [
      lance(F('Kb1 kh8 Qa3 ne1 be5'), 'Faça o ataque duplo com a dama branca', ['a3e3']),
      lance(F('Kg2 kb8 Rd7 nb4 bg4'), 'Faça o ataque duplo com a torre branca', ['d7d4']),
      lance(F('Kh1 kh8 Pe4 nd6 nf6'), 'Faça o ataque duplo com o peão branco', ['e4e5']),
      mc('Qual é o melhor alvo para um ataque duplo?', ['Peças sem proteção', 'Peças bem protegidas'], 0)
    ] });
}
{
  const G = F('Kh1 ke8 ra8 Nb5'), G2 = depoisDe(['b5c7'], G);
  aula({ titulo: 'O garfo do cavalo', icone: '🍴', ilustra: 'garfo',
    objetivo: 'Usar o cavalo para atacar duas peças, de preferência com xeque (garfo real: rei e dama).',
    atividade: 'Gincana do garfo: cada garfo de cavalo encontrado nas partidas vale uma estrela.',
    abertura: 'O cavalo é o rei do garfo!',
    teoria: [
      passo(G, 'O cavalo é o rei do **garfo**: ele ataca em várias direções ao mesmo tempo.', { ilustra: 'garfo' }),
      passo(G, 'Em c7, o cavalo branco ataca o rei e a torre pretos!', { animacao: ['b5c7'] }),
      passo(G2, 'É xeque: o rei preto precisa fugir, e depois o cavalo captura a torre.', { setas: [{ de: 'c7', para: 'e8', cor: 'vermelho' }, { de: 'c7', para: 'a8', cor: 'vermelho' }] }),
      passo(G, 'Sua vez: faça o garfo com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'b5c7', acerto: 'Garfo!' } }),
      passo(ini, 'Garfo **real**: o cavalo ataca o rei e a dama. É o garfo mais forte!', { pose: 'surpreso' }),
      passo(ini, 'Resumo: procure casas de onde o cavalo ataca duas peças, de preferência com xeque!', { pose: 'aprovando' })
    ],
    exercicios: ex('Garfo do cavalo', [
      lance(F('Kh1 kg8 qc8 Nd5'), 'Faça o garfo com o cavalo branco', ['d5e7']),
      lance(F('Ka1 kd7 rh7 Ng4'), 'Faça o garfo com o cavalo branco', ['g4f6']),
      lance(F('Kh1 kc8 rg6 Nd5'), 'Faça o garfo com o cavalo branco', ['d5e7']),
      mc('Garfo real é quando o cavalo ataca…', ['O rei e a dama', 'Dois peões'], 0),
      lance(F('Kh1 kb8 qf8 Nc5'), 'Faça o garfo com o cavalo branco', ['c5d7'])
    ]),
    avaliacao: [
      lance(F('Kh1 ka8 qd7 Nc4'), 'Faça o garfo com o cavalo branco', ['c4b6']),
      lance(F('Kh1 kg6 rc8 Nd5'), 'Faça o garfo com o cavalo branco', ['d5e7']),
      mc('Por que o garfo com xeque é tão forte?', ['O adversário precisa salvar o rei primeiro', 'Porque o cavalo vale mais'], 0),
      lance(F('Ka1 kd6 rh8 Ng5'), 'Faça o garfo com o cavalo branco', ['g5f7'])
    ] });
}
{
  const P = F('Kh1 kh8 Pd4 nc6 ne6'), Q = F('Kh1 kg8 ra8 Qd1');
  aula({ titulo: 'Garfo de peão e de dama', icone: '🍽️', ilustra: 'garfo',
    objetivo: 'Ver que outras peças também fazem garfo: o peão (duas casas na diagonal) e a dama (com xeque).',
    atividade: 'Partidas com desafio: tentar fazer um garfo com uma peça que não seja o cavalo.',
    abertura: 'Não é só o cavalo: até o peão garfa!',
    teoria: [
      passo(P, 'Até o **peão** pode fazer garfo! Ele ataca duas casas na diagonal.', { ilustra: 'garfo' }),
      passo(P, 'O peão branco avança e ataca os dois cavalos pretos.', { animacao: ['d4d5'] }),
      passo(P, 'Sua vez: faça o garfo com o peão branco!', { pose: 'curioso', interativo: { lance: 'd4d5', acerto: 'Garfo de peão!' } }),
      passo(Q, 'A dama branca também garfa: xeque no rei e ataque na torre!', { animacao: ['d1d5'] }),
      passo(Q, 'Sua vez: faça o garfo com a dama branca!', { interativo: { lance: 'd1d5', acerto: 'Garfo de dama!' } }),
      passo(ini, 'Resumo: peão, dama, torre, bispo e até o rei podem fazer garfo. Fique de olho!', { pose: 'aprovando' })
    ],
    exercicios: ex('Garfos', [
      lance(F('Ka1 kb7 Pd2 ne4 nc4'), 'Faça o garfo com o peão branco', ['d2d3']),
      lance(F('Ke3 kc8 Pf2 ng5 be5'), 'Faça o garfo com o peão branco', ['f2f4']),
      lance(F('Kf1 kd8 Qc3 ba4'), 'Faça o garfo com a dama branca', ['c3a5']),
      mc('Quais peças podem fazer garfo?', ['Todas, até o peão e o rei', 'Só o cavalo'], 0),
      mc('O peão branco está fazendo garfo?', ['Sim', 'Não'], 0, 'Ele ataca o cavalo de d6 e o bispo de f6.', { fen: F('Kh1 kh8 Pe5 nd6 bf6', 'b') })
    ]),
    avaliacao: [
      lance(F('Kh1 kh8 Pb4 na6 nc6'), 'Faça o garfo com o peão branco', ['b4b5']),
      lance(F('Kf2 kh7 Qe5 bc6'), 'Faça o garfo com a dama branca', ['e5c7']),
      mc('No garfo de peão, o peão ataca…', ['Duas casas na diagonal da frente', 'Duas casas para trás'], 0),
      mc('O garfo da dama fica mais forte quando…', ['Um dos alvos é o rei (xeque)', 'A dama fica parada'], 0)
    ] });
}
{
  const T = F('Ke1 kg8 Ra1 nb4');
  aula({ titulo: 'Defesa contra o garfo', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Ver o garfo antes que aconteça e se defender: proteger a casa ou tirar as peças do lugar.',
    atividade: 'Partidas com a pergunta mágica: "onde o cavalo dele pode garfar?" antes de cada lance.',
    abertura: 'Quem conhece o garfo também sabe se defender dele!',
    teoria: [
      passo(ini, 'Quem conhece o garfo também sabe se **defender** dele!', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(T, 'O cavalo preto ameaça um garfo em c2: xeque no rei e ataque na torre!', { setas: [{ de: 'b4', para: 'c2', cor: 'vermelho' }] }),
      passo(T, 'Defesa 1: proteja a casa. Leve o rei branco para ==d1==, de olho em c2.', { pose: 'curioso', interativo: { lance: 'e1d1', acerto: 'Casa protegida!' } }),
      passo(T, 'Defesa 2: tire uma das peças do lugar. A torre branca sai de a1, e o garfo não pega mais nada.', { animacao: ['a1a4'] }),
      passo(ini, 'Resumo: veja onde o cavalo dele pode pular. Proteja a casa ou tire as peças de lá!', { pose: 'aprovando' })
    ],
    exercicios: ex('Defesa', [
      lance(F('Ke1 kg8 Ra1 nd4'), 'Proteja a casa c2: leve o rei branco para d1', ['e1d1']),
      lance(F('Ke1 kh6 Qb2 nf4'), 'Proteja a casa d3: leve a dama branca para d2', ['b2d2']),
      mc('Contra um garfo, o melhor é…', ['Ver antes e proteger a casa', 'Esperar o garfo acontecer'], 0),
      mc('Qual é a ameaça do cavalo preto?', ['Garfo no rei e na torre brancos', 'Nenhuma'], 0, 'Em c2, o cavalo ataca o rei de e1 e a torre de a1.', { fen: F('Ke1 kg8 Ra1 ne3') }),
      lance(F('Kh1 kh8 Rd1 Rf1 ng4'), 'Proteja a casa e3: leve a torre branca de d1 para d3', ['d1d3'])
    ]),
    avaliacao: [
      lance(F('Kg1 kh8 Rc1 Re1 nf4'), 'Proteja a casa d3: leve a torre branca de c1 para c3', ['c1c3']),
      mc('O que fazer quando o adversário ameaça um garfo?', ['Proteger a casa ou tirar as peças do lugar', 'Nada'], 0),
      lance(F('Kh1 kc8 rg8 Nf5', 'b'), 'Tire a torre preta da casa do garfo: leve ela para h8', ['g8h8']),
      mc('Ver o garfo antes fica mais fácil quando você…', ['Olha para onde o cavalo dele pode pular', 'Joga bem rápido'], 0)
    ] });
}
{
  const M = F('Kg1 kh8 pg7 ph7 Rd1 Ne5');
  aula({ titulo: 'O mate em 1 escondido', icone: '🔍', ilustra: 'lupa',
    objetivo: 'Antes de cada lance, procurar todos os xeques: pode haver um mate em 1 escondido.',
    atividade: 'Partidas com a regra do detetive: antes de jogar, o aluno aponta todos os xeques que tem.',
    abertura: 'Detetives do mate: procurem os xeques!',
    teoria: [
      passo(ini, 'Regra de ouro: antes de jogar, procure **todos os xeques**. Pode ter um mate escondido!', { pose: 'pensativo', ilustra: 'lupa' }),
      passo(M, 'Aqui as brancas têm dois xeques. Qual deles é mate?', { setas: [{ de: 'd1', para: 'd8', cor: 'vermelho' }, { de: 'e5', para: 'f7', cor: 'vermelho' }] }),
      passo(M, 'Sua vez: dê o xeque-mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d8', acerto: 'Achou o mate!' } }),
      passo(ini, 'Primeiro procure xeques, depois capturas, depois ameaças. Nessa ordem!', { pose: 'atencao' }),
      passo(ini, 'Resumo: todo lance começa com a pergunta: "tenho um xeque? É mate?"', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate em 1', [
      lance(F('Kh1 kg8 pf7 pg7 ph7 Qb3 Rc1'), 'Dê xeque-mate com a torre branca', ['c1c8']),
      lance(F('Kh1 kh8 rg8 pg7 ph7 Ng5'), 'Dê xeque-mate com o cavalo branco', ['g5f7']),
      lance(F('Kg6 kg8 Qd1'), 'Dê xeque-mate com a dama branca', ['d1d8']),
      lance(F('Kb6 kb8 Re1'), 'Dê xeque-mate com a torre branca', ['e1e8']),
      lance(F('Kf6 kh8 Qg1'), 'Dê xeque-mate com a dama branca', ['g1g7'])
    ]),
    avaliacao: [
      lance(F('Kh1 kg8 pf7 pg7 ph7 Qe2'), 'Dê xeque-mate com a dama branca', ['e2e8']),
      lance(F('Kh1 ka8 rb8 pa7 pb7 Ne8'), 'Dê xeque-mate com o cavalo branco', ['e8c7']),
      lance(F('Kb6 ka8 Rh7'), 'Dê xeque-mate com a torre branca', ['h7h8']),
      mc('Antes de jogar, o que procurar primeiro?', ['Os xeques', 'Os lances de peão'], 0)
    ] });
}
aula({ titulo: 'Caça às táticas', icone: '🏹', ilustra: 'alvo',
  objetivo: 'Revisar ataque duplo, garfos (cavalo, peão e dama) e o mate em 1.',
  atividade: 'Caça às táticas em equipes: cada garfo, ataque duplo ou mate encontrado vale uma estrela.',
  abertura: 'Hoje vamos caçar garfos e mates!',
  teoria: [
    passo(ini, 'Caça às táticas! Garfos, ataques duplos e mates escondidos.', { pose: 'comemorando', ilustra: 'alvo' }),
    passo(F('Kh1 ke8 ra8 Nd5'), 'Garfo de cavalo: xeque no rei e ataque na torre.', { animacao: ['d5c7'] }),
    passo(F('Kh1 kh8 Pg4 nf6 nh6'), 'Garfo de peão: um passo e dois cavalos atacados.', { animacao: ['g4g5'] }),
    passo(ini, 'Agora é caça às táticas. Valendo estrelinha!', { pose: 'aprovando' })
  ],
  exercicios: ex('Caça às táticas', [
    lance(F('Kh1 kg8 qe8 Nd5'), 'Faça o garfo com o cavalo branco', ['d5f6']),
    lance(F('Kh1 kh8 Pb3 na5 nc5'), 'Faça o garfo com o peão branco', ['b3b4']),
    lance(F('Kh1 kg8 pf7 pg7 ph7 Rd2'), 'Dê xeque-mate com a torre branca', ['d2d8']),
    lance(F('Kh3 kd7 Qc5 bb3'), 'Faça o garfo com a dama branca', ['c5b5']),
    mc('Qual tática ataca duas peças de uma vez?', ['Ataque duplo', 'Roque'], 0)
  ]),
  avaliacao: [
    lance(F('Kh1 kh7 rd7 Ne4'), 'Faça o garfo com o cavalo branco', ['e4f6']),
    lance(F('Kh1 kg8 pf7 pg7 ph7 Qc2'), 'Dê xeque-mate com a dama branca', ['c2c8']),
    lance(F('Kh1 kh8 Pd3 nc5 ne5'), 'Faça o garfo com o peão branco', ['d3d4']),
    mc('Antes de jogar, procure primeiro…', ['Xeques, capturas e ameaças', 'Só lances de peão'], 0)
  ] });
aula({ titulo: 'Revisão do ano', icone: '⭐', ilustra: 'festa',
  objetivo: 'Revisar o 2º ano: segurança das peças, abertura, mates e garfos.',
  atividade: 'Gincana de revisão em equipes, com uma estação para cada tema do ano.',
  abertura: 'Quatro paradas para lembrar tudo do ano!',
  teoria: [
    passo(ini, 'Revisão do 2º ano! Vamos lembrar tudo em quatro paradas.', { pose: 'apresentando', ilustra: 'festa' }),
    passo(F('Kg1 kg8 Bb2 nf6'), 'Parada 1: peça pendurada é presente!', { setas: [{ de: 'b2', para: 'f6', cor: 'vermelho' }] }),
    passo(ini, 'Parada 2: centro, desenvolvimento e roque.', { animacao: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1'] }),
    passo(F('Kh1 kg8 pf7 pg7 ph7 Rd3'), 'Parada 3: os mates, como o do corredor.', { animacao: ['d3d8'] }),
    passo(F('Kh1 kg8 qe8 Nd7'), 'Parada 4: as táticas, como o garfo do cavalo.', { animacao: ['d7f6'] }),
    passo(ini, 'Agora é com vocês: gincana de revisão!', { pose: 'aprovando' })
  ],
  exercicios: ex('Revisão do ano', [
    lance(F('Kg1 kg8 Rc1 nc6'), 'Capture o cavalo preto pendurado com a torre branca', ['c1c6']),
    lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6']), 'Desenvolva o bispo branco para b5', ['f1b5']),
    lance(F('Kh1 kh8 pg7 ph7 Rb1'), 'Dê xeque-mate com a torre branca', ['b1b8']),
    lance(F('Kh1 kc8 qg8 Nf5'), 'Faça o garfo com o cavalo branco', ['f5e7']),
    lance(depoisDe(['d7d5'], F('Kg1 kg8 Pe5 pd7', 'b')), 'Capture en passant com o peão branco', ['e5d6'])
  ]),
  avaliacao: [
    lance(F('Kh1 kh8 Pf3 ne5 ng5'), 'Faça o garfo com o peão branco', ['f3f4']),
    lance(F('Kh1 ka8 rb8 pa7 pb7 Nb5'), 'Dê xeque-mate com o cavalo branco', ['b5c7']),
    mc('2 atacantes contra 1 defensor:', ['Pode capturar', 'Melhor não capturar'], 0),
    lance(F('Kh1 kg8 pf7 pg7 ph7 Re3'), 'Dê xeque-mate com a torre branca', ['e3e8'])
  ] });
aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'festa',
  objetivo: 'Jogar o torneio de encerramento com tudo o que aprendemos: anotar, cumprimentar e procurar táticas.',
  atividade: 'Torneio de encerramento (sistema suíço, 3 ou 4 rodadas) e entrega das conquistas do ano.',
  abertura: 'Último dia: torneio de encerramento!',
  teoria: [
    passo(ini, 'Último dia: torneio de encerramento!', { pose: 'comemorando', ilustra: 'festa' }),
    passo(ini, 'Regras do torneio: cumprimente, anote os lances, e peça tocada é peça jogada.', { pose: 'atencao' }),
    passo(ini, 'Na dúvida, levante a mão e chame o árbitro: o professor!'),
    passo(ini, 'Boa sorte e parabéns pelo ano!', { pose: 'aprovando' })
  ],
  exercicios: ex('Aquecimento', [
    mc('Peça tocada é…', ['Peça jogada', 'Peça esquecida'], 0),
    mc('No começo e no fim da partida, a gente…', ['Cumprimenta o adversário', 'Vai embora'], 0),
    mc('Como se anota "o bispo captura em f7, com xeque"?', ['Bxf7+', 'Bf7#', 'f7B'], 0),
    lance(F('Kg6 kg8 Rc2'), 'Dê xeque-mate com a torre branca', ['c2c8'])
  ]),
  avaliacao: [
    lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']), 'Dê xeque-mate com a dama branca', ['h5f7']),
    mc('Quando o rei afogado não tem lance, o jogo…', ['Empata', 'Termina com vitória'], 0),
    lance(F('Kh1 kh8 rg8 pg7 ph7 Ne5'), 'Dê xeque-mate com o cavalo branco', ['e5f7'])
  ] });

module.exports = A;
