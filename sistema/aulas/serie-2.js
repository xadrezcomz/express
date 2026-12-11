// Gerado por ferramentas/gera-aulas.js 2 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['2'] = {
 "serie": "2",
 "nome": "2º ano",
 "idade": "7 e 8 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. Segurança das peças no 1º bimestre; começar bem a partida no 2º; mates rápidos e padrões de mate no 3º; ataque duplo e garfos no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Revisão e segurança das peças",
  "Começando bem a partida",
  "Mates rápidos e padrões de mate",
  "Primeiras táticas: ataque duplo e garfos"
 ],
 "aulas": [
  {
   "id": "2-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: o tabuleiro e as peças",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) o tabuleiro, o movimento de cada peça e o objetivo do jogo.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances.",
   "abertura": "Bem-vindos ao 2º ano! Hoje a gente relembra tudo, do começo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 2º ano! Quem é novo, fica tranquilo: hoje a gente relembra tudo do começo.",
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
     "fen": "inicial",
     "texto": "Resumo: cada peça tem o seu jeito de andar e de capturar, o rei nunca fica em xeque, e quem dá xeque-mate vence. Bora jogar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando as peças",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7k/8/8/5R2/8/8/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde a torre branca pode ir",
      "resposta": [
       "g5",
       "h5",
       "e5",
       "d5",
       "c5",
       "b5",
       "a5",
       "f4",
       "f3",
       "f2",
       "f1",
       "f6",
       "f7",
       "f8"
      ],
      "origem": "f5"
     },
     {
      "tipo": "casa",
      "fen": "k7/8/8/2B5/8/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o bispo branco pode ir",
      "resposta": [
       "d4",
       "e3",
       "f2",
       "g1",
       "d6",
       "e7",
       "f8",
       "b4",
       "a3",
       "b6",
       "a7"
      ],
      "origem": "c5"
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/4N3/8/8/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "f3",
       "g4",
       "d3",
       "c4",
       "f7",
       "g6",
       "d7",
       "c6"
      ],
      "origem": "e5"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem começa a partida?",
      "opcoes": [
       "As brancas",
       "As pretas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/1K6/8/8/8/8/7R w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h1h8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/8/4Q3/8/7K w - - 0 1",
     "pergunta": "Toque numa casa onde a dama branca pode ir",
     "resposta": [
      "f3",
      "g3",
      "h3",
      "d3",
      "c3",
      "b3",
      "a3",
      "e2",
      "e1",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8",
      "f2",
      "g1",
      "f4",
      "g5",
      "h6",
      "d2",
      "c1",
      "d4",
      "c5",
      "b6",
      "a7"
     ],
     "origem": "e3"
    },
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/8/8/2P5/7K w - - 0 1",
     "pergunta": "Toque numa casa onde o peão branco pode ir",
     "resposta": [
      "c3",
      "c4"
     ],
     "origem": "c2"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça anda em L?",
     "opcoes": [
      "O cavalo",
      "O bispo",
      "A torre"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/8/1Q6 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "b1b8"
     ]
    }
   ]
  },
  {
   "id": "2-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Xeque, mate e afogamento",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Diferenciar xeque, xeque-mate e afogamento, e lembrar os três jeitos de sair do xeque.",
   "atividade": "Partidas valendo: quem der xeque avisa \"xeque!\". Quem afogar o rei do adversário, empata.",
   "abertura": "Xeque, mate ou afogamento? Hoje ninguém mais confunde!",
   "teoria": [
    {
     "fen": "4k3/8/8/8/8/8/4R3/1K6 b - - 0 1",
     "texto": "**Xeque** é quando o rei está atacado. Aqui a torre branca ataca o rei preto!",
     "setas": [
      {
       "de": "e2",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4k3/8/8/8/8/8/4R3/1K6 b - - 0 1",
     "texto": "Para sair do xeque: **fugir**, **tapar** ou **capturar**. Aqui o rei preto foge.",
     "animacao": [
      "e8d7"
     ]
    },
    {
     "fen": "R5k1/8/6K1/8/8/8/8/8 b - - 0 1",
     "texto": "**Xeque-mate**: o rei está em xeque e não tem como escapar. Fim de jogo!",
     "pose": "surpreso",
     "setas": [
      {
       "de": "a8",
       "para": "g8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/5K2/6Q1/8/8/8/8/8 b - - 0 1",
     "texto": "**Afogamento**: não é xeque, mas o rei preto não tem nenhum lance. É empate!",
     "pose": "atencao",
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
     "fen": "1k6/8/1K6/8/8/8/3R4/8 w - - 0 1",
     "texto": "Sua vez: dê xeque-mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d2d8",
      "acerto": "Mate na última fileira!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeque ataca, mate vence, afogamento empata. Cuidado para não afogar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Xeque, mate ou afogamento",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 1,
      "fen": "4k3/4Q3/4K3/8/8/8/8/8 b - - 0 1"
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
      "fen": "8/8/8/8/8/1K6/2Q5/k7 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 0,
      "fen": "R2k4/8/8/8/8/8/8/3K4 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/3R4 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando o rei afogado não tem lance, o jogo…",
      "opcoes": [
       "Empata",
       "Termina com vitória de quem afogou"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Xeque, mate ou afogamento?",
     "opcoes": [
      "Xeque",
      "Xeque-mate",
      "Empate por afogamento"
     ],
     "correta": 1,
     "fen": "k7/2K5/8/8/8/8/8/R7 b - - 0 1"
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
     "pergunta": "Xeque, mate ou afogamento?",
     "opcoes": [
      "Xeque",
      "Xeque-mate",
      "Empate por afogamento"
     ],
     "correta": 0,
     "fen": "5k2/8/8/8/8/5R2/8/7K b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/Q7/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "a3f8"
     ]
    }
   ]
  },
  {
   "id": "2-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "Anotação: escrevendo a partida",
   "icone": "✏️",
   "ilustra": "lupa",
   "objetivo": "Anotar lances: a letra da peça (R, D, T, B, C) e a casa de chegada; peão é só a casa; x, + e #.",
   "atividade": "Partidas anotadas: cada aluno escreve os 6 primeiros lances numa folhinha e confere com o colega.",
   "abertura": "Todo jogador de torneio anota a partida. Hoje você aprende!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Todo jogador de torneio **anota** a partida. Assim dá para rever os lances depois!",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "vazio",
     "texto": "Cada casa tem um nome: a letra da coluna e o número da fileira. Esta é ==e4==.",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "amarelo"
      }
     ],
     "rotulos": [
      "e4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Cada peça tem uma letra: **R** rei, **D** dama, **T** torre, **B** bispo e **C** cavalo."
    },
    {
     "fen": "inicial",
     "texto": "O peão não tem letra: escreve só a casa. As brancas jogam ==e4==.",
     "animacao": [
      "e2e4"
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "Peça: letra + casa. O cavalo vai para f3: escrevemos **Cf3**.",
     "animacao": [
      "g1f3"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: jogue **Bc4**, o bispo branco na casa c4!",
     "pose": "curioso",
     "interativo": {
      "lance": "f1c4",
      "acerto": "Bc4! Anotado."
     }
    },
    {
     "fen": "inicial",
     "texto": "Captura leva um **x**: Cxe5 quer dizer \"cavalo captura em e5\". Xeque é **+** e mate é **#**.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: letra da peça + casa. Peão, só a casa. x captura, + xeque, # mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Anotação",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Como se anota \"o cavalo vai para f3\"?",
      "opcoes": [
       "Cf3",
       "f3C",
       "Tf3"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a letra da torre?",
      "opcoes": [
       "T",
       "R",
       "D"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
      "pergunta": "Jogue Cc3: o cavalo branco na casa c3",
      "solucao": [
       "b1c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
      "pergunta": "Jogue Cf3: o cavalo branco na casa f3",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa d5",
      "resposta": [
       "d5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "O que quer dizer Bxe5?",
     "opcoes": [
      "O bispo captura em e5",
      "O bispo vai para e5 sem capturar",
      "O peão captura em e5"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Jogue Bb5: o bispo branco na casa b5",
     "solucao": [
      "f1b5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual sinal mostra xeque-mate?",
     "opcoes": [
      "#",
      "+",
      "x"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque na casa g7",
     "resposta": [
      "g7"
     ]
    }
   ]
  },
  {
   "id": "2-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "Contando atacantes e defensores",
   "icone": "🧮",
   "ilustra": "moedas",
   "objetivo": "Antes de capturar, contar quantas peças atacam e quantas defendem.",
   "atividade": "Partidas com a \"conta em voz alta\": antes de capturar, o aluno diz \"atacam 2, defendem 1\".",
   "abertura": "Antes de capturar, a gente conta!",
   "teoria": [
    {
     "fen": "6k1/8/5n2/3p4/8/2N5/8/3R2K1 w - - 0 1",
     "texto": "Antes de capturar, **conte**: quantas peças atacam e quantas defendem?",
     "pose": "pensativo"
    },
    {
     "fen": "6k1/8/5n2/3p4/8/2N5/8/3R2K1 w - - 0 1",
     "texto": "Atacam o peão preto de d5: o cavalo e a torre brancos. São **2 atacantes**.",
     "setas": [
      {
       "de": "c3",
       "para": "d5",
       "cor": "verde"
      },
      {
       "de": "d1",
       "para": "d5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/8/5n2/3p4/8/2N5/8/3R2K1 w - - 0 1",
     "texto": "Defende o peão: o cavalo preto de f6. É **1 defensor**.",
     "destaques": [
      {
       "casas": [
        "f6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/8/5n2/3p4/8/2N5/8/3R2K1 w - - 0 1",
     "texto": "2 contra 1: quem tem mais, ganha! Olha a troca:",
     "animacao": [
      "c3d5",
      "f6d5",
      "d1d5"
     ]
    },
    {
     "fen": "6k1/8/2p1p3/3p4/8/2N5/8/6K1 w - - 0 1",
     "texto": "Agora é 1 contra 2: se o cavalo branco capturar, ele se perde. Melhor esperar!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "c6",
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/7p/8/5p2/8/4N3/8/6K1 w - - 0 1",
     "texto": "Sua vez: ninguém defende este peão preto. Capture com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e3f5",
      "acerto": "Peão de graça!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: conte atacantes e defensores. Mais atacantes? Pode capturar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Contando",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças brancas atacam o peão preto de e5?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1,
      "explicacao": "O cavalo de f3 e a torre de e1.",
      "fen": "6k1/8/3p4/4p3/8/5N2/8/4R1K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças pretas defendem o peão preto de e5?",
      "opcoes": [
       "1",
       "2"
      ],
      "correta": 1,
      "explicacao": "Os peões de d6 e de f6.",
      "fen": "6k1/8/3p1p2/4p3/8/5N2/8/4R1K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O cavalo branco pode capturar o peão preto de d5 sem perder nada?",
      "opcoes": [
       "Sim",
       "Não, o peão está defendido"
      ],
      "correta": 1,
      "fen": "6k1/8/2p5/3p4/1N6/8/8/6K1 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/4b3/8/2p5/8/3N4/2R3K1 w - - 0 1",
      "pergunta": "Ganhe o peão preto: comece capturando com o cavalo branco",
      "solucao": [
       "d2c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "2 atacantes contra 1 defensor: vale capturar?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Quantas peças brancas atacam o cavalo preto de d5?",
     "opcoes": [
      "1",
      "2",
      "3"
     ],
     "correta": 2,
     "fen": "6k1/8/4p3/3n4/1N6/5B2/8/3R3K w - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "6k1/3n4/8/4p3/2N5/8/1B6/6K1 w - - 0 1",
     "pergunta": "Ganhe o peão de e5: comece capturando com o bispo branco",
     "solucao": [
      "b2e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "1 atacante contra 2 defensores: o que fazer?",
     "opcoes": [
      "Capturar mesmo assim",
      "Esperar e trazer mais atacantes"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas peças pretas defendem o bispo preto de c5?",
     "opcoes": [
      "Nenhuma",
      "1",
      "2"
     ],
     "correta": 2,
     "fen": "6k1/8/1p1p4/2b5/8/3N4/8/7K w - - 0 1"
    }
   ]
  },
  {
   "id": "2-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "Peças penduradas",
   "icone": "🎁",
   "ilustra": "lupa",
   "objetivo": "Achar peças sem proteção, as do adversário (para capturar) e as suas (para salvar).",
   "atividade": "Caça ao presente: a cada lance da partida, a dupla procura uma peça pendurada dos dois lados.",
   "abertura": "Peça sozinha é presente. Vamos caçar!",
   "teoria": [
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "Peça **pendurada** é a que ninguém protege. Ela pode ser capturada de graça!",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "O bispo preto está sozinho, e a torre branca ataca ele.",
     "setas": [
      {
       "de": "d1",
       "para": "d6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "Sua vez: capture o bispo preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d6",
      "acerto": "Presente aceito: mais 3 moedinhas!"
     }
    },
    {
     "fen": "6k1/8/2b5/8/4N3/8/8/6K1 w - - 0 1",
     "texto": "E as suas peças? Aqui o cavalo branco está pendurado: o bispo preto ataca!",
     "pose": "atencao",
     "setas": [
      {
       "de": "c6",
       "para": "e4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/2b5/8/4N3/8/8/6K1 w - - 0 1",
     "texto": "Sua vez: salve o cavalo branco, levando ele para ==g5==.",
     "interativo": {
      "lance": "e4g5",
      "acerto": "Salvo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Truque do detetive: a cada lance, pergunte \"o que ficou sem proteção?\".",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: capture as peças penduradas dele e proteja as suas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peças penduradas",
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
      "tipo": "multipla",
      "pergunta": "O bispo preto está pendurado?",
      "opcoes": [
       "Sim",
       "Não, o peão preto protege"
      ],
      "correta": 1,
      "fen": "6k1/4p3/3b4/8/8/8/8/3R3K w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/2b5/8/4R3/8/8/6K1 w - - 0 1",
      "pergunta": "Salve a torre branca: leve ela para e1",
      "solucao": [
       "e4e1"
      ]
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
     "tipo": "casa",
     "fen": "3r2k1/8/8/8/8/3B4/8/6K1 w - - 0 1",
     "pergunta": "Toque na peça branca pendurada que está atacada",
     "resposta": [
      "d3"
     ]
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
    },
    {
     "tipo": "multipla",
     "pergunta": "O que é uma peça pendurada?",
     "opcoes": [
      "Uma peça sem proteção",
      "Uma peça que já foi capturada"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "Trocas boas e trocas ruins",
   "icone": "⚖️",
   "ilustra": "moedas",
   "objetivo": "Comparar o valor das peças antes de trocar: dar menos e ganhar mais.",
   "atividade": "Partidas com placar de moedinhas: cada captura soma o valor da peça no placar da dupla.",
   "abertura": "Peão 1, cavalo 3, bispo 3, torre 5, dama 9. Vamos fazer negócio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Lembra do valor? Peão 1, cavalo 3, bispo 3, torre 5 e dama 9.",
     "ilustra": "moedas"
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
     "texto": "Dá 3 e ganha 5: troca **boa**!",
     "animacao": [
      "c3d5",
      "e6d5"
     ]
    },
    {
     "fen": "6k1/8/4p3/3n4/8/8/8/3R2K1 w - - 0 1",
     "texto": "Aqui a torre branca (5) captura o cavalo preto (3) e o peão captura a torre: troca **ruim**!",
     "pose": "atencao",
     "animacao": [
      "d1d5",
      "e6d5"
     ]
    },
    {
     "fen": "6k1/6b1/8/8/8/8/1B6/6K1 w - - 0 1",
     "texto": "Bispo por bispo: 3 por 3. É uma troca **igual**.",
     "animacao": [
      "b2g7",
      "g8g7"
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
     "fen": "inicial",
     "texto": "Resumo: antes de trocar, some as moedinhas. Dê menos e ganhe mais!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Trocas",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Torre (5) por cavalo (3): a troca é…",
      "opcoes": [
       "Boa",
       "Ruim",
       "Igual"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "Cavalo por bispo: a troca é…",
      "opcoes": [
       "Boa",
       "Ruim",
       "Igual"
      ],
      "correta": 2
     },
     {
      "tipo": "multipla",
      "pergunta": "O bispo branco pode capturar o cavalo preto?",
      "opcoes": [
       "Sim, é uma troca igual",
       "Não, perde peça"
      ],
      "correta": 0,
      "fen": "6k1/1p6/2n5/1B6/8/8/8/6K1 w - - 0 1"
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
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Você dá um bispo (3) e ganha uma dama (9). A troca é…",
     "opcoes": [
      "Boa",
      "Ruim"
     ],
     "correta": 0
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
     "pergunta": "Qual troca é ruim para as brancas?",
     "opcoes": [
      "Dar a dama por uma torre",
      "Dar uma torre pela dama",
      "Dar um cavalo por uma torre"
     ],
     "correta": 0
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
    }
   ]
  },
  {
   "id": "2-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "En passant",
   "icone": "🏃",
   "ilustra": "soldado",
   "objetivo": "Capturar en passant: o peão que pula duas casas pode ser capturado como se tivesse andado uma.",
   "atividade": "Batalha de Peões com en passant valendo (só peões e reis; vence quem promover primeiro).",
   "abertura": "Hoje tem uma captura secreta do peão!",
   "teoria": [
    {
     "fen": "4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1",
     "texto": "Hoje vamos aprender uma captura especial do peão: o **en passant**, que quer dizer \"de passagem\".",
     "pose": "apresentando",
     "ilustra": "soldado"
    },
    {
     "fen": "4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1",
     "texto": "O peão preto pula duas casas e para do lado do peão branco…",
     "animacao": [
      "d7d5"
     ]
    },
    {
     "fen": "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
     "texto": "…e o peão branco captura como se o preto tivesse andado só uma casa!",
     "pose": "surpreso",
     "animacao": [
      "e5d6"
     ]
    },
    {
     "fen": "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
     "texto": "Sua vez: capture en passant com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5d6",
      "acerto": "En passant!"
     }
    },
    {
     "fen": "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
     "texto": "Regra 1: só vale **logo depois** do pulo de duas casas. Se esperar um lance, perde a chance.",
     "pose": "atencao"
    },
    {
     "fen": "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
     "texto": "Regra 2: o peão branco que captura precisa estar na **5ª fileira** (o preto, na 4ª).",
     "destaques": [
      {
       "casas": [
        "a5",
        "b5",
        "c5",
        "d5",
        "e5",
        "f5",
        "g5",
        "h5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: pulou duas casas e parou do lado? Capture de passagem, na hora!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "En passant",
    "itens": [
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
      "fen": "6k1/8/8/1Pp5/8/8/8/6K1 w - c6 0 1",
      "pergunta": "Capture en passant com o peão branco",
      "solucao": [
       "b5c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/3pP3/8/8/6K1 b - e3 0 1",
      "pergunta": "Capture en passant com o peão preto",
      "solucao": [
       "d4e3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O en passant pode ser feito dois lances depois?",
      "opcoes": [
       "Sim",
       "Não, só logo depois do pulo"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão branco pode capturar en passant?",
      "opcoes": [
       "Sim",
       "Não, o peão preto andou só uma casa"
      ],
      "correta": 1,
      "fen": "6k1/8/8/3pP3/8/8/8/6K1 w - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1k6/8/8/6pP/8/8/8/6K1 w - g6 0 1",
     "pergunta": "Capture en passant com o peão branco",
     "solucao": [
      "h5g6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/8/8/8/pP6/8/8/6K1 b - b3 0 1",
     "pergunta": "Capture en passant com o peão preto",
     "solucao": [
      "a4b3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Para onde vai o peão que captura en passant?",
     "opcoes": [
      "Para a casa que o outro peão pulou",
      "Para a casa do outro peão"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Em que fileira o peão branco precisa estar para capturar en passant?",
     "opcoes": [
      "5ª",
      "4ª",
      "7ª"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e mini-torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "festa",
   "objetivo": "Revisar valor das peças, contar atacantes, peças penduradas, anotação e en passant.",
   "atividade": "Mini-torneio do bimestre: partidas anotadas, valendo estrelinha.",
   "abertura": "Revisão rápida e mini-torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje é dia de revisão e mini-torneio!",
     "pose": "comemorando",
     "ilustra": "festa"
    },
    {
     "fen": "4k3/8/8/8/8/8/4R3/1K6 b - - 0 1",
     "texto": "**Aula 2, Xeque, mate e afogamento:** **Xeque** é quando o rei está atacado. Aqui a torre branca ataca o rei preto!",
     "setas": [
      {
       "de": "e2",
       "para": "e8",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 3, Anotação: escrevendo a partida:** Peça: letra + casa. O cavalo vai para f3: escrevemos **Cf3**.",
     "animacao": [
      "g1f3"
     ]
    },
    {
     "fen": "6k1/8/5n2/3p4/8/2N5/8/3R2K1 w - - 0 1",
     "texto": "**Aula 4, Contando atacantes e defensores:** Atacam o peão preto de d5: o cavalo e a torre brancos. São **2 atacantes**.",
     "setas": [
      {
       "de": "c3",
       "para": "d5",
       "cor": "verde"
      },
      {
       "de": "d1",
       "para": "d5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Aula 5, Peças penduradas:** O bispo preto está sozinho, e a torre branca ataca ele.",
     "setas": [
      {
       "de": "d1",
       "para": "d6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/4p3/3r4/8/2N5/8/6K1 w - - 0 1",
     "texto": "**Aula 6, Trocas boas e trocas ruins:** O cavalo branco (3) pode capturar a torre preta (5), mesmo com o peão preto defendendo.",
     "setas": [
      {
       "de": "c3",
       "para": "d5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1",
     "texto": "**Aula 7, En passant:** O peão preto pula duas casas e para do lado do peão branco…",
     "animacao": [
      "d7d5"
     ]
    },
    {
     "fen": "6k1/8/5p2/4p3/2N5/8/8/4R1K1 w - - 0 1",
     "texto": "Conte: 2 atacantes contra 1 defensor no peão preto de e5.",
     "setas": [
      {
       "de": "e1",
       "para": "e5",
       "cor": "verde"
      },
      {
       "de": "c4",
       "para": "e5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/4n3/8/8/1B6/8/6K1 w - - 0 1",
     "texto": "Peça pendurada: o cavalo preto está sozinho!",
     "setas": [
      {
       "de": "b3",
       "para": "e6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/8/2pP4/8/8/8/6K1 w - c6 0 1",
     "texto": "E o en passant: o peão branco pode capturar em c6!",
     "animacao": [
      "d5c6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Agora, mini-torneio! Anote os lances e procure peças penduradas.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/b7/8/8/8/8/R5K1 w - - 0 1",
      "pergunta": "Capture o bispo preto pendurado com a torre branca",
      "solucao": [
       "a1a6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças brancas atacam o peão preto de d5?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1,
      "fen": "6k1/8/4p3/3p4/5N2/1B6/8/6K1 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/4pP2/8/8/8/6K1 w - e6 0 1",
      "pergunta": "Capture en passant com o peão branco",
      "solucao": [
       "f5e6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual troca é boa para as brancas?",
      "opcoes": [
       "Dar um cavalo e ganhar uma torre",
       "Dar uma torre e ganhar um cavalo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Como se anota \"a torre vai para d1\"?",
      "opcoes": [
       "Td1",
       "Rd1",
       "d1T"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/8/5q2/3N4/8/8/8/6K1 w - - 0 1",
     "pergunta": "Capture a dama preta pendurada com o cavalo branco",
     "solucao": [
      "d5f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/8/7r/8/8/8/3B4/6K1 w - - 0 1",
     "pergunta": "Capture a torre preta pendurada com o bispo branco",
     "solucao": [
      "d2h6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantos pontos vale a dama?",
     "opcoes": [
      "5",
      "9",
      "3"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "O que se anota depois de um lance de xeque?",
     "opcoes": [
      "+",
      "#",
      "x"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "As três fases da partida",
   "icone": "🎬",
   "ilustra": "tres",
   "objetivo": "Conhecer abertura, meio-jogo e final, e o que fazer em cada fase.",
   "atividade": "Partida comentada: o professor para o jogo de tempos em tempos e a turma diz em que fase estão.",
   "abertura": "Toda partida é um filme: começo, meio e fim.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Toda partida tem **três fases**, como um filme: começo, meio e fim.",
     "pose": "apresentando",
     "ilustra": "tres"
    },
    {
     "fen": "inicial",
     "texto": "**Abertura**: tirar as peças de casa, cuidar do centro e fazer o roque.",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1c4",
      "g8f6"
     ]
    },
    {
     "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 1",
     "texto": "**Meio-jogo**: as peças estão fora e começam os ataques e as táticas."
    },
    {
     "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 1",
     "texto": "Sua vez: ataque! Leve o bispo branco para ==g5==, mirando o cavalo preto.",
     "pose": "curioso",
     "interativo": {
      "lance": "c1g5",
      "acerto": "Ataque no meio-jogo!"
     }
    },
    {
     "fen": "8/8/4k2p/P7/4K3/8/8/8 w - - 0 1",
     "texto": "**Final**: sobram poucas peças, e os peões correm para virar dama!",
     "destaques": [
      {
       "casas": [
        "a6",
        "a7",
        "a8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/4k2p/P7/4K3/8/8/8 w - - 0 1",
     "texto": "No final, o rei branco vai para o meio ajudar: ele vira um guerreiro!",
     "setas": [
      {
       "de": "e4",
       "para": "f4",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "d4",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "e3",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "f3",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "d3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: abertura (peças para fora), meio-jogo (ataques) e final (rei e peões)!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "As fases",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Em que fase tiramos as peças de casa?",
      "opcoes": [
       "Abertura",
       "Meio-jogo",
       "Final"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Em que fase estamos?",
      "opcoes": [
       "Abertura",
       "Meio-jogo",
       "Final"
      ],
      "correta": 2,
      "explicacao": "Sobraram só os reis e dois peões.",
      "fen": "8/8/5k2/6p1/2PK4/8/8/8 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Em que fase estamos?",
      "opcoes": [
       "Abertura",
       "Meio-jogo",
       "Final"
      ],
      "correta": 0,
      "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "No final, o que o rei deve fazer?",
      "opcoes": [
       "Ficar escondido no canto",
       "Ir para o meio ajudar"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5k2/7p/1P6/3K4/8/8 w - - 0 1",
      "pergunta": "No final, avance o peão branco uma casa",
      "solucao": [
       "b4b5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Em que fase estamos?",
     "opcoes": [
      "Abertura",
      "Meio-jogo",
      "Final"
     ],
     "correta": 1,
     "fen": "r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas fases tem uma partida?",
     "opcoes": [
      "2",
      "3",
      "4"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "Em qual fase os peões correm para virar dama?",
     "opcoes": [
      "Abertura",
      "Final"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "8/6kp/8/P7/8/2K5/8/8 w - - 0 1",
     "pergunta": "Corra com o peão branco para virar dama: avance uma casa",
     "solucao": [
      "a5a6"
     ]
    }
   ]
  },
  {
   "id": "2-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "O centro",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Ocupar e controlar as casas centrais (d4, e4, d5, e5) com peões e peças.",
   "atividade": "Partidas com desafio: os 3 primeiros lances de cada aluno precisam mirar o centro.",
   "abertura": "Quem manda no centro, manda no jogo!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "O **centro** são as 4 casas do meio: d4, e4, d5 e e5.",
     "ilustra": "alvo",
     "destaques": [
      {
       "casas": [
        "d4",
        "e4",
        "d5",
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/3N4/8/8/N6K w - - 0 1",
     "texto": "Do centro, o cavalo branco alcança muito mais casas do que no canto!",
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
      },
      {
       "de": "a1",
       "para": "b3",
       "cor": "verde"
      },
      {
       "de": "a1",
       "para": "c2",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Peões no centro: ==e4== e ==d4== são os melhores começos.",
     "setas": [
      {
       "de": "e2",
       "para": "e4",
       "cor": "verde"
      },
      {
       "de": "d2",
       "para": "d4",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Sua vez: jogue o peão branco até ==d4==!",
     "pose": "curioso",
     "interativo": {
      "lance": "d2d4",
      "acerto": "Centro ocupado!"
     }
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "O cavalo branco em f3 também cuida do centro: ele mira e5 e d4.",
     "setas": [
      {
       "de": "f3",
       "para": "e5",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "d4",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/8/3pp3/P6P/8/1PPPPPP1/RNBQKBNR w KQkq d6 0 1",
     "texto": "Peões da beirada não ajudam: aqui as pretas mandam no centro!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "e5",
        "d5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peões e peças mirando o centro desde o primeiro lance!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O centro",
    "itens": [
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa do centro",
      "resposta": [
       "d4",
       "e4",
       "d5",
       "e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é o melhor primeiro lance?",
      "opcoes": [
       "e4",
       "a4",
       "h4"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq d6 0 1",
      "pergunta": "Jogue o peão branco até c4, atacando o centro",
      "solucao": [
       "c2c4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
      "pergunta": "Leve o cavalo branco para f3, mirando o centro",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem manda mais no centro?",
      "opcoes": [
       "As brancas",
       "As pretas"
      ],
      "correta": 0,
      "fen": "rnbqkbnr/1pppppp1/p6p/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque na casa e5, uma das casas do centro",
     "resposta": [
      "e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Jogue o peão branco até d4, atacando o centro",
     "solucao": [
      "d2d4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o centro é importante?",
     "opcoes": [
      "As peças ficam mais fortes no meio",
      "Porque o rei mora lá"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "pergunta": "Capture o peão preto do centro com o peão branco",
     "solucao": [
      "e4d5"
     ]
    }
   ]
  },
  {
   "id": "2-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "Desenvolvendo cavalos e bispos",
   "icone": "🐎",
   "ilustra": "cavalinho",
   "objetivo": "Tirar cavalos e bispos de casa nos primeiros lances, cada peça uma vez, mirando o centro.",
   "atividade": "Corrida do desenvolvimento: ganha ponto quem tirar as 4 peças menores primeiro, sem perder nenhuma.",
   "abertura": "Peças em casa não jogam. Bora desenvolver!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Desenvolver** é tirar as peças de casa para elas entrarem no jogo.",
     "pose": "apresentando",
     "ilustra": "cavalinho"
    },
    {
     "fen": "inicial",
     "texto": "Cavalos e bispos primeiro! São as peças rápidas.",
     "destaques": [
      {
       "casas": [
        "b1",
        "g1",
        "c1",
        "f1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "Um bom jeito: os cavalos saem para f3 e c3.",
     "animacao": [
      "g1f3",
      "b8c6",
      "b1c3"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "O bispo branco sai para uma casa ativa, como c4 ou b5.",
     "setas": [
      {
       "de": "f1",
       "para": "a6",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: desenvolva o bispo branco para ==c4==!",
     "pose": "curioso",
     "interativo": {
      "lance": "f1c4",
      "acerto": "Bispo no jogo!"
     }
    },
    {
     "fen": "r1bqkbnr/ppp2ppp/2n5/3pp3/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Mexer a mesma peça várias vezes é perder tempo: o cavalo branco foi e voltou!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: cavalos e bispos para fora, cada um uma vez, mirando o centro.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Desenvolvendo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
      "pergunta": "Desenvolva o cavalo branco para f3",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Desenvolva o bispo branco para c4",
      "solucao": [
       "f1c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças devemos desenvolver primeiro?",
      "opcoes": [
       "Cavalos e bispos",
       "As torres",
       "A dama"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
      "pergunta": "Desenvolva o cavalo preto para c6, defendendo o peão",
      "solucao": [
       "b8c6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças brancas já saíram de casa?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 2,
      "explicacao": "Os dois cavalos e o bispo de c4.",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "pergunta": "Desenvolva o cavalo branco para c3",
     "solucao": [
      "b1c3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Mexer a mesma peça várias vezes no começo é…",
     "opcoes": [
      "Bom",
      "Perder tempo"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Desenvolva o bispo branco para b5",
     "solucao": [
      "f1b5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual lance desenvolve uma peça?",
     "opcoes": [
      "Cf3",
      "h4",
      "a3"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "Roque cedo e torres ligadas",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Fazer o roque cedo e ligar as torres, para elas jogarem juntas.",
   "atividade": "Partidas com meta: fazer o roque até o 10º lance. Quem não conseguir, explica o motivo.",
   "abertura": "Peças para fora, rei no castelo!",
   "teoria": [
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Peças fora? Hora do **roque**: o rei vai para o castelo!",
     "ilustra": "castelo"
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Rei e torre trocam de lugar num lance só.",
     "animacao": [
      "e1g1"
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Sua vez: faça o roque com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1g1",
      "acerto": "Rei no castelo!"
     }
    },
    {
     "fen": "r4rk1/pppq1ppp/2np1n2/2b1p3/2B1P1b1/2NPBN2/PPPQ1PPP/R4RK1 w - - 0 1",
     "texto": "Torres **ligadas**: sem ninguém no meio, uma protege a outra.",
     "setas": [
      {
       "de": "a1",
       "para": "e1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r4rk1/pppq1ppp/2np1n2/2b1p3/2B1P1b1/2NPBN2/PPPQ1PPP/R4RK1 w - - 0 1",
     "texto": "Sua vez: leve a torre branca de f1 para ==e1==, a coluna do meio.",
     "interativo": {
      "lance": "f1e1",
      "acerto": "Torre no centro!"
     }
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPPKPPP/RNBQ1BNR b kq - 0 1",
     "texto": "Rei passeando no meio do tabuleiro é perigoso. Faça o roque cedo!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: desenvolva, faça o roque e ligue as torres!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Roque e torres",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/ppp2ppp/3bpn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Faça o roque com o rei branco",
      "solucao": [
       "e1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
      "pergunta": "Faça o roque com o rei preto",
      "solucao": [
       "e8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando fazer o roque?",
      "opcoes": [
       "Cedo, nos primeiros lances",
       "Só no final"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "As torres brancas estão ligadas?",
      "opcoes": [
       "Sim",
       "Não, tem peças no meio"
      ],
      "correta": 1,
      "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r3kbnr/pppqpppp/2n5/3p1b2/3P1B2/2N5/PPPQPPPP/R3KBNR w KQkq - 0 1",
      "pergunta": "Faça o roque grande com o rei branco",
      "solucao": [
       "e1c1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "pergunta": "Faça o roque com o rei branco",
     "solucao": [
      "e1g1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Torres ligadas são…",
     "opcoes": [
      "Torres sem peças entre elas",
      "Torres na mesma casa"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 0 1",
     "pergunta": "Faça o roque grande com o rei branco",
     "solucao": [
      "e1c1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei branco está seguro?",
     "opcoes": [
      "Sim, fez o roque",
      "Não, está no meio"
     ],
     "correta": 1,
     "fen": "rnbqkbnr/ppp2ppp/8/3pp3/4P3/8/PPPPKPPP/RNBQ1BNR w kq d6 0 1"
    }
   ]
  },
  {
   "id": "2-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Dama cedo demais? Cuidado!",
   "icone": "👸",
   "ilustra": "coroa",
   "objetivo": "Entender por que a dama não deve sair cedo: ela vira alvo e faz o time perder tempo.",
   "atividade": "Partidas com regra especial: a dama só pode sair depois do 5º lance.",
   "abertura": "A dama é forte demais para ser perdida cedo!",
   "teoria": [
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1",
     "texto": "A dama é a peça mais forte… e justamente por isso não pode ser perdida!",
     "pose": "atencao",
     "ilustra": "coroa"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1",
     "texto": "Saiu cedo? As pretas desenvolvem uma peça e já atacam a dama.",
     "animacao": [
      "g8f6"
     ]
    },
    {
     "fen": "rnbqkb1r/pppp1ppp/5n2/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 0 1",
     "texto": "A dama branca precisa fugir: as brancas perdem tempo, e as pretas ganham um cavalo no jogo.",
     "setas": [
      {
       "de": "f6",
       "para": "h5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkb1r/pppp1ppp/5n2/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 0 1",
     "texto": "Sua vez: salve a dama branca, levando ela para ==f3==.",
     "pose": "curioso",
     "interativo": {
      "lance": "h5f3",
      "acerto": "Salva, mas perdeu tempo."
     }
    },
    {
     "fen": "inicial",
     "texto": "Primeiro os cavalos e os bispos; a dama sai depois, com calma.",
     "pose": "curioso"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama cedo vira alvo. Desenvolva as peças pequenas primeiro!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A dama",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Por que a dama não deve sair cedo?",
      "opcoes": [
       "Ela vira alvo e perde tempo",
       "Ela é fraca"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P1Q1/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1",
      "pergunta": "Ataque a dama branca: jogue o cavalo preto para f6",
      "solucao": [
       "g8f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/ppp1pppp/8/3p4/1n1P4/3Q1N2/PPP1PPPP/RNB1KB1R w KQkq - 0 1",
      "pergunta": "Salve a dama branca do cavalo preto: leve ela para b3",
      "solucao": [
       "d3b3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O que deve sair primeiro?",
      "opcoes": [
       "Os cavalos e os bispos",
       "A dama"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos lances a dama branca já fez?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 2,
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/8/PPPPQPPP/RNB1KBNR b KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pp1ppppp/8/2p4Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1",
     "pergunta": "Ataque a dama branca: jogue o cavalo preto para f6",
     "solucao": [
      "g8f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A dama saiu cedo e foi atacada. Quem ganhou tempo?",
     "opcoes": [
      "Quem atacou a dama",
      "Quem tirou a dama"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é o melhor lance para as brancas aqui?",
     "opcoes": [
      "Cf3",
      "Dh5",
      "Dg4"
     ],
     "correta": 0,
     "explicacao": "Desenvolver o cavalo, atacando o peão.",
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "A dama ficou mais forte no começo ou no meio-jogo?",
     "opcoes": [
      "No meio-jogo, com as outras peças ajudando",
      "No começo, sozinha"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "Por que ele jogou ali?",
   "icone": "🕵️",
   "ilustra": "lupa",
   "objetivo": "Depois de cada lance do adversário, perguntar: o que ele ameaça? E só depois fazer o seu lance.",
   "atividade": "Partidas com a \"pergunta mágica\": antes de jogar, o aluno diz em voz alta o que o outro ameaça.",
   "abertura": "A pergunta mágica do xadrez: por que ele jogou ali?",
   "teoria": [
    {
     "fen": "6k1/8/8/8/1b6/8/8/4R1K1 w - - 0 1",
     "texto": "O adversário jogou. Pergunta mágica: **por que ele jogou ali?**",
     "pose": "pensativo",
     "ilustra": "lupa"
    },
    {
     "fen": "6k1/8/8/8/1b6/8/8/4R1K1 w - - 0 1",
     "texto": "O bispo preto chegou em b4 para atacar a torre branca!",
     "setas": [
      {
       "de": "b4",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/8/8/1b6/8/8/4R1K1 w - - 0 1",
     "texto": "Sua vez: salve a torre branca, levando ela para ==e5==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e1e5",
      "acerto": "Ameaça desfeita!"
     }
    },
    {
     "fen": "6k1/5ppp/1q6/8/8/8/5PPP/6K1 w - - 0 1",
     "texto": "E aqui? A dama preta ameaça ir para ==b1== e dar **xeque-mate**!",
     "pose": "atencao",
     "setas": [
      {
       "de": "b6",
       "para": "b1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/1q6/8/8/8/5PPP/6K1 w - - 0 1",
     "texto": "Sua vez: abra uma janela para o rei branco. Jogue o peão branco até ==h3==.",
     "interativo": {
      "lance": "h2h3",
      "acerto": "Agora o rei tem por onde fugir!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de jogar, pergunte o que ele ameaça. Depois, faça o seu plano!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O que ele ameaça?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O que o cavalo preto ameaça?",
      "opcoes": [
       "Capturar a torre branca",
       "Dar xeque"
      ],
      "correta": 0,
      "fen": "6k1/8/8/8/8/2n5/8/3R2K1 w - - 0 1"
     },
     {
      "tipo": "casa",
      "fen": "6k1/8/q7/8/8/3B4/8/6K1 w - - 0 1",
      "pergunta": "Toque na peça branca que a dama preta ameaça",
      "resposta": [
       "d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5b2/8/8/2R5/8/8/6K1 w - - 0 1",
      "pergunta": "Salve a torre branca do bispo preto: leve ela para c1",
      "solucao": [
       "c4c1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a pergunta mágica?",
      "opcoes": [
       "Por que ele jogou ali?",
       "Quanto tempo falta?"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/4r3/8/2N5/5PPP/6K1 w - - 0 1",
      "pergunta": "Abra uma janela para o rei branco: jogue o peão até g3",
      "solucao": [
       "g2g3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/8/8/8/3n4/5N2/1B6/6K1 w - - 0 1",
     "pergunta": "Toque na peça branca que o cavalo preto ameaça",
     "resposta": [
      "f3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que a torre preta ameaça?",
     "opcoes": [
      "Xeque-mate na primeira fileira",
      "Capturar o cavalo branco"
     ],
     "correta": 0,
     "fen": "r5k1/8/8/2N5/8/8/6PP/7K w - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "1r4k1/8/8/8/3B4/8/6PP/7K w - - 0 1",
     "pergunta": "Abra uma janela para o rei branco: jogue o peão até h3",
     "solucao": [
      "h2h3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois que o adversário joga, o que você faz primeiro?",
     "opcoes": [
      "Procura a ameaça dele",
      "Joga bem rápido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Batalha de Peões e o peão passado",
   "icone": "💂",
   "ilustra": "soldado",
   "objetivo": "Reconhecer o peão passado (nenhum peão adversário consegue pará-lo) e correr com ele para promover.",
   "atividade": "Batalha de Peões: só reis e peões no tabuleiro; vence quem promover primeiro.",
   "abertura": "Hoje os soldadinhos são os heróis!",
   "teoria": [
    {
     "fen": "4k3/pppp4/8/8/8/8/PPPP4/4K3 w - - 0 1",
     "texto": "Hoje tem **Batalha de Peões**: só os peões e os reis jogam!",
     "pose": "apresentando",
     "ilustra": "soldado"
    },
    {
     "fen": "6k1/7p/8/4p3/P3P3/8/8/6K1 w - - 0 1",
     "texto": "Peão **passado**: nenhum peão preto consegue parar o peão branco de a4.",
     "destaques": [
      {
       "casas": [
        "a5",
        "a6",
        "a7",
        "a8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/7p/8/4p3/P3P3/8/8/6K1 w - - 0 1",
     "texto": "Peão passado tem que correr! Cada passo deixa ele mais perto de virar dama.",
     "animacao": [
      "a4a5",
      "h7h6",
      "a5a6"
     ]
    },
    {
     "fen": "6k1/6p1/1P6/8/8/8/8/6K1 w - - 0 1",
     "texto": "Sua vez: avance o peão branco passado!",
     "pose": "curioso",
     "interativo": {
      "lance": "b6b7",
      "acerto": "Quase dama!"
     }
    },
    {
     "fen": "6k1/8/8/3p4/3P4/8/8/6K1 w - - 0 1",
     "texto": "Peões travados, um de frente para o outro, não são passados.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão passado corre para a última fileira e vira dama!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peão passado",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O peão branco de c4 é passado?",
      "opcoes": [
       "Sim",
       "Não, o peão preto de d5 está no caminho"
      ],
      "correta": 1,
      "fen": "6k1/8/8/3p4/2P5/8/8/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão branco de h5 é passado?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 0,
      "fen": "6k1/p7/8/7P/8/8/8/6K1 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/7p/P7/8/8/8/8/1K6 w - - 0 1",
      "pergunta": "Avance o peão branco passado",
      "solucao": [
       "a6a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/2P5/8/8/8/8/8/6K1 w - - 0 1",
      "pergunta": "Promova o peão branco: escolha a dama",
      "solucao": [
       "c7c8q"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Batalha de Peões, quem vence?",
      "opcoes": [
       "Quem promover um peão primeiro",
       "Quem tiver mais peões"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual peão branco é passado?",
     "opcoes": [
      "O de a4",
      "O de e4"
     ],
     "correta": 0,
     "fen": "6k1/5p2/8/4p3/P3P3/8/8/6K1 w - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "7k/6p1/8/1P6/8/8/8/6K1 w - - 0 1",
     "pergunta": "Avance o peão branco passado",
     "solucao": [
      "b5b6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Um peão passado deve…",
     "opcoes": [
      "Correr para promover",
      "Ficar parado"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "7k/4P3/8/8/8/8/8/K7 w - - 0 1",
     "pergunta": "Promova o peão branco: escolha a dama",
     "solucao": [
      "e7e8q"
     ]
    }
   ]
  },
  {
   "id": "2-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "festa",
   "objetivo": "Revisar as fases, o centro, o desenvolvimento, o roque e a pergunta mágica.",
   "atividade": "Torneio do bimestre: 3 rodadas, partidas anotadas.",
   "abertura": "Três regrinhas de abertura e torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Revisão! A abertura tem três regrinhas: centro, desenvolver e roque.",
     "pose": "apresentando",
     "ilustra": "tres"
    },
    {
     "fen": "8/8/4k2p/P7/4K3/8/8/8 w - - 0 1",
     "texto": "**Aula 9, As três fases da partida:** **Final**: sobram poucas peças, e os peões correm para virar dama!",
     "destaques": [
      {
       "casas": [
        "a6",
        "a7",
        "a8"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "7k/8/8/8/3N4/8/8/N6K w - - 0 1",
     "texto": "**Aula 10, O centro:** Do centro, o cavalo branco alcança muito mais casas do que no canto!",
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
      },
      {
       "de": "a1",
       "para": "b3",
       "cor": "verde"
      },
      {
       "de": "a1",
       "para": "c2",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 11, Desenvolvendo cavalos e bispos:** Um bom jeito: os cavalos saem para f3 e c3.",
     "animacao": [
      "g1f3",
      "b8c6",
      "b1c3"
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 12, Roque cedo e torres ligadas:** Rei e torre trocam de lugar num lance só.",
     "animacao": [
      "e1g1"
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1",
     "texto": "**Aula 13, Dama cedo demais? Cuidado!:** Saiu cedo? As pretas desenvolvem uma peça e já atacam a dama.",
     "animacao": [
      "g8f6"
     ]
    },
    {
     "fen": "6k1/8/8/8/1b6/8/8/4R1K1 w - - 0 1",
     "texto": "**Aula 14, Por que ele jogou ali?:** O bispo preto chegou em b4 para atacar a torre branca!",
     "setas": [
      {
       "de": "b4",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/7p/8/4p3/P3P3/8/8/6K1 w - - 0 1",
     "texto": "**Aula 15, Batalha de Peões e o peão passado:** Peão **passado**: nenhum peão preto consegue parar o peão branco de a4.",
     "destaques": [
      {
       "casas": [
        "a5",
        "a6",
        "a7",
        "a8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "1) Peão no centro.",
     "animacao": [
      "d2d4",
      "d7d5"
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "2) Cavalos e bispos para fora.",
     "animacao": [
      "g1f3",
      "g8f6",
      "c1f4",
      "c8f5"
     ]
    },
    {
     "fen": "rn1qkb1r/ppp2ppp/4pn2/3p1b2/3P1B2/3BPN2/PPP2PPP/RN1QK2R b KQkq - 0 1",
     "texto": "3) Roque! E a cada lance: o que ele ameaça?",
     "animacao": [
      "f8d6",
      "e1g1"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Agora, torneio do bimestre. Boa sorte!",
     "pose": "comemorando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é a primeira regrinha da abertura?",
      "opcoes": [
       "Peão no centro",
       "Dama para fora"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq - 0 1",
      "pergunta": "Desenvolva o cavalo branco para f3",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Faça o roque com o rei branco",
      "solucao": [
       "e1g1"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/8/8/8/2n5/4B3/8/6K1 w - - 0 1",
      "pergunta": "Toque na peça branca que o cavalo preto ameaça",
      "resposta": [
       "e3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Em que fase estamos?",
      "opcoes": [
       "Abertura",
       "Meio-jogo",
       "Final"
      ],
      "correta": 2,
      "fen": "8/8/4k1p1/8/1PK5/8/8/8 w - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Antes de jogar, o que perguntar?",
     "opcoes": [
      "O que ele ameaça?",
      "Qual é a cor da casa?"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq - 0 1",
     "pergunta": "Faça o roque com o rei preto",
     "solucao": [
      "e8g8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "pergunta": "Defenda o f7: jogue o peão preto até g6, atacando a dama branca",
     "solucao": [
      "g7g6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Torres ligadas…",
     "opcoes": [
      "Protegem uma à outra",
      "Não podem se mexer"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "O mate do bobo",
   "icone": "🤡",
   "ilustra": "alvo",
   "objetivo": "Conhecer o mate mais rápido do xadrez (2 lances) e nunca cair nele.",
   "atividade": "Em duplas, montem o mate do bobo; depois, partidas sem mexer os peões f e g no começo.",
   "abertura": "O mate mais rápido do mundo!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O mate mais rápido do xadrez tem só **2 lances**: é o mate do bobo!",
     "pose": "surpreso",
     "ilustra": "alvo"
    },
    {
     "fen": "inicial",
     "texto": "As brancas mexem os peões errados e abrem o caminho até o rei.",
     "animacao": [
      "f2f3",
      "e7e5",
      "g2g4"
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 1",
     "texto": "Olha a diagonal aberta até o rei branco!",
     "setas": [
      {
       "de": "d8",
       "para": "h4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 1",
     "texto": "Sua vez: dê xeque-mate com a dama preta em ==h4==!",
     "pose": "curioso",
     "interativo": {
      "lance": "d8h4",
      "acerto": "Mate do bobo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Lição: não mexa os peões f e g na abertura. Eles protegem o rei!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "f2",
        "g2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peões f e g abertos cedo deixam o rei sem defesa. Cuidado!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do bobo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/4p3/8/5PP1/8/PPPPP2P/RNBQKBNR b KQkq g3 0 1",
      "pergunta": "Dê xeque-mate com a dama preta",
      "solucao": [
       "d8h4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppppp2p/5p2/6p1/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "d1h5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peões abrem o caminho para o mate do bobo?",
      "opcoes": [
       "Os peões f e g",
       "Os peões d e e"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Em quantos lances acontece o mate do bobo?",
      "opcoes": [
       "2",
       "5",
       "10"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/4p3/8/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 1",
      "pergunta": "Dê xeque-mate com a dama preta",
      "solucao": [
       "d8h4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/5PP1/8/PPPPP2P/RNBQKBNR b KQkq f3 0 1",
     "pergunta": "Dê xeque-mate com a dama preta",
     "solucao": [
      "d8h4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR w KQkq g6 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "d1h5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Como evitar o mate do bobo?",
     "opcoes": [
      "Não mexer os peões f e g no começo",
      "Tirar a dama cedo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A dama preta pode dar mate em h4?",
     "opcoes": [
      "Sim",
      "Não, o peão branco tapa em g3"
     ],
     "correta": 1,
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5P2/PPPP2PP/RNBQKBNR b KQkq e3 0 1"
    }
   ]
  },
  {
   "id": "2-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "O mate do pastor e a defesa",
   "icone": "🐑",
   "ilustra": "alvo",
   "objetivo": "Reconhecer o ataque da dama e do bispo ao f7 (ou f2) e saber defender.",
   "atividade": "Partidas em que as pretas treinam a defesa: se as brancas tentarem o pastor, as pretas precisam se defender.",
   "abertura": "O pastor ataca a casa mais fraca. Vamos aprender a defender!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O mate do pastor ataca a casa mais fraca das pretas: ==f7==.",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "A dama e o bispo miram juntos no f7.",
     "animacao": [
      "e2e4",
      "e7e5",
      "f1c4",
      "b8c6",
      "d1h5",
      "g8f6"
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "As pretas esqueceram de defender. Sua vez: dê o mate com a dama branca em ==f7==!",
     "pose": "curioso",
     "interativo": {
      "lance": "h5f7",
      "acerto": "Mate do pastor!"
     }
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "Como defender? O peão preto vai para g6 e ainda ataca a dama!",
     "animacao": [
      "g7g6"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "Outra defesa: a dama preta em e7 protege o f7.",
     "animacao": [
      "d8e7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "As brancas também têm uma casa fraca: ==f2==. Cuidado!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "f2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama + bispo no f7 é perigo. Defenda com g6, De7 ou Cf6!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Pastor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "f3f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk1nr/pppp1ppp/8/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
      "pergunta": "Defenda o f7: jogue a dama preta até e7",
      "solucao": [
       "d8e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
      "pergunta": "Defenda o f7: jogue o cavalo preto até f6",
      "solucao": [
       "g8f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a casa mais fraca das pretas no começo?",
      "opcoes": [
       "f7",
       "e5",
       "a7"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças fazem o mate do pastor?",
      "opcoes": [
       "A dama e o bispo",
       "A torre e o cavalo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "f3f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "pergunta": "Defenda o f7: jogue o cavalo preto até f6",
     "solucao": [
      "g8f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é a casa mais fraca das brancas no começo?",
     "opcoes": [
      "f2",
      "e4",
      "h2"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão preto em g6 defende e ainda…",
     "opcoes": [
      "Ataca a dama branca em h5",
      "Dá xeque"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "O mate sufocado",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "objetivo": "Dar o mate do cavalo contra o rei cercado pelas próprias peças (o sonho do cavalo).",
   "atividade": "Montem o mate sufocado no tabuleiro; nas partidas, procurem reis sem casas para fugir.",
   "abertura": "O sonho do cavalo: um mate em que o rei fica sem ar!",
   "teoria": [
    {
     "fen": "6rk/6pp/8/4N3/8/8/8/1K6 w - - 0 1",
     "texto": "O **mate sufocado**: o rei preto está cercado pelas próprias peças!",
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
     "texto": "Só o cavalo consegue dar xeque pulando por cima de todo mundo.",
     "setas": [
      {
       "de": "e5",
       "para": "f7",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6rk/6pp/8/4N3/8/8/8/1K6 w - - 0 1",
     "texto": "Sua vez: dê o mate com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5f7",
      "acerto": "Sufocado!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Dica: um rei sem casas para fugir está em perigo. Procure os xeques de cavalo!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei cercado pelas próprias peças + xeque de cavalo = mate sufocado!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate sufocado",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/3N4/8/8/8/8/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate com o cavalo branco",
      "solucao": [
       "d6f7"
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
      "tipo": "multipla",
      "pergunta": "O que é mate sufocado?",
      "opcoes": [
       "Mate de cavalo com o rei cercado pelas próprias peças",
       "Mate com duas torres"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/8/6N1/8/8/8/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate com o cavalo branco",
      "solucao": [
       "g5f7"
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
      "correta": 1,
      "fen": "6rk/5Npp/8/8/8/8/8/K7 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "kr6/pp6/4N3/8/8/8/8/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com o cavalo branco",
     "solucao": [
      "e6c7"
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
     "pergunta": "Xeque, mate ou afogamento?",
     "opcoes": [
      "Xeque",
      "Xeque-mate",
      "Empate por afogamento"
     ],
     "correta": 0,
     "fen": "6rk/5Np1/8/8/8/8/8/K7 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça dá o mate sufocado?",
     "opcoes": [
      "O cavalo",
      "O bispo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "O mate do corredor",
   "icone": "🚪",
   "ilustra": "escudo",
   "objetivo": "Dar mate na última fileira quando os peões prendem o rei, e se defender abrindo uma janela.",
   "atividade": "Partidas com a regra da janela: cada um precisa abrir uma janela (h3 ou h6) depois do roque.",
   "abertura": "Os peões que protegem o rei também podem prendê-lo!",
   "teoria": [
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "O rei preto está preso no **corredor** pelos próprios peões.",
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
     ]
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "A torre branca entra na última fileira: xeque-mate!",
     "animacao": [
      "d1d8"
     ]
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "Sua vez: dê o mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d8",
      "acerto": "Mate do corredor!"
     }
    },
    {
     "fen": "6k1/5pp1/7p/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "A defesa é abrir uma **janela**: com o peão em h6, o rei preto foge por h7.",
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
     "fen": "inicial",
     "texto": "Dica: depois do roque, quando der tempo, abra uma janela para o seu rei.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei preso na última fileira? Torre ou dama dão o mate do corredor!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do corredor",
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
      "fen": "1k6/ppp5/8/8/8/8/8/4R2K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "e1e8"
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
      "correta": 0,
      "fen": "4R1k1/5pp1/7p/8/8/8/8/6K1 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Como evitar o mate do corredor?",
      "opcoes": [
       "Abrir uma janela para o rei",
       "Juntar mais peões na frente dele"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "fen": "2k5/1ppp4/8/8/7R/8/8/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "h4h8"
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
     "correta": 1,
     "fen": "R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual lance abre uma boa janela para o rei preto em g8?",
     "opcoes": [
      "h6",
      "a6"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "O mate do beijo",
   "icone": "😘",
   "ilustra": "beijo",
   "objetivo": "Dar mate com a dama colada no rei adversário, protegida por outra peça.",
   "atividade": "Caça ao beijo: em duplas, montem posições em que a dama protegida dá mate. Depois, partidas.",
   "abertura": "A dama dá um beijo no rei… e é mate!",
   "teoria": [
    {
     "fen": "6k1/1Q6/6K1/8/8/8/8/8 w - - 0 1",
     "texto": "O **mate do beijo**: a dama encosta no rei, e outra peça protege a dama.",
     "ilustra": "beijo"
    },
    {
     "fen": "6k1/1Q6/6K1/8/8/8/8/8 w - - 0 1",
     "texto": "A dama branca vai para g7, protegida pelo rei branco.",
     "destaques": [
      {
       "casas": [
        "g7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/1Q6/6K1/8/8/8/8/8 w - - 0 1",
     "texto": "Sua vez: dê o beijo, xeque-mate com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "b7g7",
      "acerto": "Beijo de mate!"
     }
    },
    {
     "fen": "5rk1/5pp1/8/8/8/3B3Q/8/K7 w - - 0 1",
     "texto": "O beijo também funciona com o bispo branco protegendo a dama.",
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
     "fen": "inicial",
     "texto": "Resumo: dama encostada no rei e protegida por um amigo = mate do beijo!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do beijo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "5k2/Q7/5K2/8/8/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a7f7"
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
      "tipo": "multipla",
      "pergunta": "No mate do beijo, quem protege a dama?",
      "opcoes": [
       "Outra peça amiga",
       "Ninguém"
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
      "correta": 1,
      "fen": "6k1/6Q1/6K1/8/8/8/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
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
     "fen": "5rk1/5pp1/8/8/8/3Q4/8/1B5K w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "d3h7"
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
     "correta": 1,
     "fen": "4Q1k1/8/6K1/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que a dama sozinha, encostada no rei, não dá mate?",
     "opcoes": [
      "O rei captura a dama",
      "A dama não pode encostar no rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "O rolo compressor: mate com duas torres",
   "icone": "🪜",
   "ilustra": "escada",
   "objetivo": "Dar mate com duas torres, empurrando o rei fileira por fileira até a beirada.",
   "atividade": "Duplas: um joga com rei e duas torres, o outro só com o rei. Troquem de lado a cada mate.",
   "abertura": "Duas torres são um rolo compressor!",
   "teoria": [
    {
     "fen": "8/8/8/3k4/1R6/R7/8/7K w - - 0 1",
     "texto": "Com duas torres, o mate é um **rolo compressor**: uma segura, a outra empurra.",
     "ilustra": "escada"
    },
    {
     "fen": "8/8/8/3k4/1R6/R7/8/7K w - - 0 1",
     "texto": "A torre de b4 segura a fileira 4. A outra dá xeque na fileira de cima.",
     "animacao": [
      "a3a5",
      "d5d6"
     ]
    },
    {
     "fen": "8/8/8/3k4/1R6/R7/8/7K w - - 0 1",
     "texto": "E de novo: as torres se revezam, fileira por fileira, até a beirada.",
     "animacao": [
      "a3a5",
      "d5d6",
      "b4b6",
      "d6d7",
      "a5a7",
      "d7d8"
     ]
    },
    {
     "fen": "3k4/R7/1R6/8/8/8/8/7K w - - 0 1",
     "texto": "Sua vez: dê o último xeque-mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "b6b8",
      "acerto": "O rolo passou!"
     }
    },
    {
     "fen": "8/8/8/3k4/1R6/R7/8/7K w - - 0 1",
     "texto": "Cuidado: se o rei preto chegar perto de uma torre, leve ela para longe, do outro lado.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: uma torre segura, a outra dá xeque. Fileira por fileira até o mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Duas torres",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/1R6/R7/8/8/8/8/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "a6a8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/R7/1R6/8/8/7K w - - 0 1",
      "pergunta": "Faça o rolo compressor até o xeque-mate",
      "solucao": [
       "b4b6",
       "g6g7",
       "a5a7",
       "g7g8",
       "b6b8"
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
      "correta": 1,
      "fen": "3k3R/R7/8/8/8/8/8/7K b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Uma torre segura a fileira e a outra…",
      "opcoes": [
       "Dá xeque na fileira seguinte",
       "Fica parada"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/8/8/8/R7/1R6/3k4 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "a3a1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/R7/8/1R6/8/8/8/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "b5b8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "K7/8/8/8/8/6R1/7R/4k3 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "g3g1"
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
     "correta": 0,
     "fen": "4k2R/8/6R1/8/8/8/8/K7 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O que fazer se o rei preto ataca uma das torres?",
     "opcoes": [
      "Levar a torre para longe, do outro lado",
      "Deixar a torre lá"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "Rei e torre contra rei",
   "icone": "♜",
   "ilustra": "castelo",
   "objetivo": "Dar mate com rei e torre: a caixinha que encolhe e os reis de frente.",
   "atividade": "Duplas: rei e torre contra rei, com 30 lances para dar o mate. Troquem de lado.",
   "abertura": "Só uma torre e o rei já dão mate. Vamos aprender a técnica!",
   "teoria": [
    {
     "fen": "8/8/8/5k2/8/3K4/8/4R3 w - - 0 1",
     "texto": "A torre branca faz uma **caixinha**: o rei preto não pode atravessar a linha dela.",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "f1",
        "f2",
        "f3",
        "f4",
        "f5",
        "f6",
        "f7",
        "f8",
        "g1",
        "g8",
        "h1",
        "h8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/8/5k2/8/3K4/8/4R3 w - - 0 1",
     "texto": "O rei branco chega perto, e a caixinha vai **encolhendo**.",
     "animacao": [
      "d3d4",
      "f5f4",
      "e1e2"
     ]
    },
    {
     "fen": "5k2/8/5K2/8/8/8/8/R7 w - - 0 1",
     "texto": "No fim, os reis ficam **de frente**, e a torre dá xeque na beirada.",
     "destaques": [
      {
       "casas": [
        "f6",
        "f8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "5k2/8/5K2/8/8/8/8/R7 w - - 0 1",
     "texto": "Sua vez: dê o mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a1a8",
      "acerto": "Mate com uma torre só!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: caixinha, rei branco perto, reis de frente e xeque na beirada!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rei e torre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/8/3K4/8/8/8/8/7R w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h1h8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/7R/8/8/8/1K6/8/1k6 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h7h1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/k1K5/8/8/8/7R w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h1a1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na hora do mate com a torre, os reis ficam…",
      "opcoes": [
       "De frente um para o outro",
       "Encostados"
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
      "correta": 1,
      "fen": "4k2R/8/4K3/8/8/8/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/5K1k/8/R7 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "a1h1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/1R6/8/8/8/4K3/8/4k3 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "b7b1"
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
     "correta": 1,
     "fen": "3k3R/8/3K4/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Para que serve a caixinha da torre?",
     "opcoes": [
      "Prender o rei e diminuir o espaço dele",
      "Proteger o rei branco"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Caça ao mate",
   "icone": "🏹",
   "ilustra": "alvo",
   "objetivo": "Revisar os mates do bimestre: bobo, pastor, sufocado, corredor, beijo, duas torres e torre.",
   "atividade": "Caça ao mate em equipes: cada mate encontrado vale uma estrela. Depois, mini-torneio.",
   "abertura": "Hoje é caça ao mate!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje é caça ao mate! Lembra de todos?",
     "pose": "comemorando",
     "ilustra": "alvo"
    },
    {
     "fen": "6rk/6pp/8/4N3/8/8/8/1K6 w - - 0 1",
     "texto": "**Aula 19, O mate sufocado:** O **mate sufocado**: o rei preto está cercado pelas próprias peças!",
     "destaques": [
      {
       "casas": [
        "g8",
        "g7",
        "h7"
       ],
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Aula 20, O mate do corredor:** O rei preto está preso no **corredor** pelos próprios peões.",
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
     "fen": "6k1/1Q6/6K1/8/8/8/8/8 w - - 0 1",
     "texto": "**Aula 21, O mate do beijo:** A dama branca vai para g7, protegida pelo rei branco.",
     "destaques": [
      {
       "casas": [
        "g7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/8/3k4/1R6/R7/8/7K w - - 0 1",
     "texto": "**Aula 22, O rolo compressor: mate com duas torres:** A torre de b4 segura a fileira 4. A outra dá xeque na fileira de cima.",
     "animacao": [
      "a3a5",
      "d5d6"
     ]
    },
    {
     "fen": "8/8/8/5k2/8/3K4/8/4R3 w - - 0 1",
     "texto": "**Aula 23, Rei e torre contra rei:** A torre branca faz uma **caixinha**: o rei preto não pode atravessar a linha dela.",
     "destaques": [
      {
       "casas": [
        "f1",
        "f2",
        "f3",
        "f4",
        "f5",
        "f6",
        "f7",
        "f8",
        "g1",
        "g8",
        "h1",
        "h8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1",
     "texto": "Corredor: os peões pretos prendem o rei.",
     "animacao": [
      "e1e8"
     ]
    },
    {
     "fen": "3N2rk/6pp/8/8/8/8/8/K7 w - - 0 1",
     "texto": "Sufocado: o cavalo branco pula e dá mate.",
     "animacao": [
      "d8f7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Agora, caça ao mate. Valendo estrelinha!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça ao mate",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/1Q6/8/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "b3b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/7N/8/8/8/8/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate com o cavalo branco",
      "solucao": [
       "h6f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/5PP1/8/PPPPP2P/RNBQKBNR b KQkq f3 0 1",
      "pergunta": "Dê xeque-mate com a dama preta",
      "solucao": [
       "d8h4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/R7/1R6/8/8/8/8/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b6b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/3K4/8/8/8/Q7/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a2a8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqk2r/pppp1ppp/5n2/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "h5f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/Q7/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "a3f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4r1k1/8/8/8/8/8/5PPP/6K1 b - - 0 1",
     "pergunta": "Dê xeque-mate com a torre preta",
     "solucao": [
      "e8e1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual mate usa o cavalo contra o rei cercado?",
     "opcoes": [
      "Sufocado",
      "Corredor",
      "Beijo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Ataque duplo",
   "icone": "✌️",
   "ilustra": "garfo",
   "objetivo": "Atacar duas peças de uma vez: o adversário só consegue salvar uma.",
   "atividade": "Partidas com caça ao ataque duplo: quem achar um, levanta a mão e mostra para a turma.",
   "abertura": "Um ataque, dois alvos!",
   "teoria": [
    {
     "fen": "1k6/8/8/6b1/4n3/8/Q1K5/8 w - - 0 1",
     "texto": "**Ataque duplo**: uma peça ataca duas de uma vez!",
     "ilustra": "garfo"
    },
    {
     "fen": "1k6/8/8/6b1/4n3/8/Q1K5/8 w - - 0 1",
     "texto": "A dama branca vai para d5 e ataca o cavalo e o bispo pretos.",
     "animacao": [
      "a2d5"
     ]
    },
    {
     "fen": "1k6/8/8/3Q2b1/4n3/8/2K5/8 b - - 0 1",
     "texto": "As pretas só conseguem salvar uma das duas peças!",
     "setas": [
      {
       "de": "d5",
       "para": "e4",
       "cor": "vermelho"
      },
      {
       "de": "d5",
       "para": "g5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1k6/8/8/6b1/4n3/8/Q1K5/8 w - - 0 1",
     "texto": "Sua vez: faça o ataque duplo com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a2d5",
      "acerto": "Dois alvos!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Os melhores alvos são as peças sem proteção.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: procure uma casa de onde a sua peça ataca duas do adversário!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ataque duplo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/n6b/8/8/8/8/3Q3K w - - 0 1",
      "pergunta": "Faça o ataque duplo com a dama branca",
      "solucao": [
       "d1d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/n6b/8/8/7K/3R4 w - - 0 1",
      "pergunta": "Faça o ataque duplo com a torre branca",
      "solucao": [
       "d1d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Num ataque duplo, quantas peças são atacadas?",
      "opcoes": [
       "Uma",
       "Duas"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "A dama branca está fazendo ataque duplo?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 0,
      "explicacao": "Ela ataca a torre de a7 e o bispo de h8.",
      "fen": "6kb/r7/8/8/3Q4/8/8/7K w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
      "pergunta": "Faça o ataque duplo com o peão branco",
      "solucao": [
       "d4d5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/8/4b3/8/Q7/8/1K2n3 w - - 0 1",
     "pergunta": "Faça o ataque duplo com a dama branca",
     "solucao": [
      "a3e3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/3R4/8/8/1n4b1/8/6K1/8 w - - 0 1",
     "pergunta": "Faça o ataque duplo com a torre branca",
     "solucao": [
      "d7d4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/3n1n2/8/4P3/8/8/7K w - - 0 1",
     "pergunta": "Faça o ataque duplo com o peão branco",
     "solucao": [
      "e4e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é o melhor alvo para um ataque duplo?",
     "opcoes": [
      "Peças sem proteção",
      "Peças bem protegidas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "O garfo do cavalo",
   "icone": "🍴",
   "ilustra": "garfo",
   "objetivo": "Usar o cavalo para atacar duas peças, de preferência com xeque (garfo real: rei e dama).",
   "atividade": "Gincana do garfo: cada garfo de cavalo encontrado nas partidas vale uma estrela.",
   "abertura": "O cavalo é o rei do garfo!",
   "teoria": [
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "O cavalo é o rei do **garfo**: ele ataca em várias direções ao mesmo tempo.",
     "ilustra": "garfo"
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "Em c7, o cavalo branco ataca o rei e a torre pretos!",
     "animacao": [
      "b5c7"
     ]
    },
    {
     "fen": "r3k3/2N5/8/8/8/8/8/7K b - - 0 1",
     "texto": "É xeque: o rei preto precisa fugir, e depois o cavalo captura a torre.",
     "setas": [
      {
       "de": "c7",
       "para": "e8",
       "cor": "vermelho"
      },
      {
       "de": "c7",
       "para": "a8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "Sua vez: faça o garfo com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5c7",
      "acerto": "Garfo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Garfo **real**: o cavalo ataca o rei e a dama. É o garfo mais forte!",
     "pose": "surpreso"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: procure casas de onde o cavalo ataca duas peças, de preferência com xeque!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfo do cavalo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "2q3k1/8/8/3N4/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "d5e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k3r/8/8/6N1/8/8/K7 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "g4f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/6r1/3N4/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "d5e7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Garfo real é quando o cavalo ataca…",
      "opcoes": [
       "O rei e a dama",
       "Dois peões"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k3q2/8/8/2N5/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "c5d7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/3q4/8/8/2N5/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "c4b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2r5/8/6k1/3N4/8/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "d5e7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o garfo com xeque é tão forte?",
     "opcoes": [
      "O adversário precisa salvar o rei primeiro",
      "Porque o cavalo vale mais"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "7r/8/3k4/6N1/8/8/8/K7 w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "g5f7"
     ]
    }
   ]
  },
  {
   "id": "2-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Garfo de peão e de dama",
   "icone": "🍽️",
   "ilustra": "garfo",
   "objetivo": "Ver que outras peças também fazem garfo: o peão (duas casas na diagonal) e a dama (com xeque).",
   "atividade": "Partidas com desafio: tentar fazer um garfo com uma peça que não seja o cavalo.",
   "abertura": "Não é só o cavalo: até o peão garfa!",
   "teoria": [
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "Até o **peão** pode fazer garfo! Ele ataca duas casas na diagonal.",
     "ilustra": "garfo"
    },
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "O peão branco avança e ataca os dois cavalos pretos.",
     "animacao": [
      "d4d5"
     ]
    },
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "Sua vez: faça o garfo com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d5",
      "acerto": "Garfo de peão!"
     }
    },
    {
     "fen": "r5k1/8/8/8/8/8/8/3Q3K w - - 0 1",
     "texto": "A dama branca também garfa: xeque no rei e ataque na torre!",
     "animacao": [
      "d1d5"
     ]
    },
    {
     "fen": "r5k1/8/8/8/8/8/8/3Q3K w - - 0 1",
     "texto": "Sua vez: faça o garfo com a dama branca!",
     "interativo": {
      "lance": "d1d5",
      "acerto": "Garfo de dama!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão, dama, torre, bispo e até o rei podem fazer garfo. Fique de olho!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/1k6/8/8/2n1n3/8/3P4/K7 w - - 0 1",
      "pergunta": "Faça o garfo com o peão branco",
      "solucao": [
       "d2d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/8/4b1n1/8/4K3/5P2/8 w - - 0 1",
      "pergunta": "Faça o garfo com o peão branco",
      "solucao": [
       "f2f4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/8/8/b7/2Q5/8/5K2 w - - 0 1",
      "pergunta": "Faça o garfo com a dama branca",
      "solucao": [
       "c3a5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças podem fazer garfo?",
      "opcoes": [
       "Todas, até o peão e o rei",
       "Só o cavalo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão branco está fazendo garfo?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 0,
      "explicacao": "Ele ataca o cavalo de d6 e o bispo de f6.",
      "fen": "7k/8/3n1b2/4P3/8/8/8/7K b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/n1n5/8/1P6/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o peão branco",
     "solucao": [
      "b4b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/7k/2b5/4Q3/8/8/5K2/8 w - - 0 1",
     "pergunta": "Faça o garfo com a dama branca",
     "solucao": [
      "e5c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No garfo de peão, o peão ataca…",
     "opcoes": [
      "Duas casas na diagonal da frente",
      "Duas casas para trás"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O garfo da dama fica mais forte quando…",
     "opcoes": [
      "Um dos alvos é o rei (xeque)",
      "A dama fica parada"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Defesa contra o garfo",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Ver o garfo antes que aconteça e se defender: proteger a casa ou tirar as peças do lugar.",
   "atividade": "Partidas com a pergunta mágica: \"onde o cavalo dele pode garfar?\" antes de cada lance.",
   "abertura": "Quem conhece o garfo também sabe se defender dele!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quem conhece o garfo também sabe se **defender** dele!",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "6k1/8/8/8/1n6/8/8/R3K3 w - - 0 1",
     "texto": "O cavalo preto ameaça um garfo em c2: xeque no rei e ataque na torre!",
     "setas": [
      {
       "de": "b4",
       "para": "c2",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/8/8/1n6/8/8/R3K3 w - - 0 1",
     "texto": "Defesa 1: proteja a casa. Leve o rei branco para ==d1==, de olho em c2.",
     "pose": "curioso",
     "interativo": {
      "lance": "e1d1",
      "acerto": "Casa protegida!"
     }
    },
    {
     "fen": "6k1/8/8/8/1n6/8/8/R3K3 w - - 0 1",
     "texto": "Defesa 2: tire uma das peças do lugar. A torre branca sai de a1, e o garfo não pega mais nada.",
     "animacao": [
      "a1a4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: veja onde o cavalo dele pode pular. Proteja a casa ou tire as peças de lá!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Defesa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/3n4/8/8/R3K3 w - - 0 1",
      "pergunta": "Proteja a casa c2: leve o rei branco para d1",
      "solucao": [
       "e1d1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/7k/8/5n2/8/1Q6/4K3 w - - 0 1",
      "pergunta": "Proteja a casa d3: leve a dama branca para d2",
      "solucao": [
       "b2d2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra um garfo, o melhor é…",
      "opcoes": [
       "Ver antes e proteger a casa",
       "Esperar o garfo acontecer"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a ameaça do cavalo preto?",
      "opcoes": [
       "Garfo no rei e na torre brancos",
       "Nenhuma"
      ],
      "correta": 0,
      "explicacao": "Em c2, o cavalo ataca o rei de e1 e a torre de a1.",
      "fen": "6k1/8/8/8/8/4n3/8/R3K3 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/8/6n1/8/8/3R1R1K w - - 0 1",
      "pergunta": "Proteja a casa e3: leve a torre branca de d1 para d3",
      "solucao": [
       "d1d3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/5n2/8/8/2R1R1K1 w - - 0 1",
     "pergunta": "Proteja a casa d3: leve a torre branca de c1 para c3",
     "solucao": [
      "c1c3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que fazer quando o adversário ameaça um garfo?",
     "opcoes": [
      "Proteger a casa ou tirar as peças do lugar",
      "Nada"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "2k3r1/8/8/5N2/8/8/8/7K b - - 0 1",
     "pergunta": "Tire a torre preta da casa do garfo: leve ela para h8",
     "solucao": [
      "g8h8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Ver o garfo antes fica mais fácil quando você…",
     "opcoes": [
      "Olha para onde o cavalo dele pode pular",
      "Joga bem rápido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "O mate em 1 escondido",
   "icone": "🔍",
   "ilustra": "lupa",
   "objetivo": "Antes de cada lance, procurar todos os xeques: pode haver um mate em 1 escondido.",
   "atividade": "Partidas com a regra do detetive: antes de jogar, o aluno aponta todos os xeques que tem.",
   "abertura": "Detetives do mate: procurem os xeques!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Regra de ouro: antes de jogar, procure **todos os xeques**. Pode ter um mate escondido!",
     "pose": "pensativo",
     "ilustra": "lupa"
    },
    {
     "fen": "7k/6pp/8/4N3/8/8/8/3R2K1 w - - 0 1",
     "texto": "Aqui as brancas têm dois xeques. Qual deles é mate?",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "vermelho"
      },
      {
       "de": "e5",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/6pp/8/4N3/8/8/8/3R2K1 w - - 0 1",
     "texto": "Sua vez: dê o xeque-mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d8",
      "acerto": "Achou o mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Primeiro procure xeques, depois capturas, depois ameaças. Nessa ordem!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: todo lance começa com a pergunta: \"tenho um xeque? É mate?\"",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate em 1",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/1Q6/8/2R4K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "c1c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6rk/6pp/8/6N1/8/8/8/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com o cavalo branco",
      "solucao": [
       "g5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/3Q4 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/1K6/8/8/8/8/4R3 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "e1e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "g1g7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/8/4Q3/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "e2e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "kr2N3/pp6/8/8/8/8/8/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com o cavalo branco",
     "solucao": [
      "e8c7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/7R/1K6/8/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "h7h8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de jogar, o que procurar primeiro?",
     "opcoes": [
      "Os xeques",
      "Os lances de peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Caça às táticas",
   "icone": "🏹",
   "ilustra": "alvo",
   "objetivo": "Revisar ataque duplo, garfos (cavalo, peão e dama) e o mate em 1.",
   "atividade": "Caça às táticas em equipes: cada garfo, ataque duplo ou mate encontrado vale uma estrela.",
   "abertura": "Hoje vamos caçar garfos e mates!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Caça às táticas! Garfos, ataques duplos e mates escondidos.",
     "pose": "comemorando",
     "ilustra": "alvo"
    },
    {
     "fen": "1k6/8/8/6b1/4n3/8/Q1K5/8 w - - 0 1",
     "texto": "**Aula 25, Ataque duplo:** A dama branca vai para d5 e ataca o cavalo e o bispo pretos.",
     "animacao": [
      "a2d5"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "**Aula 26, O garfo do cavalo:** Em c7, o cavalo branco ataca o rei e a torre pretos!",
     "animacao": [
      "b5c7"
     ]
    },
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "**Aula 27, Garfo de peão e de dama:** O peão branco avança e ataca os dois cavalos pretos.",
     "animacao": [
      "d4d5"
     ]
    },
    {
     "fen": "6k1/8/8/8/1n6/8/8/R3K3 w - - 0 1",
     "texto": "**Aula 28, Defesa contra o garfo:** O cavalo preto ameaça um garfo em c2: xeque no rei e ataque na torre!",
     "setas": [
      {
       "de": "b4",
       "para": "c2",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/6pp/8/4N3/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Aula 29, O mate em 1 escondido:** Aqui as brancas têm dois xeques. Qual deles é mate?",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "vermelho"
      },
      {
       "de": "e5",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r3k3/8/8/3N4/8/8/8/7K w - - 0 1",
     "texto": "Garfo de cavalo: xeque no rei e ataque na torre.",
     "animacao": [
      "d5c7"
     ]
    },
    {
     "fen": "7k/8/5n1n/8/6P1/8/8/7K w - - 0 1",
     "texto": "Garfo de peão: um passo e dois cavalos atacados.",
     "animacao": [
      "g4g5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Agora é caça às táticas. Valendo estrelinha!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça às táticas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4q1k1/8/8/3N4/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "d5f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/n1n5/8/1P6/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o peão branco",
      "solucao": [
       "b3b4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/3R4/7K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "d2d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k4/8/2Q5/8/1b5K/8/8 w - - 0 1",
      "pergunta": "Faça o garfo com a dama branca",
      "solucao": [
       "c5b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual tática ataca duas peças de uma vez?",
      "opcoes": [
       "Ataque duplo",
       "Roque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/3r3k/8/8/4N3/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "e4f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/8/2Q5/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "c2c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/2n1n3/8/3P4/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o peão branco",
     "solucao": [
      "d3d4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de jogar, procure primeiro…",
     "opcoes": [
      "Xeques, capturas e ameaças",
      "Só lances de peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "2-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano",
   "icone": "⭐",
   "ilustra": "festa",
   "objetivo": "Revisar o 2º ano: segurança das peças, abertura, mates e garfos.",
   "atividade": "Gincana de revisão em equipes, com uma estação para cada tema do ano.",
   "abertura": "Quatro paradas para lembrar tudo do ano!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Revisão do 2º ano! Vamos lembrar tudo em quatro paradas.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 3, Anotação: escrevendo a partida:** Peça: letra + casa. O cavalo vai para f3: escrevemos **Cf3**.",
     "animacao": [
      "g1f3"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "7k/8/8/8/3N4/8/8/N6K w - - 0 1",
     "texto": "**Aula 10, O centro:** Do centro, o cavalo branco alcança muito mais casas do que no canto!",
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
      },
      {
       "de": "a1",
       "para": "b3",
       "cor": "verde"
      },
      {
       "de": "a1",
       "para": "c2",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/8/8/8/1b6/8/8/4R1K1 w - - 0 1",
     "texto": "**Aula 14, Por que ele jogou ali?:** O bispo preto chegou em b4 para atacar a torre branca!",
     "setas": [
      {
       "de": "b4",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "**Aula 18, O mate do pastor e a defesa:** Como defender? O peão preto vai para g6 e ainda ataca a dama!",
     "animacao": [
      "g7g6"
     ]
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "**Aula 26, O garfo do cavalo:** Em c7, o cavalo branco ataca o rei e a torre pretos!",
     "animacao": [
      "b5c7"
     ]
    },
    {
     "fen": "6k1/8/8/8/1n6/8/8/R3K3 w - - 0 1",
     "texto": "**Aula 28, Defesa contra o garfo:** O cavalo preto ameaça um garfo em c2: xeque no rei e ataque na torre!",
     "setas": [
      {
       "de": "b4",
       "para": "c2",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/5n2/8/8/8/1B6/6K1 w - - 0 1",
     "texto": "Parada 1: peça pendurada é presente!",
     "setas": [
      {
       "de": "b2",
       "para": "f6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Parada 2: centro, desenvolvimento e roque.",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5",
      "e1g1"
     ]
    },
    {
     "fen": "6k1/5ppp/8/8/8/3R4/8/7K w - - 0 1",
     "texto": "Parada 3: os mates, como o do corredor.",
     "animacao": [
      "d3d8"
     ]
    },
    {
     "fen": "4q1k1/3N4/8/8/8/8/8/7K w - - 0 1",
     "texto": "Parada 4: as táticas, como o garfo do cavalo.",
     "animacao": [
      "d7f6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Agora é com vocês: gincana de revisão!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão do ano",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/2n5/8/8/8/8/2R3K1 w - - 0 1",
      "pergunta": "Capture o cavalo preto pendurado com a torre branca",
      "solucao": [
       "c1c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Desenvolva o bispo branco para b5",
      "solucao": [
       "f1b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/8/8/8/8/1R5K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b1b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k3q1/8/8/5N2/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "f5e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/3pP3/8/8/8/6K1 w - d6 0 1",
      "pergunta": "Capture en passant com o peão branco",
      "solucao": [
       "e5d6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/8/4n1n1/8/5P2/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o peão branco",
     "solucao": [
      "f3f4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "kr6/pp6/8/1N6/8/8/8/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com o cavalo branco",
     "solucao": [
      "b5c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "2 atacantes contra 1 defensor:",
     "opcoes": [
      "Pode capturar",
      "Melhor não capturar"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/4R3/8/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "e3e8"
     ]
    }
   ]
  },
  {
   "id": "2-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "festa",
   "objetivo": "Jogar o torneio de encerramento com tudo o que aprendemos: anotar, cumprimentar e procurar táticas.",
   "atividade": "Torneio de encerramento (sistema suíço, 3 ou 4 rodadas) e entrega das conquistas do ano.",
   "abertura": "Último dia: torneio de encerramento!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Último dia: torneio de encerramento!",
     "pose": "comemorando",
     "ilustra": "festa"
    },
    {
     "fen": "6k1/5ppp/3b4/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Aula 5, Peças penduradas:** O bispo preto está sozinho, e a torre branca ataca ele.",
     "setas": [
      {
       "de": "d1",
       "para": "d6",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 12, Roque cedo e torres ligadas:** Rei e torre trocam de lugar num lance só.",
     "animacao": [
      "e1g1"
     ]
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
     "texto": "**Aula 20, O mate do corredor:** O rei preto está preso no **corredor** pelos próprios peões.",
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
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "**Aula 27, Garfo de peão e de dama:** O peão branco avança e ataca os dois cavalos pretos.",
     "animacao": [
      "d4d5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Regras do torneio: cumprimente, anote os lances, e peça tocada é peça jogada.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Na dúvida, levante a mão e chame o árbitro: o professor!"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte e parabéns pelo ano!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Peça tocada é…",
      "opcoes": [
       "Peça jogada",
       "Peça esquecida"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "No começo e no fim da partida, a gente…",
      "opcoes": [
       "Cumprimenta o adversário",
       "Vai embora"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Como se anota \"o bispo captura em f7, com xeque\"?",
      "opcoes": [
       "Bxf7+",
       "Bf7#",
       "f7B"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/2R5/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "c2c8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "h5f7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando o rei afogado não tem lance, o jogo…",
     "opcoes": [
      "Empata",
      "Termina com vitória"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "6rk/6pp/8/4N3/8/8/8/7K w - - 0 1",
     "pergunta": "Dê xeque-mate com o cavalo branco",
     "solucao": [
      "e5f7"
     ]
    }
   ]
  }
 ]
};
