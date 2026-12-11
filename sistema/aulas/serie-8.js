// Gerado por ferramentas/gera-aulas.js 8 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['8'] = {
 "serie": "8",
 "nome": "8º ano",
 "idade": "13 e 14 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano dos finais: oposição, casas-chave, rei ativo, passado afastado, ruptura e corrida de peões no 1º bimestre; os finais de torre (corte do rei, Lucena, Philidor, torre ativa, Tarrasch e táticas) no 2º; peças menores e dama (bispo de cor errada, cavalo contra peão, bispos de cores opostas, dama contra peão, mate de dois bispos, fortalezas) no 3º; técnica e estudos famosos (trocar quando está na frente, zugzwang, triangulação, Réti e Saavedra) no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas), muitas vezes começando de uma posição de final.",
 "bimestres": [
  "Revisão e finais de peões",
  "Finais de torre",
  "Peças menores e dama nos finais",
  "Técnica e estudos famosos"
 ],
 "aulas": [
  {
   "id": "8-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: mates, regras e finais",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) os mates básicos, o afogamento, a oposição e as casas-chave.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Primeiro, cada um dá o mate de dama e o de torre no outro; depois, partida livre.",
   "abertura": "Bem-vindos ao 8º ano! Este é o ano dos finais. Antes, a gente relembra o básico.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 8º ano: o ano dos **finais**, a parte da partida em que sobram poucas peças e cada lance conta! Antes, vamos relembrar.",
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
     "fen": "3k4/8/8/8/4P3/3K4/8/8 w - - 0 1",
     "texto": "Um gostinho do ano: o peão branco de e4 tem três **casas-chave**, d6, e6 e f6. Se o rei branco pisar numa delas, o peão vira dama.",
     "destaques": [
      {
       "casas": [
        "d6",
        "e6",
        "f6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Neste ano: finais de peões mais difíceis, os finais de torre (Lucena e Philidor), as peças menores e os estudos famosos.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/3Q4/5K2/8/8/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d7g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/3K4/8/8/8/R7/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a2a8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k4/8/8/3KP3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "d4d5"
      ],
      "dica": "Ponha o rei branco na frente do rei preto, com uma casa entre eles."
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
      "fen": "7k/5K2/6Q1/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Oposição é quando…",
      "opcoes": [
       "Os reis ficam frente a frente com uma casa entre eles, e quem joga precisa ceder",
       "Os reis ficam lado a lado"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/2Q5/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "c2c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/3k4/8/8/4PK2/8/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "f4f5"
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
     "pergunta": "No final, com poucas peças, o rei…",
     "opcoes": [
      "Vira uma peça forte: vai para o centro e ajuda",
      "Deve ficar escondido no canto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Oposição e casas-chave",
   "icone": "🧍",
   "ilustra": "aperto",
   "objetivo": "Usar a oposição (de perto e de longe) e as casas-chave para vencer o final de rei e peão contra rei.",
   "atividade": "Rei e peão contra rei, em duplas: um tenta promover, o outro tenta empatar. Comecem com o peão branco em e4, o rei branco em e3 e o rei preto em e6; depois troquem de lado.",
   "abertura": "Quem tem que jogar perde! Vamos entender por quê.",
   "teoria": [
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
     "fen": "8/8/3k4/8/8/8/3K3P/8 w - - 0 1",
     "texto": "A oposição também vale **de longe**: na mesma coluna, com 3 casas entre os reis, quem joga também precisa ceder.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d3",
        "d4",
        "d5"
       ],
       "cor": "amarelo"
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
     "texto": "Resumo: leve o rei branco para uma **casa-chave**. Para chegar lá, **tome a oposição**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Oposição",
    "itens": [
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
     },
     {
      "tipo": "multipla",
      "pergunta": "Rei branco em e5, rei preto em e7, e as brancas jogam. Quem tem a oposição?",
      "opcoes": [
       "As pretas",
       "As brancas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/5k2/8/8/2K1P3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "c4d5"
      ]
     }
    ]
   },
   "avaliacao": [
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
     "tipo": "casa",
     "fen": "7k/8/8/3P4/8/8/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa-chave do peão branco",
     "resposta": [
      "c6",
      "d6",
      "e6",
      "c7",
      "d7",
      "e7"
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
   "id": "8-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "O rei ativo: atacar os peões",
   "icone": "🤴",
   "ilustra": "coroa",
   "objetivo": "Centralizar o rei no final e usá-lo para atacar os peões fracos do adversário.",
   "atividade": "Partidas a partir de um final de peões: cada lado com o rei em g1/g8 e peões em a, b e f. Quem centralizar o rei primeiro costuma ganhar um peão.",
   "abertura": "No final, o rei sai da toca e vira um guerreiro!",
   "teoria": [
    {
     "fen": "6k1/pp3p2/8/8/8/8/PP3P2/6K1 w - - 0 1",
     "texto": "No final, sem damas, o rei não corre perigo de mate. Então ele vai para o **centro**, onde alcança os dois lados.",
     "pose": "apresentando",
     "ilustra": "coroa",
     "destaques": [
      {
       "casas": [
        "d4",
        "e4",
        "d5",
        "e5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/6k1/2p4p/4K3/8/P7/8/8 w - - 0 1",
     "texto": "Um rei ativo ataca os peões que ninguém defende. O rei branco de e5 já mira o peão preto de c6… e o de h6 está longe dele.",
     "setas": [
      {
       "de": "e5",
       "para": "d6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/6k1/2p4p/4K3/8/P7/8/8 w - - 0 1",
     "texto": "O rei branco caminha até o peão preto e o come: Rd6 e Rxc6.",
     "animacao": [
      "e5d6",
      "g7g6",
      "d6c6"
     ]
    },
    {
     "fen": "7k/8/4p1p1/P2K4/8/8/8/8 w - - 0 1",
     "texto": "Sua vez: capture o peão preto com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d5e6",
      "acerto": "Peão ganho! O rei ativo faz a diferença."
     }
    },
    {
     "fen": "inicial",
     "texto": "Antes de atacar, conte: o rei preto consegue defender o peão a tempo? Se não, vá buscá-lo.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, **centralize o rei** e use-o para **atacar os peões** fracos.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rei ativo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/6p1/P1p5/3K4/8/8/8 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "d4c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/p7/5p1P/4K3/8/8/8 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "e4f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No final, onde o rei fica melhor?",
      "opcoes": [
       "No centro do tabuleiro",
       "No canto, atrás dos peões"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/2p5/4pK1P/8/8/8/8 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "f5e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que o rei pode sair no final?",
      "opcoes": [
       "Com poucas peças, quase não há perigo de mate",
       "Porque ele anda duas casas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/6p1/Pp6/2K5/8/8/8 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "c4b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/8/2p5/6pP/5K2/8/8/8 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "f4g5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Rei branco no centro, rei preto no canto. Quem costuma ganhar o final de peões?",
     "opcoes": [
      "Quem tem o rei no centro",
      "Quem tem o rei no canto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "O peão passado afastado",
   "icone": "🎈",
   "ilustra": "foguete",
   "objetivo": "Usar o peão passado longe dos outros para desviar o rei adversário e ganhar os peões do outro lado.",
   "atividade": "Partidas a partir de um final com um peão a mais numa ala: brancas com peões em a, g e h; pretas com g e h. As brancas tentam usar o peão de a como isca.",
   "abertura": "Um peão longe de tudo vale ouro: ele é uma isca!",
   "teoria": [
    {
     "fen": "8/8/3k2p1/7p/P2K3P/6P1/8/8 w - - 0 1",
     "texto": "O peão branco de a4 é um **peão passado afastado**: longe dos outros peões e sem peão preto para pará-lo.",
     "pose": "apresentando",
     "ilustra": "foguete",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/3k2p1/7p/P2K3P/6P1/8/8 w - - 0 1",
     "texto": "Ele avança. O rei preto tem que correr para pará-lo…",
     "animacao": [
      "a4a5",
      "d6c6",
      "a5a6",
      "c6b6",
      "a6a7",
      "b6a7"
     ]
    },
    {
     "fen": "8/8/1k4p1/7p/3K3P/6P1/8/8 w - - 0 1",
     "texto": "…e o rei branco, livre, vai comer os peões pretos do outro lado: g6 e h5.",
     "setas": [
      {
       "de": "d4",
       "para": "e5",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "g6",
        "h5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O peão afastado é uma **isca**: ele vale um peão, mas puxa o rei adversário para longe.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: com um peão passado afastado, **avance-o para desviar o rei** e ataque do outro lado.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O peão afastado",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Peão passado afastado é…",
      "opcoes": [
       "Um peão passado longe dos outros peões",
       "Um peão que ainda não andou"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/7p/4k1p1/8/1P2K3/6PP/8/8 w - - 0 1",
      "pergunta": "Avance o peão passado afastado das brancas",
      "solucao": [
       "b4b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para que serve o peão passado afastado?",
      "opcoes": [
       "Para desviar o rei adversário",
       "Para proteger o próprio rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/p1K3p1/P5P1/8/8/8/8 w - - 0 1",
      "pergunta": "Leve o rei branco para b6, atacando o peão preto de a6",
      "solucao": [
       "c6b6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/5pp1/8/3k4/8/P2K4/5PP1/8 w - - 0 1",
     "pergunta": "Avance o peão passado afastado das brancas",
     "solucao": [
      "a3a4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei preto foi pegar o peão de a. O que o rei branco faz?",
     "opcoes": [
      "Vai comer os peões do outro lado",
      "Vai proteger o peão de a"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "1k6/8/7p/2p2K1P/2P5/8/8/8 w - - 0 1",
     "pergunta": "Leve o rei branco para g6, atacando o peão preto de h6",
     "solucao": [
      "f5g6"
     ]
    }
   ]
  },
  {
   "id": "8-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "Ruptura: três peões contra três",
   "icone": "💥",
   "ilustra": "raio",
   "objetivo": "Conhecer a ruptura de peões: sacrificar peões para abrir caminho a um deles até a promoção.",
   "atividade": "Cada dupla monta a posição da ruptura (peões em a5, b5, c5 contra a7, b7, c7, reis em g1 e g8) e joga duas vezes, trocando de cor.",
   "abertura": "Três peões contra três, e um deles passa! Como?",
   "teoria": [
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "Três peões brancos contra três peões pretos, os reis longe. Parece bloqueado… mas as brancas jogam e vencem!",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "A **ruptura**: b6! Se axb6, então c6; se cxb6, então a6. Um peão branco passa.",
     "animacao": [
      "b5b6",
      "a7b6",
      "c5c6",
      "b7c6",
      "a5a6"
     ]
    },
    {
     "fen": "6k1/2p5/Ppp5/8/8/8/8/6K1 b - - 0 1",
     "texto": "Agora ninguém para o peão branco de a6: ele vai virar dama.",
     "setas": [
      {
       "de": "a6",
       "para": "a7",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "Sua vez: faça a ruptura!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5b6",
      "acerto": "Ruptura! Um peão branco vai passar."
     }
    },
    {
     "fen": "inicial",
     "texto": "Antes de romper, confira: os reis estão longe? Se o rei adversário chegar a tempo, a ruptura falha.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na ruptura, **sacrifique peões** para abrir caminho a um deles. O peão do meio vai primeiro.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ruptura",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance?",
      "solucao": [
       "b5b6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na ruptura de três contra três, qual peão avança primeiro?",
      "opcoes": [
       "O do meio",
       "O da ponta"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "k7/5ppp/8/5PPP/8/8/8/K7 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance?",
      "solucao": [
       "g5g6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A ruptura funciona melhor quando…",
      "opcoes": [
       "Os reis estão longe dos peões",
       "O rei adversário está do lado"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/ppp4k/8/PPP5/8/8/7K/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance?",
     "solucao": [
      "b5b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/1k3ppp/8/5PPP/8/8/1K6/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance?",
     "solucao": [
      "g5g6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na ruptura, as brancas…",
     "opcoes": [
      "Sacrificam peões para um deles passar",
      "Trocam todos os peões"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "Corrida de peões: quem chega primeiro",
   "icone": "🏁",
   "ilustra": "corrida",
   "objetivo": "Contar os lances numa corrida de peões e saber quando a dama nova dá xeque ou ataca a outra.",
   "atividade": "Corridas em duplas: cada um com um peão passado longe do rei adversário. Antes de mexer, cada um conta em voz alta quantos lances faltam para promover.",
   "abertura": "Dois peões correndo para virar dama. Quem ganha?",
   "teoria": [
    {
     "fen": "8/8/8/5P2/1p6/8/8/k5K1 w - - 0 1",
     "texto": "Corrida: o peão branco de f5 e o peão preto de b4 correm para promover. As brancas jogam.",
     "pose": "apresentando",
     "ilustra": "corrida",
     "setas": [
      {
       "de": "f5",
       "para": "f6",
       "cor": "amarelo"
      },
      {
       "de": "b4",
       "para": "b3",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/8/5P2/1p6/8/8/k5K1 w - - 0 1",
     "texto": "Conte: o peão branco precisa de 3 lances, o preto também. Quem joga primeiro promove primeiro.",
     "animacao": [
      "f5f6",
      "b4b3",
      "f6f7",
      "b3b2",
      "f7f8q"
     ]
    },
    {
     "fen": "6k1/P7/8/8/8/8/2p5/7K w - - 0 1",
     "texto": "Às vezes, a dama nova chega com **xeque** ou ataca a dama do adversário. Aqui, a8=D e o peão preto de c2 ainda não promoveu.",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/8/8/P4k2/7p/8/7K w - - 0 1",
     "texto": "Lembre a **regra do quadrado**: o rei preto de f4 está fora do quadrado do peão branco de a4? Então o peão corre sozinho.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a4",
        "a8",
        "e8",
        "e4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Antes de correr, conte os lances dos dois peões. E veja onde a dama nova vai aparecer.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: numa corrida, **conte os lances**. Promover com xeque ganha um tempo precioso.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Corrida",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Peão branco em f5 e peão preto em b4, as brancas jogam. Quem promove primeiro?",
      "opcoes": [
       "As brancas",
       "As pretas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6P1/8/8/1p6/7K/k7 w - - 0 1",
      "pergunta": "Corra: avance o peão branco",
      "solucao": [
       "g6g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que promover com xeque é bom?",
      "opcoes": [
       "O adversário perde um lance para sair do xeque",
       "Porque a dama fica mais forte"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k6/6P1/8/8/8/2p4K/8/8 w - - 0 1",
      "pergunta": "Promova o peão branco a dama",
      "solucao": [
       "g7g8q"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/7P/8/1p6/8/k7/7K w - - 0 1",
     "pergunta": "Corra: avance o peão branco",
     "solucao": [
      "h6h7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Peão branco em h6 e peão preto em c4, as pretas jogam. Quem promove primeiro?",
     "opcoes": [
      "As pretas",
      "As brancas"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A regra do quadrado diz se…",
     "opcoes": [
      "O rei alcança o peão a tempo",
      "O peão pode andar duas casas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Dama contra dama: o espeto",
   "icone": "🍢",
   "ilustra": "alfinete",
   "objetivo": "Depois da corrida de peões, ganhar a dama do adversário com um espeto ou com um xeque que ataca as duas peças.",
   "atividade": "Partidas de rei e dama contra rei e dama, começando com as damas longe uma da outra. Quem achar um espeto ganha a partida.",
   "abertura": "As duas viraram dama. E agora? Atenção ao espeto!",
   "teoria": [
    {
     "fen": "8/7q/8/1Q6/4k3/8/K7/8 w - - 0 1",
     "texto": "Depois da corrida, as duas damas estão no tabuleiro. O rei preto de e4 e a dama preta de h7 estão na mesma diagonal. Perigo para as pretas!",
     "pose": "apresentando",
     "ilustra": "alfinete"
    },
    {
     "fen": "8/7q/8/1Q6/4k3/8/K7/8 w - - 0 1",
     "texto": "O **espeto**: a dama branca dá xeque, o rei preto sai… e a dama preta fica sem defesa.",
     "animacao": [
      "b5b1",
      "e4d4",
      "b1h7"
     ]
    },
    {
     "fen": "8/2k4q/8/8/8/4Q3/8/6K1 w - - 0 1",
     "texto": "Sua vez: ache o espeto da dama branca! O rei preto e a dama preta estão na mesma fileira.",
     "pose": "curioso",
     "interativo": {
      "lance": "e3a7",
      "acerto": "Espeto! O rei sai e a dama preta cai."
     }
    },
    {
     "fen": "inicial",
     "texto": "Num final de damas, procure sempre: xeque com ataque à dama, espeto na mesma linha ou na mesma diagonal.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: depois da corrida, **olhe as linhas**: o rei e a dama do adversário alinhados dão um espeto.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Espeto de dama",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1q6/8/7Q/4k3/8/8/8/K7 w - - 0 1",
      "pergunta": "Ache o espeto da dama branca",
      "solucao": [
       "h6h2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Espeto é…",
      "opcoes": [
       "Atacar uma peça que, ao sair, deixa outra atrás dela ser capturada",
       "Prender uma peça na frente do rei"
      ],
      "correta": 0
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
     "fen": "8/8/2k5/8/7K/Q7/6q1/8 w - - 0 1",
     "pergunta": "Ache o espeto da dama branca",
     "solucao": [
      "a3a8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Num final de damas, o que você procura primeiro?",
     "opcoes": [
      "Xeques que atacam a dama do adversário",
      "Trocar logo as damas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar oposição, rei ativo, passado afastado, ruptura e corrida de peões, e jogar o torneio do bimestre.",
   "atividade": "Torneio da turma, em partidas normais. Quem vencer um final de peões ganha um ponto extra na tabela de finais.",
   "abertura": "Hora de juntar tudo: os finais de peões!",
   "teoria": [
    {
     "fen": "8/8/4k3/8/4P3/4K3/8/8 w - - 0 1",
     "texto": "Neste bimestre: **oposição** e casas-chave, o **rei ativo**, o **passado afastado**, a **ruptura** e a **corrida** de peões.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "8/8/3k4/8/3K4/3P4/8/8 w - - 0 1",
     "texto": "**Aula 2, Oposição e casas-chave:** Os reis frente a frente, com **uma casa** entre eles: é a **oposição**. Quem tem que jogar precisa ceder o caminho.",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "6k1/pp3p2/8/8/8/8/PP3P2/6K1 w - - 0 1",
     "texto": "**Aula 3, O rei ativo: atacar os peões:** No final, sem damas, o rei não corre perigo de mate. Então ele vai para o **centro**, onde alcança os dois lados.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e4",
        "d5",
        "e5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/8/3k2p1/7p/P2K3P/6P1/8/8 w - - 0 1",
     "texto": "**Aula 4, O peão passado afastado:** O peão branco de a4 é um **peão passado afastado**: longe dos outros peões e sem peão preto para pará-lo.",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "**Aula 5, Ruptura: três peões contra três:** A **ruptura**: b6! Se axb6, então c6; se cxb6, então a6. Um peão branco passa.",
     "animacao": [
      "b5b6",
      "a7b6",
      "c5c6",
      "b7c6",
      "a5a6"
     ]
    },
    {
     "fen": "8/8/8/5P2/1p6/8/8/k5K1 w - - 0 1",
     "texto": "**Aula 6, Corrida de peões: quem chega primeiro:** Corrida: o peão branco de f5 e o peão preto de b4 correm para promover. As brancas jogam.",
     "setas": [
      {
       "de": "f5",
       "para": "f6",
       "cor": "amarelo"
      },
      {
       "de": "b4",
       "para": "b3",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/7q/8/1Q6/4k3/8/K7/8 w - - 0 1",
     "texto": "**Aula 7, Dama contra dama: o espeto:** O **espeto**: a dama branca dá xeque, o rei preto sai… e a dama preta fica sem defesa.",
     "animacao": [
      "b5b1",
      "e4d4",
      "b1h7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "No torneio, quando sobrarem só reis e peões, pare e conte: corrida, quadrado, oposição.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/3k4/8/8/2PK4/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "d4d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/ppp5/8/PPP5/8/8/7K/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance?",
      "solucao": [
       "b5b6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/1p6/3pK2P/8/8/8/8 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "e5d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "K7/8/8/8/4k3/7Q/8/1q6 w - - 0 1",
      "pergunta": "Ache o espeto da dama branca",
      "solucao": [
       "h3h7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Peão passado afastado serve para…",
      "opcoes": [
       "Desviar o rei adversário",
       "Proteger o rei"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/5k2/8/3P4/3K4/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "d3c4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/5ppp/8/5PPP/8/8/8/1K6 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance?",
     "solucao": [
      "g5g6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na ruptura de três contra três, qual peão avança primeiro?",
     "opcoes": [
      "O do meio",
      "O da ponta"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "Torre e peão: cortar o rei",
   "icone": "✂️",
   "ilustra": "muro",
   "objetivo": "Revisar a torre contra o peão e o corte do rei, a ideia que abre todos os finais de torre.",
   "atividade": "Partidas de torre e peão contra torre. Quem tem o peão começa cortando o rei adversário com a torre.",
   "abertura": "Os finais de torre são os mais comuns de todos. Vamos começar pelo corte!",
   "teoria": [
    {
     "fen": "8/8/6k1/8/2P5/8/2K5/R7 w - - 0 1",
     "texto": "Os finais de torre são os mais comuns no xadrez. A primeira ideia: **cortar o rei**. A torre branca numa coluna faz uma muralha.",
     "pose": "apresentando",
     "ilustra": "muro"
    },
    {
     "fen": "8/8/6k1/8/2P5/8/2K5/R7 w - - 0 1",
     "texto": "Sua vez: corte o rei preto, levando a torre branca para e1!",
     "pose": "curioso",
     "interativo": {
      "lance": "a1e1",
      "acerto": "Rei cortado! Ele não passa da coluna e."
     }
    },
    {
     "fen": "8/8/6k1/8/2P5/8/2K5/4R3 b - - 0 1",
     "texto": "Agora o rei preto não atravessa a coluna e, e o rei branco escolta o peão.",
     "destaques": [
      {
       "casas": [
        "e2",
        "e3",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/5k2/8/8/3p4/6K1/3R4 w - - 0 1",
     "texto": "Contra o peão do adversário, a torre fica **atrás** dele. A torre branca de d1 já segura o peão preto de d3.",
     "destaques": [
      {
       "casas": [
        "d3"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Quanto mais longe o rei adversário ficar cortado, mais fácil. Uma coluna já ajuda; duas é ainda melhor.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: nos finais de torre, **corte o rei** e ponha a torre **atrás do peão passado**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cortar o rei",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/7k/2P5/8/2K5/1R6 w - - 0 1",
      "pergunta": "Corte o rei preto: leve a torre branca para g1",
      "solucao": [
       "b1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/k7/8/4P3/8/4K3/7R w - - 0 1",
      "pergunta": "Corte o rei preto: leve a torre branca para d1",
      "solucao": [
       "h1d1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A torre corta o rei adversário numa…",
      "opcoes": [
       "Coluna ou fileira",
       "Diagonal"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/6k1/8/8/8/2p5/7K/2R5 w - - 0 1",
      "pergunta": "Capture o peão preto com a torre branca",
      "solucao": [
       "c1c3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/1k6/5P2/8/5K2/7R w - - 0 1",
     "pergunta": "Corte o rei preto: leve a torre branca para e1",
     "solucao": [
      "h1e1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/7k/8/3P4/8/3K4/R7 w - - 0 1",
     "pergunta": "Corte o rei preto: leve a torre branca para g1",
     "solucao": [
      "a1g1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra o peão passado do adversário, a torre fica…",
     "opcoes": [
      "Atrás dele",
      "Na frente do próprio rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "A posição de Lucena: construir a ponte",
   "icone": "🌉",
   "ilustra": "escada",
   "objetivo": "Vencer o final de torre e peão contra torre na posição de Lucena, construindo a ponte com a torre.",
   "atividade": "Cada dupla monta a posição de Lucena (rei branco em b8, peão b7, torre c1; rei preto d7, torre a2) e joga até o fim. Depois troca de cor.",
   "abertura": "O final de torre mais importante para vencer: a ponte de Lucena!",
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
     "fen": "inicial",
     "texto": "Resumo de Lucena: 1) xeque para afastar o rei; 2) torre na 4ª fileira; 3) rei sai, e a torre **tapa os xeques**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Lucena",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Na posição de Lucena, para onde vai a torre branca para fazer a ponte?",
      "opcoes": [
       "Para a 4ª fileira",
       "Para a 8ª fileira"
      ],
      "correta": 0
     },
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
      "tipo": "multipla",
      "pergunta": "Para que serve a ponte?",
      "opcoes": [
       "Para tapar os xeques da torre adversária",
       "Para dar mate"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2K5/2P2k2/8/8/8/8/1r6/4R3 w - - 0 1",
      "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
      "solucao": [
       "e1e4"
      ]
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
     "fen": "5K2/3k1P2/8/8/8/8/6r1/4R3 w - - 0 1",
     "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
     "solucao": [
      "e1e4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O primeiro passo de Lucena é…",
     "opcoes": [
      "Dar xeque para afastar o rei adversário",
      "Avançar o peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "A posição de Philidor: a defesa da 3ª fileira",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Empatar o final de torre e peão contra torre com a defesa de Philidor: torre na 3ª fileira e, quando o peão avançar, xeques por trás.",
   "atividade": "Cada dupla monta a posição de Philidor e joga: um tenta vencer, o outro defende com a torre na 6ª fileira (a 3ª dele). Depois troca.",
   "abertura": "Do outro lado da mesa: como empatar com uma torre contra torre e peão!",
   "teoria": [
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
     "texto": "O rei branco não tem onde se esconder dos xeques: é empate.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo de Philidor: 1) torre na **3ª fileira** (a sua); 2) quando o peão avançar, **xeques por trás**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Philidor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/1R6/8/3P4/3K4/8/8/7r b - - 0 1",
      "pergunta": "Defenda: leve a torre preta para a 6ª fileira",
      "solucao": [
       "h1h6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na defesa de Philidor, a torre fica…",
      "opcoes": [
       "Na 3ª fileira de quem defende",
       "Colada no próprio rei"
      ],
      "correta": 0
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
      "pergunta": "Quando o peão avança para a 6ª fileira, a torre que defende…",
      "opcoes": [
       "Vai para trás e dá xeques",
       "Fica parada"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
   "id": "8-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "A torre ativa e a 7ª fileira",
   "icone": "⚔️",
   "ilustra": "aguia",
   "objetivo": "Deixar a torre ativa no final: atacando peões, de preferência na 7ª fileira.",
   "atividade": "Partidas de final de torre com peões dos dois lados. Antes de cada lance, pergunte: minha torre está atacando ou só defendendo?",
   "abertura": "Torre parada é torre fraca. Ataque!",
   "teoria": [
    {
     "fen": "6k1/pp3pp1/8/8/8/6P1/5PK1/R7 w - - 0 1",
     "texto": "Nos finais de torre, a torre **ativa** vale mais que um peão. A torre branca quer entrar na 7ª fileira.",
     "pose": "apresentando",
     "ilustra": "aguia",
     "destaques": [
      {
       "casas": [
        "a7",
        "b7",
        "f7",
        "g7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/pR3p1p/8/8/8/6P1/5PKP/8 w - - 0 1",
     "texto": "Na **7ª fileira**, a torre branca ataca os peões pretos de lado e prende o rei preto na última fileira.",
     "setas": [
      {
       "de": "b7",
       "para": "a7",
       "cor": "vermelho"
      },
      {
       "de": "b7",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/pR3p1p/8/8/8/6P1/5PKP/8 w - - 0 1",
     "texto": "Ela ganha um peão: Txa7.",
     "animacao": [
      "b7a7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Uma torre passiva, só defendendo um peão, deixa o adversário mandar no jogo.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **torre ativa**, atacando peões. Na **7ª fileira**, ela é ainda mais forte.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Torre ativa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1r4k1/p4pp1/8/8/8/8/P4PP1/3R2K1 w - - 0 1",
      "pergunta": "Leve a torre branca para a 7ª fileira",
      "solucao": [
       "d1d7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/p1R2pp1/8/8/8/6P1/5PK1/8 w - - 0 1",
      "pergunta": "Ganhe um peão preto com a torre branca",
      "solucao": [
       "c7a7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Nos finais de torre, a torre fica melhor…",
      "opcoes": [
       "Ativa, atacando peões",
       "Passiva, atrás dos próprios peões"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/p5p1/1p6/8/8/7P/6PK/4R3 w - - 0 1",
      "pergunta": "Leve a torre branca para a 7ª fileira",
      "solucao": [
       "e1e7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/pR4p1/8/8/8/8/6PP/6K1 w - - 0 1",
     "pergunta": "Ganhe um peão preto com a torre branca",
     "solucao": [
      "b7a7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1r4k1/p4pp1/8/8/8/8/P4PP1/2R2K2 w - - 0 1",
     "pergunta": "Leve a torre branca para a 7ª fileira",
     "solucao": [
      "c1c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na 7ª fileira, a torre…",
     "opcoes": [
      "Ataca os peões e prende o rei na última fileira",
      "Fica presa"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Torre atrás do peão passado (Tarrasch)",
   "icone": "🚂",
   "ilustra": "trem",
   "objetivo": "Entender a regra de Tarrasch: a torre fica atrás do peão passado, seja ele seu ou do adversário.",
   "atividade": "Partidas de torre e peão passado de a contra torre, com peões dos dois lados no flanco do rei. Quem tem o peão de a põe a torre atrás dele.",
   "abertura": "A regra de ouro dos finais de torre: atrás do peão passado!",
   "teoria": [
    {
     "fen": "1r6/6k1/8/8/P7/8/6K1/R7 w - - 0 1",
     "texto": "A regra de **Tarrasch**: a torre fica **atrás** do peão passado. A torre branca de a1 empurra o peão branco de a4.",
     "pose": "apresentando",
     "ilustra": "trem",
     "setas": [
      {
       "de": "a1",
       "para": "a3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r7/6k1/8/P7/8/8/6K1/R7 w - - 0 1",
     "texto": "Quando a torre preta para o peão pela frente, ela fica **presa**, só olhando o peão. Já a torre branca, atrás, está livre.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/r5k1/P7/8/8/8/6K1/R7 w - - 0 1",
     "texto": "Repare: a cada passo que o peão branco avança, a torre branca de trás **ganha casas**, e a torre preta da frente **perde casas**.",
     "destaques": [
      {
       "casas": [
        "a7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "E contra o peão passado do adversário? A mesma coisa: a torre vai para **atrás** dele e o persegue.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo de Tarrasch: **torre atrás do peão passado**, seu ou dele.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Tarrasch",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1r6/6k1/8/8/1P6/8/6K1/7R w - - 0 1",
      "pergunta": "Leve a torre branca para b1, atrás do peão branco",
      "solucao": [
       "h1b1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual torre fica mais forte?",
      "opcoes": [
       "A que está atrás do peão passado",
       "A que está na frente do peão passado"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2r5/6k1/8/8/2p5/8/6K1/4R3 w - - 0 1",
      "pergunta": "Leve a torre branca para c1, atrás do peão preto",
      "solucao": [
       "e1c1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A cada passo do peão, a torre de trás…",
      "opcoes": [
       "Ganha casas",
       "Perde casas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3r4/7k/8/8/3P4/8/7K/5R2 w - - 0 1",
     "pergunta": "Leve a torre branca para d1, atrás do peão branco",
     "solucao": [
      "f1d1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7R/5k2/8/8/8/p7/1r6/6K1 w - - 0 1",
     "pergunta": "Leve a torre branca para a8, atrás do peão preto",
     "solucao": [
      "h8a8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A regra de Tarrasch vale para…",
     "opcoes": [
      "O seu peão passado e o do adversário",
      "Só o seu peão passado"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "Táticas de final de torre",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Reconhecer as táticas mais comuns dos finais de torre: o espeto pela fileira e o truque do desvio com o peão na 7ª.",
   "atividade": "Caça às táticas: em partidas de final de torre, cada vez que a torre adversária ficar na mesma linha do rei dela, procurem o espeto.",
   "abertura": "Até no final, com poucas peças, as táticas decidem!",
   "teoria": [
    {
     "fen": "R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1",
     "texto": "O peão branco de a7 quer promover, mas a torre branca está na frente dele e a torre preta vigia a coluna a.",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1",
     "texto": "O truque: a torre branca vai para h8! Agora o peão ameaça promover. Se a torre preta come o peão, vem o **espeto** na 7ª fileira: Th7+ e a torre preta cai.",
     "animacao": [
      "a8h8",
      "a2a7",
      "h8h7",
      "f7e6",
      "h7a7"
     ]
    },
    {
     "fen": "R7/8/5k2/8/8/6P1/5r2/7K w - - 0 1",
     "texto": "O **espeto** de torre: rei e torre do adversário na mesma linha. A torre branca dá xeque, o rei sai e a torre preta cai.",
     "pose": "atencao",
     "setas": [
      {
       "de": "a8",
       "para": "f8",
       "cor": "vermelho"
      }
     ],
     "animacao": [
      "a8f8",
      "f6e5",
      "f8f2"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Antes de cada lance num final de torre, confira: o rei e a torre dele estão na mesma linha?",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **espeto** quando rei e torre se alinham, e o **desvio** com o peão na 7ª.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Táticas de torre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "R7/P3k3/8/8/8/8/r7/6K1 w - - 0 1",
      "pergunta": "Ache o truque da torre branca",
      "solucao": [
       "a8h8"
      ],
      "livre": true
     },
     {
      "tipo": "autoral",
      "fen": "4R3/8/2k5/8/8/8/2r3PK/8 w - - 0 1",
      "pergunta": "Ache o espeto da torre branca",
      "solucao": [
       "e8c8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O espeto de torre acontece quando…",
      "opcoes": [
       "O rei e a torre do adversário estão na mesma linha",
       "Os dois reis estão em oposição"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "4R3/8/1k6/8/8/8/1r4P1/7K w - - 0 1",
      "pergunta": "Ache o espeto da torre branca",
      "solucao": [
       "e8b8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "R7/P4k2/8/8/8/5K2/8/r7 w - - 0 1",
     "pergunta": "Ache o truque da torre branca",
     "solucao": [
      "a8h8"
     ],
     "livre": true
    },
    {
     "tipo": "autoral",
     "fen": "R7/8/8/3k4/8/8/3r1PK1/8 w - - 0 1",
     "pergunta": "Ache o espeto da torre branca",
     "solucao": [
      "a8d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No truque do desvio, a torre branca sai da frente do peão para…",
     "opcoes": [
      "Liberar o peão e preparar o espeto na 7ª fileira",
      "Proteger o rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Lucena ou Philidor? Casos práticos",
   "icone": "🧭",
   "ilustra": "mapa",
   "objetivo": "Reconhecer, numa posição de torre e peão contra torre, se é caso de Lucena (vencer) ou de Philidor (empatar), e jogar o plano certo.",
   "atividade": "Sorteio de posições: o professor monta Lucena ou Philidor; a dupla diz qual é antes de jogar, e joga o plano certo.",
   "abertura": "Ponte ou 3ª fileira? Vamos treinar os dois!",
   "teoria": [
    {
     "fen": "4K3/2k1P3/8/8/8/8/3r4/5R2 w - - 0 1",
     "texto": "Peão branco na 7ª, rei branco na frente dele, rei preto cortado: é **Lucena**. As brancas vencem com a ponte.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "2k5/R7/8/2K5/2P5/8/8/7r b - - 0 1",
     "texto": "Rei preto na frente do peão, torre preta pronta para a 3ª fileira: é **Philidor**. As pretas empatam.",
     "pose": "pensativo"
    },
    {
     "fen": "2k5/R7/8/2K5/2P5/8/8/7r b - - 0 1",
     "texto": "Sua vez: jogue como Philidor! Leve a torre preta para a 6ª fileira.",
     "pose": "curioso",
     "interativo": {
      "lance": "h1h6",
      "acerto": "Philidor! O rei branco não passa."
     }
    },
    {
     "fen": "inicial",
     "texto": "Regra prática: rei de quem defende **na frente do peão** → empate. Rei cortado e peão na 7ª → vitória.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **Lucena** para vencer (ponte na 4ª), **Philidor** para empatar (3ª fileira e xeques por trás).",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Lucena ou Philidor?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Peão branco na 7ª, rei branco na frente dele, rei preto cortado. É…",
      "opcoes": [
       "Lucena: as brancas vencem",
       "Philidor: empate"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2K5/2P1k3/8/8/8/1r6/3R4/8 w - - 0 1",
      "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
      "solucao": [
       "d2d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Rei preto na frente do peão branco, torre preta na 3ª fileira dela. É…",
      "opcoes": [
       "Philidor: empate",
       "Lucena: as brancas vencem"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "4k3/1R6/8/4P3/4K3/8/8/7r b - - 0 1",
      "pergunta": "Defenda: leve a torre preta para a 6ª fileira",
      "solucao": [
       "h1h6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5K2/3k1P2/8/8/8/6r1/4R3/8 w - - 0 1",
     "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
     "solucao": [
      "e2e4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5k2/R7/3r1P2/5K2/8/8/8/8 b - - 0 1",
     "pergunta": "Defenda: leve a torre preta para a 1ª fileira, para dar xeques por trás",
     "solucao": [
      "d6d1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na ponte de Lucena, a torre tapa…",
     "opcoes": [
      "Os xeques da torre adversária",
      "O caminho do próprio peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar os finais de torre: corte do rei, Lucena, Philidor, torre ativa, Tarrasch e as táticas, e jogar o torneio do bimestre.",
   "atividade": "Torneio da turma. Em cada rodada, a primeira partida começa num final de torre sorteado (Lucena ou Philidor); a segunda é normal.",
   "abertura": "Os finais de torre são os mais comuns: hora de mostrar o que aprendemos!",
   "teoria": [
    {
     "fen": "1K6/1P1k4/8/8/8/r7/8/2R5 w - - 0 1",
     "texto": "Neste bimestre: **cortar o rei**, **Lucena** (a ponte), **Philidor** (a 3ª fileira), a **torre ativa**, **Tarrasch** e as **táticas**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "8/8/6k1/8/2P5/8/2K5/4R3 b - - 0 1",
     "texto": "**Aula 9, Torre e peão: cortar o rei:** Agora o rei preto não atravessa a coluna e, e o rei branco escolta o peão.",
     "destaques": [
      {
       "casas": [
        "e2",
        "e3",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8"
       ],
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
     "texto": "**Aula 10, A posição de Lucena: construir a ponte:** Primeiro, a torre branca dá xeque e **afasta o rei preto**: Td1+ e o rei preto vai para e7.",
     "animacao": [
      "c1d1",
      "d7e7"
     ]
    },
    {
     "fen": "4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1",
     "texto": "**Aula 11, A posição de Philidor: a defesa da 3ª fileira:** Agora quem defende são as pretas. O rei preto está na frente do peão branco. A defesa de **Philidor**: a torre preta fica na 6ª fileira (a **3ª fileira** dela).",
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
     "fen": "6k1/pp3pp1/8/8/8/6P1/5PK1/R7 w - - 0 1",
     "texto": "**Aula 12, A torre ativa e a 7ª fileira:** Nos finais de torre, a torre **ativa** vale mais que um peão. A torre branca quer entrar na 7ª fileira.",
     "destaques": [
      {
       "casas": [
        "a7",
        "b7",
        "f7",
        "g7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1r6/6k1/8/8/P7/8/6K1/R7 w - - 0 1",
     "texto": "**Aula 13, Torre atrás do peão passado (Tarrasch):** A regra de **Tarrasch**: a torre fica **atrás** do peão passado. A torre branca de a1 empurra o peão branco de a4.",
     "setas": [
      {
       "de": "a1",
       "para": "a3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1",
     "texto": "**Aula 14, Táticas de final de torre:** O truque: a torre branca vai para h8! Agora o peão ameaça promover. Se a torre preta come o peão, vem o **espeto** na 7ª fileira: Th7+ e a torre preta cai.",
     "animacao": [
      "a8h8",
      "a2a7",
      "h8h7",
      "f7e6",
      "h7a7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "No torneio: num final de torre, lembre que a torre ativa vale muito. Defenda com a torre trabalhando!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/7k/4P3/8/4K3/R7 w - - 0 1",
      "pergunta": "Corte o rei preto: leve a torre branca para g1",
      "solucao": [
       "a1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2K5/2P1k3/8/8/8/8/1r6/3R4 w - - 0 1",
      "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
      "solucao": [
       "d1d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/R7/8/2KP4/8/8/8/6r1 b - - 0 1",
      "pergunta": "Defenda: leve a torre preta para a 6ª fileira",
      "solucao": [
       "g1g6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3R4/8/8/k7/8/8/r5P1/7K w - - 0 1",
      "pergunta": "Ache o espeto da torre branca",
      "solucao": [
       "d8a8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A torre fica melhor atrás ou na frente do peão passado?",
      "opcoes": [
       "Atrás",
       "Na frente"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "R7/P3k3/8/8/6K1/8/8/r7 w - - 0 1",
     "pergunta": "Ache o truque da torre branca",
     "solucao": [
      "a8h8"
     ],
     "livre": true
    },
    {
     "tipo": "autoral",
     "fen": "1r4k1/p4pp1/8/8/8/8/P4PP1/4R1K1 w - - 0 1",
     "pergunta": "Leve a torre branca para a 7ª fileira",
     "solucao": [
      "e1e7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Philidor serve para…",
     "opcoes": [
      "Empatar",
      "Vencer"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "Bispo e peão de torre: a cor errada",
   "icone": "🎨",
   "ilustra": "empate",
   "objetivo": "Saber que bispo e peão de torre só vencem se o bispo controla a casa de promoção; senão, o rei no canto empata.",
   "atividade": "Duplas: rei, bispo e peão de torre contra rei. Joguem uma vez com o bispo da cor certa e outra com o da cor errada, e comparem.",
   "abertura": "Uma peça e um peão a mais… e é empate! Como pode?",
   "teoria": [
    {
     "fen": "7k/8/8/5K1P/8/3B4/8/8 w - - 0 1",
     "texto": "O peão branco de h5 vai promover em h8, uma casa **escura**. O bispo branco anda nas casas **claras**: ele nunca vai controlar h8.",
     "pose": "apresentando",
     "ilustra": "empate",
     "destaques": [
      {
       "casas": [
        "h8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/5K1P/8/3B4/8/8 w - - 0 1",
     "texto": "Com o rei preto no canto, ninguém o tira de lá. É **empate**, mesmo com uma peça e um peão a mais!",
     "pose": "surpreso"
    },
    {
     "fen": "7k/8/8/5K1P/8/4B3/8/8 w - - 0 1",
     "texto": "Com o bispo de casas **escuras**, ele controla h8 e expulsa o rei preto do canto: as brancas vencem.",
     "destaques": [
      {
       "casas": [
        "h8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/5K1P/8/4B3/8/8/8 w - - 0 1",
     "texto": "Cuidado com o afogamento: com o rei preto preso no canto, as brancas precisam deixar uma casa livre para ele.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "g8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Isso só acontece com o **peão de torre** (colunas a e h). Com os outros peões, bispo e peão costumam vencer.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão de torre + bispo que **não controla a casa de promoção** = empate, se o rei adversário chegar ao canto.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A cor do bispo",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O peão branco de h vai promover em h8, uma casa escura. Qual bispo branco vence?",
      "opcoes": [
       "O de casas escuras",
       "O de casas claras"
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
      "fen": "k7/P1K5/8/8/3B4/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Peão branco de a e bispo branco de casas escuras. A casa a8 é clara. Com o rei preto em a8, é…",
      "opcoes": [
       "Empate",
       "Vitória das brancas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/8/2B2K1P/8/8/8 b - - 0 1",
      "pergunta": "Salve o empate: leve o rei preto para h7, a caminho do canto",
      "solucao": [
       "g6h7"
      ]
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
     "correta": 2,
     "fen": "7k/5K1P/8/8/8/8/2B5/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "A regra da cor errada vale para qual peão?",
     "opcoes": [
      "Só o peão de torre",
      "Qualquer peão"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Com o bispo da cor errada, o rei que defende deve…",
     "opcoes": [
      "Correr para o canto da promoção",
      "Atacar o bispo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "Cavalo contra peão",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "objetivo": "Parar um peão passado com o cavalo, vigiando a casa da frente do peão e a casa de promoção.",
   "atividade": "Duplas: cavalo e rei contra rei e peão. Quem tem o cavalo tenta parar o peão; o outro tenta promover. Troquem de lado.",
   "abertura": "O cavalo pula para todo lado… será que ele para um peão?",
   "teoria": [
    {
     "fen": "k6K/8/8/8/8/3N4/2p5/8 w - - 0 1",
     "texto": "O cavalo branco de d3 vigia c1, a casa de promoção do peão preto. Se o peão virar dama, o cavalo a captura.",
     "pose": "apresentando",
     "ilustra": "cavalinho",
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
     "fen": "k6K/8/8/8/8/3N4/2p5/8 w - - 0 1",
     "texto": "O cavalo também pode ficar **na frente** do peão, bloqueando: o peão não anda mais.",
     "pose": "pensativo"
    },
    {
     "fen": "7K/8/k7/8/5N2/8/1p6/8 w - - 0 1",
     "texto": "Mais difícil: o peão preto de b2 está quase lá. O cavalo branco corre para vigiar b1.",
     "animacao": [
      "f4d3"
     ],
     "destaques": [
      {
       "casas": [
        "b1"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/7K/8/1k3N2/8/4p3/8/8 w - - 0 1",
     "texto": "Sua vez: o cavalo branco pode simplesmente comer o peão preto. Coma!",
     "pose": "curioso",
     "interativo": {
      "lance": "f5e3",
      "acerto": "Peão capturado: empate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "O pior caso é o **peão de torre** na 7ª, com o rei dele ajudando: o cavalo pode chegar tarde.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: para parar o peão, o cavalo **vigia a casa de promoção** ou **bloqueia** o peão.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cavalo contra peão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/7K/k4N2/8/8/3p4/8/8 w - - 0 1",
      "pergunta": "Pare o peão preto: leve o cavalo branco para e4",
      "solucao": [
       "f6e4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para parar o peão, o cavalo…",
      "opcoes": [
       "Vigia a casa de promoção ou bloqueia o peão",
       "Fica longe e espera"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/k7/6N1/8/2p5/8/8 w - - 0 1",
      "pergunta": "Pare o peão preto: leve o cavalo branco para e4",
      "solucao": [
       "g5e4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peão é o mais difícil para o cavalo?",
      "opcoes": [
       "O peão de torre",
       "O peão do centro"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7K/k7/8/8/6N1/3p4/8/8 w - - 0 1",
     "pergunta": "Pare o peão preto: leve o cavalo branco para e3",
     "solucao": [
      "g4e3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O cavalo branco vigia a casa de promoção. Se o peão preto virar dama…",
     "opcoes": [
      "O cavalo a captura",
      "As pretas vencem"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Bloquear o peão é…",
     "opcoes": [
      "Pôr uma peça na casa da frente dele",
      "Dar xeque no rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "Bispo contra cavalo",
   "icone": "⚖️",
   "ilustra": "balanca",
   "objetivo": "Comparar bispo e cavalo no final: o bispo é melhor com peões nos dois lados e o jogo aberto; o cavalo, com o jogo fechado.",
   "atividade": "Partidas de bispo contra cavalo, com peões nos dois lados do tabuleiro. Depois troquem: quem ficou com o bispo agora fica com o cavalo.",
   "abertura": "Os dois valem 3 pontos. Mas no final, quem é melhor?",
   "teoria": [
    {
     "fen": "8/1p5p/p2nk1p1/8/8/P2BK1P1/1P5P/8 w - - 0 1",
     "texto": "Peões nos **dois lados** do tabuleiro: o bispo branco de longo alcance vigia as duas alas ao mesmo tempo. O cavalo preto é lento.",
     "pose": "apresentando",
     "ilustra": "balanca"
    },
    {
     "fen": "8/1p5p/p2nk1p1/8/8/P2BK1P1/1P5P/8 w - - 0 1",
     "texto": "O cavalo precisa de vários lances para ir de um lado ao outro. O bispo atravessa o tabuleiro num lance só.",
     "setas": [
      {
       "de": "d3",
       "para": "g6",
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
     "fen": "8/3n1k1p/3p2p1/2pPp3/2P1P3/6P1/4BK1P/8 b - - 0 1",
     "texto": "Com o jogo **fechado** (peões travados no centro), o cavalo pula os peões e fica melhor que o bispo. Aqui o cavalo preto vai para b6 e ataca o peão branco de c4.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "d7",
       "para": "b6",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/3n1k1p/3p2p1/2pPp3/2P1P3/6P1/4BK1P/8 b - - 0 1",
     "texto": "E o bispo fica **ruim** quando os próprios peões estão nas casas da cor dele. Os peões brancos de c4, d5 e e4 estão em casas brancas, a cor do bispo branco: ele fica preso atrás deles e não ataca nada.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "c4",
        "d5",
        "e4"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "e2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **jogo aberto e peões nos dois lados → bispo**. **Jogo fechado → cavalo**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Bispo ou cavalo?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Peões nos dois lados do tabuleiro e o centro aberto. Quem é melhor?",
      "opcoes": [
       "O bispo",
       "O cavalo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5p2/p7/8/2B5/8/P7/6K1 w - - 0 1",
      "pergunta": "Ganhe um peão preto com o bispo branco",
      "solucao": [
       "c4a6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Peões travados no centro, jogo fechado. Quem costuma ser melhor?",
      "opcoes": [
       "O cavalo",
       "O bispo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2r3k1/8/8/3N4/8/8/7P/6K1 w - - 0 1",
      "pergunta": "Ache o garfo do cavalo branco",
      "solucao": [
       "d5e7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Bispo \"ruim\" é aquele que…",
     "opcoes": [
      "Fica preso atrás dos próprios peões, na cor dele",
      "Já foi trocado"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "6k1/8/7p/8/8/p7/1B4KP/8 w - - 0 1",
     "pergunta": "Ganhe um peão preto com o bispo branco",
     "solucao": [
      "b2a3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o bispo é bom com peões nos dois lados?",
     "opcoes": [
      "Ele atravessa o tabuleiro num lance",
      "Ele pula as peças"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "Bispos de cores opostas",
   "icone": "☯️",
   "ilustra": "empate",
   "objetivo": "Saber que, nos finais de bispos de cores opostas, quem defende muitas vezes empata mesmo com um ou dois peões a menos, bloqueando nas casas do seu bispo.",
   "atividade": "Duplas: bispos de cores opostas, um lado com um peão a mais. Quem defende tenta montar o bloqueio; depois troquem.",
   "abertura": "Dois peões a mais e é empate? Com bispos de cores opostas, pode!",
   "teoria": [
    {
     "fen": "8/8/3k1b2/3P4/2P2K2/3B4/8/8 w - - 0 1",
     "texto": "O bispo branco anda nas casas claras; o bispo preto, nas **escuras**. São **bispos de cores opostas**: eles nunca se encontram.",
     "pose": "apresentando",
     "ilustra": "empate"
    },
    {
     "fen": "8/8/3k1b2/3P4/2P2K2/3B4/8/8 w - - 0 1",
     "texto": "As brancas têm dois peões a mais, mas o rei preto e o bispo preto **bloqueiam** nas casas escuras: os peões brancos não passam. É empate!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "c5",
        "d6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/4k3/3b4/3P4/P1B1K3/8/8/8 w - - 0 1",
     "texto": "A ideia de quem defende: parar os peões numa casa da **cor do seu bispo**, onde o bispo adversário não alcança.",
     "destaques": [
      {
       "casas": [
        "d6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Para quem ataca, a esperança é ter peões passados **bem separados**, um de cada lado.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: bispos de cores opostas → **muito empate**. Quem defende bloqueia na cor do seu bispo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cores opostas",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Bispo branco de casas claras e bispo preto de casas escuras. Eles…",
      "opcoes": [
       "Nunca se encontram",
       "Podem se trocar"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Com bispos de cores opostas e um peão a mais, o resultado mais comum é…",
      "opcoes": [
       "Empate",
       "Vitória fácil"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O bispo preto é de casas escuras. Onde ele deve bloquear o peão branco?",
      "opcoes": [
       "Numa casa escura",
       "Numa casa clara"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Quem ataca com bispos de cores opostas precisa de…",
     "opcoes": [
      "Peões passados bem separados",
      "Peões juntos no mesmo lado"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que é tão difícil vencer?",
     "opcoes": [
      "O bispo de quem ataca não alcança as casas do bloqueio",
      "Os bispos valem pouco"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "Dama contra peão na 7ª fileira",
   "icone": "👸",
   "ilustra": "coroa",
   "objetivo": "Vencer com a dama contra um peão na 7ª: xeques e cravadas até o rei ficar na frente do peão, e então aproximar o rei. Conhecer as exceções do peão de torre e de bispo.",
   "atividade": "Duplas: dama contra peão na 7ª (peão preto em d2). Quem tem a dama tem 20 lances para ganhar o peão.",
   "abertura": "Uma dama contra um peão quase promovendo. Moleza? Nem sempre!",
   "teoria": [
    {
     "fen": "7K/8/8/8/4Q3/8/3p4/3k4 w - - 0 1",
     "texto": "O peão preto de d2 quer promover. O rei preto está na **frente** dele, em d1: agora o peão não pode andar.",
     "pose": "apresentando",
     "ilustra": "coroa",
     "destaques": [
      {
       "casas": [
        "d1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7K/8/8/8/4Q3/8/3p4/3k4 w - - 0 1",
     "texto": "A técnica: com xeques e cravadas, a dama força o rei preto a ficar na frente do peão. Assim o rei branco ganha **tempo** para se aproximar.",
     "pose": "pensativo"
    },
    {
     "fen": "7K/8/8/8/4Q3/8/3p4/3k4 w - - 0 1",
     "texto": "Repita: força o rei para a frente do peão, aproxima o rei branco um passo. No fim, o peão cai.",
     "setas": [
      {
       "de": "h8",
       "para": "g7",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/8/8/6K1/8/4Q3/p7/1k6 w - - 0 1",
     "texto": "A exceção: **peão de torre** (ou de bispo). O rei preto vai para o canto e, se a dama tirar o peão, é **afogamento**!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "a1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7K/8/3Q4/8/8/1k6/3p4/8 w - - 0 1",
     "texto": "Sua vez: capture o peão preto com a dama branca! O rei preto se afastou dele.",
     "pose": "curioso",
     "interativo": {
      "lance": "d6d2",
      "acerto": "Peão capturado! Agora é mate de dama."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama contra peão na 7ª **vence**, menos com peão de torre ou de bispo, que podem empatar.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dama contra peão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Para a dama vencer o peão na 7ª, o rei preto precisa ficar…",
      "opcoes": [
       "Na frente do peão, perdendo tempo",
       "Longe do peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/5Q2/8/1k6/8/5p2/8 w - - 0 1",
      "pergunta": "Capture o peão preto com a dama branca",
      "solucao": [
       "f6f2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peão na 7ª pode empatar contra a dama?",
      "opcoes": [
       "O peão de torre ou de bispo",
       "O peão do centro"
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
      "fen": "8/8/6K1/8/8/1Q6/p7/k7 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/7K/8/1k6/6Q1/8/4p3/8 w - - 0 1",
     "pergunta": "Capture o peão preto com a dama branca",
     "solucao": [
      "g4e2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Enquanto o rei preto fica na frente do peão, o rei branco…",
     "opcoes": [
      "Se aproxima um passo",
      "Fica parado"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Com o peão de torre, o rei preto no canto e a dama tirando o peão, é…",
     "opcoes": [
      "Afogamento: empate",
      "Mate"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "Mate com dois bispos",
   "icone": "🗡️",
   "ilustra": "estrela",
   "objetivo": "Dar o mate com os dois bispos e o rei: empurrar o rei adversário para um canto e fechar com os bispos lado a lado.",
   "atividade": "Duplas: rei e dois bispos contra rei, começando com o rei preto no centro. Quem tem os bispos tenta dar mate em até 30 lances.",
   "abertura": "Dois bispos juntos fazem uma parede diagonal!",
   "teoria": [
    {
     "fen": "4k3/8/4K3/3B4/3B4/8/8/8 w - - 0 1",
     "texto": "Os dois bispos brancos, **lado a lado**, fazem uma parede diagonal que o rei preto não atravessa.",
     "pose": "apresentando",
     "ilustra": "estrela"
    },
    {
     "fen": "4k3/8/4K3/3B4/3B4/8/8/8 w - - 0 1",
     "texto": "Com o rei branco ajudando, a parede empurra o rei preto para a **borda** e depois para um **canto**.",
     "pose": "pensativo"
    },
    {
     "fen": "7k/8/4B1K1/8/8/8/3B4/8 w - - 0 1",
     "texto": "No canto, o mate: o rei branco segura g7 e h7, o bispo branco de e6 segura g8, e o outro dá o xeque na diagonal longa.",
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
     "fen": "7k/8/4B1K1/8/8/8/3B4/8 w - - 0 1",
     "texto": "Sua vez: dê o mate com o bispo branco de casas escuras!",
     "pose": "curioso",
     "interativo": {
      "lance": "d2c3",
      "acerto": "Mate com dois bispos!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Cuidado com o **afogamento**: antes de cada lance, veja se o rei preto ainda tem uma casa.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: bispos **lado a lado**, rei ajudando, rei preto para o **canto**, e mate na diagonal.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dois bispos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k7/8/1K6/8/2B2B2/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "c4d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Os dois bispos dão mate empurrando o rei para…",
      "opcoes": [
       "Um canto",
       "O centro"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/5B2/1B6/2K5/k7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "f4e5"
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
      "fen": "7k/5B2/5BK1/8/8/8/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/2B2B2/8/5K2/7k w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "c4d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Os bispos funcionam melhor…",
     "opcoes": [
      "Lado a lado, como uma parede",
      "Bem separados"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de cada lance no mate de dois bispos, confira…",
     "opcoes": [
      "Se o rei preto ainda tem casa para não afogar",
      "Se os bispos estão protegidos pelo rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "Salvar o empate: afogamento e fortaleza",
   "icone": "🪤",
   "ilustra": "perigo",
   "objetivo": "Defender finais perdidos: correr para o canto, tomar a oposição na frente do peão e usar o afogamento para salvar o meio ponto.",
   "atividade": "Partidas de rei e peão contra rei e de bispo da cor errada: quem está em desvantagem joga para empatar. Empate vale ponto na tabela da aula!",
   "abertura": "Perdendo? Calma: às vezes dá para salvar o empate!",
   "teoria": [
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 b - - 0 1",
     "texto": "Quem defende rei contra rei e peão: fique **na frente do peão** e tome a **oposição**.",
     "pose": "apresentando",
     "ilustra": "perigo",
     "destaques": [
      {
       "casas": [
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 b - - 0 1",
     "texto": "Aqui o rei preto vai para e8! Depois, se o rei branco vier para a 6ª fileira, o rei preto toma a oposição.",
     "animacao": [
      "e7e8"
     ]
    },
    {
     "fen": "k7/8/P1K5/8/8/8/8/8 b - - 0 1",
     "texto": "O afogamento salva: o rei preto no canto, o peão branco de torre na frente. Se as brancas errarem, não sobra lance para as pretas.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Uma **fortaleza** é uma posição que o adversário não consegue romper, mesmo com mais material: o bispo da cor errada é uma delas.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na defesa, **rei na frente do peão**, **oposição**, **canto** e atenção ao **afogamento**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Salvar o empate",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/8/8/3K4/3P4/8/8/8 b - - 0 1",
      "pergunta": "Salve o empate: qual é o lance do rei preto?",
      "solucao": [
       "d8d7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/3k4/8/3KP3/8/8/8 b - - 0 1",
      "pergunta": "Salve o empate: qual é o lance do rei preto?",
      "solucao": [
       "d6e6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Fortaleza é…",
      "opcoes": [
       "Uma posição que o adversário não consegue romper",
       "Um castelo de torres"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/8/8/4PK2/8/8/8 b - - 0 1",
      "pergunta": "Salve o empate: qual é o lance do rei preto?",
      "solucao": [
       "f8e8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "2k5/8/8/2K5/4P3/8/8/8 b - - 0 1",
     "pergunta": "Salve o empate: qual é o lance do rei preto?",
     "solucao": [
      "c8c7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/6k1/8/4P1K1/8/8/8 b - - 0 1",
     "pergunta": "Salve o empate: qual é o lance do rei preto?",
     "solucao": [
      "g6f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra rei e peão, o rei que defende deve ficar…",
     "opcoes": [
      "Na frente do peão",
      "Do lado do peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão e torneio do 3º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar os finais de peças menores e dama: cor errada, cavalo contra peão, bispo contra cavalo, cores opostas, dama contra peão, dois bispos e as defesas.",
   "atividade": "Torneio da turma, em partidas normais. Quem salvar um empate num final difícil ganha um ponto extra na tabela de finais.",
   "abertura": "Bispos, cavalos e damas no final: vamos revisar!",
   "teoria": [
    {
     "fen": "8/8/4k3/8/3KP3/8/8/8 w - - 0 1",
     "texto": "Neste bimestre: **cor errada**, **cavalo contra peão**, **bispo contra cavalo**, **cores opostas**, **dama contra peão**, **dois bispos** e **salvar o empate**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "7k/8/8/5K1P/8/3B4/8/8 w - - 0 1",
     "texto": "**Aula 17, Bispo e peão de torre: a cor errada:** O peão branco de h5 vai promover em h8, uma casa **escura**. O bispo branco anda nas casas **claras**: ele nunca vai controlar h8.",
     "destaques": [
      {
       "casas": [
        "h8"
       ],
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "k6K/8/8/8/8/3N4/2p5/8 w - - 0 1",
     "texto": "**Aula 18, Cavalo contra peão:** O cavalo branco de d3 vigia c1, a casa de promoção do peão preto. Se o peão virar dama, o cavalo a captura.",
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
     "fen": "8/1p5p/p2nk1p1/8/8/P2BK1P1/1P5P/8 w - - 0 1",
     "texto": "**Aula 19, Bispo contra cavalo:** O cavalo precisa de vários lances para ir de um lado ao outro. O bispo atravessa o tabuleiro num lance só.",
     "setas": [
      {
       "de": "d3",
       "para": "g6",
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
     "fen": "8/8/3k1b2/3P4/2P2K2/3B4/8/8 w - - 0 1",
     "texto": "**Aula 20, Bispos de cores opostas:** As brancas têm dois peões a mais, mas o rei preto e o bispo preto **bloqueiam** nas casas escuras: os peões brancos não passam. É empate!",
     "destaques": [
      {
       "casas": [
        "c5",
        "d6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "7K/8/8/8/4Q3/8/3p4/3k4 w - - 0 1",
     "texto": "**Aula 21, Dama contra peão na 7ª fileira:** O peão preto de d2 quer promover. O rei preto está na **frente** dele, em d1: agora o peão não pode andar.",
     "destaques": [
      {
       "casas": [
        "d1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/4B1K1/8/8/8/3B4/8 w - - 0 1",
     "texto": "**Aula 22, Mate com dois bispos:** No canto, o mate: o rei branco segura g7 e h7, o bispo branco de e6 segura g8, e o outro dá o xeque na diagonal longa.",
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
     "fen": "8/4k3/8/4K3/4P3/8/8/8 b - - 0 1",
     "texto": "**Aula 23, Salvar o empate: afogamento e fortaleza:** Quem defende rei contra rei e peão: fique **na frente do peão** e tome a **oposição**.",
     "destaques": [
      {
       "casas": [
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "No torneio: antes de trocar peças no final, pense em qual final vai sobrar.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Peão de h, bispo branco de casas claras e o rei preto em h8. É…",
      "opcoes": [
       "Empate",
       "Vitória das brancas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/8/k4N2/8/3p4/8/8 w - - 0 1",
      "pergunta": "Pare o peão preto: leve o cavalo branco para e3",
      "solucao": [
       "f5e3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/7B/6K1/8/8/4B3/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e3d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/4k3/8/3PK3/8/8/8 b - - 0 1",
      "pergunta": "Salve o empate: qual é o lance do rei preto?",
      "solucao": [
       "e6d6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Bispos de cores opostas, um peão a mais. O resultado mais comum é…",
     "opcoes": [
      "Empate",
      "Vitória"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "8/1Q6/7K/2k5/8/8/6p1/8 w - - 0 1",
     "pergunta": "Capture o peão preto com a dama branca",
     "solucao": [
      "b7g2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Dama contra peão de torre na 7ª, com o rei preto no canto, costuma ser…",
     "opcoes": [
      "Empate",
      "Vitória"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Trocar peças quando está na frente",
   "icone": "🔄",
   "ilustra": "balanca",
   "objetivo": "Usar a regra de ouro: quem tem vantagem de material troca peças (não peões) e entra num final mais fácil de vencer.",
   "atividade": "Partidas com um peão a mais para um lado. Quem está na frente tenta trocar peças; quem está atrás tenta evitar as trocas.",
   "abertura": "Está ganhando? Então troque!",
   "teoria": [
    {
     "fen": "8/8/6p1/3rk2p/P7/4K1PP/8/3R4 w - - 0 1",
     "texto": "As brancas têm um peão a mais. Com as torres no tabuleiro, as pretas ainda lutam. Sem elas, o final de peões fica fácil.",
     "pose": "apresentando",
     "ilustra": "balanca"
    },
    {
     "fen": "8/8/6p1/3rk2p/P7/4K1PP/8/3R4 w - - 0 1",
     "texto": "A regra: quem está na frente **troca peças**. Aqui, Txd5+ e o rei preto recaptura.",
     "animacao": [
      "d1d5",
      "e5d5"
     ]
    },
    {
     "fen": "8/8/6p1/3k3p/P7/4K1PP/8/8 w - - 0 1",
     "texto": "Agora o peão branco de a é um passado afastado: o rei preto vai atrás dele e o rei branco come os peões do outro lado.",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "k7/8/8/PK6/8/8/8/8 w - - 0 1",
     "texto": "Mas **não troque peões**: quanto menos peões, mais fácil o empate para quem está atrás. Aqui sobrou só o peão branco de a, e o rei preto chegou ao canto a8: é empate, mesmo com o peão a mais.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/6p1/3rk2p/P7/4K1PP/8/3R4 b - - 0 1",
     "texto": "E quem está atrás faz o contrário: **evita as trocas** e procura complicar. Se fosse a vez das pretas, a torre preta sairia da coluna d para não ser trocada.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "d5",
       "para": "a5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na frente, **troque peças, guarde os peões**. Atrás, evite as trocas.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Trocar ou não?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Você tem um peão a mais. O que trocar?",
      "opcoes": [
       "Peças",
       "Peões"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5kp1/4r2p/P6P/5KP1/8/4R3 w - - 0 1",
      "pergunta": "Capture a torre preta e entre no final de peões",
      "solucao": [
       "e1e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Você tem um peão a menos. O que você faz?",
      "opcoes": [
       "Evita trocar peças",
       "Troca tudo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/7p/3k2p1/2r5/1P6/3K2PP/8/2R5 w - - 0 1",
      "pergunta": "Capture a torre preta e entre no final de peões",
      "solucao": [
       "c1c5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/6pp/4k3/3r4/8/P7/3RK1PP/8 w - - 0 1",
     "pergunta": "Capture a torre preta e entre no final de peões",
     "solucao": [
      "d2d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que não trocar peões quando está na frente?",
     "opcoes": [
      "Com poucos peões, é mais fácil empatar",
      "Porque peão vale pouco"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Um peão a mais num final de peões costuma…",
     "opcoes": [
      "Vencer",
      "Empatar sempre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "Zugzwang: a obrigação de jogar",
   "icone": "⏳",
   "ilustra": "aperto",
   "objetivo": "Reconhecer o zugzwang nos finais: posições em que qualquer lance piora, e usar o lance de espera para passar a vez ao adversário.",
   "atividade": "Duplas: o professor monta posições de rei e peão. Antes de jogar, a dupla diz: quem está em zugzwang?",
   "abertura": "Às vezes, a melhor jogada seria não jogar!",
   "teoria": [
    {
     "fen": "8/3k4/8/3K4/3P4/8/8/8 b - - 0 1",
     "texto": "**Zugzwang**: as pretas jogam e qualquer lance piora. O rei preto tem que sair da frente, e o rei branco entra.",
     "pose": "apresentando",
     "ilustra": "aperto"
    },
    {
     "fen": "8/3k4/8/3K4/3P4/8/8/8 w - - 0 1",
     "texto": "Mesma posição, mas as brancas jogam: agora elas é que estão presas. O rei branco tem que recuar e é empate.",
     "pose": "pensativo"
    },
    {
     "fen": "8/3k4/8/3K3p/3P4/7P/8/8 w - - 0 1",
     "texto": "O lance de **espera** (ou de **tempo**): um lance que não muda nada, só para passar a vez ao adversário. Aqui as brancas jogam, mas têm um peão em h3 que pode andar.",
     "pose": "atencao",
     "setas": [
      {
       "de": "h3",
       "para": "h4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/3k4/8/3K3p/3P4/7P/8/8 w - - 0 1",
     "texto": "O peão branco vai para h4 e agora as pretas é que jogam: o rei preto tem que sair da frente e o rei branco entra. No final de peões, um peão que ainda pode andar uma casa é uma reserva de tempo valiosa. Não gaste à toa!",
     "pose": "pensativo",
     "animacao": [
      "h3h4",
      "d7c7",
      "d5e6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **zugzwang** = obrigação de jogar que piora. Use lances de **espera** para pôr o adversário nele.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Zugzwang",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/2k5/8/3KP3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "d4e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Zugzwang é…",
      "opcoes": [
       "Ter que jogar quando qualquer lance piora",
       "Estar em xeque"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/3k4/8/4PK2/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "f4f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Lance de espera serve para…",
      "opcoes": [
       "Passar a vez ao adversário",
       "Dar xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3k4/8/8/2K5/4P3/8/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "c5d6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Num final de peões, um peão que ainda pode andar é…",
     "opcoes": [
      "Uma reserva de tempo",
      "Um peão fraco"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "8/3k4/8/5K2/4P3/8/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "f5f6"
     ]
    }
   ]
  },
  {
   "id": "8-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "O plano no final",
   "icone": "🧠",
   "ilustra": "mapa",
   "objetivo": "Juntar as ideias do ano num plano: centralizar o rei, ativar a torre, criar e empurrar o peão passado.",
   "atividade": "Partidas a partir de um final de torres com um peão passado. Antes de começar, cada um escreve o plano em três passos.",
   "abertura": "No final, quem tem plano vence. Quem não tem, fica perdido!",
   "teoria": [
    {
     "fen": "r7/5pk1/6p1/8/P7/6P1/5PK1/R7 w - - 0 1",
     "texto": "Um final de torres com um peão passado para as brancas. Qual é o plano?",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "r7/5pk1/6p1/8/P7/6P1/5PK1/R7 w - - 0 1",
     "texto": "Passo 1: a torre branca **atrás** do peão passado (Tarrasch). Ela já está lá!",
     "destaques": [
      {
       "casas": [
        "a1",
        "a4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r7/5pk1/6p1/8/P7/6P1/5PK1/R7 w - - 0 1",
     "texto": "Passo 2: o **rei** sobe para ajudar. Passo 3: o peão **avança**, com a torre empurrando.",
     "setas": [
      {
       "de": "g2",
       "para": "f3",
       "cor": "verde"
      },
      {
       "de": "a4",
       "para": "a5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Sempre faça três perguntas: onde está meu rei? Minha torre está ativa? Tenho um peão passado?",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo do plano: **rei ativo**, **torre ativa**, **peão passado avançando**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O plano",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é o primeiro passo do plano num final?",
      "opcoes": [
       "Ativar o rei e as peças",
       "Trocar todos os peões"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r7/5pk1/6p1/P7/8/6P1/5PK1/R7 w - - 0 1",
      "pergunta": "Avance o peão passado das brancas",
      "solucao": [
       "a5a6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1r6/5pk1/6p1/8/1P6/6P1/5PK1/7R w - - 0 1",
      "pergunta": "Leve a torre branca para b1, atrás do peão passado",
      "solucao": [
       "h1b1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Três perguntas do final: rei ativo, torre ativa e…",
      "opcoes": [
       "Peão passado",
       "Roque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "2r3k1/5pp1/8/8/2P5/8/5PP1/2R3K1 w - - 0 1",
     "pergunta": "Avance o peão passado das brancas",
     "solucao": [
      "c4c5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A torre fica melhor…",
     "opcoes": [
      "Atrás do peão passado",
      "Na frente dele"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei no final deve…",
     "opcoes": [
      "Ir para o centro e ajudar",
      "Ficar no canto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "O estudo de Réti",
   "icone": "🪄",
   "ilustra": "estrela",
   "objetivo": "Conhecer o estudo de Réti (1921): o rei branco persegue dois objetivos ao mesmo tempo, andando na diagonal, e salva uma posição que parece perdida.",
   "atividade": "Cada dupla monta o estudo de Réti e tenta empatar com as brancas. Depois, o professor mostra a solução e todos repetem.",
   "abertura": "Um rei que parece longe de tudo… e salva a partida!",
   "teoria": [
    {
     "fen": "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
     "texto": "O estudo de **Réti**: o rei branco de h8 parece longe do peão preto de h5 e longe de ajudar o peão branco de c6. As brancas jogam e empatam!",
     "pose": "apresentando",
     "ilustra": "estrela"
    },
    {
     "fen": "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
     "texto": "O segredo: o rei anda na **diagonal**, chegando mais perto do peão preto **e** do peão branco ao mesmo tempo.",
     "setas": [
      {
       "de": "h8",
       "para": "g7",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
     "texto": "Rg7, h4, Rf6! Agora, se o peão preto correr, o rei branco entra no quadrado; se o rei preto pegar o peão de c6, o rei branco chega a tempo.",
     "animacao": [
      "h8g7",
      "h5h4",
      "g7f6",
      "h4h3",
      "f6e7",
      "h3h2",
      "c6c7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Na diagonal, o rei anda tão rápido quanto em linha reta: ele pode **cuidar de duas coisas** de uma vez.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo de Réti: o rei na **diagonal** persegue dois objetivos ao mesmo tempo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Réti",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "No estudo de Réti, o rei branco anda…",
      "opcoes": [
       "Na diagonal, perto dos dois peões",
       "Em linha reta atrás do peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "K7/8/5P1k/p7/8/8/8/8 w - - 0 1",
      "pergunta": "Salve o empate: leve o rei branco para b7",
      "solucao": [
       "a8b7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que a diagonal é boa para o rei?",
      "opcoes": [
       "Ele anda tão rápido quanto em linha reta e cuida de duas coisas",
       "Porque o bispo não alcança"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/7P/K1p5/8/7k b - - 0 1",
     "pergunta": "Salve o empate: leve o rei preto para g2",
     "solucao": [
      "h1g2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O estudo de Réti ensina que o rei pode…",
     "opcoes": [
      "Perseguir dois objetivos ao mesmo tempo",
      "Andar duas casas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "A posição de Saavedra",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Conhecer a posição de Saavedra (1895): a subpromoção a torre para evitar o afogamento e vencer.",
   "atividade": "Cada dupla monta a posição de Saavedra e joga até o fim. Quem chegar à subpromoção ganha um ponto extra.",
   "abertura": "Promover a… torre? Sim! Às vezes a dama empata e a torre vence!",
   "teoria": [
    {
     "fen": "8/8/1KP5/3r4/8/8/8/k7 w - - 0 1",
     "texto": "A posição de **Saavedra**: o peão branco de c6 quer promover. A torre preta vai dar xeques.",
     "pose": "apresentando",
     "ilustra": "castelo"
    },
    {
     "fen": "8/8/1KP5/3r4/8/8/8/k7 w - - 0 1",
     "texto": "c7! A torre preta dá xeques e o rei branco sobe até c2, fugindo dos xeques.",
     "animacao": [
      "c6c7",
      "d5d6",
      "b6b5",
      "d6d5",
      "b5b4",
      "d5d4",
      "b4b3",
      "d4d3",
      "b3c2",
      "d3d4"
     ]
    },
    {
     "fen": "8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1",
     "texto": "Agora a armadilha: se c8=D, a torre preta vai para c4 com xeque e, se a dama captura, o rei preto fica **afogado**!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "c4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1",
     "texto": "A solução: c8=**T**! Promover a **torre**: sem dama, não há afogamento.",
     "pose": "surpreso",
     "animacao": [
      "c7c8r"
     ]
    },
    {
     "fen": "2R5/8/8/8/r7/1K6/8/k7 b - - 0 1",
     "texto": "Depois da torre, a torre preta foge para a4 e o rei branco ataca: Rb3! Ameaça mate em c1 e a torre preta. As brancas vencem.",
     "destaques": [
      {
       "casas": [
        "c1",
        "a4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo de Saavedra: antes de promover, veja se a dama **afoga** o rei. Às vezes, a **torre** é melhor!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Saavedra",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Em Saavedra, por que não promover a dama?",
      "opcoes": [
       "A torre preta força o afogamento",
       "A dama seria capturada de graça"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "3r4/2P5/1K6/8/8/8/8/k7 w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "c7d8q"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Subpromoção é…",
      "opcoes": [
       "Promover a uma peça que não é a dama",
       "Promover duas vezes"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Na posição de Saavedra, o peão branco vira…",
     "opcoes": [
      "Torre",
      "Dama"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de promover a dama, o que você confere?",
     "opcoes": [
      "Se o rei adversário fica afogado",
      "Se a dama está protegida"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Triangulação: perder um tempo",
   "icone": "🔺",
   "ilustra": "tres",
   "objetivo": "Reconhecer o zugzwang mútuo (quem tem a vez perde) e usar a triangulação: o rei faz um caminho de dois lances em vez de um para passar a vez ao adversário.",
   "atividade": "Duplas: montem a posição dos peões de d5 e d6 com o rei branco em b4 e o rei preto em c7. Um tenta vencer com as brancas, o outro defende; depois troquem.",
   "abertura": "Às vezes, no final, quem tem a vez perde. E se desse para passar a vez?",
   "teoria": [
    {
     "fen": "8/1k6/3p4/1K1P4/8/8/8/8 b - - 0 1",
     "texto": "Peões travados em d5 e d6. Rei branco em b5, rei preto em b7, e as **pretas jogam**: qualquer lance do rei preto abre caminho para o rei branco entrar, ganhar o peão de d6 e vencer.",
     "pose": "apresentando",
     "ilustra": "tres",
     "destaques": [
      {
       "casas": [
        "d6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/1k6/3p4/1K1P4/8/8/8/8 w - - 0 1",
     "texto": "A mesma posição com as **brancas** jogando é empate: o rei branco precisa sair de b5 e o preto se ajeita. Quem tem a vez perde: é o **zugzwang mútuo**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "b5",
        "b7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/2k5/3p4/3P4/1K6/8/8/8 w - - 0 1",
     "texto": "Agora o rei branco está em b4. O lance direto, rei em b5, é um erro: o rei preto responde b7 e a vez fica com as brancas. Empate!",
     "setas": [
      {
       "de": "b4",
       "para": "b5",
       "cor": "vermelho"
      },
      {
       "de": "c7",
       "para": "b7",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/2k5/3p4/3P4/1K6/8/8/8 w - - 0 1",
     "texto": "**Triangulação**: o rei branco vai a a5 e só depois a b5. Gasta dois lances em vez de um, e chega a b5 com as **pretas** jogando!",
     "destaques": [
      {
       "casas": [
        "b4",
        "a5",
        "b5"
       ],
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "b4a5",
      "c7b7",
      "a5b5"
     ]
    },
    {
     "fen": "8/5k2/4p3/4P3/6K1/8/8/8 w - - 0 1",
     "texto": "Sua vez: o mesmo do outro lado do tabuleiro. Faça a triangulação!",
     "pose": "curioso",
     "interativo": {
      "lance": "g4h5",
      "acerto": "Triângulo! Agora quem fica sem lance bom é o rei preto."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: se a posição boa precisa das **pretas** jogando, faça o rei dar a volta por um triângulo para passar a vez.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Triangulação",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/2k5/3p4/3P4/K7/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "a4a5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5k2/4p3/4P3/7K/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "h4h5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2k5/3p4/1K1P4/8/8/8/8 b - - 0 1",
      "pergunta": "Salve o empate: qual é o lance do rei preto?",
      "solucao": [
       "c7b7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O que é zugzwang mútuo?",
      "opcoes": [
       "Uma posição em que quem tem a vez perde",
       "Uma posição em que os dois reis estão em xeque",
       "Um empate por afogamento"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Para que serve a triangulação?",
      "opcoes": [
       "Para passar a vez ao adversário",
       "Para ganhar um peão a mais",
       "Para dar xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/5k2/4p3/4P1K1/8/8/8/8 b - - 0 1",
     "pergunta": "Salve o empate: qual é o lance do rei preto?",
     "solucao": [
      "f7g7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/2k5/3p4/K2P4/8/8/8/8 w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
     "solucao": [
      "a5a6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No triângulo b4, a5, b5, quantos lances o rei branco gasta para chegar a b5?",
     "opcoes": [
      "Dois",
      "Um",
      "Três"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: festival de finais",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar os finais do ano: peões, torre, peças menores, dama, técnica e estudos famosos.",
   "atividade": "Festival de finais: cada aluno escolhe seu final favorito do ano e o ensina a um colega no tabuleiro.",
   "abertura": "Que ano! Vamos relembrar os finais mais bonitos.",
   "teoria": [
    {
     "fen": "8/8/3k4/8/3K4/4P3/8/8 w - - 0 1",
     "texto": "1º bimestre: **finais de peões** (oposição, rei ativo, passado afastado, ruptura e corrida).",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "6k1/pp3p2/8/8/8/8/PP3P2/6K1 w - - 0 1",
     "texto": "**Aula 3, O rei ativo: atacar os peões:** No final, sem damas, o rei não corre perigo de mate. Então ele vai para o **centro**, onde alcança os dois lados.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e4",
        "d5",
        "e5"
       ],
       "cor": "verde"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/8/8/5P2/1p6/8/8/k5K1 w - - 0 1",
     "texto": "**Aula 6, Corrida de peões: quem chega primeiro:** Corrida: o peão branco de f5 e o peão preto de b4 correm para promover. As brancas jogam.",
     "setas": [
      {
       "de": "f5",
       "para": "f6",
       "cor": "amarelo"
      },
      {
       "de": "b4",
       "para": "b3",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
     "texto": "**Aula 10, A posição de Lucena: construir a ponte:** Primeiro, a torre branca dá xeque e **afasta o rei preto**: Td1+ e o rei preto vai para e7.",
     "animacao": [
      "c1d1",
      "d7e7"
     ]
    },
    {
     "fen": "k6K/8/8/8/8/3N4/2p5/8 w - - 0 1",
     "texto": "**Aula 18, Cavalo contra peão:** O cavalo branco de d3 vigia c1, a casa de promoção do peão preto. Se o peão virar dama, o cavalo a captura.",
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
     "fen": "7k/8/4B1K1/8/8/8/3B4/8 w - - 0 1",
     "texto": "**Aula 22, Mate com dois bispos:** No canto, o mate: o rei branco segura g7 e h7, o bispo branco de e6 segura g8, e o outro dá o xeque na diagonal longa.",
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
     "fen": "8/3k4/8/3K3p/3P4/7P/8/8 w - - 0 1",
     "texto": "**Aula 26, Zugzwang: a obrigação de jogar:** O lance de **espera** (ou de **tempo**): um lance que não muda nada, só para passar a vez ao adversário. Aqui as brancas jogam, mas têm um peão em h3 que pode andar.",
     "setas": [
      {
       "de": "h3",
       "para": "h4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/1KP5/3r4/8/8/8/k7 w - - 0 1",
     "texto": "**Aula 29, A posição de Saavedra:** c7! A torre preta dá xeques e o rei branco sobe até c2, fugindo dos xeques.",
     "animacao": [
      "c6c7",
      "d5d6",
      "b6b5",
      "d6d5",
      "b5b4",
      "d5d4",
      "b4b3",
      "d4d3",
      "b3c2",
      "d3d4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "2º bimestre: **finais de torre** (corte do rei, Lucena, Philidor, torre ativa e Tarrasch).",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "3º bimestre: **peças menores e dama** (cor errada, cavalo contra peão, cores opostas, dois bispos).",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "4º bimestre: **técnica** (trocar quando está na frente, zugzwang, o plano) e os estudos de **Réti** e **Saavedra**.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, **o rei é forte**, a **técnica** decide e conhecer as posições-chave poupa muito tempo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/5k2/8/6K1/4P3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "g5f5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3K4/3P1k2/8/8/8/8/4R3/2r5 w - - 0 1",
      "pergunta": "Leve a torre branca para a 4ª fileira: construa a ponte",
      "solucao": [
       "e2e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/1R6/8/4K3/4P3/8/8/7r b - - 0 1",
      "pergunta": "Defenda: leve a torre preta para a 6ª fileira",
      "solucao": [
       "h1h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/7B/8/4B3/1K6/8/k7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h6g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Lucena vence com a ponte. Philidor…",
      "opcoes": [
       "Empata com a torre na 3ª fileira",
       "Vence com xeques"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/ppp4k/8/PPP5/8/8/8/7K w - - 0 1",
     "pergunta": "As brancas jogam e vencem. Qual é o lance?",
     "solucao": [
      "b5b6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Em Saavedra, o peão vira…",
     "opcoes": [
      "Torre, para evitar o afogamento",
      "Dama"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "No final, o rei…",
     "opcoes": [
      "É uma peça forte e ativa",
      "Fica escondido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "8-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o ano com um torneio, aplicando nos finais tudo o que foi aprendido.",
   "atividade": "Torneio de encerramento da turma, em partidas normais. Quem vencer um final de torre ou salvar um empate difícil ganha um ponto extra na tabela de finais.",
   "abertura": "O último torneio do ano. Joguem até o fim: os finais decidem!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O torneio de encerramento! Lembrem: o jogo só acaba no **mate** ou no **empate**. Joguem o final com calma.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "**Aula 5, Ruptura: três peões contra três:** A **ruptura**: b6! Se axb6, então c6; se cxb6, então a6. Um peão branco passa.",
     "animacao": [
      "b5b6",
      "a7b6",
      "c5c6",
      "b7c6",
      "a5a6"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "6k1/pp3pp1/8/8/8/6P1/5PK1/R7 w - - 0 1",
     "texto": "**Aula 12, A torre ativa e a 7ª fileira:** Nos finais de torre, a torre **ativa** vale mais que um peão. A torre branca quer entrar na 7ª fileira.",
     "destaques": [
      {
       "casas": [
        "a7",
        "b7",
        "f7",
        "g7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/3k1b2/3P4/2P2K2/3B4/8/8 w - - 0 1",
     "texto": "**Aula 20, Bispos de cores opostas:** As brancas têm dois peões a mais, mas o rei preto e o bispo preto **bloqueiam** nas casas escuras: os peões brancos não passam. É empate!",
     "destaques": [
      {
       "casas": [
        "c5",
        "d6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
     "texto": "**Aula 28, O estudo de Réti:** O segredo: o rei anda na **diagonal**, chegando mais perto do peão preto **e** do peão branco ao mesmo tempo.",
     "setas": [
      {
       "de": "h8",
       "para": "g7",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Num final difícil, procurem a posição-chave: Lucena, Philidor, oposição, cor errada…",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte, e parabéns pelo ano!",
     "pose": "comemorando"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "R7/P3k3/8/8/8/7K/r7/8 w - - 0 1",
      "pergunta": "Ache o truque da torre branca",
      "solucao": [
       "a8h8"
      ],
      "livre": true
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/4k3/8/8/3KP3/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "d2e3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Bispos de cores opostas costumam…",
      "opcoes": [
       "Empatar",
       "Vencer"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/1Q6/5K2/8/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "b7g7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que fazer no final com vantagem?",
     "opcoes": [
      "Trocar peças e guardar os peões",
      "Trocar todos os peões"
     ],
     "correta": 0
    }
   ]
  }
 ]
};
