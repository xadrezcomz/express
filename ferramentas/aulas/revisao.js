// A revisão do básico, igual em todas as aulas 1 (do 2º ano ao Ensino Médio): todo ano chegam alunos
// que nunca jogaram, então a revisão mostra de verdade cada peça, cada regra e o objetivo do jogo.
//
// Regras desta revisão:
// - cada peça no seu próprio diagrama, com as setas até o fim das linhas;
// - linguagem neutra ao explicar o movimento ("o bispo anda na diagonal"), porque as peças pretas andam
//   igual às brancas; a cor só aparece quando a frase fala de uma peça que está no tabuleiro;
// - os reis ficam fora das linhas da peça explicada.
'use strict';
const { F, depoisDe, raios, setasPara, passo, cor, vai } = require('./base');

const ini = 'inicial';
const verde = (fen, c) => raios(fen, c, 'verde');

// opcoes.especiais: false tira o roque e o en passant (quando a aula seguinte já é dos lances especiais)
module.exports = function revisaoBasica(opcoes) {
  const o = Object.assign({ especiais: true }, opcoes || {});
  const R = F('Kh1 ka8 Rd4'), R2 = F('Kh1 ka8 Rd4 Pd6 nf4'), B = F('Kh1 ka8 Bd4'), Q = F('Kh1 ka8 Qd4');
  const K = F('Kd4 kh8 re8'), N = F('Kh1 ka8 Nd4'), P = F('Kh1 ka8 Pe2 Pc5'), PC = F('Kh1 ka8 Pe4 pd5 pe5 pf5');
  const PR = F('Kh1 kh8 Pc7'), RQ = F('Ke1 kg8 Ra1 Rh1', 'w', 'KQ'), RQ2 = F('Ke1 kg8 Ra1 Rh1 rf8', 'w', 'KQ');
  const EP = depoisDe(['d7d5'], F('Kh1 kc8 Pe5 pd7', 'b'));
  const XQ = F('Kg1 ke8 Re2 ra2 bf8', 'b'), MT = F('Kb6 kb8 Qe1'), AF = F('Kc6 ka8 Qb6', 'b'), RR = F('Kd4 kf6');
  const nQ = vai(Q, 'd4').length, nK = vai(K, 'd4');
  const rei = ['c3', 'c4', 'c5', 'd3', 'd5', 'e3', 'e4', 'e5'];
  const passos = [
    passo('vazio', 'O **tabuleiro** tem 64 casas: 8 **colunas** (as letras, de a até h) e 8 **fileiras** (os números, de 1 até 8). Cada casa tem um nome, a letra da coluna junto com o número da fileira: esta é a casa **e4**. Para montar, lembre: a casa do canto, à **direita** de cada jogador, é sempre **clara**.',
      { pose: 'apresentando', destaques: [...cor(['e4'], 'amarelo'), ...cor(['h1', 'a8'], 'azul')] }),
    passo(ini, 'Cada jogador começa com **16 peças**: 8 peões na frente e, atrás deles, as torres nos cantos, depois os cavalos, os bispos e, no meio, a dama e o rei. A dama começa na casa da **sua cor**: a dama branca na casa clara, a preta na escura. As **brancas** sempre começam, e cada jogador faz **um lance por vez**.',
      { destaques: cor(['d1', 'd8'], 'amarelo') }),
    passo(R, 'A **torre** anda em **linha reta**: para a frente, para trás e para os lados, quantas casas quiser, até a beira do tabuleiro. Daqui ela alcança a coluna d inteira e a 4ª fileira inteira. A torre vale **5 pontos**.',
      { setas: verde(R, 'd4') }),
    passo(R2, 'Nenhuma peça (só o cavalo, já vamos ver) pode **pular** as outras: o peão branco em d6 fecha o caminho da torre. Mas quando o caminho termina numa peça do **adversário**, dá para **capturar**: a peça vai para aquela casa e tira a outra do jogo. Todas as peças capturam assim.',
      { setas: verde(R2, 'd4'), destaques: cor(['f4'], 'amarelo') }),
    passo(R2, 'Sua vez: capture o cavalo preto com a torre branca!', { pose: 'curioso', interativo: { lance: 'd4f4', acerto: 'Capturou! A torre ficou no lugar do cavalo.' } }),
    passo(B, 'O **bispo** anda na **diagonal**, quantas casas quiser. Ele nunca muda de cor: este bispo está numa casa escura e vai andar sempre pelas casas escuras. Por isso cada jogador tem dois bispos, um das casas claras e um das escuras. O bispo vale **3 pontos**.',
      { setas: verde(B, 'd4') }),
    passo(Q, `A **dama** junta a torre e o bispo: anda em linha reta **e** na diagonal, nas 8 direções, quantas casas quiser. Daqui ela alcança ${nQ} casas! É a peça mais forte, vale **9 pontos**, e por isso a gente cuida muito bem dela.`,
      { setas: verde(Q, 'd4') }),
    passo(K, 'O **rei** anda só **uma casa**, para qualquer lado. Ele é a peça mais importante do jogo, e por isso **nunca** pode ir para uma casa atacada: aqui a torre preta ataca a coluna e, então o rei não pode ir para e3, e4 nem e5. Pelo mesmo motivo, os dois reis nunca ficam encostados.',
      { destaques: [...cor(nK, 'verde'), ...cor(rei.filter(c => !nK.includes(c)), 'vermelho')] }),
    passo(N, 'O **cavalo** anda em **"L"**: duas casas em linha reta e mais uma para o lado. Daqui ele tem 8 casas para ir. Repare que ele sempre troca a cor da casa: sai de uma escura e cai numa clara. O cavalo vale **3 pontos**, o mesmo que o bispo.',
      { setas: setasPara(N, 'd4', 'verde') }),
    passo(ini, 'E o cavalo é a **única** peça que **pula** as outras. No começo da partida, os peões estão na frente de todo mundo, mas o cavalo já pode sair por cima deles: de b1 para a3 ou c3, de g1 para f3 ou h3.',
      { setas: [...setasPara(ini, 'b1', 'verde'), ...setasPara(ini, 'g1', 'verde')] }),
    passo(P, 'O **peão** anda **só para a frente**, uma casa por vez, e **nunca volta**. No **primeiro lance** de cada peão, ele pode andar **duas** casas: o peão de e2 pode ir para e3 ou e4. O de c5, que já andou, só vai para c6. O peão vale **1 ponto**.',
      { setas: [...verde(P, 'e2'), ...verde(P, 'c5')] }),
    passo(PC, 'O peão é a única peça que **captura diferente** de como anda: ele captura na **diagonal**, uma casa para a frente. Aqui o peão de e4 está **bloqueado** pelo peão preto em e5 e não pode andar, mas pode capturar em d5 ou em f5.',
      { setas: setasPara(PC, 'e4', 'verde'), destaques: cor(['e5'], 'vermelho') }),
    passo(PR, 'Quando o peão chega à **última fileira**, ele é **promovido**: vira dama, torre, bispo ou cavalo, quem escolhe é o jogador. Quase sempre a escolha é a **dama**, a peça mais forte.',
      { setas: verde(PR, 'c7'), destaques: cor(['c8'], 'amarelo') }),
    passo(PR, 'Sua vez: promova o peão branco a dama!', { pose: 'curioso', interativo: { lance: 'c7c8q', acerto: 'Promoção! O peão virou dama.' } }),
    ...(o.especiais ? [
      passo(RQ, 'O **roque** é o único lance em que duas peças se mexem juntas: o rei anda **duas casas** para o lado de uma torre, e essa torre passa para o outro lado dele. Para a direita é o **roque pequeno**, para a esquerda o **roque grande**. Ele serve para proteger o rei e colocar a torre no jogo.',
      { pose: 'atencao', setas: [{ de: 'e1', para: 'g1', cor: 'amarelo' }, { de: 'e1', para: 'c1', cor: 'amarelo' }], animacao: ['e1g1'] }),
      passo(RQ2, 'As regras do roque: o rei e aquela torre **ainda não se mexeram**, não há peças entre eles, o rei **não está em xeque** e não **passa** por casa atacada. Aqui a torre preta ataca f1, então o roque pequeno está proibido; o roque grande pode.',
      { setas: [{ de: 'f8', para: 'f1', cor: 'vermelho' }, { de: 'e1', para: 'c1', cor: 'verde' }], destaques: cor(['f1', 'g1'], 'vermelho') }),
      passo(EP, 'O **en passant**: quando um peão anda **duas casas** e para **ao lado** de um peão adversário, esse peão pode capturá-lo como se ele tivesse andado só uma. O peão preto acabou de ir de d7 para d5. Só vale no lance logo em seguida: depois, a chance passa.',
        { pose: 'surpreso', setas: [{ de: 'e5', para: 'd6', cor: 'amarelo' }], destaques: cor(['d5'], 'vermelho') }),
      passo(EP, 'Sua vez: capture en passant com o peão branco!', { pose: 'curioso', interativo: { lance: 'e5d6', acerto: 'En passant! O peão preto saiu do tabuleiro.' } })
    ] : []),
    passo(XQ, '**Xeque** é quando o rei está sendo atacado. Quem está em xeque é **obrigado** a sair dele, e só há três jeitos: **fugir** com o rei, **tapar** o caminho com outra peça, ou **capturar** a peça que dá o xeque. Aqui o rei preto tem os três: fugir para d8, tapar com o bispo em e7 ou capturar a torre.',
      { pose: 'atencao', setas: [{ de: 'e2', para: 'e8', cor: 'vermelho' }, { de: 'e8', para: 'd8', cor: 'azul' }, { de: 'f8', para: 'e7', cor: 'azul' }, { de: 'a2', para: 'e2', cor: 'azul' }] }),
    passo(XQ, 'Sua vez: tire o rei preto do xeque capturando a torre branca!', { pose: 'curioso', interativo: { lance: 'a2e2', acerto: 'Isso! Capturar quem dá o xeque costuma ser a melhor defesa.' } }),
    passo(MT, '**Xeque-mate** é o xeque **sem saída**: o rei não consegue fugir, não dá para tapar e não dá para capturar quem ataca. Quem dá o xeque-mate **vence** a partida: é o objetivo do jogo! Sua vez: dê o xeque-mate com a dama branca!',
      { pose: 'curioso', interativo: { lance: 'e1e8', acerto: 'Xeque-mate!' } }),
    passo(AF, 'Cuidado com o **afogamento**: o rei **não** está em xeque, mas quem tem a vez não tem nenhum lance permitido. O rei preto não pode ir para a7, b7 nem b8, e não tem outra peça. Aí a partida termina **empatada**!',
      { pose: 'surpreso', destaques: cor(['a7', 'b7', 'b8'], 'vermelho') }),
    passo(RR, 'A partida também empata quando os jogadores **combinam** o empate, quando a **mesma posição se repete três vezes**, ou quando ninguém tem peças para dar mate, como aqui: só os dois reis, e um rei sozinho nunca consegue dar xeque-mate.',
      { pose: 'pensativo' }),
    passo(ini, 'Para lembrar os valores: **peão 1**, **cavalo 3**, **bispo 3**, **torre 5** e **dama 9**. O rei não tem valor, porque ele nunca sai do jogo. Antes de capturar ou de trocar, conte os pontos: trocar o cavalo (3) pela torre (5) é bom negócio!',
      { pose: 'aprovando' })
  ];
  return passos;
};
