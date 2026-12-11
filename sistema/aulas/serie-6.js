// Gerado por ferramentas/gera-aulas.js 6 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['6'] = {
 "serie": "6",
 "nome": "6º ano",
 "idade": "11 e 12 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano das combinações: táticas, sacrifícios, eliminação do defensor, desvio e atração no 1º bimestre; mates em 2 (corredor, sufocado, baterias, torre e cavalo, sacrifício de dama, dois bispos e os mates clássicos de Greco, Damiano, dragona e Lolli) no 2º; mates em 3, caça ao rei, f7, h7 e sacrifícios para abrir o rei no 3º; o ataque ao rei rocado e a defesa no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Revisão e combinações",
  "Mates em 2",
  "Mates em 3 e sacrifícios clássicos",
  "O ataque ao rei rocado"
 ],
 "aulas": [
  {
   "id": "6-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: as peças, as regras e as táticas",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate, o afogamento e as táticas básicas.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre; quando aparecer uma tática, o veterano mostra o nome dela.",
   "abertura": "Bem-vindos ao 6º ano! Este é o ano das combinações, mas antes a gente relembra tudo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 6º ano: o ano das **combinações**! Antes, vamos relembrar tudo.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "vazio",
     "texto": "O **tabuleiro** tem 64 casas: 8 **colunas** (as letras, de a até h) e 8 **fileiras** (os números, de 1 até 8). Cada casa tem um nome, a letra da coluna junto com o número da fileira: esta é a casa **e4**. Para montar, lembre: a casa do canto, à **direita** de cada jogador, é sempre **clara**.",
     "pose": "apresentando",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "h1",
        "a8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Cada jogador começa com **16 peças**: 8 peões na frente e, atrás deles, as torres nos cantos, depois os cavalos, os bispos e, no meio, a dama e o rei. A dama começa na casa da **sua cor**: a dama branca na casa clara, a preta na escura. As **brancas** sempre começam, e cada jogador faz **um lance por vez**.",
     "destaques": [
      {
       "casas": [
        "d1",
        "d8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3R4/8/8/7K w - - 0 1",
     "texto": "A **torre** anda em **linha reta**: para a frente, para trás e para os lados, quantas casas quiser, até a beira do tabuleiro. Daqui ela alcança a coluna d inteira e a 4ª fileira inteira. A torre vale **5 pontos**.",
     "setas": [
      {
       "de": "d4",
       "para": "d8",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "h4",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/3P4/8/3R1n2/8/8/7K w - - 0 1",
     "texto": "Nenhuma peça (só o cavalo, já vamos ver) pode **pular** as outras: o peão branco em d6 fecha o caminho da torre. Mas quando o caminho termina numa peça do **adversário**, dá para **capturar**: a peça vai para aquela casa e tira a outra do jogo. Todas as peças capturam assim.",
     "setas": [
      {
       "de": "d4",
       "para": "d5",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "f4",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "k7/8/3P4/8/3R1n2/8/8/7K w - - 0 1",
     "texto": "Sua vez: capture o cavalo preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4f4",
      "acerto": "Capturou! A torre ficou no lugar do cavalo."
     }
    },
    {
     "fen": "k7/8/8/8/3B4/8/8/7K w - - 0 1",
     "texto": "O **bispo** anda na **diagonal**, quantas casas quiser. Ele nunca muda de cor: este bispo está numa casa escura e vai andar sempre pelas casas escuras. Por isso cada jogador tem dois bispos, um das casas claras e um das escuras. O bispo vale **3 pontos**.",
     "setas": [
      {
       "de": "d4",
       "para": "a7",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "h8",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "a1",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "g1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3Q4/8/8/7K w - - 0 1",
     "texto": "A **dama** junta a torre e o bispo: anda em linha reta **e** na diagonal, nas 8 direções, quantas casas quiser. Daqui ela alcança 27 casas! É a peça mais forte, vale **9 pontos**, e por isso a gente cuida muito bem dela.",
     "setas": [
      {
       "de": "d4",
       "para": "d8",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "h4",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "a7",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "h8",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "a1",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "g1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/3K4/8/8/8 w - - 0 1",
     "texto": "O **rei** anda só **uma casa**, para qualquer lado. Ele é a peça mais importante do jogo, e por isso **nunca** pode ir para uma casa atacada: aqui a torre preta ataca a coluna e, então o rei não pode ir para e3, e4 nem e5. Pelo mesmo motivo, os dois reis nunca ficam encostados.",
     "destaques": [
      {
       "casas": [
        "c4",
        "d3",
        "d5",
        "c3",
        "c5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "e3",
        "e4",
        "e5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "O **cavalo** anda em **\"L\"**: duas casas em linha reta e mais uma para o lado. Daqui ele tem 8 casas para ir. Repare que ele sempre troca a cor da casa: sai de uma escura e cai numa clara. O cavalo vale **3 pontos**, o mesmo que o bispo.",
     "setas": [
      {
       "de": "d4",
       "para": "e2",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "f3",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "c2",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "b3",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "e6",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "f5",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "c6",
       "cor": "verde"
      },
      {
       "de": "d4",
       "para": "b5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "E o cavalo é a **única** peça que **pula** as outras. No começo da partida, os peões estão na frente de todo mundo, mas o cavalo já pode sair por cima deles: de b1 para a3 ou c3, de g1 para f3 ou h3.",
     "setas": [
      {
       "de": "b1",
       "para": "c3",
       "cor": "verde"
      },
      {
       "de": "b1",
       "para": "a3",
       "cor": "verde"
      },
      {
       "de": "g1",
       "para": "h3",
       "cor": "verde"
      },
      {
       "de": "g1",
       "para": "f3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/2P5/8/8/4P3/7K w - - 0 1",
     "texto": "O **peão** anda **só para a frente**, uma casa por vez, e **nunca volta**. No **primeiro lance** de cada peão, ele pode andar **duas** casas: o peão de e2 pode ir para e3 ou e4. O de c5, que já andou, só vai para c6. O peão vale **1 ponto**.",
     "setas": [
      {
       "de": "e2",
       "para": "e4",
       "cor": "verde"
      },
      {
       "de": "c5",
       "para": "c6",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/3ppp2/4P3/8/8/7K w - - 0 1",
     "texto": "O peão é a única peça que **captura diferente** de como anda: ele captura na **diagonal**, uma casa para a frente. Aqui o peão de e4 está **bloqueado** pelo peão preto em e5 e não pode andar, mas pode capturar em d5 ou em f5.",
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "f5",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/2P5/8/8/8/8/8/7K w - - 0 1",
     "texto": "Quando o peão chega à **última fileira**, ele é **promovido**: vira dama, torre, bispo ou cavalo, quem escolhe é o jogador. Quase sempre a escolha é a **dama**, a peça mais forte.",
     "setas": [
      {
       "de": "c7",
       "para": "c8",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/2P5/8/8/8/8/8/7K w - - 0 1",
     "texto": "Sua vez: promova o peão branco a dama!",
     "pose": "curioso",
     "interativo": {
      "lance": "c7c8q",
      "acerto": "Promoção! O peão virou dama."
     }
    },
    {
     "fen": "6k1/8/8/8/8/8/8/R3K2R w KQ - 0 1",
     "texto": "O **roque** é o único lance em que duas peças se mexem juntas: o rei anda **duas casas** para o lado de uma torre, e essa torre passa para o outro lado dele. Para a direita é o **roque pequeno**, para a esquerda o **roque grande**. Ele serve para proteger o rei e colocar a torre no jogo.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e1",
       "para": "g1",
       "cor": "amarelo"
      },
      {
       "de": "e1",
       "para": "c1",
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "e1g1"
     ]
    },
    {
     "fen": "5rk1/8/8/8/8/8/8/R3K2R w KQ - 0 1",
     "texto": "As regras do roque: o rei e aquela torre **ainda não se mexeram**, não há peças entre eles, o rei **não está em xeque** e não **passa** por casa atacada. Aqui a torre preta ataca f1, então o roque pequeno está proibido; o roque grande pode.",
     "setas": [
      {
       "de": "f8",
       "para": "f1",
       "cor": "vermelho"
      },
      {
       "de": "e1",
       "para": "c1",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f1",
        "g1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2k5/8/8/3pP3/8/8/8/7K w - d6 0 1",
     "texto": "O **en passant**: quando um peão anda **duas casas** e para **ao lado** de um peão adversário, esse peão pode capturá-lo como se ele tivesse andado só uma. O peão preto acabou de ir de d7 para d5. Só vale no lance logo em seguida: depois, a chance passa.",
     "pose": "surpreso",
     "setas": [
      {
       "de": "e5",
       "para": "d6",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2k5/8/8/3pP3/8/8/8/7K w - d6 0 1",
     "texto": "Sua vez: capture en passant com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5d6",
      "acerto": "En passant! O peão preto saiu do tabuleiro."
     }
    },
    {
     "fen": "4kb2/8/8/8/8/8/r3R3/6K1 b - - 0 1",
     "texto": "**Xeque** é quando o rei está sendo atacado. Quem está em xeque é **obrigado** a sair dele, e só há três jeitos: **fugir** com o rei, **tapar** o caminho com outra peça, ou **capturar** a peça que dá o xeque. Aqui o rei preto tem os três: fugir para d8, tapar com o bispo em e7 ou capturar a torre.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e2",
       "para": "e8",
       "cor": "vermelho"
      },
      {
       "de": "e8",
       "para": "d8",
       "cor": "azul"
      },
      {
       "de": "f8",
       "para": "e7",
       "cor": "azul"
      },
      {
       "de": "a2",
       "para": "e2",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "4kb2/8/8/8/8/8/r3R3/6K1 b - - 0 1",
     "texto": "Sua vez: tire o rei preto do xeque capturando a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a2e2",
      "acerto": "Isso! Capturar quem dá o xeque costuma ser a melhor defesa."
     }
    },
    {
     "fen": "1k6/8/1K6/8/8/8/8/4Q3 w - - 0 1",
     "texto": "**Xeque-mate** é o xeque **sem saída**: o rei não consegue fugir, não dá para tapar e não dá para capturar quem ataca. Quem dá o xeque-mate **vence** a partida: é o objetivo do jogo! Sua vez: dê o xeque-mate com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1e8",
      "acerto": "Xeque-mate!"
     }
    },
    {
     "fen": "k7/8/1QK5/8/8/8/8/8 b - - 0 1",
     "texto": "Cuidado com o **afogamento**: o rei **não** está em xeque, mas quem tem a vez não tem nenhum lance permitido. O rei preto não pode ir para a7, b7 nem b8, e não tem outra peça. Aí a partida termina **empatada**!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "a7",
        "b7",
        "b8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/5k2/8/3K4/8/8/8 w - - 0 1",
     "texto": "A partida também empata quando os jogadores **combinam** o empate, quando a **mesma posição se repete três vezes**, ou quando ninguém tem peças para dar mate, como aqui: só os dois reis, e um rei sozinho nunca consegue dar xeque-mate.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Para lembrar os valores: **peão 1**, **cavalo 3**, **bispo 3**, **torre 5** e **dama 9**. O rei não tem valor, porque ele nunca sai do jogo. Antes de capturar ou de trocar, conte os pontos: trocar o cavalo (3) pela torre (5) é bom negócio!",
     "pose": "aprovando"
    },
    {
     "fen": "5k2/2q5/4N3/8/8/8/8/7K b - - 0 1",
     "texto": "E as táticas, que vamos usar o ano inteiro: o **garfo** ataca duas peças de uma vez. Aqui o cavalo branco ataca o rei preto e a dama preta!",
     "setas": [
      {
       "de": "e6",
       "para": "f8",
       "cor": "vermelho"
      },
      {
       "de": "e6",
       "para": "c7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Neste ano, a gente junta as táticas em **combinações**: lances fortes, muitas vezes com sacrifício, que obrigam o adversário e terminam em mate ou em ganho de material.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/3N4/8/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "e3",
       "f4",
       "c3",
       "b4",
       "e7",
       "f6",
       "c7",
       "b6"
      ],
      "origem": "d5"
     },
     {
      "tipo": "multipla",
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 1,
      "fen": "7k/6Q1/5K2/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/1q6/5PPP/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/2q5/3N4/8/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Ache o garfo do cavalo branco",
      "solucao": [
       "d5e7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O que é uma combinação?",
      "opcoes": [
       "Uma peça que anda em L",
       "Uma sequência forçada de lances, muitas vezes com sacrifício"
      ],
      "correta": 1
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6rk/6pp/8/q5N1/8/8/6PP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "g5f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/3k3q/8/8/8/6PP/R5K1 w - - 0 1",
     "pergunta": "Ache o espeto da torre branca",
     "solucao": [
      "a1a6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Xeque, mate ou afogamento?",
     "opcoes": [
      "Xeque",
      "Xeque-mate",
      "Empate por afogamento"
     ],
     "correta": 2,
     "fen": "k7/2Q5/K7/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Afogamento é…",
     "opcoes": [
      "Empate",
      "Vitória de quem afogou"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Revisão das táticas",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Relembrar garfo, cravada, espeto, ataque descoberto e xeque duplo: as peças que formam as combinações.",
   "atividade": "Caça às táticas: nas partidas da turma, quem achar uma tática (sua ou do adversário) anota o nome dela na súmula.",
   "abertura": "Antes das combinações, as táticas que já conhecemos!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje: as táticas que você já conhece. Elas são as **peças** das combinações!",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "4k3/pp5p/2n5/1B6/3P4/8/6PP/6K1 w - - 0 1",
     "texto": "A **cravada**: o cavalo preto não pode sair, porque o rei preto ficaria em xeque. Sua vez: ataque o cavalo cravado com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d5",
      "acerto": "O cavalo preto cravado não tem como fugir!"
     }
    },
    {
     "fen": "6q1/p7/8/3k4/8/8/6PP/3B2K1 w - - 0 1",
     "texto": "O **espeto**: o bispo branco dá xeque, o rei preto sai, e a dama preta, que estava atrás, fica exposta.",
     "animacao": [
      "d1b3",
      "d5d4",
      "b3g8"
     ]
    },
    {
     "fen": "2q1k3/p4ppp/8/8/4N3/8/6PP/4R1K1 w - - 0 1",
     "texto": "O **xeque duplo**: o cavalo branco salta para d6, dá xeque e ainda abre a torre branca. Contra dois xeques, só o rei pode fugir.",
     "animacao": [
      "e4d6",
      "e8d7",
      "d6c8"
     ]
    },
    {
     "fen": "2q5/5ppk/8/8/4N3/3B4/6PP/6K1 w - - 0 1",
     "texto": "Sua vez: **ataque descoberto**! O cavalo branco sai, o bispo branco dá xeque, e o cavalo ataca a dama preta.",
     "pose": "curioso",
     "interativo": {
      "lance": "e4d6",
      "acerto": "Descoberto! A dama preta cai."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: garfo, cravada, espeto, descoberto e xeque duplo. Procure sempre os **xeques**, as **capturas** e as **ameaças**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ache a tática",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r3k3/6pp/8/1N6/8/8/6PP/7K w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "b5c7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/p6p/3p4/4n3/8/3P4/6PP/4R1K1 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d3d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1r4k1/p5pp/2n1n3/8/3P4/8/6PP/1B3RK1 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d4d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Num xeque duplo, o adversário…",
      "opcoes": [
       "Pode capturar uma das peças",
       "Só pode mover o rei"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "8/8/q3k3/8/8/8/PP6/1K5R w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "h1h6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1q5k/5p1p/8/4R3/8/8/1B4PP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "e5e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5q2/kpp5/8/8/3N4/4B3/PP6/1K6 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "d4e6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/5q2/4N3/8/8/PPP5/1K6 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "e5d7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual tática ataca duas peças ao mesmo tempo?",
     "opcoes": [
      "O garfo",
      "O roque"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "O que é uma combinação",
   "icone": "🧩",
   "ilustra": "quebracabeca",
   "objetivo": "Entender a combinação: uma tática que quase funciona, e o sacrifício que a faz funcionar.",
   "atividade": "Partidas com o \"radar de sacrifício\": antes de cada lance, o aluno pergunta se algum sacrifício faria uma tática funcionar.",
   "abertura": "Hoje a gente aprende a dar peças de presente... para ganhar mais!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Combinação** é uma sequência de lances **forçados**, quase sempre com um **sacrifício**, que termina em mate ou em ganho de material.",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "Olhe: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6, no rei e na dama pretos.",
     "setas": [
      {
       "de": "d4",
       "para": "e6",
       "cor": "amarelo"
      },
      {
       "de": "e6",
       "para": "f8",
       "cor": "vermelho"
      },
      {
       "de": "e6",
       "para": "c7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "O sacrifício leva o rei preto para lá: a torre branca captura em f8 com xeque, e o rei preto é obrigado a recapturar.",
     "animacao": [
      "f1f8",
      "g8f8"
     ]
    },
    {
     "fen": "5k2/ppq3pp/8/8/3N4/8/PP4PP/6K1 w - - 0 1",
     "texto": "Agora vem o garfo: o cavalo branco salta para e6 com xeque e ganha a dama preta!",
     "animacao": [
      "d4e6",
      "f8e7",
      "e6c7"
     ]
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "Sua vez: comece a combinação! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "f1f8",
      "acerto": "Sacrifício! O rei preto vai para f8, e o garfo vem a seguir."
     }
    },
    {
     "fen": "inicial",
     "texto": "Toda combinação tem uma **ideia** (o garfo), um **obstáculo** (o rei preto não estava em f8) e um **sacrifício** que tira o obstáculo.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: veja a tática que quase funciona. Depois pergunte: que sacrifício faz ela funcionar?",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Combinações",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1kr5/pp3qpp/8/8/4N3/8/PP4PP/1KR5 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "c1c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "q5k1/5ppp/3N4/8/8/4R2P/5PP1/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "e3e8",
       "a8e8",
       "d6e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/1R1N1ppp/8/8/5q2/7p/5PPP/7K w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "b7b8",
       "f4b8",
       "d7b8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Numa combinação, o sacrifício serve para…",
      "opcoes": [
       "Forçar o adversário a fazer o que você quer",
       "Dar peças de presente sem motivo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1Q3rk1/5p1p/5qp1/4B3/8/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "b8f8",
       "g8f8",
       "e5f6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1k5q/ppp5/4N3/8/8/P2R4/1PP5/1K6 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "d3d8",
      "h8d8",
      "e6d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4Qrk1/5p1p/6p1/N4p2/8/1q6/5PPP/6K1 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "e8f8",
      "g8f8",
      "a5b3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4q1k1/5p1p/6p1/7p/1R3B2/7P/N4PP1/6K1 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "b4b8",
      "e8b8",
      "f4b8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "As três partes de uma combinação são…",
     "opcoes": [
      "Abertura, meio e final",
      "A ideia, o obstáculo e o sacrifício"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "6-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "Lances forçados: xeques, capturas e ameaças",
   "icone": "🔍",
   "ilustra": "lupa",
   "objetivo": "Procurar as combinações pelos lances que mais forçam: primeiro os xeques, depois as capturas, depois as ameaças.",
   "atividade": "Partidas com a regra do \"XCA\": antes de jogar, o aluno conta em voz baixa os xeques, as capturas e as ameaças que tem.",
   "abertura": "Quem força, manda! Hoje a gente aprende a procurar os lances que forçam.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Numa combinação, o adversário tem pouca escolha. Os lances que mais **forçam** são os **xeques**: ele precisa responder.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "inicial",
     "texto": "A ordem para procurar: **xeques**, depois **capturas**, depois **ameaças**. Olhe todos, até os que parecem malucos!",
     "pose": "pensativo"
    },
    {
     "fen": "5r1k/p5pp/7N/3Q4/8/8/6PP/6K1 w - - 0 1",
     "texto": "Aqui as brancas têm 2 lances que dão xeque. Um deles parece maluco: a dama branca em g8!",
     "setas": [
      {
       "de": "h6",
       "para": "f7",
       "cor": "amarelo"
      },
      {
       "de": "d5",
       "para": "g8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "5r1k/p5pp/7N/3Q4/8/8/6PP/6K1 w - - 0 1",
     "texto": "A torre preta é obrigada a capturar a dama branca... e o cavalo branco dá mate em f7! O rei preto fica sufocado pelas próprias peças.",
     "animacao": [
      "d5g8",
      "f8g8",
      "h6f7"
     ]
    },
    {
     "fen": "5r1k/p5pp/7N/3Q4/8/8/6PP/6K1 w - - 0 1",
     "texto": "Sua vez: faça a combinação! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "d5g8",
      "acerto": "O xeque maluco era o certo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeques, capturas e ameaças. Quem só olha os lances \"normais\" não acha as combinações.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Os lances que forçam",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quantos lances das brancas dão xeque?",
      "opcoes": [
       "0",
       "1",
       "2"
      ],
      "correta": 1,
      "fen": "3r2k1/5ppp/8/8/8/2N5/5PPP/3Q2K1 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/1R3ppp/1q6/8/8/7P/1R3PP1/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b7b8",
       "b6b8",
       "b2b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/7r/7B/1r6/R4PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a2a8",
       "b3b8",
       "a8b8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na hora de procurar uma combinação, o que se olha primeiro?",
      "opcoes": [
       "Os lances de peão",
       "Os xeques"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos lances das brancas dão xeque?",
      "opcoes": [
       "3",
       "1",
       "2"
      ],
      "correta": 2,
      "fen": "6k1/5ppp/8/8/2B5/8/5PPP/3R2K1 w - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/5ppp/2R5/5q2/8/8/5PPP/2R4K w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c6c8",
      "f5c8",
      "c1c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/ppp3R1/6q1/8/8/P7/1PP3R1/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "g7g8",
      "g6g8",
      "g2g8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantos lances das brancas dão xeque?",
     "opcoes": [
      "0",
      "1",
      "2"
     ],
     "correta": 1,
     "fen": "5rk1/5ppp/8/4N3/8/1Q6/6PP/7K w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "A ordem para procurar é…",
     "opcoes": [
      "Xeques, capturas e ameaças",
      "Ameaças, peões e roque"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "Eliminação do defensor e desvio",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Achar a peça que defende tudo e eliminá-la (ou desviá-la) com um sacrifício.",
   "atividade": "Partidas em que, a cada 5 lances, os dois param e apontam a peça adversária mais importante na defesa.",
   "abertura": "Toda defesa tem uma peça que segura tudo. Hoje a gente tira ela do caminho!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Muitas vezes uma peça adversária faz um trabalho importante: defende uma casa ou outra peça. **Eliminar** é capturá-la; **desviar** é obrigá-la a sair.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "1Q3rk1/p3nppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "A torre preta de f8 defende a última fileira. Sem ela, a torre branca daria mate em d8.",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1Q3rk1/p3nppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "A dama branca elimina a defensora com xeque, e o rei preto é obrigado a recapturar...",
     "animacao": [
      "b8f8",
      "g8f8"
     ]
    },
    {
     "fen": "5k2/p3nppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "...e agora a torre branca dá mate em d8! O cavalo preto não alcança d8.",
     "animacao": [
      "d1d8"
     ]
    },
    {
     "fen": "3qr1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1",
     "texto": "Aqui a dama preta defende a torre preta de e8. Sua vez: capture a torre preta com a dama branca! Se a dama preta recapturar, ela sai de d8.",
     "pose": "curioso",
     "interativo": {
      "lance": "e2e8",
      "acerto": "A dama preta é desviada para e8, e a torre branca dá mate!"
     }
    },
    {
     "fen": "4q1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
     "texto": "A dama preta recapturou: a torre branca captura em e8, e é mate.",
     "animacao": [
      "e1e8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ache a peça que defende tudo. Depois elimine ou desvie essa peça, mesmo que custe a sua dama!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Tire o defensor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1kr3Q1/pppn3p/8/8/8/8/PPP5/1K2R3 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g8c8",
       "b8c8",
       "e1e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k1rq3/ppp5/8/8/8/8/PPPQ4/1K1R4 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d2d8",
       "e8d8",
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3Q1rk1/5ppp/5n2/8/8/8/5PPP/q4RK1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "d8f8",
       "g8f8",
       "f1a1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Eliminar o defensor é…",
      "opcoes": [
       "Capturar a peça que defende",
       "Defender a sua peça"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2Q2rk1/5p1p/6p1/3Rq3/8/8/5PPP/6Kn w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "c8f8",
       "g8f8",
       "d5e5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5rk1/5ppp/n7/1p4rR/1Q6/8/5PPP/7K w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "b4f8",
      "g8f8",
      "h5g5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6kN/5ppp/8/8/r2r4/2R4P/5PP1/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c3c8",
      "d4d8",
      "c8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr1Q3/ppp5/2n5/8/8/8/PPP5/1KR4q w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "e8c8",
      "b8c8",
      "c1h1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A torre preta defende a última fileira. Um bom plano é…",
     "opcoes": [
      "Eliminar ou desviar essa torre",
      "Ignorar a torre"
     ],
     "correta": 0,
     "fen": "4r1k1/5ppp/8/8/1Q6/8/5PPP/3R2K1 w - - 0 1"
    }
   ]
  },
  {
   "id": "6-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "Atração: trazer a peça para a armadilha",
   "icone": "🧲",
   "ilustra": "aperto",
   "objetivo": "Usar o sacrifício para atrair o rei ou a dama adversária para uma casa ruim: onde há mate ou garfo.",
   "atividade": "Partidas com caça ao sacrifício: quem conseguir uma atração ganha um ponto extra na súmula da turma.",
   "abertura": "Hoje a gente aprende a pôr uma isca no tabuleiro!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Atração**: com um sacrifício, você obriga uma peça adversária a ir para uma casa ruim, onde ela sofre um garfo ou leva mate.",
     "pose": "apresentando",
     "ilustra": "aperto"
    },
    {
     "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
     "texto": "Este é o mate de **Anastácia**: o cavalo branco de e7 guarda as casas de fuga, e falta só trazer o rei preto para h7.",
     "destaques": [
      {
       "casas": [
        "g8",
        "g6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
     "texto": "A dama branca se sacrifica em h7! O rei preto é obrigado a capturar, e a torre branca dá mate em h3.",
     "animacao": [
      "h5h7",
      "h8h7",
      "e3h3"
     ]
    },
    {
     "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
     "texto": "Sua vez: faça o sacrifício de atração! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "h5h7",
      "acerto": "Atraído! Agora a torre branca dá o mate."
     }
    },
    {
     "fen": "q5k1/5ppp/3N4/8/8/4R2P/5PP1/6K1 w - - 0 1",
     "texto": "A atração também ganha material: a torre branca se oferece em e8, a dama preta captura... e o cavalo branco a captura.",
     "animacao": [
      "e3e8",
      "a8e8",
      "d6e8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: se a peça adversária estivesse **naquela** casa, haveria um mate ou um garfo? Então atraia ela para lá!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Atração",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k3r3/pppN3p/8/Q7/8/3R4/1PP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a5a7",
       "a8a7",
       "d3a3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/ppp1N1R1/8/8/2q5/p7/PPP5/K7 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "g7g8",
       "c4g8",
       "e7g8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k1q4/p1p5/1p6/p7/2B3R1/P7/1PP4N/1K6 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "g4g8",
       "d8g8",
       "c4g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na atração, o sacrifício…",
      "opcoes": [
       "Leva a peça adversária para uma casa ruim",
       "Protege o seu rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "3R1rk1/5ppp/2N5/8/b7/8/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c6e7",
       "g8h8",
       "d8f8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr1R3/ppp5/5N2/8/7b/8/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f6d7",
      "b8a8",
      "e8c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k5q/ppp5/4N3/8/8/P2R4/1PP5/1K6 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "d3d8",
      "h8d8",
      "e6d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/p3Nppk/8/3R4/8/8/1q3PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d5h5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Atrair o rei para uma casa onde há garfo é…",
     "opcoes": [
      "Uma atração",
      "Um roque"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Sacrifício para ganhar material",
   "icone": "💰",
   "ilustra": "moedas",
   "objetivo": "Entregar uma peça para ganhar outra maior: calcular até o fim e contar o material.",
   "atividade": "Partidas valendo pontos de material: no fim, cada um conta quanto material ganhou com táticas.",
   "abertura": "Dar uma peça e receber duas: bom negócio! Mas só se a conta fechar.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Um sacrifício só é bom se, no fim, você **recebe mais** do que deu. Antes de sacrificar, faça a conta!",
     "pose": "apresentando",
     "ilustra": "moedas"
    },
    {
     "fen": "1Q3nk1/5ppp/8/8/2B5/8/5PPP/2r1n2K w - - 0 1",
     "texto": "A torre preta de c1 parece segura, porque o peão de f7 tapa a coluna f. O bispo branco captura em f7 com xeque!",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "1Q3nk1/5ppp/8/8/2B5/8/5PPP/2r1n2K w - - 0 1",
     "texto": "O rei preto captura o bispo branco... e a dama branca dá xeque em f4, atacando também a torre preta de c1. Garfo!",
     "animacao": [
      "c4f7",
      "g8f7",
      "b8f4"
     ],
     "setas": [
      {
       "de": "f4",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "f4",
       "para": "c1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1Q3nk1/5ppp/8/8/2B5/8/5PPP/2r1n2K w - - 0 1",
     "texto": "Sua vez: faça o sacrifício do bispo branco! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "c4f7",
      "acerto": "O bispo branco abre caminho para o garfo da dama!"
     }
    },
    {
     "fen": "inicial",
     "texto": "A conta: as brancas deram um bispo (3) e ganharam um peão (1) e uma torre (5). Lucro!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: sacrifique só depois de calcular a resposta forçada do adversário e contar o material no fim.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Combinações",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/2n2ppp/7R/3p1N1B/8/6Pq/5P1P/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "h5f7",
       "g8f7",
       "h6h3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "QR3rk1/5ppp/4B3/8/1q1n4/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "e6f7",
       "g8f7",
       "a8d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/5ppp/1N6/8/2R1N2r/8/5PPP/7K w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "e4f6",
       "g7f6",
       "c4h4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "As brancas deram um bispo (3) e ganharam uma torre (5). O saldo é…",
      "opcoes": [
       "Mais 2 pontos",
       "Menos 2 pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "bB3rk1/3q1ppp/2N3N1/8/8/6P1/4QP1P/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "c6e7",
       "d7e7",
       "g6e7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5rk1/5ppp/5Q2/3Bp3/8/1q5P/5PP1/2B3K1 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "f6f7",
      "f8f7",
      "d5b3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4Qrk1/4bppp/8/3q4/3B1N2/8/5PPP/7K w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "e8f8",
      "e7f8",
      "f4d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp2n2/R7/B1N1p3/8/qP6/P1P5/1K6 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "a5c7",
      "b8c7",
      "a6a3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de sacrificar, você deve…",
     "opcoes": [
      "Calcular as respostas e contar o material",
      "Jogar rápido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Caça às combinações",
   "icone": "🏹",
   "ilustra": "trofeu",
   "objetivo": "Revisar o bimestre: achar combinações misturadas, de mate e de material.",
   "atividade": "Torneio relâmpago da turma. Entre as rodadas, desafio em equipes: cada equipe resolve combinações no tabuleiro grande.",
   "abertura": "Fim do bimestre: caça às combinações!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Fim do bimestre: **caça às combinações**! Vale tudo que aprendemos: eliminação, desvio, atração e sacrifício.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "**Aula 3, O que é uma combinação:** Olhe: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6, no rei e na dama pretos.",
     "setas": [
      {
       "de": "d4",
       "para": "e6",
       "cor": "amarelo"
      },
      {
       "de": "e6",
       "para": "f8",
       "cor": "vermelho"
      },
      {
       "de": "e6",
       "para": "c7",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "5r1k/p5pp/7N/3Q4/8/8/6PP/6K1 w - - 0 1",
     "texto": "**Aula 4, Lances forçados: xeques, capturas e ameaças:** Aqui as brancas têm 2 lances que dão xeque. Um deles parece maluco: a dama branca em g8!",
     "setas": [
      {
       "de": "h6",
       "para": "f7",
       "cor": "amarelo"
      },
      {
       "de": "d5",
       "para": "g8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "1Q3rk1/p3nppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 5, Eliminação do defensor e desvio:** A torre preta de f8 defende a última fileira. Sem ela, a torre branca daria mate em d8.",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
     "texto": "**Aula 6, Atração: trazer a peça para a armadilha:** Este é o mate de **Anastácia**: o cavalo branco de e7 guarda as casas de fuga, e falta só trazer o rei preto para h7.",
     "destaques": [
      {
       "casas": [
        "g8",
        "g6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1Q3nk1/5ppp/8/8/2B5/8/5PPP/2r1n2K w - - 0 1",
     "texto": "**Aula 7, Sacrifício para ganhar material:** A torre preta de c1 parece segura, porque o peão de f7 tapa a coluna f. O bispo branco captura em f7 com xeque!",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O método: **xeques, capturas, ameaças**. Ache a tática que quase funciona e o sacrifício que a faz funcionar.",
     "pose": "pensativo"
    },
    {
     "fen": "7k/5ppp/2R5/5q2/8/8/5PPP/2R4K w - - 0 1",
     "texto": "Sua vez: a dama preta guarda c8. Como tirar ela de lá?",
     "pose": "curioso",
     "interativo": {
      "lance": "c6c8",
      "acerto": "Se a dama preta capturar, a outra torre branca dá mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: em toda posição, procure. As combinações estão escondidas, esperando quem procura!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "5rk1/5p1p/R2b2p1/8/NB1r4/B7/5PPP/7K w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "a6d6",
       "d4d6",
       "b4d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/3q1ppp/8/8/8/6P1/5P1P/1R3NK1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b1b8",
       "d7e8",
       "b8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3Q1rk1/5p1p/6p1/8/7n/4q3/5PPP/R5K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "d8f8",
       "g8f8",
       "f2e3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5r1k/5ppp/8/q7/2NB4/6R1/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4g7",
       "h8g8",
       "g7e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kn3Q1/ppp5/8/8/5B2/8/PPP5/K2n1r2 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "f4c7",
       "b8c7",
       "g8c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a ordem para procurar combinações?",
      "opcoes": [
       "Peões, cavalos e bispos",
       "Xeques, capturas e ameaças"
      ],
      "correta": 1
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr1Q3/p1p5/1p6/8/n7/3q4/PPP5/1K5R w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "e8c8",
      "b8c8",
      "c2d3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/4Q3/4q3/6P1/5P1P/1b4KB w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e5b8",
      "e4e8",
      "b8e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr3Bb/ppp1q3/1N3N2/8/8/1P6/P1PQ4/1K6 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "f6d7",
      "e7d7",
      "b6d7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k1r5/ppp5/8/7q/4BN2/1R6/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e4b7",
      "a8b8",
      "b7d5"
     ]
    }
   ]
  },
  {
   "id": "6-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "Mate em 2: o método",
   "icone": "🪜",
   "ilustra": "escada",
   "objetivo": "Resolver o mate em 2: o primeiro lance forte, todas as respostas do adversário e o mate para cada uma.",
   "atividade": "Partidas com o desafio do \"dois lances à frente\": antes de dar xeque, o aluno diz como o adversário vai responder.",
   "abertura": "Agora o mate em 2 de verdade: com sacrifícios!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No **mate em 2**, você joga, o adversário responde **do jeito que quiser**, e você dá mate. O seu primeiro lance precisa funcionar contra **todas** as respostas.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "7k/5ppp/2R5/5q2/8/8/5PPP/2R4K w - - 0 1",
     "texto": "O método: 1) liste os xeques; 2) para cada xeque, veja **todas** as respostas; 3) se toda resposta leva ao mate, achou!",
     "pose": "pensativo",
     "setas": [
      {
       "de": "c6",
       "para": "c8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/5ppp/2R5/5q2/8/8/5PPP/2R4K w - - 0 1",
     "texto": "A torre branca dá xeque em c8. A única resposta é a dama preta capturar... e a outra torre branca recaptura com mate.",
     "animacao": [
      "c6c8",
      "f5c8",
      "c1c8"
     ]
    },
    {
     "fen": "7k/1R3ppp/1q6/8/8/7P/1R3PP1/6K1 w - - 0 1",
     "texto": "Sua vez: as torres brancas e a última fileira. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "b7b8",
      "acerto": "A dama preta precisa capturar, e a outra torre branca dá mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Cuidado com as respostas escondidas: o rei pode fugir, uma peça pode **tapar** o xeque ou **capturar** a sua peça.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: primeiro lance forte, todas as respostas, mate em cada uma.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate em 2",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/5ppp/8/2R3Q1/8/5p2/3q1PPP/b5K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c5c8",
       "d2d8",
       "c8d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/1p2rrR1/8/8/2R5/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c3c8",
       "e6e8",
       "c8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1b2B1k1/Q4p1p/6p1/6r1/8/7P/5PP1/5bK1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a7f7",
       "g8h8",
       "f7f8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate em 2, o primeiro lance precisa…",
      "opcoes": [
       "Funcionar contra todas as respostas",
       "Funcionar contra a resposta mais fácil"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k6/ppp5/8/r7/B7/6r1/PPP4R/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "h2h8",
       "g3g8",
       "h8g8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/ppp5/8/1Q3R2/8/2p5/PPP1q3/1K5b w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f5f8",
      "e2e8",
      "f8e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k1B2b1/p1p4Q/1p6/1r6/8/P7/1PP5/1Kb5 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "h7c7",
      "b8a8",
      "c7c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/n2R1ppp/8/5r2/3r4/1R5P/5PP1/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "b3b8",
      "a7c8",
      "b8c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma peça pode impedir o mate se…",
     "opcoes": [
      "Tapar o xeque ou capturar a peça que dá xeque",
      "For um peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "O mate do corredor",
   "icone": "🚪",
   "ilustra": "corredor",
   "objetivo": "Reconhecer o rei preso atrás dos próprios peões e dar o mate na última fileira, mesmo com defensores.",
   "atividade": "Partidas com \"alarme do corredor\": quem deixar o rei sem casa de fuga e levar mate no corredor explica o erro para a dupla.",
   "abertura": "O rei atrás dos próprios peões está num corredor sem saída!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O **mate do corredor**: o rei preto está atrás dos próprios peões, sem casa para fugir. Uma torre ou a dama na última fileira dá mate.",
     "pose": "apresentando",
     "ilustra": "corredor"
    },
    {
     "fen": "6k1/5ppp/8/q7/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Aqui, se a torre branca fosse para d8, a dama preta a capturaria: a dama preta defende a última fileira.",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "amarelo"
      },
      {
       "de": "a5",
       "para": "d8",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6kN/5ppp/8/8/r2r4/2R4P/5PP1/6K1 w - - 0 1",
     "texto": "Com **duas** peças na fileira, o defensor não dá conta: a torre branca dá xeque em c8, a torre preta tapa em d8... e é capturada com mate.",
     "animacao": [
      "c3c8",
      "d4d8",
      "c8d8"
     ]
    },
    {
     "fen": "7k/3q1ppp/8/8/8/6P1/5P1P/1R3NK1 w - - 0 1",
     "texto": "Sua vez: a torre branca entra na última fileira. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "b1b8",
      "acerto": "A dama preta tapa, e a torre branca captura com mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "A defesa do corredor é abrir uma **casa de fuga**: um peão do roque avança uma casa (h3 ou h6).",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei sem casa de fuga + última fileira aberta = mate do corredor.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Corredor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/2r2ppp/4q3/2R5/3R4/1R6/5PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4d8",
       "e6e8",
       "d8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/ppp5/5R2/2q5/8/8/PPP5/K4R2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f6f8",
       "c5f8",
       "f1f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "Nk6/ppp5/8/8/4r2r/P4R2/1PP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f3f8",
       "e4e8",
       "f8e8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Toque num peão branco que pode abrir uma casa de fuga para o rei branco",
      "resposta": [
       "f2",
       "g2",
       "h2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/ppp1q3/8/8/8/1P6/P1P5/1KN3R1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g1g8",
       "e7d8",
       "g8d8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/8/3Q4/3q4/1P6/P1P5/BK4b1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d5g8",
      "d4d8",
      "g8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/1Rrr2p1/8/8/5R2/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f3f8",
      "d6d8",
      "f8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/ppp2r2/3q4/5R2/4R3/6R1/PPP5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e4e8",
      "d6d8",
      "e8d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Para evitar o mate do corredor, você…",
     "opcoes": [
      "Abre uma casa de fuga para o rei",
      "Avança todos os peões"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "O mate sufocado",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "objetivo": "Dar o mate sufocado com o cavalo, e a combinação de Philidor que obriga o rei a ficar preso.",
   "atividade": "Partidas com bônus: quem der um mate com o cavalo ganha um ponto extra na súmula da turma.",
   "abertura": "O rei cercado pelas próprias peças: só o cavalo alcança!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O **mate sufocado**: o rei está cercado pelas **próprias** peças, e o cavalo, que pula por cima, dá o mate.",
     "pose": "apresentando",
     "ilustra": "cavalinho"
    },
    {
     "fen": "6rk/6pp/8/4N3/3q4/8/6PP/7K w - - 0 1",
     "texto": "O rei preto em h8 está preso pela torre preta e pelos peões pretos. O cavalo branco salta para f7: mate!",
     "animacao": [
      "e5f7"
     ],
     "destaques": [
      {
       "casas": [
        "g8",
        "g7",
        "h7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r2k1/pp3Npp/8/8/2Q5/8/6PP/6K1 w - - 0 1",
     "texto": "A combinação de **Philidor**: o cavalo branco salta para h6 com xeque duplo, e o rei preto vai para h8.",
     "animacao": [
      "f7h6",
      "g8h8"
     ]
    },
    {
     "fen": "3r3k/pp4pp/7N/8/2Q5/8/6PP/6K1 w - - 0 1",
     "texto": "Agora a dama branca se sacrifica em g8! A torre preta é obrigada a capturar (o rei não pode, porque o cavalo branco guarda g8)...",
     "animacao": [
      "c4g8",
      "d8g8"
     ]
    },
    {
     "fen": "6rk/pp4pp/7N/8/8/8/6PP/6K1 w - - 0 1",
     "texto": "...e o cavalo branco dá o mate sufocado em f7!",
     "animacao": [
      "h6f7"
     ]
    },
    {
     "fen": "3r2k1/pp3Npp/8/8/2Q5/8/6PP/6K1 w - - 0 1",
     "texto": "Sua vez: faça a combinação de Philidor inteira, até o mate! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "f7h6",
      "acerto": "Xeque duplo! Agora o sacrifício da dama."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei no canto, cercado pelas próprias peças? Procure o cavalo e o sacrifício que fecha a última casa.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate sufocado",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/8/q5N1/8/8/6PP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "g5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5r1k/p5pp/7N/3Q4/8/8/6PP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d5g8",
       "f8g8",
       "h6f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "kr6/pp6/8/3N4/4q3/8/PP6/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d5c7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate sufocado, o rei está cercado…",
      "opcoes": [
       "Pelas próprias peças",
       "Pelas peças do adversário"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "k1r5/pp5p/N7/4Q3/8/8/PP6/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e5b8",
       "c8b8",
       "a6c7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "kr6/pp6/8/1N5q/8/8/PP6/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "b5c7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r5k1/pp3Npp/8/6P1/8/1Q6/6PP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "f7h6",
      "g8h8",
      "b3g8",
      "a8g8",
      "h6f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5r1k/5ppp/7n/2Q5/8/5r1P/1B3PP1/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c5f8",
      "h6g8",
      "b2g7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça dá o mate sufocado?",
     "opcoes": [
      "O cavalo",
      "A torre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "As baterias: dama com bispo, dama com cavalo",
   "icone": "⚡",
   "ilustra": "raio",
   "objetivo": "Montar a bateria (duas peças na mesma linha) contra h7 e g7 e dar o mate com a dama protegida.",
   "atividade": "Partidas com \"caça à bateria\": quem montar uma bateria contra o roque adversário avisa a dupla, que precisa defender.",
   "abertura": "Duas peças juntas na mesma linha: uma bateria de ataque!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Uma **bateria** são duas peças na mesma linha, uma atrás da outra. A da frente ataca; a de trás protege.",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "1n3rk1/5ppp/8/8/8/3Q4/2B2PPP/6K1 w - - 0 1",
     "texto": "A dama branca e o bispo branco estão na diagonal que vai até h7. A dama branca captura em h7, protegida pelo bispo branco: mate!",
     "setas": [
      {
       "de": "c2",
       "para": "h7",
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "d3h7"
     ]
    },
    {
     "fen": "5rk1/5ppp/8/8/6Q1/8/1B3PPP/6K1 w - - 0 1",
     "texto": "A bateria também funciona na outra diagonal: o bispo branco de b2 mira g7, e a dama branca captura lá com mate.",
     "setas": [
      {
       "de": "b2",
       "para": "g7",
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "g4g7"
     ]
    },
    {
     "fen": "5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1",
     "texto": "Sua vez: o cavalo branco protege h7. Dê o mate!",
     "pose": "curioso",
     "interativo": {
      "lance": "h5h7",
      "acerto": "A dama protegida pelo cavalo: mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Por isso o cavalo preto de f6 é tão importante: ele defende h7. Sem ele, o roque fica fraco.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama na frente, bispo ou cavalo protegendo, alvo em h7 ou g7.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Baterias",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1kr3n1/ppp5/8/8/8/4Q3/PPP2B2/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e3a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/ppp5/8/8/1Q6/8/PPP3B1/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b4b7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/ppp5/8/QN6/8/8/PPP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a5a7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Numa bateria, a peça de trás…",
      "opcoes": [
       "Protege a da frente",
       "Fica parada sem função"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/5ppp/5BR1/4Q2r/4q3/6P1/5P1P/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g6g7",
       "g8h8",
       "g7g5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k1r5/ppp5/n7/5Q2/8/P1r5/1PP3B1/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f5c8",
      "a6b8",
      "g2b7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr5/ppp5/1RB5/r2Q4/3q4/1P6/P1P5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "b6b7",
      "b8a8",
      "b7b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5rk1/p4p1p/5PpQ/8/8/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h6g7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça preta costuma defender h7?",
     "opcoes": [
      "O cavalo de f6",
      "A torre de a8"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Torre e cavalo: os mates árabe e de Anastácia",
   "icone": "🏜️",
   "ilustra": "mapa",
   "objetivo": "Dar mate com a torre e o cavalo juntos: o cavalo guarda as casas de fuga e a torre dá o golpe.",
   "atividade": "Minipartidas: brancas com rei, torre e cavalo contra rei e peões; quem montar o mate árabe primeiro vence.",
   "abertura": "Torre e cavalo: uma dupla que dá mates bonitos!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A torre e o cavalo formam uma dupla de mate: o **cavalo guarda** as casas de fuga, e a **torre dá o xeque**.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "3r3k/pR6/5N2/8/8/8/5PPP/6K1 w - - 0 1",
     "texto": "O **mate árabe**: o cavalo branco de f6 protege h7 e guarda g8. A torre branca chega em h7: mate!",
     "setas": [
      {
       "de": "b7",
       "para": "h7",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "g8",
        "h7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3r3k/pR6/5N2/8/8/8/5PPP/6K1 w - - 0 1",
     "texto": "Sua vez: dê o mate árabe!",
     "pose": "curioso",
     "interativo": {
      "lance": "b7h7",
      "acerto": "Mate árabe!"
     }
    },
    {
     "fen": "8/p3Nppk/8/3R4/8/8/1q3PPP/6K1 w - - 0 1",
     "texto": "O **mate de Anastácia**: o cavalo branco de e7 guarda g8 e g6, e a torre branca dá o mate pela coluna h.",
     "animacao": [
      "d5h5"
     ],
     "destaques": [
      {
       "casas": [
        "g8",
        "g6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Os dois mates aparecem depois de sacrifícios: a dama se entrega para abrir a coluna ou atrair o rei.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: cavalo guarda, torre bate. Procure essa dupla perto do rei adversário!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Torre e cavalo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k3r3/6Rp/2N5/8/8/8/PPP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "g7a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/kppN3p/8/4R3/8/8/PPP3q1/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e5a5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3R1rk1/5ppp/2N5/8/b7/8/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c6e7",
       "g8h8",
       "d8f8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate árabe, o cavalo…",
      "opcoes": [
       "Guarda as casas de fuga e protege a torre",
       "Dá o xeque"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "h5h7",
       "h8h7",
       "e3h3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k3r3/pppN3p/8/Q7/8/3R4/1PP5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "a5a7",
      "a8a7",
      "d3a3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr1R3/ppp5/5N2/8/7b/8/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f6d7",
      "b8a8",
      "e8c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3r3k/p1R5/1p3N2/8/8/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "c7h7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No mate de Anastácia, a torre dá o mate…",
     "opcoes": [
      "Pela coluna h",
      "Pela diagonal"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "O sacrifício de dama",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Entregar a peça mais forte quando ela abre caminho para um mate forçado.",
   "atividade": "Partidas com o \"desafio da dama\": antes de trocar ou perder a dama, o aluno confere se não existe um mate com o sacrifício.",
   "abertura": "A dama vale 9... mas o mate vale a partida inteira!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A dama é a peça mais forte, mas o **mate** vale mais que tudo. Se o sacrifício da dama força o mate, ele é o melhor lance!",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "3qr1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1",
     "texto": "A dama branca captura a torre preta em e8 com xeque. Se a dama preta recapturar, a torre branca dá mate.",
     "animacao": [
      "e2e8",
      "d8e8",
      "e1e8"
     ]
    },
    {
     "fen": "1Q3rk1/p3nppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Aqui a dama branca se entrega em f8 para que a torre branca dê mate em d8.",
     "animacao": [
      "b8f8",
      "g8f8",
      "d1d8"
     ]
    },
    {
     "fen": "5r1k/5ppp/7n/2Q5/8/5r1P/1B3PP1/6K1 w - - 0 1",
     "texto": "Sua vez: um sacrifício de dama com mate em 2! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "c5f8",
      "acerto": "A dama branca se foi, mas o bispo branco dá mate em g7!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: não se apegue à dama. Se o sacrifício leva ao mate forçado, entregue!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Sacrifício de dama",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5pbp/3Q2p1/4R3/n7/6P1/1q3P1P/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e5e8",
       "g7f8",
       "d6f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/5ppp/8/3N1Q2/8/b7/3r1PPP/1b5K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f5c8",
       "a3f8",
       "c8f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k1rq3/ppp5/8/8/8/8/PPPQ4/1K1R4 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d2d8",
       "e8d8",
       "d1d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Sacrificar a dama é bom quando…",
      "opcoes": [
       "Leva a um mate forçado",
       "O adversário está distraído"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k6/pbp5/1p2Q3/3R4/7n/1P6/P1P3q1/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d5d8",
       "b7c8",
       "e6c8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/ppp5/8/2Q1N3/8/7b/PPP1r3/K5b1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c5f8",
      "h3c8",
      "f8c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5r1k/p5pp/7N/3Q4/8/8/6PP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d5g8",
      "f8g8",
      "h6f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr3Q1/pppn3p/8/8/8/8/PPP5/1K2R3 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "g8c8",
      "b8c8",
      "e1e8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O mate vale…",
     "opcoes": [
      "A partida inteira",
      "9 pontos, como a dama"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Os dois bispos: o mate de Boden",
   "icone": "✨",
   "ilustra": "estrela",
   "objetivo": "Dar mate com os dois bispos cruzando as diagonais, e o sacrifício que abre o caminho (mate de Boden).",
   "atividade": "Partidas com o par de bispos: quem ainda tiver os dois bispos no meio da partida tenta usar as diagonais contra o rei adversário.",
   "abertura": "Dois bispos, duas diagonais, um X que prende o rei!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Os **dois bispos** juntos cobrem as casas claras e as escuras. Cruzando as diagonais, eles fazem um **X** que prende o rei.",
     "pose": "apresentando",
     "ilustra": "estrela"
    },
    {
     "fen": "r6k/p6p/8/B7/2B5/8/6PP/6K1 w - - 0 1",
     "texto": "O bispo branco de c4 guarda g8. O outro bispo branco vai para c3 e dá mate pela grande diagonal.",
     "setas": [
      {
       "de": "c4",
       "para": "g8",
       "cor": "verde"
      }
     ],
     "animacao": [
      "a5c3"
     ]
    },
    {
     "fen": "2kr3r/pp1n1ppp/2p5/8/5B2/5Q2/4BPPP/6K1 w - - 0 1",
     "texto": "O mate de **Boden**: o rei preto rocou do lado da dama. A dama branca se sacrifica em c6, com xeque!",
     "animacao": [
      "f3c6",
      "b7c6"
     ]
    },
    {
     "fen": "2kr3r/p2n1ppp/2p5/8/5B2/8/4BPPP/6K1 w - - 0 1",
     "texto": "O peão preto capturou e abriu a diagonal: o bispo branco vai para a6, e é mate. Os dois bispos fazem o X!",
     "animacao": [
      "e2a6"
     ],
     "setas": [
      {
       "de": "f4",
       "para": "b8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2kr3r/pp1n1ppp/2p5/8/5B2/5Q2/4BPPP/6K1 w - - 0 1",
     "texto": "Sua vez: faça o mate de Boden! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "f3c6",
      "acerto": "Sacrifício! Agora o bispo branco dá o mate."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dois bispos em diagonais cruzadas prendem o rei. Às vezes um sacrifício abre a diagonal que falta.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Os dois bispos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r3rk2/ppp1n2p/5p2/8/2B5/8/PPPB4/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d2h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k6r/p6p/8/7B/5B2/8/PP6/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h5f3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Os dois bispos juntos cobrem…",
      "opcoes": [
       "Só as casas claras",
       "As casas claras e as escuras"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "5r1k/5ppp/8/q7/2NB4/6R1/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4g7",
       "h8g8",
       "g7e5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r3rk2/ppp1n1pp/5p2/8/2B5/2Q5/PPPB4/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c3f6",
      "g7f6",
      "d2h6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k1r5/ppp5/8/7q/4BN2/1R6/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e4b7",
      "a8b8",
      "b7d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k1r5/ppp5/n7/5Q2/8/P1r5/1PP3B1/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f5c8",
      "a6b8",
      "g2b7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No mate de Boden, o sacrifício da dama serve para…",
     "opcoes": [
      "Abrir a diagonal para o bispo",
      "Trocar as damas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Festival de mates em 2 e os mates clássicos",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar o bimestre (corredor, sufocado, baterias, sacrifício de dama, dois bispos) e conhecer quatro mates clássicos com nome: Greco, Damiano, dragona e Lolli.",
   "atividade": "Festival em estações: cada mesa tem um mate (os do bimestre e os quatro clássicos); as duplas passam por todas e depois jogam partidas.",
   "abertura": "Fim do bimestre: festival de mates em 2, com quatro mates clássicos novos!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Fim do bimestre: **festival de mates em 2**! E hoje entram quatro mates clássicos com nome: **Greco**, **Damiano**, **dragona** e **Lolli**.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "1r5k/pp4p1/8/8/2B5/R7/6PP/6K1 w - - 0 1",
     "texto": "Mate de **Greco**: o bispo branco tira a casa g8 do rei preto, e a torre branca fecha a coluna h.",
     "destaques": [
      {
       "casas": [
        "g8"
       ],
       "cor": "vermelho"
      }
     ],
     "animacao": [
      "a3h3"
     ]
    },
    {
     "fen": "5rk1/pp3p2/6P1/8/8/8/PP6/1K5Q w - - 0 1",
     "texto": "Mate de **Damiano**: o peão branco de g6 protege a dama branca em h7, colada no rei preto.",
     "animacao": [
      "h1h7"
     ]
    },
    {
     "fen": "3rkr2/pp4pp/8/8/8/1Q6/6PP/6K1 w - - 0 1",
     "texto": "Mate da **dragona**: o rei preto fica preso entre as próprias torres, como as dragonas no ombro de um uniforme.",
     "animacao": [
      "b3e6"
     ]
    },
    {
     "fen": "r4rk1/pp3p1p/5Pp1/8/8/4Q3/5PPP/6K1 w - - 0 1",
     "texto": "Mate de **Lolli**: o peão branco de f6 protege a dama branca em g7. Sua vez: mate em 2!",
     "pose": "curioso",
     "interativo": {
      "lance": "e3h6",
      "acerto": "A dama ameaça g7, e as pretas não conseguem defender!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Lembre o método: o primeiro lance forte, **todas** as respostas, o mate para cada uma.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: quem conhece os padrões acha o mate mais rápido. Bom festival!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k5r1/1p4pp/8/8/5B2/7R/PP6/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h3a3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/2p3pp/1P6/8/8/8/6PP/Q5K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a1a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2rkr3/pp4pp/8/8/8/6Q1/PP6/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "g3d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rn3rk1/pp3p1p/5Pp1/8/8/8/3Q1PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d2h6",
       "g6g5",
       "h6g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/ppp1R2n/8/2r5/4r3/P5R1/1PP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g3g8",
       "h7f8",
       "g8f8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate de Lolli, quem protege a dama branca em g7?",
      "opcoes": [
       "O peão branco de f6",
       "O rei branco",
       "Ninguém"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr4r/p1p3pp/1pP5/8/8/3Q4/PPP5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d3a6",
      "h8g8",
      "a6b7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/pbp5/1p2Q3/3R4/7n/1P6/P1P3q1/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d5d8",
      "b7c8",
      "e6c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2kr3r/pp1n1ppp/2p5/8/5B2/5Q2/4BPPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f3c6",
      "b7c6",
      "e2a6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No mate da dragona, o que prende o rei preto?",
     "opcoes": [
      "As próprias peças pretas, dos dois lados",
      "Os peões brancos"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "Mate em 3: só lances forçados",
   "icone": "3️⃣",
   "ilustra": "tres",
   "objetivo": "Calcular o mate em 3 usando só lances que forçam: xeques que deixam o adversário com uma resposta.",
   "atividade": "Partidas com \"lance anunciado\": quando achar um xeque, o aluno anuncia a resposta que espera antes de jogar.",
   "abertura": "Três lances à frente: parece difícil, mas com xeques fica fácil!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No **mate em 3** você joga três lances. O segredo: quase sempre são **xeques**, que deixam o adversário com uma resposta só.",
     "pose": "apresentando",
     "ilustra": "tres"
    },
    {
     "fen": "6k1/3b1ppp/2p5/1q6/8/6P1/R4P1P/R5KB w - - 0 1",
     "texto": "A torre branca dá xeque em a8. A dama preta precisa tapar em b8.",
     "animacao": [
      "a2a8",
      "b5b8"
     ]
    },
    {
     "fen": "Rq4k1/3b1ppp/2p5/8/8/6P1/5P1P/R5KB w - - 0 1",
     "texto": "A torre branca captura a dama preta com xeque. Agora o bispo preto tapa em e8...",
     "animacao": [
      "a8b8",
      "d7e8"
     ]
    },
    {
     "fen": "1R2b1k1/5ppp/2p5/8/8/6P1/5P1P/R5KB w - - 0 1",
     "texto": "...e a torre branca captura o bispo preto: mate! Cada xeque deixou as pretas com uma resposta só.",
     "animacao": [
      "b8e8"
     ]
    },
    {
     "fen": "6k1/2N2ppp/2n5/4r3/8/7P/R4PP1/6K1 w - - 0 1",
     "texto": "Sua vez: um mate em 3 pela última fileira. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "a2a8",
      "acerto": "Xeque! As pretas só podem tapar. Continue!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Para calcular, imagine o tabuleiro depois de cada lance. Se o adversário tiver muitas respostas, procure outro xeque.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeque, resposta forçada, xeque, resposta forçada, mate.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate em 3",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/3rnppp/1N6/8/Q7/1q6/5PPP/2B4K w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "a4a8",
       "e7c8",
       "a8c8",
       "d7d8",
       "c8d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/2r2ppp/8/4q3/8/6P1/1Q3PRP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "b2b8",
       "c7c8",
       "b8c8",
       "e5e8",
       "c8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/5ppp/1RrN4/8/4r3/2b5/5PPP/5BK1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "b6b8",
       "c6c8",
       "b8c8",
       "e4e8",
       "c8e8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate em 3, os lances que mais ajudam são…",
      "opcoes": [
       "Os xeques que deixam uma resposta só",
       "Os lances de peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k6/ppp1b3/5p2/6q1/8/1P6/P1P4R/BK5R w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "h2h8",
       "g5g8",
       "h8g8",
       "e7d8",
       "g8d8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1k6/ppp2r2/8/3q4/8/1P6/PRP3Q1/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "g2g8",
      "f7f8",
      "g8f8",
      "d5d8",
      "f8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/3r4/8/2q5/6PR/5P1P/R5KR w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "a1a8",
      "c4c8",
      "a8c8",
      "d6d8",
      "c8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp2N2/5n2/3r4/8/P7/1PP4R/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "h2h8",
      "f6e8",
      "h8e8",
      "d5d8",
      "e8d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Se o adversário tem muitas respostas para o seu xeque…",
     "opcoes": [
      "Procure outro lance mais forçado",
      "Jogue assim mesmo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "A caça ao rei: xeques seguidos",
   "icone": "🏹",
   "ilustra": "aguia",
   "objetivo": "Perseguir o rei com xeques seguidos até a casa onde ele leva mate, mesmo entregando peças.",
   "atividade": "Partidas com \"caça ao rei\": quem conseguir dar três xeques seguidos ganha um ponto extra na súmula da turma.",
   "abertura": "Hoje o rei adversário vai ser caçado pelo tabuleiro!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Na **caça ao rei**, você dá xeque atrás de xeque, tirando o rei do abrigo, até a casa onde ele leva mate.",
     "pose": "apresentando",
     "ilustra": "aguia"
    },
    {
     "fen": "5rk1/5ppp/8/5pR1/4R3/3q2R1/5PPP/6bK w - - 0 1",
     "texto": "A torre branca captura em g7 com xeque. O rei preto vai para h8.",
     "animacao": [
      "g5g7",
      "g8h8"
     ]
    },
    {
     "fen": "5r1k/5pRp/8/5p2/4R3/3q2R1/5PPP/6bK w - - 0 1",
     "texto": "A torre branca captura em h7 com xeque! O rei preto é obrigado a capturar...",
     "animacao": [
      "g7h7",
      "h8h7"
     ]
    },
    {
     "fen": "5r2/5p1k/8/5p2/4R3/3q2R1/5PPP/6bK w - - 0 1",
     "texto": "...e a outra torre branca dá mate em h4. O rei preto foi puxado para fora do abrigo!",
     "animacao": [
      "e4h4"
     ]
    },
    {
     "fen": "5rk1/4bppp/8/4B3/4B3/6RP/5PP1/1n4K1 w - - 0 1",
     "texto": "Sua vez: as torres e os bispos brancos caçam o rei preto. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "g3g7",
      "acerto": "Xeque! Continue a caça."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: tire os peões que protegem o rei com xeques, e as suas peças fazem o resto.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça ao rei",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/p4p1p/6p1/3r2B1/1B2R3/3q2P1/5P1P/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "e4e8",
       "g8g7",
       "b4f8",
       "g7g8",
       "f8h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5p1p/6p1/6Bq/6b1/8/5PPP/3Q3K w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "d1d8",
       "g8g7",
       "g5f6",
       "g7h6",
       "d8f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/3N1p1p/1Q1r1qp1/2B5/r7/8/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "b6b8",
       "f6d8",
       "b8d8",
       "g8g7",
       "d8f8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na caça ao rei, cada lance deve ser…",
      "opcoes": [
       "Um xeque, de preferência",
       "Um lance de defesa"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/pppb4/8/3B4/3B4/PR6/1PP5/1K4n1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "b3b7",
       "b8a8",
       "b7a7",
       "a8b8",
       "a7a8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/2p2BR1/2q5/8/6P1/5PbP/4R1K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "e1e8",
      "c5f8",
      "g6g7",
      "g8h8",
      "e8f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr5/ppp5/8/1Rp5/3R4/1R2q3/PPP5/Kb6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "b5b7",
      "b8a8",
      "b7a7",
      "a8a7",
      "d4a4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/p1p4p/1p6/1B2r3/3R2B1/1P2q3/P1P5/1K2R3 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "d4d8",
      "b8b7",
      "g4c8",
      "b7b8",
      "c8a6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei sem os peões do roque fica…",
     "opcoes": [
      "Exposto aos xeques",
      "Mais seguro"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "O ponto fraco f7",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Atacar f7 (e f2): a casa que só o rei defende no começo da partida, e o alvo de muitos sacrifícios.",
   "atividade": "Partidas começando com 1.e4 e5 2.Cf3 Cc6 3.Bc4: as brancas procuram o ataque em f7, e as pretas cuidam da defesa.",
   "abertura": "Existe uma casa que só o rei defende no começo: f7!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No começo da partida, a casa **f7** só é defendida pelo rei preto (e f2, pelo rei branco). Por isso ela é o alvo preferido!",
     "pose": "apresentando",
     "ilustra": "alvo",
     "destaques": [
      {
       "casas": [
        "f7",
        "f2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "texto": "O **mate de Légal**: as pretas capturaram a dama branca em d1. Mas o bispo branco captura em f7 com xeque...",
     "animacao": [
      "c4f7",
      "e8e7"
     ]
    },
    {
     "fen": "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1",
     "texto": "...e o cavalo branco dá mate em d5! Os cavalos e o bispo brancos cercam o rei preto.",
     "animacao": [
      "c3d5"
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "texto": "Sua vez: faça o mate de Légal! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "c4f7",
      "acerto": "Xeque em f7! Agora o cavalo branco dá o mate."
     }
    },
    {
     "fen": "1q2n1k1/5p1p/5pp1/2B5/8/1B5P/5PP1/1R4K1 w - - 0 1",
     "texto": "No meio-jogo, f7 continua sendo um alvo: o bispo branco se sacrifica em f7, e a torre branca ganha a dama preta em b8.",
     "animacao": [
      "b3f7",
      "g8f7",
      "b1b8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ataque f7 com o bispo, o cavalo e a dama. E não esqueça de defender o seu f2!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O ponto f7",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3N2k1/5pNp/6p1/8/3r1Q2/2q5/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f4f7",
       "g8h8",
       "f7f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4Rrk1/5ppp/5nQ1/7B/8/3n3r/1b2BPPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e8f8",
       "g8f8",
       "g6f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/4bppp/3Q4/3B4/8/3q3P/5PP1/3B2K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "d5f7",
       "g8f7",
       "d6d3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No começo da partida, f7 é defendida só…",
      "opcoes": [
       "Pelo rei preto",
       "Pela dama preta"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2R2rk1/5ppp/5n2/3pN2B/3n4/8/2R2PPP/1b5K w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "h5f7",
       "g8h8",
       "c8f8",
       "f6g8",
       "f8g8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1Q3rkB/5ppp/8/8/8/1B4P1/1q3P1P/6K1 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "b3f7",
      "g8f7",
      "b8b2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3RBrk1/3R1ppp/3p1n2/8/1n6/8/r4PPP/7K w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "e8f7",
      "g8h8",
      "d8f8",
      "f6g8",
      "f8g8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k2N3/pNp5/1p6/8/2Q1r3/5q2/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c4c7",
      "b8a8",
      "c7c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual casa as brancas precisam cuidar no começo?",
     "opcoes": [
      "f2",
      "a2"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "O sacrifício em h7",
   "icone": "🎁",
   "ilustra": "presente",
   "objetivo": "Conhecer o \"presente grego\" (o bispo em h7) e os mates em h7 com a dama e o bispo.",
   "atividade": "Partidas com a \"regra do h7\": antes de rocar, o aluno confere se o adversário pode sacrificar em h7.",
   "abertura": "Um presente que ninguém quer receber: o bispo em h7!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O **presente grego** é um sacrifício clássico: o bispo branco captura em h7 com xeque, para abrir o rei preto.",
     "pose": "apresentando",
     "ilustra": "presente"
    },
    {
     "fen": "r4rk1/ppqb1ppp/1bn1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
     "texto": "As condições: bispo branco mirando h7, cavalo branco pronto para g5, dama branca para h5, e nenhum cavalo preto em f6.",
     "setas": [
      {
       "de": "d3",
       "para": "h7",
       "cor": "amarelo"
      },
      {
       "de": "f3",
       "para": "g5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r4rk1/ppqb1ppp/1bn1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
     "texto": "O bispo branco captura em h7, o rei preto captura, o cavalo branco dá xeque em g5, e a dama branca chega em h5 ameaçando mate em h7.",
     "animacao": [
      "d3h7",
      "g8h7",
      "f3g5",
      "h7g8",
      "d1h5"
     ]
    },
    {
     "fen": "r2q1rk1/p3bppp/5n2/8/4N3/3Q4/2B2PPP/6K1 w - - 0 1",
     "texto": "Um primo do presente grego: o cavalo branco captura em f6 com xeque, a dama e o bispo brancos já miram h7.",
     "animacao": [
      "e4f6",
      "g7f6",
      "d3h7"
     ]
    },
    {
     "fen": "r4rk1/p1q2ppp/3b1n2/8/4N3/3Q4/2B2PPP/6K1 w - - 0 1",
     "texto": "Sua vez: tire o cavalo preto de f6 e dê o mate em h7! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "e4f6",
      "acerto": "Xeque! Agora a dama branca entra em h7."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: bispo mirando h7, cavalo e dama perto, e nenhum defensor em f6: cuidado com o presente grego!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O alvo h7",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1n3rk1/5ppp/8/8/8/3Q4/2B2PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d3h7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr1q2r/pppb3p/2n5/8/3N4/4Q3/PPP2B2/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4c6",
       "b7c6",
       "e3a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/5ppp/8/2B4N/7p/8/5PPP/qB2R2K w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "b1h7",
       "g8h7",
       "e1a1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O presente grego funciona melhor quando…",
      "opcoes": [
       "Não há cavalo preto em f6",
       "O rei preto não rocou"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1kr4r/ppp2q1p/2n1b3/8/3N4/4Q3/PPP2B2/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4c6",
       "b7c6",
       "e3a7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr3n1/ppp5/8/8/8/4Q3/PPP2B2/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "e3a7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h5h7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5rk1/3bQppp/5nR1/q6N/8/1n6/4NPPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "h5f6",
      "g8h8",
      "e7f8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No presente grego, o bispo branco é sacrificado em…",
     "opcoes": [
      "h7",
      "a7"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "Descobertos e xeques duplos no ataque",
   "icone": "💥",
   "ilustra": "raio",
   "objetivo": "Usar o xeque descoberto e o xeque duplo para atacar o rei: a peça da frente sai e a de trás dá xeque.",
   "atividade": "Partidas com \"alarme do descoberto\": quando duas peças da mesma cor ficarem alinhadas com o rei adversário, a dupla avisa.",
   "abertura": "Uma peça abre o caminho, a outra dá o xeque!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No **xeque descoberto**, a peça da frente sai do caminho e a de trás dá xeque. A peça que saiu fica livre para capturar o que quiser!",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "5r1k/5ppp/2r4B/6R1/5p2/2N5/5PPP/7K w - - 0 1",
     "texto": "A torre branca de g5 mira o rei preto, mas o bispo branco está no meio. O bispo captura em g7 com xeque!",
     "setas": [
      {
       "de": "g5",
       "para": "g8",
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "h6g7",
      "h8g8"
     ]
    },
    {
     "fen": "5rk1/5pBp/2r5/6R1/5p2/2N5/5PPP/7K w - - 0 1",
     "texto": "Agora o bispo branco sai de g7 com **xeque descoberto** da torre branca, e vai para f6: mate!",
     "animacao": [
      "g7f6"
     ]
    },
    {
     "fen": "5rk1/5ppp/5BR1/4Q2r/4q3/6P1/5P1P/6K1 w - - 0 1",
     "texto": "Sua vez: a torre branca captura em g7 e abre o caminho do bispo branco. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "g6g7",
      "acerto": "Xeque descoberto! Agora a torre branca escolhe a casa do mate."
     }
    },
    {
     "fen": "inicial",
     "texto": "No **xeque duplo**, as duas peças dão xeque ao mesmo tempo: o rei é obrigado a fugir, porque não dá para tapar ou capturar duas peças.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peças alinhadas com o rei adversário são uma arma. Mova a da frente com uma ameaça!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Descobertos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "5r1k/5ppp/8/q7/2NB4/6R1/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4g7",
       "h8g8",
       "g7e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k1r5/ppp5/B4r2/1R6/2p5/5N2/PPP5/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a6b7",
       "a8b8",
       "b7c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/4bppp/8/4B3/4B3/6RP/5PP1/1n4K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "g3g7",
       "g8h8",
       "g7h7",
       "h8g8",
       "h7h8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra um xeque duplo, o adversário…",
      "opcoes": [
       "Só pode mover o rei",
       "Pode tapar um dos xeques"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/ppp5/1RB5/r2Q4/3q4/1P6/P1P5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b6b7",
       "b8a8",
       "b7b5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k1r5/ppp5/8/7q/4BN2/1R6/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e4b7",
      "a8b8",
      "b7d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr5/pppb4/8/3B4/3B4/PR6/1PP5/1K4n1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "b3b7",
      "b8a8",
      "b7a7",
      "a8b8",
      "a7a8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1q5k/5p1p/8/4R3/8/8/1B4PP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "e5e8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No xeque descoberto, quem dá o xeque é…",
     "opcoes": [
      "A peça de trás",
      "Sempre o cavalo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "Sacrifícios para abrir o rei",
   "icone": "🔨",
   "ilustra": "muro",
   "objetivo": "Entregar uma peça nos peões do roque (g7, h7, f7) para abrir caminho até o rei.",
   "atividade": "Partidas de ataque: as brancas começam com uma peça a mais perto do roque preto e tentam abri-lo com sacrifícios.",
   "abertura": "Os peões do roque são o muro do rei. Hoje a gente derruba o muro!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Os peões do roque (f7, g7, h7) são o **muro** do rei. Um sacrifício que derruba o muro abre caminho para as outras peças.",
     "pose": "apresentando",
     "ilustra": "muro"
    },
    {
     "fen": "2R2rk1/3q1ppp/6R1/4B2p/8/7P/5PP1/6K1 w - - 0 1",
     "texto": "A torre branca captura em g7 com xeque: o bispo branco de e5 apoia. O rei preto vai para h8.",
     "animacao": [
      "g6g7",
      "g8h8"
     ]
    },
    {
     "fen": "2R2r1k/3q1pRp/8/4B2p/8/7P/5PP1/6K1 w - - 0 1",
     "texto": "O muro caiu: a outra torre branca captura em f8 com mate!",
     "animacao": [
      "c8f8"
     ]
    },
    {
     "fen": "3R1rk1/5ppp/1n3n2/1b6/2R1N3/2p4P/5PP1/6K1 w - - 0 1",
     "texto": "Sua vez: o cavalo branco se sacrifica em f6 com xeque, e o peão g7 sai do lugar. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "e4f6",
      "acerto": "O muro abriu! Agora a torre branca entra pela coluna g."
     }
    },
    {
     "fen": "inicial",
     "texto": "Antes de sacrificar, conte: quantas peças suas chegam perto do rei? Quantas defendem? Se você tem mais, o sacrifício costuma funcionar.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: derrube o muro com um sacrifício quando as suas peças estão prontas para entrar.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Abrindo o rei",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4Nrk1/4bppp/7Q/3q2Rn/2r5/6P1/R4P1P/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g5g7",
       "h5g7",
       "h6g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr2R2/ppp1q3/1R6/p2B4/8/P7/1PP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b6b7",
       "b8a8",
       "f8c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3Q1rk1/5ppp/5nR1/8/R1r4B/7P/3q1PP1/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "g6g7",
       "g8g7",
       "h4f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O sacrifício contra o roque funciona melhor quando…",
      "opcoes": [
       "Você tem mais peças perto do rei que o adversário",
       "O adversário tem todas as peças perto do rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "4r1k1/5ppp/8/8/4N3/r2N3P/5PP1/4R1K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "e4f6",
       "g7f6",
       "e1e8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/5ppp/2N3q1/7N/3B4/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "d4g7",
      "g6g7",
      "h5g7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr1R3/ppp5/2n3n1/6b1/3N1R2/P4p2/1PP5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "d4c6",
      "b7c6",
      "f4b4",
      "b8a8",
      "e8c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k1r4/ppp5/8/8/3N4/P3N2r/1PP5/1K1R4 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "d4c6",
      "b7c6",
      "d1d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Os peões f7, g7 e h7 são…",
     "opcoes": [
      "O muro do rei preto",
      "Peões sem importância"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "O cavalo em e7 e a última fileira",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "objetivo": "Usar o xeque do cavalo em e7 (ou f6) para empurrar o rei ao canto e dar mate na última fileira.",
   "atividade": "Minipartidas: brancas com torre e cavalo contra o roque preto; quem achar o xeque do cavalo e o mate primeiro vence.",
   "abertura": "O cavalo dá xeque, o rei vai para o canto... e a torre faz o resto!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Um padrão que se repete: o **cavalo** dá xeque em e7, o rei preto vai para o canto h8, e uma torre ou a dama dá mate na **última fileira**.",
     "pose": "apresentando",
     "ilustra": "cavalinho"
    },
    {
     "fen": "R4rk1/3b1ppp/5n2/5N2/8/5N2/5PPP/7K w - - 0 1",
     "texto": "O cavalo branco dá xeque em e7. O rei preto só pode ir para h8.",
     "animacao": [
      "f5e7",
      "g8h8"
     ],
     "setas": [
      {
       "de": "e7",
       "para": "g8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "R4r1k/3bNppp/5n2/8/8/5N2/5PPP/7K w - - 0 1",
     "texto": "A torre branca captura em f8 com xeque; o cavalo preto tapa em g8... e a torre branca captura de novo: mate!",
     "animacao": [
      "a8f8",
      "f6g8",
      "f8g8"
     ]
    },
    {
     "fen": "1QN2rk1/5ppp/B7/8/6q1/6P1/5P1P/6K1 w - - 0 1",
     "texto": "Sua vez: o cavalo branco e a dama branca. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "c8e7",
      "acerto": "Xeque! O rei preto vai para o canto, e a dama branca dá o mate."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: cavalo em e7 com xeque + peça pesada na última fileira = mate. Procure esse padrão!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cavalo em e7",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "2Q2rk1/4bppp/6B1/3N4/2n4r/7P/5PP1/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d5e7",
       "g8h8",
       "c8f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "Q4rk1/4bppp/6N1/8/8/3n2P1/5P1P/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g6e7",
       "g8h8",
       "a8f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3R1rk1/p4ppp/2N2n2/n7/8/5B2/4pPPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "c6e7",
       "g8h8",
       "d8f8",
       "f6g8",
       "f8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Depois do xeque do cavalo em e7, o rei preto costuma ir para…",
      "opcoes": [
       "h8",
       "a8"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "3Q1rk1/5ppp/5n2/2p2N2/4n3/n7/5PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "f5e7",
       "g8h8",
       "d8f8",
       "f6g8",
       "f8g8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4Rrk1/4bppp/6B1/2n2N1r/8/7B/5PPP/7K w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f5e7",
      "g8h8",
      "e8f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "R1N2rk1/3N1ppp/5n2/8/7b/7P/5PP1/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "c8e7",
      "g8h8",
      "a8f8",
      "f6g8",
      "f8g8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4Rrk1/5prp/6p1/7N/4p3/8/5PPP/7K w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "h5f6",
      "g8h8",
      "e8f8",
      "g7g8",
      "f8g8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr4R/ppp1b3/2n5/2N5/8/2N5/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "c5d7",
      "b8a8",
      "h8c8",
      "c6b8",
      "c8b8"
     ]
    }
   ]
  },
  {
   "id": "6-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Desafios de mate em 3",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar o bimestre: mates em 3 pela última fileira, caça ao rei, f7, h7, descobertos e sacrifícios.",
   "atividade": "Campeonato de problemas em equipes, depois torneio relâmpago da turma.",
   "abertura": "Fim do bimestre: o campeonato de mates em 3!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Fim do bimestre: **campeonato de mates em 3**! Valem todos os padrões que aprendemos.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "inicial",
     "texto": "Lembre: xeques que deixam uma resposta só, sacrifícios que abrem o rei e peças alinhadas com o rei adversário.",
     "pose": "pensativo"
    },
    {
     "fen": "Q2B3k/3n1ppp/8/8/8/3Nq3/r4PPP/7K w - - 0 1",
     "texto": "Um desafio especial: aqui o primeiro lance **não** é xeque! O bispo branco sai e prepara a ameaça. Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "d8a5",
      "acerto": "Um lance quieto e forte! Agora a dama branca entra na última fileira."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: os xeques vêm primeiro, mas às vezes um lance quieto prepara o mate. Bom campeonato!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Campeonato",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/2r2ppp/8/4q3/8/6P1/1Q3PRP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "b2b8",
       "c7c8",
       "b8c8",
       "e5e8",
       "c8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/p1p1N3/1pq1r1Q1/5B2/7r/8/PPP5/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "g6g8",
       "c6e8",
       "g8e8",
       "b8b7",
       "e8c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr4R/ppp1b3/2n5/2N5/8/2N5/PPP5/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "c5d7",
       "b8a8",
       "h8c8",
       "c6b8",
       "c8b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr2R2/ppp5/2n5/B2Np3/4n3/8/PPP2R2/K5b1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "a5c7",
       "b8a8",
       "f8c8",
       "c6b8",
       "c8b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/pppnr3/6N1/8/7Q/6q1/PPP5/K4B2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "h4h8",
       "d7f8",
       "h8f8",
       "e7e8",
       "f8e8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Num mate em 3, o primeiro lance…",
      "opcoes": [
       "Quase sempre é xeque, mas pode ser um lance quieto",
       "Nunca é xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/4r3/8/5q2/RP6/P1P5/RK5R w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "h1h8",
      "f4f8",
      "h8f8",
      "e6e8",
      "f8e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/p1p5/1p6/qB6/1b6/8/PPP5/K3Q3 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "e1e8",
      "b8b7",
      "b5c6",
      "b7a6",
      "e8c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr1R3/ppp4p/2n2N2/7n/8/2B5/PPPp4/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "f6d7",
      "b8a8",
      "e8c8",
      "c6b8",
      "c8b8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k3B2Q/ppp1n3/8/8/8/3qN3/PPP4r/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "e8h5",
      "e7g8",
      "h8g8",
      "d3d8",
      "g8d8"
     ]
    }
   ]
  },
  {
   "id": "6-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Quando atacar o rei rocado",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Reconhecer os sinais para o ataque: suas peças perto do rei, defensores longe e peões do roque enfraquecidos.",
   "atividade": "Partidas com pausa no lance 15: os dois contam as peças perto de cada rei e dizem quem pode atacar.",
   "abertura": "Antes de atacar o rei, a gente conta as tropas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Atacar o rei rocado é a parte mais emocionante do xadrez. Mas antes de atacar, procure os **sinais**.",
     "pose": "apresentando",
     "ilustra": "castelo"
    },
    {
     "fen": "rnb2rk1/pp3ppp/8/q5N1/8/3Q4/2B2PPP/5RK1 w - - 0 1",
     "texto": "Sinal 1: **suas peças perto do rei**. Aqui a dama, o bispo e o cavalo brancos miram h7.",
     "setas": [
      {
       "de": "d3",
       "para": "h7",
       "cor": "amarelo"
      },
      {
       "de": "g5",
       "para": "h7",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnb2rk1/pp3ppp/8/q5N1/8/3Q4/2B2PPP/5RK1 w - - 0 1",
     "texto": "Sinal 2: **defensores longe**. As peças pretas estão do outro lado: nenhum cavalo preto em f6 para defender h7.",
     "destaques": [
      {
       "casas": [
        "b8",
        "c8",
        "a8",
        "a5"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnb2rk1/pp3ppp/8/q5N1/8/3Q4/2B2PPP/5RK1 w - - 0 1",
     "texto": "Sinal 3: **peões do roque enfraquecidos** (que já avançaram) ou casas vazias perto do rei.",
     "pose": "pensativo"
    },
    {
     "fen": "rnb2rk1/pp3ppp/8/q5N1/8/3Q4/2B2PPP/5RK1 w - - 0 1",
     "texto": "Sua vez: com tantas peças brancas perto do rei preto, há mate em 1!",
     "pose": "curioso",
     "interativo": {
      "lance": "d3h7",
      "acerto": "Mate! As tropas brancas estavam perto, e as pretas longe."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: mais atacantes que defensores perto do rei? Hora de atacar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Os sinais",
    "itens": [
     {
      "tipo": "casa",
      "fen": "5rk1/5ppp/5n2/8/8/3Q4/2B2PPP/6K1 w - - 0 1",
      "pergunta": "Toque na peça preta que defende h7",
      "resposta": [
       "f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é um bom sinal para atacar o rei rocado?",
      "opcoes": [
       "Muitas peças suas perto dele",
       "O seu rei sem defesa"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/pppQb3/1Rn5/N6q/8/6n1/PPPN4/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a5c6",
       "b8a8",
       "d7c8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "5rk1/5p1p/6p1/8/8/8/3Q1PPP/6K1 w - - 0 1",
      "pergunta": "Toque no peão preto do roque que já avançou",
      "resposta": [
       "g6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr2NQ1/ppp5/7B/8/1q6/1P6/P1P5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f8d7",
       "b8a8",
       "g8c8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr2Q2/pppb4/1B6/4N3/r4n2/P7/1PP5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e5d7",
      "b8a8",
      "f8c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Se o adversário tem mais defensores perto do rei do que você tem atacantes…",
     "opcoes": [
      "É melhor preparar mais o ataque",
      "Sacrifique tudo"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "1kr4Q/pppb4/1N6/8/8/1P2n3/P1P5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "b6d7",
      "b8a8",
      "h8c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Peões do roque que já avançaram deixam…",
     "opcoes": [
      "Casas fracas perto do rei",
      "O rei mais seguro sempre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "O cavalo de f6: o grande defensor",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Eliminar, desviar ou expulsar o cavalo de f6, o defensor mais importante do roque.",
   "atividade": "Partidas com a \"caça ao cavalo de f6\": as brancas tentam trocar, atacar ou expulsar o cavalo preto de f6.",
   "abertura": "O cavalo de f6 é o guarda-costas do rei. Sem ele, h7 cai!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O cavalo preto de **f6** defende h7 e as casas perto do rei. Ele é o guarda-costas do roque.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "5rk1/p1q1bppp/5n2/6B1/8/3Q4/P4PPP/1B1R2K1 w - - 0 1",
     "texto": "A dama e o bispo brancos miram h7, mas o cavalo preto de f6 defende. O bispo branco de g5 elimina o defensor!",
     "setas": [
      {
       "de": "b1",
       "para": "h7",
       "cor": "amarelo"
      },
      {
       "de": "g5",
       "para": "f6",
       "cor": "vermelho"
      }
     ],
     "animacao": [
      "g5f6"
     ]
    },
    {
     "fen": "5rk1/p1q1bppp/5n2/6B1/8/3Q4/P4PPP/1B1R2K1 w - - 0 1",
     "texto": "Se as pretas recapturarem em f6, a dama branca dá mate em h7. Por isso o bispo branco de g5 ganha uma peça.",
     "pose": "pensativo"
    },
    {
     "fen": "r4rk1/pp2qppp/5n2/8/6P1/2PQ1N2/PPB5/1K1R4 w - - 0 1",
     "texto": "Outra forma: **expulsar** o cavalo com um peão. Sua vez: ataque o cavalo preto de f6!",
     "pose": "curioso",
     "interativo": {
      "lance": "g4g5",
      "acerto": "O cavalo preto precisa sair, e h7 fica sem defesa!"
     }
    },
    {
     "fen": "inicial",
     "texto": "As três formas: **eliminar** o cavalo (capturar), **desviar** (obrigar a sair) ou **expulsar** (atacar com um peão).",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no ataque ao roque, o primeiro alvo é o cavalo de f6!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O defensor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r2q1rk1/p3bppp/5n2/8/4N3/3Q4/2B2PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e4f6",
       "g7f6",
       "d3h7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/3bQppp/5nR1/q6N/8/1n6/4NPPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "h5f6",
       "g8h8",
       "e7f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/pppb1q1p/2n5/1B6/8/4Q3/PPP4P/1K2R1B1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "b5c6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "5rk1/5ppp/3b1n2/8/8/3Q4/2B2PPP/5RK1 w - - 0 1",
      "pergunta": "Toque no defensor mais importante do roque preto",
      "resposta": [
       "f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr4r/ppp2q1p/2n1b3/8/3N4/4Q3/PPP2B2/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d4c6",
       "b7c6",
       "e3a7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr4r/pppq2pp/2n5/8/1P6/2N1QP2/5BPP/4R1K1 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "b4b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r4rk1/p1q2ppp/3b1n2/8/4N3/3Q4/2B2PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e4f6",
      "g7f6",
      "d3h7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr5/pppQb3/1Rn5/N6q/8/6n1/PPPN4/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "a5c6",
      "b8a8",
      "d7c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Atacar o cavalo de f6 com um peão é…",
     "opcoes": [
      "Expulsar o defensor",
      "Defender o seu rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Os peões do roque enfraquecidos",
   "icone": "🕳️",
   "ilustra": "aperto",
   "objetivo": "Aproveitar as casas fracas que aparecem quando os peões do roque avançam (g6, h6): o mate em g7 e em h7.",
   "atividade": "Partidas em que as pretas começam com o peão em g6: as brancas procuram o mate em g7, e as pretas aprendem a defender.",
   "abertura": "Quando o peão do roque anda, fica um buraco. Hoje a gente entra por ele!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quando um peão do roque avança, ele deixa **casas fracas** que nenhum peão defende mais. Elas viram portas de entrada.",
     "pose": "apresentando",
     "ilustra": "aperto"
    },
    {
     "fen": "r4rk1/p4p1p/5Pp1/8/8/8/3Q1PPP/6K1 w - - 0 1",
     "texto": "O peão preto foi para g6, e as casas f6 e h6 ficaram fracas. O peão branco já ocupa f6 e protege g7.",
     "destaques": [
      {
       "casas": [
        "f6",
        "h6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r4rk1/p4p1p/5Pp1/8/8/8/3Q1PPP/6K1 w - - 0 1",
     "texto": "A dama branca vai para h6 (sem xeque!) e ameaça mate em g7. As pretas não conseguem defender.",
     "animacao": [
      "d2h6",
      "a7a6",
      "h6g7"
     ]
    },
    {
     "fen": "r4rk1/p4p1p/5Pp1/8/8/8/3Q1PPP/6K1 w - - 0 1",
     "texto": "Sua vez: entre pela casa fraca! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "d2h6",
      "acerto": "Ameaça de mate em g7: não tem defesa!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Por isso, não avance os peões do seu roque sem motivo: cada avanço deixa um buraco perto do rei.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão do roque avançado = casa fraca. Ponha a dama e um peão ou bispo lá perto!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Casas fracas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1kr5/p1p4p/QpP5/8/8/8/PPP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a6b7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr4r/p1p4p/1pP5/8/8/8/PPP1Q3/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e2a6",
       "h7h6",
       "a6b7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/5p1p/5Bp1/1q3p2/7Q/7P/nB3PP1/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "h4h6",
       "b5f1",
       "g1f1",
       "a2c3",
       "h6g7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "5rk1/5p1p/6p1/8/8/8/3Q1PPP/6K1 w - - 0 1",
      "pergunta": "Toque numa casa fraca perto do rei preto, que nenhum peão preto defende",
      "resposta": [
       "f6",
       "h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/5p1p/5npB/6Q1/8/7P/5PPr/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "g5f6",
       "h2g2",
       "g1g2",
       "f8e8",
       "f6g7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5rk1/p4p1p/5PpQ/8/8/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h6g7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr5/p1p5/1pB5/2p3q1/Q7/P7/1PP3Bn/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "a4a6",
      "g5c1",
      "b1c1",
      "h2f3",
      "a6b7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr5/p1p5/Bpn5/1Q6/8/P7/rPP5/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "b5c6",
      "a2b2",
      "b1b2",
      "c8d8",
      "c6b7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Avançar os peões do roque sem motivo…",
     "opcoes": [
      "Deixa casas fracas perto do rei",
      "Deixa o rei mais seguro"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Colunas abertas contra o rei",
   "icone": "🛣️",
   "ilustra": "rua",
   "objetivo": "Usar as colunas abertas perto do rei (g e h) para levar torres e dama ao ataque.",
   "atividade": "Partidas com torres: quem abrir uma coluna perto do rei adversário tenta dobrar as torres nela.",
   "abertura": "Uma coluna aberta perto do rei é uma estrada direto para o ataque!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Uma **coluna aberta** perto do rei adversário (g ou h) é uma estrada para as torres e a dama chegarem ao ataque.",
     "pose": "apresentando",
     "ilustra": "rua"
    },
    {
     "fen": "5rk1/p4pp1/8/7Q/8/7R/5PP1/6K1 w - - 0 1",
     "texto": "A coluna h está aberta: a torre branca de h3 protege a dama branca, que dá mate em h8.",
     "setas": [
      {
       "de": "h3",
       "para": "h8",
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "h5h8"
     ]
    },
    {
     "fen": "5rk1/5ppp/8/5pR1/4R3/3q2R1/5PPP/6bK w - - 0 1",
     "texto": "As torres brancas abrem a coluna h com sacrifícios, e a última torre dá o mate por ela.",
     "animacao": [
      "g5g7",
      "g8h8",
      "g7h7",
      "h8h7",
      "e4h4"
     ]
    },
    {
     "fen": "5rk1/5p1p/6pR/8/6N1/p1Bn4/p4PPP/7K w - - 0 1",
     "texto": "Sua vez: o cavalo branco dá xeque e a torre branca entra pela coluna h! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "g4f6",
      "acerto": "Xeque! Agora a torre branca captura em h7 com mate."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: abra uma coluna perto do rei e leve as peças pesadas para ela.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Colunas abertas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1kr5/1pp4p/8/Q7/8/R7/1PP5/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a5a8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/p1p5/Rp6/8/1N6/4nB1p/PPP4p/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b4c6",
       "b8a8",
       "a6a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/ppp5/8/1Rp5/3R4/1R2q3/PPP5/Kb6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "b5b7",
       "b8a8",
       "b7a7",
       "a8a7",
       "d4a4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "As peças que mais gostam de colunas abertas são…",
      "opcoes": [
       "As torres e a dama",
       "Os cavalos"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/4bppp/8/4B3/4B3/6RP/5PP1/1n4K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "g3g7",
       "g8h8",
       "g7h7",
       "h8g8",
       "h7h8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr5/pppb4/8/3B4/3B4/PR6/1PP5/1K4n1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "b3b7",
      "b8a8",
      "b7a7",
      "a8b8",
      "a7a8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1krN4/pppb4/Q7/nR2q3/5r2/1P6/P1P4R/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "b5b7",
      "a5b7",
      "a6b7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/1RB2p2/5q2/8/1P6/PbP5/1K1R4 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "d1d8",
      "f5c8",
      "b6b7",
      "b8a8",
      "d8c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Dobrar as torres numa coluna aberta é…",
     "opcoes": [
      "Pôr uma atrás da outra na mesma coluna",
      "Trocar as duas torres"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "O avanço dos peões contra o roque",
   "icone": "🌊",
   "ilustra": "corrida",
   "objetivo": "Entender quando avançar os peões contra o rei adversário: com os reis em lados diferentes e o seu rei seguro.",
   "atividade": "Partidas com roques em lados opostos (um rocado pequeno, o outro grande): quem avança os peões primeiro contra o rei adversário?",
   "abertura": "Os peões também atacam: uma onda de peões contra o roque!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quando os reis rocam em **lados diferentes**, os peões podem avançar contra o rei adversário sem descobrir o seu próprio rei.",
     "pose": "apresentando",
     "ilustra": "corrida"
    },
    {
     "fen": "r4rk1/pp2qppp/5n2/8/6P1/2PQ1N2/PPB5/1K1R4 w - - 0 1",
     "texto": "Aqui o rei branco está do outro lado, em b1. O peão branco de g4 pode avançar e expulsar o cavalo preto de f6.",
     "setas": [
      {
       "de": "g4",
       "para": "g5",
       "cor": "amarelo"
      },
      {
       "de": "g5",
       "para": "f6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r4rk1/pp2qppp/5n2/8/6P1/2PQ1N2/PPB5/1K1R4 w - - 0 1",
     "texto": "Sua vez: avance o peão branco e expulse o defensor!",
     "pose": "curioso",
     "interativo": {
      "lance": "g4g5",
      "acerto": "O cavalo preto sai e h7 fica sem defesa!"
     }
    },
    {
     "fen": "3q2k1/pp3ppp/3b4/8/6P1/8/PP3P1P/3Q2K1 b - - 0 1",
     "texto": "Com os reis do **mesmo lado**, cuidado: avançar os peões do roque abre o seu próprio rei. Aqui o peão branco foi para g4 e o rei branco ficou exposto: a dama preta pode entrar em h4 e o bispo preto mira h2.",
     "pose": "atencao",
     "setas": [
      {
       "de": "d8",
       "para": "h4",
       "cor": "vermelho"
      },
      {
       "de": "d6",
       "para": "h2",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f3",
        "h3"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3q1rk1/2p2ppp/8/p7/1p4PP/8/PPPQ4/2KR4 w - - 0 1",
     "texto": "Nesse tipo de partida é uma corrida: as brancas avançam os peões de g e h contra o rei preto, e as pretas avançam os peões de a e b contra o rei branco. Quem abrir primeiro o rei adversário costuma ganhar. Cada lance conta!",
     "pose": "pensativo",
     "setas": [
      {
       "de": "g4",
       "para": "g5",
       "cor": "amarelo"
      },
      {
       "de": "h4",
       "para": "h5",
       "cor": "amarelo"
      },
      {
       "de": "a5",
       "para": "a4",
       "cor": "azul"
      },
      {
       "de": "b4",
       "para": "b3",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: reis em lados diferentes? Avance os peões contra o rei adversário, rápido!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Os peões no ataque",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Avançar os peões contra o rei adversário é mais seguro quando…",
      "opcoes": [
       "Os reis rocaram em lados diferentes",
       "Os reis rocaram do mesmo lado"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1kr4r/pppq2pp/2n5/8/1P6/2N1QP2/5BPP/4R1K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "b4b5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "5rk1/5ppp/5n2/8/6PP/8/PPP5/1K6 w - - 0 1",
      "pergunta": "Toque no peão branco que pode expulsar o cavalo preto de f6",
      "resposta": [
       "g4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r4rk1/p4p1p/5Pp1/8/8/8/3Q1PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d2h6",
       "a7a6",
       "h6g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Num ataque com roques opostos, o que mais importa é…",
      "opcoes": [
       "A velocidade",
       "Ter o bispo bom"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "5rk1/5ppp/6n1/8/6PP/8/PPP5/2K5 w - - 0 1",
     "pergunta": "Toque no peão branco que pode avançar e atacar o cavalo preto de g6",
     "resposta": [
      "h4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4Nrk1/4bppp/7Q/3q2Rn/2r5/6P1/R4P1P/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "g5g7",
      "h5g7",
      "h6g7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1kr1q2r/pppb3p/2n5/8/3N4/4Q3/PPP2B2/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d4c6",
      "b7c6",
      "e3a7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Com os dois reis do mesmo lado, avançar os peões do seu roque…",
     "opcoes": [
      "Pode abrir o seu próprio rei",
      "É sempre bom"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Como se defender do ataque",
   "icone": "🧱",
   "ilustra": "escudo",
   "objetivo": "Defender o próprio rei: ver a ameaça do adversário, abrir casa de fuga, trocar o atacante e não avançar os peões do roque à toa.",
   "atividade": "Partidas com \"ameaça anunciada\": antes de jogar, o aluno diz em voz baixa o que o adversário ameaça.",
   "abertura": "Saber atacar é ótimo. Saber se defender ganha muitas partidas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Antes de cada lance, pergunte: **o que o adversário ameaça?** Muitas partidas se perdem por não ver a ameaça.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "6k1/5p1p/6p1/8/7R/6p1/1N2qPPP/1B4K1 w - - 0 1",
     "texto": "Aqui a dama preta ameaça mate em e1. O que fazer? O peão branco de h2 captura em g3 e abre a casa h2 para o rei branco.",
     "setas": [
      {
       "de": "e2",
       "para": "e1",
       "cor": "vermelho"
      }
     ],
     "animacao": [
      "h2g3"
     ]
    },
    {
     "fen": "6k1/5pp1/7p/8/8/5qPR/5PRP/6K1 w - - 0 1",
     "texto": "Sua vez: a dama preta ameaça mate em d1. Só um lance salva as brancas!",
     "pose": "curioso",
     "interativo": {
      "lance": "g1h1",
      "acerto": "O rei branco foge para o canto e a torre branca de g2 guarda a primeira fileira."
     }
    },
    {
     "fen": "4r1k1/p4ppp/8/8/8/8/P4PPP/3R2K1 w - - 0 1",
     "texto": "Primeira defesa: a **casa de fuga**. A torre preta ameaça mate na primeira fileira. Com o peão branco de h2 em h3, o rei branco ganha a casa h2 para fugir.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      },
      {
       "de": "h2",
       "para": "h3",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "h2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/p4ppp/8/8/6nq/8/P3BPPP/5RK1 w - - 0 1",
     "texto": "Segunda defesa: **trocar** a peça que ataca. A dama e o cavalo pretos ameaçam mate em h2. O bispo branco captura o cavalo preto em g4 e o ataque perde a força.",
     "setas": [
      {
       "de": "h4",
       "para": "h2",
       "cor": "vermelho"
      },
      {
       "de": "g4",
       "para": "h2",
       "cor": "vermelho"
      },
      {
       "de": "e2",
       "para": "g4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/p4ppp/3b4/8/7q/8/P2N1PPP/5RK1 w - - 0 1",
     "texto": "Terceira defesa: **trazer** um defensor para perto do rei. A dama e o bispo pretos miram h2. O cavalo branco vai para f3, defende h2 e ainda ataca a dama preta.",
     "setas": [
      {
       "de": "h4",
       "para": "h2",
       "cor": "vermelho"
      },
      {
       "de": "d6",
       "para": "h2",
       "cor": "vermelho"
      },
      {
       "de": "d2",
       "para": "f3",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "h2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3q2k1/pp3ppp/3b4/8/5PP1/7P/PP6/3Q2K1 b - - 0 1",
     "texto": "E não avance os peões do roque sem necessidade: eles são o muro do seu rei. Aqui os peões brancos avançaram e o rei branco ficou sem muro: a dama preta entra em h4 e o bispo preto ataca f4.",
     "pose": "atencao",
     "setas": [
      {
       "de": "d8",
       "para": "h4",
       "cor": "vermelho"
      },
      {
       "de": "d6",
       "para": "f4",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "g3",
        "h2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: veja a ameaça, procure a defesa, e só depois pense no seu ataque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Defesa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1k6/p1p5/1p6/8/R7/1p6/PPPq2N1/1K4B1 w - - 0 1",
      "pergunta": "As pretas têm uma ameaça terrível. Defenda!",
      "solucao": [
       "a2b3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/1pp5/p7/8/8/RPq5/PRP5/1K6 w - - 0 1",
      "pergunta": "As pretas têm uma ameaça terrível. Defenda!",
      "solucao": [
       "b1a1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A primeira pergunta antes de cada lance é…",
      "opcoes": [
       "O que o adversário ameaça?",
       "Qual peça é mais bonita?"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "4r1k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
      "pergunta": "As pretas ameaçam mate na primeira fileira. Toque num peão branco que pode abrir uma casa de fuga",
      "resposta": [
       "f2",
       "g2",
       "h2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Uma boa defesa contra o ataque é…",
      "opcoes": [
       "Trocar as peças que atacam o seu rei",
       "Avançar os peões do roque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Contra a ameaça de mate do corredor, você…",
     "opcoes": [
      "Abre uma casa de fuga para o rei",
      "Ignora a ameaça"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "6k1/5ppp/2b5/8/4q3/8/3Q1PPP/2R3K1 w - - 0 1",
     "pergunta": "Toque na casa onde as pretas ameaçam dar mate",
     "resposta": [
      "g2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que não avançar os peões do roque sem motivo?",
     "opcoes": [
      "Eles são o muro do seu rei",
      "Porque peão não anda"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando o adversário ataca, trazer peças para perto do rei…",
     "opcoes": [
      "Ajuda a defender",
      "Atrapalha"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "6-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: festival de combinações",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar o ano: táticas, combinações, mates em 2 e em 3, e o ataque ao rei rocado.",
   "atividade": "Festival em estações (uma por tema do ano); depois, partidas com bônus para quem fizer uma combinação.",
   "abertura": "Revisão do ano: um festival com todas as combinações!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Revisão do ano! Táticas, combinações, **mates em 2 e em 3** e o **ataque ao rei rocado**.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "**Aula 3, O que é uma combinação:** Olhe: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6, no rei e na dama pretos.",
     "setas": [
      {
       "de": "d4",
       "para": "e6",
       "cor": "amarelo"
      },
      {
       "de": "e6",
       "para": "f8",
       "cor": "vermelho"
      },
      {
       "de": "e6",
       "para": "c7",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
     "texto": "**Aula 6, Atração: trazer a peça para a armadilha:** Este é o mate de **Anastácia**: o cavalo branco de e7 guarda as casas de fuga, e falta só trazer o rei preto para h7.",
     "destaques": [
      {
       "casas": [
        "g8",
        "g6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6rk/6pp/8/4N3/3q4/8/6PP/7K w - - 0 1",
     "texto": "**Aula 11, O mate sufocado:** O rei preto em h8 está preso pela torre preta e pelos peões pretos. O cavalo branco salta para f7: mate!",
     "animacao": [
      "e5f7"
     ],
     "destaques": [
      {
       "casas": [
        "g8",
        "g7",
        "h7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r6k/p6p/8/B7/2B5/8/6PP/6K1 w - - 0 1",
     "texto": "**Aula 15, Os dois bispos: o mate de Boden:** O bispo branco de c4 guarda g8. O outro bispo branco vai para c3 e dá mate pela grande diagonal.",
     "setas": [
      {
       "de": "c4",
       "para": "g8",
       "cor": "verde"
      }
     ],
     "animacao": [
      "a5c3"
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "texto": "**Aula 19, O ponto fraco f7:** O **mate de Légal**: as pretas capturaram a dama branca em d1. Mas o bispo branco captura em f7 com xeque...",
     "animacao": [
      "c4f7",
      "e8e7"
     ]
    },
    {
     "fen": "R4rk1/3b1ppp/5n2/5N2/8/5N2/5PPP/7K w - - 0 1",
     "texto": "**Aula 23, O cavalo em e7 e a última fileira:** O cavalo branco dá xeque em e7. O rei preto só pode ir para h8.",
     "animacao": [
      "f5e7",
      "g8h8"
     ],
     "setas": [
      {
       "de": "e7",
       "para": "g8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "5rk1/p1q1bppp/5n2/6B1/8/3Q4/P4PPP/1B1R2K1 w - - 0 1",
     "texto": "**Aula 26, O cavalo de f6: o grande defensor:** A dama e o bispo brancos miram h7, mas o cavalo preto de f6 defende. O bispo branco de g5 elimina o defensor!",
     "setas": [
      {
       "de": "b1",
       "para": "h7",
       "cor": "amarelo"
      },
      {
       "de": "g5",
       "para": "f6",
       "cor": "vermelho"
      }
     ],
     "animacao": [
      "g5f6"
     ]
    },
    {
     "fen": "r4rk1/pp2qppp/5n2/8/6P1/2PQ1N2/PPB5/1K1R4 w - - 0 1",
     "texto": "**Aula 29, O avanço dos peões contra o roque:** Aqui o rei branco está do outro lado, em b1. O peão branco de g4 pode avançar e expulsar o cavalo preto de f6.",
     "setas": [
      {
       "de": "g4",
       "para": "g5",
       "cor": "amarelo"
      },
      {
       "de": "g5",
       "para": "f6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O caminho de toda combinação: xeques, capturas e ameaças; a tática que quase funciona; o sacrifício que a faz funcionar.",
     "pose": "pensativo"
    },
    {
     "fen": "R1N2rk1/3N1ppp/5n2/8/7b/7P/5PP1/6K1 w - - 0 1",
     "texto": "Sua vez: cavalo, torre e última fileira, num mate em 3. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "c8e7",
      "acerto": "Xeque! Agora a torre branca entra em f8."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: quem procura combinações em toda partida acaba achando. Parabéns pelo ano!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1kr5/pppb4/4Q3/4B3/8/P3q3/1PP5/1K2B3 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "e5c7",
       "b8c7",
       "e6e3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r2q1rk1/p3bppp/5n2/8/4N3/3Q4/2B2PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e4f6",
       "g7f6",
       "d3h7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5r1k/5ppp/2r4B/6R1/5p2/2N5/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "h6g7",
       "h8g8",
       "g7f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/ppp5/4NrR1/8/3r4/5b2/PPP5/1KB5 w - - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "g6g8",
       "f6f8",
       "g8f8",
       "d4d8",
       "f8d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r4rk1/p4p1p/5Pp1/8/8/8/3Q1PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d2h6",
       "a7a6",
       "h6g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual destes é um sacrifício clássico contra o roque?",
      "opcoes": [
       "O bispo em h7",
       "O peão em a3"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1kr1Q3/ppp5/1Rn5/8/B4r1R/P7/1PP1q3/1K6 w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "b6b7",
      "b8b7",
      "a4c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp2r2/8/3q4/8/1P6/PRP3Q1/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 3 lances",
     "solucao": [
      "g2g8",
      "f7f8",
      "g8f8",
      "d5d8",
      "f8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1krR4/pppb4/1B6/r1N2n2/8/B7/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c5d7",
      "b8a8",
      "d8c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1krR4/ppp5/1Qn5/B7/8/r3n3/PPPB2b1/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d8c8",
      "b8c8",
      "b6c7"
     ]
    }
   ]
  },
  {
   "id": "6-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o ano com um torneio oficial: relógio, anotação e muitas combinações.",
   "atividade": "Torneio de encerramento em 5 rodadas (sistema suíço), com relógio e anotação, e entrega dos certificados do ano.",
   "abertura": "Último dia do ano: torneio e festa!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Último dia: **torneio de encerramento**, com relógio, anotação e as regras oficiais.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "1Q3rk1/p3nppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 5, Eliminação do defensor e desvio:** A torre preta de f8 defende a última fileira. Sem ela, a torre branca daria mate em d8.",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f8"
       ],
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "3r3k/pR6/5N2/8/8/8/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 13, Torre e cavalo: os mates árabe e de Anastácia:** O **mate árabe**: o cavalo branco de f6 protege h7 e guarda g8. A torre branca chega em h7: mate!",
     "setas": [
      {
       "de": "b7",
       "para": "h7",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "g8",
        "h7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "5r1k/5ppp/2r4B/6R1/5p2/2N5/5PPP/7K w - - 0 1",
     "texto": "**Aula 21, Descobertos e xeques duplos no ataque:** A torre branca de g5 mira o rei preto, mas o bispo branco está no meio. O bispo captura em g7 com xeque!",
     "setas": [
      {
       "de": "g5",
       "para": "g8",
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "h6g7",
      "h8g8"
     ]
    },
    {
     "fen": "5rk1/5ppp/8/5pR1/4R3/3q2R1/5PPP/6bK w - - 0 1",
     "texto": "**Aula 28, Colunas abertas contra o rei:** As torres brancas abrem a coluna h com sacrifícios, e a última torre dá o mate por ela.",
     "animacao": [
      "g5g7",
      "g8h8",
      "g7h7",
      "h8h7",
      "e4h4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Lembre: antes de cada lance, veja a ameaça do adversário. Depois procure os xeques, as capturas e as ameaças!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Parabéns pelo ano! Bom torneio!",
     "pose": "comemorando"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3N2k1/5pNp/6p1/8/3r1Q2/2q5/5PPP/7K w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f4f7",
       "g8h8",
       "f7f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5rk1/p4pp1/8/7Q/8/7R/5PP1/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h5h8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O mate em 2 precisa funcionar contra…",
      "opcoes": [
       "Todas as respostas do adversário",
       "A resposta mais fácil"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1QN2rk1/5ppp/B7/8/6q1/6P1/5P1P/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c8e7",
      "g8h8",
      "b8f8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Peça tocada…",
     "opcoes": [
      "Peça jogada",
      "Pode trocar"
     ],
     "correta": 0
    }
   ]
  }
 ],
 "extras": [
  {
   "id": "6-x01",
   "extra": true,
   "titulo": "Raio-X e interferência",
   "icone": "🩻",
   "ilustra": "raio",
   "objetivo": "Conhecer duas táticas de linha: o raio-X (a peça defende ou ataca através de uma peça do adversário) e a interferência (uma peça entra no meio da linha de defesa do adversário).",
   "atividade": "Caça em duplas: em cada partida, procurem linhas (colunas, fileiras e diagonais) com duas peças. Tem raio-X? Dá para entrar no meio da linha de defesa?",
   "abertura": "Hoje são duas táticas de linha: o raio-X e a interferência.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Duas táticas de **linha**: o **raio-X** e a **interferência**. As duas acontecem em colunas, fileiras e diagonais.",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "3R4/5pkp/6p1/3r4/8/8/3q1PPP/2Q3K1 w - - 0 1",
     "texto": "**Raio-X**: a torre branca de d8 enxerga d2 **através** da torre preta de d5, como num raio-X.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d8"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "d5"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "d2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3R4/5pkp/6p1/3r4/8/8/3q1PPP/2Q3K1 w - - 0 1",
     "texto": "A dama branca captura a dama preta. A torre preta recaptura, sai do caminho… e a torre branca de d8 captura de volta!",
     "animacao": [
      "c1d2",
      "d5d2",
      "d8d2"
     ]
    },
    {
     "fen": "Q2q2k1/5ppp/8/2p5/3r4/7P/PP4P1/3R2K1 w - - 0 1",
     "texto": "Sua vez: a torre branca de d1 enxerga d8 através da torre preta. Mate em 2!",
     "pose": "curioso",
     "interativo": {
      "lance": "a8d8",
      "acerto": "A torre preta recaptura e a torre branca dá o mate em d8!"
     }
    },
    {
     "fen": "4r2n/6RP/8/8/4k1K1/8/8/8 w - - 0 1",
     "texto": "**Interferência**: a torre preta de e8 defende o cavalo preto de h8 pela 8ª fileira.",
     "destaques": [
      {
       "casas": [
        "e8"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "h8"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "g8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4r2n/6RP/8/8/4k1K1/8/8/8 w - - 0 1",
     "texto": "A torre branca entra em g8, no meio do caminho. Se a torre preta capturar, o peão branco captura e vira dama. Se não capturar, a torre branca captura o cavalo!",
     "animacao": [
      "g7g8",
      "e8e7",
      "g8h8"
     ]
    },
    {
     "fen": "r2n4/2RP4/p2k4/3p4/5PP1/2P5/P7/4K3 w - - 0 1",
     "texto": "Sua vez: a torre preta de a8 defende o cavalo preto de d8. Ponha a torre branca no meio do caminho!",
     "pose": "curioso",
     "interativo": {
      "lance": "c7c8",
      "acerto": "Interferência! O cavalo preto perdeu o defensor."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **raio-X** é ver através de uma peça; **interferência** é cortar a linha de defesa do adversário.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Raio-X e interferência",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r2n1k2/PR3p1p/2p3p1/2Pp2P1/3P3P/4KP2/8/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "b7b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/3q4/8/1Q6/6b1/PP5B/2K5 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "b4d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2Qq3k/6pp/8/4p3/3r4/6K1/PP5P/3R4 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c8d8",
       "d4d8",
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r4n1k/4RP1p/8/6P1/p5KP/8/P7/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "e7e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4R3/pkp5/1p6/4r3/8/8/PPP1q3/1K3Q2 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "f1e2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na interferência, a peça branca…",
      "opcoes": [
       "Entra no meio da linha entre a peça preta e a peça que ela defende",
       "Captura o rei preto",
       "Volta para a casa de saída"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r2r4/2RP1pp1/4pk1p/8/8/5P2/5PKP/2R5 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "c7c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2Rr3k/p2r2pp/6p1/8/8/4PP2/P7/3R1K2 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c8d8",
      "d7d8",
      "d1d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/4q3/8/6Q1/1b6/B5PP/5K2 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "g4e6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No raio-X, a peça…",
     "opcoes": [
      "Ataca ou defende através de uma peça do adversário",
      "Pula por cima das peças, como o cavalo"
     ],
     "correta": 0
    }
   ]
  }
 ]
};
