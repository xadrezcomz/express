// 9º ano, aulas extras prontas (fora das 32 do ano): finais teóricos a mais.
// Posições conferidas pela tablebase do Lichess (distância exata até o mate / empate).
'use strict';
const { F, passo, cor, mc, lance, casa } = require('./base');

const ex = (instrucao, itens) => ({ instrucao, itens });
const M1 = 'Dê xeque-mate em 1 lance';
const A = [];

{ // Mate de bispo e cavalo
  const INI = F('Kd4 Bd3 Ne4 ke6'), ESC = F('Ke3 Be5 Nd3 kc6');
  A.push({ titulo: 'Mate de bispo e cavalo', icone: '♞', ilustra: 'quebracabeca',
    objetivo: 'Conhecer o mate mais difícil dos básicos: rei, bispo e cavalo contra o rei sozinho, levando o rei preto para o canto da cor do bispo.',
    atividade: 'Duplas: um joga com rei, bispo e cavalo, o outro só com o rei. Começando do centro, quem consegue dar o mate? Troquem os lados e contem os lances (o limite é 50).',
    abertura: 'Hoje é o desafio dos finais básicos: o mate de bispo e cavalo.',
    teoria: [
      passo(INI, 'Rei, bispo e cavalo dão mate no rei sozinho. Mas é o mate básico **mais difícil**: pode levar mais de 30 lances!', { pose: 'apresentando', ilustra: 'quebracabeca' }),
      passo(ESC, 'O segredo: o mate só sai no **canto da cor do bispo**. Este bispo branco anda nas casas escuras: os cantos certos são a1 e h8.', { pose: 'pensativo', destaques: [...cor(['a1', 'h8'], 'verde'), ...cor(['a8', 'h1'], 'vermelho')] }),
      passo(ESC, 'No canto de outra cor o rei preto escapa. Por isso o plano tem três partes: levar o rei preto para a borda, depois para o canto certo, e então dar o mate.', { destaques: cor(['a1', 'h8'], 'amarelo') }),
      passo(F('Kg6 Ne7 Bh4 kh8'), 'O mate no canto: o rei branco segura g7 e h7 de longe, o cavalo branco cobre g8 e o bispo branco dá o xeque.', { pose: 'curioso', interativo: { lance: 'h4f6', acerto: 'Xeque-mate! Bispo, cavalo e rei trabalhando juntos.' } }),
      passo(F('Kc2 Nc3 Ba3 ka1'), 'No outro canto escuro é igual: o bispo branco dá o xeque na diagonal e o cavalo branco e o rei branco fecham as fugas.', { animacao: ['a3b2'] }),
      passo(ESC, 'Resumo: **canto da cor do bispo**, rei branco perto, o cavalo branco tapa as casas da outra cor. E atenção ao limite de 50 lances!', { pose: 'aprovando' })
    ],
    exercicios: ex('Bispo e cavalo', [
      lance(F('Kb3 Nd2 Ba5 ka1'), M1, ['a5c3']),
      lance(F('Kf2 Nf3 Bh3 kh1'), M1, ['h3g2']),
      lance(F('Kc7 Nc6 Ba6 ka8'), M1, ['a6b7']),
      casa(F('Kd3 Bd5 Nf4 ke7'), 'Toque num canto onde as brancas podem dar o mate', ['a8', 'h1'], 'O bispo branco anda em casas claras.'),
      mc('Em qual canto sai o mate de bispo e cavalo?', ['No canto da cor do bispo', 'Em qualquer canto', 'No canto da cor do cavalo'], 0)
    ]),
    avaliacao: [
      lance(F('Kg3 Ne2 Bh5 kh1'), M1, ['h5f3']),
      lance(F('Kb6 Nd7 Ba4 ka8'), M1, ['a4c6']),
      mc('Com o rei preto no centro e jogo perfeito, o mate de bispo e cavalo pode levar…', ['Até 33 lances', 'Sempre 3 lances', 'Mais de 100 lances'], 0)
    ] });
}

{ // Dama contra torre e a fortaleza
  const FORT = F('Kc1 Qd2 kg8 pg7 rf6');
  A.push({ titulo: 'Dama contra torre e a fortaleza', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Ganhar a torre com a dama usando garfo e espeto, e conhecer a fortaleza: uma posição em que o lado mais fraco segura o empate.',
    atividade: 'Duplas: dama e rei contra torre e rei. Quem tem a dama tenta ganhar a torre em até 20 lances; depois testem a fortaleza da torre com o peão.',
    abertura: 'Hoje é dama contra torre: táticas para ganhar e uma fortaleza para empatar.',
    teoria: [
      passo(F('Ka1 Qh1 ke8 rb5'), 'Dama contra torre normalmente vence: a dama dá xeques e procura um **garfo** no rei preto e na torre preta.', { pose: 'apresentando', ilustra: 'garfo' }),
      passo(F('Ka1 Qh1 ke8 rb5'), 'Sua vez: um xeque que ataca também a torre preta!', { pose: 'curioso', interativo: { lance: 'h1c6', acerto: 'Garfo! Xeque no rei preto e ataque na torre preta.' } }),
      passo(F('Ka1 Qc1 ke6 rg8'), 'Outra arma é o **espeto**: o xeque obriga o rei preto a sair e a dama captura a torre preta que estava atrás.', { pose: 'pensativo', ilustra: 'alfinete' }),
      passo(F('Ka1 Qc1 ke6 rg8'), 'Sua vez: ache o espeto!', { interativo: { lance: 'c1c4', acerto: 'Espeto! O rei preto sai e a torre preta cai.' } }),
      passo(FORT, 'Mas cuidado: com um peão a torre preta pode montar uma **fortaleza**. O peão de g7 protege a torre, que fica indo e voltando entre f6 e h6.', { pose: 'pensativo', ilustra: 'castelo', destaques: [...cor(['f6', 'h6'], 'azul'), ...cor(['g7'], 'verde')] }),
      passo(FORT, 'O rei branco não consegue passar da 6ª fileira, e o rei preto fica escondido atrás. É empate!', { destaques: cor(['a6', 'b6', 'c6', 'd6', 'e6', 'f6', 'g6', 'h6'], 'vermelho') }),
      passo(FORT, 'Resumo: dama contra torre se ganha com **garfo** e **espeto**; mas, numa **fortaleza**, até a dama pode não vencer.', { pose: 'aprovando' })
    ],
    exercicios: ex('Dama contra torre', [
      lance(F('Kh1 Qa1 kd8 rg5'), 'Ache o garfo da dama branca', ['a1f6']),
      lance(F('Ka8 Qh8 ke1 rb4'), 'Ache o garfo da dama branca', ['h8c3']),
      lance(F('Kh1 Qf1 kd6 rb8'), 'Ache o espeto da dama branca', ['f1f4']),
      lance(F('Ka8 Qc8 ke3 rg1'), 'Ache o espeto da dama branca', ['c8c5']),
      mc('Na fortaleza do peão em g7 e da torre em f6, o que acontece com jogo certo?', ['Empate', 'As brancas vencem', 'As pretas vencem'], 0)
    ]),
    avaliacao: [
      lance(F('Kh8 Qa8 kd1 rg4'), 'Ache o garfo da dama branca', ['a8f3']),
      lance(F('Kh8 Qf8 kd3 rb1'), 'Ache o espeto da dama branca', ['f8f5']),
      mc('O que é uma fortaleza?', ['Uma posição em que o lado mais fraco segura o empate', 'Um roque grande', 'Um ataque com a dama e a torre juntas'], 0)
    ] });
}
module.exports = A;
