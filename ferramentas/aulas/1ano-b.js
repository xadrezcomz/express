// 1º ano (6 e 7 anos): aulas 27 a 52 — xeque, xeque-mate, mates básicos, roque, a partida e boas maneiras.
'use strict';
const { F, depoisDe, vai, raios, setasPara, fileira, passo, cor, verde, mc, mcEstado, casa, casaPeca, casaAtacada, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const XM = ['Xeque', 'Xeque-mate'];
const XMA = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const XMA_P = 'Xeque, mate ou afogamento?';
const PEOES_G = 'pf7 pg7 ph7';

// ================================================================ 3º BIMESTRE: xeque e xeque-mate
aula({ titulo: 'Xeque!', icone: '🚨', ilustra: 'perigo',
  objetivo: 'Reconhecer e dar xeque: o rei atacado.',
  atividade: 'Quando alguém der xeque nas partidas da turma, fala baixinho "xeque!" e levanta a mão.',
  abertura: 'Quando o rei é atacado, a gente avisa: xeque!',
  teoria: [
    passo(F('Ke1 kh8 re8'), 'Quando o rei está atacado, é **xeque**!', { pose: 'apresentando', ilustra: 'perigo', setas: [{ de: 'e8', para: 'e1', cor: 'vermelho' }] }),
    passo(F('Ke1 kh8 re8'), 'Xeque é um aviso: "cuidado, seu rei está em perigo!". A torre preta deu xeque no rei branco.', { pose: 'atencao' }),
    passo(F('Kh1 ke8 Ra1'), 'Você também pode dar xeque!', { animacao: ['a1a8'] }),
    passo(F('Kg1 ke8 Rd2 pe7'), 'Sua vez: dê xeque no rei preto com a torre branca!', { pose: 'curioso', interativo: { lance: 'd2d8', acerto: 'Xeque! O rei preto está em perigo.' } }),
    passo(F('Kh1 ke8 Bb5', 'b'), 'Todas as peças podem dar xeque: até o bispo, pela diagonal.', { setas: [{ de: 'b5', para: 'e8', cor: 'vermelho' }] }),
    passo(ini, 'Resumo: rei atacado é xeque!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Xeque', itens: [
    mc('O rei branco está em xeque?', ['Sim', 'Não'], 0, 'A torre preta ataca o rei pela coluna.', { fen: F('Ke1 kh8 re8') }),
    mc('O rei branco está em xeque?', ['Sim', 'Não'], 1, 'A torre preta está em outra coluna.', { fen: F('Ke1 kh8 rd8') }),
    lance(F('Kh1 ke8 Nc4'), 'Dê xeque com o cavalo branco', ['c4d6'], 'O cavalo ataca em L.'),
    lance(F('Kh1 ke8 Bf1'), 'Dê xeque com o bispo branco', ['f1b5'], 'Procure a diagonal do rei preto.'),
    mc('O rei preto está em xeque?', ['Sim', 'Não'], 0, null, { fen: F('Kh1 ke8 Bb5', 'b') })
  ] },
  avaliacao: [
    lance(F('Kc1 kh8 Rb2 ph7'), 'Dê xeque com a torre branca', ['b2b8']),
    mc('O que é xeque?', ['O rei está atacado', 'O rei ganhou'], 0),
    lance(F('Kh1 ke8 Na6'), 'Dê xeque com o cavalo branco', ['a6c7']),
    mc('O rei branco está em xeque?', ['Sim', 'Não'], 1, null, { fen: F('Ke1 kh8 rb4') })
  ] });

{
  const X1 = F('Ke1 kh8 re8'), X2 = F('Ke1 kh8 re8 bb5');
  aula({ titulo: 'Fugindo do xeque', icone: '🏃', ilustra: 'corre',
    objetivo: 'Sair do xeque fugindo com o rei para uma casa segura.',
    atividade: 'Pega-pega do rei: o rei só pode fugir para casas que ninguém ataca.',
    abertura: 'Levou xeque? Primeiro jeito de escapar: fugir!',
    teoria: [
      passo(X1, 'Quando o seu rei leva xeque, você **precisa** salvar ele na hora!', { pose: 'apresentando', ilustra: 'perigo' }),
      passo(X1, 'Primeiro jeito: o rei **foge** para uma casa segura.', { ilustra: 'corre', destaques: verde(vai(X1, 'e1')) }),
      passo(X1, 'Ele não pode ficar na linha da torre: a casa e2 continua atacada.', { pose: 'atencao', setas: [{ de: 'e8', para: 'e2', cor: 'vermelho' }] }),
      passo(X1, 'Fuja do xeque: leve o rei branco para ==d2==.', { pose: 'curioso', interativo: { lance: 'e1d2', acerto: 'Ufa! O rei escapou.' } }),
      passo(X2, 'Cuidado com as outras peças pretas: agora só **3 casas** são seguras.', { pose: 'pensativo', destaques: verde(vai(X2, 'e1')) }),
      passo(X1, 'Resumo: rei em xeque foge para uma casa que ninguém ataca.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Fuja!', itens: [
      casaPeca(X1, 'Toque numa casa onde o rei pode ir', 'e1'),
      casaPeca(F('Kd4 kh8 rd8'), 'Toque numa casa onde o rei pode ir', 'd4', 'Saia da coluna da torre preta.'),
      casaPeca(F('Kg1 ka8 qg8'), 'Toque numa casa onde o rei pode ir', 'g1'),
      mc('Quando o rei está em xeque, eu…', ['Preciso salvar o rei', 'Posso jogar outra peça qualquer'], 0),
      lance(F('Ka1 kh8 Pa2 rh1'), 'Fuja do xeque com o rei branco', ['a1b2'])
    ] },
    avaliacao: [
      casaPeca(F('Ke4 kh8 re8'), 'Toque numa casa onde o rei pode ir', 'e4'),
      lance(F('Kh1 ka8 Ph2 ra1'), 'Fuja do xeque com o rei branco', ['h1g2']),
      mc('O rei pode fugir para uma casa atacada?', ['Sim', 'Não'], 1),
      casaPeca(F('Kb2 kh8 rb8'), 'Toque numa casa onde o rei pode ir', 'b2')
    ] });
}

aula({ titulo: 'Tapando o xeque', icone: '🧱', ilustra: 'muro',
  objetivo: 'Sair do xeque colocando uma peça no caminho (bloqueio).',
  atividade: 'Muro humano: dois alunos fazem o xeque com os braços e um terceiro entra na frente.',
  abertura: 'Segundo jeito de escapar do xeque: construir um muro!',
  teoria: [
    passo(F('Ke1 kh8 Rd2 re8'), 'Segundo jeito: colocar uma peça **na frente**, como um muro!', { pose: 'apresentando', ilustra: 'muro', setas: [{ de: 'e8', para: 'e1', cor: 'vermelho' }] }),
    passo(F('Ke1 kh8 Rd2 re8'), 'Tape o xeque: leve a torre branca para ==e2==.', { pose: 'curioso', interativo: { lance: 'd2e2', acerto: 'Muro levantado! O rei está protegido.' } }),
    passo(F('Ke1 kh8 Pc2 bb4'), 'Até um peão pode ser o muro.', { setas: [{ de: 'b4', para: 'e1', cor: 'vermelho' }] }),
    passo(F('Ke1 kh8 Pc2 bb4'), 'Tape o xeque com o peão branco!', { pose: 'curioso', interativo: { lance: 'c2c3', acerto: 'Isso! O peão salvou o rei.' } }),
    passo(F('Ke1 kh8 nd3'), 'Atenção: xeque de **cavalo** não tem muro, porque o cavalo pula!', { pose: 'atencao', setas: [{ de: 'd3', para: 'e1', cor: 'vermelho' }] }),
    passo(ini, 'Resumo: dá para fugir ou tapar o xeque.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Muro!', itens: [
    lance(F('Kg1 kh8 Rb2 rg8'), 'Tape o xeque com a torre branca', ['b2g2']),
    lance(F('Ke1 kh8 Nf3 qa5'), 'Tape o xeque com o cavalo branco', ['f3d2']),
    mc('Tapar o xeque é…', ['Colocar uma peça na frente', 'Tirar o rei do tabuleiro'], 0),
    mc('Qual peça branca pode tapar o xeque?', ['O peão branco', 'O rei branco'], 0, null, { fen: F('Ke1 kh8 Pc2 bb4') }),
    mc('Dá para tapar o xeque de um cavalo?', ['Sim', 'Não, o cavalo pula'], 1)
  ] },
  avaliacao: [
    lance(F('Ka1 kh8 Rb2 rh1'), 'Tape o xeque com a torre branca', ['b2b1']),
    lance(F('Ke1 kh8 Bc1 qe5'), 'Tape o xeque com o bispo branco', ['c1e3']),
    mc('Quantos jeitos de sair do xeque aprendemos até agora?', ['1: fugir', '2: fugir e tapar'], 1),
    mc('O muro fica…', ['Entre o rei e quem dá xeque', 'Atrás do rei'], 0)
  ] });

aula({ titulo: 'Capturando quem dá xeque', icone: '🎯', ilustra: 'alvo',
  objetivo: 'Sair do xeque capturando a peça atacante; os três jeitos de sair do xeque.',
  atividade: 'Três dedinhos: 1 fugir, 2 tapar, 3 capturar. A turma mostra a resposta em cada posição.',
  abertura: 'Terceiro jeito de escapar do xeque: capturar quem atacou!',
  teoria: [
    passo(F('Ke1 kh6 Ra8 re8'), 'Terceiro jeito: **capturar** quem deu o xeque!', { pose: 'apresentando', ilustra: 'alvo', setas: [{ de: 'e8', para: 'e1', cor: 'vermelho' }, { de: 'a8', para: 'e8', cor: 'amarelo' }] }),
    passo(F('Ke1 kh6 Ra8 re8'), 'Capture a torre preta com a torre branca!', { pose: 'curioso', interativo: { lance: 'a8e8', acerto: 'Nham! Fim do perigo.' } }),
    passo(F('Ke1 kh8 qe2'), 'O próprio rei pode capturar, se a peça estiver sozinha.', { setas: [{ de: 'e2', para: 'e1', cor: 'vermelho' }] }),
    passo(F('Ke1 kh8 qe2'), 'Capture a dama preta com o rei branco!', { pose: 'curioso', interativo: { lance: 'e1e2', acerto: 'O rei capturou a dama!' } }),
    passo(ini, 'Os três jeitos de sair do xeque: **fugir**, **tapar** ou **capturar**!', { pose: 'gesto-tres', ilustra: 'tres' }),
    passo(ini, 'Resumo: em todo xeque, procure os três jeitos.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Capture!', itens: [
    lance(F('Kg1 kh8 Bb2 qg7'), 'Capture a dama preta', ['b2g7']),
    lance(F('Ke1 kh8 Nc6 bb4'), 'Capture o bispo preto', ['c6b4']),
    lance(F('Kh1 ka8 Ph2 ng3'), 'Capture o cavalo preto', ['h2g3'], 'O peão captura na diagonal.'),
    mc('Quais são os três jeitos de sair do xeque?', ['Fugir, tapar e capturar', 'Correr, pular e gritar'], 0)
  ] },
  avaliacao: [
    lance(F('Ka1 kh6 Rd8 rd1'), 'Capture a torre preta', ['d8d1']),
    lance(F('Ke1 kh8 qd2'), 'Capture a dama preta com o rei branco', ['e1d2']),
    mc('Como sair deste xeque capturando?', ['O cavalo branco captura o bispo preto', 'O rei branco captura o bispo preto'], 0, null, { fen: F('Ke1 kh8 Nc6 bb4') }),
    mc('O rei pode capturar uma peça protegida?', ['Sim', 'Não, ele ficaria em xeque'], 1)
  ] });

aula({ titulo: 'Xeque-mate!', icone: '🏆', ilustra: 'trofeu',
  objetivo: 'Entender o xeque-mate: xeque sem fuga, sem muro e sem captura.',
  atividade: 'Caça ao mate: o professor monta 3 posições no tabuleiro grande; a turma vota "xeque" ou "mate".',
  abertura: 'Chegou a hora da jogada mais importante: o xeque-mate!',
  teoria: [
    passo(F('Kg6 kh8 Ra8', 'b'), '**Xeque-mate** é quando o rei está em xeque e **não tem como escapar**. Fim de jogo!', { pose: 'surpreso', ilustra: 'trofeu' }),
    passo(F('Kg6 kh8 Ra8', 'b'), 'O rei preto não pode fugir, ninguém tapa e ninguém captura a torre.', { destaques: cor(['g7', 'h7', 'g8'], 'vermelho'), setas: [{ de: 'a8', para: 'h8', cor: 'vermelho' }] }),
    passo(F('Kg6 kh8 Rd1'), 'Olha o mate acontecendo!', { animacao: ['d1d8'] }),
    passo(F('Kg6 kh8 Rd1'), 'Sua vez: dê **xeque-mate** com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d8', acerto: 'XEQUE-MATE! Você venceu!' } }),
    passo(F('Kc2 kh8 Ra8', 'b'), 'Xeque-mate é diferente de xeque: no xeque o rei escapa, no mate não!', { pose: 'atencao', destaques: verde(vai(F('Kc2 kh8 Ra8', 'b'), 'h8')) }),
    passo(ini, 'Resumo: xeque-mate é o xeque sem saída. Quem dá mate vence!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Xeque-mate', itens: [
    lance(F('Kg6 kg8 Rb1'), 'Dê xeque-mate com a torre branca', ['b1b8']),
    lance(F('Kb6 kb8 Qh1'), 'Dê xeque-mate com a dama branca', ['h1b7']),
    mcEstado(F('Kg6 kh8 Ra8', 'b'), XMA_P, XMA),
    mcEstado(F('Kc2 kh8 Ra8', 'b'), XMA_P, XMA, 'O rei preto ainda pode fugir.'),
    lance(F('Kh6 kh8 Ra1'), 'Dê xeque-mate com a torre branca', ['a1a8'])
  ] },
  avaliacao: [
    lance(F('Kg6 kh8 Rc1'), 'Dê xeque-mate com a torre branca', ['c1c8']),
    mcEstado(F('Kg6 kh8 Rd8', 'b'), XMA_P, XMA),
    mc('No xeque-mate, o rei…', ['Não consegue escapar', 'Foge para o canto'], 0),
    lance(F('Kf6 kh8 Qg1'), 'Dê xeque-mate com a dama branca', ['g1g7'])
  ] });

aula({ titulo: 'Xeque ou xeque-mate?', icone: '🤔', ilustra: 'lupa',
  objetivo: 'Diferenciar xeque de xeque-mate com as três perguntas: fugir, tapar, capturar.',
  atividade: 'Plaquinhas: cada criança tem uma placa "XEQUE" e outra "MATE" e levanta a certa.',
  abertura: 'Xeque ou xeque-mate? Hoje você vira detetive!',
  teoria: [
    passo(F('Kc2 kh8 Ra8', 'b'), 'Este rei preto está em xeque, mas pode fugir: tem **2 casas** livres.', { pose: 'apresentando', ilustra: 'lupa', destaques: verde(vai(F('Kc2 kh8 Ra8', 'b'), 'h8')) }),
    passo(F('Kg6 kh8 Ra8', 'b'), 'Este não tem nenhuma casa: é **xeque-mate**!', { pose: 'surpreso', destaques: cor(['g7', 'h7', 'g8'], 'vermelho') }),
    passo(F('Kg6 kh8 Ra8 bf3', 'b'), 'Aqui o bispo preto pode capturar a torre. Ufa, não é mate!', { setas: [{ de: 'f3', para: 'a8', cor: 'verde' }] }),
    passo(F('Kg6 kh8 Ra8 rd7', 'b'), 'E aqui a torre preta pode tapar o xeque. Também não é mate!', { setas: [{ de: 'd7', para: 'd8', cor: 'verde' }] }),
    passo(ini, 'Perguntas do detetive: pode **fugir**? Pode **tapar**? Pode **capturar**? Se não, é mate!', { pose: 'gesto-tres', ilustra: 'tres' })
  ],
  exercicios: { instrucao: 'Detetive', itens: [
    mcEstado(F('Kg6 kh8 Rd8', 'b'), 'É xeque ou xeque-mate?', XM),
    mcEstado(F('Kf6 kh8 Rd8', 'b'), 'É xeque ou xeque-mate?', XM, 'O rei preto foge para h7.'),
    mcEstado(F('Kb6 kb8 Qb7', 'b'), 'É xeque ou xeque-mate?', XM),
    mcEstado(F('Kb5 kb8 Qb7', 'b'), 'É xeque ou xeque-mate?', XM, 'O rei preto captura a dama, que está sozinha.'),
    mcEstado(F('Kg6 kh8 Ra8 bf3', 'b'), 'É xeque ou xeque-mate?', XM, 'O bispo preto captura a torre.')
  ] },
  avaliacao: [
    mcEstado(F('Kg6 kg8 Rb8', 'b'), 'É xeque ou xeque-mate?', XM),
    mcEstado(F('Kh6 kh8 Ra8', 'b'), 'É xeque ou xeque-mate?', XM),
    mcEstado(F('Kg6 kh8 Ra8 rd7', 'b'), 'É xeque ou xeque-mate?', XM),
    lance(F('Kg6 kh8 Re1'), 'Dê xeque-mate com a torre branca', ['e1e8'])
  ] });

{
  const E = F('Kc1 kg6 Ra4 Rb5');
  const LAD = ['a4a6', 'g6g7', 'b5b7', 'g7g8', 'a6a8'];
  aula({ titulo: 'O mate da escadinha', icone: '🪜', ilustra: 'escada',
    objetivo: 'Dar o mate com duas torres, subindo degrau por degrau.',
    atividade: 'Escadinha no corpo: duas crianças (as torres) empurram o "rei" degrau por degrau até a parede.',
    abertura: 'Com duas torres, a gente sobe a escada até o xeque-mate!',
    teoria: [
      passo(E, 'Hoje vamos aprender um mate famoso: o **mate da escadinha**! Com duas torres, subindo degrau por degrau.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(E, 'Uma torre fecha uma fileira, e a outra dá xeque na fileira de cima.', { destaques: cor([...fileira(4), ...fileira(5)], 'amarelo') }),
      passo(E, '**Degrau 1**: xeque! O rei preto precisa subir.', { animacao: LAD.slice(0, 1), ilustra: 'escada' }),
      passo(E, '**Degrau 2**: a outra torre sobe e dá xeque de novo!', { animacao: LAD.slice(0, 3), ilustra: 'escada' }),
      passo(E, '**Degrau 3**: xeque-mate! O rei chegou no topo e não tem saída.', { pose: 'comemorando', animacao: LAD, ilustra: 'escada' }),
      passo(F('Kc1 kg8 Ra6 Rb7'), 'Sua vez: suba o último degrau e dê **xeque-mate** com a torre branca!', { pose: 'curioso', interativo: { lance: 'a6a8', acerto: 'Topo da escada: XEQUE-MATE!' } }),
      passo(E, 'Resumo: uma torre segura, a outra sobe. Degrau por degrau!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Escadinha', itens: [
      lance(F('Kc1 kh8 Ra7 Rb1'), 'Dê xeque-mate com a torre branca', ['b1b8']),
      lance(F('Kh1 ka4 Rb2 Rc1'), 'Dê xeque-mate com a torre branca', ['c1a1'], 'A escada também pode ser de lado!'),
      mc('Quantas torres usamos na escadinha?', ['1', '2', '3'], 1),
      lance(F('Kc1 kg7 Ra6 Rb5'), 'Faça a escadinha até o xeque-mate', ['b5b7', 'g7g8', 'a6a8'], 'Primeiro xeque na fileira 7.'),
      mc('Na escadinha, o rei adversário vai para…', ['A beirada do tabuleiro', 'O meio'], 0)
    ] },
    avaliacao: [
      lance(F('Kc1 kh8 Rb7 Ra1'), 'Dê xeque-mate com a torre branca', ['a1a8']),
      lance(F('Kb1 kh5 Rg1 Rf2'), 'Dê xeque-mate com a torre branca', ['f2h2']),
      mc('Por que se chama escadinha?', ['As torres sobem degrau por degrau', 'Tem uma escada desenhada no tabuleiro'], 0),
      mcEstado(F('Kc1 kg8 Ra8 Rb7', 'b'), 'É xeque ou xeque-mate?', XM)
    ] });
}

{
  const V = F('Kh8 ke4 Ra5 Rb6');
  const LAD = ['a5a4', 'e4e3', 'b6b3', 'e3e2', 'a4a2', 'e2e1', 'b3b1'];
  aula({ titulo: 'Praticando a escadinha', icone: '🪜', ilustra: 'escada',
    objetivo: 'Treinar a escadinha em várias direções e em dois lances.',
    atividade: 'Duplas: um aluno faz a escadinha no tabuleiro e o outro conta os degraus em voz alta.',
    abertura: 'A escada pode descer, subir ou ir para o lado. Vamos treinar!',
    teoria: [
      passo(V, 'A escadinha também pode **descer**! Olhe as duas torres empurrando o rei para baixo.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(V, 'Degrau, degrau, degrau...', { animacao: LAD.slice(0, 4) }),
      passo(V, '...e xeque-mate na fileira 1!', { pose: 'comemorando', animacao: LAD }),
      passo(F('Kh8 ke1 Ra2 Rb3'), 'Sua vez: dê o último degrau, xeque-mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'b3b1', acerto: 'Mate! A escada desceu até o fim.' } }),
      passo(V, 'Cuidado: as torres ficam **longe** do rei, senão ele captura uma!', { pose: 'atencao' })
    ],
    exercicios: { instrucao: 'Treino de escadinha', itens: [
      lance(F('Ka1 kh4 Rg2 Rf8'), 'Dê xeque-mate com a torre branca', ['f8h8']),
      lance(F('Kh8 ke2 Ra3 Rb6'), 'Faça a escadinha até o xeque-mate', ['b6b2', 'e2e1', 'a3a1']),
      lance(F('Ka8 ke8 Rh7 Rg1'), 'Dê xeque-mate com a torre branca', ['g1g8']),
      mc('A escadinha precisa de…', ['Duas torres trabalhando juntas', 'Só o rei'], 0),
      mcEstado(F('Kh8 ke1 Ra2 Rb1', 'b'), 'É xeque ou xeque-mate?', XM)
    ] },
    avaliacao: [
      lance(F('Kh1 ka5 Rb8 Rc1'), 'Dê xeque-mate com a torre branca', ['c1a1']),
      lance(F('Kh8 ke1 Ra2 Rb3'), 'Dê xeque-mate com a torre branca', ['b3b1']),
      mc('Por que as torres ficam longe do rei preto?', ['Senão ele captura uma torre', 'Porque fica mais bonito'], 0),
      mcEstado(F('Ka8 ke8 Rh7 Rg8', 'b'), 'É xeque ou xeque-mate?', XM)
    ] });
}

aula({ titulo: 'O mate do beijo', icone: '😘', ilustra: 'beijo',
  objetivo: 'Dar o mate com dama protegida pelo rei, encostada no rei adversário.',
  atividade: 'Dramatização: a "dama" encosta no "rei" e o "rei amigo" fica atrás protegendo.',
  abertura: 'A dama dá um beijinho no rei adversário... e é mate!',
  teoria: [
    passo(F('Kb6 kb8 Qh1'), 'Este é o **mate do beijo**: a dama encosta no rei adversário, com o seu rei protegendo.', { pose: 'apresentando', ilustra: 'beijo' }),
    passo(F('Kb6 kb8 Qh1'), 'A dama dá um beijinho... e é xeque-mate!', { animacao: ['h1b7'], ilustra: 'beijo' }),
    passo(F('Kb6 kb8 Qb7', 'b'), 'O rei preto não pode capturar a dama, porque o rei branco protege.', { destaques: [...cor(['b6'], 'azul'), ...cor(['b7'], 'amarelo')] }),
    passo(F('Kb5 kb8 Qb7', 'b'), 'Sem a proteção do rei, o rei preto captura a dama. Não é mate!', { pose: 'atencao' }),
    passo(F('Kf6 kf8 Qa2'), 'Sua vez: dê o mate do beijo com a dama branca!', { pose: 'curioso', interativo: { lance: 'a2f7', acerto: 'Smack! Mate do beijo!' } }),
    passo(ini, 'Resumo: dama encostada no rei, com o seu rei protegendo.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Mate do beijo', itens: [
    lance(F('Kd6 kd8 Qh3'), 'Dê xeque-mate com a dama branca', ['h3d7']),
    lance(F('Kg6 kg8 Qa1'), 'Dê xeque-mate com a dama branca', ['a1g7']),
    lance(F('Kc3 ka1 Qh2'), 'Dê xeque-mate com a dama branca', ['h2b2']),
    mcEstado(F('Kb5 kb8 Qb7', 'b'), 'É xeque ou xeque-mate?', XM),
    mc('No mate do beijo, quem protege a dama?', ['O rei', 'Um peão', 'Ninguém'], 0)
  ] },
  avaliacao: [
    lance(F('Ke6 ke8 Qa3'), 'Dê xeque-mate com a dama branca', ['a3e7']),
    lance(F('Kh6 kh8 Qg1'), 'Dê xeque-mate com a dama branca', ['g1g7']),
    mc('Por que se chama mate do beijo?', ['A dama encosta no rei adversário', 'A dama fica bem longe'], 0),
    mcEstado(F('Kf6 kf8 Qf7', 'b'), 'É xeque ou xeque-mate?', XM)
  ] });

aula({ titulo: 'O mate do corredor', icone: '🚪', ilustra: 'corredor',
  objetivo: 'Dar o mate na última fileira e aprender a abrir a "janelinha" do rei.',
  atividade: 'Corredor com cadeiras: o "rei" fica preso atrás dos "peões" e a "torre" entra pela frente.',
  abertura: 'O rei escondido atrás dos peões pode ficar preso num corredor!',
  teoria: [
    passo(F('Kg1 kg8 Ra1 ' + PEOES_G), 'Olha o rei preto escondido atrás dos seus peões. Parece seguro...', { pose: 'pensativo', ilustra: 'corredor' }),
    passo(F('Kg1 kg8 Ra1 ' + PEOES_G), '...mas os peões fecham a saída! O rei está preso num **corredor**.', { destaques: cor(['f7', 'g7', 'h7'], 'vermelho') }),
    passo(F('Kg1 kg8 Ra1 ' + PEOES_G), 'A torre entra pela fileira 8: xeque-mate!', { animacao: ['a1a8'], ilustra: 'corredor' }),
    passo(F('Kg1 kg8 Re1 ' + PEOES_G), 'Sua vez: dê o mate do corredor com a torre branca!', { pose: 'curioso', interativo: { lance: 'e1e8', acerto: 'Mate do corredor!' } }),
    passo(F('Kg1 kg8 Ra1 pf7 pg7 ph6'), 'Dica de ouro: abra uma **janelinha** para o seu rei, avançando um peãozinho.', { pose: 'atencao', destaques: verde(['h7']) }),
    passo(ini, 'Resumo: cuidado com o rei preso atrás dos peões!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Mate do corredor', itens: [
    lance(F('Kg1 kg8 Rd1 ' + PEOES_G), 'Dê xeque-mate com a torre branca', ['d1d8']),
    lance(F('Kg1 kb8 Qe1 pa7 pb7 pc7'), 'Dê xeque-mate com a dama branca', ['e1e8']),
    lance(F('Kg1 kh8 Rc1 pg7 ph7'), 'Dê xeque-mate com a torre branca', ['c1c8']),
    mcEstado(F('Kg1 kg8 Ra8 pf7 pg7 ph6', 'b'), 'É xeque ou xeque-mate?', XM, 'A janelinha salvou o rei preto.'),
    mc('Como evitar o mate do corredor?', ['Abrir uma janelinha para o rei', 'Deixar todos os peões juntinhos'], 0)
  ] },
  avaliacao: [
    lance(F('Kg1 kg8 Rb2 ' + PEOES_G), 'Dê xeque-mate com a torre branca', ['b2b8']),
    lance(F('Kb1 kg8 Qd2 ' + PEOES_G), 'Dê xeque-mate com a dama branca', ['d2d8']),
    mcEstado(F('Kg1 kg8 Re8 ' + PEOES_G, 'b'), 'É xeque ou xeque-mate?', XM),
    mc('No mate do corredor, quem prende o rei?', ['Os próprios peões dele', 'A dama'], 0)
  ] });

aula({ titulo: 'Afogamento: cuidado com o empate!', icone: '🫧', ilustra: 'empate',
  objetivo: 'Reconhecer o afogamento (empate) e evitá-lo quando se está ganhando.',
  atividade: 'Cada aluno monta no tabuleiro um afogamento e um xeque-mate com rei e dama; o colega confere.',
  abertura: 'Cuidado! Às vezes quem está ganhando deixa o jogo empatar.',
  teoria: [
    passo(F('Kc1 ka8 Qb6', 'b'), 'Atenção: se o rei **não está em xeque** e o jogador **não tem nenhum lance**, é **afogamento**. E afogamento é **empate**!', { pose: 'atencao', ilustra: 'empate' }),
    passo(F('Kc1 ka8 Qb6', 'b'), 'O rei preto não está em xeque, mas todas as casas em volta estão atacadas.', { destaques: cor(['a7', 'b7', 'b8'], 'vermelho') }),
    passo(F('Kc1 ka8 Qc5'), 'Quem está ganhando precisa tomar cuidado! Este lance da dama afoga o rei: empate!', { pose: 'surpreso', animacao: ['c5b6'] }),
    passo(F('Kb6 ka8 Qc1'), 'Sua vez: dê xeque-mate com a dama branca, sem afogar!', { pose: 'curioso', interativo: { lance: 'c1c8', acerto: 'Mate de verdade! Nada de empate.' } }),
    passo(ini, 'Resumo: xeque-mate é vitória. Afogamento é empate!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Mate ou afogamento?', itens: [
    mcEstado(F('Kc1 ka8 Qb6', 'b'), XMA_P, XMA),
    mcEstado(F('Kb6 ka8 Qc8', 'b'), XMA_P, XMA),
    mcEstado(F('Kf7 kh8 Qg6', 'b'), XMA_P, XMA),
    mc('Afogamento é…', ['Vitória', 'Empate', 'Derrota'], 1),
    lance(F('Kb6 ka8 Qc1'), 'Dê xeque-mate com a dama branca', ['c1c8'])
  ] },
  avaliacao: [
    mcEstado(F('Kg6 kh8 Qf7', 'b'), XMA_P, XMA),
    mcEstado(F('Kg6 kh8 Qe8', 'b'), XMA_P, XMA),
    mcEstado(F('Kc2 kh8 Ra8', 'b'), XMA_P, XMA),
    mc('Se o rei não está em xeque e o jogador não tem lance nenhum, é…', ['Xeque-mate', 'Afogamento (empate)'], 1)
  ] });

{
  const R = F('Ke1 ke8 Ra1 Rh1', 'w', 'KQ'), R1 = F('Ke1 ke8 Rh1', 'w', 'K');
  aula({ titulo: 'O roque', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Fazer o roque pequeno e o grande e conhecer as regras do roque.',
    atividade: 'O rei vai para o castelo: em duplas, cada um faz o roque pequeno e o grande no tabuleiro.',
    abertura: 'Um lance especial: o rei se esconde no castelo!',
    teoria: [
      passo(R, 'Hoje vamos aprender um lance especial: o **roque**! O rei se esconde no **castelo**.', { pose: 'apresentando', ilustra: 'castelo' }),
      passo(R, 'No roque, o rei anda **duas casas** para o lado da torre, e a torre pula para o outro lado dele.', { animacao: ['e1g1'] }),
      passo(R, 'Do lado da dama também dá! É o **roque grande**.', { animacao: ['e1c1'] }),
      passo(R1, 'Sua vez: faça o roque com o rei branco, levando ele até ==g1==.', { pose: 'curioso', interativo: { lance: 'e1g1', acerto: 'Rei no castelo!' } }),
      passo(R1, 'Regras: o rei e a torre ainda não podem ter se mexido, e não pode ter ninguém no meio.', { pose: 'atencao', destaques: cor(['f1', 'g1'], 'amarelo') }),
      passo(F('Ke1 kh8 Rh1 ph7 re8', 'w', 'K'), 'E não pode fazer roque para fugir do xeque!', { pose: 'atencao', setas: [{ de: 'e8', para: 'e1', cor: 'vermelho' }] }),
      passo(R, 'Resumo: o roque protege o rei e coloca a torre no jogo!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Roque', itens: [
      lance(F('Ke1 ke8 Ra1', 'w', 'Q'), 'Faça o roque grande com o rei branco', ['e1c1']),
      lance(F('Ke1 ke8 rh8', 'b', 'k'), 'Faça o roque com o rei preto', ['e8g8']),
      mc('O rei branco pode fazer o roque agora?', ['Sim', 'Não, tem uma peça no meio'], 1, null, { fen: F('Ke1 ke8 Rh1 Bf1', 'w', 'K') }),
      mc('No roque, quantas casas o rei anda?', ['1', '2', '3'], 1),
      casaPeca(R1, 'Toque numa casa onde o rei pode ir', 'e1', 'Não se esqueça do roque!')
    ] },
    avaliacao: [
      lance(F('Ke1 ke8 Rh1 Pf2 Pg2 Ph2', 'w', 'K'), 'Faça o roque com o rei branco', ['e1g1']),
      mc('O rei branco pode fazer o roque?', ['Sim', 'Não, ele está em xeque'], 1, null, { fen: F('Ke1 kh8 Rh1 ph7 re8', 'w', 'K') }),
      mc('Depois do roque pequeno, o rei branco fica em…', ['g1', 'e1', 'c1'], 0),
      mc('O roque serve para…', ['Proteger o rei', 'Capturar a dama'], 0)
    ] });
}

aula({ titulo: 'Caça ao mate', icone: '🏹', ilustra: 'alvo',
  objetivo: 'Revisar os mates: escadinha, beijo, corredor e com rei e torre.',
  atividade: 'Caça ao mate em equipes: cada mate encontrado vale uma estrela.',
  abertura: 'Fim do bimestre: vamos caçar xeque-mates!',
  teoria: [
    passo(F('Kc1 kg6 Ra4 Rb5'), 'Lembra da escadinha?', { pose: 'apresentando', animacao: ['a4a6', 'g6g7', 'b5b7', 'g7g8', 'a6a8'], ilustra: 'escada' }),
    passo(F('Kb6 kb8 Qh1'), 'E do mate do beijo?', { animacao: ['h1b7'], ilustra: 'beijo' }),
    passo(F('Kg1 kg8 Ra1 ' + PEOES_G), 'E do corredor?', { animacao: ['a1a8'], ilustra: 'corredor' }),
    passo(ini, 'Agora é caça ao mate. Valendo estrelinha!', { pose: 'comemorando', ilustra: 'estrela' })
  ],
  exercicios: { instrucao: 'Encontre o mate', itens: [
    lance(F('Kg1 kg8 Rd1 ' + PEOES_G), 'Dê xeque-mate com a torre branca', ['d1d8']),
    lance(F('Kd6 kd8 Qa4'), 'Dê xeque-mate com a dama branca', ['a4d7']),
    lance(F('Kc1 kg8 Ra7 Rb1'), 'Dê xeque-mate com a torre branca', ['b1b8']),
    lance(F('Kb6 kb8 Qe2'), 'Dê xeque-mate com a dama branca', ['e2e8']),
    lance(F('Kf7 kh8 Rg1'), 'Dê xeque-mate com a torre branca', ['g1h1']),
    lance(F('Ke6 ke8 Rh1'), 'Dê xeque-mate com a torre branca', ['h1h8'])
  ] },
  avaliacao: [
    lance(F('Kg6 kh8 Rf1'), 'Dê xeque-mate com a torre branca', ['f1f8']),
    lance(F('Kc3 ka1 Qh2'), 'Dê xeque-mate com a dama branca', ['h2b2']),
    lance(F('Kg1 kb8 Re1 pa7 pb7 pc7'), 'Dê xeque-mate com a torre branca', ['e1e8']),
    mcEstado(F('Kh6 kh8 Ra8', 'b'), XMA_P, XMA),
    mcEstado(F('Kf7 kh8 Qg6', 'b'), XMA_P, XMA)
  ] });

// ================================================================ 4º BIMESTRE: jogando de verdade
aula({ titulo: 'Começando a partida: o centro', icone: '🎯', ilustra: 'alvo',
  objetivo: 'Começar a partida ocupando o centro com os peões.',
  atividade: 'Alvo no tabuleiro: marcar as 4 casas do centro com tampinhas e jogar os primeiros lances.',
  abertura: 'Como começar bem? Mirando no centro!',
  teoria: [
    passo(ini, 'Como começar bem uma partida? Mire no **centro**!', { pose: 'apresentando', ilustra: 'alvo', destaques: cor(['d4', 'e4', 'd5', 'e5'], 'amarelo') }),
    passo(ini, 'São **4 casas** no meio, as mais importantes. Quem manda no centro, manda no jogo!', { destaques: verde(['d4', 'e4', 'd5', 'e5']) }),
    passo(ini, 'Jogue o peão branco do rei duas casas, até ==e4==!', { pose: 'curioso', interativo: { lance: 'e2e4', acerto: 'Ótimo começo!' } }),
    passo(ini, 'As pretas fazem o mesmo. Cada um com o seu peão no centro.', { animacao: ['e2e4', 'e7e5'] }),
    passo(ini, 'Bons começos: e4 ou d4. Começos fraquinhos: peões da beirada, como a4 ou h4.', { setas: [{ de: 'e2', para: 'e4', cor: 'verde' }, { de: 'd2', para: 'd4', cor: 'verde' }, { de: 'a2', para: 'a4', cor: 'vermelho' }, { de: 'h2', para: 'h4', cor: 'vermelho' }] }),
    passo(ini, 'Resumo: comece pelo centro!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'O centro', itens: [
    mc('Quais são as casas do centro?', ['d4, e4, d5 e e5', 'a1, h1, a8 e h8'], 0),
    casa('vazio', 'Toque numa casa do centro', ['d4', 'e4', 'd5', 'e5']),
    lance(ini, 'Jogue o peão branco até d4', ['d2d4']),
    mc('Qual é um bom primeiro lance?', ['e4', 'a4', 'h4'], 0, null, { fen: ini }),
    lance(depoisDe(['e2e4', 'e7e5']), 'Jogue o peão branco até d4', ['d2d4'])
  ] },
  avaliacao: [
    casa('vazio', 'Toque numa casa do centro', ['d4', 'e4', 'd5', 'e5']),
    mc('Por que jogar no centro?', ['As peças ficam mais fortes ali', 'Porque é mais bonito'], 0),
    lance(depoisDe(['e2e4']), 'Responda com o peão preto até e5', ['e7e5']),
    mc('Qual é um começo fraquinho?', ['e4', 'd4', 'h4'], 2)
  ] });

{
  const IT = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6']);
  aula({ titulo: 'Tirando as peças de casa', icone: '🚀', ilustra: 'foguete',
    objetivo: 'Desenvolver cavalos e bispos no começo da partida.',
    atividade: 'Corrida do desenvolvimento: quem tira cavalos e bispos primeiro, sem mexer a dama?',
    abertura: 'Depois dos peões, é hora de colocar as peças para jogar!',
    teoria: [
      passo(depoisDe(['e2e4', 'e7e5']), 'Depois dos peões, é hora de **tirar as peças** de casa: cavalos e bispos!', { pose: 'apresentando', ilustra: 'foguete' }),
      passo(depoisDe(['e2e4', 'e7e5']), 'O cavalo vai para f3, atacando o peão preto.', { animacao: ['g1f3'] }),
      passo(IT, 'O bispo sai para c4, mirando no meio.', { animacao: ['f1c4'] }),
      passo(IT, 'Sua vez: tire o bispo branco para ==c4==!', { pose: 'curioso', interativo: { lance: 'f1c4', acerto: 'Bispo no jogo!' } }),
      passo(IT, 'Dica: não mexa a mesma peça duas vezes no começo e deixe a dama guardadinha.', { pose: 'atencao' }),
      passo(IT, 'Resumo: peões no centro, cavalos e bispos para fora e, depois... roque!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Desenvolvimento', itens: [
      lance(depoisDe(['e2e4', 'e7e5']), 'Tire o cavalo branco para f3', ['g1f3']),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3']), 'Tire o cavalo preto para c6', ['b8c6']),
      mc('Quais peças devem sair primeiro?', ['Cavalos e bispos', 'Dama e torres', 'O rei'], 0),
      lance(depoisDe(['d2d4', 'd7d5']), 'Tire o cavalo branco para c3', ['b1c3']),
      mc('Sair com a dama logo no começo é…', ['Arriscado', 'Sempre o melhor'], 0)
    ] },
    avaliacao: [
      lance(IT, 'Tire o bispo branco para b5', ['f1b5']),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3']), 'Tire o cavalo preto para f6', ['g8f6']),
      mc('Depois de tirar cavalos e bispos, o que fazer?', ['O roque', 'Andar com o rei para o meio'], 0),
      mc('O que é desenvolver?', ['Tirar as peças de casa', 'Voltar as peças para casa'], 0)
    ] });
}

{
  const IT = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5']);
  aula({ titulo: 'Roque cedo, rei seguro', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Fazer o roque logo no começo para proteger o rei.',
    atividade: 'Jogar só os 5 primeiros lances de várias partidas: vale ponto quem rocar até o 5º lance.',
    abertura: 'Peças fora de casa? Hora de guardar o rei no castelo!',
    teoria: [
      passo(IT, 'Já tiramos o cavalo e o bispo. O caminho do rei até a torre está livre!', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['f1', 'g1'], 'amarelo') }),
      passo(IT, 'Faça o roque com o rei branco!', { pose: 'curioso', interativo: { lance: 'e1g1', acerto: 'Rei no castelo, seguro!' } }),
      passo(IT, 'Agora o rei está seguro atrás dos peões, e a torre pode entrar no jogo.', { animacao: ['e1g1', 'g8f6'] }),
      passo(IT, 'Rei no meio do tabuleiro é perigoso: ele fica exposto aos ataques.', { pose: 'atencao', destaques: cor(['e1'], 'vermelho') }),
      passo(IT, 'Resumo: centro, peças para fora e roque cedo!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Roque cedo', itens: [
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'g8f6', 'f1e2', 'f8e7']), 'Faça o roque com o rei branco', ['e1g1']),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6', 'd2d3']), 'Faça o roque com o rei preto', ['e8g8']),
      mc('Onde o rei fica mais seguro?', ['No cantinho, depois do roque', 'No meio do tabuleiro'], 0),
      mc('O rei branco já pode fazer o roque?', ['Sim', 'Não, o bispo branco ainda está no caminho'], 1, null, { fen: depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6']) }),
      lance(depoisDe(['d2d4', 'd7d5', 'b1c3', 'b8c6', 'c1f4', 'c8f5', 'd1d2', 'd8d7']), 'Faça o roque grande com o rei branco', ['e1c1'])
    ] },
    avaliacao: [
      lance(depoisDe(['g1f3', 'g8f6', 'g2g3', 'g7g6', 'f1g2', 'f8g7']), 'Faça o roque com o rei branco', ['e1g1']),
      mc('Por que fazer o roque cedo?', ['Para proteger o rei', 'Para perder tempo'], 0),
      mc('Para o roque pequeno das brancas, quais casas precisam estar vazias?', ['f1 e g1', 'a1 e b1'], 0),
      lance(depoisDe(['e2e4', 'e7e5', 'g1f3', 'g8f6', 'f1c4', 'f8c5', 'e1g1']), 'Faça o roque com o rei preto', ['e8g8'])
    ] });
}

{
  const P = depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5']);
  aula({ titulo: 'Cuidado com o mate do pastor', icone: '🐑', ilustra: 'pastor',
    objetivo: 'Conhecer o mate do pastor e saber se defender.',
    atividade: 'Cada dupla tenta o mate do pastor; o colega precisa defender. Depois trocam.',
    abertura: 'Existe uma armadilha famosa logo no começo. Vamos aprender a escapar dela!',
    teoria: [
      passo(ini, 'Cuidado com uma armadilha famosa: o **mate do pastor**!', { pose: 'apresentando', ilustra: 'pastor' }),
      passo(ini, 'Olha: o bispo e a dama atacam a casa f7 juntos... e é mate!', { pose: 'surpreso', animacao: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6', 'h5f7'] }),
      passo(P, 'A casa **f7** é o ponto fraco: só o rei preto protege ela.', { destaques: cor(['f7'], 'vermelho'), setas: [{ de: 'c4', para: 'f7', cor: 'vermelho' }, { de: 'h5', para: 'f7', cor: 'vermelho' }] }),
      passo(P, 'Defenda com o peão preto: jogue até ==g6==, atacando a dama!', { pose: 'curioso', interativo: { lance: 'g7g6', acerto: 'Defendido! E ainda atacou a dama.' } }),
      passo(P, 'A dama branca foge, e as pretas tiram o cavalo para proteger. Tudo certo!', { animacao: ['g7g6', 'h5f3', 'g8f6'] }),
      passo(ini, 'Resumo: proteja f7 e ataque a dama que chegou cedo demais!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Mate do pastor', itens: [
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']), 'Dê o mate do pastor com a dama branca', ['h5f7']),
      lance(depoisDe(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4']), 'Defenda-se: jogue o peão preto até g6', ['g7g6']),
      mc('Qual casa a dama branca e o bispo branco estão atacando juntos?', ['f7', 'a7', 'e8'], 0, null, { fen: P }),
      lance(depoisDe(['e2e4', 'e7e5', 'd1f3', 'b8c6', 'f1c4', 'd7d6']), 'Dê o mate do pastor com a dama branca', ['f3f7']),
      mc('Como se defender do mate do pastor?', ['Proteger f7 e atacar a dama', 'Andar com o rei para a frente'], 0)
    ] },
    avaliacao: [
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'f8c5', 'd1h5', 'g8f6']), 'Dê o mate do pastor com a dama branca', ['h5f7']),
      mc('Qual é a casa fraca das pretas no começo?', ['f7', 'e5', 'a8'], 0),
      lance(depoisDe(['e2e4', 'e7e5', 'd1h5']), 'Proteja o peão preto de e5 com o cavalo preto', ['b8c6']),
      mc('A dama branca ainda pode capturar em f7?', ['Sim', 'Não, o peão preto fechou o caminho'], 1, null, { fen: depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g7g6']) })
    ] });
}

{
  const G = F('Kh1 ke8 Nb5 ra8');
  aula({ titulo: 'O garfo do cavalo', icone: '🍴', ilustra: 'garfo',
    objetivo: 'Usar o cavalo para atacar duas peças de uma vez (garfo).',
    atividade: 'Garfo de verdade: com um garfo de plástico, "espetar" duas peças no tabuleiro grande.',
    abertura: 'O cavalo tem um truque: atacar duas peças ao mesmo tempo!',
    teoria: [
      passo(G, 'O cavalo tem um truque: atacar **duas peças ao mesmo tempo**. Isso é um **garfo**!', { pose: 'apresentando', ilustra: 'garfo' }),
      passo(G, 'Olha: se o cavalo pular para c7...', { setas: [{ de: 'b5', para: 'c7', cor: 'amarelo' }] }),
      passo(G, '...ele ataca o rei e a torre juntos! Xeque!', { animacao: ['b5c7'], setas: [{ de: 'c7', para: 'e8', cor: 'vermelho' }, { de: 'c7', para: 'a8', cor: 'vermelho' }] }),
      passo(G, 'O rei foge, e o cavalo captura a torre. Garfo!', { animacao: ['b5c7', 'e8d7', 'c7a8'] }),
      passo(G, 'Sua vez: faça o garfo com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'b5c7', acerto: 'Garfo! Espetou duas peças.' } }),
      passo(G, 'Garfo é como um garfo de verdade: espeta duas coisas de uma vez!', { pose: 'comemorando', ilustra: 'garfo' })
    ],
    exercicios: { instrucao: 'Garfo do cavalo', itens: [
      lance(F('Kg1 kg8 Nd5 qc6'), 'Faça o garfo com o cavalo branco', ['d5e7'], 'Procure um xeque que também ataque a dama.'),
      mc('Quantas peças pretas o cavalo branco está atacando?', ['1', '2', '3'], 1, null, { fen: F('Kh1 ke8 Nc7 ra8', 'b') }),
      lance(F('Kh1 kd7 Nc7 ra8'), 'Capture a torre preta com o cavalo branco', ['c7a8']),
      mc('O que é um garfo?', ['Atacar duas peças de uma vez', 'Proteger uma peça'], 0),
      lance(F('Kg1 ke7 Na5 qb8'), 'Faça o garfo com o cavalo branco', ['a5c6'])
    ] },
    avaliacao: [
      lance(F('Kh1 kc8 Nf5 re8'), 'Faça o garfo com o cavalo branco', ['f5d6']),
      mc('Quais peças pretas o cavalo branco ataca?', ['A dama e a torre', 'O rei e o peão'], 0, null, { fen: F('Kh1 kh8 Nd5 qe7 rc7', 'b') }),
      mc('No garfo com xeque, o adversário precisa…', ['Salvar o rei primeiro', 'Salvar a torre primeiro'], 0),
      lance(F('Kh1 ke8 Nb5 ra8'), 'Faça o garfo com o cavalo branco', ['b5c7'])
    ] });
}

aula({ titulo: 'Garfo de peão e de dama', icone: '🍴', ilustra: 'garfo',
  objetivo: 'Reconhecer garfos feitos pelo peão e pela dama.',
  atividade: 'Quem acha o garfo? Em cada posição do tabuleiro grande, a turma procura a peça que ataca duas.',
  abertura: 'Não é só o cavalo que faz garfo!',
  teoria: [
    passo(F('Kh1 kh8 Pd4 nc6 ne6'), 'Não é só o cavalo que faz garfo. O **peão** também faz!', { pose: 'apresentando', ilustra: 'garfo' }),
    passo(F('Kh1 kh8 Pd4 nc6 ne6'), 'O peão branco avança e ataca dois cavalos pretos de uma vez!', { animacao: ['d4d5'] }),
    passo(F('Kh1 kh8 Pd4 nc6 ne6'), 'Faça o garfo com o peão branco!', { pose: 'curioso', interativo: { lance: 'd4d5', acerto: 'Garfo de peão!' } }),
    passo(F('Kg1 ke8 Qd1 bh4 pf7'), 'A **dama** também faz garfos, porque anda para todo lado.', { animacao: ['d1a4'] }),
    passo(F('Kg1 ke8 Qd1 bh4 pf7'), 'Faça o garfo com a dama branca: xeque e ataque ao bispo!', { pose: 'curioso', interativo: { lance: 'd1a4', acerto: 'Garfo de dama!' } }),
    passo(ini, 'Resumo: toda peça pode fazer garfo. Procure sempre duas peças na mira!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Garfos', itens: [
    lance(F('Kh1 kb8 Pd3 ne5 nc5'), 'Faça o garfo com o peão branco', ['d3d4']),
    mc('Quantas peças pretas o peão branco ataca?', ['1', '2'], 1, null, { fen: F('Kh1 kh8 Pd5 nc6 ne6', 'b') }),
    mc('Quais peças podem fazer garfo?', ['Todas as peças', 'Só o cavalo'], 0),
    lance(F('Kf3 ka7 Pb2 na5 nc5'), 'Faça o garfo com o peão branco', ['b2b4'])
  ] },
  avaliacao: [
    lance(F('Kg1 kh7 Qe1 nb6'), 'Faça o garfo com a dama branca', ['e1b1']),
    mc('O que a dama branca está atacando?', ['O rei e o bispo pretos', 'Só a torre preta'], 0, null, { fen: F('Kg1 ke8 Qa4 bh4 pf7', 'b') }),
    lance(F('Kh1 kh8 Pd4 nc6 ne6'), 'Faça o garfo com o peão branco', ['d4d5']),
    mc('O garfo de peão é muito bom porque…', ['O peão vale pouco e ataca peças que valem mais', 'O peão anda para trás'], 0)
  ] });

aula({ titulo: 'A cravada', icone: '📌', ilustra: 'alfinete',
  objetivo: 'Reconhecer a peça cravada (presa na frente do rei) e atacá-la.',
  atividade: 'Alfinete: uma criança "cravada" não pode sair da frente do "rei" enquanto o "bispo" mira.',
  abertura: 'Tem peça que quer andar, mas está presa com um alfinete!',
  teoria: [
    passo(F('Kh1 ke8 Bb5 nc6', 'b'), 'Olha o cavalo preto. Ele quer andar, mas **não pode**!', { pose: 'apresentando', ilustra: 'alfinete' }),
    passo(F('Kh1 ke8 Bb5 nc6', 'b'), 'Se o cavalo sair, o bispo branco ataca o rei preto. O cavalo está **cravado**, preso com um alfinete!', { setas: [{ de: 'b5', para: 'e8', cor: 'vermelho' }] }),
    passo(F('Kh1 ke8 Bb5 nc6', 'b'), 'Peça cravada fica fácil de atacar.', { pose: 'pensativo' }),
    passo(F('Kh1 ke8 Bb5 Pd4 nc6'), 'Ataque o cavalo preto cravado: avance o peão branco até ==d5==.', { pose: 'curioso', interativo: { lance: 'd4d5', acerto: 'Ele não pode fugir!' } }),
    passo(F('Kh1 ke8 Re1 be5', 'b'), 'A torre também crava, em linha reta.', { setas: [{ de: 'e1', para: 'e8', cor: 'vermelho' }] }),
    passo(ini, 'Resumo: peça cravada está presa. Ataque ela!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Cravada', itens: [
    mc('O cavalo preto pode se mexer?', ['Sim', 'Não, ele está cravado'], 1, null, { fen: F('Kh1 ke8 Bb5 nc6', 'b') }),
    lance(F('Kh1 ke8 Bf1 nc6'), 'Crave o cavalo preto com o bispo branco', ['f1b5']),
    mc('Qual peça preta está cravada?', ['O bispo preto', 'O rei preto'], 0, null, { fen: F('Kh1 ke8 Re1 be5', 'b') }),
    lance(F('Kh1 kg8 Bc4 Pg5 nf7'), 'Ataque o cavalo preto cravado com o peão branco', ['g5g6']),
    mc('Uma peça cravada…', ['Está presa: se sair, o rei fica em xeque', 'Pode andar normalmente'], 0)
  ] },
  avaliacao: [
    lance(F('Kh1 ke8 Ra1 be5'), 'Crave o bispo preto com a torre branca', ['a1e1']),
    mc('O cavalo preto está cravado?', ['Sim', 'Não'], 0, null, { fen: F('Kh1 kg8 Bc4 nf7', 'b') }),
    mc('O cavalo preto está cravado?', ['Sim', 'Não'], 1, null, { fen: F('Kh1 kg8 Bc4 nf6', 'b') }),
    mc('Qual peça NÃO consegue cravar?', ['Cavalo', 'Bispo', 'Torre'], 0)
  ] });

{
  const W = 'pf7 pg7 ph7 Pf2 Pg2 Ph2';
  aula({ titulo: 'Olho de águia', icone: '🦅', ilustra: 'aguia',
    objetivo: 'Criar o hábito de olhar o tabuleiro antes de jogar: ameaças e peças soltas.',
    atividade: 'Antes de cada lance nas partidas da turma, a dupla diz em voz baixa as 3 perguntas.',
    abertura: 'Antes de jogar, faça como a águia: olhe tudo lá de cima!',
    teoria: [
      passo(ini, 'Antes de jogar, faça como a **águia**: olhe o tabuleiro inteiro!', { pose: 'apresentando', ilustra: 'aguia' }),
      passo(ini, 'Três perguntas mágicas: ele está me atacando? Tem peça de graça? Meu lance deixa alguma peça sozinha?', { pose: 'gesto-tres', ilustra: 'tres' }),
      passo(F('Kg1 kg8 Rd1 qd5 ' + W), 'O adversário deixou a dama sozinha! Olho de águia!', { pose: 'surpreso', setas: [{ de: 'd1', para: 'd5', cor: 'vermelho' }] }),
      passo(F('Kg1 kg8 Rd1 qd5 ' + W), 'Capture a dama preta com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d5', acerto: 'Olho de águia! Ganhou a dama.' } }),
      passo(F('Kg1 kg8 Rd1 Bc4 nb6 ' + W), 'E não esqueça das suas peças: o bispo branco está atacado!', { pose: 'atencao', setas: [{ de: 'b6', para: 'c4', cor: 'vermelho' }] }),
      passo(ini, 'Resumo: olhe tudo antes de jogar. Sempre!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Olho de águia', itens: [
      lance(F('Kg1 kg8 Nc3 rb5 ' + W), 'Capture a torre preta', ['c3b5']),
      lance(F('Kh1 kg8 Bb2 qe5 pf7 pg7 ph7 Pg2 Ph2'), 'Capture a dama preta', ['b2e5']),
      casaAtacada(F('Kg1 kg8 Rd1 Bc4 nb6 ' + W), 'Toque na peça branca que está atacada'),
      mc('Antes de jogar, eu devo…', ['Olhar o tabuleiro inteiro', 'Jogar bem rápido'], 0),
      lance(F('Kg1 kg8 Qd1 bd4 ' + W), 'Capture o bispo preto', ['d1d4'])
    ] },
    avaliacao: [
      lance(F('Kg1 kg8 Nf3 qe5 ' + W), 'Capture a dama preta', ['f3e5']),
      mc('Quais são as perguntas mágicas?', ['Ele me ataca? Tem peça de graça? Deixo alguma peça sozinha?', 'Qual a cor? Qual o nome? Qual a idade?'], 0),
      casaAtacada(F('Kg1 kg8 Re1 Nd4 bb6 ' + W), 'Toque na peça branca que está atacada'),
      lance(F('Kg1 kg8 Rb1 nb7 ' + W), 'Capture o cavalo preto', ['b1b7'])
    ] });
}

aula({ titulo: 'Rei e dama contra rei', icone: '👑', ilustra: 'coroa',
  objetivo: 'Dar mate com rei e dama: fechar a caixa, trazer o rei e não afogar.',
  atividade: 'Treino em duplas: rei e dama contra rei, começando do meio; trocam quando sair o mate.',
  abertura: 'Com rei e dama, dá para dar mate sempre. Vamos aprender!',
  teoria: [
    passo(F('Kd2 ke5 Qh1'), 'Com rei e dama contra o rei sozinho, dá para dar mate sempre!', { pose: 'apresentando', ilustra: 'coroa' }),
    passo(F('Kd2 ke6 Qh5'), 'Primeiro, a dama prende o rei numa **caixa**: ele não passa da fileira 5.', { destaques: cor(fileira(5).filter(c => c !== 'h5'), 'vermelho') }),
    passo(F('Kd2 ke6 Qh5'), 'Depois a dama aperta a caixa e o rei vem ajudar. No fim: mate do beijo ou do corredor!', { pose: 'gesto-aponta' }),
    passo(F('Kf6 kh8 Qg1'), 'Sua vez: dê xeque-mate com a dama branca!', { pose: 'curioso', interativo: { lance: 'g1g7', acerto: 'Mate! Rei e dama trabalhando juntos.' } }),
    passo(F('Kc6 ka8 Qb1'), 'Cuidado com o afogamento: deixe sempre uma casinha para o rei, até o mate.', { pose: 'atencao', destaques: verde(['a7']) }),
    passo(ini, 'Resumo: caixa, rei ajudando e mate sem afogar!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Rei e dama', itens: [
    lance(F('Kb6 kb8 Qe2'), 'Dê xeque-mate com a dama branca', ['e2e8']),
    lance(F('Kc6 ka8 Qb1'), 'Dê xeque-mate com a dama branca', ['b1b7']),
    lance(F('Kf6 kf8 Qa2'), 'Dê xeque-mate com a dama branca', ['a2f7']),
    lance(F('Kg3 kh1 Qf2'), 'Dê xeque-mate com a dama branca', ['f2g2']),
    mcEstado(F('Kc6 ka8 Qb6', 'b'), XMA_P, XMA)
  ] },
  avaliacao: [
    lance(F('Kd6 kd8 Qg1'), 'Dê xeque-mate com a dama branca', ['g1g8']),
    lance(F('Kb3 kb1 Qh2'), 'Dê xeque-mate com a dama branca', ['h2b2']),
    mc('Com rei e dama, cuidado para não dar…', ['Afogamento', 'Xeque'], 0),
    mcEstado(F('Kc6 ka8 Qb7', 'b'), XMA_P, XMA)
  ] });

aula({ titulo: 'Rei e torre contra rei', icone: '🚂', ilustra: 'trem',
  objetivo: 'Dar mate com rei e torre: reis de frente e torre na beirada.',
  atividade: 'Treino em duplas: rei e torre contra rei; o professor confere os reis "de frente".',
  abertura: 'Com rei e torre também dá mate, mas a torre precisa da ajuda do rei.',
  teoria: [
    passo(F('Ke6 ke8 Rh1'), 'Com rei e torre também dá mate! Mas a torre precisa da ajuda do rei.', { pose: 'apresentando', ilustra: 'trem' }),
    passo(F('Ke6 ke8 Rh1'), 'O segredo: os reis ficam **de frente** um para o outro, e a torre dá xeque na beirada.', { destaques: cor(['e6', 'e8'], 'amarelo'), animacao: ['h1h8'] }),
    passo(F('Kc6 kc8 Ra1'), 'Sua vez: dê xeque-mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'a1a8', acerto: 'Mate! Reis de frente e torre na beirada.' } }),
    passo(F('Ke6 kd8 Rh1'), 'Se os reis não estão de frente, o rei preto foge pelo lado. Paciência!', { pose: 'pensativo' }),
    passo(ini, 'Resumo: reis de frente e torre na beirada!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Rei e torre', itens: [
    lance(F('Kg6 kg8 Rb1'), 'Dê xeque-mate com a torre branca', ['b1b8']),
    lance(F('Kb3 kb1 Rh8'), 'Dê xeque-mate com a torre branca', ['h8h1']),
    lance(F('Kf3 kh3 Ra7'), 'Dê xeque-mate com a torre branca', ['a7h7']),
    mcEstado(F('Ke6 ke8 Rh8', 'b'), XMA_P, XMA),
    mcEstado(F('Ke5 ke8 Rh8', 'b'), XMA_P, XMA, 'Os reis não estão de frente: o rei preto foge.')
  ] },
  avaliacao: [
    lance(F('Kd3 kd1 Ra7'), 'Dê xeque-mate com a torre branca', ['a7a1']),
    lance(F('Kb6 kb8 Rh1'), 'Dê xeque-mate com a torre branca', ['h1h8']),
    mc('No mate com rei e torre, os reis ficam…', ['De frente um para o outro', 'Bem longe'], 0),
    mcEstado(F('Ka6 ka8 Rb1', 'b'), XMA_P, XMA)
  ] });

aula({ titulo: 'Boas maneiras no xadrez', icone: '🤝', ilustra: 'aperto',
  objetivo: 'Conhecer as regras de conduta: cumprimentar, "toquei, mexi", silêncio e respeito.',
  atividade: 'Partidas "oficiais" com aperto de mão, silêncio e o professor como árbitro.',
  abertura: 'Xadrez é jogo de campeões, e campeão tem boas maneiras!',
  teoria: [
    passo(ini, 'Xadrez é um jogo de **respeito**! Hoje vamos aprender as boas maneiras.', { pose: 'apresentando', ilustra: 'aperto' }),
    passo(ini, 'Antes e depois da partida, **aperte a mão** do adversário.', { ilustra: 'aperto' }),
    passo(ini, 'Regra do **toquei, mexi**: tocou numa peça sua, tem que jogar com ela.', { pose: 'atencao', ilustra: 'mao' }),
    passo(ini, 'Para só arrumar uma peça na casa, diga antes: "**ajeito**".', { ilustra: 'mao' }),
    passo(ini, 'Silêncio durante o jogo: o cérebro do amigo está trabalhando!', { ilustra: 'silencio' }),
    passo(ini, 'Ganhou? Comemore sem zoar. Perdeu? Tudo bem: quem perde aprende!', { pose: 'aprovando', ilustra: 'trofeu' })
  ],
  exercicios: { instrucao: 'Boas maneiras', itens: [
    mc('Quando a partida começa, a gente…', ['Aperta a mão do adversário', 'Vira de costas'], 0),
    mc('Toquei na minha torre. E agora?', ['Tenho que jogar com a torre', 'Posso jogar outra peça'], 0),
    mc('Durante a partida, a gente fala…', ['Bem baixinho, ou nada', 'Bem alto'], 0),
    mc('Perdi a partida. O que eu faço?', ['Aperto a mão e aprendo', 'Jogo as peças no chão'], 0),
    mc('Para arrumar uma peça sem jogar com ela, eu digo…', ['"Ajeito"', '"Pronto"'], 0)
  ] },
  avaliacao: [
    mc('Ganhei a partida. Como eu comemoro?', ['Sem zoar o colega', 'Zoando bastante'], 0),
    mc('Toquei numa peça do adversário que posso capturar. E agora?', ['Tenho que capturar ela', 'Posso fazer outra coisa'], 0),
    mc('Quando a partida acaba, a gente…', ['Aperta a mão', 'Sai correndo'], 0),
    mc('O que é "toquei, mexi"?', ['Tocou na peça, tem que jogar com ela', 'Pode tocar em todas as peças'], 0)
  ] });

aula({ titulo: 'Revisão do ano', icone: '🧠', ilustra: 'estrela',
  objetivo: 'Revisar o ano todo: peças, xeque, mates e boas maneiras.',
  atividade: 'Quiz em equipes com o tabuleiro grande; cada equipe responde na sua vez.',
  abertura: 'Quanta coisa a gente aprendeu! Vamos lembrar tudo?',
  teoria: [
    passo(ini, 'Quanta coisa a gente aprendeu este ano! Vamos lembrar?', { pose: 'apresentando', ilustra: 'estrela' }),
    passo(ini, 'As peças: torre, cavalo, bispo, dama, rei e peões.', { destaques: cor(fileira(1), 'amarelo') }),
    passo(F('Ke1 kh8 re8'), 'Xeque: o rei atacado. Fugir, tapar ou capturar!', { setas: [{ de: 'e8', para: 'e1', cor: 'vermelho' }], ilustra: 'perigo' }),
    passo(F('Kg6 kh8 Ra8', 'b'), 'Xeque-mate: o xeque sem saída. Fim de jogo!', { ilustra: 'trofeu' }),
    passo(ini, 'E, claro: boas maneiras e olho de águia. Bora para o quiz!', { pose: 'comemorando', ilustra: 'aguia' })
  ],
  exercicios: { instrucao: 'Quiz do ano', itens: [
    casaPeca(F('Kh1 ka8 Nd4'), 'Toque numa casa onde o cavalo pode ir', 'd4'),
    casaPeca(F('Kh2 kb8 Bd4'), 'Toque numa casa onde o bispo pode ir', 'd4'),
    lance(F('Ka1 kh6 Pe7'), 'Promova o peão branco a dama', ['e7e8q']),
    lance(F('Kg1 kg8 Ra1 ' + PEOES_G), 'Dê xeque-mate com a torre branca', ['a1a8']),
    mcEstado(F('Kc1 ka8 Qb6', 'b'), XMA_P, XMA),
    mc('Quanto vale a dama?', ['3', '5', '9'], 2)
  ] },
  avaliacao: [
    lance(F('Kh1 ka8 Ne4 qf6 pd6'), 'Capture a dama preta', ['e4f6']),
    lance(F('Kb6 kb8 Qh1'), 'Dê xeque-mate com a dama branca', ['h1b7']),
    casaAtacada(F('Kh1 kh8 Nd4 bb6'), 'Toque na peça branca que está atacada'),
    mc('Quais são os três jeitos de sair do xeque?', ['Fugir, tapar e capturar', 'Pular, correr e gritar'], 0)
  ] });

aula({ titulo: 'Festa de encerramento', icone: '🎉', ilustra: 'festa',
  objetivo: 'Celebrar o ano: torneio da turma, desafios do campeão e entrega dos certificados.',
  atividade: 'Torneio de encerramento (lance no sistema), pódio no projetor e certificado para todos.',
  abertura: 'Parabéns! Você terminou o 1º ano de xadrez!',
  teoria: [
    passo(ini, 'Parabéns, turma! Vocês terminaram o **1º ano de xadrez**!', { pose: 'comemorando', ilustra: 'festa' }),
    passo(ini, 'Agora vocês sabem mexer todas as peças, dar xeque e dar xeque-mate.', { pose: 'aprovando', ilustra: 'estrela' }),
    passo(F('Kc1 kg6 Ra4 Rb5'), 'Sabem até a escadinha!', { animacao: ['a4a6', 'g6g7', 'b5b7', 'g7g8', 'a6a8'], ilustra: 'escada' }),
    passo(ini, 'Hoje tem **torneio de encerramento** e desafios do campeão!', { pose: 'vibrando', ilustra: 'trofeu' }),
    passo(ini, 'No ano que vem tem mais aventura. Até lá, continuem jogando!', { pose: 'joinha', ilustra: 'coroa' })
  ],
  exercicios: { instrucao: 'Desafios do campeão', itens: [
    lance(F('Kh8 ke1 Ra2 Rb3'), 'Dê xeque-mate com a torre branca', ['b3b1']),
    lance(F('Ke6 ke8 Qa3'), 'Dê xeque-mate com a dama branca', ['a3e7']),
    lance(F('Kh1 ke8 Nb5 ra8'), 'Faça o garfo com o cavalo branco', ['b5c7']),
    lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']), 'Dê o mate do pastor com a dama branca', ['h5f7']),
    lance(F('Kg1 kg8 Rd1 qd5 pf7 pg7 ph7 Pf2 Pg2 Ph2'), 'Capture a dama preta', ['d1d5'])
  ] },
  avaliacao: [
    lance(F('Kg6 kh8 Rc1'), 'Dê xeque-mate com a torre branca', ['c1c8']),
    lance(F('Kd6 kd8 Qh3'), 'Dê xeque-mate com a dama branca', ['h3d7']),
    lance(F('Kg1 kb8 Qe1 pa7 pb7 pc7'), 'Dê xeque-mate com a dama branca', ['e1e8']),
    mc('O que você mais gostou de aprender?', ['Os mates', 'As peças', 'Os garfos', 'Tudo!'], 3, 'Toda resposta vale: parabéns pelo ano!')
  ] });

module.exports = A;
