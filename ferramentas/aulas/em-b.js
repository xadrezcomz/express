// Ensino Médio, aulas 17 a 32: aberturas e estratégia (3º bimestre) e finais, cálculo e o jogador de
// torneio (4º bimestre). As posições vêm das aulas já conferidas das outras séries (em-fontes.js),
// com o texto reescrito para a idade.
'use strict';
const { passo, mc } = require('./base');
const { T, Q } = require('./em-fontes');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });

// ================================================================ 3º BIMESTRE: aberturas e estratégia
{
  aula({ titulo: 'Aberturas com 1.e4 e5: a Italiana e a Espanhola', icone: '🇮🇹', ilustra: 'castelo',
    objetivo: 'Conhecer as duas aberturas clássicas depois de 1.e4 e5 2.Cf3 Cc6: a Italiana (3.Bc4), que mira f7, e a Espanhola (3.Bb5), que pressiona o defensor de e5.',
    atividade: 'Torneio-relâmpago temático: metade das partidas começa na Italiana, metade na Espanhola. Cada jogador joga uma de cada, com as brancas e com as pretas.',
    abertura: 'As aberturas mais antigas e mais jogadas do xadrez. Hoje, os planos de cada uma.',
    teoria: [
      T('7-09', 0, 'A **Abertura Italiana** tem mais de 400 anos: 1.e4 e5 2.Cf3 Cc6 3.Bc4.'),
      T('7-09', 1, null),
      T('7-09', 2, null),
      T('7-09', 4, null),
      T('7-14', 0, 'A **Espanhola**, ou Ruy López (o padre espanhol que a estudou em 1561): 3.Bb5.'),
      T('7-14', 1, null),
      T('7-14', 2, null),
      T('7-14', 4, null),
      passo(ini, 'Resumo: na Italiana o bispo branco mira f7; na Espanhola, ele pressiona o cavalo que defende e5. Nas duas: roque cedo e luta pelo centro com c3 e d4.', { pose: 'aprovando' })
    ],
    exercicios: ex('Italiana e Espanhola', [
      Q('7-09', 'E0'),
      Q('7-09', 'E1'),
      Q('7-09', 'E3'),
      Q('7-14', 'E1'),
      Q('7-14', 'E2'),
      Q('7-14', 'E3')
    ]),
    avaliacao: [
      Q('7-09', 'D0'),
      Q('7-14', 'D1'),
      Q('7-14', 'D2'),
      Q('7-09', 'D1')
    ] });
}
{
  aula({ titulo: 'Contra 1.e4: a Siciliana e a Francesa', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Responder a 1.e4 sem simetria: a Siciliana (1...c5), com jogo pela coluna c, e a Francesa (1...e6 e 2...d5), atacando a base da corrente de peões.',
    atividade: 'Partidas temáticas: as pretas escolhem a Siciliana ou a Francesa. No fim, cada dupla diz qual foi a coluna ou o peão que as pretas atacaram.',
    abertura: 'As pretas não precisam copiar as brancas. Duas defesas para jogar pela vitória.',
    teoria: [
      T('7-17', 0, null),
      T('7-17', 1, null),
      T('7-17', 2, null),
      T('7-17', 3, null),
      T('7-21', 0, null),
      T('7-21', 1, null),
      T('7-21', 2, null),
      T('7-21', 4, null),
      passo(ini, 'Resumo: na Siciliana, troque o peão c pelo peão d e use a coluna c; na Francesa, ataque a base da corrente com ...c5 e cuide do bispo de c8.', { pose: 'aprovando' })
    ],
    exercicios: ex('Siciliana e Francesa', [
      Q('7-17', 'E0'),
      Q('7-17', 'E1'),
      Q('7-17', 'E3'),
      Q('7-21', 'E0'),
      Q('7-21', 'E1'),
      Q('7-21', 'E3')
    ]),
    avaliacao: [
      Q('7-17', 'D0'),
      Q('7-21', 'D0'),
      Q('7-21', 'D3'),
      Q('7-17', 'D1')
    ] });
}
{
  aula({ titulo: 'Aberturas com 1.d4: o Gambito da Dama e o Londres', icone: '👑', ilustra: 'coroa',
    objetivo: 'Jogar com 1.d4: o Gambito da Dama (2.c4) e as respostas das pretas (aceitar, recusar com ...e6 ou a Eslava com ...c6), e o Sistema Londres, um plano simples e sólido.',
    atividade: 'Partidas em que as brancas abrem com 1.d4: na primeira rodada com o Gambito da Dama, na segunda com o Londres. Trocam as cores a cada rodada.',
    abertura: 'Do outro lado do tabuleiro: as aberturas de peão da dama, mais fechadas e estratégicas.',
    teoria: [
      T('7-25', 0, null),
      T('7-25', 1, null),
      T('7-25', 2, null),
      T('7-25', 3, null),
      T('7-25', 4, null),
      T('7-29', 0, null),
      T('7-29', 1, null),
      T('7-29', 3, null),
      passo(ini, 'Resumo: 1.d4 d5 2.c4 é o Gambito da Dama; as pretas aceitam, recusam com ...e6 ou jogam a Eslava com ...c6. O Londres é Bf4, e3, Cf3, Bd3, c3 e roque.', { pose: 'aprovando' })
    ],
    exercicios: ex('Gambito da Dama e Londres', [
      Q('7-25', 'E0'),
      Q('7-25', 'E1'),
      Q('7-25', 'E3'),
      Q('7-29', 'E1'),
      Q('7-29', 'E2'),
      Q('7-29', 'E4')
    ]),
    avaliacao: [
      Q('7-25', 'D1'),
      Q('7-29', 'D2'),
      Q('7-25', 'D0'),
      Q('7-29', 'D3')
    ] });
}
{
  aula({ titulo: 'Armadilhas de abertura: a isca e o golpe', icone: '🪤', ilustra: 'alarme',
    objetivo: 'Conhecer as armadilhas clássicas (Légal, o cavalo em d4, a cópia na Petrov e o Elefante) e criar o hábito de perguntar por que o adversário deixou algo de graça.',
    atividade: 'Gincana das armadilhas: cada dupla monta uma das armadilhas da aula e desafia a dupla vizinha a não cair nela. Depois, partida livre.',
    abertura: 'Na abertura, nem todo presente é presente. Hoje: as armadilhas mais famosas.',
    teoria: [
      T('7-30', 0, null),
      T('7-12', 0, null),
      T('7-12', 1, null),
      T('7-12', 2, null),
      T('7-12', 3, null),
      T('7-12', 4, null),
      T('7-30', 2, null),
      T('7-30', 3, null),
      T('7-30', 4, 'A regra de ouro: antes de pegar algo de graça, pergunte **por que** o adversário deixou. E, ao armar uma armadilha, confira se ela não é ruim para você mesmo.')
    ],
    exercicios: ex('Armadilhas', [
      Q('7-12', 'E0'),
      Q('7-12', 'E1'),
      Q('7-30', 'E1'),
      Q('7-30', 'E2'),
      Q('7-30', 'E4'),
      Q('7-30', 'E5')
    ]),
    avaliacao: [
      Q('7-12', 'D1'),
      Q('7-30', 'D1'),
      Q('7-30', 'D2'),
      Q('7-30', 'D3')
    ] });
}
{
  aula({ titulo: 'A estrutura de peões: dobrados, isolado e passado', icone: '🧱', ilustra: 'muro',
    objetivo: 'Reconhecer os peões dobrados, o peão isolado e o peão passado, e saber o plano de cada lado: atacar e bloquear as fraquezas, empurrar o passado.',
    atividade: 'Partidas com análise rápida: no lance 15, as duplas param o relógio e apontam um peão fraco de cada lado (dobrado, isolado ou atrasado). Depois, continuam a partida.',
    abertura: 'Os peões são o esqueleto da posição: eles quase não voltam atrás e decidem onde as peças ficam bem.',
    teoria: [
      T('5-18', 0, null),
      T('5-18', 1, null),
      T('9-02', 0, null),
      T('9-02', 1, null),
      T('9-02', 2, null),
      T('9-02', 4, null),
      T('5-22', 0, null),
      T('5-22', 1, null),
      passo(ini, 'Resumo: dobrados e isolados costumam ser fracos (bloqueie e ataque); o isolado é forte no meio-jogo e fraco no final; o passado precisa ser empurrado, e o do adversário, bloqueado.', { pose: 'aprovando' })
    ],
    exercicios: ex('Estrutura de peões', [
      Q('5-18', 'E0'),
      Q('5-18', 'E1'),
      Q('5-19', 'E0'),
      Q('5-19', 'E2'),
      Q('9-02', 'E0'),
      Q('5-22', 'E0')
    ]),
    avaliacao: [
      Q('5-18', 'D1'),
      Q('5-19', 'D3'),
      Q('9-02', 'E3'),
      Q('5-22', 'D0')
    ] });
}
{
  aula({ titulo: 'Peças ativas: colunas abertas, 7ª fileira e postos avançados', icone: '🛣️', ilustra: 'rua',
    objetivo: 'Pôr as peças nos lugares certos: torres nas colunas abertas e na 7ª fileira, cavalos nos postos avançados protegidos por peão.',
    atividade: 'Partidas com o "placar das peças": no fim, cada jogador ganha um ponto por torre em coluna aberta ou na 7ª fileira e por cavalo em posto avançado.',
    abertura: 'Sem tática na posição? Então melhore as peças. Hoje, as casas que as peças adoram.',
    teoria: [
      T('5-09', 0, null),
      T('5-09', 2, null),
      T('5-09', 3, null),
      T('5-10', 0, null),
      T('5-10', 1, null),
      T('5-10', 2, null),
      T('5-12', 0, null),
      T('5-12', 2, null),
      passo(ini, 'Resumo: coluna aberta é a estrada da torre, a 7ª fileira é o destino; o cavalo quer um posto avançado, protegido por peão e longe dos peões do adversário.', { pose: 'aprovando' })
    ],
    exercicios: ex('Peças ativas', [
      Q('5-09', 'E0'),
      Q('5-09', 'E2'),
      Q('5-10', 'E1'),
      Q('5-10', 'E4'),
      Q('5-12', 'E0'),
      Q('5-12', 'E3')
    ]),
    avaliacao: [
      Q('5-09', 'D0'),
      Q('5-10', 'D1'),
      Q('5-12', 'D0'),
      Q('5-12', 'D1')
    ] });
}
{
  aula({ titulo: 'Bispo bom, bispo ruim e como fazer um plano', icone: '🧭', ilustra: 'mapa',
    objetivo: 'Avaliar os bispos pela posição dos próprios peões e montar um plano com três perguntas: o que o adversário quer, onde ele é fraco e qual é a minha pior peça.',
    atividade: 'Partidas com "pausa do plano": no lance 12, cada jogador escreve em uma frase o seu plano. No fim, a dupla confere se o plano foi seguido.',
    abertura: 'Jogar bem não é só achar táticas: é saber o que fazer quando não há nenhuma.',
    teoria: [
      T('5-11', 0, null),
      T('5-11', 1, null),
      T('5-11', 2, null),
      T('5-11', 3, null),
      T('5-25', 0, null),
      T('5-25', 1, null),
      T('5-25', 2, null),
      T('5-25', 3, null),
      T('5-25', 4, null),
      T('5-25', 5, null),
      passo(ini, 'Resumo: peões na cor contrária à do seu bispo. E o plano: ameaça dele, fraqueza dele, minha pior peça, um objetivo de cada vez.', { pose: 'aprovando' })
    ],
    exercicios: ex('Bispos e plano', [
      Q('5-11', 'E0'),
      Q('5-11', 'E1'),
      Q('5-11', 'E3'),
      Q('5-25', 'E1'),
      Q('5-25', 'E2'),
      Q('5-25', 'E4')
    ]),
    avaliacao: [
      Q('5-11', 'D0'),
      Q('5-11', 'D3'),
      Q('5-25', 'D2'),
      Q('5-25', 'D0')
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 3º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar as aberturas e a estratégia do bimestre e jogar o torneio, escolhendo uma abertura de brancas e uma defesa de pretas.',
    atividade: 'Torneio suíço de 3 ou 4 rodadas (10 minutos para cada jogador). Antes da primeira rodada, cada aluno escreve o seu repertório: uma abertura com as brancas, uma defesa contra 1.e4 e uma contra 1.d4.',
    abertura: 'Hoje é dia de torneio! Com repertório escolhido e plano na cabeça.',
    teoria: [
      passo(ini, 'Neste bimestre: a **Italiana**, a **Espanhola**, a **Siciliana**, a **Francesa**, o **Gambito da Dama**, o **Londres**, as **armadilhas**, a **estrutura de peões**, as **peças ativas** e o **plano**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      T('7-12', 2, 'Aquecimento: comece o mate de Légal com o xeque do bispo branco em f7!'),
      passo(ini, 'No torneio: abertura com os princípios, um plano no meio-jogo e a checagem de segurança antes de cada lance.', { pose: 'atencao' }),
      passo(ini, 'Boa sorte e bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão do bimestre', [
      Q('7-09', 'E4'),
      Q('7-21', 'D1'),
      Q('7-25', 'D2'),
      Q('5-19', 'E1'),
      Q('5-10', 'E0'),
      Q('5-11', 'D2')
    ]),
    avaliacao: [
      Q('7-12', 'E2'),
      Q('7-17', 'D2'),
      Q('5-12', 'E2'),
      Q('9-02', 'D1')
    ] });
}

// ================================================================ 4º BIMESTRE: finais e o jogador de torneio
{
  aula({ titulo: 'Finais de peões: o quadrado e a oposição', icone: '⬛', ilustra: 'aperto',
    objetivo: 'Usar a regra do quadrado para saber se o rei alcança o peão, e a oposição para levar o rei às casas-chave e promover.',
    atividade: 'Duelo de finais: rei e peão contra rei, em várias posições sorteadas. Quem tem o peão tenta promover; quem defende tenta empatar. Troquem os lados.',
    abertura: 'Quando sobram só os reis e os peões, cada tempo conta. Duas ferramentas resolvem quase tudo.',
    teoria: [
      T('4-05', 0, null),
      T('4-05', 1, null),
      T('4-05', 2, null),
      T('4-05', 3, null),
      T('8-02', 0, null),
      T('8-02', 1, null),
      T('8-02', 2, null),
      T('8-02', 4, null),
      passo(ini, 'Resumo: o quadrado diz se o rei alcança o peão; a oposição leva o rei às casas-chave. Rei na casa-chave, peão promovido.', { pose: 'aprovando' })
    ],
    exercicios: ex('Finais de peões', [
      Q('4-05', 'E0'),
      Q('4-05', 'E1'),
      Q('4-05', 'E2'),
      Q('8-02', 'E0'),
      Q('8-02', 'E1'),
      Q('8-02', 'E2')
    ]),
    avaliacao: [
      Q('4-05', 'D0'),
      Q('8-02', 'D0'),
      Q('8-02', 'D1'),
      Q('8-02', 'D3')
    ] });
}
{
  aula({ titulo: 'Finais de torre: Lucena e Philidor', icone: '🌉', ilustra: 'predio',
    objetivo: 'Conhecer as duas posições mais importantes dos finais de torre: Lucena, para vencer construindo a ponte, e Philidor, para empatar com a torre na 3ª fileira.',
    atividade: 'Em duplas, montem a posição de Lucena: um vence, o outro defende. Depois montem Philidor e invertam os papéis. Quem conseguir em menos lances marca ponto.',
    abertura: 'Metade dos finais das partidas são de torre. Duas posições valem por muitas.',
    teoria: [
      T('8-10', 0, null),
      T('8-10', 1, null),
      T('8-10', 2, null),
      T('8-10', 3, null),
      T('8-10', 4, null),
      T('8-11', 0, null),
      T('8-11', 1, null),
      T('8-11', 2, null),
      passo(ini, 'Resumo: **Lucena** vence (xeque para afastar o rei, torre na 4ª fileira, ponte); **Philidor** empata (torre na 3ª fileira e, quando o peão avança, xeques por trás).', { pose: 'aprovando' })
    ],
    exercicios: ex('Lucena e Philidor', [
      Q('8-10', 'E1'),
      Q('8-10', 'E2'),
      Q('8-10', 'E4'),
      Q('8-11', 'E0'),
      Q('8-11', 'E2'),
      Q('8-10', 'E3')
    ]),
    avaliacao: [
      Q('8-10', 'D0'),
      Q('8-11', 'D0'),
      Q('8-11', 'D1'),
      Q('8-11', 'D2')
    ] });
}
{
  aula({ titulo: 'Cálculo: xeques, capturas e ameaças', icone: '🧮', ilustra: 'lupa',
    objetivo: 'Escolher os lances candidatos começando pelos forçantes (xeques, capturas e ameaças) e calcular cada um até uma posição tranquila antes de jogar.',
    atividade: 'Partidas com a "regra dos três candidatos": nos lances importantes, o jogador diz em voz baixa três candidatos antes de escolher um. O adversário pode pedir para ouvir uma vez por partida.',
    abertura: 'A diferença entre achar e não achar uma combinação é olhar os lances certos primeiro.',
    teoria: [
      T('6-04', 0, null),
      T('6-04', 1, null),
      T('6-04', 2, null),
      T('6-04', 3, null),
      T('9-12', 1, null),
      T('9-12', 2, null),
      T('9-12', 3, null),
      T('9-12', 4, null),
      passo(ini, 'Resumo: **xeques, capturas e ameaças** primeiro, até os que parecem malucos. Calcule até o fim, compare e só então jogue.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cálculo', [
      Q('6-04', 'E0'),
      Q('6-04', 'E1'),
      Q('6-04', 'E2'),
      Q('9-12', 'E0'),
      Q('9-12', 'E1'),
      Q('9-12', 'E3')
    ]),
    avaliacao: [
      Q('6-04', 'D0'),
      Q('6-04', 'D1'),
      Q('9-12', 'D0'),
      Q('6-04', 'D2')
    ] });
}
{
  aula({ titulo: 'Profilaxia e a checagem de segurança', icone: '🔍', ilustra: 'lupa',
    objetivo: 'Pensar também pelo adversário: impedir o plano dele antes que aconteça (profilaxia) e fazer a checagem de segurança antes de cada lance para não cometer erros grosseiros.',
    atividade: 'Partidas com a "pergunta obrigatória": antes de cada lance, o jogador responde para si mesmo "o que ele ameaça?". Se o adversário ganhar material por descuido, ele marca um ponto extra.',
    abertura: 'A maioria das partidas não é ganha por quem joga o melhor lance, mas perdida por quem joga o pior.',
    teoria: [
      T('9-10', 0, null),
      T('9-10', 1, null),
      T('9-10', 2, null),
      T('9-10', 3, null),
      T('9-15', 0, null),
      T('9-15', 1, null),
      T('9-15', 2, null),
      T('9-15', 3, null),
      passo(ini, 'Resumo: descubra o plano do adversário e impeça-o antes; e, antes de soltar a peça, olhe os xeques, as capturas e as peças sem defesa.', { pose: 'aprovando' })
    ],
    exercicios: ex('Profilaxia e segurança', [
      Q('9-10', 'E0'),
      Q('9-10', 'E1'),
      Q('9-10', 'E3'),
      Q('9-15', 'E0'),
      Q('9-15', 'E2'),
      Q('9-10', 'E2')
    ]),
    avaliacao: [
      Q('9-10', 'D0'),
      Q('9-15', 'D0'),
      Q('9-10', 'D1'),
      Q('9-15', 'D2')
    ] });
}
{
  aula({ titulo: 'Partidas famosas: a Imortal e a Partida do Século', icone: '📜', ilustra: 'estrela',
    objetivo: 'Conhecer duas partidas históricas, Anderssen x Kieseritzky (1851) e Byrne x Fischer (1956), e a lição das duas: uma peça vale o que ela faz.',
    atividade: 'Em duplas, reproduzam no tabuleiro os lances finais da Imortal a partir da posição do projetor. Depois, partida livre: quem fizer um sacrifício que funcione mostra para a turma.',
    abertura: 'Algumas partidas atravessam os séculos. Hoje, duas delas.',
    teoria: [
      T('9-18', 0, null),
      T('9-18', 1, null),
      T('9-18', 2, null),
      T('9-18', 3, null),
      T('9-21', 0, null),
      T('9-21', 1, null),
      T('9-21', 2, null),
      T('9-21', 4, null),
      passo(ini, 'Resumo: Anderssen sacrificou quase tudo e Fischer entregou a dama, porque as peças deles estavam **ativas** contra o rei. Material é importante; atividade, às vezes, é mais.', { pose: 'aprovando' })
    ],
    exercicios: ex('Partidas famosas', [
      Q('9-18', 'E0'),
      Q('9-18', 'E2'),
      Q('9-18', 'E1'),
      Q('9-21', 'E0'),
      Q('9-21', 'E2'),
      Q('9-21', 'E1')
    ]),
    avaliacao: [
      Q('9-18', 'D0'),
      Q('9-21', 'D0'),
      Q('9-18', 'D1'),
      Q('9-21', 'D2')
    ] });
}
{
  aula({ titulo: 'O jogador de torneio: regras, empates, tempo e rating', icone: '📋', ilustra: 'balanca',
    objetivo: 'Conhecer as regras de competição (peça tocada, ajusto, árbitro), os tipos de empate, a divisão do tempo no relógio e o que é o rating.',
    atividade: 'Simulado de torneio oficial: súmula, relógio com acréscimo, "peça tocada, peça jogada" valendo e um aluno como árbitro a cada rodada.',
    abertura: 'Hoje a gente aprende a jogar torneio de verdade: as regras, os empates e o relógio.',
    teoria: [
      T('5-06', 0, null),
      T('5-06', 3, null),
      T('5-04', 2, 'Os empates: além do afogamento e do acordo entre os jogadores, há a **repetição**: a mesma posição três vezes, com o mesmo jogador para jogar.'),
      T('5-04', 3, 'A **regra dos 50 lances**: 50 lances de cada lado sem nenhuma captura e sem nenhum lance de peão também é empate.'),
      T('5-04', 4, 'E o **material insuficiente**: rei e bispo contra rei não conseguem dar mate. Empate!'),
      T('9-26', 0, null),
      T('9-26', 2, null),
      passo(ini, 'O **rating** é um número que mede a força do jogador: sobe quando você vence e desce quando perde, mais ou menos conforme a força do adversário. O rating oficial internacional é o da **FIDE**.', { pose: 'pensativo', ilustra: 'escada' }),
      passo(ini, 'Resumo: peça tocada é peça jogada; empata-se por afogamento, acordo, repetição, 50 lances ou material insuficiente; divida o tempo; e o rating sobe com bons resultados.', { pose: 'aprovando' })
    ],
    exercicios: ex('Regras e tempo', [
      Q('5-06', 'E0'),
      Q('5-06', 'E2'),
      Q('5-04', 'E0'),
      Q('5-04', 'E1'),
      Q('5-04', 'E2'),
      Q('9-26', 'E4')
    ]),
    avaliacao: [
      Q('5-06', 'D2'),
      Q('5-04', 'D2'),
      Q('9-26', 'D1'),
      Q('5-04', 'E4')
    ] });
}
{
  aula({ titulo: 'Revisão do ano: do mate básico à combinação', icone: '🧩', ilustra: 'quebracabeca',
    objetivo: 'Revisar o ano inteiro em problemas: mates, táticas, finais e cálculo, misturados como numa partida de verdade.',
    atividade: 'Gincana de problemas em equipes: o professor projeta um problema por vez (mate, tática ou final); a equipe que resolver primeiro, explicando a ideia, marca ponto. No fim, partida livre.',
    abertura: 'Um ano de xadrez em uma aula: vamos ver quanto vocês evoluíram.',
    teoria: [
      passo(ini, 'Neste ano: os **fundamentos**, as **táticas**, as **aberturas e a estratégia** e os **finais** com o jogo de torneio. Hoje, tudo junto.', { pose: 'apresentando', ilustra: 'quebracabeca' }),
      T('6-11', 2, 'Para fechar, a combinação mais bonita dos padrões de mate: a de **Philidor**. O cavalo branco salta para h6 com xeque duplo, e o rei preto vai para h8.'),
      T('6-11', 3, null),
      T('6-11', 4, null),
      T('6-11', 5, null),
      passo(ini, 'Resumo do ano: **xeques, capturas e ameaças**; peças ativas e um plano; e, no final, o rei vira uma peça de ataque.', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão do ano', [
      Q('3-28', 'E0'),
      Q('6-12', 'D0'),
      Q('6-19', 'E1'),
      Q('4-05', 'E4'),
      Q('8-02', 'E4'),
      Q('9-12', 'D1')
    ]),
    avaliacao: [
      Q('6-11', 'D1'),
      Q('6-11', 'D2'),
      Q('4-05', 'D2'),
      Q('6-04', 'D3')
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Encerrar o ano com um torneio oficial da turma, com súmula, relógio, árbitro e premiação.',
    atividade: 'Torneio suíço de 4 ou 5 rodadas (10 minutos mais 5 segundos de acréscimo para cada jogador), com súmula e árbitro. No fim, premiação e o ranking final do ano.',
    abertura: 'Último dia do ano: torneio de encerramento!',
    teoria: [
      passo(ini, 'Torneio de encerramento! Súmula, relógio com acréscimo e árbitro, como num torneio oficial.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Lembre: princípios na abertura, plano no meio-jogo, checagem de segurança antes de cada lance e o rei ativo no final.', { pose: 'atencao' }),
      passo(ini, 'Obrigado pelo ano! Boa sorte e bom torneio.', { pose: 'aprovando', ilustra: 'festa' })
    ],
    exercicios: ex('Aquecimento', [
      Q('9-26', 'E0'),
      Q('9-26', 'E1'),
      Q('9-26', 'E3')
    ]),
    avaliacao: [
      Q('9-26', 'D0'),
      mc('Antes de soltar a peça, a checagem de segurança olha…', ['Os xeques, as capturas e as peças sem defesa', 'Só os meus ataques', 'O relógio do adversário'], 0)
    ] });
}

module.exports = A;
