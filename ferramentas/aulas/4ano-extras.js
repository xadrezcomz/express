// 4º ano, aula extra pronta (fora das 32 do ano): visualização, o "xadrez de olhos fechados".
// Os lances das perguntas são escritos em texto; o tabuleiro mostra só a posição de partida.
// Cada resposta sai das regras: a partida ditada é jogada (lances legais) e a casa final da peça é seguida.
'use strict';
const { F, X, depoisDe, vai, estado, passo, cor, mc, casa, lance } = require('./base');

const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
// joga a partida (falha se algum lance for ilegal) e segue a peça que saiu de "de"
function segue(lances, de) {
  depoisDe(lances);
  let c = de;
  for (const u of lances) { if (u.slice(0, 2) === c) c = u.slice(2, 4); else if (u.slice(2, 4) === c) throw new Error('a peça de ' + de + ' foi capturada'); }
  return c;
}
// peças pretas que a peça de "origem" atacaria se fosse para "destino"
function atacaria(spec, origem, destino) {
  const movida = spec.split(' ').map(t => t.slice(1) === origem ? t[0] + destino : t).join(' ');
  const pos = X.deFEN(F(movida).split(' ')[0] + ' w - - 0 1');
  const r = vai(F(movida), destino).filter(c => { const p = pos.casas[X.casaParaIndice(c)]; return p && p === p.toLowerCase(); });
  if (!r.length) throw new Error('não ataca nada: ' + spec);
  return r;
}
function seguida(texto, lances, de, peca) {
  return casa(ini, 'De cabeça, sem mexer: ' + texto + '. Toque na casa onde está agora ' + peca + '.', [segue(lances, de)]);
}

const A = [];
{
  const ITAL = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4'];
  const PASTOR = ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6', 'h5f7'];
  const est = estado(depoisDe(PASTOR)), OP = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
  const CAV = 'Kg1 Nb1 kg8 qe7 rc7 pg7 ph7 Pg2 Ph2', CAV2 = 'Kc1 Ng1 kc8 pf7 ph7 pa7 pb7 Pa2 Pb2';
  A.push({ titulo: 'Visualização: xadrez de olhos fechados', icone: '🙈', ilustra: 'lupa',
    objetivo: 'Treinar a visualização: acompanhar lances ditados e ver a posição na cabeça, sem mexer nas peças.',
    atividade: 'Xadrez às cegas em duplas: um aluno joga de costas para o tabuleiro e dita os lances em voz alta; o colega mexe as peças. Comecem com 5 lances e aumentem a cada rodada.',
    abertura: 'Hoje vamos jogar xadrez com a cabeça: de olhos fechados!',
    teoria: [
      passo(ini, '**Visualizar** é ver o tabuleiro na cabeça. Os bons jogadores imaginam vários lances antes de mexer uma peça.', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(ini, 'Para isso, cada casa tem um nome: a **coluna** (letra) e a **fileira** (número). Esta é a casa e4.', { destaques: cor(['e4'], 'amarelo') }),
      passo(ini, 'Truque: a casa do canto à direita de cada jogador é **clara** (h1 e a8). A dama começa na casa da sua cor: a dama branca em d1, a dama preta em d8.', { pose: 'pensativo', destaques: [...cor(['h1', 'a8'], 'amarelo'), ...cor(['d1', 'd8'], 'verde')] }),
      passo(ini, 'Sua vez: jogue o lance que eu ditar. **1.e4**: o peão branco do rei anda duas casas.', { pose: 'curioso', interativo: { lance: 'e2e4', acerto: 'Isso! O peão branco foi para e4.' } }),
      passo(depoisDe(['e2e4', 'e7e5']), 'Agora acompanhe: **2.Cf3 Cc6 3.Bc4**. Primeiro com os olhos, depois tente repetir de cabeça.', { animacao: ['g1f3', 'b8c6', 'f1c4'] }),
      passo(depoisDe(ITAL), 'Feche os olhos: onde está o bispo branco? Em c4! Ele olha para f7, a casa fraca perto do rei preto.', { destaques: [...cor(['c4'], 'amarelo'), ...cor(['f7'], 'vermelho')] }),
      passo(ini, 'No **xadrez às cegas**, um jogador fica de costas e dita os lances em voz alta. Comece com poucos lances e vá aumentando.', { pose: 'aprovando', ilustra: 'silencio' })
    ],
    exercicios: ex('Siga os lances de cabeça', [
      seguida('1.e4 e5 2.Cf3 Cc6 3.Bc4', ITAL, 'f1', 'o bispo branco que saiu de f1'),
      seguida('1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Bg5', ['d2d4', 'd7d5', 'c2c4', 'e7e6', 'b1c3', 'g8f6', 'c1g5'], 'c1', 'o bispo branco que saiu de c1'),
      seguida('1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4', ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4'], 'g1', 'o cavalo branco que saiu de g1'),
      mc('De cabeça: 1.e4 e5 2.Bc4 Cc6 3.Dh5 Cf6 4.Dxf7. O que aconteceu?', OP, OP.indexOf(est), 'É o mate do pastor: a dama branca captura em f7, protegida pelo bispo branco de c4.', { fen: ini }),
      casa(F(CAV), 'Imagine o cavalo branco indo de b1 para c3 e depois para d5. Toque numa peça preta que ele atacaria em d5.', atacaria(CAV, 'b1', 'd5'))
    ]),
    avaliacao: [
      seguida('1.e4 e5 2.Cf3 Cc6 3.Bb5 a6 4.Bxc6 dxc6', ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5c6', 'd7c6'], 'd7', 'o peão preto que capturou o bispo branco'),
      seguida('1.d4 Cf6 2.c4 g6 3.Cc3 Bg7 4.e4 d6 5.Cf3 O-O', ['d2d4', 'g8f6', 'c2c4', 'g7g6', 'b1c3', 'f8g7', 'e2e4', 'd7d6', 'g1f3', 'e8g8'], 'e8', 'o rei preto'),
      casa(F(CAV2), 'Imagine o cavalo branco indo de g1 para f3 e depois para g5. Toque numa peça preta que ele atacaria em g5.', atacaria(CAV2, 'g1', 'g5'))
    ] });
}
module.exports = A;
