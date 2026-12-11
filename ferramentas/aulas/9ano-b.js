// 9º ano, aulas 17 a 32: análise de partidas (as partidas famosas, as próprias partidas e o computador)
// e a preparação para o torneio (regras, relógio, repertório, sistemas de torneio e psicologia).
// As partidas foram escritas lance a lance (o gerador recusa lance ilegal) e os lances pedidos foram
// conferidos com o Stockfish.
'use strict';
const { X, F, depoisDe, passo, mc, casa, lance, cor } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances', M3 = 'Dê xeque-mate em 3 lances';
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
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
const anima = (antes, s) => U(s, P(antes));
const comFen = (antes, pergunta, opcoes, correta, explicacao) => mc(pergunta, opcoes, correta, explicacao, { fen: P(antes) });

// as partidas famosas
const IMORTAL = 'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2';
const RETI0 = 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O';
const RETI = 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4';
const LASKER0 = 'd4 e6 Nf3 f5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 e4 fxe4 Nxe4 b6 Ne5 O-O Bd3 Bb7 Qh5';
const LASKER = 'd4 e6 Nf3 f5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 e4 fxe4 Nxe4 b6 Ne5 O-O Bd3 Bb7 Qh5 Qe7';
const CACA = 'Qxh7+ Kxh7 Nxf6+ Kh6 Neg4+ Kg5 h4+ Kf4 g3+ Kf3 Be2+ Kg2 Rh2+ Kg1';
const FISCHER0 = 'Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4';
const FISCHER = 'Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4 Bg5';
const FISCHER16 = FISCHER + ' Na4 Qa3 Nxc3 bxc3 Nxe4 Bxe7 Qb6 Bc4 Nxc3 Bc5 Rfe8+';
const FISCHER17 = FISCHER16 + ' Kf1';

