// 4º ano (9 e 10 anos): o ano dos finais. 32 aulas, 4 bimestres de 8. Base: currículo de referência
// "Xadrez do Básico ao Primeiro Torneio" (finais: peão passado, regra do quadrado, oposição, promoção,
// zugzwang, rei ativo, dama contra peão).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida, com a atividade
// prática da aula. A aula 1 é uma revisão geral, porque todo ano chegam alunos novos.
//
// Os finais de rei e peão contra rei são conferidos pela tabela exata de ferramentas/finais.js: em cada
// exercício, só UM lance mantém a vitória (ou o empate, para quem defende).
'use strict';
const { F, depoisDe, raios, passo, cor, mc, mcEstado, casa, casaPeca, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const VENCE = 'Jogue o único lance que vence', EMPATA = 'Jogue o único lance que empata';
// as casas de um quadrado (colunas c1..c2, fileiras f1..f2)
const quadrado = (c1, c2, f1, f2) => { const o = []; for (let c = c1; c <= c2; c++) for (let f = f1; f <= f2; f++) o.push('abcdefgh'[c] + f); return o; };

// ================================================================ 1º BIMESTRE: revisão e o peão que vira dama
{
  const R = F('Kh2 kb8 Rd4 Bf1'), N = F('Kh2 kb8 Ne4'), MT = F('Kc6 ka8 Qb3'), AF = F('Kc6 ka8 Qb5', 'b');
  aula({ titulo: 'Revisão geral: as peças e as regras', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate e o afogamento.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances especiais quando aparecerem.',
    abertura: 'Bem-vindos ao 4º ano! Este é o ano dos finais, mas antes a gente relembra tudo.',
    teoria: [
      passo(ini, 'Bem-vindos ao 4º ano, o ano dos **finais**! Antes, vamos relembrar tudo do começo.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(R, 'A torre branca anda reto e o bispo branco anda na diagonal, quantas casas quiser.', { setas: [...raios(R, 'd4', 'verde'), ...raios(R, 'f1', 'verde')] }),
      passo(N, 'O cavalo branco anda em L e pode pular as outras peças.', { destaques: cor(['c3', 'c5', 'd2', 'd6', 'f2', 'f6', 'g3', 'g5'], 'verde') }),
      passo(ini, 'O peão anda para a frente e captura na diagonal. Quando chega ao fim do tabuleiro, **vira outra peça**: a promoção!', { pose: 'atencao' }),
      passo(MT, 'Xeque-mate: o rei está atacado e não tem como escapar. Sua vez: dê o mate com a dama branca!', { pose: 'curioso', interativo: { lance: 'b3b7', acerto: 'Xeque-mate!' } }),
      passo(AF, 'Cuidado: o rei preto não está em xeque, mas não tem nenhum lance. Isso é **afogamento**, e é empate!', { pose: 'surpreso', destaques: cor(['a7', 'b7', 'b8'], 'vermelho') }),
      passo(ini, 'Neste ano a gente aprende a **ganhar os finais**: transformar um peão em dama e dar mate sem afogar.', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      casaPeca(F('Kh1 kb8 Nd4'), 'Toque numa casa onde o cavalo pode ir', 'd4'),
      casaPeca(F('Kh1 kb7 Rc5'), 'Toque numa casa onde a torre pode ir', 'c5'),
      mcEstado(F('Kh1 kh8 Qf7', 'b'), XMA, EST3),
      lance(F('Kc3 kc1 Qe7'), M1, ['e7e1']),
      mcEstado(F('Kb6 ka8 Rd8', 'b'), XMA, EST3)
    ]),
    avaliacao: [
      lance(F('Kc7 ka7 Qd3'), M1, ['d3a3']),
      mcEstado(F('Kg6 kh8 Qd4', 'b'), XMA, EST3),
      lance(F('Ke6 ke8 Rg2'), M1, ['g2g8']),
      mc('O que acontece quando o peão chega à última fileira?', ['Vira dama, torre, bispo ou cavalo', 'Volta para o começo'], 0)
    ] });
}
{
  const C1 = F('Ka1 ke5 Qd3'), C2 = F('Kc1 kh7 Qf6'), ST = F('Ka3 ka1 Qc7');
  aula({ titulo: 'Mate com dama: a técnica da caixa', icone: '📦', ilustra: 'castelo',
    objetivo: 'Dar mate com rei e dama contra rei, apertando a caixa sem afogar.',
    atividade: 'Treino em duplas: um aluno tem rei e dama, o outro só o rei. Quem tem a dama precisa dar mate em até 10 lances. Depois troca.',
    abertura: 'Rei e dama contra rei sozinho: vamos aprender a ganhar sempre, sem afogar!',
    teoria: [
      passo(C1, 'A dama branca fica a um **pulo de cavalo** do rei preto. Assim ele fica preso numa **caixa**.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['d3'], 'amarelo') }),
      passo(C1, 'O rei preto não pode passar pela coluna d nem pela 3ª fileira. A caixa vai encolhendo a cada lance.', { setas: [...raios(C1, 'd3', 'verde')] }),
      passo(C2, 'Com o rei preto na beira, a dama para e o **rei branco vem ajudar**.', { pose: 'pensativo', destaques: cor(['f6'], 'amarelo') }),
      passo(ST, '**Cuidado!** Aqui a dama branca não pode ir para b6 nem c2: o rei preto ficaria sem lances e seria **afogamento**.', { pose: 'atencao', destaques: cor(['b6', 'c2'], 'vermelho') }),
      passo(ST, 'Sua vez: dê o xeque-mate com a dama branca!', { pose: 'curioso', interativo: { lance: 'c7c1', acerto: 'Xeque-mate sem afogar!' } }),
      passo(ini, 'Resumo: caixa com a dama, rei branco vem ajudar, e antes de cada lance pergunte: **ele ainda tem lance?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate com dama', [
      lance(F('Kc4 ka3 Qb6'), M1, ['b6b3']),
      lance(F('Kf1 kh2 Qf3'), M1, ['f3g2']),
      mc('Qual lance da dama branca afoga o rei preto?', ['Dama para f5', 'Dama para h5'], 0, 'Com a dama em f5 o rei preto não tem lance e não está em xeque: empate!', { fen: F('Kf8 kh8 Qc5') }),
      lance(F('Ke4 kh5 Qa6'), M2, ['e4f4', 'h5h4', 'a6h6']),
      mc('Na técnica da caixa, a dama fica a que distância do rei preto?', ['A um pulo de cavalo', 'Colada no rei'], 0)
    ]),
    avaliacao: [
      lance(F('Ka5 ka8 Qh5'), M2, ['a5b6', 'a8b8', 'h5e8']),
      lance(F('Ke3 kh3 Qe2'), M2, ['e3f4', 'h3h4', 'e2h2']),
      mcEstado(F('Kb6 ka8 Qc7', 'b'), XMA, EST3),
      mc('Antes de cada lance, no mate com dama, você pergunta…', ['O rei preto ainda tem lance?', 'Quantas peças eu tenho?'], 0)
    ] });
}
{
  const T1 = F('Kd6 kd8 Rh1', 'b'), T2 = F('Ke6 ke8 Rg2');
  aula({ titulo: 'Mate com torre: corte e oposição', icone: '🏰', ilustra: 'escada',
    objetivo: 'Dar mate com rei e torre contra rei: a torre corta o rei, os reis ficam frente a frente e a torre dá o mate.',
    atividade: 'Treino em duplas com rei e torre contra rei: quem tem a torre precisa dar mate em até 20 lances. Depois troca.',
    abertura: 'Agora com a torre: ela é mais fraca que a dama, então o rei branco trabalha mais!',
    teoria: [
      passo(T2, 'A torre sozinha não dá mate: ela **corta** o rei preto e o rei branco chega perto.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(T2, 'Os reis estão **frente a frente**, com uma casa entre eles. Agora o xeque da torre é mate!', { destaques: cor(['e6', 'e8'], 'amarelo') }),
      passo(T2, 'Sua vez: dê o xeque-mate com a torre branca!', { pose: 'curioso', interativo: { lance: 'g2g8', acerto: 'Xeque-mate!' } }),
      passo(T1, 'Se o rei preto foge para o lado, o rei branco **segue** e espera o momento do xeque.', { pose: 'pensativo', animacao: ['d8e8'] }),
      passo(ini, 'Às vezes a torre faz um **lance de espera**, só para o rei preto ter que se mexer.', { pose: 'atencao' }),
      passo(ini, 'Resumo: torre corta, rei branco chega em frente ao rei preto, torre dá o mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate com torre', [
      lance(F('Kf7 kh7 Re4'), M1, ['e4h4']),
      lance(F('Kd3 kd1 Ra6'), M1, ['a6a1']),
      lance(F('Kf5 kh5 Rf7'), M1, ['f7h7']),
      lance(F('Kf5 kh8 Rd4'), M2, ['f5g6', 'h8g8', 'd4d8']),
      mc('Para a torre dar mate, onde fica o rei branco?', ['Em frente ao rei preto, com uma casa entre eles', 'Longe, no outro canto'], 0)
    ]),
    avaliacao: [
      lance(F('Kf4 kh4 Ra1'), M1, ['a1h1']),
      lance(F('Kc4 ka2 Rg1'), M2, ['c4c3', 'a2a3', 'g1a1']),
      lance(F('Kd6 ka6 Rc7'), M2, ['d6c5', 'a6a5', 'c7a7']),
      mc('Por que é mais difícil dar mate com a torre do que com a dama?', ['A torre não anda na diagonal, então o rei branco precisa ajudar mais', 'Porque a torre vale mais'], 0)
    ] });
}
{
  const P = F('Kg1 kg8 Pb4 Pf4 Pg3 pf6 pg6 ph6'), P2 = F('Kg1 kg8 Pc5 Pg2 pg7 ph7');
  aula({ titulo: 'O peão passado', icone: '🏃', ilustra: 'foguete',
    objetivo: 'Reconhecer o peão passado (sem peões adversários na frente nem nas colunas do lado) e empurrá-lo.',
    atividade: 'Partidas que começam só com reis e peões (cada lado com 5 peões). Quem criar um peão passado ganha um ponto extra.',
    abertura: 'Um peão que ninguém consegue parar: o peão passado!',
    teoria: [
      passo(P, 'Um **peão passado** não tem peão adversário na frente dele, nem nas colunas do lado.', { pose: 'apresentando', ilustra: 'foguete' }),
      passo(P, 'O peão branco de b4 é passado: nas colunas a, b e c não há peão preto para pará-lo.', { destaques: cor(['b4'], 'verde') }),
      passo(P, 'Os peões brancos de f4 e g3 não são passados: os peões pretos estão na frente.', { destaques: cor(['f4', 'g3'], 'vermelho') }),
      passo(P2, 'Sua vez: avance o peão passado branco! Peão passado bom é peão que anda.', { pose: 'curioso', interativo: { lance: 'c5c6', acerto: 'Rumo à promoção!' } }),
      passo(ini, 'No final, cada peão passado é como uma **dama escondida**. Os dois reis correm para ele!', { pose: 'atencao' }),
      passo(ini, 'Resumo: tem peão passado? Empurre! O adversário tem? Pare com o rei!', { pose: 'aprovando' })
    ],
    exercicios: ex('Peões passados', [
      casa(F('Kg1 kg8 Pa3 Pe4 Pg2 pd6 pf7 pg7'), 'Toque no peão branco passado', ['a3']),
      casa(F('Kh1 kh8 Pb2 Pd5 Ph2 pa7 pb7 ph7'), 'Toque no peão branco passado', ['d5']),
      mc('O peão branco de e4 é passado?', ['Não: o peão preto de d6 pode capturá-lo quando ele avançar', 'Sim'], 0, null, { fen: F('Kg1 kg8 Pe4 Pg2 pd6 pg7') }),
      lance(F('Kh1 kb8 Pf5 Pa2 pa7'), 'Avance o peão passado branco', ['f5f6']),
      casa(F('Kg1 kg8 Pc4 Pf2 Pg2 pc5 pe6 pg7'), 'Toque no peão branco passado', ['f2'])
    ]),
    avaliacao: [
      casa(F('Kh2 kh7 Pa4 Pc4 Ph3 pb6 pg6'), 'Toque no peão branco passado', ['h3']),
      lance(F('Kg2 kd8 Pb5 Pg3 pg6'), 'Avance o peão passado branco', ['b5b6']),
      mc('Qual destes peões brancos é passado?', ['O peão de a5', 'O peão de e4'], 0, null, { fen: F('Kh1 kh8 Pa5 Pe4 pd5 ph7') }),
      mc('Quando o adversário tem um peão passado, o que o seu rei faz?', ['Vai para a frente dele, para pará-lo', 'Foge para o canto'], 0)
    ] });
}
{
  const Q = F('Ka1 kh5 Pc4', 'b'), Q2 = F('Ka1 kh6 Pc4', 'b');
  aula({ titulo: 'A regra do quadrado', icone: '⬛', ilustra: 'corrida',
    objetivo: 'Saber, sem contar lance por lance, se o rei alcança um peão passado: basta ver se ele entra no quadrado do peão.',
    atividade: 'Corridas em duplas: um rei contra um peão em várias posições. Antes de jogar, o aluno diz se o rei alcança ou não, usando o quadrado.',
    abertura: 'O rei alcança o peão? Um truque mágico responde na hora: o quadrado!',
    teoria: [
      passo(Q, 'O peão branco quer chegar a c8. Desenhe um **quadrado** do peão até a última fileira.', { pose: 'apresentando', ilustra: 'corrida', destaques: cor(quadrado(2, 6, 4, 8), 'verde') }),
      passo(Q, 'Se o rei preto consegue **entrar no quadrado**, ele alcança o peão. Daqui, ele entra em g5 ou g6!', { destaques: cor(quadrado(2, 6, 4, 8), 'verde'), setas: [{ de: 'h5', para: 'g6', cor: 'azul' }] }),
      passo(Q2, 'Com o rei preto mais longe, em h6, e o peão andando, o quadrado fica **menor**. Ele não chega!', { pose: 'atencao', destaques: cor(quadrado(2, 6, 4, 8), 'verde') }),
      passo(F('Kc5 ke8 pg4'), 'Agora o rei branco precisa parar o peão preto. Sua vez: entre no quadrado com o rei branco!', { pose: 'curioso', interativo: { lance: 'c5d4', acerto: 'Dentro do quadrado: o peão será capturado!' } }),
      passo(ini, 'Cuidado: o quadrado diminui quando o peão anda. E se o peão está na fileira inicial, conte do lance duplo!', { pose: 'atencao' }),
      passo(ini, 'Resumo: desenhe o quadrado do peão. O rei entra? Alcança. Não entra? O peão vira dama!', { pose: 'aprovando' })
    ],
    exercicios: ex('O quadrado', [
      lance(F('Kg4 kd8 pd3'), EMPATA, ['g4f3']),
      lance(F('Kh1 kc8 Ph4'), VENCE, ['h4h5']),
      lance(F('Kg5 kf8 pc4'), EMPATA, ['g5f4']),
      mc('Brancas jogam. O rei preto alcança o peão branco?', ['Não: o peão avança e o quadrado fica pequeno demais', 'Sim'], 0, null, { fen: F('Kh1 kc8 Pg5') }),
      lance(F('Ke5 ke1 pa4'), EMPATA, ['e5d4'])
    ]),
    avaliacao: [
      lance(F('Kb3 kc8 Pg5'), VENCE, ['g5g6']),
      lance(F('Kh6 kc1 pe5'), EMPATA, ['h6g5']),
      lance(F('Ke6 ke2 pa5'), EMPATA, ['e6d5']),
      mc('O peão avançou uma casa. O quadrado dele…', ['Fica menor', 'Fica maior'], 0)
    ] });
}
{
  const E = F('Ke4 kd7 Pd4');
  aula({ titulo: 'O rei escolta o peão', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Usar o rei na frente do peão para abrir o caminho até a promoção.',
    atividade: 'Partidas de rei e peão contra rei, começando de posições sorteadas. Quem tem o peão tenta promover; o outro tenta capturar ou bloquear.',
    abertura: 'O peão sozinho é fraco. Com o rei como guarda-costas, ele chega lá!',
    teoria: [
      passo(E, 'O peão branco sozinho seria parado pelo rei preto. Quem abre o caminho é o **rei branco**.', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(E, 'Regra de ouro: o rei vai **na frente** do peão, não atrás dele.', { destaques: cor(['d5'], 'verde'), setas: [{ de: 'e4', para: 'd5', cor: 'amarelo' }] }),
      passo(E, 'Sua vez: leve o rei branco para a frente do peão!', { pose: 'curioso', interativo: { lance: 'e4d5', acerto: 'O rei abre o caminho!' } }),
      passo(ini, 'Com o rei na frente, ele empurra o rei preto para o lado, e o peão anda atrás, protegido.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: no final de rei e peão, **o rei vai na frente**. O peão espera a sua vez.', { pose: 'aprovando' })
    ],
    exercicios: ex('Escolta', [
      lance(F('Kd4 kc7 Pc4'), VENCE, ['d4c5']),
      lance(F('Ke4 kf7 Pf4'), VENCE, ['e4f5']),
      lance(F('Kg3 kf6 Pf3'), VENCE, ['g3f4']),
      mc('Onde o rei branco deve ficar para ajudar o peão?', ['Na frente do peão', 'Atrás do peão'], 0),
      lance(F('Kf5 ke8 Pd6'), VENCE, ['f5e6'])
    ]),
    avaliacao: [
      lance(F('Kb2 ke3 Pd3'), VENCE, ['b2c3']),
      lance(F('Kd5 ka6 Pb6'), VENCE, ['d5c6']),
      lance(F('Ke6 kf8 Pg5'), VENCE, ['e6f6']),
      mc('Por que o peão branco não deve correr sozinho?', ['O rei preto o captura no caminho', 'Peão não pode andar sozinho'], 0)
    ] });
}
{
  const S = F('Kf6 kh7 Pf7'), N = F('Kh2 kf7 Pd7 qb7');
  aula({ titulo: 'Promoção: dama ou outra peça?', icone: '👑', ilustra: 'coroa',
    objetivo: 'Escolher a peça da promoção: quase sempre a dama, mas às vezes a torre (para não afogar) ou o cavalo (para dar garfo).',
    atividade: 'Partidas que começam com peões na 6ª fileira. Antes de promover, o aluno confere: a dama afoga? O cavalo dá garfo?',
    abertura: 'O peão chegou ao fim. Dama, sempre? Quase sempre!',
    teoria: [
      passo(S, 'O peão branco vai promover. Mas atenção: se virar **dama** em f8, o rei preto fica sem lance. **Afogamento!**', { pose: 'atencao', ilustra: 'coroa', destaques: cor(['g8', 'h8', 'h6', 'g6', 'g7'], 'vermelho') }),
      passo(S, 'Com uma **torre** em f8, o rei preto ainda pode ir para h6, e depois vem o mate. Sua vez: promova a torre branca!', { pose: 'curioso', interativo: { lance: 'f7f8r', acerto: 'Sem afogar!' } }),
      passo(N, 'Aqui, o **cavalo** em d8 dá xeque e ataca a dama preta ao mesmo tempo: um garfo!', { pose: 'surpreso', setas: [verm('d8', 'f7'), verm('d8', 'b7')] }),
      passo(N, 'Sua vez: promova o peão branco a cavalo e ganhe a dama preta!', { pose: 'curioso', interativo: { lance: 'd7d8n', acerto: 'Garfo na promoção!' } }),
      passo(ini, 'Resumo: promova a dama, mas antes confira: **afoga?** Então torre. **Garfo de cavalo?** Então cavalo!', { pose: 'aprovando' })
    ],
    exercicios: ex('Promoção certa', [
      lance(F('Kg4 kh6 Pg7'), 'Promova o peão branco sem afogar o rei preto', ['g7g8r']),
      lance(F('Kb1 kc7 Pe7 qg7'), 'Promova o peão branco e ganhe a dama preta', ['e7e8n']),
      mc('Por que o peão branco não deve virar dama aqui?', ['O rei preto fica afogado: empate', 'Porque a dama não pode ir para a última fileira'], 0, null, { fen: F('Kh5 kh7 Pf7') }),
      lance(F('Ka4 ka6 Pb7'), 'Promova o peão branco sem afogar o rei preto', ['b7b8r']),
      mc('Na promoção, a peça mais escolhida é…', ['A dama', 'O bispo'], 0)
    ]),
    avaliacao: [
      lance(F('Kh4 kh6 Pg7'), 'Promova o peão branco sem afogar o rei preto', ['g7g8r']),
      mc('O peão pode virar rei?', ['Não: dama, torre, bispo ou cavalo', 'Sim'], 0),
      mc('Quando vale a pena promover um cavalo?', ['Quando ele dá um garfo ou um mate', 'Nunca'], 0),
      lance(F('Kf2 kh7 Pf7 qe6 pf3'), 'Promova o peão branco e ganhe a dama preta', ['f7f8n'])
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 1º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar mate com dama e torre, peão passado, quadrado e escolta, e jogar o torneio do bimestre.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço). Nas partidas que chegarem ao final, o professor pergunta: o rei alcança o peão?',
    abertura: 'Revisão rápida e depois: torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: mate com **dama** e com **torre**, **peão passado**, **quadrado** e **rei na frente do peão**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(F('Kc3 kc6 Pb3'), 'Lembra? O rei branco vai na frente do peão. Sua vez: ache o lance que vence!', { pose: 'curioso', interativo: { lance: 'c3c4', acerto: 'Rei na frente!' } }),
      passo(ini, 'Resumo: no final, o rei vira uma peça de ataque. Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      lance(F('Kc4 ka5 Qh7'), M1, ['h7a7']),
      lance(F('Kc3 ka3 Rd1'), M1, ['d1a1']),
      lance(F('Kg1 kg8 Pb4'), VENCE, ['b4b5']),
      lance(F('Kc3 kg1 pg6'), EMPATA, ['c3d4']),
      lance(F('Ke4 kh8 Pc5'), 'Avance o peão passado branco', ['c5c6'])
    ]),
    avaliacao: [
      lance(F('Kd3 kc1 Qh8'), M1, ['h8a1']),
      lance(F('Kc1 ka5 Pe5'), VENCE, ['e5e6']),
      lance(F('Kh6 kh3 pd5'), EMPATA, ['h6g5']),
      lance(F('Kf6 kh8 Pg6 Rb1'), M1, ['b1b8'])
    ] });
}

module.exports = [...A, ...require('./4ano-b')];
