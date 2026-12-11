// 4º ano, 3º e 4º bimestres (aulas 17 a 32): finais de peões, rei ativo, peças contra peões e afogamento.
// Rei e peão contra rei: tabela exata (finais.js). Finais com vários peões: busca exata limitada, guardada
// em ferramentas/finais-cache.json. Trocas que levam a rei e peão contra rei foram conferidas pela tabela.
'use strict';
const { F, depoisDe, raios, passo, cor, mc, casa, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const VENCE = 'Ache o único lance que vence', EMPATA = 'Ache o único lance que empata';
const COME = 'Capture o peão preto com o rei branco';
const TROCA = 'Capture a torre preta: o final de peões é ganho';
const AFOGA = 'Salve o empate: deixe o rei branco afogado';
const M1 = 'Dê xeque-mate em 1 lance';

// ================================================================ 3º BIMESTRE: finais de peões e rei ativo
{
  const RA = F('Ke1 ke8 Pa2 Pb2 Pg2 pa7 pb7 pg7');
  aula({ titulo: 'O rei ativo', icone: '🤴', ilustra: 'coroa',
    objetivo: 'Entender que no final o rei vira uma peça de ataque: vai para o centro, para perto dos peões, e captura os que estiverem sem defesa.',
    atividade: 'Partidas que começam só com reis e peões. Regra da aula: nos primeiros 5 lances, cada jogador precisa mexer o rei pelo menos 2 vezes, rumo ao centro.',
    abertura: 'No começo da partida o rei se esconde. No final, ele sai para lutar!',
    teoria: [
      passo(RA, 'Sem damas e torres no tabuleiro, o rei não corre perigo. Então ele **sai para lutar**!', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(RA, 'O primeiro passo é ir para o **centro**: de lá, o rei chega rápido a qualquer lado.', { destaques: cor(['d4', 'e4', 'd5', 'e5'], 'verde'), setas: [{ de: 'e1', para: 'd2', cor: 'amarelo' }] }),
      passo(F('Ke5 ka1 Pc5 pd5'), 'Sua vez: capture o peão preto com o rei branco! Rei ativo captura peões.', { pose: 'curioso', interativo: { lance: 'e5d5', acerto: 'O rei comeu o peão!' } }),
      passo(ini, 'Quem chega primeiro com o rei perto dos peões quase sempre vence o final.', { pose: 'atencao' }),
      passo(ini, 'Resumo: no final, **ative o rei**: centro primeiro, depois os peões!', { pose: 'aprovando' })
    ],
    exercicios: ex('Rei ativo', [
      lance(F('Kb3 kf3 Pc4 pc2'), COME, ['b3c2']),
      lance(F('Ke3 kb1 Pg3 pf3'), COME, ['e3f3']),
      mc('No final, sem damas, o rei deve ficar…', ['Ativo, no centro e perto dos peões', 'Escondido no canto'], 0),
      lance(F('Kd6 kg2 Pb4 pd5'), COME, ['d6d5']),
      mc('Por que o rei vai para o centro no final?', ['De lá ele chega rápido a qualquer lado', 'Porque o centro dá xeque'], 0)
    ]),
    avaliacao: [
      lance(F('Ke3 kh3 Pc2 pf2'), COME, ['e3f2']),
      lance(F('Kb4 kg3 Pg5 pb5'), COME, ['b4b5']),
      mc('Na abertura o rei se esconde. No final ele…', ['Sai para lutar', 'Continua escondido'], 0),
      mc('Quem costuma vencer um final de peões?', ['Quem chega primeiro com o rei perto dos peões', 'Quem tem o rei mais longe'], 0)
    ] });
}
{
  const PA = F('Kd4 kd6 Pa4 Pf2 Pg2 pf7 pg7');
  aula({ titulo: 'O peão passado afastado', icone: '🎈', ilustra: 'foguete',
    objetivo: 'Usar um peão passado longe dos outros para puxar o rei adversário e, enquanto isso, capturar os peões do outro lado.',
    atividade: 'Partidas com reis e peões em que um dos lados começa com um peão passado na coluna a ou h. Depois troca quem tem o peão.',
    abertura: 'Um peão bem longe dos outros funciona como uma isca!',
    teoria: [
      passo(PA, 'O peão branco de a4 é um **peão passado afastado**: está longe dos outros peões.', { pose: 'apresentando', ilustra: 'foguete', destaques: cor(['a4'], 'verde') }),
      passo(PA, 'Ele corre para a promoção. O rei preto é obrigado a ir atrás dele, para a coluna a…', { setas: [{ de: 'd6', para: 'c6', cor: 'azul' }], destaques: cor(['a8'], 'vermelho') }),
      passo(PA, '…e enquanto isso o rei branco vai para o outro lado e captura os peões pretos!', { pose: 'pensativo', destaques: cor(['f7', 'g7'], 'vermelho') }),
      passo(ini, 'O peão afastado é uma **isca**: puxa o rei adversário para longe da batalha.', { pose: 'atencao' }),
      passo(ini, 'Resumo: tem um peão passado afastado? Use como isca e ataque com o rei do outro lado!', { pose: 'aprovando' })
    ],
    exercicios: ex('Peão afastado', [
      casa(F('Kd3 kd6 Pa3 Pf2 Pg3 pf7 pg6'), 'Toque no peão passado afastado das brancas', ['a3']),
      casa(F('Ke2 ke7 Pb2 Pc2 Ph4 pb7 pc7'), 'Toque no peão passado afastado das brancas', ['h4']),
      mc('Para que serve o peão passado afastado?', ['Puxar o rei adversário para longe', 'Proteger o rei'], 0),
      mc('Enquanto o rei preto corre atrás do peão afastado, o rei branco…', ['Vai capturar os peões do outro lado', 'Fica parado esperando'], 0),
      casa(F('Kc3 kc6 Pa2 Pb2 Pg4 pa7 pb7'), 'Toque no peão passado afastado das brancas', ['g4'])
    ]),
    avaliacao: [
      casa(F('Kd4 kd6 Pa4 Pe3 Pf3 pe6 pf6'), 'Toque no peão passado afastado das brancas', ['a4']),
      mc('O peão passado afastado fica…', ['Longe dos outros peões', 'Bem no meio dos outros peões'], 0),
      mc('Qual lado costuma vencer: quem tem o peão passado afastado ou o outro?', ['Quem tem o peão passado afastado', 'O outro'], 0),
      mc('O rei preto foi atrás do peão afastado. E agora?', ['O rei branco ataca os peões pretos do outro lado', 'O rei branco também vai para a coluna a'], 0)
    ] });
}
{
  const U = F('Ka1 kf7 Pe5 Pf4');
  aula({ titulo: 'Peões unidos', icone: '🤝', ilustra: 'tres',
    objetivo: 'Ver que dois peões unidos (lado a lado) se protegem e são muito difíceis de parar.',
    atividade: 'Partidas de rei e dois peões unidos contra rei: quem tem os peões precisa promover sem ajuda do rei. Depois troca.',
    abertura: 'Um peão sozinho é fraco. Dois peões juntos são uma equipe!',
    teoria: [
      passo(U, 'Dois peões em colunas vizinhas são **peões unidos**: um protege o outro.', { pose: 'apresentando', ilustra: 'tres', destaques: cor(['e5', 'f4'], 'verde') }),
      passo(U, 'O rei preto não pode capturar o peão de e5: o peão de f4 o protege.', { pose: 'pensativo', setas: [verm('f4', 'e5')] }),
      passo(U, 'Sua vez: avance o peão branco de f4 e deixe os dois peões lado a lado!', { pose: 'curioso', interativo: { lance: 'f4f5', acerto: 'Equipe unida!' } }),
      passo(ini, 'Peões unidos andam **juntos**: quando um avança, o outro vem logo atrás para protegê-lo.', { pose: 'atencao' }),
      passo(ini, 'Resumo: mantenha os peões **unidos** e eles chegam à promoção, mesmo sem o rei.', { pose: 'aprovando' })
    ],
    exercicios: ex('Peões unidos', [
      mc('Os peões brancos de d4 e e4 são…', ['Unidos: estão em colunas vizinhas', 'Dobrados'], 0, null, { fen: F('Kh1 kh8 Pd4 Pe4') }),
      mc('O rei preto pode capturar o peão branco de d5?', ['Não: o peão de c4 o protege', 'Sim'], 0, null, { fen: F('Kh1 kd6 Pc4 Pd5') }),
      mc('Peões unidos são fortes porque…', ['Um protege o outro', 'Andam duas casas'], 0),
      mc('Qual par de peões brancos é unido?', ['b3 e c4', 'b3 e e4'], 0),
      mc('Dois peões unidos na 6ª fileira contra o rei sozinho:', ['Um deles promove', 'O rei captura os dois'], 0)
    ]),
    avaliacao: [
      mc('O rei preto pode capturar o peão branco de g5?', ['Não: o peão de f4 o protege', 'Sim'], 0, null, { fen: F('Ka1 kh5 Pf4 Pg5') }),
      mc('Quando um peão unido avança, o outro…', ['Vem logo atrás para protegê-lo', 'Fica parado para sempre'], 0),
      mc('Peões em a2 e h2 são unidos?', ['Não: estão longe um do outro', 'Sim'], 0),
      mc('O que é melhor no final: dois peões unidos ou dois peões separados?', ['Unidos', 'Separados'], 0)
    ] });
}
{
  const B = F('Kg1 kg8 Pa5 Pb5 Pc5 pa7 pb7 pc7');
  aula({ titulo: 'Ruptura: o peão que abre caminho', icone: '💥', ilustra: 'raio',
    objetivo: 'Conhecer a ruptura: sacrificar peões para abrir caminho e criar um peão passado.',
    atividade: 'Treino da ruptura em duplas: três peões contra três peões, sem reis por perto. Quem achar a ruptura primeiro vence a rodada.',
    abertura: 'Três peões contra três, frente a frente. Parece empate… mas não é!',
    teoria: [
      passo(B, 'Três peões contra três, e os reis estão longe. Quem jogar primeiro pode fazer uma **ruptura**!', { pose: 'apresentando', ilustra: 'raio' }),
      passo(B, 'A ideia: sacrificar um peão para abrir caminho, e outro peão passa direto para a promoção.', { pose: 'pensativo', destaques: cor(['b6'], 'amarelo') }),
      passo(B, 'Sua vez: ache a ruptura!', { pose: 'curioso', interativo: { lance: 'b5b6', acerto: 'Ruptura!' } }),
      passo(depoisDe(['b5b6', 'c7b6', 'a5a6'], B), 'Se as pretas capturam, o peão do lado avança, e um dos peões brancos vai promover!', { pose: 'surpreso', destaques: cor(['a6', 'c5'], 'verde') }),
      passo(ini, 'Resumo: peões frente a frente? Procure a **ruptura**: entregar um peão para outro passar.', { pose: 'aprovando' })
    ],
    exercicios: ex('Ruptura', [
      lance(F('Kb1 kb8 Pf5 Pg5 Ph5 pf7 pg7 ph7'), 'Ache a ruptura das brancas', ['g5g6']),
      mc('Ruptura é…', ['Sacrificar peões para criar um peão passado', 'Trocar as damas'], 0),
      mc('Depois da ruptura, o que acontece?', ['Um peão branco passa e promove', 'Os reis se encontram no meio'], 0),
      mc('Para a ruptura funcionar, os reis precisam estar…', ['Longe dos peões', 'Colados nos peões'], 0),
      mc('Na ruptura com três peões, qual peão avança primeiro?', ['O do meio', 'O da ponta'], 0)
    ]),
    avaliacao: [
      mc('Brancas jogam. A ruptura funciona aqui?', ['Sim: b6 cria um peão passado', 'Não'], 0, null, { fen: F('Kh2 kh7 Pa5 Pb5 Pc5 pa7 pb7 pc7') }),
      mc('O peão que faz a ruptura…', ['É sacrificado para abrir caminho', 'Sempre promove'], 0),
      mc('Ruptura serve para…', ['Criar um peão passado', 'Proteger o rei'], 0),
      mc('Quem tem a vez numa posição de ruptura…', ['Pode ganhar fazendo a ruptura primeiro', 'Tem que esperar'], 0)
    ] });
}
{
  const C = F('Ka1 kh8 Pb4 pg5');
  const CF = depoisDe(['b4b5', 'g5g4', 'b5b6', 'g4g3', 'b6b7', 'g3g2', 'b7b8q'], C);
  aula({ titulo: 'Corrida de peões: conte os lances', icone: '🏁', ilustra: 'corrida',
    objetivo: 'Contar quantos lances cada peão precisa para promover e descobrir quem chega primeiro.',
    atividade: 'Corridas de peões em duplas: antes de jogar, cada um conta os lances que o seu peão precisa. Quem acertar a conta ganha um ponto.',
    abertura: 'Dois peões correndo para virar dama. Quem chega primeiro? Vamos contar!',
    teoria: [
      passo(C, 'Os dois peões correm para a promoção, e os reis estão longe demais para ajudar. Quem chega primeiro? É só **contar**. O peão branco precisa de **4 lances** para chegar a b8.', { pose: 'apresentando', ilustra: 'corrida', destaques: cor(['b5', 'b6', 'b7', 'b8'], 'verde') }),
      passo(C, 'O peão preto também precisa de **4 lances** para chegar a g1.', { destaques: cor(['g4', 'g3', 'g2', 'g1'], 'azul') }),
      passo(C, 'Empate na conta? Então ganha quem **joga primeiro**. Aqui as brancas jogam: o peão branco chega a b8 um lance antes do preto.', { pose: 'atencao', animacao: ['b4b5', 'g5g4', 'b5b6', 'g4g3', 'b6b7', 'g3g2', 'b7b8q'] }),
      passo(CF, 'E repare: a dama nova chegou dando **xeque** no rei preto de h8! As pretas precisam sair do xeque e não têm tempo de promover. Depois, a dama branca para o peão de g2.', { pose: 'surpreso', setas: [verm('b8', 'h8')], destaques: cor(['g2'], 'amarelo') }),
      passo(C, 'Por isso, depois de contar, **confira**: a dama nova dá xeque? Ela ataca a casa onde o outro peão vai promover? O peão que promove primeiro às vezes ganha só por causa disso.', { pose: 'pensativo', destaques: cor(['b8', 'g1'], 'amarelo') }),
      passo(ini, 'Resumo: conte os lances de cada peão. Quem precisa de menos, ganha. Mesmo número? Quem joga primeiro chega primeiro. E confira se a dama nova dá xeque ou para o outro peão.', { pose: 'aprovando' })
    ],
    exercicios: ex('Corrida', [
      mc('Quantos lances o peão branco precisa para promover?', ['3', '4', '5'], 0, null, { fen: F('Kh1 ka8 Pe5 pd4') }),
      mc('Brancas jogam. Quem promove primeiro?', ['As brancas', 'As pretas'], 0, null, { fen: F('Kh1 ka8 Pc5 pf4') }),
      mc('Brancas jogam. Quem promove primeiro?', ['As pretas', 'As brancas'], 0, null, { fen: F('Kh1 ka8 Pc4 pf3') }),
      mc('O peão branco está em d2. Quantos lances até d8?', ['5: o primeiro lance pode andar duas casas', '6'], 0),
      mc('Os dois peões precisam do mesmo número de lances. Quem chega primeiro?', ['Quem joga primeiro', 'Quem tem o peão mais perto do centro'], 0)
    ]),
    avaliacao: [
      mc('Pretas jogam. Quem promove primeiro?', ['As pretas', 'As brancas'], 0, null, { fen: F('Kh1 ka8 Pb4 pg5', 'b') }),
      mc('Quantos lances o peão preto precisa para promover?', ['4', '3', '5'], 0, null, { fen: F('Kh1 ka8 Pc3 pe5') }),
      mc('Brancas jogam. Quem promove primeiro?', ['As brancas', 'As pretas'], 0, null, { fen: F('Kh1 ka8 Pg6 pb4') }),
      mc('Depois de contar, o que mais você confere?', ['Se a dama nova dá xeque ou captura o outro peão', 'A cor das casas'], 0)
    ] });
}
{
  const T = F('Ke6 ke8 Pe5 Rd1 rd8');
  aula({ titulo: 'Trocar para o final de peões', icone: '🔄', ilustra: 'balanca',
    objetivo: 'Saber quando trocar as últimas peças: se o final de peões é ganho, a troca simplifica a vitória.',
    atividade: 'Partidas que começam com torre e peões de cada lado. Antes de trocar as torres, o aluno precisa dizer se o final de peões é ganho.',
    abertura: 'Trocar ou não trocar? Se o final de peões é ganho, troque!',
    teoria: [
      passo(T, 'As brancas têm um peão a mais. Se as torres saírem, fica um final de **rei e peão contra rei**.', { pose: 'apresentando', ilustra: 'balanca' }),
      passo(T, 'E esse final é ganho: o rei branco está na **6ª fileira**, na frente do peão!', { pose: 'pensativo', destaques: cor(['e6'], 'verde') }),
      passo(T, 'Sua vez: troque as torres! Capture a torre preta.', { pose: 'curioso', interativo: { lance: 'd1d8', acerto: 'Troca boa: agora o peão promove!' } }),
      passo(ini, 'Mas cuidado: se o final de peões for **empate**, não troque! Pense antes.', { pose: 'atencao' }),
      passo(ini, 'Resumo: antes de trocar a última peça, pergunte: **o final de peões é ganho?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Trocar ou não?', [
      lance(F('Kc6 kc8 Pc5 Rb1 rb8'), TROCA, ['b1b8', 'c8b8']),
      lance(F('Kf6 kf8 Pf5 Rg1 rg8'), TROCA, ['g1g8', 'f8g8']),
      mc('Com um peão a mais, trocar as torres é bom quando…', ['O final de peões é ganho', 'Sempre'], 0),
      lance(F('Kd5 kd7 Pd4 Re1 re7'), TROCA, ['e1e7', 'd7e7']),
      mc('Se as torres saírem, o peão branco de a5 fica sozinho contra o rei preto. Vale trocar?', ['Não: o rei preto chega ao canto e empata', 'Sim, sempre'], 0, null, { fen: F('Kb5 kb7 Pa5 Rd1 rd8') })
    ]),
    avaliacao: [
      lance(F('Kd6 kd8 Pd5 Rc1 rc8'), TROCA, ['c1c8', 'd8c8']),
      mc('Antes de trocar a última peça, você pergunta…', ['O final de peões é ganho?', 'Quantos lances já foram jogados?'], 0),
      mc('Final de peões ganho: trocar as peças torna a vitória…', ['Mais fácil', 'Mais difícil'], 0),
      mc('Quem tem material a mais geralmente quer…', ['Trocar peças', 'Evitar trocas'], 0)
    ] });
}
{
  aula({ titulo: 'Caça aos finais 2', icone: '🎯', ilustra: 'alvo',
    objetivo: 'Usar tudo do bimestre: rei ativo, peões unidos, ruptura, corrida e trocas.',
    atividade: 'Gincana de finais em equipes, no tabuleiro grande. Depois, partidas começando de finais de peões sorteados.',
    abertura: 'Nova caça aos finais, agora com o rei ativo e as rupturas!',
    teoria: [
      passo(ini, 'Nova **caça aos finais**! Valem rei ativo, peões unidos, ruptura, corrida e trocas.', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(ini, 'O método: **rei para o centro**, conte os lances, procure rupturas e pense antes de trocar.', { pose: 'pensativo' }),
      passo(F('Kd5 kh1 Pg4 pe5'), 'Sua vez: capture o peão preto com o rei branco!', { pose: 'curioso', interativo: { lance: 'd5e5', acerto: 'Rei ativo!' } }),
      passo(ini, 'Resumo: no final, cada lance de rei conta. Pense antes de mexer!', { pose: 'aprovando' })
    ],
    exercicios: ex('Caça', [
      lance(F('Kh2 kh7 Pa5 Pb5 Pc5 pa7 pb7 pc7'), 'Ache a ruptura das brancas', ['b5b6']),
      lance(F('Kc5 ka7 Pb5'), VENCE, ['c5c6']),
      lance(F('Kb4 kc6 Pe3'), VENCE, ['b4c4']),
      lance(F('Kc4 kd6 pc6'), EMPATA, ['c4d4']),
      lance(F('Kc3 kd5 pc5'), EMPATA, ['c3d3'])
    ]),
    avaliacao: [
      lance(F('Kb1 kc4 pf5'), EMPATA, ['b1c2']),
      lance(F('Kb5 kd6 Pc6'), VENCE, ['b5b6']),
      lance(F('Kd7 kd1 Pg2 pe7'), COME, ['d7e7']),
      lance(F('Kf5 ke7 Pd4'), VENCE, ['f5e5'])
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 3º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar rei ativo, peão passado afastado, peões unidos, ruptura, corrida e trocas, e jogar o torneio do bimestre.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço). No fim, cada aluno mostra um final da sua partida e diz qual ideia usou.',
    abertura: 'Revisão rápida e depois: torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: **rei ativo**, **peão passado afastado**, **peões unidos**, **ruptura**, **corrida** e **trocas**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(F('Ka2 ka7 Pf5 Pg5 Ph5 pf7 pg7 ph7'), 'Lembra da ruptura? Qual peão branco começa? Sua vez!', { pose: 'curioso', interativo: { lance: 'g5g6', acerto: 'Ruptura!' } }),
      passo(ini, 'Resumo: no final, o rei luta e os peões viram damas. Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      lance(F('Ke5 ke8 Pf6'), VENCE, ['e5e6']),
      lance(F('Kf8 kc1 Pc6 pg7'), COME, ['f8g7']),
      mc('Brancas jogam. Quem promove primeiro?', ['As brancas', 'As pretas'], 0, null, { fen: F('Ka8 kh1 Pd4 pe5') }),
      lance(F('Kf6 kf8 Pf5 Re1 re8'), TROCA, ['e1e8', 'f8e8']),
      casa(F('Ke3 ke6 Pb3 Pf3 Pg3 pf6 pg6'), 'Toque no peão passado afastado das brancas', ['b3'])
    ]),
    avaliacao: [
      lance(F('Kb6 kh5 Pe6 pb5'), COME, ['b6b5']),
      lance(F('Kd2 kc4 pb2'), EMPATA, ['d2c2']),
      mc('Ruptura é…', ['Entregar peões para criar um peão passado', 'Trocar as torres'], 0),
      lance(F('Kc5 ka6 Pb6'), VENCE, ['c5c6'])
    ] });
}

// ================================================================ 4º BIMESTRE: peças contra peões e afogamento
{
  const DP = F('Kh8 kc3 pd2 Qg4');
  const DP2 = depoisDe(['g4d1'], DP), DQ = F('Kh7 Qe3 kd1 pd2');
  aula({ titulo: 'Dama contra peão', icone: '👸', ilustra: 'coroa',
    objetivo: 'Parar um peão perto da promoção com a dama: ocupar ou vigiar a casa da promoção e trazer o rei.',
    atividade: 'Treino em duplas: dama contra peão na 2ª fileira (do lado dele). Quem tem a dama tenta capturar o peão; o outro tenta promover.',
    abertura: 'O peão está quase virando dama. A sua dama consegue parar?',
    teoria: [
      passo(DP, 'Dama contra um peão perto da promoção. O peão preto quer virar dama em d1. A primeira tarefa da dama branca é **vigiar** essa casa.', { pose: 'apresentando', ilustra: 'coroa', destaques: cor(['d1'], 'amarelo') }),
      passo(DP, 'Sua vez: leve a dama branca para d1 e bloqueie o peão!', { pose: 'curioso', interativo: { lance: 'g4d1', acerto: 'Peão bloqueado!' } }),
      passo(DP2, 'Com a dama em d1, o peão não anda mais. Agora o **rei branco** vem chegando, uma casa por lance, e no fim os dois juntos capturam o peão. A dama só precisa ficar de olho em d1 e no rei preto.', { pose: 'pensativo', destaques: [...cor(['d1'], 'verde'), ...cor(['g7', 'f6', 'e5', 'd4'], 'azul')] }),
      passo(DQ, 'Se não dá para bloquear de uma vez, a dama dá **xeques** e se aproxima, até o rei preto ser obrigado a ir para a **frente** do próprio peão, em d1. Aí o peão fica preso, e as brancas ganham um lance para trazer o rei.', { pose: 'atencao', destaques: [...cor(['d1'], 'amarelo'), ...cor(['d2'], 'vermelho')] }),
      passo(DQ, 'A cada vez que o rei preto entra na frente do peão, o rei branco anda **uma casa**. Repete: xeque, rei preto na frente do peão, rei branco mais perto. Até capturar o peão ou dar mate.', { pose: 'pensativo', setas: [{ de: 'h7', para: 'g6', cor: 'verde' }] }),
      passo(ini, 'Atenção: contra peão de **torre** ou de **bispo** já na 7ª fileira, com o rei branco longe, às vezes não dá para ganhar: o rei preto vai para o canto e ameaça afogamento. Com peão central, como o de d, a dama sempre vence.', { pose: 'atencao' }),
      passo(ini, 'Resumo: dama contra peão? **Vigie a casa da promoção**; se não der, dê xeques até o rei dele ficar na frente do peão; a cada vez, traga o rei uma casa mais perto.', { pose: 'aprovando' })
    ],
    exercicios: ex('Dama contra peão', [
      lance(F('Ka8 kf3 pe2 Qb4'), 'Pare o peão preto: leve a dama branca para e1', ['b4e1']),
      lance(F('Kh7 kc3 pb2 Qg6'), 'Pare o peão preto: leve a dama branca para b1', ['g6b1']),
      mc('Para parar o peão preto em d2, a dama branca vigia…', ['A casa d1', 'A casa d8'], 0),
      lance(F('Ka7 ke3 pf2 Qc4'), 'Pare o peão preto: leve a dama branca para f1', ['c4f1']),
      mc('Depois de bloquear o peão, quem vem ajudar a capturá-lo?', ['O rei branco', 'Ninguém'], 0)
    ]),
    avaliacao: [
      lance(F('Kh8 kb3 pc2 Qg5'), 'Pare o peão preto: leve a dama branca para c1', ['g5c1']),
      lance(F('Ka6 kg3 pg2 Qd4'), 'Pare o peão preto: leve a dama branca para g1', ['d4g1']),
      mc('A dama dá xeques para quê?', ['Para obrigar o rei preto a ficar na frente do peão', 'Só para fazer barulho'], 0),
      mc('Dama contra peão quase sempre…', ['Vence a dama', 'Vence o peão'], 0)
    ] });
}
{
  const TP = F('Kh7 kc5 pc4 Rf8');
  aula({ titulo: 'Torre contra peão', icone: '🏰', ilustra: 'castelo',
    objetivo: 'Parar um peão com a torre: ficar atrás dele ou na frente, e cortar o rei adversário.',
    atividade: 'Treino em duplas: torre contra peão com os reis em lugares diferentes. Quem tem a torre tenta capturar o peão.',
    abertura: 'A torre é forte contra o peão, mas o rei dele ajuda. Vamos ver como parar!',
    teoria: [
      passo(TP, 'A torre branca é mais forte **atrás** do peão: ela vigia todas as casas por onde ele passa.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['c3', 'c2', 'c1'], 'vermelho') }),
      passo(TP, 'Sua vez: leve a torre branca para c8, atrás do peão preto!', { pose: 'curioso', interativo: { lance: 'f8c8', acerto: 'Atrás do peão!' } }),
      passo(F('Kh8 kd4 pd3 Ra1'), 'Outra ideia: ficar **na frente** do peão, na casa da promoção.', { pose: 'pensativo', destaques: cor(['d1'], 'amarelo') }),
      passo(ini, 'Se o rei branco estiver longe, a torre também pode **cortar** o rei preto numa coluna ou fileira.', { pose: 'atencao' }),
      passo(ini, 'Resumo: torre contra peão: **atrás do peão** ou na casa da promoção, e corte o rei!', { pose: 'aprovando' })
    ],
    exercicios: ex('Torre contra peão', [
      lance(F('Ka1 kf4 pe3 Rb8'), 'Leve a torre branca para trás do peão preto, em e8', ['b8e8']),
      lance(F('Kh8 kb4 pc3 Rg1'), 'Leve a torre branca para a casa da promoção, c1', ['g1c1']),
      mc('A torre contra o peão é mais forte…', ['Atrás do peão', 'Do lado do peão'], 0),
      lance(F('Ka8 kg4 pf3 Rb2'), 'Leve a torre branca para f2 e bloqueie o peão preto', ['b2f2']),
      mc('Cortar o rei com a torre quer dizer…', ['Não deixar o rei passar de uma coluna ou fileira', 'Dar xeque toda hora'], 0)
    ]),
    avaliacao: [
      lance(F('Ka2 ke5 pd4 Rh8'), 'Leve a torre branca para trás do peão preto, em d8', ['h8d8']),
      lance(F('Kd3 kc5 pb4 Rg1'), 'Leve a torre branca para a casa da promoção, b1', ['g1b1']),
      mc('Quem ajuda a torre a capturar o peão?', ['O rei branco', 'O peão preto'], 0),
      mc('Torre contra peão sem os reis por perto:', ['A torre para o peão', 'O peão sempre promove'], 0)
    ] });
}
{
  const S = F('Kc1 ka1 Rh2 qd3');
  aula({ titulo: 'Afogamento: a armadilha do final', icone: '🪤', ilustra: 'perigo',
    objetivo: 'Usar o afogamento para salvar uma posição perdida e, do outro lado, não cair nessa armadilha.',
    atividade: 'Partidas com dama contra torre (ou dama contra peões). Quem está perdendo procura um afogamento; quem está ganhando confere a cada lance se o rei do outro ainda tem lance.',
    abertura: 'Perdendo? Ainda dá para empatar com uma armadilha: o afogamento!',
    teoria: [
      passo(S, 'As brancas estão perdendo. O rei branco quase não tem casas: só falta sumir a torre…', { pose: 'apresentando', ilustra: 'perigo', destaques: cor(['b1', 'b2', 'c2', 'd1', 'd2'], 'vermelho') }),
      passo(S, 'A torre branca se **sacrifica** com xeque em a2. O rei preto é obrigado a capturar…', { pose: 'surpreso', animacao: ['h2a2', 'a1a2'] }),
      passo(depoisDe(['h2a2', 'a1a2'], S), '…e o rei branco não tem lance nenhum, sem estar em xeque. **Afogamento: empate!**', { pose: 'atencao' }),
      passo(F('Ka6 ka8 Rb3 qc5'), 'Sua vez: salve o empate com um afogamento!', { pose: 'curioso', interativo: { lance: 'b3b8', acerto: 'Afogado: empate!' } }),
      passo(ini, 'Resumo: perdendo, procure o afogamento. Ganhando, confira sempre: **o rei dele ainda tem lance?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Afogamento', [
      lance(F('Ka3 ka1 Rb2 qc4'), AFOGA, ['b2b1', 'a1b1']),
      lance(F('Kh8 kh5 Qf2 Pg5 qg6'), AFOGA, ['f2h4', 'h5h4']),
      mc('Qual lance da dama branca afoga o rei preto?', ['Dama para c7', 'Dama para c8'], 0, null, { fen: F('Kb6 ka8 Qh7') }),
      lance(F('Kh6 kh8 Rg6 Pf4 qf5 pa3'), AFOGA, ['g6g8', 'h8g8']),
      mc('Quem está ganhando precisa conferir…', ['Se o rei adversário ainda tem lance', 'Se a dama está bonita'], 0)
    ]),
    avaliacao: [
      mc('Afogamento é…', ['Empate: o rei não está em xeque e não há lance', 'Vitória de quem afogou'], 0),
      mcAfoga(),
      mc('Por que a torre branca se sacrifica com xeque?', ['Para obrigar a captura e ficar sem lances', 'Para ganhar a dama'], 0),
      mc('Ganhando com dama contra rei, o perigo é…', ['Afogar o rei adversário', 'Dar mate rápido demais'], 0)
    ] });
}
function mcAfoga() {
  return mc('Brancas jogam. Qual lance afoga o rei preto (e empata)?', ['Torre para g7', 'Torre para h7'], 0, 'Com a torre em g7 o rei preto não tem lance e não está em xeque.', { fen: F('Kf6 kh8 Ra7') });
}
{
  const TA = F('Kg2 kg7 Pa5 Rh1 ra8');
  const TA2 = depoisDe(['h1a1'], TA), TA3 = F('Kg2 kg7 Pa7 Ra1 ra8'), TA4 = F('Kg2 kg7 Ra8 pa4 rb2');
  aula({ titulo: 'Torre atrás do peão passado', icone: '🚂', ilustra: 'trem',
    objetivo: 'Colocar a torre atrás do peão passado: ela empurra o peão e fica cada vez mais forte.',
    atividade: 'Partidas com torre e peões de cada lado, com um peão passado. Regra da aula: a torre fica atrás do peão passado (o seu ou o do adversário).',
    abertura: 'A torre e o peão passado: lugar de torre é atrás dele!',
    teoria: [
      passo(TA, 'O peão branco de a5 é **passado**: nenhum peão preto pode pará-lo. Onde a torre branca fica melhor para ajudar? **Atrás dele!**', { pose: 'apresentando', ilustra: 'trem', destaques: cor(['a5'], 'verde') }),
      passo(TA, 'Sua vez: leve a torre branca para a1, atrás do peão!', { pose: 'curioso', interativo: { lance: 'h1a1', acerto: 'Torre atrás do peão!' } }),
      passo(TA2, 'Atrás do peão, a torre branca o empurra e o protege. E a cada passo que o peão dá, ela ganha **mais casas** na coluna. A torre preta, na frente do peão, vai perdendo casas.', { setas: raios(TA2, 'a1', 'verde').filter(x => x.para[0] === 'a'), destaques: cor(['a8'], 'azul') }),
      passo(TA3, 'Com o peão em a7, a torre preta fica **presa** em a8: se sair da coluna, o peão vira dama. E a torre branca continua livre, pronta para ajudar em outro lugar.', { pose: 'atencao', destaques: [...cor(['a8'], 'vermelho'), ...cor(['a1'], 'verde')] }),
      passo(TA4, 'E contra o peão passado **do adversário**? Também atrás dele! Aqui a torre branca persegue o peão preto de a4 por trás, e quanto mais ele anda, mais casas a torre ganha para atacá-lo.', { pose: 'pensativo', setas: raios(TA4, 'a8', 'verde').filter(x => x.para[0] === 'a') }),
      passo(ini, 'Resumo: peão passado, seu ou dele? **Torre atrás!** Atrás do seu, ela empurra e prende a torre dele. Atrás do dele, ela persegue o peão.', { pose: 'aprovando' })
    ],
    exercicios: ex('Torre atrás', [
      lance(F('Kg2 kg8 Pb5 Rh1 rb8'), 'Leve a torre branca para b1, atrás do peão branco', ['h1b1']),
      mc('Onde a torre fica melhor, junto ao peão passado?', ['Atrás dele', 'Na frente dele'], 0),
      lance(F('Kh3 kg7 Rc8 pd4 rd2'), 'Leve a torre branca para d8, atrás do peão preto', ['c8d8']),
      mc('Por que a torre atrás do peão fica mais forte?', ['Ganha mais casas a cada passo do peão', 'Porque ela vale mais'], 0),
      lance(F('Kg1 kg7 Pc4 Re1 rc7'), 'Leve a torre branca para c1, atrás do peão branco', ['e1c1'])
    ]),
    avaliacao: [
      lance(F('Kh1 kg7 Pa4 Rf1 ra7'), 'Leve a torre branca para a1, atrás do peão branco', ['f1a1']),
      lance(F('Kh3 kh8 Rf7 pe4 re2'), 'Leve a torre branca para e7, atrás do peão preto', ['f7e7']),
      mc('Contra o peão passado do adversário, a torre fica…', ['Atrás dele também', 'Longe dele'], 0),
      mc('Torre na frente do próprio peão passado…', ['Atrapalha o peão', 'Ajuda o peão'], 0)
    ] });
}
{
  const CT = F('Kd3 kg6 Pd4 Ra1');
  aula({ titulo: 'Finais de torre: corte o rei', icone: '✂️', ilustra: 'muro',
    objetivo: 'Usar a torre para cortar o rei adversário longe do peão passado.',
    atividade: 'Partidas de torre e peão contra torre. Quem tem o peão tenta cortar o rei adversário antes de avançar.',
    abertura: 'Uma muralha invisível: a torre corta o rei dele!',
    teoria: [
      passo(CT, 'O rei preto quer chegar perto do peão branco. A torre branca pode **cortá-lo**.', { pose: 'apresentando', ilustra: 'muro' }),
      passo(CT, 'Sua vez: leve a torre branca para f1. O rei preto não poderá passar da coluna f!', { pose: 'curioso', interativo: { lance: 'a1f1', acerto: 'Rei cortado!' } }),
      passo(depoisDe(['a1f1'], CT), 'Agora o rei branco e o peão avançam juntos, e o rei preto fica do outro lado.', { pose: 'pensativo', destaques: cor(['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'], 'vermelho') }),
      passo(ini, 'Quanto **mais longe** o rei dele ficar cortado, mais fácil é vencer.', { pose: 'atencao' }),
      passo(ini, 'Resumo: antes de avançar o peão, **corte o rei** adversário com a torre.', { pose: 'aprovando' })
    ],
    exercicios: ex('Corte o rei', [
      lance(F('Ke3 kh5 Pe4 Rb1'), 'Corte o rei preto: leve a torre branca para g1', ['b1g1']),
      lance(F('Kc3 kg7 Pc4 Ra2'), 'Corte o rei preto: leve a torre branca para e2', ['a2e2']),
      mc('Cortar o rei serve para…', ['Manter o rei dele longe do peão', 'Dar mate na hora'], 0),
      lance(F('Kf3 kb6 Pf4 Rh1'), 'Corte o rei preto: leve a torre branca para d1', ['h1d1']),
      mc('A torre corta o rei numa…', ['Coluna ou fileira', 'Diagonal'], 0)
    ]),
    avaliacao: [
      lance(F('Kd2 kh6 Pd3 Rb1'), 'Corte o rei preto: leve a torre branca para f1', ['b1f1']),
      lance(F('Ke2 ka5 Pe3 Rh1'), 'Corte o rei preto: leve a torre branca para c1', ['h1c1']),
      mc('Rei cortado longe do peão: vencer fica…', ['Mais fácil', 'Mais difícil'], 0),
      mc('Antes de avançar o peão, o melhor é…', ['Cortar o rei adversário', 'Trocar as torres sempre'], 0)
    ] });
}
{
  const RA = F('Ke4 Pa2 Pb2 Pg2 kg8 pa7 pb7 pg7'), MA = F('Ke2 Pa2 Pb2 Pc2 Pg2 Ph2 ke7 pa7 pb7 pf7 pg7 ph7');
  const TQ = F('Kg1 Rd1 Pa2 Pb2 Pf2 Pg2 Ph2 kg8 rd8 pa7 pf7 pg7 ph7'), AFO = F('Kc6 ka8 Qb6', 'b');
  aula({ titulo: 'Pense no final: o plano', icone: '🧠', ilustra: 'mapa',
    objetivo: 'Montar um plano para o final: ativar o rei, criar um peão passado, trocar as peças certas e não afogar.',
    atividade: 'Partidas a partir de finais sorteados. Antes do primeiro lance, cada aluno escreve o seu plano em uma frase.',
    abertura: 'No final, quem tem um plano ganha. Vamos montar o nosso!',
    teoria: [
      passo(RA, 'Todo final tem um **plano**. Quatro perguntas ajudam a achar o seu. A primeira: **meu rei está ativo?** No final, o rei vira uma peça de ataque. Aqui o rei branco, no centro, chega a todo lugar; o preto, no canto, demora.', { pose: 'apresentando', ilustra: 'mapa', destaques: [...cor(['e4'], 'verde'), ...cor(['g8'], 'vermelho')] }),
      passo(MA, 'A segunda: **tenho ou posso criar um peão passado?** Aqui as brancas têm 3 peões contra 2 no lado da dama: avançando juntos, um deles vira passado.', { pose: 'pensativo', destaques: cor(['a2', 'b2', 'c2'], 'verde') }),
      passo(TQ, 'A terceira: **vale trocar?** Com um peão a mais, trocar as torres leva a um final de reis e peões, onde o peão a mais costuma decidir.', { pose: 'pensativo', setas: [{ de: 'd1', para: 'd8', cor: 'amarelo' }] }),
      passo(AFO, 'A quarta: **cuidado com o afogamento!** Antes de cada lance no final, confira se o rei dele ainda tem lance. Aqui a dama branca acabou de afogar o rei preto: empate jogando a partida fora.', { pose: 'atencao', destaques: cor(['a7', 'b7', 'b8'], 'vermelho') }),
      passo(F('Ke2 ke5 Pa5'), 'Sua vez: o rei preto está longe do peão. Ache o lance que vence!', { pose: 'curioso', interativo: { lance: 'a5a6', acerto: 'Plano certo: o peão corre!' } }),
      passo(ini, 'Resumo: no final, ative o rei, crie um peão passado, troque peças quando estiver na frente, e confira o afogamento antes de cada lance.', { pose: 'aprovando' })
    ],
    exercicios: ex('Plano', [
      mc('Qual é a primeira pergunta do plano no final?', ['Meu rei está ativo?', 'Quantas peças eu já capturei?'], 0),
      lance(F('Kb2 ke6 Pa5'), VENCE, ['a5a6']),
      lance(F('Ka5 ke8 pe4'), EMPATA, ['a5b4']),
      mc('Com um peão a mais e só as torres, o plano é…', ['Trocar as torres se o final de peões for ganho', 'Nunca trocar nada'], 0),
      mc('Com dama contra rei, o maior cuidado é…', ['Não afogar', 'Não dar xeque'], 0)
    ]),
    avaliacao: [
      lance(F('Ka1 kd4 Ph5'), VENCE, ['h5h6']),
      mc('Um peão passado afastado serve como…', ['Isca para puxar o rei adversário', 'Escudo do rei'], 0),
      mc('No final, o rei deve…', ['Ir para o centro e lutar', 'Ficar no canto'], 0),
      mc('Qual destas NÃO é uma pergunta do plano?', ['Qual é a cor do meu tabuleiro?', 'Posso criar um peão passado?'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do ano: festival de finais', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar os finais do ano: mates básicos, quadrado, oposição, casas-chave, peão de torre, ruptura e afogamento.',
    atividade: 'Festival de finais: estações pela sala, cada uma com uma posição. Os alunos passam em duplas e anotam o lance.',
    abertura: 'Festival de finais: tudo o que a gente aprendeu no ano!',
    teoria: [
      passo(ini, 'Neste ano: **mates básicos**, **quadrado**, **oposição**, **casas-chave**, **peão de torre**, **ruptura** e **afogamento**.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(F('Ke4 kb5 Pc5'), 'Lembra? O rei branco vai na frente do peão branco. Sua vez: ache o lance que vence!', { pose: 'curioso', interativo: { lance: 'e4d5', acerto: 'Oposição!' } }),
      passo(ini, 'Resumo: no final, o rei luta, o peão vira dama e o afogamento é a última esperança!', { pose: 'aprovando' })
    ],
    exercicios: ex('Festival', [
      lance(F('Kb3 ka1 Qe7'), M1, ['e7e1']),
      lance(F('Kg6 kf3 pb6'), EMPATA, ['g6f5']),
      lance(F('Kd6 kb8 Pb7'), VENCE, ['d6c6']),
      lance(F('Kc4 kd8 Ph5'), VENCE, ['h5h6']),
      lance(F('Ka3 ka1 Rb2 qc4'), AFOGA, ['b2b1', 'a1b1'])
    ]),
    avaliacao: [
      lance(F('Ke6 ke8 Ra1'), M1, ['a1a8']),
      lance(F('Kc3 kg3 pa2'), EMPATA, ['c3b2']),
      lance(F('Kd4 kc8 Ph3'), VENCE, ['d4e5']),
      mc('Peão de torre com o rei adversário no canto:', ['Empate', 'Vitória de quem tem o peão'], 0)
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Encerrar o ano com um torneio e uma última olhada nos finais.',
    atividade: 'Torneio de encerramento em 5 rodadas (sistema suíço) e entrega dos certificados do ano.',
    abertura: 'Último dia do ano: torneio e festa!',
    teoria: [
      passo(ini, 'Último dia: **torneio de encerramento**! Lembre: no final, o rei luta.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Antes de cada lance no final, conte: oposição, quadrado, casas-chave. E não afogue!', { pose: 'pensativo' }),
      passo(ini, 'Parabéns pelo ano! Agora vocês sabem ganhar os finais. Bom torneio!', { pose: 'comemorando' })
    ],
    exercicios: ex('Aquecimento', [
      lance(F('Kh3 kh1 Ra5'), M1, ['a5a1']),
      lance(F('Kd1 kg3 Pa3'), VENCE, ['a3a4']),
      lance(F('Kg1 kd2 pf6'), EMPATA, ['g1f2'])
    ]),
    avaliacao: [
      lance(F('Kd8 kc1 Pe2 pe7'), COME, ['d8e7']),
      lance(F('Kc6 kd8 Pd6'), VENCE, ['d6d7'])
    ] });
}

module.exports = A;
