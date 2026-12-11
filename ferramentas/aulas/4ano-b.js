// 4º ano, 2º bimestre (aulas 9 a 16): oposição, casas-chave, peão de torre e zugzwang.
// Os resultados de rei e peão contra rei vêm da tabela exata (ferramentas/finais.js).
'use strict';
const { F, depoisDe, raios, passo, cor, mc, casa, lance, falha } = require('./base');
const { kpk } = require('../finais');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const VENCE = 'Ache o único lance que vence', EMPATA = 'Ache o único lance que empata';
// "quem ganha?" com a resposta tirada da tabela exata
const RES = ['As brancas vencem', 'Empate'];
function quem(spec, vez, pergunta, explicacao) {
  const fen = F(spec, vez), r = kpk(fen);
  if (r !== 'vence' && r !== 'empate') falha('não é rei e peão contra rei: ' + spec);
  const branco = /P/.test(spec);
  const certa = branco ? (r === 'vence' ? 0 : 1) : (r === 'vence' ? 2 : 1);
  const opcoes = branco ? RES : [...RES, 'As pretas vencem'];
  return mc(pergunta || ((vez === 'w' ? 'Brancas' : 'Pretas') + ' jogam. Qual é o resultado?'), opcoes, certa, explicacao, { fen });
}

// ================================================================ 2º BIMESTRE: oposição, casas-chave e zugzwang
{
  const O = F('Ke5 ke7 Pe4'), OB = F('Ke5 ke7 Pe4', 'b');
  aula({ titulo: 'A oposição', icone: '🧍', ilustra: 'aperto',
    objetivo: 'Entender a oposição: reis frente a frente, com uma casa entre eles. Quem precisa mexer cede o caminho.',
    atividade: 'Jogo da oposição em duplas: só os dois reis e um peão. Quem conseguir ficar com a oposição três vezes seguidas ganha a rodada.',
    abertura: 'Dois reis frente a frente: quem pisca primeiro perde!',
    teoria: [
      passo(O, 'Os reis estão **frente a frente**, com uma casa entre eles. Isso é a **oposição**.', { pose: 'apresentando', ilustra: 'aperto', destaques: cor(['e5', 'e7'], 'amarelo'), setas: [] }),
      passo(O, 'Os reis não podem encostar. Então quem **precisa jogar** tem que sair da frente!', { destaques: cor(['d6', 'e6', 'f6'], 'vermelho') }),
      passo(O, 'Se as brancas jogam, o rei preto mantém a oposição e é **empate**.', { pose: 'pensativo' }),
      passo(OB, 'Se as pretas jogam, o rei preto tem que ceder, e o rei branco avança: **as brancas vencem**!', { pose: 'surpreso', animacao: ['e7d7', 'e5f6'] }),
      passo(F('Kg4 kf6 Pf3'), 'Sua vez: ganhe a oposição com o rei branco!', { pose: 'curioso', interativo: { lance: 'g4f4', acerto: 'Oposição sua!' } }),
      passo(ini, 'Resumo: reis frente a frente, uma casa no meio. Quem **não** precisa jogar está com a oposição.', { pose: 'aprovando' })
    ],
    exercicios: ex('Oposição', [
      lance(F('Kd3 kd6 Pe3'), VENCE, ['d3d4']),
      lance(F('Kf4 kg6 Pg3'), VENCE, ['f4g4']),
      quem('Kf5 kf7 Pe4', 'w'),
      lance(F('Kd4 kc6 Pc3'), VENCE, ['d4c4']),
      mc('Quem está com a oposição?', ['Quem NÃO precisa jogar', 'Quem precisa jogar'], 0)
    ]),
    avaliacao: [
      lance(F('Kb5 kc7 Pc4'), VENCE, ['b5c5']),
      quem('Kd4 kd6 Pd3', 'b'),
      lance(F('Ka3 kb6 Pc3'), VENCE, ['a3b4']),
      mc('Na oposição, quantas casas ficam entre os dois reis?', ['Uma', 'Nenhuma'], 0)
    ] });
}
{
  const K = F('Kc4 ke7 Pe4');
  aula({ titulo: 'As casas-chave', icone: '🔑', ilustra: 'mapa',
    objetivo: 'Conhecer as casas-chave do peão: se o rei do lado do peão chega numa delas, ele vence, não importa quem joga.',
    atividade: 'Corrida das casas-chave: com rei e peão contra rei, o aluno do peão marca as casas-chave antes de começar e tenta chegar numa delas.',
    abertura: 'Toda vitória tem uma chave. No final de peão, ela fica duas casas na frente do peão!',
    teoria: [
      passo(K, 'As **casas-chave** do peão de e4 são d6, e6 e f6: **duas fileiras na frente** do peão.', { pose: 'apresentando', ilustra: 'mapa', destaques: cor(['d6', 'e6', 'f6'], 'verde') }),
      passo(K, 'Se o rei branco chegar numa casa-chave, o peão promove, jogue quem jogar.', { destaques: cor(['d6', 'e6', 'f6'], 'verde') }),
      passo(K, 'O rei branco corre para lá, e o rei preto tenta ficar na frente para impedir.', { pose: 'pensativo', destaques: cor(['d6', 'e6', 'f6'], 'verde'), setas: [{ de: 'c4', para: 'd5', cor: 'amarelo' }] }),
      passo(F('Kd4 ke7 Pf4'), 'Sua vez: as casas-chave do peão branco são e6, f6 e g6. Ache o lance que vence!', { pose: 'curioso', destaques: cor(['e6', 'f6', 'g6'], 'verde'), interativo: { lance: 'd4e5', acerto: 'Rumo à chave!' } }),
      passo(ini, 'Resumo: ache as casas-chave (duas na frente do peão) e leve o seu rei até uma delas!', { pose: 'aprovando' })
    ],
    exercicios: ex('Casas-chave', [
      casa(F('Kc2 kh8 Pd4'), 'Toque numa casa-chave do peão branco', ['c6', 'd6', 'e6']),
      casa(F('Kb1 kh7 Pf3'), 'Toque numa casa-chave do peão branco', ['e5', 'f5', 'g5']),
      lance(F('Kg3 kf6 Pe3'), VENCE, ['g3f4']),
      lance(F('Kd4 kc7 Pb4'), VENCE, ['d4c5']),
      mc('O rei branco já está numa casa-chave. As brancas vencem…', ['Jogue quem jogar', 'Só se for a vez das brancas'], 0)
    ]),
    avaliacao: [
      casa(F('Ka1 ka8 Pc3'), 'Toque numa casa-chave do peão branco', ['b5', 'c5', 'd5']),
      lance(F('Kc4 ke5 Pd5'), VENCE, ['c4c5']),
      lance(F('Ke3 kf6 Pg3'), VENCE, ['e3f4']),
      mc('As casas-chave de um peão em d4 ficam em…', ['c6, d6 e e6', 'c5, d5 e e5'], 0)
    ] });
}
{
  const D = F('Kd3 ke5 pd5');
  const LD = ['d3e3', 'e5f5', 'e3f3', 'd5d4', 'f3e2', 'f5e4', 'e2d2', 'd4d3', 'd2d1', 'e4e3', 'd1e1', 'd3d2', 'e1d1', 'e3d3'], DF = depoisDe(LD, D), DE = F('Kc3 ke5 pd5', 'b');
  aula({ titulo: 'Defendendo: o rei na frente do peão', icone: '🧱', ilustra: 'muro',
    objetivo: 'Empatar o final de rei e peão contra rei: o rei fica na frente do peão e pega a oposição.',
    atividade: 'Partidas de rei contra rei e peão, trocando os papéis: cada aluno defende 3 vezes e ataca 3 vezes. Quem empatar mais como defensor ganha.',
    abertura: 'Do outro lado: o seu rei sozinho contra rei e peão. Dá para empatar!',
    teoria: [
      passo(D, 'Agora as brancas **defendem**: as pretas têm um peão a mais e querem fazer dama em d1. Para empatar, o rei branco precisa ficar **na frente** do peão preto, no caminho dele.', { pose: 'apresentando', ilustra: 'muro', destaques: cor(['d4', 'd3', 'd2', 'd1'], 'azul') }),
      passo(D, 'E usar a **oposição**: o rei branco fica de frente para o rei preto, com **uma casa** entre os dois. Assim o rei preto não consegue passar para a frente do peão.', { pose: 'pensativo', destaques: [...cor(['e3'], 'amarelo'), ...cor(['e4'], 'azul')] }),
      passo(D, 'Sua vez: pegue a oposição com o rei branco e segure o empate!', { pose: 'curioso', interativo: { lance: 'd3e3', acerto: 'Oposição! O rei preto não passa.' } }),
      passo(D, 'Veja a defesa inteira. A cada passo do rei preto, o rei branco volta a ficar de frente para ele ou na frente do peão. O peão avança, mas o rei branco nunca sai do caminho.', { animacao: LD }),
      passo(DF, 'No fim, o rei branco foi empurrado até a última fileira, mas está na frente do peão. Agora o rei branco não tem nenhum lance e não está em xeque: é **afogamento**, empate!', { pose: 'surpreso', destaques: cor(['d1'], 'azul') }),
      passo(DE, 'O erro que perde: sair da frente do peão. Se o rei branco for para c3 (ou c2, ou e2), o rei preto avança para e4, chega à frente do peão, e o peão vira dama.', { pose: 'atencao', destaques: [...cor(['c3'], 'vermelho'), ...cor(['e4'], 'amarelo')] }),
      passo(ini, 'Resumo: quem defende fica **na frente** do peão e pega a **oposição** sempre que o rei dele chegar perto. Mesmo empurrado até a última fileira, o rei na frente do peão empata.', { pose: 'aprovando' })
    ],
    exercicios: ex('Defenda', [
      lance(F('Ke3 kd5 pc5'), EMPATA, ['e3d3']),
      lance(F('Ke4 kd6 pc6'), EMPATA, ['e4d4']),
      lance(F('Kg4 kh6 pg6'), EMPATA, ['g4h4']),
      mc('Para empatar, o rei branco fica…', ['Na frente do peão preto', 'Atrás do peão preto'], 0),
      lance(F('Kc2 kd4 pe4'), EMPATA, ['c2d2'])
    ]),
    avaliacao: [
      lance(F('Ke3 kf5 pe5'), EMPATA, ['e3f3']),
      lance(F('Kd1 ke3 pf3'), EMPATA, ['d1e1']),
      lance(F('Kd4 ke6 pd6'), EMPATA, ['d4e4']),
      quem('Ke1 ke3 pe2', 'w', 'Brancas jogam. Qual é o resultado?', 'O rei branco está na frente do peão, mas não tem lance: as brancas estão afogadas!')
    ] });
}
{
  const T = F('Kb5 kb7 Pa5'), T2 = F('Kc3 kg3 pa2');
  aula({ titulo: 'O peão de torre', icone: '🗼', ilustra: 'castelo',
    objetivo: 'Saber que o peão da coluna a ou h quase sempre empata se o rei defensor chegar no canto.',
    atividade: 'Partidas de rei e peão de torre contra rei. Quem defende tenta chegar no canto; quem ataca tenta impedir que o rei chegue.',
    abertura: 'O peão de torre é o peão mais teimoso: muitas vezes ele não consegue vencer!',
    teoria: [
      passo(T, 'Com o peão na coluna a, o rei branco não consegue empurrar o rei preto **para o lado**: não existe lado!', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['a8'], 'azul') }),
      passo(T, 'O rei preto fica no canto (a8, b8, b7). Ou o peão é capturado, ou o rei preto fica afogado: **empate**!', { pose: 'pensativo', destaques: cor(['a8', 'b8', 'b7'], 'azul') }),
      passo(T2, 'Sua vez: o rei branco defende. Leve-o para o canto e segure o empate!', { pose: 'curioso', interativo: { lance: 'c3b2', acerto: 'No canto, o empate é garantido!' } }),
      passo(ini, 'Quem tem o peão de torre só vence se mantiver o rei inimigo **longe do canto**.', { pose: 'atencao' }),
      passo(ini, 'Resumo: peão de torre? Quem defende corre para o canto. Quem ataca tenta trancar o rei dele longe.', { pose: 'aprovando' })
    ],
    exercicios: ex('Peão de torre', [
      quem('Kb6 kb8 Pa6', 'w'),
      lance(F('Kd4 kh1 pa3'), EMPATA, ['d4c3']),
      lance(F('Kf2 kg8 ph2'), EMPATA, ['f2g2']),
      mc('Onde o rei que defende o peão de torre quer chegar?', ['No canto, na frente do peão', 'No centro'], 0),
      lance(F('Ka4 kb2 Pa3'), VENCE, ['a4b4'])
    ]),
    avaliacao: [
      lance(F('Kc2 kf6 pa2'), EMPATA, ['c2b2']),
      lance(F('Ka6 ka4 Pa5'), VENCE, ['a6b6']),
      lance(F('Ke4 kh8 ph3'), EMPATA, ['e4f3']),
      mc('Por que o peão de torre empata tanto?', ['O rei que ataca não consegue empurrar o defensor para o lado', 'Porque ele anda mais devagar'], 0)
    ] });
}
{
  const Z = F('Ke6 kf8 Pf6');
  aula({ titulo: 'Zugzwang: a obrigação de jogar', icone: '⏳', ilustra: 'balanca',
    objetivo: 'Entender o zugzwang: quando qualquer lance piora a posição, e a obrigação de jogar faz perder.',
    atividade: 'Partidas de finais de peões. Quando um aluno achar que o colega está em zugzwang, ele avisa o professor para conferir.',
    abertura: 'No xadrez não dá para passar a vez. Às vezes, isso faz perder!',
    teoria: [
      passo(ini, '**Zugzwang** (fala "tsuk-tsvang") é quando o jogador preferia passar a vez, mas é obrigado a jogar.', { pose: 'apresentando', ilustra: 'balanca' }),
      passo(Z, 'Aqui o melhor lance é avançar o peão branco para f7: o rei preto fica **sem bons lances**.', { pose: 'pensativo', destaques: cor(['f7'], 'amarelo') }),
      passo(Z, 'Sua vez: ache o lance que vence e coloca as pretas em zugzwang!', { pose: 'curioso', interativo: { lance: 'f6f7', acerto: 'Zugzwang!' } }),
      passo(F('Ke5 ke7 Pe4', 'b'), 'Lembra da oposição? Com as pretas jogando, elas estão em **zugzwang**: qualquer lance do rei cede uma casa.', { pose: 'atencao', destaques: cor(['d7', 'f7', 'd8', 'e8', 'f8'], 'vermelho') }),
      passo(ini, 'Resumo: às vezes o melhor lance é o que obriga o adversário a jogar. Pergunte: **e se fosse a vez dele?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Zugzwang', [
      lance(F('Kd6 ke8 Pe6'), VENCE, ['e6e7']),
      lance(F('Kc6 kb8 Pb6'), VENCE, ['b6b7']),
      quem('Kd5 kd7 Pd4', 'b'),
      quem('Kf5 kf7 Pf4', 'w'),
      mc('Zugzwang é quando…', ['Qualquer lance piora a posição, mas é obrigatório jogar', 'O rei está em xeque'], 0)
    ]),
    avaliacao: [
      lance(F('Kg6 kf8 Pf6'), VENCE, ['f6f7']),
      lance(F('Kb6 kc8 Pc6'), VENCE, ['c6c7']),
      quem('Kc5 kc7 Pc4', 'b'),
      mc('No xadrez, dá para passar a vez?', ['Não: todo lance é obrigatório', 'Sim, uma vez por partida'], 0)
    ] });
}
{
  const S = F('Kd6 kd8 Pd4'), S2 = F('Kd6 kd8 Pd4', 'b');
  const L6 = ['d6e6', 'd8e8', 'd4d5', 'e8d8', 'e6d6', 'd8e8', 'd6c7', 'e8e7', 'd5d6', 'e7e6', 'd6d7', 'e6e7', 'd7d8q'], TO = F('Kb6 ka8 Pa5');
  aula({ titulo: 'O rei na 6ª fileira', icone: '6️⃣', ilustra: 'escada',
    objetivo: 'Saber que o rei na 6ª fileira, na frente do próprio peão, vence sempre (menos com peão de torre).',
    atividade: 'Partidas de rei e peão contra rei começando com o rei do peão na 5ª fileira: a meta é chegar na 6ª. Depois troca quem ataca.',
    abertura: 'Existe uma posição que vence sempre, jogue quem jogar. Vamos guardar de cabeça!',
    teoria: [
      passo(S, 'O rei branco está na **6ª fileira**, na frente do peão. Esta posição **vence sempre**, jogue quem jogar (desde que o peão não seja de torre)!', { pose: 'apresentando', ilustra: 'escada', destaques: cor(['d6'], 'verde') }),
      passo(S, 'Com as brancas jogando, o rei vai para o lado e o peão avança. Veja o caminho: o rei abre espaço, volta para a frente do peão e chega a c7; daí o peão passa até virar dama.', { animacao: L6 }),
      passo(S2, 'Com as pretas jogando, elas são obrigadas a ceder uma casa para um dos lados, e o rei branco avança pelo outro. Vence do mesmo jeito!', { pose: 'pensativo', destaques: cor(['c7', 'e7'], 'verde') }),
      passo(F('Kc5 kb8 Pb5'), 'Sua vez: leve o rei branco para a 6ª fileira, na frente do peão!', { pose: 'curioso', interativo: { lance: 'c5b6', acerto: 'Rei na 6ª: vitória garantida!' } }),
      passo(TO, 'A exceção é o **peão de torre** (nas colunas a ou h). Aqui o rei preto se esconde no canto a8 e não sai mais de lá: o peão não consegue passar sem afogar o rei preto. É **empate**!', { pose: 'atencao', destaques: cor(['a8'], 'azul') }),
      passo(ini, 'Resumo: rei na 6ª fileira, na frente do peão (que não seja de torre)? **Vitória garantida**, jogue quem jogar. Com peão de torre, o defensor corre para o canto e empata.', { pose: 'aprovando' })
    ],
    exercicios: ex('Rei na 6ª', [
      quem('Kc6 kc8 Pc5', 'w'),
      lance(F('Kg6 kf8 Pe5'), VENCE, ['g6f6']),
      lance(F('Kd6 kc8 Pb6'), VENCE, ['d6c6']),
      quem('Kb6 kb8 Pa4', 'w'),
      lance(F('Kf6 kg8 Pg5'), VENCE, ['f6g6'])
    ]),
    avaliacao: [
      lance(F('Kb6 kc8 Pd5'), VENCE, ['b6c6']),
      quem('Kf6 kf8 Pf2', 'b'),
      lance(F('Kf6 ke8 Pd6'), VENCE, ['f6e6']),
      mc('Rei branco na 6ª fileira, na frente do peão do cavalo (coluna b). Quem ganha?', ['As brancas, jogue quem jogar', 'Depende de quem joga'], 0)
    ] });
}
{
  aula({ titulo: 'Caça aos finais', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Usar tudo do bimestre: oposição, casas-chave, defesa na frente do peão, peão de torre e zugzwang.',
    atividade: 'Gincana de finais em equipes: cada equipe recebe 6 posições no tabuleiro e precisa dizer o resultado e o primeiro lance.',
    abertura: 'Hoje é caça: cada posição esconde um lance só que funciona!',
    teoria: [
      passo(ini, '**Caça aos finais**: em cada posição só **um** lance funciona. Os outros entregam o resultado!', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(ini, 'O método: 1) ache as **casas-chave**; 2) veja quem tem a **oposição**; 3) peão de torre? Corra para o canto!', { pose: 'pensativo' }),
      passo(F('Kf5 kc6 Pd6'), 'Sua vez: ache o lance que vence!', { pose: 'curioso', interativo: { lance: 'f5e6', acerto: 'Isso!' } }),
      passo(ini, 'Resumo: antes de mexer o rei, conte: quem fica com a oposição depois do meu lance?', { pose: 'aprovando' })
    ],
    exercicios: ex('Caça', [
      lance(F('Kb4 kc7 Pc4'), VENCE, ['b4c5']),
      lance(F('Kd4 ke6 pf6'), EMPATA, ['d4e4']),
      lance(F('Ke8 kd4 Ph3'), VENCE, ['e8f7']),
      lance(F('Kh3 kh6 Pg3'), VENCE, ['h3h4']),
      lance(F('Kc1 kd4 pe2'), EMPATA, ['c1d2'])
    ]),
    avaliacao: [
      lance(F('Kd4 kf5 Pe5'), VENCE, ['d4d5']),
      lance(F('Kb7 kd8 ph6'), EMPATA, ['b7c6']),
      lance(F('Kh4 kg6 Pg3'), VENCE, ['h4g4']),
      lance(F('Ke2 kd4 pe4'), EMPATA, ['e2d2'])
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 2º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar oposição, casas-chave, peão de torre e zugzwang, e jogar o torneio do bimestre.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço). Partidas que chegarem a rei e peão contra rei: o professor pergunta quem tem a oposição.',
    abertura: 'Revisão rápida e depois: torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: **oposição**, **casas-chave**, **defesa** na frente do peão, **peão de torre** e **zugzwang**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(F('Kd3 ke5 pd5', 'b'), 'Pretas jogam: o rei branco está na frente do peão. Se ele mantiver a oposição, é empate.', { pose: 'pensativo', destaques: cor(['d3'], 'azul') }),
      passo(ini, 'Resumo: o rei é uma peça forte no final. Use-o! Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      lance(F('Kh3 ke4 Pf4'), VENCE, ['h3g4']),
      lance(F('Ke1 kf3 pg3'), EMPATA, ['e1f1']),
      quem('Kb5 kb7 Pa5', 'b'),
      lance(F('Kf6 kg8 Pg6'), VENCE, ['g6g7']),
      lance(F('Kc7 kd1 ph6'), EMPATA, ['c7d6'])
    ]),
    avaliacao: [
      lance(F('Kd4 ke7 Pf4'), VENCE, ['d4e5']),
      lance(F('Kc3 kd5 pc5'), EMPATA, ['c3d3']),
      quem('Ke6 ke8 Pe5', 'b'),
      lance(F('Ke6 kd8 Pd6'), VENCE, ['d6d7'])
    ] });
}

module.exports = [...A, ...require('./4ano-c')];