// ================================================================ 3º BIMESTRE: análise de partidas
{
  const LE = P('e4 e5 Nf3 d6 Bc4 Bg4 Nc3');
  aula({ titulo: 'Como analisar uma partida', icone: '🧐', ilustra: 'lupa',
    objetivo: 'Analisar uma partida com método: anotar, achar os momentos críticos, entender os sinais (!, ?, !!, ??) e tirar uma lição de cada partida.',
    atividade: 'Cada aluno joga uma partida anotada e depois, com o adversário, marca na súmula os dois momentos críticos e o pior erro de cada um.',
    abertura: 'Quem analisa as partidas aprende com cada uma delas, até com as derrotas!',
    teoria: [
      passo(ini, 'Neste bimestre, vamos **analisar partidas**: as dos grandes mestres e as nossas. A análise transforma cada partida em uma aula.', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(LE, 'Os sinais da análise: **!** bom lance, **!!** lance brilhante, **?** erro, **??** erro grave, **!?** lance interessante, **?!** lance duvidoso. Nesta posição vamos ver um lance com **?** e outro com **!**.', { pose: 'pensativo', destaques: cor(['g4', 'e5'], 'amarelo') }),
      passo(LE, 'O **momento crítico** é onde a partida muda. Aqui, as pretas jogam ...g6?, e o bispo preto de g4 fica sem proteção suficiente: Cxe5! ganha.', { animacao: anima('e4 e5 Nf3 d6 Bc4 Bg4 Nc3', 'g6 Nxe5') }),
      passo(ini, 'Método: 1) jogue a partida de novo, sem pressa; 2) ache os momentos críticos; 3) pergunte "o que eu pensei aqui?"; 4) só no fim, confira com o computador. Veja a partida de novo, desde o começo.', { pose: 'atencao', animacao: anima('', 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5') }),
      passo(ini, 'Resumo: **anote**, ache os **momentos críticos** e tire **uma lição** de cada partida.', { pose: 'aprovando' })
    ],
    exercicios: ex('Analisar', [
      mc('O que quer dizer "??" depois de um lance?', ['Um erro grave', 'Um lance brilhante'], 0),
      J('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 h3', 'Bxf3', 'Corrija o erro das pretas: capture o cavalo branco em f3 com o bispo preto'),
      mc('Momento crítico é…', ['O ponto em que a partida muda de rumo', 'O primeiro lance'], 0),
      mc('Quando usar o computador na análise?', ['No fim, depois de pensar sozinho', 'Antes de pensar'], 0)
    ]),
    avaliacao: [
      mc('O que quer dizer "!!"?', ['Um lance brilhante', 'Um erro'], 0),
      comFen('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', 'Qual foi o erro das pretas?', ['...g6, deixando o bispo de g4 cair numa tática', '...d6'], 0),
      mc('Depois de cada partida, a lição mais importante é…', ['Entender o que deu errado e por quê', 'Só ver quem ganhou'], 0)
    ] });
}
{
  const IM = P(IMORTAL), IM2 = P(IMORTAL + ' Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8');
  aula({ titulo: 'A Imortal: Anderssen x Kieseritzky, 1851', icone: '⭐', ilustra: 'estrela',
    objetivo: 'Conhecer a Partida Imortal (Londres, 1851): Anderssen entrega um bispo, as duas torres e a dama para dar mate com as peças menores.',
    atividade: 'A turma reproduz a Partida Imortal em duplas, lance a lance, a partir da súmula. Depois, partidas livres em que vale tudo para atacar o rei.',
    abertura: 'A partida mais famosa do século 19: quase todas as peças entregues… e mate!',
    teoria: [
      passo(ini, 'Londres, 1851. Adolf **Anderssen**, com as brancas, contra Lionel **Kieseritzky**. Começou com o Gambito do Rei: 1.e4 e5 2.f4.', { pose: 'apresentando', ilustra: 'estrela' }),
      passo(IM, 'As pretas pegaram muito material. Agora Anderssen entrega as **duas torres**: Bd6!, e se as pretas pegarem a torre, e5 fecha a dama preta.', { destaques: cor(['g1', 'a1'], 'vermelho') }),
      passo(IM, 'A partida seguiu: Bd6 Bxg1 e5 Dxa1+ Re2 Ca6 Cxg7+ Rd8.', { animacao: anima(IMORTAL, 'Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8') }),
      passo(IM2, 'Agora o golpe final: **Df6+!!** entrega a dama. O cavalo preto captura, e **Be7#**: mate com o bispo, os dois cavalos… e quase nada mais!', { pose: 'surpreso', destaques: cor(['f6'], 'amarelo') }),
      passo(ini, 'A lição da Imortal: no ataque, o que conta é **quantas peças atacam o rei**, não quantas estão no tabuleiro.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: na Imortal, Anderssen sacrificou quase tudo, porque as suas peças estavam todas **ativas** contra o rei.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Imortal', [
      J(IMORTAL + ' Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6', 'Be7#', M1),
      mc('Quem jogou a Partida Imortal com as brancas?', ['Adolf Anderssen', 'Bobby Fischer'], 0),
      J(IMORTAL + ' Bd6 Bxg1', 'e5', 'Feche a dama preta: avance o peão branco para e5'),
      mc('Qual abertura foi jogada na Imortal?', ['Gambito do Rei', 'Defesa Siciliana'], 0)
    ]),
    avaliacao: [
      J(IMORTAL + ' Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+', 'Nxf6', 'Responda ao xeque: capture a dama branca com o cavalo preto'),
      mc('A lição da Imortal é que, no ataque, conta…', ['Quantas peças atacam o rei', 'Quantas peças estão no tabuleiro'], 0),
      mc('Em que ano foi jogada a Partida Imortal?', ['1851', '1956'], 0)
    ] });
}
{
  const RE = P(RETI0);
  aula({ titulo: 'Réti x Tartakower, 1910: o mate em 3', icone: '💫', ilustra: 'raio',
    objetivo: 'Conhecer a miniatura Réti x Tartakower (Viena, 1910): o sacrifício da dama em d8 e o mate em 3 com o xeque duplo.',
    atividade: 'Cada dupla reproduz a partida (só 11 lances!) e depois joga partidas começando na Caro-Kann.',
    abertura: 'Uma partida de 11 lances que todo enxadrista conhece!',
    teoria: [
      passo(ini, 'Viena, 1910. Richard **Réti**, com as brancas, contra Savielly **Tartakower**, numa Caro-Kann: 1.e4 c6.', { pose: 'apresentando', ilustra: 'raio' }),
      passo(RE, 'As brancas acabaram de rocar grande. As pretas pegam o cavalo branco em e4, com o rei preto ainda no centro. A coluna d está aberta, com a torre branca em d1.', { destaques: cor(['e8', 'd1'], 'amarelo'), animacao: anima(RETI0, 'Nxe4') }),
      passo(RE, 'Réti entrega a dama: **Dd8+!!** O rei preto é obrigado a capturar…', { animacao: anima(RETI0, 'Nxe4 Qd8+ Kxd8') }),
      passo(RE, '…e vem o **xeque duplo**: Bg5++, do bispo e da torre ao mesmo tempo. Se Rc7, Bd8#; se Re8, Td8#.', { animacao: anima(RETI0, 'Nxe4 Qd8+ Kxd8 Bg5+ Kc7 Bd8#') }),
      passo(ini, 'Resumo: rei no centro + coluna aberta + xeque duplo = mate. **Role o rei** antes de pegar material!', { pose: 'aprovando' })
    ],
    exercicios: ex('Réti x Tartakower', [
      J(RETI, 'Qd8+ Kxd8 Bg5+ Kc7 Bd8#', M3),
      mc('O lance Bg5++ é um…', ['Xeque duplo', 'Xeque perpétuo'], 0),
      J(RETI + ' Qd8+ Kxd8 Bg5+ Ke8', 'Rd8#', M1),
      mc('Qual foi o erro das pretas na partida?', ['Pegar material com o rei ainda no centro', 'Jogar a Caro-Kann'], 0)
    ]),
    avaliacao: [
      J(RETI + ' Qd8+ Kxd8', 'Bg5+ Kc7 Bd8#', M2),
      mc('Por que o xeque duplo é tão forte?', ['O rei é obrigado a fugir: não dá para tapar nem capturar as duas peças', 'Porque vale mais pontos'], 0),
      mc('Qual abertura foi jogada em Réti x Tartakower?', ['Caro-Kann', 'Gambito do Rei'], 0)
    ] });
}
{
  const LA = P(LASKER0);
  aula({ titulo: 'A caça ao rei: Ed. Lasker x Thomas, 1912', icone: '🏹', ilustra: 'corre',
    objetivo: 'Conhecer a caça ao rei de Edward Lasker contra George Thomas (Londres, 1912): o sacrifício da dama em h7 e o rei preto caçado de g8 até g1.',
    atividade: 'A turma reproduz a caça ao rei lance a lance. Depois, partidas em que quem conseguir tirar o rei adversário da toca ganha um ponto extra.',
    abertura: 'Um rei que saiu de casa… e atravessou o tabuleiro inteiro até levar mate!',
    teoria: [
      passo(LA, 'Londres, 1912. **Edward Lasker** (brancas) contra **George Thomas**. As brancas têm muitas peças apontando para o rei preto.', { pose: 'apresentando', ilustra: 'corre' }),
      passo(LA, 'As pretas jogam ...De7, e vem o sacrifício: **Dxh7+!!** O rei preto é obrigado a capturar, e sai da toca.', { animacao: anima(LASKER0, 'Qe7 Qxh7+ Kxh7') }),
      passo(LA, 'Começa a caça: xeque após xeque, o rei preto é empurrado para a frente: h6, g5, f4, f3, g2… até g1!', { animacao: anima(LASKER0, 'Qe7 ' + CACA) }),
      passo(P(LASKER + ' ' + CACA + ' Kd2#'), 'E o mate final: **Rd2#** (o roque grande também dava mate). O rei preto atravessou o tabuleiro inteiro.', { pose: 'surpreso', destaques: cor(['g1'], 'vermelho') }),
      passo(ini, 'A lição: com muitas peças perto do rei adversário, um sacrifício que tira o rei da toca pode decidir. Mas **calcule** os xeques antes!', { pose: 'pensativo' }),
      passo(ini, 'Resumo: um rei fora da toca, perseguido por xeques, raramente escapa.', { pose: 'aprovando' })
    ],
    exercicios: ex('A caça ao rei', [
      J(LASKER, 'Qxh7+', 'Ache o sacrifício da dama branca'),
      J(LASKER + ' Qxh7+ Kxh7 Nxf6+ Kh6', 'Neg4+', 'Continue a caça: leve o cavalo branco de e5 para g4, com xeque'),
      mc('Por que o sacrifício em h7 funcionou?', ['Muitas peças brancas estavam perto do rei preto', 'Porque a dama vale pouco'], 0),
      J(LASKER + ' ' + CACA, 'Kd2#', M1)
    ]),
    avaliacao: [
      J(LASKER + ' Qxh7+ Kxh7 Nxf6+ Kh6 Neg4+ Kg5', 'h4+', 'Continue a caça: avance o peão branco para h4, com xeque'),
      mc('Até onde o rei preto foi caçado?', ['Até g1, a casa do outro lado do tabuleiro', 'Só até h6'], 0),
      mc('Antes de um sacrifício para caçar o rei, é preciso…', ['Calcular os xeques que vêm depois', 'Trocar as damas'], 0)
    ] });
}
{
  const FI = P(FISCHER0), F16 = P(FISCHER16);
  aula({ titulo: 'A Partida do Século: Byrne x Fischer, 1956', icone: '🌟', ilustra: 'aguia',
    objetivo: 'Conhecer a Partida do Século (Nova York, 1956): Bobby Fischer, com 13 anos, sacrifica a dama com 17...Be6!! e vence com um "moinho" de peças menores.',
    atividade: 'A turma reproduz a partida até o lance 17...Be6!! e discute: por que entregar a dama? Depois, partidas livres.',
    abertura: 'Um menino de 13 anos jogou a "Partida do Século"!',
    teoria: [
      passo(ini, 'Nova York, 1956. Donald **Byrne** (brancas) contra **Bobby Fischer**, de apenas 13 anos. Fischer seria campeão mundial em 1972.', { pose: 'apresentando', ilustra: 'aguia' }),
      passo(FI, 'Primeiro golpe: depois de 11.Bg5, **11...Ca4!!** O cavalo preto vai para a borda, mas ataca o cavalo branco de c3, que defende o peão de e4.', { animacao: anima(FISCHER0, 'Bg5 Na4') }),
      passo(F16, 'O momento mais famoso: o rei branco foge para f1, sem rocar. Fischer joga **17...Be6!!**, entregando a dama preta de b6.', { animacao: anima(FISCHER16, 'Kf1 Be6') }),
      passo(F16, 'Se Bxb6, vem uma série de xeques descobertos (o "**moinho**") e as pretas pegam muito material: torre, bispo, peões… e depois dão mate.', { pose: 'pensativo' }),
      passo(ini, 'A lição: uma peça vale o que ela **faz**. As peças menores pretas, ativas e coordenadas, valiam mais que a dama branca.', { pose: 'atencao' }),
      passo(ini, 'Resumo: na Partida do Século, Fischer trocou a dama por **atividade** e por um ataque ao rei sem roque.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Partida do Século', [
      J(FISCHER17, 'Be6', 'Jogue como Fischer: leve o bispo preto para e6, entregando a dama'),
      mc('Quantos anos Fischer tinha na Partida do Século?', ['13 anos', '30 anos'], 0),
      J(FISCHER, 'Na4', 'Jogue como Fischer: leve o cavalo preto para a4'),
      mc('O "moinho" é…', ['Uma série de xeques descobertos que ganha material', 'Um tipo de roque'], 0)
    ]),
    avaliacao: [
      comFen(FISCHER17 + ' Be6', 'O rei branco está em f1. Por que isso ajuda Fischer?', ['O rei não rocou e fica exposto aos xeques', 'O rei está protegido'], 0),
      mc('Fischer foi campeão mundial em…', ['1972', '1851'], 0),
      mc('A lição da Partida do Século é que uma peça vale…', ['O que ela faz na posição', 'Sempre os mesmos pontos'], 0)
    ] });
}
{
  aula({ titulo: 'Analisando as próprias partidas', icone: '📒', ilustra: 'mapa',
    objetivo: 'Criar o caderno de partidas: guardar as súmulas, classificar os erros (tático, de plano, de tempo) e escolher um ponto para treinar.',
    atividade: 'Cada aluno escolhe uma partida sua do torneio, analisa com um colega e escreve no caderno: o momento crítico, o erro e a lição.',
    abertura: 'Seus erros são o seu melhor professor!',
    teoria: [
      passo(ini, 'Guarde as suas súmulas num **caderno de partidas**. Depois de cada torneio, analise pelo menos as derrotas.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nd4'), 'Classifique os erros: **tático** (deixei uma peça, não vi um garfo), **de plano** (não sabia o que fazer), **de tempo** (joguei rápido demais, ou fiquei sem tempo). Veja: o cavalo preto foi para d4 e deixou o peão de e5. O cavalo branco captura...', { pose: 'pensativo', animacao: ['f3e5', 'd8g5'] }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5'), 'Exemplo de erro tático: as brancas pegaram o peão de e5 e agora a dama preta ataca o cavalo branco e o peão de g2.', { destaques: cor(['e5', 'g2'], 'vermelho') }),
      passo(ini, 'Se o mesmo tipo de erro aparece em várias partidas, ele mostra o que você precisa **treinar**. Resumo: **guarde**, **classifique** os erros e **treine** o que mais aparece.', { pose: 'aprovando' })
    ],
    exercicios: ex('Meus erros', [
      mc('Deixar uma peça sem defesa é um erro…', ['Tático', 'De tempo'], 0),
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Bxf7+ Ke7', 'Ng4', 'Corrija o erro: salve o cavalo branco, levando-o para g4'),
      mc('Ficar sem tempo no relógio numa posição boa é um erro…', ['De tempo', 'Tático'], 0),
      mc('Quais partidas analisar primeiro?', ['As derrotas', 'Só as vitórias'], 0)
    ]),
    avaliacao: [
      mc('"Não sabia o que fazer e mexi as peças sem objetivo" é um erro…', ['De plano', 'Tático'], 0),
      mc('O mesmo erro em várias partidas mostra…', ['O que você precisa treinar', 'Que você teve azar'], 0),
      comFen('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5', 'Que tipo de erro as brancas cometeram com Cxe5?', ['Tático: esqueceram o ataque duplo da dama preta', 'De tempo'], 0)
    ] });
}
{
  aula({ titulo: 'O computador como professor', icone: '💻', ilustra: 'lupa',
    objetivo: 'Usar o computador (o motor de análise e o botão Analisar do sistema) para conferir as próprias análises, entendendo a avaliação em números.',
    atividade: 'Cada dupla analisa uma partida primeiro sem o computador, anota o que achou, e depois confere com o Analisar. Onde vocês concordaram com o motor?',
    abertura: 'O computador joga melhor que todo mundo. Como aprender com ele?',
    teoria: [
      passo(ini, 'O **motor** (como o Stockfish) avalia a posição com um número: **+1,0** é como um peão a mais para as brancas; **-1,0**, um peão a mais para as pretas; **0,0** é equilíbrio.', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(ini, 'Um "**M3**" na avaliação quer dizer mate em 3. E um salto grande no número depois de um lance mostra um **erro**.', { pose: 'pensativo' }),
      passo(ini, 'No nosso sistema, o botão **🔍 Analisar** abre a posição numa aba nova: dá para mexer as peças e testar as variantes.', { pose: 'atencao' }),
      passo(ini, 'A regra de ouro: **pense primeiro**, depois confira. Se você só olha o computador, não aprende a pensar.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: o computador é um **conferidor**, não um substituto do seu pensamento.', { pose: 'aprovando' })
    ],
    exercicios: ex('O computador', [
      mc('A avaliação +2,0 quer dizer…', ['Vantagem das brancas, como dois peões a mais', 'Vantagem das pretas'], 0),
      mc('A avaliação -1,0 quer dizer…', ['Vantagem das pretas, como um peão a mais', 'Empate'], 0),
      mc('Quando conferir com o computador?', ['Depois de pensar sozinho', 'Antes de pensar'], 0),
      lance(F('Kg1 Pf2 Pg2 Ph2 Rc1 kg8 pf7 pg7 ph7'), M1, ['c1c8'])
    ]),
    avaliacao: [
      mc('"M2" na avaliação quer dizer…', ['Mate em 2', 'Dois peões a mais'], 0),
      mc('A avaliação saltou de +0,3 para -3,0 depois de um lance das brancas. Esse lance foi…', ['Um erro grave', 'Um ótimo lance'], 0),
      mc('Usar o computador durante uma partida de torneio é…', ['Proibido: é trapaça', 'Permitido'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 3º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar a análise de partidas e as partidas famosas (Imortal, Réti x Tartakower, Lasker x Thomas, Partida do Século) e jogar o torneio do bimestre.',
    atividade: 'Torneio da turma com súmula. Depois de cada rodada, cada aluno marca um "!" e um "?" na sua própria partida.',
    abertura: 'Aprendemos com os campeões. Agora é a nossa vez!',
    teoria: [
      passo(P(RETI), 'Neste bimestre: como **analisar**, a **Imortal**, **Réti x Tartakower**, a **caça ao rei** de Lasker, a **Partida do Século** de Fischer e o **computador** como professor.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'No torneio: anote todos os lances. A súmula de hoje é a aula de amanhã!', { pose: 'atencao' }),
      passo(ini, 'Boa sorte!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      J(RETI + ' Qd8+ Kxd8 Bg5+ Kc7', 'Bd8#', M1),
      J(LASKER + ' Qxh7+ Kxh7', 'Nxf6+', 'Continue a caça: capture o bispo preto em f6 com o cavalo branco, com xeque'),
      mc('Na Imortal, Anderssen deu mate com…', ['As peças menores, depois de entregar a dama e as torres', 'A dama'], 0),
      mc('Fischer entregou a dama com…', ['17...Be6!!', '1...e5'], 0)
    ]),
    avaliacao: [
      J(IMORTAL + ' Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8', 'Qf6+ Nxf6 Be7#', M2),
      mc('O sinal "?!" quer dizer…', ['Lance duvidoso', 'Lance brilhante'], 0),
      mc('Na análise, o computador entra…', ['No fim, para conferir', 'No começo, para pensar por você'], 0)
    ] });
}

// ================================================================ 4º BIMESTRE: preparação para o torneio
{
  aula({ titulo: 'As regras do torneio oficial', icone: '📋', ilustra: 'trofeu',
    objetivo: 'Conhecer as regras da FIDE usadas nos torneios: peça tocada, lance ilegal, anotação, oferta de empate, celular e reclamações ao árbitro.',
    atividade: 'Simulado de torneio: partidas com relógio e súmula, e um aluno de cada vez faz o papel de árbitro, resolvendo as dúvidas pelas regras.',
    abertura: 'No torneio oficial, as regras são para valer. Vamos conhecê-las!',
    teoria: [
      passo(ini, '**Peça tocada, peça jogada**: se você tocar uma peça sua de propósito, tem que jogá-la; se tocar uma peça dele, tem que capturá-la (se puder). Para arrumar, diga antes "**ajusto**".', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, '**Lance ilegal**: na partida clássica, o adversário ganha 2 minutos a mais no relógio; no segundo lance ilegal, você **perde** a partida.', { pose: 'atencao' }),
      passo(ini, '**Anotação**: na partida clássica, anote todos os lances. Com menos de 5 minutos no relógio (sem acréscimo), pode parar de anotar.', { pose: 'pensativo' }),
      passo(ini, '**Empate**: faça o seu lance, ofereça o empate e aperte o relógio. E o **celular** precisa estar desligado e guardado: se ele tocar, você perde.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: peça tocada, lance ilegal, anotação, empate e celular. Na dúvida, **pare o relógio e chame o árbitro**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Regras', [
      mc('Você tocou o seu cavalo sem dizer "ajusto". O que acontece?', ['Você tem que jogar o cavalo, se ele tiver um lance legal', 'Nada'], 0),
      mc('Primeiro lance ilegal numa partida clássica:', ['O adversário ganha 2 minutos', 'Você perde a partida'], 0),
      mc('Qual é a ordem certa para oferecer empate?', ['Jogar o lance, oferecer o empate e apertar o relógio', 'Apertar o relógio e depois oferecer'], 0),
      mc('Seu celular tocou durante a partida. O resultado é…', ['Você perde a partida', 'Nada acontece'], 0)
    ]),
    avaliacao: [
      mc('Com dúvida sobre uma regra durante a partida, você…', ['Para o relógio e chama o árbitro', 'Discute com o adversário'], 0),
      mc('Para arrumar uma peça na casa sem ter que jogá-la, você diz…', ['"Ajusto"', '"Xeque"'], 0),
      mc('Segundo lance ilegal na mesma partida:', ['Você perde a partida', 'O adversário ganha 2 minutos'], 0)
    ] });
}
{
  aula({ titulo: 'O relógio e o apuro de tempo', icone: '⏱️', ilustra: 'alarme',
    objetivo: 'Dividir o tempo da partida, evitar o apuro de tempo (zeitnot) e jogar bem com pouco tempo, usando os padrões táticos que se reconhecem rápido.',
    atividade: 'Partidas com relógio de 10 minutos e 5 segundos de acréscimo. Cada jogador anota quanto tempo tinha no lance 20 e compara com o colega.',
    abertura: 'Uma posição ganha não vale nada se o tempo acabar!',
    teoria: [
      passo(ini, 'O **apuro de tempo** (ou *zeitnot*) é ficar com pouco tempo e muitos lances pela frente. É quando acontecem os piores erros.', { pose: 'apresentando', ilustra: 'alarme' }),
      passo(ini, 'Uma divisão simples: jogue a abertura **conhecida** rápido; gaste o tempo nos **momentos críticos** do meio-jogo; guarde tempo para o final.', { pose: 'pensativo' }),
      passo(ini, '**Acréscimo** (ou incremento): o relógio soma alguns segundos a cada lance. Com acréscimo, dá para jogar o final com calma.', { pose: 'atencao' }),
      passo(ini, 'Se a bandeira cair, você perde, a não ser que o adversário não consiga dar mate de jeito nenhum (por exemplo, se ele só tem o rei): aí é empate.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: **divida o tempo**, não gaste à toa na abertura e treine os padrões para jogar rápido.', { pose: 'aprovando' })
    ],
    exercicios: ex('Contra o relógio', [
      lance(F('Kg1 Pf2 Pg2 Ph2 Re1 kg8 pf7 pg7 ph7'), M1, ['e1e8']),
      lance(F('Kf6 kh8 Qa7'), M1, ['a7g7']),
      mc('Onde gastar mais tempo na partida?', ['Nos momentos críticos do meio-jogo', 'Nos primeiros lances conhecidos'], 0),
      lance(F('Kg6 kg8 Rb1'), M1, ['b1b8']),
      mc('Acréscimo de 5 segundos quer dizer…', ['O relógio soma 5 segundos a cada lance', 'A partida dura 5 minutos'], 0)
    ]),
    avaliacao: [
      lance(F('Kb6 ka8 Qh7'), M1, ['h7b7']),
      mc('Sua bandeira caiu, mas o adversário só tem o rei. O resultado é…', ['Empate', 'Você perde'], 0),
      mc('Zeitnot é…', ['Ficar com pouco tempo e muitos lances pela frente', 'Uma abertura'], 0)
    ] });
}
{
  aula({ titulo: 'O seu repertório de aberturas', icone: '📚', ilustra: 'mapa',
    objetivo: 'Montar um repertório pequeno e sólido: uma abertura com as brancas, uma resposta contra 1.e4 e uma contra 1.d4, conhecendo os planos e não só os lances.',
    atividade: 'Cada aluno escreve o seu repertório numa ficha (brancas, contra 1.e4, contra 1.d4) e joga três partidas usando só ele.',
    abertura: 'Você não precisa saber todas as aberturas. Precisa saber bem as suas!',
    teoria: [
      passo(ini, 'Um **repertório** é a lista das aberturas que você joga sempre. Para começar: **uma** com as brancas, **uma** contra 1.e4 e **uma** contra 1.d4.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(P('e4 e5 Nf3 Nc6 Bc4'), 'Exemplo com as brancas: a **Italiana**, aberta e com ideias claras.', { destaques: cor(['c4', 'f7'], 'verde') }),
      passo(P('d4 d5 c4'), 'Exemplo contra 1.d4… ou com as brancas: o **Gambito da Dama**.', { destaques: cor(['c4', 'd5'], 'amarelo') }),
      passo(ini, 'Mais importante que decorar lances: saber os **planos** e as **estruturas de peões** de cada abertura. Assim, quando o adversário sair da teoria, você sabe o que fazer.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: repertório **pequeno**, entenda os **planos**, e anote as partidas para ir melhorando.', { pose: 'aprovando' })
    ],
    exercicios: ex('Que abertura é esta?', [
      comFen('e4 c5', 'Que abertura é esta?', ['Defesa Siciliana', 'Defesa Francesa'], 0),
      comFen('e4 e6 d4 d5', 'Que abertura é esta?', ['Defesa Francesa', 'Caro-Kann'], 0),
      comFen('e4 e5 Nf3 Nc6 Bb5', 'Que abertura é esta?', ['Abertura Espanhola (Ruy López)', 'Abertura Italiana'], 0),
      comFen('d4 Nf6 c4 g6 Nc3 Bg7 e4 d6', 'Que abertura é esta?', ['Índia do Rei', 'Gambito da Dama'], 0),
      mc('Um bom repertório para começar tem…', ['Uma abertura com as brancas e uma resposta contra 1.e4 e contra 1.d4', 'Todas as aberturas'], 0)
    ]),
    avaliacao: [
      comFen('e4 c6 d4 d5', 'Que abertura é esta?', ['Caro-Kann', 'Escandinava'], 0),
      comFen('e4 d5', 'Que abertura é esta?', ['Escandinava', 'Siciliana'], 0),
      mc('Mais importante que decorar lances é…', ['Entender os planos e as estruturas de peões', 'Jogar rápido'], 0)
    ] });
}
{
  aula({ titulo: 'Sistemas de torneio e rating', icone: '📊', ilustra: 'escada',
    objetivo: 'Entender como funcionam os torneios (sistema suíço, todos contra todos), os critérios de desempate e o rating Elo.',
    atividade: 'A turma organiza um minitorneio suíço de 3 rodadas: os alunos fazem os emparelhamentos pela pontuação e calculam o desempate no fim.',
    abertura: 'Como o torneio escolhe quem joga contra quem? E o que é o tal do rating?',
    teoria: [
      passo(ini, '**Todos contra todos** (ou *round-robin*): cada jogador enfrenta todos os outros. Bom para grupos pequenos.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(ini, '**Sistema suíço**: em cada rodada, jogam entre si os jogadores com a **mesma pontuação** (ou próxima), e ninguém repete adversário. Serve para muitos jogadores em poucas rodadas.', { pose: 'pensativo' }),
      passo(ini, '**Desempate**: quando dois terminam com os mesmos pontos. O mais comum no suíço é o **Buchholz**: a soma dos pontos dos seus adversários.', { pose: 'pensativo' }),
      passo(ini, 'O **rating Elo** (de Arpad Elo) mede a força do jogador. Ganhar de quem tem rating maior faz o seu subir mais. No Brasil, a CBX tem rating nacional; a FIDE, o internacional.', { pose: 'atencao' }),
      passo(ini, 'Resumo: **suíço** = mesma pontuação se enfrenta; **Buchholz** = força dos seus adversários; **Elo** = sua força em números.', { pose: 'aprovando' })
    ],
    exercicios: ex('Torneios', [
      mc('No sistema suíço, quem joga contra quem?', ['Jogadores com a mesma pontuação, sem repetir adversário', 'Todos contra todos'], 0),
      mc('Num torneio todos contra todos com 6 jogadores, cada um joga…', ['5 partidas', '6 partidas'], 0),
      mc('O desempate Buchholz soma…', ['Os pontos dos seus adversários', 'Os seus lances'], 0),
      mc('Vitória vale 1 ponto, e empate vale…', ['Meio ponto', 'Zero'], 0)
    ]),
    avaliacao: [
      mc('Ganhar de um jogador com rating maior que o seu faz o seu rating…', ['Subir mais', 'Cair'], 0),
      mc('O sistema de rating mais usado no xadrez leva o nome de…', ['Arpad Elo', 'Bobby Fischer'], 0),
      mc('Para muitos jogadores e poucas rodadas, o melhor sistema é…', ['O suíço', 'Todos contra todos'], 0)
    ] });
}
{
  aula({ titulo: 'Preparação e cabeça no lugar', icone: '🧘', ilustra: 'escudo',
    objetivo: 'Preparar-se para o torneio (sono, alimentação, rotina) e cuidar do lado emocional: lidar com a derrota, com a vitória e com a pressão.',
    atividade: 'Partidas com relógio. Depois de cada partida, o aluno escreve uma frase sobre como se sentiu e o que fez para manter a calma.',
    abertura: 'No torneio, a cabeça joga junto com as peças!',
    teoria: [
      passo(ini, 'Antes do torneio: **durma bem**, coma algo leve, leve água e chegue cedo. Revise o seu repertório, mas não tente aprender abertura nova na véspera.', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(ini, 'Durante a partida: se errar, **respire** e continue. Muitas partidas são salvas depois de um erro, porque o adversário também erra.', { pose: 'pensativo' }),
      passo(ini, 'Depois de uma **derrota**: não leve a partida perdida para a próxima rodada. Analise depois do torneio. Depois de uma **vitória**: atenção, a próxima começa do zero.', { pose: 'atencao' }),
      passo(ini, 'E sempre: **respeito**. Aperte a mão antes e depois, não fale durante a partida e aceite o resultado.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: **corpo descansado**, **cabeça calma** e **respeito** ao adversário.', { pose: 'aprovando' })
    ],
    exercicios: ex('Preparação', [
      mc('Na véspera do torneio, o melhor é…', ['Dormir bem e revisar o que você já joga', 'Ficar acordado estudando abertura nova'], 0),
      mc('Você cometeu um erro e perdeu um peão. O que fazer?', ['Respirar e continuar lutando', 'Desistir'], 0),
      lance(F('Kg1 Pg2 Ph2 Ne4 kg8 qd7 pf7 ph7'), 'Ache o garfo do cavalo branco', ['e4f6']),
      mc('Depois de perder uma partida no torneio…', ['Esqueça e foque na próxima rodada; analise depois', 'Fique pensando nela a rodada seguinte toda'], 0)
    ]),
    avaliacao: [
      mc('Antes e depois da partida, você…', ['Aperta a mão do adversário', 'Sai sem falar nada'], 0),
      mc('Durante a partida, falar com o adversário é…', ['Proibido, a não ser para oferecer empate ou dizer "ajusto"', 'Permitido'], 0),
      mc('Depois de uma vitória, a próxima partida…', ['Começa do zero: atenção total', 'Já está ganha'], 0)
    ] });
}
{
  aula({ titulo: 'Simulado: táticas de torneio', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Treinar, contra o relógio, os padrões táticos que mais decidem partidas de torneio: mates de corredor, garfos, espetos e cravadas.',
    atividade: 'Simulado de torneio relâmpago: partidas de 5 minutos. Entre as rodadas, cada aluno resolve uma tática no quadro em menos de 1 minuto.',
    abertura: 'Hoje é dia de simulado: táticas rápidas e partidas relâmpago!',
    teoria: [
      passo(ini, 'Quase todas as partidas de torneio são decididas por **táticas**. Os padrões mais comuns: **mate do corredor**, **garfo**, **espeto**, **cravada**, **ataque duplo**.', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(F('Kh1 kc6 Re8 rc2 Pg2'), 'Exemplo de espeto: Tc8+ e a torre preta de c2 cai depois que o rei sair.', { setas: [verm('e8', 'c8')] }),
      passo(ini, 'Treine todo dia um pouco: 10 problemas por dia valem mais que 100 num dia só.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: **padrões** táticos reconhecidos rápido = mais tempo no relógio para o resto.', { pose: 'aprovando' })
    ],
    exercicios: ex('Simulado', [
      lance(F('Kg1 Pf2 Pg2 Ph2 Rd1 kg8 pf7 pg7 ph7 qa6'), M1, ['d1d8']),
      lance(F('Kh1 kd6 Rf8 rd2 Pg2'), 'Ache o espeto da torre branca', ['f8d8']),
      lance(F('Kg1 Pg2 Ph2 Nf5 kg8 qc6 pg7 ph7'), 'Ache o garfo do cavalo branco', ['f5e7']),
      lance(F('Kg1 Pf2 Pg2 Ph2 Re1 Qe4 kg8 pf7 pg7 ph7 re8 qc6'), M2, ['e4e8', 'c6e8', 'e1e8']),
      lance(F('Ka1 ke5 Qh6 qb8'), 'Ache o espeto da dama branca', ['h6h2'])
    ]),
    avaliacao: [
      lance(F('Kh1 kb6 Rf8 rb2 Pg2'), 'Ache o espeto da torre branca', ['f8b8']),
      lance(F('Kh1 Pg2 Ph2 Rc1 kg8 pf7 pg7 ph7 qa2'), M1, ['c1c8']),
      mc('Qual é a melhor forma de treinar táticas?', ['Um pouco todo dia', 'Muito num dia só'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do ano: o enxadrista completo', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar o ano: estrutura de peões, profilaxia e pensamento, análise de partidas famosas e a preparação para o torneio.',
    atividade: 'Festival: cada aluno apresenta à turma, no tabuleiro, a sua posição favorita do ano (uma estrutura, uma partida famosa ou uma tática).',
    abertura: 'Que ano! Vamos juntar tudo o que aprendemos.',
    teoria: [
      passo(P('e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O O-O Re1'), '1º bimestre: **estrutura de peões** (isolado, dobrados, pendentes, atrasado, cadeia, minoria, casas fracas e rupturas).', { pose: 'apresentando', ilustra: 'festa' }),
      passo(ini, '2º bimestre: **o pensamento** (o que ele quer, profilaxia, pior peça, candidatos, trocas, defesa ativa e checagem de segurança).', { pose: 'pensativo' }),
      passo(ini, '3º bimestre: **análise** (a Imortal, Réti x Tartakower, a caça ao rei, a Partida do Século, as próprias partidas e o computador).', { pose: 'pensativo' }),
      passo(ini, '4º bimestre: **o torneio** (regras, relógio, repertório, sistemas, rating e preparação).', { pose: 'atencao' }),
      passo(ini, 'Resumo: vocês terminam o curso prontos para jogar **torneios de verdade**. Parabéns!', { pose: 'comemorando' })
    ],
    exercicios: ex('Festival', [
      casa(P('d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5 cxd4 Nxd4 Re8'), 'Toque no peão preto isolado', ['d5']),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Nbd2', 'h6', 'Jogue h6: impeça o cavalo branco de ir para g5'),
      J(RETI + ' Qd8+ Kxd8', 'Bg5+ Kc7 Bd8#', M2),
      mc('No sistema suíço, jogam entre si…', ['Os jogadores com a mesma pontuação', 'Os mais novos'], 0)
    ]),
    avaliacao: [
      J(LASKER, 'Qxh7+', 'Ache o sacrifício da dama branca'),
      mc('Profilaxia é…', ['Impedir o plano do adversário', 'Trocar as damas'], 0),
      mc('Primeiro lance ilegal numa partida clássica:', ['O adversário ganha 2 minutos', 'Nada'], 0)
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Encerrar o curso com um torneio oficial da turma: sistema suíço, relógio, súmula e arbitragem, como num torneio de verdade.',
    atividade: 'Torneio de encerramento em sistema suíço, com relógio e súmula. Os próprios alunos fazem os emparelhamentos e a tabela de desempate.',
    abertura: 'O último torneio do curso: joguem como campeões!',
    teoria: [
      passo(ini, 'O torneio de encerramento é como um torneio oficial: **sistema suíço**, **relógio**, **súmula** e as **regras da FIDE**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Lembrem: o que ele quer? Quais são os candidatos? Checagem de segurança antes de soltar a peça. E respeito sempre.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte, e parabéns por todo o caminho até aqui!', { pose: 'comemorando' })
    ],
    exercicios: ex('Aquecimento', [
      lance(F('Kg6 kh8 Qc2'), M1, ['c2c8']),
      lance(F('Kh1 Pg2 Ph2 Qh4 kg8 pf7 ph7 qa3 rb2'), 'Salve o empate: dê xeque com a dama branca em d8', ['h4d8']),
      mc('Antes de soltar a peça, faça…', ['A checagem de segurança', 'Uma oferta de empate'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 Pg2 Ph2 Nd5 kg8 qc6 pg7 ph7'), 'Ache o garfo do cavalo branco', ['d5e7']),
      mc('Depois do torneio, o mais importante é…', ['Analisar as partidas e continuar treinando', 'Guardar o tabuleiro para sempre'], 0)
    ] });
}

module.exports = A;
