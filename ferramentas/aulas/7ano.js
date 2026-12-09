// 7º ano (12 e 13 anos): aberturas. 32 aulas, 4 bimestres de 8. Base: currículo de referência
// "Xadrez do Básico ao Primeiro Torneio" (princípios de abertura, Italiana, Siciliana, Gambito da Dama
// e as armadilhas mais conhecidas).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida, com a atividade
// prática da aula (muitas vezes, partidas que começam na abertura do dia). A aula 1 é uma revisão geral.
// As posições vêm de partidas de verdade, escritas lance a lance (notação em inglês aqui no código; na
// tela, o texto usa a notação em português). As armadilhas foram conferidas com o Stockfish
// (ferramentas/confere-stockfish.js): o lance pedido é o melhor, com folga.
'use strict';
const { X, F, depoisDe, raios, passo, mc, mcEstado, casa, casaPeca, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const amar = (de, para) => ({ de, para, cor: 'amarelo' });
const verd = (de, para) => ({ de, para, cor: 'verde' });
const azul = (de, para) => ({ de, para, cor: 'azul' });
const CENTRO = ['d4', 'd5', 'e4', 'e5'];

// lances em notação algébrica (inglês) → lista UCI, a partir da inicial ou de uma posição
function U(s, de) {
  let pos = X.deFEN(de && de !== ini ? de : X.INICIO);
  return s.trim().split(/\s+/).map(t => {
    const l = X.deSAN(pos, t);
    if (!l) throw new Error('lance ilegal ou ambíguo: ' + t + ' em "' + s + '"');
    pos = X.joga(pos, l);
    return X.uci(l);
  });
}
// a posição depois dos lances
const P = s => (s ? depoisDe(U(s)) : ini);
// exercício de lance: depois de `antes`, a solução `s` (com as respostas do adversário, se houver)
const J = (antes, s, pergunta, dica, explicacao) => lance(P(antes), pergunta, U(s, P(antes)), dica, explicacao);
// animação de um passo da teoria
const anima = (antes, s) => U(s, P(antes));

// ================================================================ 1º BIMESTRE: revisão e os princípios
{
  const Q = F('Kh1 ka8 Qd4'), GA = F('Kh1 kf8 Ne6 qc7', 'b'), CO = F('Kg1 Pf2 Pg2 Ph2 Re1 kg8 pf7 pg7 ph7 qd5');
  aula({ titulo: 'Revisão geral: peças, regras, táticas e mates', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) o movimento das peças, o mate, o afogamento, as táticas e as combinações.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre; o veterano anota na súmula os três primeiros lances de cada um.',
    abertura: 'Bem-vindos ao 7º ano! Este é o ano das aberturas. Antes, a gente relembra tudo.',
    teoria: [
      passo(ini, 'Bem-vindos ao 7º ano: o ano das **aberturas**, o jeito de começar bem a partida! Antes, vamos relembrar tudo.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(Q, 'A dama branca anda reto e na diagonal, como a torre e o bispo juntos: é a peça mais forte.', { setas: raios(Q, 'd4', 'verde') }),
      passo(GA, 'O **garfo**: o cavalo branco ataca o rei preto e a dama preta ao mesmo tempo.', { setas: [verm('e6', 'f8'), verm('e6', 'c7')] }),
      passo(CO, 'Sua vez: o mate do corredor! O rei preto está preso pelos próprios peões.', { pose: 'curioso', interativo: { lance: 'e1e8', acerto: 'Mate do corredor!' } }),
      passo(ini, 'No 6º ano, a gente juntou as táticas em **combinações**. Agora vamos aprender a chegar bem ao meio da partida: com as peças prontas para atacar.', { pose: 'atencao' }),
      passo(ini, 'Resumo: as peças, as regras, as táticas e os mates. Agora, as aberturas!', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      casaPeca(F('Kh1 ka8 Nd5'), 'Toque numa casa onde o cavalo pode ir', 'd5'),
      mcEstado(F('Kf6 kh8 Qg7', 'b'), XMA, EST3),
      lance(F('Kg1 Pf2 Pg2 Ph2 Rd1 kg8 pf7 pg7 ph7 qb3'), M1, ['d1d8']),
      lance(F('Kg1 Pf2 Pg2 Ph2 Nd5 kg8 qc6 pf7 pg7 ph7'), 'Ache o garfo do cavalo branco', ['d5e7']),
      mc('Neste ano, o assunto principal é…', ['O começo da partida: as aberturas', 'Só os finais de rei e peão'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 Pg2 Ph2 Ng5 kh8 rg8 pg7 ph7 qa5'), M1, ['g5f7']),
      lance(F('Kg1 Pg2 Ph2 Ra1 kd6 qh6'), 'Ache o espeto da torre branca', ['a1a6']),
      mcEstado(F('Ka6 ka8 Qc7', 'b'), XMA, EST3),
      mc('Afogamento é…', ['Empate', 'Vitória de quem afogou'], 0)
    ] });
}
{
  const C = F('Kg1 Pg2 Ph2 Pa2 Pb2 Rf1 Nd4 kg8 rf8 qc7 pg7 ph7 pa7 pb7');
  aula({ titulo: 'Revisão das combinações', icone: '🧩', ilustra: 'quebracabeca',
    objetivo: 'Relembrar as combinações do 6º ano: lances forçados, sacrifícios e mates em 2.',
    atividade: 'Caça às combinações: nas partidas da turma, quem achar um xeque, uma captura ou uma ameaça forte avisa o adversário depois da partida.',
    abertura: 'As combinações aparecem até na abertura. Vamos relembrar!',
    teoria: [
      passo(ini, 'Combinação: lances **forçados**, quase sempre com um **sacrifício**, que terminam em mate ou em ganho de material.', { pose: 'apresentando', ilustra: 'quebracabeca' }),
      passo(C, 'A ideia: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6.', { setas: [amar('d4', 'e6'), verm('e6', 'f8'), verm('e6', 'c7')] }),
      passo(C, 'O sacrifício leva o rei preto para lá, e o garfo vem em seguida.', { animacao: ['f1f8', 'g8f8', 'd4e6', 'f8e7', 'e6c7'] }),
      passo(ini, 'Para achar combinações, olhe primeiro os **xeques**, depois as **capturas**, depois as **ameaças**.', { pose: 'pensativo', ilustra: 'lupa' }),
      passo(ini, 'Neste ano, você vai ver que muitas **armadilhas de abertura** são combinações curtas, logo nos primeiros lances!', { pose: 'atencao' }),
      passo(ini, 'Resumo: xeques, capturas e ameaças. A ideia, o obstáculo e o sacrifício.', { pose: 'aprovando' })
    ],
    exercicios: ex('Combinações', [
      lance(F('kh8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Rc6 Rc1 qf5'), M2, ['c6c8', 'f5c8', 'c1c8']),
      lance(F('kg8 pf7 pg7 ph7 Kg1 Pf2 Pg2 Ph3 Nd6 Re3 qa8'), 'Ache a combinação das brancas', ['e3e8', 'a8e8', 'd6e8']),
      lance(F('kg8 pf7 pg6 ph7 rf8 Kg1 Pf2 Pg2 Ph2 Be5 Qb8 qf6'), 'Ache a combinação das brancas', ['b8f8', 'g8f8', 'e5f6']),
      mc('Num mate em 2, o primeiro lance…', ['Precisa deixar o mate garantido, qualquer que seja a resposta', 'Pode ser qualquer xeque'], 0),
      lance(F('kg8 pf7 pg7 ph7 rf8 Kh1 Pg2 Ph2 Pf2 Nc6 Rd8 ba4'), M2, ['c6e7', 'g8h8', 'd8f8'])
    ]),
    avaliacao: [
      lance(F('kg8 pf7 pg7 ph7 Kg1 Pf2 Pg3 Ph2 Rc3 Nh8 ra4 rd4'), M2, ['c3c8', 'd4d8', 'c8d8']),
      lance(F('kg8 pf7 pg7 ph7 Kh1 Pg2 Ph2 Pf2 Qb8 Bc4 nf8 rc1 ne1'), 'Ache a combinação das brancas', ['c4f7', 'g8f7', 'b8f4']),
      lance(F('kh8 pg7 ph7 rf8 pf7 Kg1 Pf2 Pg2 Ph3 Qc5 Bb2 nh6 rf3'), M2, ['c5f8', 'h6g8', 'b2g7']),
      mc('A ordem para procurar uma combinação é…', ['Xeques, capturas e ameaças', 'Peões, roque e ameaças'], 0)
    ] });
}
{
  const I = P('e4 e5 Nf3 Nc6 Bc4 Bc5'), R = P('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6');
  aula({ titulo: 'Os três princípios da abertura', icone: '🏁', ilustra: 'mapa',
    objetivo: 'Conhecer os três princípios da abertura: lutar pelo centro, desenvolver as peças e fazer o roque.',
    atividade: 'Partidas com a "regra dos 3": nos 10 primeiros lances, cada aluno conta quantas peças desenvolveu e se já fez o roque. Quem cumprir os três princípios ganha um ponto extra no placar da turma.',
    abertura: 'Como começar bem uma partida? Três regrinhas resolvem quase tudo!',
    teoria: [
      passo(ini, 'A **abertura** são os primeiros 10 a 15 lances. O objetivo: deixar as peças prontas para o meio da partida.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(ini, 'Princípio 1: lute pelo **centro**. As quatro casas do meio são as mais importantes: dali as peças alcançam o tabuleiro todo.', { destaques: [{ casas: CENTRO, cor: 'amarelo' }] }),
      passo(ini, 'Por isso, o primeiro lance mais comum é o peão do rei duas casas: e4. As pretas respondem do mesmo jeito.', { animacao: ['e2e4', 'e7e5'] }),
      passo(P('e4 e5'), 'Princípio 2: **desenvolva** as peças. Primeiro os cavalos, depois os bispos, cada um uma vez só.', { animacao: anima('e4 e5', 'Nf3 Nc6 Bc4 Bc5') }),
      passo(I, 'Princípio 3: faça o **roque**. O rei fica protegido no canto, e a torre branca vem para o meio.', { setas: [amar('e1', 'g1'), verd('h1', 'f1')] }),
      passo(R, 'Sua vez: faça o roque com as brancas!', { pose: 'curioso', interativo: { lance: 'e1g1', acerto: 'Roque! Rei seguro e torre ativa.' } }),
      passo(ini, 'Resumo: **centro**, **desenvolvimento** e **roque**. E só depois disso, o ataque!', { pose: 'aprovando' })
    ],
    exercicios: ex('Começando bem', [
      casa(ini, 'Toque numa das quatro casas do centro', CENTRO),
      J('e4 e5 Nc3 Nc6', 'Nf3', 'Jogue o lance que desenvolve o outro cavalo branco e ataca o peão preto de e5'),
      mc('Qual destes lances desenvolve uma peça?', ['h4', 'Cf3', 'a3'], 1),
      J('d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Bd3 c6', 'O-O', 'Faça o roque com as brancas'),
      mc('O roque serve para…', ['Proteger o rei e trazer a torre para o jogo', 'Ganhar um peão'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3', 'Nc6', 'Jogue o lance que desenvolve o cavalo preto e defende o peão de e5'),
      mc('Os três princípios da abertura são…', ['Centro, desenvolvimento e roque', 'Dama cedo, peões e xeques'], 0),
      J('e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Be7 Re1 d6 c3', 'O-O', 'Faça o roque com as pretas'),
      mc('Qual peça se desenvolve primeiro, na maioria das aberturas?', ['A dama', 'Os cavalos'], 1)
    ] });
}
{
  const D = P('e4 e5 Qh5 Nc6 Bc4 g6'), DQ = P('e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6'), FO = P('f3 e5 g4');
  aula({ titulo: 'Erros comuns na abertura', icone: '⚠️', ilustra: 'perigo',
    objetivo: 'Evitar os erros clássicos da abertura: dama cedo demais, mexer a mesma peça várias vezes, peões demais e abrir o próprio rei.',
    atividade: 'Partidas com o "juiz de abertura": um terceiro aluno observa os 10 primeiros lances e anota cada erro (dama cedo, peça repetida, peão da ala do rei).',
    abertura: 'Hoje a gente aprende o que NÃO fazer nos primeiros lances!',
    teoria: [
      passo(ini, 'Os erros mais comuns: **dama cedo demais**, mexer a **mesma peça** várias vezes, mexer **peões demais** e abrir o **próprio rei**.', { pose: 'apresentando', ilustra: 'perigo' }),
      passo(D, 'A dama branca saiu cedo. As peças pretas se desenvolvem atacando a dama, e cada ataque é um lance de graça para as pretas.', { setas: [verm('g6', 'h5')] }),
      passo(D, 'A dama branca precisa fugir, e o cavalo preto sai para f6 defendendo f7 e atacando o centro.', { animacao: anima('e4 e5 Qh5 Nc6 Bc4 g6', 'Qf3 Nf6') }),
      passo(DQ, 'Depois, o cavalo preto ainda pode ir para d4 e atacar a dama de novo. As pretas se desenvolvem, e a dama branca só foge.', { setas: [verm('c6', 'd4'), verm('d4', 'f3')] }),
      passo(ini, 'Abrir o próprio rei é o pior erro. Olhe o **mate do louco**: as brancas avançam os peões f e g, e a dama preta dá mate.', { animacao: ['f2f3', 'e7e5', 'g2g4', 'd8h4'] }),
      passo(FO, 'Sua vez: dê o mate do louco com a dama preta!', { pose: 'curioso', interativo: { lance: 'd8h4', acerto: 'Mate em 2 lances: o mais rápido do xadrez!' } }),
      passo(ini, 'Resumo: dama no começo só com motivo, cada peça uma vez, poucos peões e o rei protegido.', { pose: 'aprovando' })
    ],
    exercicios: ex('Castigando os erros', [
      J('e4 f6 d4 g5', 'Qh5#', M1),
      J('e4 e5 Qh5 Nc6 Bc4 Nf6', 'Qxf7#', M1),
      mc('Por que a dama não deve sair cedo demais?', ['Porque as peças do adversário se desenvolvem atacando a dama', 'Porque a dama é fraca'], 0),
      J('e4 e5 Nf3 f6', 'Nxe5', 'As pretas enfraqueceram o próprio rei. Ache o lance forte das brancas'),
      mc('Qual destes é um erro na abertura?', ['Mexer o mesmo cavalo quatro vezes', 'Fazer o roque'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 f6 Nxe5 fxe5', 'Qh5+', 'Ache o xeque forte das brancas'),
      J('e4 e5 Qh5 Nc6 Bc4 g6 Qf3', 'Nf6', 'Jogue o cavalo preto para defender f7 e se desenvolver ao mesmo tempo'),
      mc('Mexer o peão f no começo da partida é perigoso porque…', ['Abre a diagonal até o rei', 'O peão f é o mais forte'], 0),
      mc('Quantas vezes, de preferência, cada peça se mexe na abertura?', ['Uma vez', 'Quatro vezes'], 0)
    ] });
}
{
  const PA = P('e4 e5 Bc4 Nc6'), GQ = P('e4 e5 Qh5 Nc6 Bc4');
  aula({ titulo: 'O ponto f7 e o mate do pastor', icone: '🐑', ilustra: 'pastor',
    objetivo: 'Entender por que f7 é a casa mais fraca das pretas no começo e saber se defender do mate do pastor sem perder tempo.',
    atividade: 'Partidas de "sobrevivência": um aluno tenta o mate do pastor; o outro precisa se defender e, depois, atacar a dama branca com as peças. Depois os dois trocam de cor.',
    abertura: 'Hoje a gente descobre a casa mais fraca do tabuleiro... e como protegê-la!',
    teoria: [
      passo(ini, 'No começo da partida, a casa **f7** é a mais fraca das pretas: só o rei preto defende o peão dali. Para as brancas, a casa fraca é f2.', { pose: 'apresentando', destaques: [{ casas: ['f7'], cor: 'vermelho' }, { casas: ['f2'], cor: 'azul' }] }),
      passo(PA, 'O mate do pastor: o bispo branco e a dama branca miram f7 juntos.', { animacao: anima('e4 e5 Bc4 Nc6', 'Qh5'), setas: [verm('c4', 'f7')] }),
      passo(PA, 'Se as pretas não olham, a dama branca captura em f7 com mate.', { animacao: anima('e4 e5 Bc4 Nc6', 'Qh5 Nf6 Qxf7#') }),
      passo(GQ, 'Sua vez: tape a diagonal da dama branca com um peão preto!', { pose: 'curioso', interativo: { lance: 'g7g6', acerto: 'O peão tapa o caminho e ainda ataca a dama branca!' } }),
      passo(P('e4 e5 Qh5 Nc6 Bc4 g6'), 'A dama branca foge e ameaça f7 de novo. As pretas defendem com o cavalo, desenvolvendo uma peça.', { animacao: anima('e4 e5 Qh5 Nc6 Bc4 g6', 'Qf3 Nf6') }),
      passo(ini, 'Resumo: cuide de f7 (e de f2, com as brancas). Contra a dama cedo, defenda **desenvolvendo** e ataque a dama com as peças.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cuidando de f7', [
      casa(P('e4 e5 Nf3 Nc6 Bc4'), 'Toque na casa preta que só o rei preto defende', ['f7']),
      J('e4 e5 Bc4 Nc6 Qf3 Nd4', 'Qxf7#', M1),
      mc('Qual lance das pretas defende f7 com a dama?', ['De7', 'h6', 'a6'], 0, null, { fen: P('e4 e5 Bc4 Bc5 Qh5') }),
      J('e4 e5 Bc4 Bc5 Qh5 Nf6', 'Qxf7#', M1),
      mc('No começo da partida, a casa mais fraca das pretas é…', ['f7', 'a8'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Qf3 Nc6 Bc4 Bc5', 'Qxf7#', M1),
      J('e4 e5 Bc4 Nc6 Qh5 g6 Qf3 Nf6 Qb3', 'Nd4', 'Leve o cavalo preto de c6 até d4, atacando a dama branca'),
      mc('Contra o mate do pastor, o melhor é…', ['Defender e desenvolver, atacando a dama branca com as peças', 'Sair com o rei'], 0),
      mc('Com as brancas, a casa mais fraca no começo é…', ['f2', 'h1'], 0)
    ] });
}
{
  const ES = P('e4 d5 exd5 Qxd5'), DN = P('e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2');
  aula({ titulo: 'Tempo, desenvolvimento e gambitos', icone: '⏱️', ilustra: 'alarme',
    objetivo: 'Entender o "tempo" na abertura: cada lance conta, desenvolver atacando ganha tempo, e um gambito troca peões por tempo.',
    atividade: 'Partidas com o "placar de desenvolvimento": no 8º lance, os dois param e contam as peças desenvolvidas. Quem tiver mais ganha um ponto extra.',
    abertura: 'No xadrez, um lance a mais pode valer mais do que um peão!',
    teoria: [
      passo(ini, 'Na abertura, cada lance é um **tempo**. Quem desenvolve mais rápido chega primeiro ao ataque.', { pose: 'apresentando', ilustra: 'alarme' }),
      passo(ES, 'A dama preta saiu cedo. O cavalo branco se desenvolve **atacando** a dama: as brancas ganham um tempo.', { setas: [amar('b1', 'c3'), verm('c3', 'd5')] }),
      passo(ES, 'A dama preta precisa fugir. As brancas desenvolveram uma peça; as pretas só mexeram a dama de novo.', { animacao: anima('e4 d5 exd5 Qxd5', 'Nc3 Qa5') }),
      passo(ini, 'Um **gambito** é dar um peão (ou mais) para ganhar tempo. Olhe o Gambito Dinamarquês: as brancas dão dois peões!', { animacao: U('e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2') }),
      passo(DN, 'Em troca, os dois bispos brancos já miram o rei preto, e as pretas ainda não desenvolveram nada.', { setas: [verm('c4', 'f7'), verm('b2', 'g7')] }),
      passo(P('e4 c5 Nf3 d6 d4 cxd4 Qxd4'), 'Sua vez: desenvolva o cavalo preto atacando a dama branca!', { pose: 'curioso', interativo: { lance: 'b8c6', acerto: 'Ganhou um tempo: a dama branca precisa fugir.' } }),
      passo(ini, 'Resumo: desenvolva com ameaças, não perca lances, e lembre que um gambito troca material por tempo.', { pose: 'aprovando' })
    ],
    exercicios: ex('Ganhando tempo', [
      J('e4 e5 Nf3 d5 exd5 Qxd5', 'Nc3', 'Jogue o cavalo branco atacando a dama preta'),
      mc('Quantas peças brancas já saíram, sem contar os peões?', ['0', '2', '4'], 1, null, { fen: P('e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d6') }),
      mc('Gambito é…', ['Dar um peão (ou mais) para ganhar tempo e desenvolvimento', 'Um tipo de mate'], 0),
      J('d4 d5 c4 dxc4 e4 Nf6 e5', 'Nd5', 'Fuja com o cavalo preto para o centro, na casa d5'),
      mc('Desenvolver uma peça atacando a dama do adversário…', ['Ganha um tempo', 'Perde um tempo'], 0)
    ]),
    avaliacao: [
      J('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6', 'Nd5', 'Jogue o cavalo branco para d5, descobrindo o ataque do bispo branco na dama preta'),
      mc('No Gambito da Dama (1.d4 d5 2.c4), as brancas oferecem…', ['O peão de c4', 'A dama'], 0),
      mc('Quem ficou mais desenvolvido?', ['As brancas', 'As pretas'], 0, null, { fen: P('e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 Bc4 e6 O-O') }),
      mc('Na abertura, mexer a dama várias vezes…', ['Perde tempo', 'Ganha tempo'], 0)
    ] });
}
{
  const ABE = P('e4 e5'), SEMI = P('e4 c5'), FECH = P('d4 d5');
  aula({ titulo: 'As famílias e os nomes das aberturas', icone: '🗂️', ilustra: 'mapa',
    objetivo: 'Separar as aberturas em famílias (abertas, semiabertas e fechadas) e reconhecer as mais famosas pelo nome.',
    atividade: 'Bingo das aberturas: o professor joga os primeiros lances no projetor; quem tem o nome da abertura na cartela marca. Depois, partidas começando na abertura sorteada.',
    abertura: 'Toda abertura tem nome e sobrenome. Hoje a gente aprende a reconhecê-las!',
    teoria: [
      passo(ini, 'As aberturas têm **nomes**: Italiana, Espanhola, Siciliana, Francesa... E estão em três **famílias**.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(ABE, '**Abertas**: 1.e4 e5. Os dois peões do rei no centro. Ex.: Italiana, Espanhola, Escocesa.', { destaques: [{ casas: ['e4', 'e5'], cor: 'amarelo' }] }),
      passo(SEMI, '**Semiabertas**: 1.e4 e as pretas respondem com outro lance. Ex.: Siciliana (1...c5), Francesa (1...e6), Caro-Kann (1...c6).', { destaques: [{ casas: ['c5'], cor: 'azul' }, { casas: ['e4'], cor: 'amarelo' }] }),
      passo(FECH, '**Fechadas**: começam com 1.d4. A mais famosa é o Gambito da Dama: 1.d4 d5 2.c4.', { animacao: ['c2c4'], setas: [verm('c4', 'd5')] }),
      passo(ini, 'O nome mostra os lances: **Italiana** é 1.e4 e5 2.Cf3 Cc6 3.Bc4. O bispo branco vai para c4, mirando f7.', { animacao: U('e4 e5 Nf3 Nc6 Bc4') }),
      passo(ini, 'Resumo: abertas (1.e4 e5), semiabertas (1.e4 e outra resposta) e fechadas (1.d4). Neste ano, vamos estudar uma de cada família.', { pose: 'aprovando' })
    ],
    exercicios: ex('Qual é a abertura?', [
      mc('Qual é esta abertura?', ['Siciliana', 'Francesa', 'Italiana'], 1, null, { fen: P('e4 e6 d4 d5') }),
      mc('Qual é esta abertura?', ['Gambito da Dama', 'Siciliana', 'Espanhola'], 1, null, { fen: P('e4 c5 Nf3 d6') }),
      lance(ini, 'Jogue a Abertura Italiana com as brancas, na ordem: e4, Cf3 e Bc4 (eu respondo pelas pretas)', U('e4 e5 Nf3 Nc6 Bc4')),
      mc('1.e4 c5 é uma abertura…', ['Aberta', 'Semiaberta', 'Fechada'], 1),
      mc('Qual é esta abertura?', ['Caro-Kann', 'Italiana', 'Escocesa'], 0, null, { fen: P('e4 c6 d4 d5') })
    ]),
    avaliacao: [
      mc('Qual é esta abertura?', ['Gambito da Dama', 'Francesa', 'Italiana'], 0, null, { fen: P('d4 d5 c4 e6') }),
      mc('Qual é esta abertura?', ['Siciliana', 'Espanhola', 'Caro-Kann'], 1, null, { fen: P('e4 e5 Nf3 Nc6 Bb5') }),
      mc('1.e4 e5 é uma abertura…', ['Aberta', 'Semiaberta', 'Fechada'], 0),
      lance(ini, 'Jogue o Gambito da Dama com as brancas: d4 e depois c4 (eu respondo pelas pretas)', U('d4 d5 c4'))
    ] });
}
{
  aula({ titulo: 'Revisão do 1º bimestre e torneio relâmpago', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar os princípios da abertura, os erros comuns, o ponto f7, o tempo e os nomes das aberturas.',
    atividade: 'Torneio relâmpago (10 minutos por jogador). Antes de cada rodada, cada aluno diz que abertura pretende jogar com as brancas.',
    abertura: 'Revisão do bimestre e, depois, torneio!',
    teoria: [
      passo(ini, 'Revisão: os três princípios são **centro**, **desenvolvimento** e **roque**.', { pose: 'apresentando', destaques: [{ casas: CENTRO, cor: 'amarelo' }] }),
      passo(ini, 'Os erros: dama cedo, a mesma peça várias vezes, peões demais e o rei aberto.', { pose: 'atencao', ilustra: 'perigo' }),
      passo(P('e4 e5 Bc4 Nc6 Qh5'), 'O ponto f7: a dama branca e o bispo branco miram f7. Defenda e desenvolva!', { setas: [verm('h5', 'f7'), verm('c4', 'f7')] }),
      passo(ini, 'As famílias: abertas (1.e4 e5), semiabertas (1.e4 e outra) e fechadas (1.d4).', { pose: 'pensativo' }),
      passo(ini, 'Agora: torneio relâmpago, usando tudo o que a gente aprendeu!', { pose: 'aprovando', ilustra: 'trofeu' })
    ],
    exercicios: ex('Revisão', [
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Bc5 d3 d6 Bg5 h6 Bh4 Bg4 h3 Bh5', 'O-O', 'Faça o roque com as brancas'),
      J('e4 e5 Qh5 Nc6 Bc4 Nf6', 'Qxf7#', M1),
      mc('Qual destes lances segue os princípios da abertura?', ['Cc3', 'h4', 'Ta3'], 0, null, { fen: P('e4 e5 Nf3 Nc6') }),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 Qe2 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3', 'O-O', 'Faça o roque com as pretas'),
      mc('Qual é esta abertura?', ['Siciliana', 'Escandinava', 'Italiana'], 1, null, { fen: P('e4 d5') })
    ]),
    avaliacao: [
      J('f3 e6 g4', 'Qh4#', M1),
      J('e4 d5 exd5 Qxd5 Nc3', 'Qa5', 'Fuja com a dama preta para a5'),
      mc('O roque serve para…', ['Proteger o rei e ativar a torre', 'Ganhar a dama'], 0),
      mc('1.d4 d5 é uma abertura…', ['Aberta', 'Semiaberta', 'Fechada'], 2)
    ] });
}

// ================================================================ 2º BIMESTRE: a Abertura Italiana e as partidas abertas
{
  const IT = P('e4 e5 Nf3 Nc6 Bc4');
  aula({ titulo: 'A Abertura Italiana', icone: '🇮🇹', ilustra: 'castelo',
    objetivo: 'Aprender os lances e as ideias da Abertura Italiana: o bispo branco em c4 mirando f7 e o plano com o roque.',
    atividade: 'Todas as partidas da aula começam na Italiana (1.e4 e5 2.Cf3 Cc6 3.Bc4). Cada aluno joga uma vez de brancas e uma de pretas.',
    abertura: 'Hoje a gente aprende uma das aberturas mais antigas e mais jogadas: a Italiana!',
    teoria: [
      passo(ini, 'A **Abertura Italiana** tem mais de 400 anos! Os lances: 1.e4 e5 2.Cf3 Cc6 3.Bc4.', { pose: 'apresentando', ilustra: 'castelo', animacao: U('e4 e5 Nf3 Nc6') }),
      passo(P('e4 e5 Nf3 Nc6'), 'Sua vez: leve o bispo branco até c4!', { pose: 'curioso', interativo: { lance: 'f1c4', acerto: 'Esta é a Italiana!' } }),
      passo(IT, 'O bispo branco mira **f7**, a casa fraca das pretas. E o cavalo branco ataca o peão de e5.', { setas: [verm('c4', 'f7'), verm('f3', 'e5')] }),
      passo(IT, 'As pretas têm duas respostas principais: o bispo preto em c5 (Giuoco Piano) ou o cavalo preto em f6 (Dois Cavalos).', { destaques: [{ casas: ['c5', 'f6'], cor: 'azul' }] }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Bc5'), 'O plano das brancas: roque e um peão em c3 para preparar d4, ou d3 e um jogo mais calmo.', { animacao: anima('e4 e5 Nf3 Nc6 Bc4 Bc5', 'O-O Nf6 c3') }),
      passo(ini, 'Resumo: Italiana é 1.e4 e5 2.Cf3 Cc6 3.Bc4. Bispo em f7, roque cedo e luta pelo centro.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Italiana', [
      casa(P('e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6'), 'Toque na casa fraca das pretas que o bispo branco de c4 mira', ['f7']),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', 'd4', 'Avance o peão branco para d4 e lute pelo centro'),
      mc('Na Italiana, o bispo branco de c4 mira…', ['O ponto f7', 'A casa a8'], 0),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7', 'O-O', 'Faça o roque com as brancas'),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3', 'Nf6', 'Jogue o cavalo preto que ataca o peão branco de e4')
    ]),
    avaliacao: [
      lance(ini, 'Jogue a Abertura Italiana com as brancas: e4, Cf3 e Bc4 (eu respondo pelas pretas)', U('e4 e5 Nf3 Nc6 Bc4')),
      mc('Qual é a Abertura Italiana?', ['1.e4 e5 2.Cf3 Cc6 3.Bc4', '1.d4 d5 2.c4', '1.e4 c5'], 0),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3', 'O-O', 'Faça o roque com as pretas'),
      mc('Na Italiana, as pretas respondem 3...Bc5 ou 3...Cf6. Quantos anos tem esta abertura, mais ou menos?', ['Uns 10 anos', 'Mais de 400 anos'], 1)
    ] });
}
{
  const GP = P('e4 e5 Nf3 Nc6 Bc4 Bc5'), C3 = P('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6');
  aula({ titulo: 'Giuoco Piano: c3 e d4', icone: '🎹', ilustra: 'predio',
    objetivo: 'Conhecer o Giuoco Piano (3...Bc5) e o plano das brancas de montar o centro com c3 e d4, e a resposta das pretas com ...d5.',
    atividade: 'Partidas começando no Giuoco Piano. Desafio da aula: quem conseguir jogar c3 e d4 (com brancas) ou ...d5 (com pretas) ganha um ponto extra.',
    abertura: 'Giuoco Piano quer dizer "jogo tranquilo" em italiano... mas nem sempre é tranquilo!',
    teoria: [
      passo(GP, 'O **Giuoco Piano**: os dois bispos miram f7 e f2. O plano das brancas: c3 e depois d4, um centro de peões.', { pose: 'apresentando', ilustra: 'predio', setas: [amar('c2', 'c3'), amar('d2', 'd4')] }),
      passo(C3, 'Sua vez: avance o peão branco para d4!', { pose: 'curioso', interativo: { lance: 'd2d4', acerto: 'Centro! O bispo preto de c5 e o peão de e5 são atacados.' } }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4'), 'As pretas trocam no centro e o bispo preto dá xeque. As brancas tapam com o bispo e os bispos se trocam.', { animacao: anima('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4', 'exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2') }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2'), 'Agora o golpe das pretas: ...d5! O peão ataca o centro e o bispo branco ao mesmo tempo.', { setas: [amar('d7', 'd5'), verm('d5', 'e4'), verm('d5', 'c4')] }),
      passo(GP, 'Há também o jeito tranquilo, o **Giuoco Pianissimo**: d3, roque e só depois c3 e d4.', { animacao: anima('e4 e5 Nf3 Nc6 Bc4 Bc5', 'd3 Nf6 O-O d6 c3 O-O') }),
      passo(ini, 'Resumo: no Giuoco Piano, c3 prepara d4; as pretas respondem atacando o centro com ...d5.', { pose: 'aprovando' })
    ],
    exercicios: ex('Giuoco Piano', [
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4', 'Bb4+', 'Jogue o xeque do bispo preto'),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', 'Bd2', 'Tape o xeque com o bispo branco'),
      mc('No Giuoco Piano, para que serve o lance c3?', ['Preparar d4 e um centro forte', 'Atacar o rei preto'], 0),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5', 'd5', 'Avance o peão preto de d e ataque o bispo branco'),
      mc('"Giuoco Piano" quer dizer…', ['Jogo tranquilo', 'Ataque rápido'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3', 'Nce7', 'Defenda o cavalo preto de d5 levando o outro cavalo preto para e7'),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6', 'd3', 'Jogue o lance do Giuoco Pianissimo: o peão branco para d3'),
      mc('Qual lance das pretas forma o Giuoco Piano?', ['3...Bc5', '3...Cf6', '3...a6'], 0),
      mc('Contra o centro c3 e d4, as pretas contra-atacam com…', ['...d5', '...h5'], 0)
    ] });
}
{
  const DC = P('e4 e5 Nf3 Nc6 Bc4 Nf6'), G5 = P('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5');
  aula({ titulo: 'Os Dois Cavalos: o ataque a f7', icone: '🐴', ilustra: 'cavalinho',
    objetivo: 'Conhecer a Defesa dos Dois Cavalos (3...Cf6), o ataque Cg5 contra f7, a defesa com ...d5 e o "Fígado frito".',
    atividade: 'Partidas começando em 1.e4 e5 2.Cf3 Cc6 3.Bc4 Cf6. Quem joga com as pretas precisa lembrar da defesa ...d5 se o cavalo branco for para g5.',
    abertura: 'Dois cavalos pretos, um alvo branco: f7. Quem chega primeiro?',
    teoria: [
      passo(DC, 'A **Defesa dos Dois Cavalos**: 3...Cf6. O cavalo preto ataca o peão de e4.', { pose: 'apresentando', ilustra: 'cavalinho', setas: [verm('f6', 'e4')] }),
      passo(DC, 'As brancas podem atacar f7 com dois: o cavalo branco em g5 e o bispo branco de c4.', { setas: [amar('f3', 'g5'), verm('g5', 'f7'), verm('c4', 'f7')] }),
      passo(G5, 'Sua vez: tape a diagonal do bispo branco com um peão preto!', { pose: 'curioso', interativo: { lance: 'd7d5', acerto: 'O peão tapa o bispo branco e ataca o centro!' } }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5'), 'O lance principal: as brancas capturam e o cavalo preto ataca o bispo branco. As pretas dão um peão para ganhar tempo.', { animacao: anima('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5', 'exd5 Na5 Bb5+ c6') }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5'), 'Cuidado: se o cavalo preto recaptura em d5, vem o **Fígado frito**: o cavalo branco se sacrifica em f7!', { animacao: anima('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', 'Nxd5 Nxf7 Kxf7 Qf3+'), setas: [verm('f3', 'd5')] }),
      passo(ini, 'Resumo: contra Cg5, as pretas jogam ...d5. E nunca deixe f7 com um defensor só!', { pose: 'aprovando' })
    ],
    exercicios: ex('Os Dois Cavalos', [
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6', 'Nxf7', 'Ache o lance forte das brancas'),
      casa(P('e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7'), 'Toque numa casa de onde o cavalo branco atacaria f7', ['g5', 'e5']),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5', 'Bb5+', 'Dê xeque com o bispo branco'),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4', 'd5', 'Ache o garfo de peão das pretas'),
      mc('Na Defesa dos Dois Cavalos, o lance Cg5 ataca…', ['O ponto f7', 'A torre de a8'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+', 'c6', 'Tape o xeque com um peão preto'),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5', 'Nxf7', 'Ache o sacrifício das brancas'),
      mc('No "Fígado frito", as brancas sacrificam o cavalo em…', ['f7', 'h7'], 0),
      mc('Contra 4.Cg5, a defesa principal das pretas é…', ['4...d5', '4...h5'], 0)
    ] });
}
{
  const LE = P('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6'), BS = P('e4 e5 Nf3 Nc6 Bc4 Nd4');
  aula({ titulo: 'Armadilhas da Italiana: Légal e o cavalo em d4', icone: '🪤', ilustra: 'alarme',
    objetivo: 'Conhecer duas armadilhas famosas das partidas abertas: o mate de Légal (com o sacrifício da dama) e o cavalo preto em d4 que pega quem come o peão de e5.',
    atividade: 'Partidas livres. Quem conseguir armar (ou desarmar) uma das armadilhas da aula mostra para a turma no final.',
    abertura: 'Hoje: armadilhas! Para usar... e para não cair.',
    teoria: [
      passo(LE, 'O **mate de Légal** (1750): o bispo preto de g4 parece cravar o cavalo branco. Parece...', { pose: 'apresentando', ilustra: 'alarme', setas: [verm('g4', 'd1')] }),
      passo(LE, 'O cavalo branco sai mesmo assim e deixa a dama branca! Se o bispo preto pega a dama, vem o mate.', { animacao: anima('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', 'Nxe5 Bxd1') }),
      passo(P('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1'), 'Sua vez: comece o mate de Légal com o xeque do bispo branco em f7!', { pose: 'curioso', interativo: { lance: 'c4f7', acerto: 'O rei preto só tem e7, e o cavalo branco dá mate em d5!' } }),
      passo(P('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7'), 'O mate: o cavalo branco salta para d5. Três peças menores contra o rei preto.', { animacao: anima('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7', 'Nd5#') }),
      passo(BS, 'Agora uma armadilha das pretas: o cavalo preto em d4 deixa o peão de e5 sozinho. Se o cavalo branco pega o peão...', { animacao: anima('e4 e5 Nf3 Nc6 Bc4 Nd4', 'Nxe5 Qg5'), setas: [verm('g5', 'g2'), verm('g5', 'e5')] }),
      passo(ini, 'Resumo: peça que parece cravada pode sair; e peão de graça na abertura pode ser isca. Sempre pergunte: por que ele deixou?', { pose: 'aprovando' })
    ],
    exercicios: ex('Armadilhas', [
      J('e4 e5 Nf3 d6 Bc4 Nc6 Nc3 Bg4 h3 Bh5', 'Nxe5', 'Ache o lance das brancas que arma a armadilha de Légal'),
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5', 'Qg5', 'Ache o lance das pretas que ataca dois alvos'),
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1', 'Qxe4+', 'Ache o xeque forte da dama preta'),
      mc('Contra o cavalo preto em d4, o melhor para as brancas é…', ['Não pegar o peão de e5: trocar o cavalo em d4 ou rocar', 'Pegar sempre o peão de e5'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 d6 Bc4 Nc6 Nc3 Bg4 h3 Bh5 Nxe5 Bxd1', 'Bxf7+ Ke7 Nd5#', M2),
      J('e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2', 'Nf3#', M1),
      mc('No mate de Légal, as brancas entregam…', ['A dama', 'A torre'], 0),
      mc('Por que o cavalo branco de f3 podia sair, mesmo "cravado"?', ['Porque perder a dama levava ao mate das pretas', 'Porque a dama era protegida'], 0)
    ] });
}
{
  const SC = P('e4 e5 Nf3 Nc6 d4'), NX = P('e4 e5 Nf3 Nc6 d4 exd4 Nxd4');
  aula({ titulo: 'A Abertura Escocesa', icone: '🏴', ilustra: 'raio',
    objetivo: 'Aprender a Escocesa (3.d4): as brancas abrem o centro logo, trocam o peão de d e jogam com as peças ativas.',
    atividade: 'Partidas começando na Escocesa (1.e4 e5 2.Cf3 Cc6 3.d4 exd4 4.Cxd4). Cada aluno joga uma vez de cada cor.',
    abertura: 'Hoje: uma abertura que vai direto ao centro, a Escocesa!',
    teoria: [
      passo(P('e4 e5 Nf3 Nc6'), 'A **Escocesa**: em vez do bispo, as brancas jogam 3.d4 e atacam o centro na hora.', { pose: 'apresentando', ilustra: 'raio', setas: [amar('d2', 'd4'), verm('d4', 'e5')] }),
      passo(SC, 'As pretas trocam o peão. Agora o peão preto de d4 está no meio do tabuleiro.', { animacao: anima('e4 e5 Nf3 Nc6 d4', 'exd4') }),
      passo(P('e4 e5 Nf3 Nc6 d4 exd4'), 'Sua vez: capture o peão preto de d4 com o cavalo branco!', { pose: 'curioso', interativo: { lance: 'f3d4', acerto: 'O cavalo branco no centro: esta é a Escocesa!' } }),
      passo(NX, 'Os planos: as brancas desenvolvem rápido (Cc3, Be3, Bc4 ou Bd3, roque). As pretas atacam o cavalo branco central: Bc5 ou Cf6.', { setas: [verm('c6', 'd4')], destaques: [{ casas: ['c5', 'f6'], cor: 'azul' }] }),
      passo(NX, 'Uma linha muito jogada: as brancas trocam os cavalos e avançam o peão para e5.', { animacao: anima('e4 e5 Nf3 Nc6 d4 exd4 Nxd4', 'Nf6 Nxc6 bxc6 e5') }),
      passo(ini, 'Resumo: Escocesa é 1.e4 e5 2.Cf3 Cc6 3.d4. O centro abre logo e as peças brigam desde o começo.', { pose: 'aprovando' })
    ],
    exercicios: ex('A Escocesa', [
      J('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6', 'Nxc6', 'Capture o cavalo preto de c6 com o cavalo branco'),
      J('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5', 'Be3', 'Defenda o cavalo branco de d4 com o bispo branco'),
      mc('Na Escocesa, as brancas…', ['Abrem o centro logo no 3º lance, com d4', 'Fazem o roque no 1º lance'], 0),
      J('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4', 'Qxd4', 'Capture o cavalo preto com a dama branca'),
      casa(P('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 d6'), 'Toque na peça preta que ataca o cavalo branco de d4', ['c6'])
    ]),
    avaliacao: [
      J('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4', 'Nc3', 'Leve o cavalo branco de b1 até c3, defendendo o peão de e4'),
      lance(ini, 'Jogue a Escocesa com as brancas: e4, Cf3, d4 e Cxd4 (eu respondo pelas pretas)', U('e4 e5 Nf3 Nc6 d4 exd4 Nxd4')),
      mc('Depois de 3.d4 exd4, com que peça as brancas recapturam na Escocesa?', ['Com o cavalo', 'Com o rei'], 0),
      mc('Qual é esta abertura?', ['Escocesa', 'Italiana', 'Siciliana'], 0, null, { fen: P('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3') })
    ] });
}
{
  const RL = P('e4 e5 Nf3 Nc6 Bb5'), NA = P('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4');
  aula({ titulo: 'A Espanhola (Ruy López)', icone: '🇪🇸', ilustra: 'castelo',
    objetivo: 'Aprender a Espanhola (3.Bb5): a pressão no cavalo preto que defende e5, os lances principais e a armadilha da Arca de Noé.',
    atividade: 'Partidas começando na Espanhola (1.e4 e5 2.Cf3 Cc6 3.Bb5 a6 4.Ba4). Atenção para não cair na Arca de Noé!',
    abertura: 'A abertura preferida dos campeões mundiais: a Espanhola!',
    teoria: [
      passo(P('e4 e5 Nf3 Nc6'), 'A **Espanhola**, ou Ruy López (um padre espanhol de 1561): 3.Bb5.', { pose: 'apresentando', ilustra: 'castelo', animacao: anima('e4 e5 Nf3 Nc6', 'Bb5') }),
      passo(RL, 'O bispo branco ataca o cavalo preto que **defende** o peão de e5. É uma pressão lenta, que dura a partida toda.', { setas: [verm('b5', 'c6'), verm('f3', 'e5')], destaques: [{ casas: ['c6'], cor: 'azul' }] }),
      passo(RL, 'As pretas perguntam ao bispo o que ele quer: ...a6. O bispo branco recua para a4 e mantém a pressão.', { animacao: anima('e4 e5 Nf3 Nc6 Bb5', 'a6 Ba4 Nf6 O-O Be7') }),
      passo(P('e4 e5 Nf3 Nc6'), 'Sua vez: leve o bispo branco até b5!', { pose: 'curioso', interativo: { lance: 'f1b5', acerto: 'A Espanhola!' } }),
      passo(NA, 'A **Arca de Noé**: se a dama branca recaptura em d4, os peões pretos prendem o bispo branco de b3: ...c5 e ...c4.', { animacao: anima('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4', 'Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4') }),
      passo(ini, 'Resumo: Espanhola é 1.e4 e5 2.Cf3 Cc6 3.Bb5. O bispo pressiona o defensor de e5. E cuidado com bispo preso por peões!', { pose: 'aprovando' })
    ],
    exercicios: ex('A Espanhola', [
      J('e4 e5 Nf3 Nc6 Bb5 Nf6', 'O-O', 'Faça o roque com as brancas'),
      J('e4 e5 Nf3 Nc6 Bb5 a6', 'Ba4', 'Recue o bispo branco para a4, sem trocar'),
      J('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4', 'c5', 'Ache o lance das pretas que começa a prender o bispo branco'),
      J('e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Ne7 Nxe5', 'c6', 'Ache o lance forte das pretas'),
      mc('Na Espanhola, o bispo branco de b5 ataca…', ['O cavalo preto que defende o peão de e5', 'O rei preto'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3', 'O-O', 'Faça o roque com as pretas'),
      J('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5', 'c4', 'Feche a armadilha: prenda o bispo branco com o peão preto'),
      mc('A Espanhola também é chamada de…', ['Ruy López', 'Siciliana'], 0),
      lance(ini, 'Jogue a Espanhola com as brancas: e4, Cf3 e Bb5 (eu respondo pelas pretas)', U('e4 e5 Nf3 Nc6 Bb5'))
    ] });
}
{
  const PE = P('e4 e5 Nf3 Nf6'), OP = P('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6');
  aula({ titulo: 'Petrov e Philidor: as defesas sólidas', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Conhecer duas defesas das pretas contra 2.Cf3: a Petrov (2...Cf6) e a Philidor (2...d6), com a armadilha da Petrov e a Partida da Ópera de Morphy.',
    atividade: 'Partidas em que as pretas escolhem: Petrov ou Philidor. Depois da partida, os dois conferem se alguém caiu numa armadilha.',
    abertura: 'Hoje as pretas se defendem... mas com cuidado para não cair em armadilhas!',
    teoria: [
      passo(PE, 'A **Petrov**: as pretas copiam e atacam o peão de e4 com o cavalo: 2...Cf6.', { pose: 'apresentando', ilustra: 'escudo', setas: [verm('f6', 'e4'), verm('f3', 'e5')] }),
      passo(PE, 'Se as brancas pegam em e5, as pretas **não** devem copiar de novo! Olhe a armadilha:', { animacao: anima('e4 e5 Nf3 Nf6', 'Nxe5 Nxe4 Qe2 Nf6 Nc6+'), setas: [verm('e2', 'e8')] }),
      passo(P('e4 e5 Nf3 Nf6 Nxe5'), 'Sua vez: expulse o cavalo branco com o peão preto: avance para d6!', { pose: 'curioso', interativo: { lance: 'd7d6', acerto: 'Primeiro ...d6, depois o cavalo preto pega em e4.' } }),
      passo(P('e4 e5 Nf3 d6'), 'A **Philidor**: 2...d6. Sólida, mas um pouco passiva: o bispo preto de f8 fica fechado.', { setas: [verm('f8', 'e7')] }),
      passo(OP, 'A Partida da Ópera (Morphy, 1858): a dama branca ataca b7 e f7 ao mesmo tempo. Desenvolvimento rápido vence!', { animacao: anima('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6', 'Qb3'), setas: [verm('b3', 'b7'), verm('b3', 'f7')] }),
      passo(ini, 'Resumo: na Petrov, depois de 3.Cxe5, primeiro ...d6. Na Philidor, desenvolva rápido e não troque o bispo à toa.', { pose: 'aprovando' })
    ],
    exercicios: ex('Petrov e Philidor', [
      J('e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6', 'Nc6+', 'Ache o lance das brancas que ganha a dama preta'),
      J('e4 e5 Nf3 Nf6 Nxe5 Nxe4', 'Qe2', 'Leve a dama branca para e2, atacando o cavalo preto'),
      J('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7', 'Qb8+ Nxb8 Rd8#', M2),
      mc('Na Defesa Petrov, as pretas…', ['Jogam 2...Cf6 e atacam o peão de e4', 'Jogam 1...c5'], 0),
      mc('Na Petrov, depois de 3.Cxe5, o lance certo das pretas é…', ['3...d6', '3...Cxe4'], 0)
    ]),
    avaliacao: [
      J('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7', 'Nc3', 'Desenvolva o cavalo branco de b1 para c3'),
      mc('A Philidor é a defesa…', ['2...d6', '2...Cf6'], 0),
      mc('Na Partida da Ópera, Morphy venceu porque…', ['Desenvolveu as peças muito mais rápido', 'Ganhou muitos peões'], 0),
      J('e4 e5 Nf3 Nf6 Nxe5 d6', 'Nf3', 'Recue o cavalo branco para f3')
    ] });
}
{
  aula({ titulo: 'Revisão do 2º bimestre: as partidas abertas', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar a Italiana, o Giuoco Piano, os Dois Cavalos, a Escocesa, a Espanhola, a Petrov e as armadilhas.',
    atividade: 'Torneio relâmpago "temático": em cada rodada, o professor sorteia a abertura (Italiana, Escocesa ou Espanhola) e a partida começa nela.',
    abertura: 'Revisão das partidas abertas e torneio temático!',
    teoria: [
      passo(P('e4 e5 Nf3 Nc6'), 'A partir daqui, três caminhos para as brancas: Bc4 (Italiana), d4 (Escocesa) e Bb5 (Espanhola).', { pose: 'apresentando', setas: [amar('d2', 'd4')], destaques: [{ casas: ['c4', 'b5'], cor: 'amarelo' }] }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5'), 'Os Dois Cavalos: contra Cg5, as pretas jogam ...d5.', { setas: [verm('g5', 'f7'), azul('d7', 'd5')] }),
      passo(P('e4 e5 Nf3 Nc6 Bc4 Bc5 c3'), 'O Giuoco Piano: c3 prepara d4.', { setas: [amar('d2', 'd4')] }),
      passo(ini, 'As armadilhas: Légal (a dama entregue), o cavalo preto em d4, a Petrov (copiar de novo perde a dama) e a Arca de Noé.', { pose: 'atencao', ilustra: 'alarme' }),
      passo(ini, 'Agora, o torneio temático!', { pose: 'aprovando', ilustra: 'trofeu' })
    ],
    exercicios: ex('Revisão', [
      mc('Qual é esta abertura?', ['Italiana', 'Espanhola', 'Escocesa'], 1, null, { fen: P('e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6') }),
      J('e4 e5 Nf3 d6 Bc4 Bg4 Nc3 Nc6 h3 Bh5', 'Nxe5', 'Ache o lance das brancas que arma a armadilha de Légal'),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6', 'Nxf7', 'Ache o lance forte das brancas'),
      J('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', 'Nc3', 'Tape o xeque com o cavalo branco'),
      mc('Qual é esta abertura?', ['Escocesa', 'Petrov', 'Italiana'], 1, null, { fen: P('e4 e5 Nf3 Nf6 Nc3') })
    ]),
    avaliacao: [
      J('e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6', 'Nc6+', 'Ache o lance das brancas que ganha a dama preta'),
      J('e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4', 'd5', 'Ache o garfo de peão das pretas'),
      mc('Na Escocesa, as brancas jogam no 3º lance…', ['d4', 'Bb5', 'Bc4'], 0),
      mc('Na Italiana, o bispo branco mira…', ['f7', 'h7'], 0)
    ] });
}
module.exports = A.concat(require('./7ano-b'));
