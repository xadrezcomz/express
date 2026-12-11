// Gerado por ferramentas/gera-aulas.js em — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['em'] = {
 "serie": "em",
 "nome": "Ensino Médio",
 "idade": "15 a 17 anos (1ª, 2ª e 3ª séries juntas)",
 "descricao": "Uma grade só para as três séries do Ensino Médio, que costumam ter aula juntas; serve para quem começa do zero e para quem já joga. Fundamentos em ritmo acelerado no 1º bimestre (regras, lances especiais, notação e relógio, mates básicos, abertura, valor das peças e padrões de mate); as táticas no 2º; aberturas e estratégia no 3º; finais, cálculo e preparação para torneio no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Os fundamentos",
  "As táticas",
  "Aberturas e estratégia",
  "Finais e o jogador de torneio"
 ],
 "aulas": [
  {
   "id": "em-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Boas-vindas: as peças, as regras e o objetivo",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Apresentar o ano e garantir que toda a turma domina o movimento das peças, o xeque-mate e o afogamento, venha de onde vier.",
   "atividade": "Duplas misturadas: quem já joga com quem está começando. Partida livre; o mais experiente explica os lances especiais quando aparecerem e, no fim, os dois apontam o melhor lance da partida.",
   "abertura": "Bem-vindos ao xadrez no Ensino Médio! Hoje a gente acerta a base, para todo mundo seguir junto.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos! Neste ano: **fundamentos** no 1º bimestre, **táticas** no 2º, **aberturas e estratégia** no 3º e **finais e torneio** no 4º, com um torneio no fim de cada bimestre.",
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
     "fen": "inicial",
     "texto": "Na próxima aula, os **lances especiais**: o roque, o en passant e a promoção em detalhe. Resumo de hoje: cada peça tem o seu movimento, o rei nunca pode ficar em xeque, e a partida termina no xeque-mate ou num empate.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/2N5/8/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "d3",
       "e4",
       "b3",
       "a4",
       "d7",
       "e6",
       "b7",
       "a6"
      ],
      "origem": "c5"
     },
     {
      "tipo": "casa",
      "fen": "8/7k/8/3B4/8/8/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o bispo branco pode ir",
      "resposta": [
       "e4",
       "f3",
       "g2",
       "h1",
       "e6",
       "f7",
       "g8",
       "c4",
       "b3",
       "a2",
       "c6",
       "b7",
       "a8"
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
      "fen": "1k1Q4/8/1K6/8/8/8/8/8 b - - 0 1"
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
      "fen": "k7/2Q5/1K6/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/1R6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b1b8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/5K2/8/8/8/8/8/R7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "a1h1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/7Q/2K5/8/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h7b7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei preto não está em xeque e as pretas não têm nenhum lance. O resultado é…",
     "opcoes": [
      "Empate por afogamento",
      "Vitória das brancas",
      "As pretas passam a vez"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Os lances especiais: roque, en passant e promoção",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Dominar os três lances especiais e as condições de cada um: quando o roque é proibido, quando vale o en passant e em que peça promover.",
   "atividade": "Partidas com \"fiscal\": a cada lance especial jogado, o adversário confere em voz alta se ele era permitido. Lance especial errado vale uma advertência.",
   "abertura": "Três regras que muita gente joga errado. Hoje elas ficam claras de vez.",
   "teoria": [
    {
     "fen": "4k3/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQ - 0 1",
     "texto": "**Roque**: o rei anda duas casas para o lado da torre, e a torre pula para o outro lado dele. É o único lance em que duas peças se mexem.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "g1",
        "c1"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4k3/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQ - 0 1",
     "texto": "Sua vez: faça o roque pequeno com as brancas!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1g1",
      "acerto": "Roque pequeno (O-O): o rei branco em g1 e a torre branca em f1."
     }
    },
    {
     "fen": "4k3/6pp/8/8/2b5/8/6PP/4K2R w K - 0 1",
     "texto": "O roque é **proibido** se o rei ou a torre já se mexeram, se o rei está em xeque, ou se ele passa ou cai numa casa atacada. Aqui o bispo preto ataca f1: nada de roque pequeno.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "f1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/8/2pP4/8/8/8/6K1 w - c6 0 1",
     "texto": "**En passant**: o peão preto pulou duas casas e parou ao lado do peão branco. O peão branco pode capturá-lo como se ele tivesse andado uma casa só.",
     "destaques": [
      {
       "casas": [
        "c5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/8/2pP4/8/8/8/6K1 w - c6 0 1",
     "texto": "Sua vez: capture en passant com o peão branco!",
     "interativo": {
      "lance": "d5c6",
      "acerto": "En passant! O peão branco vai para c6 e o peão preto de c5 sai do tabuleiro."
     }
    },
    {
     "fen": "6k1/8/8/2pP4/8/8/8/6K1 w - c6 0 1",
     "texto": "O en passant só vale **no lance seguinte** ao pulo. Se você jogar outra coisa, perdeu a chance.",
     "pose": "pensativo"
    },
    {
     "fen": "8/1P6/8/8/8/k7/6K1/8 w - - 0 1",
     "texto": "**Promoção**: o peão que chega à última fileira vira dama, torre, bispo ou cavalo, à escolha. Quase sempre, dama.",
     "destaques": [
      {
       "casas": [
        "b8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/1P6/8/8/8/k7/6K1/8 w - - 0 1",
     "texto": "Sua vez: promova o peão branco a dama!",
     "pose": "curioso",
     "interativo": {
      "lance": "b7b8q",
      "acerto": "Dama nova em b8!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: roque só com rei e torre parados e sem casa atacada no caminho; en passant só na hora; promoção na peça que for melhor.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Lances especiais",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4k3/5ppp/8/8/8/8/5PPP/4K2R w K - 0 1",
      "pergunta": "Faça o roque pequeno com as brancas",
      "solucao": [
       "e1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/4Pp2/8/8/8/6K1 w - f6 0 1",
      "pergunta": "Capture en passant com o peão branco",
      "solucao": [
       "e5f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/6P1/8/7k/8/8/8/1K6 w - - 0 1",
      "pergunta": "Promova o peão branco a dama",
      "solucao": [
       "g7g8q"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei branco pode fazer o roque pequeno?",
      "opcoes": [
       "Não: a casa f1 está atacada pelo bispo preto",
       "Sim: o rei não está em xeque"
      ],
      "correta": 0,
      "fen": "4k3/5pp1/8/8/2b5/8/6PP/4K2R w K - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão que chega à última fileira pode virar…",
      "opcoes": [
       "Dama, torre, bispo ou cavalo",
       "Só dama",
       "Qualquer peça, até rei"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/ppp5/8/8/8/8/PPP5/R3K3 w Q - 0 1",
     "pergunta": "Faça o roque grande com as brancas",
     "solucao": [
      "e1c1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/8/8/8/6Pp/8/8/1K6 b - g3 0 1",
     "pergunta": "Capture en passant com o peão preto",
     "solucao": [
      "h4g3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão preto pulou duas casas e parou ao lado do seu peão. Você jogou outro lance. Ainda pode capturar en passant depois?",
     "opcoes": [
      "Não: só valia no lance seguinte ao pulo",
      "Sim, a qualquer momento"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "Notação e relógio: jogando como em torneio",
   "icone": "✍️",
   "ilustra": "mapa",
   "objetivo": "Ler e escrever a partida na notação algébrica e usar o relógio de xadrez corretamente.",
   "atividade": "Partidas de 10 minutos para cada um, com súmula. No fim, as duplas trocam as súmulas e tentam reproduzir a partida do outro: se não der, alguém anotou errado.",
   "abertura": "Em torneio, todo lance é escrito e cada jogador tem um tempo. Vamos jogar do jeito oficial.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Cada casa tem um nome: a **coluna** (letra de a até h) e a **fileira** (número de 1 a 8). Esta é a casa e4.",
     "pose": "apresentando",
     "ilustra": "mapa",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "As peças têm letras: **R** rei, **D** dama, **T** torre, **B** bispo e **C** cavalo. O peão não tem letra: o lance do peão é só a casa de chegada, como e4.",
     "pose": "pensativo",
     "animacao": [
      "e2e4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Sua vez: jogue **Cf3** com as brancas.",
     "pose": "curioso",
     "interativo": {
      "lance": "g1f3",
      "acerto": "Cf3: o cavalo branco foi para f3."
     }
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "Os símbolos: **x** captura: aqui o peão branco captura em d5, e o lance se escreve exd5. Depois vêm **+** xeque, **#** mate, **O-O** roque pequeno, **O-O-O** roque grande e **e8=D** promoção.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O **relógio** tem um lado para cada jogador, e só corre o tempo de quem está pensando. Jogue e aperte o relógio **com a mesma mão** que mexeu a peça.",
     "pose": "atencao",
     "ilustra": "alarme"
    },
    {
     "fen": "8/8/5k2/8/3K4/4N3/8/8 w - - 0 1",
     "texto": "Se o seu tempo acabar, você perde, a não ser que o adversário não tenha material para dar mate: aí é empate. Aqui, se o tempo das pretas acabar, é empate: rei e cavalo brancos não dão mate.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d4",
        "e3"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: anote cada lance, aperte o relógio com a mão que jogou e guarde tempo para o fim da partida.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Notação e relógio",
    "itens": [
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque na casa e5",
      "resposta": [
       "e5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque na casa onde está a dama branca",
      "resposta": [
       "d1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Como se anota o cavalo branco capturando o peão preto de e5?",
      "opcoes": [
       "Cxe5",
       "Ce5x",
       "xe5"
      ],
      "correta": 0,
      "fen": "6k1/8/2n5/4p3/3P4/5N2/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O que quer dizer Bb5+?",
      "opcoes": [
       "O bispo vai para b5 e dá xeque",
       "O bispo captura em b5"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O seu tempo acabou e o adversário só tem o rei. Resultado?",
      "opcoes": [
       "Empate: ele não tem como dar mate",
       "Você perde"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Lance \"exd5\": o que aconteceu?",
     "opcoes": [
      "O peão de e capturou em d5",
      "O rei foi para d5"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Você esqueceu de apertar o relógio. O que acontece?",
     "opcoes": [
      "O seu tempo continua correndo",
      "O relógio para sozinho"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Como se anota o roque grande?",
     "opcoes": [
      "O-O-O",
      "O-O",
      "Rc1"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "Os mates básicos: duas torres, dama e torre",
   "icone": "📦",
   "ilustra": "escada",
   "objetivo": "Dar mate com duas torres (a escada), com dama e rei (a caixa) e com torre e rei (o corte e a oposição), sem cair no afogamento.",
   "atividade": "Treino em duplas: um fica só com o rei, o outro com rei e dama (depois rei e torre). Quem tem a peça tenta dar mate em menos de 20 lances; troquem os lados.",
   "abertura": "Ganhar material não basta: é preciso saber terminar. Hoje são os mates que todo jogador precisa saber.",
   "teoria": [
    {
     "fen": "8/8/4k3/R7/1R6/8/8/7K w - - 0 1",
     "texto": "Com **duas torres** o mate é uma **escada**: uma torre corta uma fileira, a outra dá xeque na fileira seguinte.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "8/8/4k3/R7/1R6/8/8/7K w - - 0 1",
     "texto": "Xeque, o rei preto sobe, xeque de novo... até a borda. Na última fileira, o xeque é mate.",
     "animacao": [
      "b4b6",
      "e6e7",
      "a5a7",
      "e7e8",
      "b6b8"
     ]
    },
    {
     "fen": "8/8/8/4k3/8/3Q4/8/K7 w - - 0 1",
     "texto": "Com **dama e rei**, a dama fica a um pulo de cavalo do rei preto e o prende numa **caixa**, que encolhe a cada lance.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "d3"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/7k/5Q2/8/8/8/8/2K5 w - - 0 1",
     "texto": "Com o rei preto na borda, a dama branca espera e o **rei branco vem ajudar**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "f6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/2Q5/8/8/8/K7/8/k7 w - - 0 1",
     "texto": "**Cuidado!** Aqui a dama branca não pode ir para b6 nem c2: o rei preto ficaria sem lances e seria **afogamento**.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "b6",
        "c2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/2Q5/8/8/8/K7/8/k7 w - - 0 1",
     "texto": "Sua vez: dê o xeque-mate com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "c7c1",
      "acerto": "Xeque-mate sem afogar!"
     }
    },
    {
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "texto": "Com **torre e rei**: a torre corta o rei preto e o rei branco fica em frente a ele, com uma casa entre os dois. Aí o xeque da torre é mate.",
     "destaques": [
      {
       "casas": [
        "e6",
        "e8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "texto": "Sua vez: dê o xeque-mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "g2g8",
      "acerto": "Xeque-mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: escada com duas torres, caixa com a dama, oposição com a torre. E, antes de cada lance, a pergunta: **o rei dele ainda tem lance?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mates básicos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/1Q6/8/2K5/k7/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b6b3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/5Q2/7k/5K2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "f3g2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5K1k/8/8/4R3/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e4h4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/Q7/7k/4K3/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e4f4",
       "h5h4",
       "a6h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/5K2/3R4/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f5g6",
       "h8g8",
       "d4d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate com dama, por que não deixar o rei preto sem nenhum lance antes do mate?",
      "opcoes": [
       "Porque é afogamento: empate",
       "Porque a dama fica presa",
       "Não tem problema nenhum"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/8/8/K6Q/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "a5b6",
      "a8b8",
      "h5e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/2K5/8/k7/6R1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c4c3",
      "a2a3",
      "g1a1"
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
     "fen": "k7/2Q5/1K6/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que é mais difícil dar mate com a torre do que com a dama?",
     "opcoes": [
      "A torre não anda na diagonal, então o rei branco precisa ajudar mais",
      "Porque a torre vale mais"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "A abertura: princípios e erros comuns",
   "icone": "🚀",
   "ilustra": "foguete",
   "objetivo": "Começar bem a partida com os três princípios (centro, desenvolvimento e roque) e reconhecer os erros clássicos: dama cedo, a mesma peça várias vezes, peões demais e rei aberto.",
   "atividade": "Partidas em que os 8 primeiros lances de cada um são conferidos pelo colega: cada lance que fere um princípio vale um ponto para o adversário. Depois, partida livre.",
   "abertura": "Os primeiros lances decidem muitas partidas. Três princípios bastam para começar bem.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A **abertura** são os primeiros 10 a 15 lances. O objetivo: deixar as peças prontas para o meio da partida.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "inicial",
     "texto": "Princípio 1: lute pelo **centro**. As quatro casas do meio são as mais importantes: dali as peças alcançam o tabuleiro todo.",
     "destaques": [
      {
       "casas": [
        "d4",
        "d5",
        "e4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "Princípio 2: **desenvolva** as peças. Primeiro os cavalos, depois os bispos, cada um uma vez só.",
     "animacao": [
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5"
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Princípio 3: faça o **roque**. O rei fica protegido no canto, e a torre branca vem para o meio.",
     "setas": [
      {
       "de": "e1",
       "para": "g1",
       "cor": "amarelo"
      },
      {
       "de": "h1",
       "para": "f1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Sua vez: faça o roque com as brancas!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1g1",
      "acerto": "Roque! Rei seguro e torre ativa."
     }
    },
    {
     "fen": "inicial",
     "texto": "Os erros mais comuns: **dama cedo demais**, mexer a **mesma peça** várias vezes, mexer **peões demais** e abrir o **próprio rei**.",
     "pose": "apresentando",
     "ilustra": "perigo"
    },
    {
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "A dama branca saiu cedo. As peças pretas se desenvolvem atacando a dama, e cada ataque é um lance de graça para as pretas.",
     "setas": [
      {
       "de": "g6",
       "para": "h5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Abrir o próprio rei é o pior erro. Olhe o **mate do louco**: as brancas avançam os peões f e g, e a dama preta dá mate.",
     "animacao": [
      "f2f3",
      "e7e5",
      "g2g4",
      "d8h4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **centro**, **desenvolvimento** e **roque**; dama só com motivo, cada peça uma vez, poucos lances de peão e o rei protegido.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Princípios da abertura",
    "itens": [
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque numa das quatro casas do centro",
      "resposta": [
       "d4",
       "d5",
       "e4",
       "e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 1",
      "pergunta": "Jogue o lance que desenvolve o outro cavalo branco e ataca o peão preto de e5",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R w KQ - 0 1",
      "pergunta": "Faça o roque com as brancas",
      "solucao": [
       "e1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR w KQkq g6 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d1h5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "As pretas enfraqueceram o próprio rei. Ache o lance forte das brancas",
      "solucao": [
       "f3e5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Jogue o lance que desenvolve o cavalo preto e defende o peão de e5",
     "solucao": [
      "b8c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppp2pp/8/4p3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Ache o xeque forte das brancas",
     "solucao": [
      "d1h5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "pergunta": "Jogue o cavalo preto para defender f7 e se desenvolver ao mesmo tempo",
     "solucao": [
      "g8f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Os três princípios da abertura são…",
     "opcoes": [
      "Centro, desenvolvimento e roque",
      "Dama cedo, peões e xeques"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "O valor das peças: trocas e peças penduradas",
   "icone": "⚖️",
   "ilustra": "moedas",
   "objetivo": "Usar a tabela de valores (peão 1, cavalo 3, bispo 3, torre 5, dama 9) para decidir trocas e encontrar as peças sem defesa, as suas e as do adversário.",
   "atividade": "Partidas com a \"regra do placar\": a cada captura, os dois dizem em voz alta o saldo de material (por exemplo, \"+2 para as brancas\"). Quem errar a conta perde um ponto.",
   "abertura": "Toda captura é uma conta. Hoje a gente aprende a fazer essa conta antes de jogar.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A tabela de valores: **peão 1**, **cavalo 3**, **bispo 3**, **torre 5** e **dama 9**. O rei não tem valor: sem ele, não há partida.",
     "ilustra": "moedas",
     "pose": "apresentando"
    },
    {
     "fen": "6k1/8/4p3/3r4/8/2N5/8/6K1 w - - 0 1",
     "texto": "O cavalo branco (3) pode capturar a torre preta (5), mesmo com o peão preto defendendo.",
     "setas": [
      {
       "de": "c3",
       "para": "d5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/8/4p3/3r4/8/2N5/8/6K1 w - - 0 1",
     "texto": "Você dá 3 e recebe 5: é uma troca **boa** (+2).",
     "animacao": [
      "c3d5",
      "e6d5"
     ]
    },
    {
     "fen": "6k1/8/4p3/3n4/8/8/8/3R2K1 w - - 0 1",
     "texto": "Aqui é o contrário: a torre branca (5) captura o cavalo preto (3) e o peão preto recaptura a torre. Troca **ruim** (−2).",
     "pose": "atencao",
     "animacao": [
      "d1d5",
      "e6d5"
     ]
    },
    {
     "fen": "7k/6p1/5r2/8/8/2B5/8/6K1 w - - 0 1",
     "texto": "Sua vez: faça a troca boa! O bispo branco captura a torre preta.",
     "pose": "curioso",
     "interativo": {
      "lance": "c3f6",
      "acerto": "Deu 3, ganhou 5!"
     }
    },
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "Peça **pendurada** é a que está atacada e sem defesa: pode ser capturada de graça.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "Sua vez: capture o bispo preto pendurado com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d6",
      "acerto": "Presente aceito: mais 3 moedinhas!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de capturar, some o que você dá e o que recebe. E, a cada lance do adversário, pergunte: **o que ficou sem defesa?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Valor e trocas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/5n2/8/8/8/1B6/6K1 w - - 0 1",
      "pergunta": "Capture o cavalo preto pendurado com o bispo branco",
      "solucao": [
       "b2f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/3r4/8/8/8/8/8/3Q2K1 w - - 0 1",
      "pergunta": "Capture a torre preta pendurada com a dama branca",
      "solucao": [
       "d1d7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "5bk1/8/8/2N5/8/8/8/6K1 w - - 0 1",
      "pergunta": "Toque na peça branca pendurada que está atacada",
      "resposta": [
       "c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/2p5/3r4/8/4N3/8/8/6K1 w - - 0 1",
      "pergunta": "Faça a troca boa: o cavalo branco captura a torre preta",
      "solucao": [
       "e4d6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A dama branca deve capturar o peão preto de e5?",
      "opcoes": [
       "Sim",
       "Não: o peão está defendido e a dama vale 9"
      ],
      "correta": 1,
      "fen": "6k1/8/3p4/4p3/8/8/4Q3/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Você entrega um bispo (3) e ganha uma torre (5). O saldo é…",
      "opcoes": [
       "+2",
       "−2",
       "0"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/8/8/1q6/3N4/8/8/6K1 w - - 0 1",
     "pergunta": "Capture a dama preta pendurada com o cavalo branco",
     "solucao": [
      "d4b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/8/1p6/2n5/3P4/8/8/6K1 w - - 0 1",
     "pergunta": "Faça a troca boa com o peão branco",
     "solucao": [
      "d4c5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A torre branca deve capturar o bispo preto?",
     "opcoes": [
      "Sim",
      "Não, o peão preto defende o bispo"
     ],
     "correta": 1,
     "fen": "6k1/1p6/2b5/8/8/8/8/2R3K1 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça preta está pendurada?",
     "opcoes": [
      "O cavalo preto",
      "O bispo preto"
     ],
     "correta": 0,
     "fen": "6k1/8/5p2/2n1b3/8/8/8/2R3K1 w - - 0 1"
    }
   ]
  },
  {
   "id": "em-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Padrões de mate: corredor, beijo e sufocado",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Reconhecer os padrões de mate mais frequentes nas partidas: o mate do corredor, o mate do beijo da dama e o mate sufocado.",
   "atividade": "Caça aos padrões: partidas normais, mas cada mate de corredor, beijo ou sufocado vale 3 pontos no placar da turma. No fim, cada dupla mostra a posição do seu mate.",
   "abertura": "Os mesmos desenhos de mate aparecem em milhares de partidas. Quem conhece, enxerga em um segundo.",
   "teoria": [
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Mate do corredor**: o rei preto está preso na última fileira pelos próprios peões.",
     "ilustra": "escudo",
     "destaques": [
      {
       "casas": [
        "f7",
        "g7",
        "h7"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "apresentando"
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "Sua vez: dê o mate do corredor com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d8",
      "acerto": "Mate do corredor!"
     }
    },
    {
     "fen": "6k1/5pp1/7p/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "A defesa é abrir uma **janela**: com o peão em h6, o rei preto ganha a casa h7.",
     "destaques": [
      {
       "casas": [
        "h7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "5rk1/5pp1/8/8/8/3B3Q/8/K7 w - - 0 1",
     "texto": "**Mate do beijo**: a dama encosta no rei, protegida por outra peça. Aqui, o bispo branco protege a casa h7.",
     "setas": [
      {
       "de": "d3",
       "para": "h7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "5rk1/5pp1/8/8/8/3B3Q/8/K7 w - - 0 1",
     "texto": "Sua vez: dê o mate com a dama branca em ==h7==!",
     "interativo": {
      "lance": "h3h7",
      "acerto": "Mate com proteção do bispo!"
     }
    },
    {
     "fen": "6rk/6pp/8/4N3/8/8/8/1K6 w - - 0 1",
     "texto": "**Mate sufocado**: o rei preto está cercado pelas próprias peças.",
     "ilustra": "cavalinho",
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
     "fen": "6rk/6pp/8/4N3/8/8/8/1K6 w - - 0 1",
     "texto": "Só o cavalo, que pula, consegue dar esse xeque. Sua vez: dê o mate com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5f7",
      "acerto": "Sufocado!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei sem casa de fuga na última fileira (corredor), dama protegida encostada no rei (beijo) e rei cercado pelas próprias peças (sufocado).",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Padrões de mate",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/8/8/8/4R3/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "e2e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/8/Q6K w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a1a8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/2K5/8/8/8/7Q/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "h2c7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5r1k/6p1/8/8/4Q3/3B4/8/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "e4h7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "kr6/pp6/8/3N4/8/8/8/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com o cavalo branco",
      "solucao": [
       "d5c7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/8/q5N1/8/8/6PP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "g5f7"
      ]
     }
    ]
   },
   "avaliacao": [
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
     "fen": "5rk1/5pp1/8/8/8/3Q4/8/1B5K w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "d3h7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "kr6/pp6/8/1N5q/8/8/PP6/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "b5c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual destes lances abre uma casa de fuga para o rei preto rocado em g8?",
     "opcoes": [
      "h6",
      "a6",
      "Te8"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar os fundamentos do bimestre e jogar o primeiro torneio da turma, com súmula e relógio.",
   "atividade": "Torneio suíço de 3 ou 4 rodadas (10 minutos para cada jogador), com súmula. Os resultados entram no ranking da turma.",
   "abertura": "Hoje é dia de torneio! Antes, um aquecimento com tudo o que vimos.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: as peças e as regras, os lances especiais, a notação e o relógio, os mates básicos, a abertura, o valor das peças e os padrões de mate.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "4k3/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQ - 0 1",
     "texto": "**Aula 2, Os lances especiais: roque, en passant e promoção:** **Roque**: o rei anda duas casas para o lado da torre, e a torre pula para o outro lado dele. É o único lance em que duas peças se mexem.",
     "destaques": [
      {
       "casas": [
        "g1",
        "c1"
       ],
       "cor": "verde"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Aula 3, Notação e relógio: jogando como em torneio:** Os símbolos: **x** captura: aqui o peão branco captura em d5, e o lance se escreve exd5. Depois vêm **+** xeque, **#** mate, **O-O** roque pequeno, **O-O-O** roque grande e **e8=D** promoção.",
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/4k3/R7/1R6/8/8/7K w - - 0 1",
     "texto": "**Aula 4, Os mates básicos: duas torres, dama e torre:** Xeque, o rei preto sobe, xeque de novo... até a borda. Na última fileira, o xeque é mate.",
     "animacao": [
      "b4b6",
      "e6e7",
      "a5a7",
      "e7e8",
      "b6b8"
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 5, A abertura: princípios e erros comuns:** Princípio 2: **desenvolva** as peças. Primeiro os cavalos, depois os bispos, cada um uma vez só.",
     "animacao": [
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5"
     ]
    },
    {
     "fen": "6k1/8/4p3/3r4/8/2N5/8/6K1 w - - 0 1",
     "texto": "**Aula 6, O valor das peças: trocas e peças penduradas:** O cavalo branco (3) pode capturar a torre preta (5), mesmo com o peão preto defendendo.",
     "setas": [
      {
       "de": "c3",
       "para": "d5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Aula 7, Padrões de mate: corredor, beijo e sufocado:** **Mate do corredor**: o rei preto está preso na última fileira pelos próprios peões.",
     "destaques": [
      {
       "casas": [
        "f7",
        "g7",
        "h7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/3q1ppp/8/8/8/6P1/5P1P/1R3NK1 w - - 0 1",
     "texto": "Aquecimento: a torre branca entra na última fileira. Sua vez! Eu respondo pelas pretas.",
     "pose": "curioso",
     "interativo": {
      "lance": "b1b8",
      "acerto": "A dama preta tapa, e a torre branca captura com mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "No torneio: anote todos os lances, aperte o relógio com a mesma mão e, a cada lance do adversário, pergunte **o que ele ameaça?**",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte e bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão do bimestre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/R7/8/8/3K4/8/3k4 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a6a1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5R2/8/5K1k/8/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "f7h7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/8/3Q4/8/8/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "d4d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/7N/8/8/8/8/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate com o cavalo branco",
      "solucao": [
       "h6f7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual lance da dama branca afoga o rei preto?",
      "opcoes": [
       "Dama para f5",
       "Dama para h5"
      ],
      "correta": 0,
      "explicacao": "Com a dama em f5 o rei preto não tem lance e não está em xeque: empate!",
      "fen": "5K1k/8/8/2Q5/8/8/8/8 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Mexer o peão f no começo da partida é perigoso porque…",
      "opcoes": [
       "Abre a diagonal até o rei",
       "O peão f é o mais forte"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/5K1k/8/8/R7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "a1h1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/8/1K6/8/8/8/8/7Q w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "h1b7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k5/1ppp4/8/8/7R/8/8/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "h4h8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de cada lance, no mate com dama, você pergunta…",
     "opcoes": [
      "O rei preto ainda tem lance?",
      "Quantas peças eu tenho?"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "O garfo: um lance, dois ataques",
   "icone": "🍴",
   "ilustra": "garfo",
   "objetivo": "Encontrar e executar garfos com todas as peças, principalmente o cavalo, e entender por que o garfo com xeque não tem defesa.",
   "atividade": "Partidas com \"alerta de garfo\": antes de jogar, cada um confere se o adversário tem algum garfo no próximo lance. Garfo aplicado vale ponto extra no placar.",
   "abertura": "A tática mais comum do xadrez: atacar duas coisas ao mesmo tempo.",
   "teoria": [
    {
     "fen": "2b5/2k5/8/8/3N4/2r5/8/1K6 w - - 0 1",
     "texto": "O **garfo** é um ataque duplo: uma peça ataca duas ao mesmo tempo, e o adversário só consegue salvar uma.",
     "pose": "apresentando",
     "ilustra": "garfo"
    },
    {
     "fen": "2b5/2k5/8/8/3N4/2r5/8/1K6 w - - 0 1",
     "texto": "O cavalo branco pula para b5: dá xeque no rei preto e ataca a torre preta.",
     "animacao": [
      "d4b5"
     ]
    },
    {
     "fen": "2b5/2k5/8/1N6/8/2r5/8/1K6 b - - 0 1",
     "texto": "O rei preto é obrigado a sair do xeque, e o cavalo branco captura a torre preta.",
     "setas": [
      {
       "de": "b5",
       "para": "c7",
       "cor": "vermelho"
      },
      {
       "de": "b5",
       "para": "c3",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/3q1k2/2N5/8/8/6K1/8/2r5 w - - 0 1",
     "texto": "Sua vez: faça o garfo com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "c6e5",
      "acerto": "Garfo com xeque!"
     }
    },
    {
     "fen": "2k5/8/8/8/2N1q3/8/5K2/8 w - - 0 1",
     "texto": "O garfo **real** ataca o rei e a dama ao mesmo tempo. É o mais forte de todos.",
     "pose": "surpreso",
     "animacao": [
      "c4d6"
     ]
    },
    {
     "fen": "k7/8/8/8/3n1n2/8/4P3/1K6 w - - 0 1",
     "texto": "Toda peça garfa. O garfo de peão é ótimo porque o peão vale pouco: aqui ele ataca os dois cavalos pretos.",
     "animacao": [
      "e2e3"
     ]
    },
    {
     "fen": "6k1/6n1/8/8/b7/2Q4K/8/8 w - - 0 1",
     "texto": "Sua vez: faça o garfo com a dama branca, dando xeque e atacando o bispo preto!",
     "pose": "curioso",
     "interativo": {
      "lance": "c3c4",
      "acerto": "Garfo de dama!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: procure duas peças do adversário que uma peça sua possa atacar juntas. Se uma delas for o rei, melhor ainda.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3rbk2/8/8/6N1/8/7K/8/8 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "g5e6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k1N2/8/8/8/3r4/3b3K/8 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "f7e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/k2rN3/1q6/8/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "e7c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1b6/8/1k6/8/5r2/2N5/8/K7 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "c3d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/8/1b1n4/8/1KP5/8 w - - 0 1",
      "pergunta": "Faça o garfo com o peão branco",
      "solucao": [
       "c2c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/b7/1n1Q4/8/1K6 w - - 0 1",
      "pergunta": "Faça o garfo com a dama branca",
      "solucao": [
       "d3c4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/1b6/4k3/8/8/3N4/r7/6K1 w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "d3c5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/6k1/3r4/8/8/8/3B4/n4K2 w - - 0 1",
     "pergunta": "Faça o garfo com o bispo branco",
     "solucao": [
      "d2c3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/4k3/2n5/8/8/R7/8/2K1b3 w - - 0 1",
     "pergunta": "Faça o garfo com a torre branca",
     "solucao": [
      "a3e3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o garfo com xeque é tão forte?",
     "opcoes": [
      "O adversário precisa salvar o rei primeiro",
      "Porque o cavalo vale mais que a torre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "Cravada e espeto: as táticas de linha",
   "icone": "📌",
   "ilustra": "alfinete",
   "objetivo": "Cravar uma peça na frente do rei ou da dama e aplicar o espeto, em que a peça mais valiosa está na frente e é obrigada a sair.",
   "atividade": "Partidas em que cada jogador, uma vez por partida, pode pedir \"linha!\": o adversário precisa dizer se há alguma cravada ou espeto na posição.",
   "abertura": "Bispo, torre e dama atacam em linha. Duas peças na mesma linha são um alvo.",
   "teoria": [
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "A **cravada** prende uma peça na frente de outra mais valiosa. Se a peça da frente sair, a de trás é capturada.",
     "pose": "apresentando",
     "ilustra": "alfinete"
    },
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "O bispo branco vai para g6. Agora a torre preta está na frente do rei preto.",
     "animacao": [
      "f5g6"
     ]
    },
    {
     "fen": "4k3/5r2/6B1/8/8/8/1K2n3/8 b - - 0 1",
     "texto": "A torre preta não pode sair: o rei preto ficaria em xeque. É uma cravada **absoluta**.",
     "pose": "atencao",
     "setas": [
      {
       "de": "g6",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/6r1/8/8/8/8/8/1nBK4 w - - 0 1",
     "texto": "Sua vez: crave a torre preta com o bispo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "c1b2",
      "acerto": "Cravada!"
     }
    },
    {
     "fen": "b3k3/6R1/8/8/8/8/5K2/8 w - - 0 1",
     "texto": "O **espeto** é a cravada ao contrário: a peça mais valiosa está na frente.",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "b3k3/6R1/8/8/8/8/5K2/8 w - - 0 1",
     "texto": "A torre branca dá xeque em g8 e o rei preto precisa sair da frente…",
     "animacao": [
      "g7g8"
     ]
    },
    {
     "fen": "b5R1/3k4/8/8/8/8/5K2/8 w - - 0 1",
     "texto": "…e a torre branca captura o bispo preto, que estava escondido atrás do rei!",
     "setas": [
      {
       "de": "g8",
       "para": "a8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/7r/6k1/1B6/8/8/8/2K5 w - - 0 1",
     "texto": "Sua vez: faça o espeto com o bispo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5d3",
      "acerto": "Espetou!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: duas peças do adversário na mesma linha? Se a mais valiosa está atrás, crave; se está na frente, espete.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cravadas e espetos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/1k6/2r5/8/3n4/7K/B7 w - - 0 1",
      "pergunta": "Crave a torre preta com o bispo branco",
      "solucao": [
       "a1d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7n/8/3k4/4r3/8/8/2K5/6B1 w - - 0 1",
      "pergunta": "Crave a torre preta com o bispo branco",
      "solucao": [
       "g1h2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k3b1/3n4/7Q/8/8/8/8/3K4 w - - 0 1",
      "pergunta": "Crave o bispo preto com a dama branca",
      "solucao": [
       "h6h8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1b3k2/8/8/8/8/8/K6R/8 w - - 0 1",
      "pergunta": "Faça o espeto com a torre branca",
      "solucao": [
       "h2h8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5r2/4k3/8/B7/8/8/7K w - - 0 1",
      "pergunta": "Faça o espeto com o bispo branco",
      "solucao": [
       "a4b3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/4k3/2Q5/6r1/K7/8/8 w - - 0 1",
      "pergunta": "Faça o espeto com a dama branca",
      "solucao": [
       "c5c8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/6k1/3B1r2/8/8/8/6n1/2K5 w - - 0 1",
     "pergunta": "Crave a torre preta com o bispo branco",
     "solucao": [
      "d6e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "Q7/8/5k2/8/7r/8/3K4/8 w - - 0 1",
     "pergunta": "Faça o espeto com a dama branca",
     "solucao": [
      "a8d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A peça da frente vale mais que a de trás. Isso é…",
     "opcoes": [
      "Espeto",
      "Cravada"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma peça cravada na frente do rei pode sair do lugar?",
     "opcoes": [
      "Não: deixaria o rei em xeque",
      "Sim, quando quiser"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "Ataque descoberto e xeque duplo",
   "icone": "🎭",
   "ilustra": "raio",
   "objetivo": "Usar a peça da frente para descobrir o ataque da peça de trás, e reconhecer o xeque duplo, contra o qual só o rei pode se mexer.",
   "atividade": "Montagem em duplas: cada um monta no tabuleiro uma posição com um ataque descoberto escondido para o colega achar. Depois, partida livre.",
   "abertura": "Duas peças, uma atrás da outra: a da frente sai e as duas atacam juntas.",
   "teoria": [
    {
     "fen": "8/3k4/4n3/8/8/2RB2q1/8/K7 w - - 0 1",
     "texto": "O bispo branco está na frente da torre branca, que fica \"escondida\" atrás dele.",
     "pose": "apresentando",
     "ilustra": "lupa",
     "destaques": [
      {
       "casas": [
        "c3"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/3k4/4n3/8/8/2RB2q1/8/K7 w - - 0 1",
     "texto": "O bispo branco sai dando xeque… e a torre branca passa a atacar a dama preta. É o **ataque descoberto**.",
     "animacao": [
      "d3b5"
     ]
    },
    {
     "fen": "k7/8/8/qBR5/8/8/8/2K5 w - - 0 1",
     "texto": "Sua vez: tire o bispo branco da frente dando xeque, e a torre branca ataca a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5c6",
      "acerto": "Ataque descoberto!"
     }
    },
    {
     "fen": "8/1k1BR3/8/8/8/5q2/8/K7 w - - 0 1",
     "texto": "No **xeque descoberto**, quem dá o xeque é a peça de trás.",
     "pose": "apresentando",
     "ilustra": "coroa",
     "destaques": [
      {
       "casas": [
        "e7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/1k1BR3/8/8/8/5q2/8/K7 w - - 0 1",
     "texto": "O bispo branco sai e ataca a dama preta. Ao mesmo tempo, a torre branca dá xeque: o rei preto foge e a dama preta cai.",
     "animacao": [
      "d7g4"
     ]
    },
    {
     "fen": "1RN3k1/8/6q1/8/8/8/K7/8 w - - 0 1",
     "texto": "No **xeque duplo**, a peça que sai também dá xeque: o cavalo branco e a torre branca atacam o rei preto ao mesmo tempo.",
     "animacao": [
      "c8e7"
     ],
     "pose": "surpreso"
    },
    {
     "fen": "1R4k1/4N3/6q1/8/8/8/K7/8 b - - 0 1",
     "texto": "Contra dois xeques não dá para tapar nem capturar os dois: o rei preto é obrigado a fugir.",
     "pose": "surpreso",
     "setas": [
      {
       "de": "e7",
       "para": "g8",
       "cor": "vermelho"
      },
      {
       "de": "b8",
       "para": "g8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "k1q5/8/8/8/N7/R7/1K6/8 w - - 0 1",
     "texto": "Sua vez: dê um xeque duplo com o cavalo e a torre brancos!",
     "pose": "curioso",
     "interativo": {
      "lance": "a4b6",
      "acerto": "Xeque duplo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça sua na frente de uma torre, bispo ou dama? Tire-a com uma ameaça forte, de preferência um xeque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Descobertos e xeque duplo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "2k5/3R4/8/3N4/8/K7/3q4/7b w - - 0 1",
      "pergunta": "Faça o ataque descoberto com o cavalo branco",
      "solucao": [
       "d5b6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/r6k/2B5/3N4/8/8/1K6/7q w - - 0 1",
      "pergunta": "Faça o ataque descoberto com o cavalo branco",
      "solucao": [
       "d5f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/R2Bk3/8/7q/8/K7/8/8 w - - 0 1",
      "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
      "solucao": [
       "d7g4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2R1N1k1/8/8/5q2/8/1K6 w - - 0 1",
      "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
      "solucao": [
       "e6d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k1NR2/8/8/1q6/8/8/8/K7 w - - 0 1",
      "pergunta": "Faça o xeque duplo com o cavalo branco",
      "solucao": [
       "e8d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2q5/5k2/8/5N2/5R2/K7/8/8 w - - 0 1",
      "pergunta": "Faça o xeque duplo com o cavalo branco",
      "solucao": [
       "f5d6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4n3/2k5/8/4q3/8/4B3/K3R3/8 w - - 0 1",
     "pergunta": "Faça o ataque descoberto com o bispo branco",
     "solucao": [
      "e3b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6r1/8/3k4/3N4/3Q4/8/K7/8 w - - 0 1",
     "pergunta": "Dê um xeque descoberto e ganhe a torre preta",
     "solucao": [
      "d5f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7q/1RB3k1/8/8/8/8/8/2K5 w - - 0 1",
     "pergunta": "Faça o xeque duplo com o bispo branco",
     "solucao": [
      "c7e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Xeque duplo é quando…",
     "opcoes": [
      "Duas peças dão xeque ao mesmo tempo",
      "O mesmo rei leva dois xeques seguidos"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "Remoção do defensor e desvio",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Encontrar a peça que defende tudo e eliminá-la (capturar) ou desviá-la (obrigá-la a sair), mesmo que isso custe material.",
   "atividade": "Partidas com a pergunta do defensor: antes de cada ataque, o jogador diz em voz alta qual peça do adversário defende o alvo.",
   "abertura": "Toda defesa tem um ponto fraco: a peça que está defendendo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Muitas vezes uma peça adversária faz um trabalho importante: defende uma casa ou outra peça. **Eliminar** é capturá-la; **desviar** é obrigá-la a sair.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "8/8/4k3/8/1p2b3/2n5/5K2/3NR3 w - - 0 1",
     "texto": "A torre branca ataca o bispo preto, mas ele tem um defensor: o cavalo preto.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "setas": [
      {
       "de": "e1",
       "para": "e4",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c3"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/4k3/8/1p2b3/2n5/5K2/3NR3 w - - 0 1",
     "texto": "**Remoção do defensor**: o cavalo branco captura o defensor, e o peão preto recaptura.",
     "animacao": [
      "d1c3",
      "b4c3"
     ]
    },
    {
     "fen": "8/8/4k3/8/4b3/2p5/5K2/4R3 w - - 0 1",
     "texto": "Agora o bispo preto ficou sem defesa, e a torre branca o captura de graça.",
     "animacao": [
      "e1e4"
     ]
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
     "fen": "inicial",
     "texto": "Resumo: ache a peça que defende tudo. Depois capture-a ou obrigue-a a sair, mesmo que custe a sua dama.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Remoção e desvio",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/8/3p4/2n5/b5R1/8/K7/6B1 w - - 0 1",
      "pergunta": "Tire o defensor do bispo preto e ganhe uma peça",
      "solucao": [
       "g1c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/3p4/3br1R1/8/K3N3/8/8 w - - 0 1",
      "pergunta": "Tire o defensor do bispo preto e ganhe uma peça",
      "solucao": [
       "g5e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/4q3/5k2/8/8/8/3B4/K3Q3 w - - 0 1",
      "pergunta": "Desvie o rei preto e ganhe a dama preta",
      "solucao": [
       "d2g5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2B3qQ/5k2/8/8/8/8/4K3/8 w - - 0 1",
      "pergunta": "Desvie o rei preto e ganhe a dama preta",
      "solucao": [
       "c8e6"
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
      "tipo": "autoral",
      "fen": "3Q1rk1/5ppp/5n2/8/8/8/5PPP/q4RK1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "d8f8",
       "g8f8",
       "f1a1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/k7/2B2p2/4r1R1/4n3/8/2K5/8 w - - 0 1",
     "pergunta": "Tire o defensor do cavalo preto e ganhe uma peça",
     "solucao": [
      "g5e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/5R2/2k5/2q5/8/8/8/4K1Q1 w - - 0 1",
     "pergunta": "Desvie o rei preto e ganhe a dama preta",
     "solucao": [
      "f7c7"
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
     "tipo": "autoral",
     "fen": "5rk1/5ppp/n7/1p4rR/1Q6/8/5PPP/7K w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "b4f8",
      "g8f8",
      "h5g5"
     ]
    }
   ]
  },
  {
   "id": "em-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Atração, sobrecarga e lance intermediário",
   "icone": "🧲",
   "ilustra": "quebracabeca",
   "objetivo": "Atrair uma peça do adversário para uma casa ruim, explorar a peça que defende duas coisas e lembrar do lance intermediário antes de recapturar.",
   "atividade": "Partidas com a regra \"olhe antes de recapturar\": depois de cada captura do adversário, o jogador conta até 10 e procura um xeque ou uma ameaça antes de recapturar.",
   "abertura": "Três ideias para levar a peça do adversário exatamente aonde você quer.",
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
     "fen": "1n2r1k1/6pp/8/8/4b3/2N5/6PP/1R4K1 w - - 0 1",
     "texto": "A torre preta faz **dois trabalhos**: defende o cavalo preto de b8 e o bispo preto de e4. Ela está **sobrecarregada**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "e8"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "b8",
        "e4"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1n2r1k1/6pp/8/8/4b3/2N5/6PP/1R4K1 w - - 0 1",
     "texto": "O cavalo branco captura o bispo. Se a torre preta recaptura, abandona o cavalo, e a torre branca captura em b8 com xeque!",
     "animacao": [
      "c3e4",
      "e8e4",
      "b1b8"
     ]
    },
    {
     "fen": "r5k1/6pp/8/8/8/2b5/1P4PP/3Q2K1 w - - 0 1",
     "texto": "Agora o **lance intermediário**. O bispo preto acabou de capturar o cavalo branco em c3. Recapturar com o peão é o lance \"automático\"…",
     "pose": "pensativo",
     "setas": [
      {
       "de": "b2",
       "para": "c3",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r5k1/6pp/8/8/8/2b5/1P4PP/3Q2K1 w - - 0 1",
     "texto": "…mas antes vem um xeque que ataca a torre preta! A dama branca captura a torre, e o bispo de c3 continua lá para depois.",
     "animacao": [
      "d1d5",
      "g8h8",
      "d5a8"
     ]
    },
    {
     "fen": "r3k3/5ppp/8/1N6/4n3/5P2/6PP/6K1 w - - 0 1",
     "texto": "Sua vez: o cavalo preto acabou de capturar em e4. Antes de recapturar, ache o xeque que ganha a torre!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5c7",
      "acerto": "Lance intermediário!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: se a peça dele estivesse **naquela** casa haveria tática? Atraia. Faz dois trabalhos? Sobrecarregue. Vai recapturar? Olhe os xeques antes.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Atração e sobrecarga",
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
      "fen": "r6k/8/3R4/8/5Q2/3K4/8/7q w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d6h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k1r2n1/pp6/8/8/3b4/5N2/PP6/1K4R1 w - - 0 1",
      "pergunta": "A torre preta defende duas peças. Ache a tática das brancas",
      "solucao": [
       "f3d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1b3k1/6pp/8/n7/6B1/8/6PP/R5K1 w - - 0 1",
      "pergunta": "A torre preta defende duas peças. Ache a tática das brancas",
      "solucao": [
       "g4c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2r3k1/5ppp/8/5N2/8/2b5/1P3PPP/6K1 w - - 0 1",
      "pergunta": "O bispo preto acabou de capturar em c3. Ache o lance mais forte das brancas",
      "solucao": [
       "f5e7"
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
     "fen": "1k3b1r/pp6/8/7n/1B6/8/PP6/1K5R w - - 0 1",
     "pergunta": "A torre preta defende duas peças. Ache a tática das brancas",
     "solucao": [
      "b4f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2r3k1/5ppp/8/3N4/8/2b5/1P3PPP/6K1 w - - 0 1",
     "pergunta": "O bispo preto acabou de capturar em c3. Ache o lance mais forte das brancas",
     "solucao": [
      "d5e7"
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
    }
   ]
  },
  {
   "id": "em-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "Mate em 2 e as baterias",
   "icone": "🔋",
   "ilustra": "alvo",
   "objetivo": "Resolver mates em 2 com método (xeques, respostas, mate) e usar baterias de dama com bispo ou cavalo contra o rei.",
   "atividade": "Desafio da turma: o professor projeta um mate em 2 a cada 5 minutos; quem resolver primeiro, mostrando todas as respostas das pretas, marca ponto. Entre um e outro, partida livre.",
   "abertura": "Mate em 2: o seu lance, a resposta dele e o mate. O segredo é considerar todas as respostas.",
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
     "fen": "inicial",
     "texto": "Cuidado com as respostas escondidas: o rei pode fugir, uma peça pode **tapar** o xeque ou **capturar** a sua peça.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: liste os xeques, confira todas as respostas e procure as baterias de dama com bispo ou cavalo mirando g7 e h7.",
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
      "tipo": "autoral",
      "fen": "1k6/ppp5/8/r7/B7/6r1/PPP4R/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "h2h8",
       "g3g8",
       "h8g8"
      ]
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
     },
     {
      "tipo": "autoral",
      "fen": "1kr5/ppp5/8/8/1Q6/8/PPP3B1/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b4b7"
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
     "tipo": "autoral",
     "fen": "1k6/ppp5/8/3Q4/3q4/1P6/P1P5/BK4b1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d5g8",
      "d4d8",
      "g8d8"
     ]
    }
   ]
  },
  {
   "id": "em-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "O ataque ao rei: f7 e o sacrifício em h7",
   "icone": "⚔️",
   "ilustra": "perigo",
   "objetivo": "Atacar os pontos fracos do rei: a casa f7 no começo da partida e a casa h7 do rei rocado, com o sacrifício clássico do presente grego.",
   "atividade": "Partidas a partir de uma posição de roque (as duas partes rocadas). Quem conseguir um ataque com sacrifício em f7 ou h7 mostra a ideia para a turma no fim.",
   "abertura": "Toda posição de rei tem um ponto fraco. Hoje vamos atrás dele.",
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
     "texto": "Resumo: f7 no começo, h7 depois do roque. Antes de sacrificar, confira se as suas peças chegam a tempo e se o cavalo de f6 não está lá para defender.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ataque ao rei",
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
      "fen": "5rk1/4bppp/3Q4/3B4/8/3q3P/5PP1/3B2K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "d5f7",
       "g8f7",
       "d6d3"
      ]
     },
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
      "tipo": "autoral",
      "fen": "5rk1/p4p1p/5PpQ/8/8/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h6g7"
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
     "fen": "1k2N3/pNp5/1p6/8/2Q1r3/5q2/PPP5/K7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c4c7",
      "b8a8",
      "c7c8"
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
   "id": "em-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar as táticas do bimestre (garfo, cravada, espeto, descobertos, remoção do defensor, desvio, atração, sobrecarga e mate em 2) e jogar o torneio.",
   "atividade": "Torneio suíço de 3 ou 4 rodadas (10 minutos para cada jogador). Partida ganha com uma tática do bimestre vale ser mostrada para a turma no fim.",
   "abertura": "Hoje é dia de torneio! Antes, uma bateria de táticas para esquentar.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **garfo**, **cravada**, **espeto**, **ataque descoberto**, **xeque duplo**, **remoção do defensor**, **desvio**, **atração**, **sobrecarga** e **mate em 2**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "2b5/2k5/8/8/3N4/2r5/8/1K6 w - - 0 1",
     "texto": "**Aula 9, O garfo: um lance, dois ataques:** O cavalo branco pula para b5: dá xeque no rei preto e ataca a torre preta.",
     "animacao": [
      "d4b5"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "**Aula 10, Cravada e espeto: as táticas de linha:** O bispo branco vai para g6. Agora a torre preta está na frente do rei preto.",
     "animacao": [
      "f5g6"
     ]
    },
    {
     "fen": "8/3k4/4n3/8/8/2RB2q1/8/K7 w - - 0 1",
     "texto": "**Aula 11, Ataque descoberto e xeque duplo:** O bispo branco está na frente da torre branca, que fica \"escondida\" atrás dele.",
     "destaques": [
      {
       "casas": [
        "c3"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/4k3/8/1p2b3/2n5/5K2/3NR3 w - - 0 1",
     "texto": "**Aula 12, Remoção do defensor e desvio:** A torre branca ataca o bispo preto, mas ele tem um defensor: o cavalo preto.",
     "setas": [
      {
       "de": "e1",
       "para": "e4",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c3"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "3r3k/p3Nppp/8/7Q/8/4R3/5PP1/6K1 w - - 0 1",
     "texto": "**Aula 13, Atração, sobrecarga e lance intermediário:** Este é o mate de **Anastácia**: o cavalo branco de e7 guarda as casas de fuga, e falta só trazer o rei preto para h7.",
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
     "fen": "7k/5ppp/2R5/5q2/8/8/5PPP/2R4K w - - 0 1",
     "texto": "**Aula 14, Mate em 2 e as baterias:** O método: 1) liste os xeques; 2) para cada xeque, veja **todas** as respostas; 3) se toda resposta leva ao mate, achou!",
     "setas": [
      {
       "de": "c6",
       "para": "c8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "texto": "**Aula 15, O ataque ao rei: f7 e o sacrifício em h7:** O **mate de Légal**: as pretas capturaram a dama branca em d1. Mas o bispo branco captura em f7 com xeque...",
     "animacao": [
      "c4f7",
      "e8e7"
     ]
    },
    {
     "fen": "8/k7/8/4B3/4Q3/8/K7/6q1 w - - 0 1",
     "texto": "Aquecimento: ofereça o bispo branco com xeque e atraia a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5d4",
      "acerto": "Atraída!"
     }
    },
    {
     "fen": "inicial",
     "texto": "A pergunta de toda jogada: **xeques, capturas e ameaças**. Primeiro as suas, depois as dele.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte e bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão das táticas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/3q4/k1N5/8/8/8/8/6K1 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "c6b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/7k/6r1/1B6/8/8/8/n2K4 w - - 0 1",
      "pergunta": "Crave a torre preta com o bispo branco",
      "solucao": [
       "b5d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/b4k2/8/8/1K6/7R/8 w - - 0 1",
      "pergunta": "Faça o espeto com a torre branca",
      "solucao": [
       "h2h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4B1k1/r2N4/8/8/q7/8/1K6/8 w - - 0 1",
      "pergunta": "Faça o ataque descoberto com o cavalo branco",
      "solucao": [
       "d7f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/8/5p1N/R3rb2/8/6K1/8 w - - 0 1",
      "pergunta": "Tire o defensor do bispo preto e ganhe uma peça",
      "solucao": [
       "a4e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/6q1/6k1/1R6/8/2Q4K/8/8 w - - 0 1",
      "pergunta": "Desvie o rei preto e ganhe a dama preta",
      "solucao": [
       "b5g5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/3k3q/8/3N4/8/2KR4/8 w - - 0 1",
     "pergunta": "Faça o xeque duplo com o cavalo branco",
     "solucao": [
      "d4f5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/8/5r2/8/7R/8/3B1n2/4K3 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "d2f4"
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
     "tipo": "autoral",
     "fen": "8/8/k7/5Q2/8/3K4/7R/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "h2b2",
      "a6a7",
      "f5a5"
     ]
    }
   ]
  },
  {
   "id": "em-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "Aberturas com 1.e4 e5: a Italiana e a Espanhola",
   "icone": "🇮🇹",
   "ilustra": "castelo",
   "objetivo": "Conhecer as duas aberturas clássicas depois de 1.e4 e5 2.Cf3 Cc6: a Italiana (3.Bc4), que mira f7, e a Espanhola (3.Bb5), que pressiona o defensor de e5.",
   "atividade": "Torneio-relâmpago temático: metade das partidas começa na Italiana, metade na Espanhola. Cada jogador joga uma de cada, com as brancas e com as pretas.",
   "abertura": "As aberturas mais antigas e mais jogadas do xadrez. Hoje, os planos de cada uma.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A **Abertura Italiana** tem mais de 400 anos: 1.e4 e5 2.Cf3 Cc6 3.Bc4.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: leve o bispo branco até c4!",
     "pose": "curioso",
     "interativo": {
      "lance": "f1c4",
      "acerto": "Esta é a Italiana!"
     }
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "O bispo branco mira **f7**, a casa fraca das pretas. E o cavalo branco ataca o peão de e5.",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "f3",
       "para": "e5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "O plano das brancas: roque e um peão em c3 para preparar d4, ou d3 e um jogo mais calmo.",
     "animacao": [
      "e1g1",
      "g8f6",
      "c2c3"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "A **Espanhola**, ou Ruy López (o padre espanhol que a estudou em 1561): 3.Bb5.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "animacao": [
      "f1b5"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "O bispo branco ataca o cavalo preto que **defende** o peão de e5. É uma pressão lenta, que dura a partida toda.",
     "setas": [
      {
       "de": "b5",
       "para": "c6",
       "cor": "vermelho"
      },
      {
       "de": "f3",
       "para": "e5",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "As pretas perguntam ao bispo o que ele quer: ...a6. O bispo branco recua para a4 e mantém a pressão.",
     "animacao": [
      "a7a6",
      "b5a4",
      "g8f6",
      "e1g1",
      "f8e7"
     ]
    },
    {
     "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3pP3/1B6/PPP2PPP/RNBQK2R w KQkq - 0 1",
     "texto": "A **Arca de Noé**: se a dama branca recaptura em d4, os peões pretos prendem o bispo branco de b3: ...c5 e ...c4.",
     "animacao": [
      "d1d4",
      "c7c5",
      "d4d5",
      "c8e6",
      "d5c6",
      "e6d7",
      "c6d5",
      "c5c4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Italiana o bispo branco mira f7; na Espanhola, ele pressiona o cavalo que defende e5. Nas duas: roque cedo e luta pelo centro com c3 e d4.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Italiana e Espanhola",
    "itens": [
     {
      "tipo": "casa",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Toque na casa fraca das pretas que o bispo branco de c4 mira",
      "resposta": [
       "f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Avance o peão branco para d4 e lute pelo centro",
      "solucao": [
       "d2d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Faça o roque com as brancas",
      "solucao": [
       "e1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Recue o bispo branco para a4, sem trocar",
      "solucao": [
       "b5a4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 1",
      "pergunta": "Ache o lance das pretas que começa a prender o bispo branco",
      "solucao": [
       "c7c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/ppppnppp/5n2/1B2N3/4P3/3P4/PPP2PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Ache o lance forte das pretas",
      "solucao": [
       "c7c6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "inicial",
     "pergunta": "Jogue a Abertura Italiana com as brancas: e4, Cf3 e Bc4 (eu respondo pelas pretas)",
     "solucao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1c4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r2qkbnr/3b1ppp/p2p4/1ppQ4/4P3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 1",
     "pergunta": "Feche a armadilha: prenda o bispo branco com o peão preto",
     "solucao": [
      "c5c4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A Espanhola também é chamada de…",
     "opcoes": [
      "Ruy López",
      "Siciliana"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é a Abertura Italiana?",
     "opcoes": [
      "1.e4 e5 2.Cf3 Cc6 3.Bc4",
      "1.d4 d5 2.c4",
      "1.e4 c5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "Contra 1.e4: a Siciliana e a Francesa",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Responder a 1.e4 sem simetria: a Siciliana (1...c5), com jogo pela coluna c, e a Francesa (1...e6 e 2...d5), atacando a base da corrente de peões.",
   "atividade": "Partidas temáticas: as pretas escolhem a Siciliana ou a Francesa. No fim, cada dupla diz qual foi a coluna ou o peão que as pretas atacaram.",
   "abertura": "As pretas não precisam copiar as brancas. Duas defesas para jogar pela vitória.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A **Siciliana**: 1.e4 c5. É a defesa mais jogada contra 1.e4. O peão preto de c5 vigia a casa d4.",
     "pose": "apresentando",
     "ilustra": "raio",
     "animacao": [
      "e2e4",
      "c7c5"
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "Diferente de 1...e5, a posição não fica simétrica: as pretas jogam pela ala da dama e as brancas pela ala do rei.",
     "setas": [
      {
       "de": "c5",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "e4",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 1",
     "texto": "Sua vez: capture o peão branco de d4 com o peão preto!",
     "pose": "curioso",
     "interativo": {
      "lance": "c5d4",
      "acerto": "Troca de um peão da ala por um peão do centro!"
     }
    },
    {
     "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "Depois da troca, as pretas têm dois peões centrais (d e e) contra um das brancas. E a coluna c ficou aberta para a torre preta.",
     "destaques": [
      {
       "casas": [
        "d6",
        "e7"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "e4"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "c8",
        "c7",
        "c6",
        "c5",
        "c4",
        "c3",
        "c2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "A **Francesa**: 1.e4 e6 e depois 2...d5. As pretas atacam e4 com o peão de d5, defendido pelo peão de e6.",
     "pose": "apresentando",
     "ilustra": "muro",
     "animacao": [
      "e2e4",
      "e7e6",
      "d2d4",
      "d7d5"
     ]
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "Se as brancas avançam o peão para e5, forma-se uma **corrente de peões**: d4 defende e5.",
     "animacao": [
      "e4e5"
     ],
     "setas": [
      {
       "de": "d4",
       "para": "e5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "Sua vez: ataque a corrente branca pela base: avance o peão preto para c5!",
     "pose": "curioso",
     "interativo": {
      "lance": "c7c5",
      "acerto": "A base da corrente é d4. Quem ataca a base enfraquece a corrente toda!"
     }
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "O problema da Francesa: o bispo preto de c8 fica preso atrás dos peões de e6 e d5.",
     "destaques": [
      {
       "casas": [
        "c8"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "e6",
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Siciliana, troque o peão c pelo peão d e use a coluna c; na Francesa, ataque a base da corrente com ...c5 e cuide do bispo de c8.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Siciliana e Francesa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
      "pergunta": "Jogue o lance da Siciliana com as pretas",
      "solucao": [
       "c7c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 1",
      "pergunta": "Capture o peão branco de d4 com o peão preto",
      "solucao": [
       "c5d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1",
      "pergunta": "Toque no peão branco que o cavalo preto de f6 ataca",
      "resposta": [
       "e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 1",
      "pergunta": "Avance o peão preto para d5, atacando o peão branco de e4",
      "solucao": [
       "d7d5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Toque no peão branco da base da corrente",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w KQkq - 0 1",
      "pergunta": "Ataque o peão preto de g7 com a dama branca",
      "solucao": [
       "d1g4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Jogue o cavalo preto que ataca o peão branco de e4",
     "solucao": [
      "g8f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "d3b5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Numa corrente de peões, o melhor ponto para atacar é…",
     "opcoes": [
      "A base",
      "A ponta"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A Siciliana começa com…",
     "opcoes": [
      "1.e4 c5",
      "1.e4 e5",
      "1.d4 d5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "Aberturas com 1.d4: o Gambito da Dama e o Londres",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Jogar com 1.d4: o Gambito da Dama (2.c4) e as respostas das pretas (aceitar, recusar com ...e6 ou a Eslava com ...c6), e o Sistema Londres, um plano simples e sólido.",
   "atividade": "Partidas em que as brancas abrem com 1.d4: na primeira rodada com o Gambito da Dama, na segunda com o Londres. Trocam as cores a cada rodada.",
   "abertura": "Do outro lado do tabuleiro: as aberturas de peão da dama, mais fechadas e estratégicas.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Com **1.d4**, as brancas também lutam pelo centro. O peão de d4 já nasce defendido pela dama branca.",
     "pose": "apresentando",
     "ilustra": "coroa",
     "animacao": [
      "d2d4",
      "d7d5"
     ],
     "setas": [
      {
       "de": "d1",
       "para": "d4",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "O **Gambito da Dama**: 2.c4. O peão de c4 ataca o peão preto de d5.",
     "animacao": [
      "c2c4"
     ],
     "setas": [
      {
       "de": "c4",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 1",
     "texto": "Ideia: se as pretas trocam (2...dxc4), as brancas ficam com mais peões no centro. É um \"gambito\", mas as brancas recuperam o peão fácil.",
     "setas": [
      {
       "de": "d5",
       "para": "c4",
       "cor": "vermelho"
      },
      {
       "de": "e2",
       "para": "e4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 1",
     "texto": "As pretas podem recusar: 2...e6 (Gambito da Dama Recusado) ou 2...c6 (Defesa Eslava), defendendo d5 com um peão.",
     "setas": [
      {
       "de": "e7",
       "para": "e6",
       "cor": "azul"
      },
      {
       "de": "c7",
       "para": "c6",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "Sua vez: jogue o Gambito da Dama: o peão branco para c4!",
     "pose": "curioso",
     "interativo": {
      "lance": "c2c4",
      "acerto": "O Gambito da Dama: uma das aberturas mais respeitadas da história."
     }
    },
    {
     "fen": "inicial",
     "texto": "O **Sistema Londres**: d4 e o bispo branco logo em f4, antes de e3. Assim o bispo não fica preso.",
     "pose": "apresentando",
     "ilustra": "predio",
     "animacao": [
      "d2d4",
      "d7d5",
      "c1f4"
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 0 1",
     "texto": "O plano é sempre o mesmo: e3, Cf3, Bd3, c3, Cbd2 e roque. Uma \"pirâmide\" de peões em c3, d4 e e3.",
     "animacao": [
      "g8f6",
      "e2e3",
      "e7e6",
      "g1f3",
      "c7c5",
      "c2c3",
      "b8c6",
      "b1d2",
      "f8d6",
      "f4g3",
      "e8g8",
      "f1d3"
     ],
     "destaques": [
      {
       "casas": [
        "c3",
        "d4",
        "e3"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b KQkq - 0 1",
     "texto": "Sua vez: o **Gambito Budapeste**. As brancas pegaram o bispo preto, mas há um mate de cavalo!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5d3",
      "acerto": "Mate! O cavalo preto ataca o rei, e o peão de e2 tapa a fuga."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: 1.d4 d5 2.c4 é o Gambito da Dama; as pretas aceitam, recusam com ...e6 ou jogam a Eslava com ...c6. O Londres é Bf4, e3, Cf3, Bd3, c3 e roque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Gambito da Dama e Londres",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "inicial",
      "pergunta": "Jogue o Gambito da Dama com as brancas: d4 e depois c4 (eu respondo pelas pretas)",
      "solucao": [
       "d2d4",
       "d7d5",
       "c2c4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq c3 0 1",
      "pergunta": "Recuse o gambito: defenda o peão de d5 com o peão preto de e6",
      "solucao": [
       "e7e6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 0 1",
      "pergunta": "Jogue como na Defesa Eslava: defenda o peão de d5 com o peão preto de c6",
      "solucao": [
       "c7c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/1b6/2B2N2/PqPQPPPP/RN2KB1R b KQkq - 0 1",
      "pergunta": "Ache a tática das pretas",
      "solucao": [
       "b4c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1b1k1nr/pppp1ppp/2n5/4P3/8/2Q2N2/PqP1PPPP/RN2KB1R b KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b2c1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 0 1",
      "pergunta": "Avance o peão branco para e3, montando a pirâmide do Londres",
      "solucao": [
       "e2e3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Capture o peão branco de c4",
     "solucao": [
      "d5c4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1b1kbnr/ppppqppp/2n5/4P3/5B2/5N2/PPP1PPPP/RN1QKB1R b KQkq - 0 1",
     "pergunta": "Dê o xeque da dama preta que ataca o peão de b2",
     "solucao": [
      "e7b4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Gambito da Dama Recusado",
      "Siciliana",
      "Italiana"
     ],
     "correta": 0,
     "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra gambitos estranhos, o melhor é…",
     "opcoes": [
      "Desenvolver as peças com calma e cuidar do rei",
      "Pegar todos os peões"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "Armadilhas de abertura: a isca e o golpe",
   "icone": "🪤",
   "ilustra": "alarme",
   "objetivo": "Conhecer as armadilhas clássicas (Légal, o cavalo em d4, a cópia na Petrov e o Elefante) e criar o hábito de perguntar por que o adversário deixou algo de graça.",
   "atividade": "Gincana das armadilhas: cada dupla monta uma das armadilhas da aula e desafia a dupla vizinha a não cair nela. Depois, partida livre.",
   "abertura": "Na abertura, nem todo presente é presente. Hoje: as armadilhas mais famosas.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Uma armadilha boa tem uma **isca** (um peão, uma peça \"cravada\") e um **golpe** escondido.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
     "texto": "O **mate de Légal** (1750): o bispo preto de g4 parece cravar o cavalo branco. Parece...",
     "pose": "apresentando",
     "ilustra": "alarme",
     "setas": [
      {
       "de": "g4",
       "para": "d1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
     "texto": "O cavalo branco sai mesmo assim e deixa a dama branca! Se o bispo preto pega a dama, vem o mate.",
     "animacao": [
      "f3e5",
      "g4d1"
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "texto": "Sua vez: comece o mate de Légal com o xeque do bispo branco em f7!",
     "pose": "curioso",
     "interativo": {
      "lance": "c4f7",
      "acerto": "O rei preto só tem e7, e o cavalo branco dá mate em d5!"
     }
    },
    {
     "fen": "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1",
     "texto": "O mate: o cavalo branco salta para d5. Três peças menores contra o rei preto.",
     "animacao": [
      "c3d5"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Agora uma armadilha das pretas: o cavalo preto em d4 deixa o peão de e5 sozinho. Se o cavalo branco pega o peão...",
     "animacao": [
      "f3e5",
      "d8g5"
     ],
     "setas": [
      {
       "de": "g5",
       "para": "g2",
       "cor": "vermelho"
      },
      {
       "de": "g5",
       "para": "e5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq - 0 1",
     "texto": "A Petrov: copiar duas vezes deixa a coluna e aberta, e a dama preta cai com um xeque descoberto.",
     "setas": [
      {
       "de": "e2",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 1",
     "texto": "O Elefante: a isca é o peão de d5; a \"cravada\" é falsa.",
     "setas": [
      {
       "de": "f6",
       "para": "d5",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "b4"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "A regra de ouro: antes de pegar algo de graça, pergunte **por que** o adversário deixou. E, ao armar uma armadilha, confira se ela não é ruim para você mesmo.",
     "pose": "pensativo",
     "ilustra": "lupa"
    }
   ],
   "exercicios": {
    "instrucao": "Armadilhas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 0 1",
      "pergunta": "Ache o lance das brancas que arma a armadilha de Légal",
      "solucao": [
       "f3e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Ache o lance das pretas que ataca dois alvos",
      "solucao": [
       "d8g5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 0 1",
      "pergunta": "Ache o lance das brancas que ganha a dama preta",
      "solucao": [
       "e5c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 1",
      "pergunta": "Ache o lance das pretas",
      "solucao": [
       "c6d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "d1f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1pp1/2n2n1p/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "g5f7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d4f3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2KpPP/RN1Q1BNR b kq - 0 1",
     "pergunta": "Ache o lance das pretas",
     "solucao": [
      "f2g1n"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/2BP4/8/PPP1QPPP/R1B1K1NR w KQkq - 0 1",
     "pergunta": "Ache o sacrifício das brancas",
     "solucao": [
      "g5f7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de pegar uma peça ou um peão \"de graça\", você deve…",
     "opcoes": [
      "Perguntar por que o adversário deixou",
      "Pegar sem pensar"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "A estrutura de peões: dobrados, isolado e passado",
   "icone": "🧱",
   "ilustra": "muro",
   "objetivo": "Reconhecer os peões dobrados, o peão isolado e o peão passado, e saber o plano de cada lado: atacar e bloquear as fraquezas, empurrar o passado.",
   "atividade": "Partidas com análise rápida: no lance 15, as duplas param o relógio e apontam um peão fraco de cada lado (dobrado, isolado ou atrasado). Depois, continuam a partida.",
   "abertura": "Os peões são o esqueleto da posição: eles quase não voltam atrás e decidem onde as peças ficam bem.",
   "teoria": [
    {
     "fen": "6k1/pp3ppp/3p4/8/8/2P5/PPP2PPP/6K1 w - - 0 1",
     "texto": "Os peões brancos de c2 e c3 estão na **mesma coluna**: são **peões dobrados**.",
     "pose": "apresentando",
     "ilustra": "tres",
     "destaques": [
      {
       "casas": [
        "c2",
        "c3"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/pp3ppp/3p4/8/8/2P5/PPP2PPP/6K1 w - - 0 1",
     "texto": "Problema 1: o peão de trás fica **bloqueado** pelo da frente. O de c2 não anda enquanto o de c3 estiver ali. Problema 2: um não protege o outro, porque o peão só protege na **diagonal**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c2"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "b4",
        "d4"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1",
     "texto": "O peão branco de d4 é **isolado**: não há peão branco nas colunas c e e para protegê-lo.",
     "pose": "apresentando",
     "ilustra": "alvo",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1",
     "texto": "A vantagem de quem tem o isolado: **espaço** e casas boas para as peças (e5 e c5), e colunas semiabertas para as torres.",
     "destaques": [
      {
       "casas": [
        "e5",
        "c5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1",
     "texto": "A fraqueza: a casa da frente, **d5**, nunca pode ser atacada por um peão branco. É a casa ideal para uma peça preta **bloquear**.",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Com o isolado: **ataque**, mantenha as peças e procure a ruptura **d4-d5**. Contra o isolado: **bloqueie** a casa da frente e **troque peças**: no final, o isolado é só fraco.",
     "pose": "pensativo"
    },
    {
     "fen": "6k1/5ppp/5n2/3P4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "O peão branco de d5 é passado e tem a torre branca **atrás**, empurrando.",
     "pose": "apresentando",
     "ilustra": "muro",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/5n2/3P4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "A melhor defesa das pretas é **bloquear**: pôr uma peça na casa da frente, d6.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dobrados e isolados costumam ser fracos (bloqueie e ataque); o isolado é forte no meio-jogo e fraco no final; o passado precisa ser empurrado, e o do adversário, bloqueado.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Estrutura de peões",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/pp3ppp/8/8/8/5P2/PP3P1P/6K1 w - - 0 1",
      "pergunta": "Toque num peão branco dobrado",
      "resposta": [
       "f2",
       "f3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/p5pp/2p5/8/3P4/3P4/P5PP/6K1 w - - 0 1",
      "pergunta": "Toque num peão branco dobrado",
      "resposta": [
       "d3",
       "d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/pp3ppp/8/8/8/4P3/PP4PP/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "e3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/pp3pp1/4p3/8/3P4/8/PP3PP1/6K1 w - - 0 1",
      "pergunta": "Toque na casa onde uma peça preta bloqueia o peão branco isolado",
      "resposta": [
       "d5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r1bq1rk1/pp3ppp/2n1pb2/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/3n2p1/8/4P3/8/8/6P1/4R1K1 w - - 0 1",
      "pergunta": "Toque na casa onde as pretas bloqueiam o peão passado branco",
      "resposta": [
       "e6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/p4pp1/8/8/8/1P6/1P3PP1/6K1 w - - 0 1",
     "pergunta": "Toque num peão branco dobrado",
     "resposta": [
      "b2",
      "b3"
     ]
    },
    {
     "tipo": "casa",
     "fen": "6k1/pp4pp/3p4/8/4P3/2P5/1P4PP/6K1 w - - 0 1",
     "pergunta": "Toque no peão branco isolado",
     "resposta": [
      "e4"
     ]
    },
    {
     "tipo": "casa",
     "fen": "r1bq1rk1/pp2bpp1/2n2n1p/3p2B1/3N4/2N3P1/PP2PPBP/R2Q1RK1 w - - 0 1",
     "pergunta": "Toque no peão preto isolado",
     "resposta": [
      "d5"
     ]
    },
    {
     "tipo": "casa",
     "fen": "6k1/6p1/3n4/8/5P2/8/6P1/5RK1 w - - 0 1",
     "pergunta": "Toque na casa onde as pretas bloqueiam o peão passado branco",
     "resposta": [
      "f5"
     ]
    }
   ]
  },
  {
   "id": "em-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "Peças ativas: colunas abertas, 7ª fileira e postos avançados",
   "icone": "🛣️",
   "ilustra": "rua",
   "objetivo": "Pôr as peças nos lugares certos: torres nas colunas abertas e na 7ª fileira, cavalos nos postos avançados protegidos por peão.",
   "atividade": "Partidas com o \"placar das peças\": no fim, cada jogador ganha um ponto por torre em coluna aberta ou na 7ª fileira e por cavalo em posto avançado.",
   "abertura": "Sem tática na posição? Então melhore as peças. Hoje, as casas que as peças adoram.",
   "teoria": [
    {
     "fen": "r4rk1/ppp2ppp/8/4p3/4P3/8/PPP2PPP/R4RK1 w - - 0 1",
     "texto": "Uma **coluna aberta** é uma coluna **sem nenhum peão**, nem branco nem preto. Aqui os peões de d foram trocados: a coluna d está aberta, de d1 até d8.",
     "pose": "apresentando",
     "ilustra": "rua",
     "destaques": [
      {
       "casas": [
        "d1",
        "d2",
        "d3",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r4rk1/ppp2ppp/8/4p3/4P3/8/PPP2PPP/R4RK1 w - - 0 1",
     "texto": "Sua vez: leve a torre branca de a1 para a coluna aberta, em ==d1==!",
     "pose": "curioso",
     "interativo": {
      "lance": "a1d1",
      "acerto": "A torre pegou a estrada!"
     }
    },
    {
     "fen": "r4rk1/ppp2ppp/8/4p3/4P3/8/PPP2PPP/3R1RK1 b - - 0 1",
     "texto": "Na coluna aberta a torre fica **ativa**: daqui ela enxerga a coluna inteira, até d8, e ameaça entrar no campo do adversário, em d7 ou d8.",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2r3k1/pp1R1ppp/8/8/8/8/PP3PPP/6K1 w - - 0 1",
     "texto": "A torre branca chegou à **7ª fileira**: lá estão os peões pretos que ainda não andaram.",
     "pose": "apresentando",
     "ilustra": "aguia",
     "destaques": [
      {
       "casas": [
        "b7",
        "f7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2r3k1/pp1R1ppp/8/8/8/8/PP3PPP/6K1 w - - 0 1",
     "texto": "Ela ataca os peões pretos de b7 e f7, e o rei preto fica preso na última fileira.",
     "setas": [
      {
       "de": "d7",
       "para": "b7",
       "cor": "vermelho"
      },
      {
       "de": "d7",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2r3k1/pp3ppp/8/8/8/7P/PP3PP1/3R2K1 w - - 0 1",
     "texto": "Sua vez: leve a torre branca para a 7ª fileira, em ==d7==!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d7",
      "acerto": "Invasão!"
     }
    },
    {
     "fen": "2b3k1/5ppp/3p4/4p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "A casa d5 é uma **casa forte**, um **posto avançado**: ela está protegida pelos peões brancos de c4 e e4, e **nenhum peão preto** consegue atacá-la.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "c4",
        "e4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "2b3k1/5ppp/3p4/4p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "O cavalo branco ainda está longe, em f3. Ele chega a d5 em quatro lances: d2, b1, c3 e d5. Vale a viagem!",
     "animacao": [
      "f3d2",
      "c8d7",
      "d2b1",
      "d7c8",
      "b1c3",
      "c8d7",
      "c3d5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: coluna aberta é a estrada da torre, a 7ª fileira é o destino; o cavalo quer um posto avançado, protegido por peão e longe dos peões do adversário.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peças ativas",
    "itens": [
     {
      "tipo": "casa",
      "fen": "5rk1/pp3ppp/8/3p4/3P4/8/PP3PPP/5RK1 w - - 0 1",
      "pergunta": "Toque numa casa da coluna aberta",
      "resposta": [
       "c1",
       "c2",
       "c3",
       "c4",
       "c5",
       "c6",
       "c7",
       "c8",
       "e1",
       "e2",
       "e3",
       "e4",
       "e5",
       "e6",
       "e7",
       "e8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r5k1/pp3ppp/2p5/8/8/2P5/PP3PPP/R5K1 w - - 0 1",
      "pergunta": "Toque na casa da primeira fileira onde a torre branca ocupa uma coluna aberta",
      "resposta": [
       "d1",
       "e1"
      ]
     },
     {
      "tipo": "casa",
      "fen": "4r1k1/p4ppp/8/8/8/8/P4PPP/2R3K1 w - - 0 1",
      "pergunta": "Toque na casa da 7ª fileira onde a torre branca pode chegar",
      "resposta": [
       "c7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/1R3ppp/8/8/8/8/r4PPP/4R1K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e1e8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6pp/4p3/3p4/3P4/2N1P3/5PPP/6K1 w - - 0 1",
      "pergunta": "Toque numa casa forte para o cavalo branco no campo das pretas",
      "resposta": [
       "e5",
       "c5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/5ppp/3p4/2p5/2P5/3P4/3N1PPP/6K1 w - - 0 1",
      "pergunta": "Toque na casa forte para o cavalo branco no centro",
      "resposta": [
       "d5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "3r2k1/ppp2ppp/8/8/8/8/PPP2PPP/3R2K1 w - - 0 1",
     "pergunta": "Toque numa casa de uma coluna aberta que nenhuma torre ocupa",
     "resposta": [
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8"
     ]
    },
    {
     "tipo": "casa",
     "fen": "3r2k1/5ppp/1p6/8/8/8/5PPP/R6K w - - 0 1",
     "pergunta": "Toque na casa da 7ª fileira onde a torre branca pode chegar",
     "resposta": [
      "a7"
     ]
    },
    {
     "tipo": "casa",
     "fen": "6k1/6pp/2p5/3p4/3P4/2P2N2/5PPP/6K1 w - - 0 1",
     "pergunta": "Toque numa casa forte para o cavalo branco no campo das pretas",
     "resposta": [
      "e5",
      "c5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Um cavalo num posto avançado costuma ser…",
     "opcoes": [
      "Mais forte que um bispo ruim",
      "A pior peça do tabuleiro"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "Bispo bom, bispo ruim e como fazer um plano",
   "icone": "🧭",
   "ilustra": "mapa",
   "objetivo": "Avaliar os bispos pela posição dos próprios peões e montar um plano com três perguntas: o que o adversário quer, onde ele é fraco e qual é a minha pior peça.",
   "atividade": "Partidas com \"pausa do plano\": no lance 12, cada jogador escreve em uma frase o seu plano. No fim, a dupla confere se o plano foi seguido.",
   "abertura": "Jogar bem não é só achar táticas: é saber o que fazer quando não há nenhuma.",
   "teoria": [
    {
     "fen": "6k1/5ppp/3p4/2pPp3/2P1P3/8/4BPPP/2B3K1 w - - 0 1",
     "texto": "Os peões brancos de c4, d5 e e4 estão em **casas claras**.",
     "pose": "apresentando",
     "ilustra": "muro",
     "destaques": [
      {
       "casas": [
        "c4",
        "d5",
        "e4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3p4/2pPp3/2P1P3/8/4BPPP/2B3K1 w - - 0 1",
     "texto": "O bispo branco de e2 anda nas casas claras e fica **preso atrás** desses peões: é o **bispo ruim**.",
     "destaques": [
      {
       "casas": [
        "e2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3p4/2pPp3/2P1P3/8/4BPPP/2B3K1 w - - 0 1",
     "texto": "O bispo branco de c1 anda nas casas escuras, livre: é o **bispo bom**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c1"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/pp3ppp/8/8/3P4/3BP3/PP3PPP/6K1 w - - 0 1",
     "texto": "Regra: ponha os peões em casas da **cor contrária** à do seu bispo, para ele ficar livre. Aqui os peões brancos de d4 e e3 estão em casas escuras, e o bispo branco, que anda nas casas claras, corre livre pelas diagonais.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d4",
        "e3"
       ],
       "cor": "amarelo"
      }
     ],
     "setas": [
      {
       "de": "d3",
       "para": "h7",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "a6",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "1r3rk1/p2b1ppp/2pq1n2/3p4/3N4/4P3/PP1Q1PPP/2R2RK1 w - - 0 1",
     "texto": "Quando não há tática no tabuleiro, a gente faz um **plano**. Um bom plano começa com três perguntas. Vamos respondê-las nesta posição, com as brancas para jogar.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "1r3rk1/p2b1ppp/2pq1n2/3p4/3N4/4P3/PP1Q1PPP/2R2RK1 w - - 0 1",
     "texto": "Pergunta 1: **o que o adversário quer?** A torre preta de b8 ataca o peão branco de b2. Se as brancas não fizerem nada, ela captura.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "b8",
       "para": "b2",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "b2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1r3rk1/p2b1ppp/2pq1n2/3p4/3N4/4P3/PP1Q1PPP/2R2RK1 w - - 0 1",
     "texto": "Pergunta 2: **onde ele é fraco?** O peão preto de c6 não tem nenhum peão vizinho para protegê-lo e fica na coluna c, onde a torre branca já está. É um **alvo**.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "c1",
       "para": "c6",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1r3rk1/p2b1ppp/2pq1n2/3p4/3N4/4P3/PP1Q1PPP/2R2RK1 w - - 0 1",
     "texto": "Pergunta 3: **qual é a minha pior peça?** A torre branca de f1 não faz nada, presa atrás do peão de f2.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "f1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1r3rk1/p2b1ppp/2pq1n2/3p4/3N4/1P2P3/P1RQ1PPP/2R3K1 w - - 0 1",
     "texto": "Com as respostas, o plano aparece: defender o b2 (com b3), levar a torre de f1 para a coluna c e **dobrar as torres** contra o c6. Aqui está o plano feito.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "b3",
        "c1",
        "c2"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "c6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1r3rk1/p2b1ppp/2pq1n2/3p4/3N4/1P2P3/P1RQ1PPP/2R3K1 w - - 0 1",
     "texto": "Repare: as peças brancas trabalham **juntas** contra o mesmo alvo. As duas torres e o cavalo miram c6. Um plano é isso: um objetivo, e as peças indo até ele, um lance por vez.",
     "setas": [
      {
       "de": "d4",
       "para": "c6",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c1",
        "c2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peões na cor contrária à do seu bispo. E o plano: ameaça dele, fraqueza dele, minha pior peça, um objetivo de cada vez.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Bispos e plano",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/6pp/3p4/2pPp1B1/2P1P3/3B4/6PP/6K1 w - - 0 1",
      "pergunta": "Toque no bispo branco ruim",
      "resposta": [
       "d3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6pp/2p1p3/3p4/3P4/2P1P3/3B2PP/5BK1 w - - 0 1",
      "pergunta": "Toque no bispo branco bom",
      "resposta": [
       "f1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para o bispo ficar bom, os seus peões devem estar…",
      "opcoes": [
       "Em casas da cor contrária à dele",
       "Em casas da mesma cor dele"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão preto de d6 está isolado. Um bom plano para as brancas é…",
      "opcoes": [
       "Atacá-lo com as torres pela coluna d",
       "Avançar o peão h sem motivo"
      ],
      "correta": 0,
      "fen": "2r1r1k1/pp3ppp/3p4/8/8/8/PP3PPP/3RR1K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Sem tática, o que fazer?",
      "opcoes": [
       "Melhorar a pior peça",
       "Mexer o rei para lá e para cá"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei preto está no centro e as colunas estão abertas. Plano das brancas?",
      "opcoes": [
       "Abrir linhas e atacar o rei",
       "Trocar todas as peças"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/6pp/4p3/3pPp2/3P1P2/4BB2/6PP/6K1 w - - 0 1",
     "pergunta": "Toque no bispo branco ruim",
     "resposta": [
      "e3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Trocar o seu bispo ruim pelo bispo bom do adversário é…",
     "opcoes": [
      "Uma boa troca",
      "Uma troca ruim"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma fraqueza do adversário pode ser…",
     "opcoes": [
      "Um peão isolado ou uma casa fraca",
      "Uma peça bem colocada"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Plano bom é…",
     "opcoes": [
      "Um objetivo de cada vez, com todas as peças",
      "Mudar de ideia a cada lance"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão e torneio do 3º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar as aberturas e a estratégia do bimestre e jogar o torneio, escolhendo uma abertura de brancas e uma defesa de pretas.",
   "atividade": "Torneio suíço de 3 ou 4 rodadas (10 minutos para cada jogador). Antes da primeira rodada, cada aluno escreve o seu repertório: uma abertura com as brancas, uma defesa contra 1.e4 e uma contra 1.d4.",
   "abertura": "Hoje é dia de torneio! Com repertório escolhido e plano na cabeça.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: a **Italiana**, a **Espanhola**, a **Siciliana**, a **Francesa**, o **Gambito da Dama**, o **Londres**, as **armadilhas**, a **estrutura de peões**, as **peças ativas** e o **plano**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "**Aula 17, Aberturas com 1.e4 e5: a Italiana e a Espanhola:** O bispo branco mira **f7**, a casa fraca das pretas. E o cavalo branco ataca o peão de e5.",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "f3",
       "para": "e5",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "**Aula 18, Contra 1.e4: a Siciliana e a Francesa:** Diferente de 1...e5, a posição não fica simétrica: as pretas jogam pela ala da dama e as brancas pela ala do rei.",
     "setas": [
      {
       "de": "c5",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "e4",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Aula 19, Aberturas com 1.d4: o Gambito da Dama e o Londres:** O **Gambito da Dama**: 2.c4. O peão de c4 ataca o peão preto de d5.",
     "animacao": [
      "c2c4"
     ],
     "setas": [
      {
       "de": "c4",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
     "texto": "**Aula 20, Armadilhas de abertura: a isca e o golpe:** O **mate de Légal** (1750): o bispo preto de g4 parece cravar o cavalo branco. Parece...",
     "setas": [
      {
       "de": "g4",
       "para": "d1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/pp3ppp/3p4/8/8/2P5/PPP2PPP/6K1 w - - 0 1",
     "texto": "**Aula 21, A estrutura de peões: dobrados, isolado e passado:** Os peões brancos de c2 e c3 estão na **mesma coluna**: são **peões dobrados**.",
     "destaques": [
      {
       "casas": [
        "c2",
        "c3"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r4rk1/ppp2ppp/8/4p3/4P3/8/PPP2PPP/R4RK1 w - - 0 1",
     "texto": "**Aula 22, Peças ativas: colunas abertas, 7ª fileira e postos avançados:** Uma **coluna aberta** é uma coluna **sem nenhum peão**, nem branco nem preto. Aqui os peões de d foram trocados: a coluna d está aberta, de d1 até d8.",
     "destaques": [
      {
       "casas": [
        "d1",
        "d2",
        "d3",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3p4/2pPp3/2P1P3/8/4BPPP/2B3K1 w - - 0 1",
     "texto": "**Aula 23, Bispo bom, bispo ruim e como fazer um plano:** Os peões brancos de c4, d5 e e4 estão em **casas claras**.",
     "destaques": [
      {
       "casas": [
        "c4",
        "d5",
        "e4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "texto": "Aquecimento: comece o mate de Légal com o xeque do bispo branco em f7!",
     "pose": "curioso",
     "interativo": {
      "lance": "c4f7",
      "acerto": "O rei preto só tem e7, e o cavalo branco dá mate em d5!"
     }
    },
    {
     "fen": "inicial",
     "texto": "No torneio: abertura com os princípios, um plano no meio-jogo e a checagem de segurança antes de cada lance.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte e bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão do bimestre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Jogue o cavalo preto que ataca o peão branco de e4",
      "solucao": [
       "g8f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Francesa",
       "Caro-Kann",
       "Siciliana"
      ],
      "correta": 0,
      "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Defesa Eslava",
       "Francesa",
       "Escocesa"
      ],
      "correta": 0,
      "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 1"
     },
     {
      "tipo": "casa",
      "fen": "6k1/pp3ppp/2p5/8/3P4/P1P5/6PP/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "a3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos peões pretos a torre branca ataca na 7ª fileira?",
      "opcoes": [
       "2",
       "3",
       "1"
      ],
      "correta": 0,
      "fen": "1r4k1/p1p1Rp2/8/8/8/8/P4PP1/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Bispo bom anda…",
      "opcoes": [
       "Livre, sem os próprios peões no caminho",
       "Atrás dos próprios peões"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQKR2 b Qkq - 0 1",
     "pergunta": "Ache o xeque forte da dama preta",
     "solucao": [
      "g2e4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois da troca em d4, qual coluna fica boa para a torre preta?",
     "opcoes": [
      "A coluna c",
      "A coluna h"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o cavalo é a melhor peça para um posto avançado?",
     "opcoes": [
      "De lá ele ataca muitas casas e não pode ser expulso por peões",
      "Porque anda em linha reta"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual casa é a melhor para as pretas bloquearem o peão branco isolado?",
     "opcoes": [
      "d5",
      "e5"
     ],
     "correta": 0,
     "fen": "r1bq1rk1/pp3ppp/2n1pb2/3n4/3PB3/2N2N2/PP3PPP/R1BQR1K1 b - - 0 1"
    }
   ]
  },
  {
   "id": "em-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Finais de peões: o quadrado e a oposição",
   "icone": "⬛",
   "ilustra": "aperto",
   "objetivo": "Usar a regra do quadrado para saber se o rei alcança o peão, e a oposição para levar o rei às casas-chave e promover.",
   "atividade": "Duelo de finais: rei e peão contra rei, em várias posições sorteadas. Quem tem o peão tenta promover; quem defende tenta empatar. Troquem os lados.",
   "abertura": "Quando sobram só os reis e os peões, cada tempo conta. Duas ferramentas resolvem quase tudo.",
   "teoria": [
    {
     "fen": "8/8/8/7k/2P5/8/8/K7 b - - 0 1",
     "texto": "O peão branco quer chegar a c8. Desenhe um **quadrado** do peão até a última fileira.",
     "pose": "apresentando",
     "ilustra": "corrida",
     "destaques": [
      {
       "casas": [
        "c4",
        "c5",
        "c6",
        "c7",
        "c8",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8",
        "f4",
        "f5",
        "f6",
        "f7",
        "f8",
        "g4",
        "g5",
        "g6",
        "g7",
        "g8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/8/8/7k/2P5/8/8/K7 b - - 0 1",
     "texto": "Se o rei preto consegue **entrar no quadrado**, ele alcança o peão. Daqui, ele entra em g5 ou g6!",
     "destaques": [
      {
       "casas": [
        "c4",
        "c5",
        "c6",
        "c7",
        "c8",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8",
        "f4",
        "f5",
        "f6",
        "f7",
        "f8",
        "g4",
        "g5",
        "g6",
        "g7",
        "g8"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "h5",
       "para": "g6",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/7k/8/2P5/8/8/K7 b - - 0 1",
     "texto": "Com o rei preto mais longe, em h6, e o peão andando, o quadrado fica **menor**. Ele não chega!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "c4",
        "c5",
        "c6",
        "c7",
        "c8",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8",
        "f4",
        "f5",
        "f6",
        "f7",
        "f8",
        "g4",
        "g5",
        "g6",
        "g7",
        "g8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4k3/8/8/2K5/6p1/8/8/8 w - - 0 1",
     "texto": "Agora o rei branco precisa parar o peão preto. Sua vez: entre no quadrado com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "c5d4",
      "acerto": "Dentro do quadrado: o peão será capturado!"
     }
    },
    {
     "fen": "8/8/3k4/8/3K4/3P4/8/8 w - - 0 1",
     "texto": "Os reis frente a frente, com **uma casa** entre eles: é a **oposição**. Quem tem que jogar precisa ceder o caminho.",
     "pose": "apresentando",
     "ilustra": "aperto",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/3P4/8/2K5/8 w - - 0 1",
     "texto": "Com o peão branco em d4, as **casas-chave** são c6, d6 e e6: duas fileiras na frente dele.",
     "destaques": [
      {
       "casas": [
        "c6",
        "d6",
        "e6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/3P4/8/2K5/8/8 w - - 0 1",
     "texto": "Com o peão branco na 5ª fileira, as casas-chave são seis: c6, d6, e6, c7, d7 e e7.",
     "destaques": [
      {
       "casas": [
        "c6",
        "d6",
        "e6",
        "c7",
        "d7",
        "e7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/5k2/8/8/4PK2/8/8/8 w - - 0 1",
     "texto": "Sua vez: tome a oposição com o rei branco e vença!",
     "pose": "curioso",
     "interativo": {
      "lance": "f4f5",
      "acerto": "Oposição! O rei preto tem que ceder."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: o quadrado diz se o rei alcança o peão; a oposição leva o rei às casas-chave. Rei na casa-chave, peão promovido.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Finais de peões",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/8/8/8/6K1/3p4/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "g4f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/8/8/7P/8/8/7K w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "h4h5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/8/6K1/2p5/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "g5f4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "8/7k/8/8/4P3/8/1K6/8 w - - 0 1",
      "pergunta": "Toque numa casa-chave do peão branco",
      "resposta": [
       "d6",
       "e6",
       "f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5k2/3K4/4P3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "d5d6"
      ],
      "dica": "d6 é uma casa-chave."
     },
     {
      "tipo": "autoral",
      "fen": "8/6k1/8/8/4P1K1/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "g4g5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "2k5/8/8/6P1/8/1K6/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "g5g6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/6k1/4P3/4K3/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "e3d4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5k2/8/8/6K1/4P3/8/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "g5f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Rei branco em e2, rei preto em e6, e as brancas jogam. Quem tem a oposição?",
     "opcoes": [
      "As pretas",
      "As brancas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "Finais de torre: Lucena e Philidor",
   "icone": "🌉",
   "ilustra": "predio",
   "objetivo": "Conhecer as duas posições mais importantes dos finais de torre: Lucena, para vencer construindo a ponte, e Philidor, para empatar com a torre na 3ª fileira.",
   "atividade": "Em duplas, montem a posição de Lucena: um vence, o outro defende. Depois montem Philidor e invertam os papéis. Quem conseguir em menos lances marca ponto.",
   "abertura": "Metade dos finais das partidas são de torre. Duas posições valem por muitas.",
   "teoria": [
    {
     "fen": "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
     "texto": "A posição de **Lucena**: o peão branco está na 7ª fileira e o rei branco na frente dele, mas a torre preta não deixa o rei sair do canto.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
     "texto": "Primeiro, a torre branca dá xeque e **afasta o rei preto**: Td1+ e o rei preto vai para e7.",
     "animacao": [
      "c1d1",
      "d7e7"
     ]
    },
    {
     "fen": "1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1",
     "texto": "Agora o segredo: a torre branca vai para a **4ª fileira**, em d4. É a **ponte**.",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/1P2k3/8/1K6/3R4/8/8/1r6 w - - 0 1",
     "texto": "O rei branco sai e a torre preta dá xeques. Quando o rei chega a b5, a torre branca entra em b4 e tapa os xeques: a ponte está feita!",
     "pose": "atencao",
     "animacao": [
      "d4b4"
     ]
    },
    {
     "fen": "1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1",
     "texto": "Sua vez: construa a ponte! Leve a torre branca para d4.",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d4",
      "acerto": "A ponte! Agora o rei branco sai do canto."
     }
    },
    {
     "fen": "4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1",
     "texto": "Agora quem defende são as pretas. O rei preto está na frente do peão branco. A defesa de **Philidor**: a torre preta fica na 6ª fileira (a **3ª fileira** dela).",
     "pose": "apresentando",
     "ilustra": "escudo",
     "destaques": [
      {
       "casas": [
        "a6",
        "b6",
        "c6",
        "d6",
        "e6",
        "f6",
        "g6",
        "h6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1",
     "texto": "Assim, o rei branco não consegue chegar à 6ª fileira: a torre preta dá xeque.",
     "setas": [
      {
       "de": "d5",
       "para": "d6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4k3/R7/1r2P3/3K4/8/8/8/8 b - - 0 1",
     "texto": "Se o peão branco avançar para e6, ele tira o abrigo do rei branco. Aí a torre preta vai para trás e dá **xeques por trás**.",
     "pose": "atencao",
     "animacao": [
      "b6b1"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **Lucena** vence (xeque para afastar o rei, torre na 4ª fileira, ponte); **Philidor** empata (torre na 3ª fileira e, quando o peão avança, xeques por trás).",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Lucena e Philidor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1",
      "pergunta": "Afaste o rei preto: leve a torre branca para e1, com xeque",
      "solucao": [
       "f1e1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6K1/3k2P1/8/8/8/8/7r/4R3 w - - 0 1",
      "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
      "solucao": [
       "e1e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2K5/2P2k2/8/8/8/8/1r6/4R3 w - - 0 1",
      "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
      "solucao": [
       "e1e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/1R6/8/3P4/3K4/8/8/7r b - - 0 1",
      "pergunta": "Defenda: leve a torre preta para a 6ª fileira",
      "solucao": [
       "h1h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5k2/7R/2r2P2/5K2/8/8/8/8 b - - 0 1",
      "pergunta": "Defenda: leve a torre preta para a 1ª fileira, para dar xeques por trás",
      "solucao": [
       "c6c1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para que serve a ponte?",
      "opcoes": [
       "Para tapar os xeques da torre adversária",
       "Para dar mate"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1",
     "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
     "solucao": [
      "e1e4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k5/7R/8/2P5/2K5/8/8/r7 b - - 0 1",
     "pergunta": "Defenda: leve a torre preta para a 6ª fileira",
     "solucao": [
      "a1a6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/7R/3P2r1/3K4/8/8/8/8 b - - 0 1",
     "pergunta": "Defenda: leve a torre preta para a 1ª fileira, para dar xeques por trás",
     "solucao": [
      "g6g1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Lucena é para vencer. Philidor é para…",
     "opcoes": [
      "Empatar",
      "Vencer também"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Cálculo: xeques, capturas e ameaças",
   "icone": "🧮",
   "ilustra": "lupa",
   "objetivo": "Escolher os lances candidatos começando pelos forçantes (xeques, capturas e ameaças) e calcular cada um até uma posição tranquila antes de jogar.",
   "atividade": "Partidas com a \"regra dos três candidatos\": nos lances importantes, o jogador diz em voz baixa três candidatos antes de escolher um. O adversário pode pedir para ouvir uma vez por partida.",
   "abertura": "A diferença entre achar e não achar uma combinação é olhar os lances certos primeiro.",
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
     "fen": "4R3/8/2k5/8/8/8/2r3P1/7K w - - 0 1",
     "texto": "Aqui, um xeque merece atenção: a torre branca em c8 dá xeque e mira a torre preta de c2, atrás do rei preto.",
     "setas": [
      {
       "de": "e8",
       "para": "c8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4R3/8/2k5/8/8/8/2r3P1/7K w - - 0 1",
     "texto": "Calcule até o fim: Tc8+, o rei preto sai da coluna, e Txc2.",
     "animacao": [
      "e8c8",
      "c6d5",
      "c8c2"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Método: 1) liste os candidatos; 2) calcule cada um até uma posição tranquila; 3) compare e escolha. **Não jogue o primeiro lance que vier à cabeça.**",
     "pose": "pensativo"
    },
    {
     "fen": "1q6/8/7Q/4k3/8/8/8/K7 w - - 0 1",
     "texto": "Sua vez: liste os xeques da dama branca e ache o que ganha a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "h6h2",
      "acerto": "Espeto! O rei preto sai e a dama preta cai."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **xeques, capturas e ameaças** primeiro, até os que parecem malucos. Calcule até o fim, compare e só então jogue.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cálculo",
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
      "tipo": "autoral",
      "fen": "5R2/8/3k4/8/8/8/3r2P1/7K w - - 0 1",
      "pergunta": "Ache o espeto da torre branca",
      "solucao": [
       "f8d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4r1k1/5ppp/2q5/8/4Q3/8/5PPP/4R1K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "e4e8",
       "c6e8",
       "e1e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6q1/8/Q7/3k4/8/8/8/7K w - - 0 1",
      "pergunta": "Ache o espeto da dama branca",
      "solucao": [
       "a6a2"
      ]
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
     "tipo": "autoral",
     "fen": "6k1/6pp/2q5/5N2/8/8/6PP/6K1 w - - 0 1",
     "pergunta": "Ache o garfo do cavalo branco",
     "solucao": [
      "f5e7"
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
    }
   ]
  },
  {
   "id": "em-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Profilaxia e a checagem de segurança",
   "icone": "🔍",
   "ilustra": "lupa",
   "objetivo": "Pensar também pelo adversário: impedir o plano dele antes que aconteça (profilaxia) e fazer a checagem de segurança antes de cada lance para não cometer erros grosseiros.",
   "atividade": "Partidas com a \"pergunta obrigatória\": antes de cada lance, o jogador responde para si mesmo \"o que ele ameaça?\". Se o adversário ganhar material por descuido, ele marca um ponto extra.",
   "abertura": "A maioria das partidas não é ganha por quem joga o melhor lance, mas perdida por quem joga o pior.",
   "teoria": [
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1",
     "texto": "Na Abertura Italiana, as pretas gostariam de jogar Bg4, cravando o cavalo branco de f3 contra a dama.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "setas": [
      {
       "de": "c8",
       "para": "g4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 b - - 0 1",
     "texto": "A **profilaxia**: h3! Agora o bispo preto não pode mais ir para g4. As brancas impediram o plano antes de ele acontecer.",
     "destaques": [
      {
       "casas": [
        "g4"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "4r1k1/3q1ppp/8/8/8/7P/3Q1PP1/4R1K1 w - - 0 1",
     "texto": "Outro lance profilático famoso: abrir uma **casa de fuga** para o rei (aqui h3 já foi jogado), para nunca levar mate no corredor.",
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
     "fen": "inicial",
     "texto": "O grande mestre da profilaxia foi **Aron Nimzowitsch**, e depois **Tigran Petrosian**, campeão mundial: eles impediam os planos do adversário antes de pensar nos próprios.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "A maioria das partidas entre jogadores do mesmo nível é decidida por um **erro grosseiro**: uma peça deixada sem defesa, um mate esquecido.",
     "pose": "apresentando",
     "ilustra": "alarme"
    },
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1",
     "texto": "**Aula 10, Profilaxia: impedir o plano do adversário:** Na Abertura Italiana, as pretas gostariam de jogar Bg4, cravando o cavalo branco de f3 contra a dama.",
     "setas": [
      {
       "de": "c8",
       "para": "g4",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "r1bq1rk1/1pp2pp1/3p1nnp/p1b1p3/P1B1P3/2PP1NN1/1P3PPP/R1BQR1K1 b - - 0 1",
     "texto": "**Aula 11, A pior peça e a manobra:** Na Italiana, o cavalo branco de b1 não tinha uma boa casa. Ele fez a **manobra** b1-d2-f1-g3 e agora mira f5 e h5.",
     "destaques": [
      {
       "casas": [
        "g3",
        "f5",
        "h5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4R3/8/2k5/8/8/8/2r3P1/7K w - - 0 1",
     "texto": "**Aula 12, Lances candidatos e cálculo:** Aqui, um xeque merece atenção: a torre branca em c8 dá xeque e mira a torre preta de c2, atrás do rei preto.",
     "setas": [
      {
       "de": "e8",
       "para": "c8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: descubra o plano do adversário e impeça-o antes; e, antes de soltar a peça, olhe os xeques, as capturas e as peças sem defesa.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Profilaxia e segurança",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 w - - 0 1",
      "pergunta": "Jogue h3: impeça a cravada do bispo preto em g4",
      "solucao": [
       "h2h3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3r2k1/2q2ppp/8/8/8/8/2Q2PPP/3R2K1 w - - 0 1",
      "pergunta": "Jogue h3: abra uma casa de fuga para o rei branco",
      "solucao": [
       "h2h3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 b - - 0 1",
      "pergunta": "Jogue h6: impeça o cavalo branco de ir para g5",
      "solucao": [
       "h7h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Puna o erro: leve a dama preta para g5, com ataque duplo",
      "solucao": [
       "d8g5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
      "pergunta": "Puna o erro: capture em e5 com o cavalo branco",
      "solucao": [
       "f3e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Lance profilático é…",
      "opcoes": [
       "Um lance que impede o plano do adversário",
       "Um lance que dá xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3r2k1/2q2ppp/8/8/8/7P/4QPP1/3R2K1 b - - 0 1",
     "pergunta": "Jogue h6: abra uma casa de fuga para o rei preto",
     "solucao": [
      "h7h6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 1",
     "pergunta": "Puna o erro: pegue em d5 com o cavalo preto",
     "solucao": [
      "f6d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual campeão mundial ficou famoso pela profilaxia?",
     "opcoes": [
      "Tigran Petrosian",
      "Paul Morphy"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A checagem de segurança olha…",
     "opcoes": [
      "Os xeques e as capturas do adversário",
      "Só os meus ataques"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "Partidas famosas: a Imortal e a Partida do Século",
   "icone": "📜",
   "ilustra": "estrela",
   "objetivo": "Conhecer duas partidas históricas, Anderssen x Kieseritzky (1851) e Byrne x Fischer (1956), e a lição das duas: uma peça vale o que ela faz.",
   "atividade": "Em duplas, reproduzam no tabuleiro os lances finais da Imortal a partir da posição do projetor. Depois, partida livre: quem fizer um sacrifício que funcione mostra para a turma.",
   "abertura": "Algumas partidas atravessam os séculos. Hoje, duas delas.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Londres, 1851. Adolf **Anderssen**, com as brancas, contra Lionel **Kieseritzky**. Começou com o Gambito do Rei: 1.e4 e5 2.f4.",
     "pose": "apresentando",
     "ilustra": "estrela"
    },
    {
     "fen": "rnb1k1nr/p2p1ppp/8/1pbN1N1P/4PBP1/3P1Q2/PqP5/R4KR1 w kq - 0 1",
     "texto": "As pretas pegaram muito material. Agora Anderssen entrega as **duas torres**: Bd6!, e se as pretas pegarem a torre, e5 fecha a dama preta.",
     "destaques": [
      {
       "casas": [
        "g1",
        "a1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnb1k1nr/p2p1ppp/8/1pbN1N1P/4PBP1/3P1Q2/PqP5/R4KR1 w kq - 0 1",
     "texto": "A partida seguiu: Bd6 Bxg1 e5 Dxa1+ Re2 Ca6 Cxg7+ Rd8.",
     "animacao": [
      "f4d6",
      "c5g1",
      "e4e5",
      "b2a1",
      "f1e2",
      "b8a6",
      "f5g7",
      "e8d8"
     ]
    },
    {
     "fen": "r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 0 1",
     "texto": "Agora o golpe final: **Df6+!!** entrega a dama. O cavalo preto captura, e **Be7#**: mate com o bispo, os dois cavalos… e quase nada mais!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "f6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Nova York, 1956. Donald **Byrne** (brancas) contra **Bobby Fischer**, de apenas 13 anos. Fischer seria campeão mundial em 1972.",
     "pose": "apresentando",
     "ilustra": "aguia"
    },
    {
     "fen": "r2q1rk1/pp2ppbp/1np2np1/2Q5/3PPBb1/2N2N2/PP3PPP/3RKB1R w K - 0 1",
     "texto": "Primeiro golpe: depois de 11.Bg5, **11...Ca4!!** O cavalo preto vai para a borda, mas ataca o cavalo branco de c3, que defende o peão de e4.",
     "animacao": [
      "f4g5",
      "b6a4"
     ]
    },
    {
     "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3RK2R w K - 0 1",
     "texto": "O momento mais famoso: o rei branco foge para f1, sem rocar. Fischer joga **17...Be6!!**, entregando a dama preta de b6.",
     "animacao": [
      "e1f1",
      "g4e6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "A lição: uma peça vale o que ela **faz**. As peças menores pretas, ativas e coordenadas, valiam mais que a dama branca.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: Anderssen sacrificou quase tudo e Fischer entregou a dama, porque as peças deles estavam **ativas** contra o rei. Material é importante; atividade, às vezes, é mais.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Partidas famosas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bk3r/p2p1pNp/n2B1n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d6e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnb1k1nr/p2p1ppp/3B4/1p1N1N1P/4P1P1/3P1Q2/PqP5/R4Kb1 w kq - 0 1",
      "pergunta": "Feche a dama preta: avance o peão branco para e5",
      "solucao": [
       "e4e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem jogou a Partida Imortal com as brancas?",
      "opcoes": [
       "Adolf Anderssen",
       "Bobby Fischer"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 0 1",
      "pergunta": "Jogue como Fischer: leve o bispo preto para e6, entregando a dama",
      "solucao": [
       "g4e6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r2q1rk1/pp2ppbp/1np2np1/2Q3B1/3PP1b1/2N2N2/PP3PPP/3RKB1R b K - 0 1",
      "pergunta": "Jogue como Fischer: leve o cavalo preto para a4",
      "solucao": [
       "b6a4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos anos Fischer tinha na Partida do Século?",
      "opcoes": [
       "13 anos",
       "30 anos"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bk2nr/p2p1pNp/n2B1Q2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 b - - 0 1",
     "pergunta": "Responda ao xeque: capture a dama branca com o cavalo preto",
     "solucao": [
      "g8f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei branco está em f1. Por que isso ajuda Fischer?",
     "opcoes": [
      "O rei não rocou e fica exposto aos xeques",
      "O rei está protegido"
     ],
     "correta": 0,
     "fen": "r3r1k1/pp3pbp/1qp1b1p1/2B5/2BP4/Q1n2N2/P4PPP/3R1K1R w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "A lição da Imortal é que, no ataque, conta…",
     "opcoes": [
      "Quantas peças atacam o rei",
      "Quantas peças estão no tabuleiro"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A lição da Partida do Século é que uma peça vale…",
     "opcoes": [
      "O que ela faz na posição",
      "Sempre os mesmos pontos"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "O jogador de torneio: regras, empates, tempo e rating",
   "icone": "📋",
   "ilustra": "balanca",
   "objetivo": "Conhecer as regras de competição (peça tocada, ajusto, árbitro), os tipos de empate, a divisão do tempo no relógio e o que é o rating.",
   "atividade": "Simulado de torneio oficial: súmula, relógio com acréscimo, \"peça tocada, peça jogada\" valendo e um aluno como árbitro a cada rodada.",
   "abertura": "Hoje a gente aprende a jogar torneio de verdade: as regras, os empates e o relógio.",
   "teoria": [
    {
     "fen": "6k1/6pp/8/4p3/4P3/5N2/6PP/6K1 w - - 0 1",
     "texto": "**Peça tocada, peça jogada**: se você tocar de propósito numa peça **sua**, precisa jogar com ela, se ela tiver lance permitido. Tocou no cavalo branco? Então o lance tem que ser de cavalo, para uma destas casas.",
     "pose": "apresentando",
     "ilustra": "trofeu",
     "setas": [
      {
       "de": "f3",
       "para": "g5",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "h4",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "d4",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "e5",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "e1",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "d2",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4r1k1/8/8/8/8/8/3PBP2/4K3 w - - 0 1",
     "texto": "Um **lance ilegal** é desfeito: por exemplo, mexer uma peça cravada no rei. O bispo branco de e2 não pode sair, porque a torre preta daria xeque no rei. Em torneio, quem joga um lance ilegal ainda perde tempo no relógio, e no segundo pode perder a partida.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/6pp/5n2/8/8/5N2/6PP/6K1 w - - 0 1",
     "texto": "Os empates: além do afogamento e do acordo entre os jogadores, há a **repetição**: a mesma posição três vezes, com o mesmo jogador para jogar.",
     "animacao": [
      "f3g5",
      "f6g4",
      "g5f3",
      "g4f6"
     ]
    },
    {
     "fen": "6k1/6pp/5n2/8/8/5N2/6PP/6K1 w - - 0 1",
     "texto": "A **regra dos 50 lances**: 50 lances de cada lado sem nenhuma captura e sem nenhum lance de peão também é empate.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "f3",
        "f6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "4rk2/8/8/8/2BK4/8/8/3R4 w - - 0 1",
     "texto": "E o **material insuficiente**: rei e bispo contra rei não conseguem dar mate. Empate!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "O **apuro de tempo** (ou *zeitnot*) é ficar com pouco tempo e muitos lances pela frente. É quando acontecem os piores erros.",
     "pose": "apresentando",
     "ilustra": "alarme"
    },
    {
     "fen": "inicial",
     "texto": "**Acréscimo** (ou incremento): o relógio soma alguns segundos a cada lance. Com acréscimo, dá para jogar o final com calma.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "O **rating** é um número que mede a força do jogador: sobe quando você vence e desce quando perde, mais ou menos conforme a força do adversário. O rating oficial internacional é o da **FIDE**.",
     "pose": "pensativo",
     "ilustra": "escada"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça tocada é peça jogada; empata-se por afogamento, acordo, repetição, 50 lances ou material insuficiente; divida o tempo; e o rating sobe com bons resultados.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Regras e tempo",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Você tocou no seu cavalo, mas queria mexer o bispo. E agora?",
      "opcoes": [
       "Precisa jogar com o cavalo",
       "Pode mexer o bispo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Você soltou a peça na casa nova. Ainda pode mudar o lance?",
      "opcoes": [
       "Não: o lance acabou",
       "Sim, até apertar o relógio"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Rei e cavalo contra rei: o que acontece?",
      "opcoes": [
       "Empate: não dá para dar mate",
       "Quem tem o cavalo vence"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas vezes a mesma posição precisa aparecer para ser empate?",
      "opcoes": [
       "3",
       "2",
       "5"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Na regra dos 50 lances, o que zera a contagem?",
      "opcoes": [
       "Uma captura ou um lance de peão",
       "Um xeque"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Acréscimo de 5 segundos quer dizer…",
      "opcoes": [
       "O relógio soma 5 segundos a cada lance",
       "A partida dura 5 minutos"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Você fez um lance ilegal. O que acontece?",
     "opcoes": [
      "O lance é desfeito e você joga outro lance legal (em torneio pode haver punição de tempo)",
      "Nada"
     ],
     "correta": 0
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
     "fen": "k7/8/1QK5/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Sua bandeira caiu, mas o adversário só tem o rei. O resultado é…",
     "opcoes": [
      "Empate",
      "Você perde"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Rei e torre contra rei é empate?",
     "opcoes": [
      "Não: a torre dá mate",
      "Sim"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "em-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: do mate básico à combinação",
   "icone": "🧩",
   "ilustra": "quebracabeca",
   "objetivo": "Revisar o ano inteiro em problemas: mates, táticas, finais e cálculo, misturados como numa partida de verdade.",
   "atividade": "Gincana de problemas em equipes: o professor projeta um problema por vez (mate, tática ou final); a equipe que resolver primeiro, explicando a ideia, marca ponto. No fim, partida livre.",
   "abertura": "Um ano de xadrez em uma aula: vamos ver quanto vocês evoluíram.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste ano: os **fundamentos**, as **táticas**, as **aberturas e a estratégia** e os **finais** com o jogo de torneio. Hoje, tudo junto.",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Aula 3, Notação e relógio: jogando como em torneio:** Os símbolos: **x** captura: aqui o peão branco captura em d5, e o lance se escreve exd5. Depois vêm **+** xeque, **#** mate, **O-O** roque pequeno, **O-O-O** roque grande e **e8=D** promoção.",
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "**Aula 10, Cravada e espeto: as táticas de linha:** O bispo branco vai para g6. Agora a torre preta está na frente do rei preto.",
     "animacao": [
      "f5g6"
     ]
    },
    {
     "fen": "7k/5ppp/2R5/5q2/8/8/5PPP/2R4K w - - 0 1",
     "texto": "**Aula 14, Mate em 2 e as baterias:** O método: 1) liste os xeques; 2) para cada xeque, veja **todas** as respostas; 3) se toda resposta leva ao mate, achou!",
     "setas": [
      {
       "de": "c6",
       "para": "c8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "**Aula 18, Contra 1.e4: a Siciliana e a Francesa:** Diferente de 1...e5, a posição não fica simétrica: as pretas jogam pela ala da dama e as brancas pela ala do rei.",
     "setas": [
      {
       "de": "c5",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "e4",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
     "texto": "**Aula 26, Finais de torre: Lucena e Philidor:** Primeiro, a torre branca dá xeque e **afasta o rei preto**: Td1+ e o rei preto vai para e7.",
     "animacao": [
      "c1d1",
      "d7e7"
     ]
    },
    {
     "fen": "rnb1k1nr/p2p1ppp/8/1pbN1N1P/4PBP1/3P1Q2/PqP5/R4KR1 w kq - 0 1",
     "texto": "**Aula 29, Partidas famosas: a Imortal e a Partida do Século:** As pretas pegaram muito material. Agora Anderssen entrega as **duas torres**: Bd6!, e se as pretas pegarem a torre, e5 fecha a dama preta.",
     "destaques": [
      {
       "casas": [
        "g1",
        "a1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r2k1/pp3Npp/8/8/2Q5/8/6PP/6K1 w - - 0 1",
     "texto": "Para fechar, a combinação mais bonita dos padrões de mate: a de **Philidor**. O cavalo branco salta para h6 com xeque duplo, e o rei preto vai para h8.",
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
     "texto": "Resumo do ano: **xeques, capturas e ameaças**; peças ativas e um plano; e, no final, o rei vira uma peça de ataque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão do ano",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/k7/2R5/8/8/6R1/K7/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "g3b3",
       "a7a8",
       "c6a6"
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
      "fen": "8/8/8/4K3/p7/8/8/4k3 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "e5d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5k2/8/8/2K1P3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "c4d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Calcular \"até o fim\" quer dizer até…",
      "opcoes": [
       "Uma posição tranquila, sem capturas nem xeques pendentes",
       "O fim da partida"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "tipo": "autoral",
     "fen": "8/8/4K3/p7/8/8/4k3/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "e6d5"
     ]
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
   "id": "em-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o ano com um torneio oficial da turma, com súmula, relógio, árbitro e premiação.",
   "atividade": "Torneio suíço de 4 ou 5 rodadas (10 minutos mais 5 segundos de acréscimo para cada jogador), com súmula e árbitro. No fim, premiação e o ranking final do ano.",
   "abertura": "Último dia do ano: torneio de encerramento!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Torneio de encerramento! Súmula, relógio com acréscimo e árbitro, como num torneio oficial.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 5, A abertura: princípios e erros comuns:** Princípio 2: **desenvolva** as peças. Primeiro os cavalos, depois os bispos, cada um uma vez só.",
     "animacao": [
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/8/4k3/8/1p2b3/2n5/5K2/3NR3 w - - 0 1",
     "texto": "**Aula 12, Remoção do defensor e desvio:** A torre branca ataca o bispo preto, mas ele tem um defensor: o cavalo preto.",
     "setas": [
      {
       "de": "e1",
       "para": "e4",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c3"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
     "texto": "**Aula 20, Armadilhas de abertura: a isca e o golpe:** O **mate de Légal** (1750): o bispo preto de g4 parece cravar o cavalo branco. Parece...",
     "setas": [
      {
       "de": "g4",
       "para": "d1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1",
     "texto": "**Aula 28, Profilaxia e a checagem de segurança:** Na Abertura Italiana, as pretas gostariam de jogar Bg4, cravando o cavalo branco de f3 contra a dama.",
     "setas": [
      {
       "de": "c8",
       "para": "g4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Lembre: princípios na abertura, plano no meio-jogo, checagem de segurança antes de cada lance e o rei ativo no final.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Obrigado pelo ano! Boa sorte e bom torneio.",
     "pose": "aprovando",
     "ilustra": "festa"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e1e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/Q7/5K2/8/8/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a7g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/1R6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b1b8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/7Q/1K6/8/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h7b7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de soltar a peça, a checagem de segurança olha…",
     "opcoes": [
      "Os xeques, as capturas e as peças sem defesa",
      "Só os meus ataques",
      "O relógio do adversário"
     ],
     "correta": 0
    }
   ]
  }
 ]
};
