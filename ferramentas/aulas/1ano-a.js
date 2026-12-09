// 1º ano (6 e 7 anos): aulas 1 a 26 — o tabuleiro, as peças, o peão, valor e segurança das peças.
// Linguagem curta, de conversa, com histórias (o trem, o escorregador, o soldadinho).
'use strict';
const { F, depoisDe, vai, raios, setasPara, claras, escuras, fileira, coluna, passo, cor, verde, mc, casa, casaPeca, casaAtacada, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial', vz = 'vazio';
const BRANCAS = [...fileira(1), ...fileira(2)], PRETAS = [...fileira(7), ...fileira(8)];
// posição inicial sem algumas peças (para "arrume o tabuleiro")
const INI = 'Ra1 Nb1 Bc1 Qd1 Ke1 Bf1 Ng1 Rh1 Pa2 Pb2 Pc2 Pd2 Pe2 Pf2 Pg2 Ph2 pa7 pb7 pc7 pd7 pe7 pf7 pg7 ph7 ra8 nb8 bc8 qd8 ke8 bf8 ng8 rh8';
const semPecas = (...casas) => F(INI.split(' ').filter(t => !casas.includes(t.slice(1))).join(' '));

// ================================================================ 1º BIMESTRE: o reino do tabuleiro
aula({ titulo: 'Bem-vindos ao xadrez!', icone: '♟️', ilustra: 'festa',
  objetivo: 'Conhecer o jogo: dois exércitos, brancas e pretas, e as brancas começam.',
  atividade: 'Roda de conversa: quem já viu um tabuleiro? Passe uma peça de verdade de mão em mão.',
  abertura: 'Hoje começa uma aventura: vamos conhecer o xadrez, o jogo dos reis!',
  teoria: [
    passo(ini, 'Oi, turma! Eu sou o professor Fhellipe. Hoje a gente vai conhecer um jogo muito legal: o **xadrez**!', { pose: 'apresentando', ilustra: 'festa' }),
    passo(ini, 'O xadrez é uma batalha de mentirinha entre dois exércitos: as **brancas** e as **pretas**.', { destaques: [...cor(BRANCAS, 'amarelo'), ...cor(PRETAS, 'azul')], ilustra: 'escudo' }),
    passo(ini, 'Este é o exército das **brancas**. Ele fica pertinho de você.', { destaques: cor(BRANCAS, 'amarelo') }),
    passo(ini, 'E este é o exército das **pretas**, lá do outro lado.', { destaques: cor(PRETAS, 'azul') }),
    passo(ini, 'Quem começa? As **brancas** sempre jogam primeiro! Olha só:', { pose: 'surpreso', animacao: ['e2e4'] }),
    passo(ini, 'Depois as pretas respondem. Um lance de cada vez, como numa conversa.', { animacao: ['e2e4', 'e7e5'] }),
    passo(ini, 'Sua vez! Toque no **rei branco**: é a peça mais alta, com uma cruzinha na cabeça.', { pose: 'curioso', interativo: { casa: 'e1', acerto: 'Isso! Esse é o rei, o chefe do exército.' } }),
    passo(ini, 'O objetivo do jogo é pegar o rei do adversário. Isso tem um nome: **xeque-mate**!', { ilustra: 'coroa' }),
    passo(ini, 'Resumo: dois exércitos, as brancas começam e cada um joga uma vez. Bora praticar?', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Conhecendo o jogo', itens: [
    mc('Quem começa o jogo de xadrez?', ['As pretas', 'As brancas', 'Quem quiser'], 1, 'As brancas sempre começam.'),
    casa(ini, 'Toque no rei branco', ['e1'], 'É a peça mais alta, com uma cruzinha.'),
    casa(ini, 'Toque no rei preto', ['e8'], 'Ele fica lá do outro lado, bem no meio.'),
    mc('Quantos exércitos jogam no xadrez?', ['1', '2', '3'], 1, 'Dois: as brancas e as pretas.'),
    casa(ini, 'Toque numa peça preta', PRETAS, 'As pretas estão lá longe.')
  ] },
  avaliacao: [
    mc('Depois que as brancas jogam, quem joga?', ['As brancas de novo', 'As pretas'], 1, 'Um lance de cada vez.'),
    casa(ini, 'Toque numa peça branca', BRANCAS),
    mc('Qual é o objetivo do xadrez?', ['Pegar todos os peões', 'Dar xeque-mate no rei', 'Chegar primeiro do outro lado'], 1, 'Quem dá xeque-mate vence.'),
    mc('Como se chama este jogo?', ['Dama', 'Xadrez', 'Ludo'], 1)
  ] });

aula({ titulo: 'O tabuleiro', icone: '🏁', ilustra: 'mapa',
  objetivo: 'Reconhecer o tabuleiro: 64 casas, claras e escuras, e o canto claro à direita.',
  atividade: 'Cada dupla monta o tabuleiro vazio na posição certa e confere o canto claro à direita.',
  abertura: 'Todo jogo precisa de um campo. O nosso é o tabuleiro!',
  teoria: [
    passo(vz, 'Este é o **tabuleiro**. É o campo onde a batalha acontece.', { pose: 'apresentando', ilustra: 'mapa' }),
    passo(vz, 'Ele é cheio de quadradinhos, chamados **casas**. Ao todo são 64!'),
    passo(vz, 'Tem casas **claras** e casas **escuras**: uma clara, uma escura, igual a um tapete.', { destaques: cor(claras, 'amarelo') }),
    passo(vz, 'Contando de um lado até o outro, são **8 casas**.', { destaques: verde(fileira(1)) }),
    passo(vz, 'E de baixo até em cima, também **8 casas**. Oito vezes oito dá 64!', { destaques: verde(coluna('a')) }),
    passo(vz, 'Regra de ouro: a casa do canto, à sua **direita**, é sempre **clara**.', { destaques: cor(['h1'], 'amarelo'), ilustra: 'estrela' }),
    passo(vz, 'Sua vez: toque no canto claro que fica perto de você.', { pose: 'curioso', interativo: { casa: 'h1', acerto: 'Isso! Canto claro à direita.' } }),
    passo(vz, 'Se o canto da direita estiver escuro, é só girar o tabuleiro!', { pose: 'atencao' }),
    passo(vz, 'Resumo: 64 casinhas, claras e escuras, e canto claro à direita.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Casas do tabuleiro', itens: [
    casa(vz, 'Toque numa casa escura', escuras),
    casa(vz, 'Toque numa casa clara', claras),
    casa(vz, 'Toque num canto claro', ['h1', 'a8'], 'Olhe os quatro cantinhos.'),
    mc('Quantas casas tem o tabuleiro?', ['8', '32', '64'], 2, 'Oito vezes oito: 64.'),
    casa(vz, 'Toque no canto escuro perto de você', ['a1'])
  ] },
  avaliacao: [
    mc('A casa do canto à sua direita é…', ['Clara', 'Escura'], 0, 'Canto claro à direita, sempre.'),
    casa(vz, 'Toque numa casa escura', escuras),
    mc('Quantas casas tem de um lado até o outro?', ['6', '8', '10'], 1),
    casa(vz, 'Toque no canto claro lá de longe', ['a8'])
  ] });

aula({ titulo: 'As fileiras', icone: '🛣️', ilustra: 'rua',
  objetivo: 'Reconhecer as fileiras (linhas deitadas) e seus números de 1 a 8.',
  atividade: 'Tabuleiro humano: cada fileira de carteiras é uma fileira do tabuleiro; a turma diz o número.',
  abertura: 'No tabuleiro tem ruas! Elas se chamam fileiras.',
  teoria: [
    passo(vz, 'Hoje vamos passear pelo tabuleiro. Primeiro, as **fileiras**!', { pose: 'apresentando', ilustra: 'rua' }),
    passo(vz, 'Fileira é uma linha **deitada**, de um lado até o outro, como uma rua.', { destaques: verde(fileira(1)), setas: [{ de: 'a1', para: 'h1', cor: 'azul' }] }),
    passo(vz, 'Cada fileira tem um **número**. Esta é a fileira 1, pertinho de você.', { destaques: cor(fileira(1), 'amarelo') }),
    passo(vz, 'Esta é a fileira **4**, no meio do caminho.', { destaques: cor(fileira(4), 'amarelo') }),
    passo(vz, 'São **8 fileiras**: da 1, perto de você, até a 8, lá longe. Os números ficam na beirada.', { setas: [1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ de: 'a' + n, para: 'h' + n, cor: 'azul' })) }),
    passo(vz, 'Toda fileira tem **8 casas**.', { destaques: verde(fileira(3)) }),
    passo(vz, 'Sua vez: toque na casa amarela da fileira 5.', { pose: 'curioso', destaques: cor(['c5'], 'amarelo'), interativo: { casa: 'c5', acerto: 'Isso! Fileira 5.' } }),
    passo(vz, 'Resumo: fileira é deitada e tem número.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Fileiras', itens: [
    casa(vz, 'Toque numa casa da fileira 1', fileira(1)),
    casa(vz, 'Toque numa casa da fileira 8', fileira(8), 'É a fileira lá de longe.'),
    casa(vz, 'Toque numa casa da fileira 4', fileira(4), 'Os números ficam na beirada do tabuleiro.'),
    mc('Fileira é uma linha…', ['Em pé', 'Deitada', 'Torta'], 1),
    mc('Qual fileira está pintada?', ['Fileira 3', 'Fileira 6', 'Fileira 8'], 1, null, { fen: vz, destaques: verde(fileira(6)) })
  ] },
  avaliacao: [
    casa(vz, 'Toque numa casa da fileira 3', fileira(3)),
    mc('Quantas fileiras tem o tabuleiro?', ['6', '8', '10'], 1),
    mc('Qual fileira está pintada?', ['Fileira 2', 'Fileira 7', 'Fileira 1'], 0, null, { fen: vz, destaques: verde(fileira(2)) }),
    casa(vz, 'Toque numa casa da fileira 7', fileira(7))
  ] });

aula({ titulo: 'As colunas', icone: '🏢', ilustra: 'predio',
  objetivo: 'Reconhecer as colunas (linhas em pé) e suas letras de a até h.',
  atividade: 'Cantar as letras das colunas apontando no tabuleiro grande: a, b, c, d, e, f, g, h.',
  abertura: 'Agora os prédios do tabuleiro: as colunas!',
  teoria: [
    passo(vz, 'Agora as **colunas**! Coluna é uma linha **em pé**, como um prédio.', { pose: 'apresentando', ilustra: 'predio', destaques: verde(coluna('a')) }),
    passo(vz, 'Cada coluna tem uma **letra**: a, b, c, d, e, f, g, h. Olhe as letrinhas embaixo.', { destaques: cor(fileira(1), 'amarelo') }),
    passo(vz, 'Esta é a coluna **e**.', { destaques: verde(coluna('e')) }),
    passo(vz, 'Toda coluna tem **8 casas**, de baixo até em cima.', { destaques: verde(coluna('d')) }),
    passo(vz, 'Não confunda: **fileira** é deitada, **coluna** é em pé.', { destaques: [...cor(fileira(4), 'amarelo'), ...cor(coluna('b'), 'azul')] }),
    passo(vz, 'Sua vez: toque na casa amarela da coluna g.', { pose: 'curioso', destaques: cor(['g6'], 'amarelo'), interativo: { casa: 'g6', acerto: 'Isso! Coluna g.' } }),
    passo(vz, 'Resumo: coluna é em pé e tem letra.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Colunas', itens: [
    casa(vz, 'Toque numa casa da coluna a', coluna('a')),
    casa(vz, 'Toque numa casa da coluna h', coluna('h')),
    casa(vz, 'Toque numa casa da coluna d', coluna('d'), 'As letras ficam embaixo do tabuleiro.'),
    mc('Qual coluna está pintada?', ['Coluna c', 'Coluna f', 'Coluna a'], 0, null, { fen: vz, destaques: verde(coluna('c')) }),
    mc('A linha pintada é fileira ou coluna?', ['Fileira', 'Coluna'], 1, 'Está em pé: é coluna.', { fen: vz, destaques: verde(coluna('b')) })
  ] },
  avaliacao: [
    casa(vz, 'Toque numa casa da coluna e', coluna('e')),
    mc('A linha pintada é fileira ou coluna?', ['Fileira', 'Coluna'], 0, 'Está deitada: é fileira.', { fen: vz, destaques: verde(fileira(5)) }),
    casa(vz, 'Toque numa casa da coluna b', coluna('b')),
    mc('As colunas têm…', ['Números', 'Letras', 'Cores'], 1)
  ] });

const DIAG = ['a1', 'b2', 'c3', 'd4', 'e5', 'f6', 'g7', 'h8'], DIAG2 = ['h1', 'g2', 'f3', 'e4', 'd5', 'c6', 'b7', 'a8'];
aula({ titulo: 'As diagonais', icone: '🛝', ilustra: 'escorregador',
  objetivo: 'Reconhecer diagonais: casas da mesma cor que se tocam pelas pontas.',
  atividade: 'Com fita crepe no chão, montar um tabuleiro e "escorregar" pelas diagonais pulando de casa em casa.',
  abertura: 'Hoje tem escorregador no tabuleiro!',
  teoria: [
    passo(vz, 'Hoje tem **escorregador**! No xadrez ele se chama **diagonal**.', { pose: 'apresentando', ilustra: 'escorregador' }),
    passo(vz, 'Diagonal é uma linha **inclinada**: as casas se encostam só pelas pontinhas.', { destaques: verde(DIAG), setas: [{ de: 'a1', para: 'h8', cor: 'azul' }] }),
    passo(vz, 'Repare: as casas de uma diagonal têm todas a **mesma cor**.', { destaques: verde(DIAG), pose: 'surpreso' }),
    passo(vz, 'Esta outra diagonal só tem casas claras.', { destaques: verde(DIAG2) }),
    passo(vz, 'Tem diagonal grande e diagonal pequena. Esta tem só **3 casas**.', { destaques: verde(['a3', 'b2', 'c1']) }),
    passo(vz, 'Fileira é deitada, coluna é em pé e diagonal é inclinada!', { destaques: [...cor(fileira(2), 'amarelo'), ...cor(coluna('g'), 'azul'), ...cor(['a5', 'b6', 'c7', 'd8'], 'roxo')] }),
    passo(vz, 'Sua vez: toque na última casa do escorregador, lá em cima.', { pose: 'curioso', destaques: cor(['b2', 'c3', 'd4', 'e5', 'f6', 'g7'], 'amarelo'), interativo: { casa: 'h8', acerto: 'Isso! Chegou no topo.' } }),
    passo(vz, 'Resumo: diagonal é inclinada e tem casas da mesma cor.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Diagonais', itens: [
    mc('Essa linha é fileira, coluna ou diagonal?', ['Fileira', 'Coluna', 'Diagonal'], 2, null, { fen: vz, destaques: verde(DIAG2) }),
    mc('Essa linha é fileira, coluna ou diagonal?', ['Fileira', 'Coluna', 'Diagonal'], 0, null, { fen: vz, destaques: verde(fileira(6)) }),
    mc('Essa linha é fileira, coluna ou diagonal?', ['Fileira', 'Coluna', 'Diagonal'], 1, null, { fen: vz, destaques: verde(coluna('f')) }),
    casa(vz, 'Toque na casa que falta no escorregador amarelo', ['d4'], 'Siga as pontinhas das casas.', null),
    mc('As casas de uma diagonal são…', ['Da mesma cor', 'De cores misturadas'], 0)
  ].map((x, i) => (i === 3 ? Object.assign(x, { destaques: cor(DIAG.filter(c => c !== 'd4'), 'amarelo') }) : x)) },
  avaliacao: [
    mc('Essa linha é fileira, coluna ou diagonal?', ['Fileira', 'Coluna', 'Diagonal'], 2, null, { fen: vz, destaques: verde(['c1', 'd2', 'e3', 'f4', 'g5', 'h6']) }),
    Object.assign(casa(vz, 'Toque na casa que falta no escorregador amarelo', ['e4']), { destaques: cor(DIAG2.filter(c => c !== 'e4'), 'amarelo') }),
    mc('A diagonal é uma linha…', ['Deitada', 'Em pé', 'Inclinada'], 2),
    mc('Essa linha é fileira, coluna ou diagonal?', ['Fileira', 'Coluna', 'Diagonal'], 0, null, { fen: vz, destaques: verde(fileira(3)) })
  ] });

aula({ titulo: 'O nome das casas', icone: '📮', ilustra: 'endereco',
  objetivo: 'Nomear casas: letra da coluna e número da fileira (e4, a1, h8).',
  atividade: 'Batalha de endereços: o professor fala uma casa e as duplas colocam um peão nela.',
  abertura: 'Toda casa do tabuleiro tem um endereço. Vamos aprender a ler!',
  teoria: [
    passo(vz, 'Toda casa tem um **nome**, como o endereço da sua casa!', { pose: 'apresentando', ilustra: 'endereco' }),
    passo(vz, 'Primeiro vem a **letra** da coluna, depois o **número** da fileira.', { destaques: [...cor(coluna('e'), 'azul'), ...cor(fileira(4), 'amarelo')] }),
    passo(vz, 'A coluna **e** e a fileira **4** se encontram aqui: casa ==e4==!', { destaques: verde(['e4']), rotulos: ['e4'] }),
    passo(vz, 'Olha mais algumas: ==a1==, ==h8== e ==d5==.', { rotulos: ['a1', 'h8', 'd5'] }),
    passo(vz, 'Este é o mapa completo, cada casa com o seu nome!', { pose: 'surpreso', rotulos: 'todas' }),
    passo(vz, 'Sua vez: toque na casa ==c3==.', { pose: 'curioso', interativo: { casa: 'c3', acerto: 'Isso! Coluna c, fileira 3.' } }),
    passo(vz, 'Agora toque na casa ==f6==.', { pose: 'curioso', interativo: { casa: 'f6', acerto: 'Mandou bem!' } }),
    passo(vz, 'Resumo: letra primeiro, número depois.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Endereço das casas', itens: [
    casa(vz, 'Toque na casa d4', ['d4'], 'Coluna d, fileira 4.'),
    casa(vz, 'Toque na casa b7', ['b7']),
    casa(vz, 'Toque na casa h2', ['h2']),
    mc('Qual é o nome da casa amarela?', ['g5', 'e7', 'b2'], 0, null, { fen: vz, destaques: cor(['g5'], 'amarelo') }),
    casa(vz, 'Toque na casa a8', ['a8'])
  ] },
  avaliacao: [
    casa(vz, 'Toque na casa e2', ['e2']),
    mc('Qual é o nome da casa amarela?', ['c6', 'f3', 'c3'], 0, null, { fen: vz, destaques: cor(['c6'], 'amarelo') }),
    casa(vz, 'Toque na casa h5', ['h5']),
    mc('No nome da casa, o que vem primeiro?', ['O número', 'A letra'], 1, 'Letra primeiro: e4, a1, h8.')
  ] });

aula({ titulo: 'Conhecendo o exército', icone: '🛡️', ilustra: 'escudo',
  objetivo: 'Conhecer o nome e o lugar de cada peça na posição inicial.',
  atividade: 'Bingo das peças: o professor mostra uma peça e a turma grita o nome.',
  abertura: 'Cada exército tem 16 peças. Vamos conhecer todas!',
  teoria: [
    passo(ini, 'Chegou a hora de conhecer as peças! Cada exército tem 16.', { pose: 'apresentando', ilustra: 'escudo' }),
    passo(ini, 'As **torres** ficam nos cantinhos. Parecem um castelo!', { pose: 'peca-torre', destaques: cor(['a1', 'h1', 'a8', 'h8'], 'amarelo') }),
    passo(ini, 'Do lado delas, os **cavalos**.', { pose: 'peca-cavalo', destaques: cor(['b1', 'g1', 'b8', 'g8'], 'amarelo') }),
    passo(ini, 'Depois vêm os **bispos**, com um chapéu pontudo.', { pose: 'peca-bispo', destaques: cor(['c1', 'f1', 'c8', 'f8'], 'amarelo') }),
    passo(ini, 'A **dama** é a rainha. Ela gosta da casa da sua cor: dama branca na casa clara!', { pose: 'peca-dama', destaques: cor(['d1', 'd8'], 'amarelo') }),
    passo(ini, 'E o **rei**, o chefe do exército, fica do lado da dama.', { pose: 'peca-rei', destaques: cor(['e1', 'e8'], 'amarelo') }),
    passo(ini, 'Na frente de todos, os **peões**: 8 soldadinhos de cada lado.', { pose: 'peca-peao', ilustra: 'soldado', destaques: cor([...fileira(2), ...fileira(7)], 'amarelo') }),
    passo(ini, 'Sua vez: toque na **dama branca**.', { pose: 'curioso', interativo: { casa: 'd1', acerto: 'Isso! A dama branca, na casa clara.' } }),
    passo(ini, 'Resumo: torre, cavalo, bispo, dama, rei e peões. Cada um com o seu lugar!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Onde está?', itens: [
    casa(ini, 'Toque numa torre branca', ['a1', 'h1'], 'As torres moram nos cantinhos.'),
    casa(ini, 'Toque num cavalo preto', ['b8', 'g8']),
    casa(ini, 'Toque num bispo branco', ['c1', 'f1'], 'O bispo fica ao lado do cavalo.'),
    casa(ini, 'Toque no rei preto', ['e8']),
    mc('Quantos peões cada exército tem?', ['4', '6', '8'], 2)
  ] },
  avaliacao: [
    casa(ini, 'Toque na dama preta', ['d8'], 'A dama preta fica na casa escura.'),
    casa(ini, 'Toque num peão branco', fileira(2)),
    mc('Quem é o chefe do exército?', ['A torre', 'O rei', 'O peão'], 1),
    mc('Quantas peças tem cada exército?', ['8', '16', '32'], 1)
  ] });

{
  const T = F('Kh2 kb8 Rd4'), A1 = F('Kh2 kb8 Ra1');
  aula({ titulo: 'A torre', icone: '🚂', ilustra: 'trem', avatar: 'peca-torre',
    objetivo: 'Movimentar a torre: linha reta, quantas casas quiser.',
    atividade: 'Trenzinho da torre: as crianças andam em fila só em linha reta pelo tabuleiro do chão.',
    abertura: 'A torre é forte e direta: ela anda igual a um trem nos trilhos.',
    teoria: [
      passo(T, 'Esta é a **torre**. Ela anda igual a um **trem** nos trilhos: sempre reto!', { pose: 'apresentando', ilustra: 'trem' }),
      passo(T, 'A torre vai para a frente, para trás e para os lados.', { setas: raios(T, 'd4') }),
      passo(T, 'E vai longe, quantas casas quiser! Daqui ela alcança **14 casas**.', { destaques: verde(vai(T, 'd4')) }),
      passo(T, 'Mas a torre **não faz curva** e não anda torto.', { pose: 'atencao', setas: [{ de: 'd4', para: 'e5', cor: 'vermelho' }, { de: 'd4', para: 'c3', cor: 'vermelho' }] }),
      passo(T, 'Sua vez: leve a torre branca até a casa ==d8==.', { pose: 'curioso', interativo: { lance: 'd4d8', acerto: 'Isso! Reto para cima, sem parar.' } }),
      passo(A1, 'Do cantinho, a torre corre a fileira e a coluna inteiras!', { setas: raios(A1, 'a1') }),
      passo(A1, 'Leve a torre branca até o outro canto, em ==h1==.', { pose: 'curioso', interativo: { lance: 'a1h1', acerto: 'Piuí! O trem chegou.' } }),
      passo(T, 'Resumo: a torre anda reto, quantas casas quiser.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Movimento da torre', itens: [
      casaPeca(F('Kh1 ka8 Rc4'), 'Toque numa casa onde a torre pode ir', 'c4', 'Olhe a coluna c e a fileira 4.'),
      lance(F('Kh1 ka8 Re2'), 'Leve a torre branca até e7', ['e2e7']),
      casaPeca(F('Kh8 ka1 Rf5'), 'Toque numa casa onde a torre pode ir', 'f5'),
      mc('Como a torre anda?', ['Torto', 'Reto', 'Pulando'], 1),
      lance(F('Kh1 ka8 Rb3'), 'Leve a torre branca até g3', ['b3g3'], 'Pela fileira 3.')
    ] },
    avaliacao: [
      casaPeca(F('Ka1 kh8 Rd6'), 'Toque numa casa onde a torre pode ir', 'd6'),
      mc('A torre faz curva?', ['Sim', 'Não'], 1),
      lance(F('Kh2 ka8 Rc1'), 'Leve a torre branca até c8', ['c1c8']),
      mc('Onde a torre fica no começo do jogo?', ['Nos cantinhos', 'No meio', 'Na frente'], 0)
    ] });
}

{
  const B = F('Kh1 kh8 Rd4 Pf4 pd6');
  aula({ titulo: 'A torre captura', icone: '😋', ilustra: 'nham', avatar: 'peca-torre',
    objetivo: 'Capturar com a torre e perceber que ela não pula peças.',
    atividade: 'Pega-pega no tabuleiro: torre contra 3 peões; a torre só captura em linha reta.',
    abertura: 'Capturar é tirar a peça do adversário do tabuleiro. Nham!',
    teoria: [
      passo(B, 'A torre também **captura**! Capturar é tirar a peça do adversário do tabuleiro.', { pose: 'apresentando', ilustra: 'nham' }),
      passo(B, 'O peão preto em d6 está no caminho da torre. Ela pode capturá-lo!', { setas: [{ de: 'd4', para: 'd6', cor: 'amarelo' }] }),
      passo(B, 'Capture o peão preto com a torre branca!', { pose: 'curioso', interativo: { lance: 'd4d6', acerto: 'Nham! A torre ocupa a casa e o peão sai.' } }),
      passo(B, 'A torre **não pula**. O peão branco em f4 é amigo e fecha o caminho.', { pose: 'atencao', destaques: verde(vai(B, 'd4')) }),
      passo(B, 'E ninguém captura peça amiga: só as do adversário.', { setas: [{ de: 'd4', para: 'f4', cor: 'vermelho' }] }),
      passo(B, 'Resumo: a torre captura em linha reta e não pula ninguém.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Capturas da torre', itens: [
      lance(F('Kh1 kh8 Rb1 rb5'), 'Capture a torre preta', ['b1b5']),
      lance(F('Kh1 ka8 Re4 nb4'), 'Capture o cavalo preto', ['e4b4'], 'Ele está na mesma fileira da torre.'),
      lance(F('Ka1 kh8 Rd2 qd7'), 'Capture a dama preta', ['d2d7']),
      casaPeca(F('Kh1 kh8 Rc3 Pc6 pf3'), 'Toque numa casa onde a torre pode ir', 'c3', 'O peão branco fecha a coluna; o preto pode ser capturado.'),
      lance(F('Kh2 ka8 Rf1 bf6'), 'Capture o bispo preto', ['f1f6'])
    ] },
    avaliacao: [
      lance(F('Kh1 kh8 Ra2 ra6'), 'Capture a torre preta', ['a2a6']),
      mc('A torre pode capturar uma peça amiga?', ['Sim', 'Não'], 1),
      lance(F('Kb1 kh8 Rc1 nc7'), 'Capture o cavalo preto', ['c1c7']),
      mc('Capturar é…', ['Tirar a peça do adversário', 'Pular por cima da peça'], 0)
    ] });
}

{
  const T = F('Kh2 ke8 Bd4'), B = F('Kh1 ka8 Bd4 Pe3 pb6');
  aula({ titulo: 'O bispo', icone: '🛝', ilustra: 'escorregador', avatar: 'peca-bispo',
    objetivo: 'Movimentar o bispo na diagonal e entender que ele nunca muda de cor.',
    atividade: 'Brincadeira do bispo: só pisar nas casas da mesma cor, andando inclinado.',
    abertura: 'O bispo adora escorregador: ele só anda na diagonal!',
    teoria: [
      passo(T, 'Este é o **bispo**. Ele adora **escorregador**: só anda na diagonal!', { pose: 'apresentando', ilustra: 'escorregador' }),
      passo(T, 'Para cima, para baixo, para um lado e para o outro: parece um **X**!', { setas: raios(T, 'd4') }),
      passo(T, 'Quantas casas quiser! Daqui o bispo alcança **13 casas**.', { destaques: verde(vai(T, 'd4')) }),
      passo(T, 'Segredo do bispo: ele **nunca muda de cor**. Este aqui vive nas casas escuras.', { pose: 'surpreso', destaques: verde(vai(T, 'd4')) }),
      passo(ini, 'Por isso cada exército tem **dois bispos**: um da casa clara e um da casa escura.', { destaques: cor(['c1', 'f1', 'c8', 'f8'], 'amarelo') }),
      passo(T, 'Sua vez: leve o bispo branco até ==a7==.', { pose: 'curioso', interativo: { lance: 'd4a7', acerto: 'Isso! Escorregou certinho.' } }),
      passo(B, 'O bispo **não pula**. O peão branco fecha um caminho, e o peão preto pode ser capturado.', { pose: 'atencao', destaques: verde(vai(B, 'd4')) }),
      passo(B, 'Capture o peão preto com o bispo branco!', { pose: 'curioso', interativo: { lance: 'd4b6', acerto: 'Nham! Na diagonal.' } }),
      passo(T, 'Resumo: diagonal, quantas casas quiser, sempre na mesma cor.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Movimento do bispo', itens: [
      casaPeca(F('Ka2 kh8 Be4'), 'Toque numa casa onde o bispo pode ir', 'e4', 'Pense num X saindo do bispo.'),
      lance(F('Kh1 ka8 Bb1 rf5'), 'Capture a torre preta', ['b1f5']),
      mc('O bispo anda…', ['Reto', 'Na diagonal', 'Em L'], 1),
      lance(F('Kh2 kb8 Bc1'), 'Leve o bispo branco até h6', ['c1h6']),
      casaPeca(F('Ka1 kh8 Bf5 Pd3 nh7'), 'Toque numa casa onde o bispo pode ir', 'f5')
    ] },
    avaliacao: [
      casaPeca(F('Kh1 ka8 Bc4'), 'Toque numa casa onde o bispo pode ir', 'c4'),
      mc('O bispo da casa escura pode ir para uma casa clara?', ['Sim', 'Não, nunca'], 1),
      lance(F('Ka1 kh8 Bg3 qc7'), 'Capture a dama preta', ['g3c7']),
      mc('Quantos bispos cada exército tem?', ['1', '2', '3'], 1)
    ] });
}

{
  const T = F('Kh2 kb8 Qd4'), C = F('Kh1 ka8 Qe2 rb5');
  aula({ titulo: 'A dama', icone: '⚡', ilustra: 'raio', avatar: 'peca-dama',
    objetivo: 'Movimentar a dama: reto e na diagonal (torre + bispo).',
    atividade: 'Estátua da dama: a turma imita as 8 direções da dama com os braços.',
    abertura: 'A dama é a super-heroína do exército. Ela vai para todo lado!',
    teoria: [
      passo(T, 'Esta é a **dama**, a peça mais forte. Ela é uma super-heroína!', { pose: 'apresentando', ilustra: 'raio' }),
      passo(T, 'A dama anda **reto**, igual à torre...', { setas: raios(T, 'd4', 'azul', 'reto') }),
      passo(T, '...e anda na **diagonal**, igual ao bispo!', { setas: raios(T, 'd4', 'azul', 'diagonal') }),
      passo(T, 'Juntando tudo, daqui ela alcança **27 casas**!', { pose: 'surpreso', destaques: verde(vai(T, 'd4')) }),
      passo(T, 'Sua vez: leve a dama branca até ==h8==.', { pose: 'curioso', interativo: { lance: 'd4h8', acerto: 'Zum! Foi longe.' } }),
      passo(C, 'Ela também captura, reto ou na diagonal. Capture a torre preta com a dama branca!', { pose: 'curioso', interativo: { lance: 'e2b5', acerto: 'Nham! Pela diagonal.' } }),
      passo(ini, 'No começo, a dama fica na casa da **sua cor**: a branca na clara, a preta na escura.', { destaques: cor(['d1', 'd8'], 'amarelo') }),
      passo(T, 'Resumo: a dama anda reto e na diagonal. É a mais forte!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Movimento da dama', itens: [
      casaPeca(F('Kg1 ka2 Qe5'), 'Toque numa casa onde a dama pode ir', 'e5'),
      lance(F('Kh1 ka8 Qd2 ng5'), 'Capture o cavalo preto', ['d2g5']),
      mc('A dama anda como quais peças juntas?', ['Torre e bispo', 'Cavalo e peão', 'Rei e peão'], 0),
      lance(F('Kh1 ka8 Qb2'), 'Leve a dama branca até g7', ['b2g7']),
      lance(F('Kh2 kb8 Qd1 rd6'), 'Capture a torre preta', ['d1d6'])
    ] },
    avaliacao: [
      casaPeca(F('Kh8 ka1 Qd5'), 'Toque numa casa onde a dama pode ir', 'd5'),
      mc('Qual é a peça mais forte?', ['Peão', 'Dama', 'Rei'], 1),
      lance(F('Ka1 kh8 Qc2 bc7'), 'Capture o bispo preto', ['c2c7']),
      mc('A dama branca começa numa casa…', ['Clara', 'Escura'], 0)
    ] });
}

{
  const T = F('Ke4 ka8'), C = F('Ka1 kh8');
  aula({ titulo: 'O rei', icone: '👑', ilustra: 'coroa', avatar: 'peca-rei',
    objetivo: 'Movimentar o rei: uma casa para qualquer lado; reis nunca se encostam.',
    atividade: 'Siga o rei: um aluno é o rei e só pode dar um passinho; a turma conta as casas.',
    abertura: 'O rei é o chefe. Ele é devagar, mas é o mais importante!',
    teoria: [
      passo(T, 'Este é o **rei**, o chefe! Ele é o mais importante do jogo.', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(T, 'O rei anda devagarinho: só uma casa, para qualquer lado.', { setas: setasPara(T, 'e4') }),
      passo(T, 'No meio do tabuleiro, ele tem **8 casas** para ir.', { destaques: verde(vai(T, 'e4')) }),
      passo(C, 'No cantinho, só **3 casas**.', { destaques: verde(vai(C, 'a1')) }),
      passo(T, 'Sua vez: leve o rei branco para cima, até a casa ==e5==.', { pose: 'curioso', interativo: { lance: 'e4e5', acerto: 'Um passinho. Isso!' } }),
      passo(F('Ke4 kh8 nd5'), 'O rei também captura, uma casinha só. Capture o cavalo preto com o rei branco!', { pose: 'curioso', interativo: { lance: 'e4d5', acerto: 'Nham! O rei também come.' } }),
      passo(F('Ke4 ke6'), 'Cuidado: os dois reis **nunca** ficam encostados um no outro!', { pose: 'atencao', ilustra: 'perigo', destaques: cor(['d5', 'e5', 'f5'], 'vermelho') }),
      passo(T, 'Resumo: o rei anda uma casa e nunca encosta no outro rei.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Movimento do rei', itens: [
      casaPeca(F('Kd3 kh8'), 'Toque numa casa onde o rei pode ir', 'd3'),
      casaPeca(F('Kh1 ka8'), 'Toque numa casa onde o rei pode ir', 'h1', 'No canto são poucas casas.'),
      lance(F('Kc4 kh8 rb5'), 'Capture a torre preta', ['c4b5']),
      mc('Quantas casas o rei anda de cada vez?', ['1', '2', 'Quantas quiser'], 0),
      mc('Um rei pode encostar no outro?', ['Sim', 'Não'], 1)
    ] },
    avaliacao: [
      casaPeca(F('Kb2 kh8'), 'Toque numa casa onde o rei pode ir', 'b2'),
      lance(F('Kf5 ka8 ng5'), 'Capture o cavalo preto', ['f5g5']),
      mc('Qual peça é a mais importante?', ['Dama', 'Rei', 'Torre'], 1),
      mc('No cantinho, quantas casas o rei tem?', ['3', '5', '8'], 0)
    ] });
}

aula({ titulo: 'Gincana das peças', icone: '🎯', ilustra: 'festa',
  objetivo: 'Revisar o movimento de torre, bispo, dama e rei.',
  atividade: 'Gincana em equipes: cada acerto no tabuleiro grande vale uma estrela no quadro.',
  abertura: 'Dia de gincana! Vamos ver quem lembra de tudo.',
  teoria: [
    passo(ini, 'Hoje é dia de **gincana**! Vamos lembrar tudo o que aprendemos.', { pose: 'apresentando', ilustra: 'festa' }),
    passo(F('Kh2 kb8 Rd4'), 'A torre anda reto, como um trem.', { setas: raios(F('Kh2 kb8 Rd4'), 'd4') }),
    passo(F('Kh2 kb8 Bd4'), 'O bispo anda na diagonal, como um escorregador.', { setas: raios(F('Kh2 kb8 Bd4'), 'd4') }),
    passo(F('Kh2 kb8 Qd4'), 'A dama anda reto e na diagonal.', { setas: raios(F('Kh2 kb8 Qd4'), 'd4') }),
    passo(F('Ke4 ka8'), 'E o rei anda uma casinha.', { setas: setasPara(F('Ke4 ka8'), 'e4') }),
    passo(ini, 'Agora é com vocês. Valendo!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Gincana', itens: [
    casaPeca(F('Kh8 ka1 Rf3'), 'Toque numa casa onde a torre pode ir', 'f3'),
    casaPeca(F('Kh8 ka1 Be3'), 'Toque numa casa onde o bispo pode ir', 'e3'),
    casaPeca(F('Kh7 ka2 Qc6'), 'Toque numa casa onde a dama pode ir', 'c6'),
    casaPeca(F('Kg6 ka1'), 'Toque numa casa onde o rei pode ir', 'g6'),
    lance(F('Kh1 ka8 Rd1 bd7'), 'Capture o bispo preto', ['d1d7']),
    mc('Qual peça anda em X?', ['Torre', 'Bispo', 'Rei'], 1)
  ] },
  avaliacao: [
    casaPeca(F('Ka1 kh8 Rd5'), 'Toque numa casa onde a torre pode ir', 'd5'),
    mc('Qual peça anda só uma casa?', ['Rei', 'Dama', 'Torre'], 0),
    lance(F('Kh1 ka8 Bf1 rb5'), 'Capture a torre preta', ['f1b5']),
    mc('Qual peça junta a torre e o bispo?', ['Dama', 'Rei', 'Peão'], 0)
  ] });

// ================================================================ 2º BIMESTRE: cavalo, peão e segurança das peças
{
  const T = F('Kh1 ka8 Nd4'), C = F('Kh1 ka8 Na1');
  aula({ titulo: 'O cavalo', icone: '🐴', ilustra: 'cavalinho', avatar: 'peca-cavalo',
    objetivo: 'Movimentar o cavalo em L e perceber que ele troca de cor a cada pulo.',
    atividade: 'Amarelinha do cavalo: pular em L num tabuleiro de fita no chão.',
    abertura: 'O cavalo é o único que pula! Ele anda desenhando um L.',
    teoria: [
      passo(T, 'Este é o **cavalo**. Ele é o único que **pula**!', { pose: 'apresentando', ilustra: 'cavalinho' }),
      passo(T, 'O cavalo anda em **L**: duas casas reto e uma para o lado.', { destaques: [...cor(['d5', 'd6'], 'amarelo'), ...verde(['e6'])], setas: [{ de: 'd4', para: 'e6', cor: 'azul' }] }),
      passo(T, 'Daqui do meio, o cavalo tem **8 casas** para pular.', { destaques: verde(vai(T, 'd4')) }),
      passo(T, 'Olha o desenho: parece uma estrela em volta dele!', { setas: setasPara(T, 'd4') }),
      passo(T, 'Truque: o cavalo **sempre troca de cor**. Saiu da casa escura, cai na clara!', { pose: 'surpreso', destaques: verde(vai(T, 'd4')) }),
      passo(T, 'Sua vez: faça o cavalo branco pular até ==e6==.', { pose: 'curioso', interativo: { lance: 'd4e6', acerto: 'Hop! Pulo em L.' } }),
      passo(C, 'No cantinho, o cavalo fica fraquinho: só **2 casas**.', { pose: 'atencao', destaques: verde(vai(C, 'a1')) }),
      passo(T, 'Resumo: o cavalo anda em L, pula e troca de cor.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Pulo do cavalo', itens: [
      casaPeca(F('Kh1 ka8 Ne4'), 'Toque numa casa onde o cavalo pode ir', 'e4', 'Duas casas reto, uma para o lado.'),
      casaPeca(F('Kh8 ka8 Nb1'), 'Toque numa casa onde o cavalo pode ir', 'b1'),
      lance(F('Kh1 ka8 Ng1'), 'Pule com o cavalo branco até f3', ['g1f3']),
      mc('Como o cavalo anda?', ['Em L', 'Reto', 'Na diagonal'], 0),
      casaPeca(F('Ka1 kh8 Nf5'), 'Toque numa casa onde o cavalo pode ir', 'f5')
    ] },
    avaliacao: [
      casaPeca(F('Kh1 ka8 Nc3'), 'Toque numa casa onde o cavalo pode ir', 'c3'),
      mc('O cavalo pode pular outras peças?', ['Sim', 'Não'], 0),
      lance(F('Kh1 ka8 Nb1'), 'Pule com o cavalo branco até c3', ['b1c3']),
      mc('O cavalo está numa casa clara. Depois do pulo, ele cai numa casa…', ['Clara', 'Escura'], 1)
    ] });
}

{
  const P = F('Kh1 ka8 Nd4 Pc3 Pc4 Pc5 Pd3 Pd5 Pe3 Pe4 Pe5'), C = F('Kh1 ka8 Nd4 rc6');
  aula({ titulo: 'O cavalo pula e captura', icone: '🐴', ilustra: 'cavalinho', avatar: 'peca-cavalo',
    objetivo: 'Usar o pulo do cavalo para sair de casa e para capturar.',
    atividade: 'Caça ao tesouro: um cavalo e três "tesouros" (peões); quem captura todos em menos pulos?',
    abertura: 'Pulando por cima de todo mundo, o cavalo chega aonde ninguém chega.',
    teoria: [
      passo(ini, 'O cavalo é o único que pode sair logo no começo, **pulando** os peões!', { pose: 'apresentando', ilustra: 'cavalinho', animacao: ['g1f3'] }),
      passo(ini, 'As pretas também podem!', { animacao: ['g1f3', 'b8c6'] }),
      passo(P, 'Mesmo cercado, ele pula por cima. Ainda tem **8 casas** para ir!', { pose: 'surpreso', destaques: verde(vai(P, 'd4')) }),
      passo(F('Kh1 ka8 Nd4 rc6 pf5'), 'O cavalo captura a peça da casa onde ele cai.', { setas: [{ de: 'd4', para: 'c6', cor: 'vermelho' }, { de: 'd4', para: 'f5', cor: 'vermelho' }] }),
      passo(C, 'Capture a torre preta com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'd4c6', acerto: 'Hop, nham! Pulou e capturou.' } }),
      passo(ini, 'Resumo: o cavalo pula por cima das peças e captura onde cai.', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Capturas do cavalo', itens: [
      lance(F('Kh1 ka8 Nf3 qe5'), 'Capture a dama preta', ['f3e5']),
      lance(F('Kh1 ka8 Nc3 bb5'), 'Capture o bispo preto', ['c3b5']),
      lance(F('Ka1 kh8 Ne4 rf6'), 'Capture a torre preta', ['e4f6']),
      casaPeca(F('Kh1 ka8 Nd5 Pc3 pe7'), 'Toque numa casa onde o cavalo pode ir', 'd5', 'Na casa do peão amigo ele não pode cair.'),
      mc('O cavalo pode pular por cima dos peões?', ['Sim', 'Não'], 0)
    ] },
    avaliacao: [
      lance(F('Kh1 ka8 Nb5 nc7'), 'Capture o cavalo preto', ['b5c7']),
      lance(F('Ka1 kh8 Ng3 rh5'), 'Capture a torre preta', ['g3h5']),
      mc('Quando o cavalo pula, as peças que ficaram embaixo…', ['Saem do tabuleiro', 'Continuam no lugar'], 1),
      mc('Qual peça pode sair logo no primeiro lance, além dos peões?', ['O cavalo', 'A torre', 'O bispo'], 0)
    ] });
}

{
  const P2 = F('Kd2 ka8 Pe2'), P3 = F('Kd2 ka8 Pe4');
  aula({ titulo: 'O peão', icone: '💂', ilustra: 'soldado', avatar: 'peca-peao',
    objetivo: 'Movimentar o peão: para a frente, uma casa (ou duas no primeiro lance).',
    atividade: 'Marcha dos soldadinhos: as crianças andam só para a frente; no primeiro passo podem dar dois.',
    abertura: 'O peão é o soldadinho corajoso: ele sempre vai em frente.',
    teoria: [
      passo(P2, 'Este é o **peão**, o soldadinho corajoso. Ele só anda **para a frente**!', { pose: 'apresentando', ilustra: 'soldado' }),
      passo(P2, 'No primeiro passo, ele pode andar **2 casas** de uma vez!', { destaques: verde(vai(P2, 'e2')) }),
      passo(P2, 'Sua vez: leve o peão branco duas casas, até ==e4==.', { pose: 'curioso', interativo: { lance: 'e2e4', acerto: 'Marcha! Dois passos.' } }),
      passo(P3, 'Depois do primeiro passo, é uma casa de cada vez.', { destaques: verde(vai(P3, 'e4')) }),
      passo(P3, 'O peão **nunca volta** para trás.', { pose: 'atencao', setas: [{ de: 'e4', para: 'e3', cor: 'vermelho' }] }),
      passo(F('Ka1 kh8 pd7', 'b'), 'Os peões pretos andam para baixo e também podem andar **2 casas** no primeiro passo.', { destaques: verde(vai(F('Ka1 kh8 pd7', 'b'), 'd7')) }),
      passo(P3, 'Resumo: o peão anda para a frente, uma casa (ou duas na primeira vez).', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Movimento do peão', itens: [
      casaPeca(F('Ka1 kh8 Pc2'), 'Toque numa casa onde o peão pode ir', 'c2'),
      casaPeca(F('Ka1 kh8 Pf4'), 'Toque numa casa onde o peão pode ir', 'f4', 'Ele já saiu de casa.'),
      lance(F('Ka1 kh8 Pd2'), 'Leve o peão branco até d4', ['d2d4']),
      mc('Para onde o peão anda?', ['Para a frente', 'Para trás', 'Para os lados'], 0),
      casaPeca(F('Ka1 kh8 pg7', 'b'), 'Toque numa casa onde o peão pode ir', 'g7', 'O peão preto anda para baixo.')
    ] },
    avaliacao: [
      casaPeca(F('Ka1 kh8 Pb3'), 'Toque numa casa onde o peão pode ir', 'b3'),
      mc('No primeiro passo, quantas casas o peão pode andar?', ['1 ou 2', '3', 'Quantas quiser'], 0),
      lance(F('Ka1 kh8 Pg2'), 'Leve o peão branco até g4', ['g2g4']),
      mc('O peão pode voltar?', ['Sim', 'Não'], 1)
    ] });
}

aula({ titulo: 'O peão captura', icone: '✂️', ilustra: 'nham', avatar: 'peca-peao',
  objetivo: 'Capturar com o peão na diagonal e reconhecer o peão travado.',
  atividade: 'Os peões se cumprimentam na diagonal: em duplas, mostrar com os braços onde o peão captura.',
  abertura: 'O peão anda reto, mas captura na diagonal. Que diferente!',
  teoria: [
    passo(F('Ka1 kh8 Pe4 nd5 nf5'), 'O peão é diferente: ele anda reto, mas **captura na diagonal**!', { pose: 'apresentando', ilustra: 'nham', setas: [{ de: 'e4', para: 'd5', cor: 'vermelho' }, { de: 'e4', para: 'f5', cor: 'vermelho' }] }),
    passo(F('Ka1 kh8 Pe4 nd5'), 'Capture o cavalo preto com o peão branco!', { pose: 'curioso', interativo: { lance: 'e4d5', acerto: 'Nham! Na diagonal.' } }),
    passo(F('Ka1 kh8 Pe4 pe5'), 'Se tem alguém bem na frente, o peão fica **travado**: não anda e não captura para a frente.', { pose: 'atencao', setas: [{ de: 'e4', para: 'e5', cor: 'vermelho' }] }),
    passo(F('Ka1 kh8 Pc4 pb5 pd5'), 'Duas peças na diagonal? Ele escolhe uma!', { setas: [{ de: 'c4', para: 'b5', cor: 'vermelho' }, { de: 'c4', para: 'd5', cor: 'vermelho' }] }),
    passo(F('Ka1 kh8 Pe4 pd5'), 'Resumo: o peão anda reto e captura na diagonal.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Capturas do peão', itens: [
    lance(F('Ka1 kh8 Pd4 ne5'), 'Capture o cavalo preto', ['d4e5']),
    casaPeca(F('Ka1 kh8 Pe4 pd5 pe5'), 'Toque numa casa onde o peão pode ir', 'e4', 'Ele está travado na frente.'),
    lance(F('Ka1 kh8 Pg3 bh4'), 'Capture o bispo preto', ['g3h4']),
    mc('Como o peão captura?', ['Para a frente', 'Na diagonal', 'Para trás'], 1),
    casaPeca(F('Ka1 kh8 Pb2 ra3 pc3'), 'Toque numa casa onde o peão pode ir', 'b2')
  ] },
  avaliacao: [
    lance(F('Kh1 ka8 Pf4 qe5 pf5'), 'Capture a dama preta', ['f4e5']),
    casaPeca(F('Ka1 kh8 Pd3 pc4 pd4'), 'Toque numa casa onde o peão pode ir', 'd3'),
    mc('Um peão com outro peão bem na frente pode andar?', ['Sim', 'Não'], 1),
    mc('O peão captura para trás?', ['Sim', 'Não'], 1)
  ] });

aula({ titulo: 'A promoção', icone: '👑', ilustra: 'coroa', avatar: 'peca-peao',
  objetivo: 'Entender a promoção: o peão que chega ao fim vira outra peça (quase sempre dama).',
  atividade: 'Corrida da coroa: cada peão que chega ao fim do tabuleiro ganha uma coroa de papel.',
  abertura: 'O peão tem um sonho: virar dama!',
  teoria: [
    passo(F('Ka1 kh6 Pe7'), 'O peão tem um sonho: chegar do **outro lado** do tabuleiro!', { pose: 'apresentando', ilustra: 'coroa', destaques: cor(['e8'], 'amarelo') }),
    passo(F('Ka1 kh6 Pe7'), 'Quando chega lá, ele **vira outra peça**. Quase sempre vira **dama**!', { pose: 'surpreso', animacao: ['e7e8q'] }),
    passo(F('Ka1 kh6 Pd2'), 'É uma viagem longa: passo a passo até a fileira 8.', { setas: [{ de: 'd3', para: 'd8', cor: 'azul' }] }),
    passo(F('Ka1 kh6 Pb7'), 'Sua vez: leve o peão branco até ==b8== e escolha a dama!', { pose: 'curioso', interativo: { lance: 'b7b8q', acerto: 'Coroado! Agora é uma dama.' } }),
    passo(F('Kh8 ka3 pd2', 'b'), 'Os peões pretos viram dama lá embaixo, na fileira 1.', { animacao: ['d2d1q'] }),
    passo(ini, 'Por isso todo peão é importante: ele pode virar dama!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Promoção', itens: [
    lance(F('Ka1 kh6 Pc7'), 'Promova o peão branco a dama', ['c7c8q'], 'Ande uma casa e escolha a dama.'),
    lance(F('Kc1 ka3 Pg7 rh8'), 'Capture a torre preta e vire dama', ['g7h8q'], 'O peão captura na diagonal.'),
    mc('Em qual peça o peão quase sempre se transforma?', ['Rei', 'Dama', 'Peão'], 1),
    casa(F('Ka1 kh6 Pe5'), 'Toque na casa onde o peão branco vai virar dama', ['e8'])
  ] },
  avaliacao: [
    lance(F('Ka1 kh6 Pa7'), 'Promova o peão branco a dama', ['a7a8q']),
    mc('O peão pode virar rei?', ['Sim', 'Não'], 1),
    casa(F('Kh8 ka1 pd4', 'b'), 'Toque na casa onde o peão preto vai virar dama', ['d1']),
    mc('Onde o peão branco vira dama?', ['Na fileira 8', 'Na fileira 1', 'No meio'], 0)
  ] });

aula({ titulo: 'Arrumando o tabuleiro', icone: '🧩', ilustra: 'quebracabeca',
  objetivo: 'Montar a posição inicial sozinho.',
  atividade: 'Corrida de montagem: as duplas montam o tabuleiro e o professor confere a dama na sua cor.',
  abertura: 'Hoje você vai aprender a arrumar o tabuleiro sozinho!',
  teoria: [
    passo(vz, 'Hoje você vai aprender a **arrumar** o tabuleiro sozinho!', { pose: 'apresentando', ilustra: 'quebracabeca' }),
    passo(vz, 'Primeiro, gire o tabuleiro: casa **clara** no canto da direita.', { destaques: cor(['h1'], 'amarelo') }),
    passo(F('Ke1 ke8'), 'Os reis ficam no meio da primeira fileira: nas casas e1 e e8.', { destaques: cor(['e1', 'e8'], 'amarelo') }),
    passo(F('Ke1 ke8 Qd1 qd8'), 'A dama fica ao lado do rei, na casa da **sua cor**: a branca na clara, a preta na escura.', { destaques: cor(['d1', 'd8'], 'amarelo') }),
    passo(F('Ke1 ke8 Qd1 qd8 Bc1 Bf1 bc8 bf8'), 'Os bispos ficam um de cada lado.', { destaques: cor(['c1', 'f1', 'c8', 'f8'], 'amarelo') }),
    passo(F('Ke1 ke8 Qd1 qd8 Bc1 Bf1 bc8 bf8 Nb1 Ng1 nb8 ng8'), 'Os cavalos, do lado dos bispos.', { destaques: cor(['b1', 'g1', 'b8', 'g8'], 'amarelo') }),
    passo(F('Ke1 ke8 Qd1 qd8 Bc1 Bf1 bc8 bf8 Nb1 Ng1 nb8 ng8 Ra1 Rh1 ra8 rh8'), 'As torres, nos cantinhos.', { destaques: cor(['a1', 'h1', 'a8', 'h8'], 'amarelo') }),
    passo(ini, 'E os 8 peões na frente. Prontinho para jogar!', { pose: 'comemorando' }),
    passo(semPecas('d1'), 'Está faltando a dama branca! Toque na casa dela.', { pose: 'curioso', interativo: { casa: 'd1', acerto: 'Isso! Dama branca na casa clara.' } }),
    passo(ini, 'Resumo: canto claro à direita, dama na sua cor e peões na frente.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'O que está faltando?', itens: [
    casa(semPecas('h1'), 'Falta uma torre branca. Toque na casa dela', ['h1']),
    casa(semPecas('f8'), 'Falta um bispo preto. Toque na casa dele', ['f8']),
    casa(semPecas('b1'), 'Falta um cavalo branco. Toque na casa dele', ['b1']),
    mc('A dama branca começa numa casa…', ['Clara', 'Escura'], 0),
    casa(vz, 'Toque na casa onde o rei branco começa', ['e1'])
  ] },
  avaliacao: [
    casa(semPecas('d8'), 'Falta a dama preta. Toque na casa dela', ['d8'], 'Dama preta na casa escura.'),
    casa(vz, 'Toque numa casa onde começa um peão preto', fileira(7)),
    mc('O que fica nos cantinhos?', ['Torres', 'Reis', 'Cavalos'], 0),
    mc('O canto à sua direita deve ser…', ['Claro', 'Escuro'], 0)
  ] });

{
  const PW = F('Ke1 ke8 Pa2 Pb2 Pc2 Pd2 Pe2 Pf2 Pg2 Ph2 pa7 pb7 pc7 pd7 pe7 pf7 pg7 ph7');
  aula({ titulo: 'O jogo dos peões', icone: '🏁', ilustra: 'corrida',
    objetivo: 'Jogar o jogo dos peões: avançar, capturar e chegar primeiro ao outro lado.',
    atividade: 'Torneio relâmpago do jogo dos peões, em duplas, trocando de adversário a cada partida.',
    abertura: 'Hoje tem um jogo só de soldadinhos. Quem chega primeiro do outro lado?',
    teoria: [
      passo(PW, 'Hoje tem **jogo dos peões**! Só os soldadinhos jogam; os reis ficam olhando.', { pose: 'apresentando', ilustra: 'corrida' }),
      passo(PW, 'Quem levar um peão até o outro lado **primeiro**, vence!', { destaques: cor(fileira(8), 'amarelo') }),
      passo(PW, 'Também vence quem capturar **todos** os peões do adversário.'),
      passo(PW, 'Olha um começo: peão anda, peão responde, peão captura!', { animacao: ['e2e4', 'd7d5', 'e4d5'] }),
      passo(depoisDe(['e2e4', 'd7d5'], PW), 'Sua vez: capture o peão preto com o peão branco!', { pose: 'curioso', interativo: { lance: 'e4d5', acerto: 'Nham! Agora você está na frente.' } }),
      passo(F('Ke1 ke8 Pb5 pf7 pg7'), 'Dica: peão sozinho, sem ninguém para barrar, é perigoso: ele corre para virar dama!', { destaques: cor(['b5', 'b6', 'b7', 'b8'], 'amarelo') }),
      passo(PW, 'Agora, em duplas, joguem no tabuleiro de verdade!', { pose: 'aprovando' })
    ],
    exercicios: { instrucao: 'Jogo dos peões', itens: [
      lance(F('Ke1 ke8 Pc4 pd5 pd6'), 'Capture o peão preto', ['c4d5']),
      lance(F('Ka1 kh6 Pf7'), 'Faça o peão branco virar dama', ['f7f8q']),
      casaPeca(F('Ke1 ke8 Pd4 pc5 pd5 pe5'), 'Toque numa casa onde o peão pode ir', 'd4'),
      mc('Quem está mais perto de chegar do outro lado?', ['O peão branco', 'O peão preto'], 0, 'O branco precisa de 2 passos; o preto, de 3.', { fen: F('Ke1 ke8 Pa6 ph4') }),
      lance(F('Ke1 ke8 Pc2'), 'Leve o peão branco duas casas para a frente', ['c2c4'])
    ] },
    avaliacao: [
      lance(F('Ke1 ke8 Pe4 pf5 pe5'), 'Capture o peão preto', ['e4f5']),
      mc('No jogo dos peões, quem vence?', ['Quem chega primeiro do outro lado', 'Quem tem a camiseta mais bonita'], 0),
      casaPeca(F('Ke1 ke8 Pg2 ph3'), 'Toque numa casa onde o peão pode ir', 'g2'),
      mc('Os peões podem andar para trás?', ['Sim', 'Não'], 1)
    ] });
}

aula({ titulo: 'Quanto vale cada peça', icone: '🪙', ilustra: 'moedas',
  objetivo: 'Conhecer o valor das peças: peão 1, cavalo 3, bispo 3, torre 5, dama 9.',
  atividade: 'Mercadinho do xadrez: trocar peças por moedas de papel e ver quem fica mais rico.',
  abertura: 'Cada peça vale um tanto de moedinhas. Quem vale mais?',
  teoria: [
    passo(ini, 'Cada peça vale um tanto de **moedinhas**. Vamos ver quem vale mais!', { pose: 'apresentando', ilustra: 'moedas' }),
    passo(F('Ke1 ke8 Pd4'), 'O **peão** vale 1 moedinha.', { pose: 'peca-peao', destaques: cor(['d4'], 'amarelo') }),
    passo(F('Ke1 ke8 Nd4'), 'O **cavalo** vale 3.', { pose: 'peca-cavalo', destaques: cor(['d4'], 'amarelo') }),
    passo(F('Ke1 ke8 Bd4'), 'O **bispo** também vale 3.', { pose: 'peca-bispo', destaques: cor(['d4'], 'amarelo') }),
    passo(F('Ke1 ke8 Rd4'), 'A **torre** vale 5.', { pose: 'peca-torre', destaques: cor(['d4'], 'amarelo') }),
    passo(F('Ke1 ke8 Qd4'), 'A **dama** vale 9! É a mais valiosa.', { pose: 'peca-dama', destaques: cor(['d4'], 'amarelo') }),
    passo(F('Ke1 ke8'), 'E o **rei**? Ele não tem preço: perdeu o rei, perdeu o jogo!', { pose: 'peca-rei', ilustra: 'coroa' }),
    passo(F('Ke1 ke8 Rd4 nd7'), 'Dar uma torre (5) por um cavalo (3) é mau negócio!', { pose: 'atencao', ilustra: 'balanca' }),
    passo(ini, 'Resumo: peão 1, cavalo 3, bispo 3, torre 5 e dama 9.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Valor das peças', itens: [
    mc('Quanto vale o peão?', ['1', '3', '5'], 0),
    mc('Quem vale mais: a torre ou o cavalo?', ['A torre', 'O cavalo'], 0, 'Torre 5, cavalo 3.'),
    mc('Quanto vale a dama?', ['5', '9', '3'], 1),
    mc('O cavalo e o bispo valem…', ['O mesmo: 3', 'O cavalo vale mais', 'O bispo vale mais'], 0),
    lance(F('Kh1 ka8 Ne4 qf6 pd6'), 'Capture a peça preta que vale mais', ['e4f6'], 'A dama vale 9!')
  ] },
  avaliacao: [
    mc('Qual peça vale 5?', ['Torre', 'Bispo', 'Peão'], 0),
    lance(F('Kh1 ka8 Bc4 rf7 pb5'), 'Capture a peça preta que vale mais', ['c4f7']),
    mc('O rei vale…', ['1 moedinha', 'Ele não tem preço'], 1),
    mc('Duas torres valem…', ['10', '6', '2'], 0)
  ] });

aula({ titulo: 'Peça de graça', icone: '🎁', ilustra: 'presente',
  objetivo: 'Capturar peças desprotegidas e conferir se a peça está protegida antes.',
  atividade: 'Caça aos presentes: em posições no tabuleiro grande, a turma aponta a peça sem proteção.',
  abertura: 'Às vezes o adversário esquece uma peça sozinha. É um presente!',
  teoria: [
    passo(F('Kh1 kh8 Rd1 nd5'), 'Às vezes o adversário esquece uma peça sozinha. É um **presente**!', { pose: 'apresentando', ilustra: 'presente' }),
    passo(F('Kh1 kh8 Rd1 nd5'), 'O cavalo preto em d5 não tem ninguém para protegê-lo.', { setas: [{ de: 'd1', para: 'd5', cor: 'vermelho' }] }),
    passo(F('Kh1 kh8 Rd1 nd5'), 'Capture o cavalo preto com a torre branca!', { pose: 'curioso', interativo: { lance: 'd1d5', acerto: 'Presente aceito! Ganhou 3 moedinhas.' } }),
    passo(F('Kh1 kh8 Rd1 nd5 pe6'), 'Mas atenção: este cavalo tem um guarda-costas, o peão preto!', { pose: 'atencao', ilustra: 'escudo', setas: [{ de: 'e6', para: 'd5', cor: 'vermelho' }] }),
    passo(F('Kh1 kh8 Rd1 nd5 pe6'), 'Se a torre (5) capturar o cavalo (3), o peão captura a torre. Mau negócio!', { pose: 'pensativo', ilustra: 'balanca' }),
    passo(ini, 'Resumo: antes de jogar, procure os presentes, mas veja se têm guarda-costas!', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Presentes', itens: [
    lance(F('Kg1 kh8 Qd1 bd6'), 'Capture o bispo preto', ['d1d6']),
    lance(F('Kh1 ka8 Nc3 re4'), 'Capture a torre preta', ['c3e4']),
    lance(F('Ka1 kh8 Bb2 qe5'), 'Capture a dama preta', ['b2e5']),
    mc('O cavalo preto está protegido?', ['Sim, pelo peão preto', 'Não, está sozinho'], 0, null, { fen: F('Kh1 kh8 Rd1 nd5 pe6') }),
    lance(F('Ka1 kh8 Pd4 ne5 pf6'), 'Capture o cavalo preto', ['d4e5'], 'Peão (1) por cavalo (3) é bom negócio!')
  ] },
  avaliacao: [
    lance(F('Kh1 kh8 Rb1 rb6'), 'Capture a torre preta', ['b1b6']),
    mc('Uma peça sem proteção é…', ['Um presente', 'Uma peça invisível'], 0),
    lance(F('Ka1 kh8 Nd4 bc6'), 'Capture o bispo preto', ['d4c6']),
    mc('Antes de capturar, eu devo…', ['Ver se a peça está protegida', 'Fechar os olhos'], 0)
  ] });

aula({ titulo: 'Quem está em perigo?', icone: '🚨', ilustra: 'alarme',
  objetivo: 'Reconhecer peças atacadas e salvá-las fugindo.',
  atividade: 'Alarme! Quando o professor monta um ataque no tabuleiro grande, a turma faz "uó-uó" e aponta a peça.',
  abertura: 'Uma peça atacada pode ser capturada. Vamos ligar o alarme!',
  teoria: [
    passo(F('Kh1 kh8 Nd4 bb6'), 'Quando uma peça pode ser capturada, ela está **atacada**.', { pose: 'apresentando', ilustra: 'alarme', setas: [{ de: 'b6', para: 'd4', cor: 'vermelho' }] }),
    passo(F('Kh1 kh8 Nd4 bb6'), 'O bispo preto está mirando no cavalo branco! Perigo!', { pose: 'atencao', setas: [{ de: 'b6', para: 'd4', cor: 'vermelho' }] }),
    passo(F('Kh1 kh8 Nd4 bb6'), 'Para salvar, o cavalo pode **fugir** para uma casa segura.', { setas: [{ de: 'd4', para: 'f5', cor: 'verde' }] }),
    passo(F('Kh1 kh8 Nd4 bb6'), 'Fuja com o cavalo branco para a casa ==f5==.', { pose: 'curioso', interativo: { lance: 'd4f5', acerto: 'Ufa! Salvou o cavalo.' } }),
    passo(F('Kh1 kh8 Rd1 Bc4 ne3'), 'Às vezes são **duas** peças atacadas ao mesmo tempo. Olhe tudo!', { pose: 'surpreso', setas: [{ de: 'e3', para: 'd1', cor: 'vermelho' }, { de: 'e3', para: 'c4', cor: 'vermelho' }] }),
    passo(ini, 'Resumo: antes de jogar, pergunte sempre: quem está em perigo?', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Alarme!', itens: [
    casaAtacada(F('Kh1 kh8 Nd4 bb6'), 'Toque na peça branca que está atacada'),
    casaAtacada(F('Kh1 kh8 Rd1 Bf3 nb2'), 'Toque na peça branca que está atacada', 'Olhe os pulos do cavalo preto.'),
    casaAtacada(F('Kh1 kh8 Qe4 pf5'), 'Toque na peça branca que está atacada', 'O peão preto captura na diagonal.'),
    mc('Quantas peças brancas o cavalo preto está atacando?', ['1', '2', '3'], 1, null, { fen: F('Kh1 kh8 Rd1 Bc4 ne3') }),
    lance(F('Kh1 kh8 Nd4 bb6'), 'Salve o cavalo branco: fuja para a casa e6', ['d4e6'])
  ] },
  avaliacao: [
    casaAtacada(F('Ka1 kh8 Re4 Bg2 nd6'), 'Toque na peça branca que está atacada'),
    mc('Peça atacada é a que…', ['Pode ser capturada', 'Está protegida'], 0),
    casaAtacada(F('Kh1 ka8 Nc3 Bf4 Pa3 qd4'), 'Toque numa peça branca que está atacada'),
    mc('O que fazer com uma peça atacada?', ['Salvar a peça', 'Esquecer dela'], 0)
  ] });

aula({ titulo: 'Protegendo as peças', icone: '🛡️', ilustra: 'escudo',
  objetivo: 'Proteger uma peça atacada com outra peça (o guarda-costas).',
  atividade: 'Guarda-costas: em trios, um é a peça, outro o atacante e o terceiro corre para proteger.',
  abertura: 'Outra forma de salvar uma peça: dar um guarda-costas para ela!',
  teoria: [
    passo(F('Kh1 kh8 Nd4 Pe3 bb6'), 'Outra forma de salvar uma peça é **proteger**: deixar um amigo cuidando dela.', { pose: 'apresentando', ilustra: 'escudo', destaques: [...cor(['e3'], 'azul'), ...cor(['d4'], 'amarelo')] }),
    passo(F('Kh1 kh8 Nd4 Pe3 bb6', 'b'), 'Se o bispo preto capturar o cavalo, o peão branco captura o bispo de volta!', { animacao: ['b6d4', 'e3d4'] }),
    passo(F('Kh1 kh8 Nd4 Pe2 bb6'), 'Proteja o cavalo branco: leve o peão branco até ==e3==.', { pose: 'curioso', interativo: { lance: 'e2e3', acerto: 'Guarda-costas no lugar!' } }),
    passo(F('Kh1 kh8 Nd4 Pe3 bb6'), 'Proteger é como ter um **guarda-costas**!', { ilustra: 'escudo' }),
    passo(F('Kh1 kh8 Nd4 Pe3 bb6'), 'Resumo: peça atacada pode fugir ou ganhar um guarda-costas.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Guarda-costas', itens: [
    mc('Quem protege o cavalo branco?', ['O peão branco', 'O rei branco', 'Ninguém'], 0, null, { fen: F('Kh1 kh8 Nd4 Pe3 bb6') }),
    mc('O cavalo branco está protegido?', ['Sim', 'Não'], 1, null, { fen: F('Kh1 kh8 Nd4 bb6') }),
    lance(F('Kh1 kh8 Ba4 Pb2 rd4'), 'Proteja o bispo branco com o peão branco', ['b2b3']),
    casaAtacada(F('Kh1 kh8 Ba4 Pb2 rd4'), 'Toque na peça branca que está atacada'),
    mc('Proteger uma peça é…', ['Deixar um amigo cuidando dela', 'Esconder a peça no bolso'], 0)
  ] },
  avaliacao: [
    mc('Quem protege o bispo branco?', ['O peão branco', 'A torre preta', 'Ninguém'], 0, null, { fen: F('Kh1 kg8 Bd4 Pc3 ra4') }),
    mc('Se o adversário capturar uma peça protegida, eu…', ['Capturo de volta', 'Perco o jogo'], 0),
    lance(F('Kh1 kg8 Rh4 Pg2 be7'), 'Proteja a torre branca com o peão branco', ['g2g3']),
    mc('Quem pode ser guarda-costas?', ['Qualquer peça amiga', 'Só a dama'], 0)
  ] });

aula({ titulo: 'Capture quem ataca', icone: '⚔️', ilustra: 'tres',
  objetivo: 'Conhecer os três jeitos de salvar uma peça: fugir, proteger ou capturar o atacante.',
  atividade: 'Três dedinhos: a cada posição, a turma mostra 1 (fugir), 2 (proteger) ou 3 (capturar).',
  abertura: 'Lembra dos jeitos de salvar uma peça? Hoje tem um terceiro!',
  teoria: [
    passo(F('Kh1 kh8 Nd4 Rb1 bb6'), 'Peça atacada pode **fugir** ou ser **protegida**. Tem um terceiro jeito: **capturar quem ataca**!', { pose: 'gesto-tres', ilustra: 'tres' }),
    passo(F('Kh1 kh8 Nd4 Rb1 bb6'), 'O bispo preto ataca o cavalo, mas a torre branca pode capturar o bispo!', { setas: [{ de: 'b6', para: 'd4', cor: 'vermelho' }, { de: 'b1', para: 'b6', cor: 'amarelo' }] }),
    passo(F('Kh1 kh8 Nd4 Rb1 bb6'), 'Capture o bispo preto com a torre branca!', { pose: 'curioso', interativo: { lance: 'b1b6', acerto: 'O perigo sumiu e você ganhou uma peça!' } }),
    passo(F('Kh1 kh8 Nd4 Rb6'), 'Capturar quem ataca é ótimo: o perigo some e ainda ganha uma peça!', { pose: 'comemorando' }),
    passo(ini, 'Resumo: fugir, proteger ou capturar quem ataca.', { pose: 'aprovando' })
  ],
  exercicios: { instrucao: 'Salve a peça', itens: [
    lance(F('Ka1 kh8 Re1 Bg3 ne4'), 'Capture o cavalo preto que ataca o bispo branco', ['e1e4']),
    lance(F('Kh1 kh8 Bb2 Nf4 rd4'), 'Capture a torre preta', ['b2d4']),
    mc('Quais são os três jeitos de salvar uma peça atacada?', ['Fugir, proteger ou capturar quem ataca', 'Chorar, gritar ou desistir'], 0),
    lance(F('Kh1 kh8 Rc4 Pd2 bf7'), 'Proteja a torre branca com o peão branco', ['d2d3']),
    casaAtacada(F('Kh1 kh8 Re1 Bg3 ne4'), 'Toque na peça branca que está atacada')
  ] },
  avaliacao: [
    lance(F('Kh1 kh8 Pa3 Nc3 bb4'), 'Capture o bispo preto', ['a3b4']),
    mc('Capturar quem ataca é bom porque…', ['O perigo some e eu ganho uma peça', 'Eu perco a vez'], 0),
    mc('O bispo branco está protegido?', ['Sim, pelo peão branco', 'Não'], 0, null, { fen: F('Ka1 kh8 Bf3 Pg2 nd4') }),
    lance(F('Kh1 kh8 Nd4 bb6'), 'Salve o cavalo branco: fuja para a casa f5', ['d4f5'])
  ] });

aula({ titulo: 'Revisão e mini-torneio', icone: '🏆', ilustra: 'trofeu',
  objetivo: 'Revisar cavalo, peão, promoção, valor e segurança das peças; jogar o primeiro mini-torneio.',
  atividade: 'Mini-torneio da turma: partidas de 10 minutos; registre os resultados no sistema.',
  abertura: 'Fim do bimestre! Revisão rápida e depois... mini-torneio!',
  teoria: [
    passo(F('Kh1 ka8 Nd4'), 'O cavalo pula em L.', { pose: 'apresentando', setas: setasPara(F('Kh1 ka8 Nd4'), 'd4') }),
    passo(F('Ka1 kh8 Pe2 nd3'), 'O peão anda reto e captura na diagonal.', { destaques: verde(vai(F('Ka1 kh8 Pe2 nd3'), 'e2')) }),
    passo(F('Ka1 kh6 Pe7'), 'O peão que chega ao fim vira dama!', { animacao: ['e7e8q'], ilustra: 'coroa' }),
    passo(ini, 'Peão 1, cavalo 3, bispo 3, torre 5, dama 9.', { ilustra: 'moedas' }),
    passo(ini, 'E antes de jogar: quem está em perigo? Tem presente? Agora, mini-torneio!', { pose: 'comemorando', ilustra: 'trofeu' })
  ],
  exercicios: { instrucao: 'Revisão', itens: [
    casaPeca(F('Kh1 ka8 Ne5'), 'Toque numa casa onde o cavalo pode ir', 'e5'),
    lance(F('Ka1 kh8 Pc4 nd5'), 'Capture o cavalo preto', ['c4d5']),
    lance(F('Ka1 kh6 Pd7'), 'Promova o peão branco a dama', ['d7d8q']),
    mc('Quanto vale a torre?', ['3', '5', '9'], 1),
    casaAtacada(F('Kh1 kh8 Nc3 Bf1 pb4'), 'Toque na peça branca que está atacada'),
    lance(F('Kh1 ka8 Nf3 rg5'), 'Capture a torre preta', ['f3g5'])
  ] },
  avaliacao: [
    casaPeca(F('Kh1 ka8 Pb2 pa3'), 'Toque numa casa onde o peão pode ir', 'b2'),
    mc('Qual peça vale mais?', ['Cavalo', 'Dama', 'Bispo'], 1),
    lance(F('Kh1 kh8 Re1 be6'), 'Capture o bispo preto', ['e1e6']),
    mc('O que eu pergunto antes de jogar?', ['Quem está em perigo?', 'Que horas são?'], 0)
  ] });

module.exports = A;
