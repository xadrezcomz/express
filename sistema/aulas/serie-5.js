// Gerado por ferramentas/gera-aulas.js 5 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['5'] = {
 "serie": "5",
 "nome": "5º ano",
 "idade": "10 e 11 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano da estratégia e dos torneios: anotação, relógio, empates e regras de torneio no 1º bimestre; peças no lugar certo (colunas abertas, 7ª fileira, bispo bom e ruim, casas fortes) no 2º; estrutura de peões no 3º; plano, trocas e análise no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Revisão e regras de torneio",
  "As peças no lugar certo",
  "Estrutura de peões",
  "O plano e a partida inteira"
 ],
 "aulas": [
  {
   "id": "5-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: as peças e as regras",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate, o afogamento e os lances especiais.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances especiais quando aparecerem.",
   "abertura": "Bem-vindos ao 5º ano! Este é o ano da estratégia e dos torneios, mas antes a gente relembra tudo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 5º ano: o ano da **estratégia** e dos **torneios**! Antes, vamos relembrar tudo.",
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
     "texto": "Neste ano a gente aprende a **pensar** a partida: onde pôr cada peça e qual é o plano. Resumo de hoje: cada peça tem o seu movimento, o rei nunca fica em xeque e o objetivo é o xeque-mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "casa",
      "fen": "1k6/8/8/4N3/8/8/8/7K w - - 0 1",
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
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 1,
      "fen": "7k/5K2/8/8/8/8/8/7R b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/1K6/8/8/8/8/7Q w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h1h8"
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
      "fen": "7k/5K2/6Q1/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais são os lances especiais?",
      "opcoes": [
       "Roque, en passant e promoção",
       "Garfo, cravada e espeto"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/8/6K1/8/8/8/8/R7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "a1a8"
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
     "fen": "k1Q5/8/1K6/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "casa",
     "fen": "7k/8/8/3B4/8/8/8/K7 w - - 0 1",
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
   "id": "5-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Anotação completa da partida",
   "icone": "✍️",
   "ilustra": "mapa",
   "objetivo": "Anotar a partida inteira: peças, capturas, xeques, roques e promoções, na notação algébrica.",
   "atividade": "Partidas com anotação obrigatória. No fim, as duplas trocam as súmulas e conferem se dá para reproduzir a partida.",
   "abertura": "Em torneio, todo lance é escrito. Quem anota bem pode estudar as próprias partidas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Anotar é escrever cada lance da partida. Em torneio, todos os lances vão para a **súmula**, uma folha com o nome dos jogadores e duas colunas: brancas e pretas. Para isso, cada casa tem um nome: a **letra da coluna** e o **número da fileira**.",
     "pose": "apresentando",
     "ilustra": "mapa",
     "destaques": [
      {
       "casas": [
        "e4",
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Cada peça tem uma letra: **R** rei, **D** dama, **T** torre, **B** bispo, **C** cavalo. O **peão** não tem letra: para ele, escreve-se só a casa.",
     "destaques": [
      {
       "casas": [
        "e1",
        "e8"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "d1",
        "d8"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "a1",
        "h1",
        "a8",
        "h8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O lance do peão é a casa onde ele chega. O peão branco foi para e4: escreve-se **e4**. O peão preto respondeu indo para e5: **e5**.",
     "animacao": [
      "e2e4",
      "e7e5"
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "Para as outras peças: a **letra** e a **casa de chegada**. O cavalo branco foi para f3: **Cf3**. O cavalo preto foi para c6: **Cc6**. Na súmula, isso fica: **1. e4 e5 2. Cf3 Cc6**.",
     "animacao": [
      "g1f3",
      "b8c6"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 1",
     "texto": "A **captura** usa um **x**. O peão preto de e5 capturou em d4: como o peão não tem letra, escreve-se a coluna de onde ele saiu, **exd4**. Depois o cavalo branco capturou em d4: **Cxd4**.",
     "animacao": [
      "e5d4",
      "f3d4"
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "O **xeque** ganha um **+** no fim do lance, como **Bb5+**. O **xeque-mate** ganha um **#**: aqui a dama branca captura em f7 e é mate, **Dxf7#**.",
     "pose": "atencao",
     "animacao": [
      "h5f7"
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "O roque tem um símbolo só dele: o **roque pequeno** é **O-O** e o **roque grande** é **O-O-O**. Aqui as brancas fizeram O-O.",
     "animacao": [
      "e1g1"
     ]
    },
    {
     "fen": "8/4P3/7k/8/8/8/8/1K6 w - - 0 1",
     "texto": "Na **promoção**, escreve-se a casa e a letra da peça nova. O peão branco chega a e8 e vira dama: **e8=D**.",
     "animacao": [
      "e7e8q"
     ]
    },
    {
     "fen": "6k1/8/8/8/8/5N2/8/1N4K1 w - - 0 1",
     "texto": "Quando **duas peças iguais** podem ir para a mesma casa, diga de onde saiu a que jogou. Os dois cavalos brancos alcançam d2: se for o de b1, escreve-se **Cbd2**; se for o de f3, **Cfd2**.",
     "setas": [
      {
       "de": "b1",
       "para": "d2",
       "cor": "verde"
      },
      {
       "de": "f3",
       "para": "d2",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "d2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão é só a casa; as outras peças, letra mais casa; **x** captura, **+** xeque, **#** mate, **O-O** e **O-O-O** os roques. Anote **depois** de jogar, lance por lance, e com a súmula você reproduz a partida para estudar.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Anotação",
    "itens": [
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
      "pergunta": "Como se anota o roque pequeno?",
      "opcoes": [
       "O-O",
       "O-O-O",
       "R-g1"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão de d7 chega a d8 e vira dama. Como se anota?",
      "opcoes": [
       "d8=D",
       "Dd8",
       "d8+"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual símbolo indica xeque-mate?",
      "opcoes": [
       "#",
       "+",
       "x"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Como se anota a dama indo para h5?",
     "opcoes": [
      "Dh5",
      "Rh5",
      "Qh5"
     ],
     "correta": 0
    },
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
     "pergunta": "Como se anota o roque grande?",
     "opcoes": [
      "O-O-O",
      "O-O",
      "R-c1"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que anotar a partida?",
     "opcoes": [
      "Para estudar a partida depois e resolver dúvidas",
      "Para jogar mais rápido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "O relógio de xadrez",
   "icone": "⏱️",
   "ilustra": "alarme",
   "objetivo": "Usar o relógio de xadrez: apertar com a mesma mão que jogou, controlar o tempo e saber o que acontece quando ele acaba.",
   "atividade": "Partidas com relógio (10 minutos para cada um). Regra da aula: apertar o relógio sempre com a mão que mexeu a peça.",
   "abertura": "Em torneio, cada jogador tem um tempo. Vamos aprender a usar o relógio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Em torneio, cada jogador tem um **tempo** para a partida inteira, marcado pelo **relógio de xadrez**. Ele tem dois mostradores, um para cada jogador, e só corre o tempo de **quem tem a vez**.",
     "pose": "apresentando",
     "ilustra": "alarme"
    },
    {
     "fen": "inicial",
     "texto": "Quem joga de pretas liga o relógio, e o tempo das brancas começa a correr. A partir daí: você faz o lance, **solta a peça** e **aperta o relógio com a mesma mão** que jogou. Só então o tempo do adversário corre.",
     "pose": "pensativo",
     "animacao": [
      "e2e4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "O ritmo é escrito assim: **\"10 minutos\"** quer dizer 10 minutos para cada um na partida toda. **\"15+10\"** quer dizer 15 minutos e mais **10 segundos de bônus** a cada lance feito: é o **incremento**, que ajuda quem está apertado.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Os nomes dos ritmos: **bullet**, com 1 ou 2 minutos; **blitz**, de 3 a 5; **rápido**, de 10 a 60; e **clássico**, com mais de uma hora para cada um. Nas aulas, o mais comum é rápido ou blitz.",
     "pose": "pensativo"
    },
    {
     "fen": "8/8/5k2/8/3K4/4N3/8/8 w - - 0 1",
     "texto": "Quando o tempo de alguém acaba, ele **perde**, mas só se o adversário ainda puder dar mate. Aqui as pretas só têm o rei: se o tempo das brancas acabar, a partida é **empate**, porque um rei sozinho nunca dá mate.",
     "pose": "atencao",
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
     "fen": "3r4/8/5k2/8/3K4/4N3/8/8 w - - 0 1",
     "texto": "Já aqui as pretas têm uma torre, que dá mate com a ajuda do rei. Se o tempo das brancas acabar nesta posição, as brancas **perdem**, mesmo tendo uma peça a mais.",
     "destaques": [
      {
       "casas": [
        "d8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Usar bem o tempo: jogue rápido o que você **já conhece** (a abertura), pense mais nos **momentos importantes** (uma tática, uma troca, um ataque) e nunca deixe sobrar pouco tempo para o final, onde cada lance conta.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: o relógio marca o tempo de quem tem a vez; jogue, solte a peça e aperte com a mesma mão; tempo esgotado perde, a não ser que o adversário não possa dar mate.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relógio",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Com qual mão você aperta o relógio?",
      "opcoes": [
       "A mesma que mexeu a peça",
       "Qualquer uma"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O seu tempo acabou e o adversário tem dama e rei. Resultado?",
      "opcoes": [
       "Você perde",
       "Empate"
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
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando o relógio do adversário corre?",
      "opcoes": [
       "Depois que você joga e aperta",
       "O tempo todo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a melhor forma de usar o tempo?",
      "opcoes": [
       "Guardar tempo para o meio-jogo e o final",
       "Gastar tudo na abertura"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "pergunta": "Pode apertar o relógio antes de terminar o lance?",
     "opcoes": [
      "Não: primeiro termina o lance, depois aperta",
      "Sim"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Em uma partida de 10 minutos, cada jogador tem…",
     "opcoes": [
      "10 minutos",
      "5 minutos"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O que acontece quando o tempo acaba?",
     "opcoes": [
      "Quem ficou sem tempo perde (se o outro puder dar mate)",
      "A partida recomeça"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "Os empates no xadrez",
   "icone": "🤝",
   "ilustra": "empate",
   "objetivo": "Conhecer todos os empates: afogamento, acordo, repetição de posição, regra dos 50 lances e material insuficiente.",
   "atividade": "Partidas em que, ao terminar empatada, a dupla precisa dizer qual dos cinco tipos de empate aconteceu.",
   "abertura": "Nem toda partida tem vencedor. Vamos conhecer os cinco tipos de empate!",
   "teoria": [
    {
     "fen": "7k/5K2/6Q1/8/8/8/8/8 b - - 0 1",
     "texto": "A partida pode terminar empatada de **cinco** jeitos. O primeiro é o **afogamento**: quem tem a vez **não** está em xeque e não tem nenhum lance permitido. Aqui o rei preto não pode ir para g8, g7 nem h7.",
     "pose": "apresentando",
     "ilustra": "empate",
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
     "fen": "2r3k1/5ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1",
     "texto": "O segundo é o **acordo**: um jogador oferece o empate e o outro aceita. Quem oferece faz isso logo **depois de jogar**, antes de apertar o relógio. Numa posição igual como esta, com o mesmo material dos dois lados, é comum.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c1",
        "c8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/6pp/5n2/8/8/5N2/6PP/6K1 w - - 0 1",
     "texto": "O terceiro é a **repetição**: a **mesma posição** aparece **três vezes**, com o mesmo jogador para jogar. Os cavalos vão e voltam, e a posição se repete.",
     "animacao": [
      "f3g5",
      "f6g4",
      "g5f3",
      "g4f6"
     ]
    },
    {
     "fen": "6k1/6pp/5n2/8/8/5N2/6PP/6K1 w - - 0 1",
     "texto": "Por que vale empate? Se nenhum dos dois consegue (ou quer) fazer outra coisa, a partida não sairia do lugar. Por isso o **xeque perpétuo**, que veremos na próxima aula, também acaba em empate por repetição.",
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
     "texto": "O quarto é a **regra dos 50 lances**: se os dois jogadores fizerem **50 lances** cada um **sem nenhuma captura** e **sem mexer nenhum peão**, a partida pode ser declarada empate. Uma captura ou um lance de peão começa a contagem de novo.",
     "pose": "atencao"
    },
    {
     "fen": "8/8/5k2/8/8/2KB4/8/8 w - - 0 1",
     "texto": "O quinto é o **material insuficiente**: nenhum dos dois tem peças para dar mate. Rei e bispo contra rei **não** dão mate, por mais que tentem.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d3"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/5k2/8/8/2KN4/8/8 w - - 0 1",
     "texto": "Rei e cavalo contra rei também não dão mate. Mas atenção: rei e **torre**, rei e **dama** ou rei e **dois bispos** contra rei **dão** mate, e aí a partida continua!",
     "destaques": [
      {
       "casas": [
        "d3"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo dos cinco empates: **afogamento**, **acordo**, **repetição** três vezes, **50 lances** sem captura nem lance de peão, e **material insuficiente**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Empates",
    "itens": [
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
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 2,
      "fen": "k7/1R6/1K6/8/8/8/8/8 b - - 0 1"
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
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Rei e dois cavalos contra rei sozinho: dá para forçar o mate?",
     "opcoes": [
      "Não: é empate",
      "Sim, sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Os dois jogadores combinaram o empate. Que empate é esse?",
     "opcoes": [
      "Por acordo",
      "Por afogamento"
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
     "pergunta": "Rei e bispo contra rei e bispo: resultado?",
     "opcoes": [
      "Empate: material insuficiente",
      "Ganha quem jogar primeiro"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "Xeque perpétuo",
   "icone": "♾️",
   "ilustra": "empate",
   "objetivo": "Salvar uma posição perdida com xeques sem fim: o xeque perpétuo leva ao empate por repetição.",
   "atividade": "Partidas com material desigual (um lado com uma torre a mais). Quem está atrás procura xeques que nunca acabam.",
   "abertura": "Perdendo muito? Às vezes dá para empatar com xeques que nunca acabam!",
   "teoria": [
    {
     "fen": "6rk/7p/8/8/8/5Q1P/r4PPK/1q6 w - - 0 1",
     "texto": "As pretas têm dama e torre a mais e ameaçam mate. Mas a dama branca tem um truque: **xeques sem fim**.",
     "pose": "apresentando",
     "ilustra": "empate"
    },
    {
     "fen": "6rk/7p/8/8/8/5Q1P/r4PPK/1q6 w - - 0 1",
     "texto": "Xeque em f6: a torre preta tapa em g7. Xeque em f8: a torre volta para g8…",
     "animacao": [
      "f3f6",
      "g8g7",
      "f6f8",
      "g7g8"
     ]
    },
    {
     "fen": "5Qrk/7p/8/8/8/7P/r4PPK/1q6 w - - 0 1",
     "texto": "…e tudo se repete. É o **xeque perpétuo**: a posição se repete e a partida termina **empatada**!",
     "pose": "surpreso"
    },
    {
     "fen": "6rk/7p/Q7/8/8/7P/r4PPK/1q6 w - - 0 1",
     "texto": "Sua vez: dê xeque com a dama branca e comece o perpétuo!",
     "pose": "curioso",
     "interativo": {
      "lance": "a6f6",
      "acerto": "Xeque perpétuo à vista!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: perdendo? Procure **xeques que nunca acabam**. Ganhando? Cuidado com o seu rei!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Perpétuo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "kr6/p7/7Q/8/8/P7/KPP4r/6q1 w - - 0 1",
      "pergunta": "Dê xeque com a dama branca e comece o xeque perpétuo",
      "solucao": [
       "h6c6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O xeque perpétuo termina em…",
      "opcoes": [
       "Empate",
       "Vitória de quem dá os xeques"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem procura o xeque perpétuo?",
      "opcoes": [
       "Quem está perdendo",
       "Quem está ganhando"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que o xeque perpétuo é empate?",
      "opcoes": [
       "A mesma posição se repete",
       "Porque acabaram as peças"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Ganhando a partida, o que você confere?",
      "opcoes": [
       "Se o adversário tem xeques sem fim",
       "Se o relógio está bonito"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Depois dos xeques, a torre preta volta para g8. A posição…",
     "opcoes": [
      "Se repete",
      "Muda sempre"
     ],
     "correta": 0,
     "fen": "5Qrk/7p/8/8/8/7P/r4PPK/1q6 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Xeque perpétuo é um tipo de…",
     "opcoes": [
      "Empate por repetição",
      "Xeque-mate"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para fugir do perpétuo, o rei de quem está ganhando precisa…",
     "opcoes": [
      "De um lugar seguro, longe dos xeques",
      "Ficar perto da dama adversária"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas vezes a posição precisa se repetir?",
     "opcoes": [
      "3",
      "10"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "Regras de torneio",
   "icone": "📋",
   "ilustra": "trofeu",
   "objetivo": "Conhecer as regras de torneio: peça tocada é peça jogada, lance ilegal, como chamar o árbitro e como se comportar.",
   "atividade": "Torneio-relâmpago com as regras oficiais: peça tocada, ajusto, relógio e anotação. Um aluno por rodada faz o papel de árbitro.",
   "abertura": "Torneio tem regras. Quem conhece as regras joga tranquilo!",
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
     "fen": "6k1/6pp/8/4p3/4P3/5N2/6PP/6K1 w - - 0 1",
     "texto": "Se você tocar numa peça **do adversário**, precisa **capturá-la**, se der. Aqui, quem tocar no peão preto de e5 tem que capturá-lo: com o cavalo branco, que alcança e5.",
     "pose": "atencao",
     "setas": [
      {
       "de": "f3",
       "para": "e5",
       "cor": "amarelo"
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
     "fen": "6k1/6pp/8/4p3/4P3/5N2/6PP/6K1 w - - 0 1",
     "texto": "Quer só **arrumar** uma peça que ficou torta na casa? Diga **\"ajusto\"** antes de tocar. E o lance termina quando você **solta** a peça na casa nova: depois disso, não dá para voltar atrás.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "f3"
       ],
       "cor": "amarelo"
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
     "fen": "inicial",
     "texto": "O **relógio** se aperta com a **mesma mão** que jogou, e só depois de soltar a peça. Enquanto o seu tempo corre, você pensa; enquanto o do adversário corre, você espera em silêncio.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Durante a partida: **sem conversa**, sem dar palpite nas outras mesas e sem celular. Quer oferecer empate? Faça o seu lance, diga \"empate?\" e aperte o relógio. O adversário responde jogando ou aceitando.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Surgiu uma dúvida ou um problema? **Pare o relógio** e chame o **árbitro**, que é quem decide. Nada de discutir com o adversário!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça tocada é peça jogada; \"ajusto\" antes de arrumar; lance acaba ao soltar a peça; relógio com a mesma mão; silêncio; dúvida é com o árbitro. E no fim, **aperte a mão** do adversário, ganhando ou perdendo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Regras",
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
      "pergunta": "O que dizer antes de arrumar uma peça na casa?",
      "opcoes": [
       "Ajusto",
       "Xeque"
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
      "pergunta": "Surgiu uma dúvida na partida. O que fazer?",
      "opcoes": [
       "Parar o relógio e chamar o árbitro",
       "Discutir com o adversário"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Você tocou numa peça do adversário que pode capturar. E agora?",
      "opcoes": [
       "Precisa capturá-la",
       "Pode jogar outro lance"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "O que fazer no fim da partida?",
     "opcoes": [
      "Apertar a mão do adversário",
      "Sair correndo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Pode falar durante a partida para ajudar o colega da outra mesa?",
     "opcoes": [
      "Não",
      "Sim"
     ],
     "correta": 0
    },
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
     "pergunta": "\"Peça tocada, peça jogada\" vale para…",
     "opcoes": [
      "As suas peças e as do adversário",
      "Só para o rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Abertura: os princípios",
   "icone": "🚀",
   "ilustra": "foguete",
   "objetivo": "Revisar os princípios da abertura: centro, desenvolvimento das peças menores, roque e não mexer a mesma peça duas vezes.",
   "atividade": "Partidas em que, nos primeiros 10 lances, cada jogador ganha um ponto por princípio cumprido (centro, cavalos e bispos fora, roque).",
   "abertura": "Começar bem é meio caminho andado! Vamos revisar os princípios da abertura.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A abertura são os primeiros lances da partida. Quem começa bem chega ao meio-jogo com as peças prontas. Os princípios são quatro: **centro**, **desenvolvimento**, **roque** e **ligar as torres**.",
     "pose": "apresentando",
     "ilustra": "foguete"
    },
    {
     "fen": "inicial",
     "texto": "Primeiro, o **centro**: as casas d4, e4, d5 e e5. Uma peça no centro alcança mais casas, e quem manda no centro tem mais espaço. Por isso os melhores primeiros lances são peões do centro, como e4 e d4.",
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
     "fen": "inicial",
     "texto": "Depois, o **desenvolvimento**: tirar os **cavalos** e os **bispos** da primeira fileira. Os cavalos vão bem para f3 e c6 (ou c3 e f6), olhando para o centro.",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5"
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Aqui os dois lados seguiram os princípios: peão no centro, cavalo e bispo desenvolvidos, e o caminho do rei até a torre já está livre.",
     "destaques": [
      {
       "casas": [
        "e4",
        "f3",
        "c4",
        "e5",
        "c6",
        "c5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Sua vez: faça o roque pequeno com as brancas!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1g1",
      "acerto": "Rei seguro e torre pronta!"
     }
    },
    {
     "fen": "r4rk1/pppq1ppp/2np1n2/2b1p1B1/2B1P1b1/2NP1N2/PPPQ1PPP/R4RK1 w - - 0 1",
     "texto": "Por último, **ligar as torres**: tirar também a dama e o outro bispo, até que as duas torres se vejam na primeira fileira. Aí elas se protegem e podem ir para as colunas abertas.",
     "destaques": [
      {
       "casas": [
        "a1",
        "f1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "O que evitar: tirar a **dama cedo**. Aqui a dama branca saiu no 2º lance e já está sendo atacada pelo peão preto de g6: ela vai ter de fugir, e as pretas seguem se desenvolvendo, ganhando tempo.",
     "pose": "atencao",
     "setas": [
      {
       "de": "g6",
       "para": "h5",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "h5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "Também evite mexer a **mesma peça** várias vezes e deixar o **rei no centro**. Aqui o cavalo branco já deu quatro passos e voltou para casa, enquanto as pretas desenvolveram três peças.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "g1"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "f6",
        "c6",
        "c5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peões no centro, cavalos e bispos para fora, roque cedo e torres ligadas. Sem pressa com a dama e sem mexer a mesma peça à toa. Depois disso, pense no plano!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Princípios",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual destes lances segue os princípios da abertura?",
      "opcoes": [
       "Cf3",
       "h4",
       "Ta3"
      ],
      "correta": 0,
      "fen": "inicial"
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que fazer o roque cedo?",
      "opcoes": [
       "Protege o rei e ativa a torre",
       "Porque é obrigatório"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Tirar a dama logo no começo costuma ser…",
      "opcoes": [
       "Arriscado: ela vira alvo das peças menores",
       "Sempre o melhor"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças saem primeiro?",
      "opcoes": [
       "Cavalos e bispos",
       "Torres"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O que é \"ligar as torres\"?",
      "opcoes": [
       "Tirar as peças do meio para as torres se protegerem",
       "Pôr as torres na mesma coluna do rei"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual princípio as brancas esqueceram?",
     "opcoes": [
      "Tirar as peças: só mexeram peões",
      "O centro"
     ],
     "correta": 0,
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/P6P/1P6/2PPPPP1/RNBQKBNR w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Mexer o mesmo cavalo quatro vezes na abertura é…",
     "opcoes": [
      "Perder tempo",
      "Uma boa ideia"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois do roque, o que vem?",
     "opcoes": [
      "Ligar as torres e pensar num plano",
      "Mexer o rei de novo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual destes é um lance de centro?",
     "opcoes": [
      "d4",
      "a4",
      "h3"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar anotação, relógio, empates, perpétuo e regras de torneio, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço), com relógio e anotação, seguindo as regras oficiais.",
   "abertura": "Revisão rápida e depois: torneio de verdade, com relógio e anotação!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **anotação**, **relógio**, os cinco **empates**, o **xeque perpétuo** e as **regras de torneio**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 2, Anotação completa da partida:** Para as outras peças: a **letra** e a **casa de chegada**. O cavalo branco foi para f3: **Cf3**. O cavalo preto foi para c6: **Cc6**. Na súmula, isso fica: **1. e4 e5 2. Cf3 Cc6**.",
     "animacao": [
      "g1f3",
      "b8c6"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/8/5k2/8/3K4/4N3/8/8 w - - 0 1",
     "texto": "**Aula 3, O relógio de xadrez:** Quando o tempo de alguém acaba, ele **perde**, mas só se o adversário ainda puder dar mate. Aqui as pretas só têm o rei: se o tempo das brancas acabar, a partida é **empate**, porque um rei sozinho nunca dá mate.",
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
     "fen": "7k/5K2/6Q1/8/8/8/8/8 b - - 0 1",
     "texto": "**Aula 4, Os empates no xadrez:** A partida pode terminar empatada de **cinco** jeitos. O primeiro é o **afogamento**: quem tem a vez **não** está em xeque e não tem nenhum lance permitido. Aqui o rei preto não pode ir para g8, g7 nem h7.",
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
     "fen": "6rk/7p/8/8/8/5Q1P/r4PPK/1q6 w - - 0 1",
     "texto": "**Aula 5, Xeque perpétuo:** Xeque em f6: a torre preta tapa em g7. Xeque em f8: a torre volta para g8…",
     "animacao": [
      "f3f6",
      "g8g7",
      "f6f8",
      "g7g8"
     ]
    },
    {
     "fen": "6k1/6pp/8/4p3/4P3/5N2/6PP/6K1 w - - 0 1",
     "texto": "**Aula 6, Regras de torneio:** **Peça tocada, peça jogada**: se você tocar de propósito numa peça **sua**, precisa jogar com ela, se ela tiver lance permitido. Tocou no cavalo branco? Então o lance tem que ser de cavalo, para uma destas casas.",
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
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 7, Abertura: os princípios:** Aqui os dois lados seguiram os princípios: peão no centro, cavalo e bispo desenvolvidos, e o caminho do rei até a torre já está livre.",
     "destaques": [
      {
       "casas": [
        "e4",
        "f3",
        "c4",
        "e5",
        "c6",
        "c5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Lembrete: peça tocada é peça jogada, aperte o relógio com a mesma mão e anote todos os lances.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Como se anota o bispo capturando em f7 com xeque?",
      "opcoes": [
       "Bxf7+",
       "Bf7x",
       "Bf7#"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Rei e bispo contra rei: resultado?",
      "opcoes": [
       "Empate",
       "Vitória do bispo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Peça tocada…",
      "opcoes": [
       "Peça jogada",
       "Pode trocar de peça"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Xeque perpétuo é…",
      "opcoes": [
       "Empate",
       "Vitória"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O seu tempo acabou e o adversário tem uma torre. Resultado?",
      "opcoes": [
       "Você perde",
       "Empate"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Regra dos 50 lances: o que reinicia a contagem?",
     "opcoes": [
      "Captura ou lance de peão",
      "Lance de rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Como se anota o roque pequeno?",
     "opcoes": [
      "O-O",
      "O-O-O"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para empatar por repetição, a posição aparece…",
     "opcoes": [
      "3 vezes",
      "2 vezes"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem pode decidir uma dúvida no torneio?",
     "opcoes": [
      "O árbitro",
      "O colega da mesa ao lado"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "Colunas abertas: a estrada das torres",
   "icone": "🛣️",
   "ilustra": "rua",
   "objetivo": "Reconhecer colunas abertas e semiabertas e colocar as torres nelas.",
   "atividade": "Partidas em que cada jogador ganha um ponto extra quando colocar uma torre numa coluna aberta antes do adversário.",
   "abertura": "As torres precisam de estradas livres. As estradas são as colunas abertas!",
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
     "texto": "Agora repare nas torres: as duas brancas estão em colunas **fechadas**, atrás dos próprios peões. A torre de a1 não passa do peão de a2, e a de f1 não passa do peão de f2. Torre atrás de peão fica sem trabalho.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a2",
        "f2"
       ],
       "cor": "vermelho"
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
     "fen": "r4rk1/ppp2ppp/8/4p3/4P3/8/PPPR1PPP/3R2K1 w - - 0 1",
     "texto": "Melhor ainda com as **duas** torres na mesma coluna, uma atrás da outra: são as **torres dobradas**. A de trás protege a da frente, e juntas elas mandam na coluna.",
     "destaques": [
      {
       "casas": [
        "d1",
        "d2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "3r1rk1/ppp2ppp/8/4p3/4P3/8/PPPR1PPP/3R2K1 w - - 0 1",
     "texto": "E se o adversário também puser uma torre na coluna? Quem tem **mais força** nela vence a disputa: aqui as brancas têm duas torres contra uma. Por isso, a regra é **chegar primeiro** e dobrar as torres.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d1",
        "d2"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "d8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "5rk1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/2R3K1 w - - 0 1",
     "texto": "Existe também a coluna **semiaberta**: só tem peão **do adversário**. Para as brancas, a coluna c é semiaberta: a torre branca em c1 pressiona o peão preto de c6, que vira um alvo.",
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
     "fen": "inicial",
     "texto": "Resumo: no meio da partida, procure as colunas **abertas** (sem peões) e **semiabertas** (só com peão dele). Chegue primeiro com as torres, dobre as torres, e use a coluna para invadir o campo do adversário.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Colunas abertas",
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
      "tipo": "multipla",
      "pergunta": "Uma coluna aberta tem…",
      "opcoes": [
       "Nenhum peão",
       "Só peões brancos"
      ],
      "correta": 0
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
      "tipo": "multipla",
      "pergunta": "Qual coluna é semiaberta para as brancas?",
      "opcoes": [
       "A coluna c: só tem o peão preto",
       "A coluna a"
      ],
      "correta": 0,
      "fen": "6k1/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que a torre gosta de colunas abertas?",
      "opcoes": [
       "Ela pode andar até o campo do adversário",
       "Porque fica protegida pelos peões"
      ],
      "correta": 0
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
     "tipo": "multipla",
     "pergunta": "Duas torres na mesma coluna aberta são chamadas de…",
     "opcoes": [
      "Torres dobradas",
      "Torres cravadas"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Coluna semiaberta tem…",
     "opcoes": [
      "Só peão do adversário",
      "Nenhum peão"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem chega primeiro na coluna aberta…",
     "opcoes": [
      "Costuma dominar a coluna",
      "Perde a torre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "Torre na 7ª fileira",
   "icone": "🐷",
   "ilustra": "aguia",
   "objetivo": "Levar a torre para a 7ª fileira, onde ela ataca os peões que ainda não andaram e prende o rei adversário.",
   "atividade": "Partidas que começam com torres e peões. Quem colocar uma torre na 7ª fileira (2ª para as pretas) ganha um ponto extra.",
   "abertura": "A torre que invade a 7ª fileira come tudo o que encontra pela frente!",
   "teoria": [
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
     "fen": "inicial",
     "texto": "Duas torres na 7ª fileira são ainda mais fortes: muitas vezes dão até mate!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: coluna aberta é a estrada; a **7ª fileira** é o destino da torre.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "7ª fileira",
    "itens": [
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
      "tipo": "casa",
      "fen": "4r1k1/p4ppp/8/8/8/8/P4PPP/2R3K1 w - - 0 1",
      "pergunta": "Toque na casa da 7ª fileira onde a torre branca pode chegar",
      "resposta": [
       "c7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que a 7ª fileira é boa para a torre?",
      "opcoes": [
       "Ataca os peões que não andaram e prende o rei",
       "Porque ela fica escondida"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Para as pretas, a \"7ª fileira\" é…",
      "opcoes": [
       "A 2ª fileira",
       "A 8ª fileira"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/1R3ppp/8/8/8/8/r4PPP/4R1K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e1e8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Duas torres brancas na 7ª fileira são chamadas de…",
     "opcoes": [
      "Porcos na 7ª (de tão comilonas!)",
      "Torres cravadas"
     ],
     "correta": 0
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
     "tipo": "multipla",
     "pergunta": "Antes de ir para a 7ª fileira, a torre usa…",
     "opcoes": [
      "Uma coluna aberta",
      "Uma diagonal"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A torre na 7ª fileira prende o rei adversário…",
     "opcoes": [
      "Na última fileira",
      "No centro"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "Bispo bom e bispo ruim",
   "icone": "⛪",
   "ilustra": "muro",
   "objetivo": "Reconhecer o bispo ruim (preso atrás dos próprios peões, nas casas da mesma cor) e o bispo bom.",
   "atividade": "Partidas em que, no fim, cada aluno diz qual dos seus bispos era bom e qual era ruim, e por quê.",
   "abertura": "Dois bispos, duas cores de casa. Um deles pode ficar preso atrás dos próprios peões!",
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
     "fen": "inicial",
     "texto": "Resumo: bispo preso atrás dos próprios peões é ruim. Bispo livre é bom!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Bom ou ruim?",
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
      "pergunta": "Peões brancos em casas escuras deixam qual bispo branco ruim?",
      "opcoes": [
       "O de casas escuras",
       "O de casas claras"
      ],
      "correta": 0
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
      "pergunta": "Por que o bispo ruim é ruim?",
      "opcoes": [
       "Os próprios peões bloqueiam as diagonais",
       "Porque ele vale menos pontos"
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
     "pergunta": "Um bispo ruim pode virar bom?",
     "opcoes": [
      "Sim, se sair para a frente dos peões ou se os peões mudarem",
      "Nunca"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Bispo bom anda…",
     "opcoes": [
      "Livre, sem os próprios peões no caminho",
      "Atrás dos próprios peões"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Trocar o seu bispo ruim pelo bispo bom do adversário é…",
     "opcoes": [
      "Uma boa troca",
      "Uma troca ruim"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "Casas fortes: o posto avançado do cavalo",
   "icone": "🏕️",
   "ilustra": "castelo",
   "objetivo": "Encontrar casas fortes (postos avançados): casas protegidas por um peão, onde nenhum peão adversário consegue atacar.",
   "atividade": "Partidas em que cada jogador tenta instalar um cavalo num posto avançado. Quem conseguir explica para a turma.",
   "abertura": "Um cavalo bem instalado no campo do adversário vale mais que uma torre!",
   "teoria": [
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
     "texto": "Por que nenhum peão preto ataca d5? Os peões atacam na diagonal para a frente: o de d6 só alcança c5 e e5, e não existe peão preto nas colunas c e e que possa subir até c6 ou e6.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c5",
        "e5"
       ],
       "cor": "azul"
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
     "fen": "6k1/3b1ppp/3p4/3Np3/2P1P3/8/5PPP/6K1 b - - 0 1",
     "texto": "Instalado em d5, o cavalo branco fica no meio do campo das pretas, protegido, e não pode ser expulso por peão nenhum. Olhe quantas casas importantes ele controla!",
     "setas": [
      {
       "de": "d5",
       "para": "e3",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "f4",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "c3",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "b4",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "e7",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "f6",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "c7",
       "cor": "verde"
      },
      {
       "de": "d5",
       "para": "b6",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/3b1ppp/3p4/3Np3/2P1P3/8/5PPP/6K1 b - - 0 1",
     "texto": "A única peça preta que pode desafiar o cavalo é o **bispo das casas claras**, porque d5 é uma casa clara. Por isso o posto avançado fica ainda melhor quando o adversário já trocou esse bispo.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d7"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "d5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2b3k1/5ppp/3p4/4p3/2P1P3/2N5/5PPP/6K1 w - - 0 1",
     "texto": "Sua vez: leve o cavalo branco para o posto avançado, em ==d5==!",
     "pose": "curioso",
     "interativo": {
      "lance": "c3d5",
      "acerto": "Cavalo no posto avançado: ninguém tira ele de lá!"
     }
    },
    {
     "fen": "2b3k1/5ppp/3p4/4p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "Como achar uma casa forte: 1) ela é protegida por um **peão seu**? 2) algum **peão dele** pode atacá-la um dia? Se a resposta for \"sim\" e \"não\", é um posto avançado. Os melhores ficam no centro ou no campo do adversário.",
     "pose": "pensativo",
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
     "fen": "inicial",
     "texto": "Resumo: casa forte é a casa protegida pelo seu peão que nenhum peão dele ataca. Um cavalo instalado num posto avançado, no campo do adversário, vale muito mais que os seus 3 pontos!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Casas fortes",
    "itens": [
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
      "tipo": "multipla",
      "pergunta": "Uma casa forte é…",
      "opcoes": [
       "Protegida pelo seu peão e sem peão adversário que possa atacá-la",
       "Qualquer casa no centro"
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
      "tipo": "casa",
      "fen": "6k1/5ppp/3p4/2p5/2P5/3P4/3N1PPP/6K1 w - - 0 1",
      "pergunta": "Toque na casa forte para o cavalo branco no centro",
      "resposta": [
       "d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Um peão adversário pode atacar a casa. Ela ainda é um posto avançado?",
      "opcoes": [
       "Não",
       "Sim"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem pode expulsar um cavalo de um posto avançado?",
     "opcoes": [
      "Só as peças, não os peões",
      "Os peões"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Um posto avançado fica de preferência…",
     "opcoes": [
      "No campo do adversário, protegido por peão",
      "Na sua primeira fileira"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Bispo ou cavalo?",
   "icone": "⚖️",
   "ilustra": "balanca",
   "objetivo": "Saber quando o bispo é melhor (posições abertas, peões dos dois lados) e quando o cavalo é melhor (posições fechadas, casas fortes).",
   "atividade": "Partidas que começam com bispo contra cavalo. No fim, a dupla diz se a posição era aberta ou fechada e qual peça foi melhor.",
   "abertura": "Os dois valem 3 pontos. Mas cada um brilha num tipo de posição!",
   "teoria": [
    {
     "fen": "6k1/pp1n2pp/8/8/8/3B4/PP4PP/6K1 w - - 0 1",
     "texto": "O bispo e o cavalo valem os mesmos **3 pontos**, mas cada um brilha num tipo de posição. Esta é uma posição **aberta**: poucos peões no centro e diagonais livres. Olhe até onde vai o bispo branco!",
     "pose": "apresentando",
     "ilustra": "balanca",
     "setas": [
      {
       "de": "d3",
       "para": "a6",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "b1",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "f1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/pp1n2pp/8/8/8/3B4/PP4PP/6K1 w - - 0 1",
     "texto": "Já o cavalo preto, na mesma posição, alcança poucas casas, todas perto dele. Em posição aberta, o **bispo** costuma ser melhor que o cavalo.",
     "setas": [
      {
       "de": "d7",
       "para": "e5",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "f6",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "c5",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "b6",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "f8",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "b8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "1n4k1/8/8/8/8/8/8/B5K1 w - - 0 1",
     "texto": "O bispo é **rápido**: atravessa o tabuleiro num lance só, de a1 até h8. O cavalo é **lento**: para ir de um lado ao outro, ele precisa de quatro ou cinco lances.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "a1",
       "para": "h8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/3n2pp/3p4/2pPp3/2P1P3/8/6PP/2B3K1 w - - 0 1",
     "texto": "Agora uma posição **fechada**: os peões do centro estão travados, uns de frente para os outros. O bispo branco de c1 fica preso atrás dos próprios peões, que estão em casas da cor dele.",
     "pose": "atencao",
     "setas": [
      {
       "de": "c1",
       "para": "a3",
       "cor": "verde"
      },
      {
       "de": "c1",
       "para": "h6",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4",
        "e4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/3n2pp/3p4/2pPp3/2P1P3/8/6PP/2B3K1 w - - 0 1",
     "texto": "O cavalo preto não liga para os peões travados: ele **pula** por cima deles e procura boas casas, como f6 (e depois g4) ou b6 (e depois a4). Em posição fechada, o **cavalo** costuma ser melhor que o bispo.",
     "setas": [
      {
       "de": "d7",
       "para": "f6",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "b6",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "f8",
       "cor": "verde"
      },
      {
       "de": "d7",
       "para": "b8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/pp1n2pp/8/8/8/3B4/PP4PP/6K1 w - - 0 1",
     "texto": "Mais uma vantagem do bispo: com **peões nos dois lados** do tabuleiro, ele defende de um lado e ataca do outro ao mesmo tempo. O cavalo não consegue estar em dois lugares.",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "g2",
        "h2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: posição **aberta**, com peões espalhados pelos dois lados? Prefira o **bispo**. Posição **fechada**, com peões travados e casas fortes? Prefira o **cavalo**. Antes de trocar um pelo outro, pense em qual vai ficar melhor no tabuleiro.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Bispo ou cavalo?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual peça é melhor nesta posição?",
      "opcoes": [
       "O bispo branco: a posição é aberta",
       "O cavalo preto"
      ],
      "correta": 0,
      "fen": "6k1/pp4pp/2n5/8/8/P2B3P/1P4P1/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça é melhor nesta posição?",
      "opcoes": [
       "O cavalo preto: a posição é fechada",
       "O bispo branco"
      ],
      "correta": 0,
      "fen": "6k1/3n4/1p1p4/p1pPp3/P1P1P3/1P6/3B4/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Em posições fechadas, o cavalo é bom porque…",
      "opcoes": [
       "Pula por cima dos peões",
       "Anda em diagonal"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Peões dos dois lados do tabuleiro favorecem…",
      "opcoes": [
       "O bispo",
       "O cavalo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Bispo e cavalo valem…",
      "opcoes": [
       "Mais ou menos o mesmo: 3 pontos",
       "O bispo vale o dobro"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Posição com muitos peões travados no centro favorece…",
     "opcoes": [
      "O cavalo",
      "O bispo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça atravessa o tabuleiro num lance só?",
     "opcoes": [
      "O bispo",
      "O cavalo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça pode ir para casas das duas cores?",
     "opcoes": [
      "O cavalo",
      "O bispo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça é melhor nesta posição?",
     "opcoes": [
      "O bispo branco: posição aberta e peões dos dois lados",
      "O cavalo preto"
     ],
     "correta": 0,
     "fen": "8/5k2/1p2n1p1/p6p/P6P/1P2B1P1/5K2/8 w - - 0 1"
    }
   ]
  },
  {
   "id": "5-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "O par de bispos",
   "icone": "👯",
   "ilustra": "tres",
   "objetivo": "Entender a força do par de bispos em posições abertas: juntos, eles cobrem casas das duas cores.",
   "atividade": "Partidas em que um lado começa com os dois bispos e o outro com bispo e cavalo. Depois troca.",
   "abertura": "Um bispo só vê uma cor. Dois bispos juntos veem o tabuleiro inteiro!",
   "teoria": [
    {
     "fen": "6k1/p2nb1pp/8/8/8/2BB4/P5PP/6K1 w - - 0 1",
     "texto": "Quem tem os dois bispos tem o **par de bispos**. Um anda nas casas claras e o outro nas escuras: juntos, cobrem o tabuleiro inteiro, sem buraco nenhum.",
     "pose": "apresentando",
     "ilustra": "tres",
     "setas": [
      {
       "de": "d3",
       "para": "a6",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "b1",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "f1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a5",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "g7",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "e1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/p2nb1pp/8/8/8/2BB4/P5PP/6K1 w - - 0 1",
     "texto": "As pretas têm **bispo e cavalo**. O bispo preto só vê as casas escuras, e o cavalo é lento. As casas claras do campo preto ficam sem defesa contra o bispo branco de d3.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "e7",
       "para": "d8",
       "cor": "azul"
      },
      {
       "de": "e7",
       "para": "f8",
       "cor": "azul"
      },
      {
       "de": "e7",
       "para": "a3",
       "cor": "azul"
      },
      {
       "de": "e7",
       "para": "h4",
       "cor": "azul"
      }
     ],
     "destaques": [
      {
       "casas": [
        "h7",
        "f5",
        "b5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/3nb1pp/3p4/2pPp3/2P1P3/3B4/6PP/2B3K1 w - - 0 1",
     "texto": "Mas os bispos precisam de **diagonais livres**. Aqui, com os peões travados no centro, o par de bispos brancos quase não se mexe.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d3",
        "c1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/3nb1pp/3p4/2pPp3/2P1P3/3B4/6PP/2B3K1 w - - 0 1",
     "texto": "Por isso, quem tem o par de bispos quer **abrir a posição**: trocar peões, abrir colunas e diagonais. Quem tem o cavalo quer o contrário: manter tudo fechado.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c5",
        "d6",
        "e5"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Um bispo trocado sem motivo por um cavalo **entrega** o par de bispos. Nesta abertura famosa, as brancas trocaram o bispo pelo cavalo em c6: agora são as pretas que têm os dois bispos, em c8 e f8.",
     "destaques": [
      {
       "casas": [
        "c8",
        "f8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/4bk2/p2n2p1/1p5p/1P2B2P/P1B3P1/5K2/8 w - - 0 1",
     "texto": "O par de bispos brilha mais ainda no **final**: aqui, com peões dos dois lados, os bispos brancos dominam as duas alas, enquanto o cavalo preto não consegue cuidar de tudo.",
     "setas": [
      {
       "de": "e4",
       "para": "a8",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "g6",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "b1",
       "cor": "verde"
      },
      {
       "de": "e4",
       "para": "h1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "h8",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "e1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: o par de bispos cobre casas claras e escuras. Tem o par? **Abra a posição** e leve a partida para o final. Não tem? Mantenha a posição fechada e não troque bispo por cavalo sem motivo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Par de bispos",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O par de bispos é forte porque…",
      "opcoes": [
       "Controla casas das duas cores",
       "Vale 10 pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Com o par de bispos, você quer a posição…",
      "opcoes": [
       "Aberta",
       "Fechada"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem tem o par de bispos nesta posição?",
      "opcoes": [
       "As brancas",
       "As pretas"
      ],
      "correta": 0,
      "fen": "6k1/p5pp/3b1n2/8/8/3BB3/P5PP/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Trocar um bispo por cavalo sem motivo…",
      "opcoes": [
       "Entrega o par de bispos",
       "Ganha o par de bispos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Num final aberto, com peões dos dois lados, o par de bispos…",
      "opcoes": [
       "Costuma ser melhor que bispo e cavalo",
       "É sempre pior"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Quantas cores de casa o par de bispos controla?",
     "opcoes": [
      "As duas",
      "Só uma"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem tem o par de bispos nesta posição?",
     "opcoes": [
      "As pretas",
      "As brancas"
     ],
     "correta": 0,
     "fen": "6k1/pb2b1pp/8/8/8/3B1N2/P5PP/6K1 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Para enfrentar o par de bispos, o outro lado prefere…",
     "opcoes": [
      "Fechar a posição",
      "Abrir a posição"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O par de bispos é uma vantagem…",
     "opcoes": [
      "Pequena, que cresce com a posição aberta",
      "Que ganha na hora"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "A pior peça: melhore a sua peça mais fraca",
   "icone": "🔧",
   "ilustra": "lupa",
   "objetivo": "Encontrar a peça menos ativa e levá-la para uma casa melhor quando não há tática no tabuleiro.",
   "atividade": "Partidas em que, a cada 5 lances, o aluno aponta a sua pior peça e tenta melhorá-la no lance seguinte.",
   "abertura": "Sem tática à vista? Procure a sua pior peça e dê um emprego para ela!",
   "teoria": [
    {
     "fen": "2r3k1/pp2bppp/5n2/3p4/3P4/2PB4/PP3PPP/R5KN w - - 0 1",
     "texto": "Quando não há tática no tabuleiro, faça a pergunta: **qual é a minha pior peça?** Aqui é o cavalo branco de h1, no canto, longe do centro e da ação.",
     "pose": "apresentando",
     "ilustra": "lupa",
     "destaques": [
      {
       "casas": [
        "h1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2r3k1/pp2bppp/5n2/3p4/3P4/2PB4/PP3PPP/R5KN w - - 0 1",
     "texto": "Veja quanto ele faz agora: daqui o cavalo branco só tem uma casa para ir, g3. As outras peças brancas trabalham; ele só assiste.",
     "setas": [
      {
       "de": "h1",
       "para": "g3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2r3k1/pp2bppp/5n2/3p4/3P4/2PB4/PP3PPP/R5KN w - - 0 1",
     "texto": "A pior peça é a que faz **menos coisas**: está presa, tem poucas casas, está longe da ação ou não ataca nem defende nada. Pode ser um bispo atrás dos próprios peões, uma torre que não saiu do canto ou um cavalo na beira.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "h1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2r3k1/pp2bppp/5n2/3p4/3P4/2PB4/PP3PPP/R5KN w - - 0 1",
     "texto": "Depois, pense: **onde ela estaria bem?** Para o cavalo branco, a casa f5 é ótima: perto do rei preto, mirando g7 e e7. O caminho é h1, g3, f5: dois lances.",
     "pose": "atencao",
     "setas": [
      {
       "de": "h1",
       "para": "g3",
       "cor": "azul"
      },
      {
       "de": "g3",
       "para": "f5",
       "cor": "azul"
      }
     ],
     "destaques": [
      {
       "casas": [
        "f5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2r3k1/pp2bppp/5n2/3p1N2/3P4/2PB4/PP3PPP/R5K1 w - - 0 1",
     "texto": "Pronto: o cavalo saiu do canto e agora participa do jogo. Repare quantas casas ele alcança em f5 e compare com o h1!",
     "setas": [
      {
       "de": "f5",
       "para": "g3",
       "cor": "verde"
      },
      {
       "de": "f5",
       "para": "h4",
       "cor": "verde"
      },
      {
       "de": "f5",
       "para": "e3",
       "cor": "verde"
      },
      {
       "de": "f5",
       "para": "g7",
       "cor": "verde"
      },
      {
       "de": "f5",
       "para": "h6",
       "cor": "verde"
      },
      {
       "de": "f5",
       "para": "e7",
       "cor": "verde"
      },
      {
       "de": "f5",
       "para": "d6",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2r3k1/pp2bppp/5n2/3p4/3P4/2PB4/PP3PPP/R5KN w - - 0 1",
     "texto": "Quando você melhora a pior peça, é como se ganhasse uma peça a mais: todas passam a trabalhar juntas. E faça a mesma pergunta para o adversário: **qual é a pior peça dele?** Aqui é o bispo preto de e7, que só defende. Às vezes dá para mantê-la ruim.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "e7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: sem tática à vista, ache a sua pior peça, escolha uma casa melhor para ela e leve-a até lá, passo a passo. Uma peça ruim a menos vale como uma peça boa a mais!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A pior peça",
    "itens": [
     {
      "tipo": "casa",
      "fen": "5rk1/pp3ppp/3b1n2/3p4/3P4/N2B4/PP3PPP/5RK1 w - - 0 1",
      "pergunta": "Toque na pior peça branca",
      "resposta": [
       "a3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "5rk1/pp3ppp/3b1n2/3p2B1/3P4/5N2/PP3PPP/R4RK1 w - - 0 1",
      "pergunta": "Toque na torre branca que ainda não saiu do canto",
      "resposta": [
       "a1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a pior peça?",
      "opcoes": [
       "A que faz menos coisas",
       "A que vale menos pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Sem tática no tabuleiro, um bom plano é…",
      "opcoes": [
       "Melhorar a pior peça",
       "Mexer o rei sem motivo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Um cavalo no canto do tabuleiro costuma ser…",
      "opcoes": [
       "Ruim: controla poucas casas",
       "Ótimo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "5rk1/pp3ppp/3b1n2/3p4/3P4/5N1P/PP3PP1/5RKB w - - 0 1",
     "pergunta": "Toque na pior peça branca",
     "resposta": [
      "h1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Um bispo preso atrás dos próprios peões é…",
     "opcoes": [
      "Uma peça ruim",
      "Uma peça ótima"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O que fazer com a pior peça?",
     "opcoes": [
      "Levá-la para uma casa melhor",
      "Deixar onde está"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas casas controla um cavalo no canto?",
     "opcoes": [
      "2",
      "8"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar colunas abertas, 7ª fileira, bispo bom e ruim, casas fortes, bispo ou cavalo, par de bispos e pior peça, e jogar o torneio.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço), com relógio e anotação. No fim, cada aluno mostra a melhor casa de uma peça sua.",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **colunas abertas**, **7ª fileira**, **bispo bom e ruim**, **casas fortes**, **par de bispos** e **pior peça**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "r4rk1/ppp2ppp/8/4p3/4P3/8/PPP2PPP/R4RK1 w - - 0 1",
     "texto": "**Aula 9, Colunas abertas: a estrada das torres:** Uma **coluna aberta** é uma coluna **sem nenhum peão**, nem branco nem preto. Aqui os peões de d foram trocados: a coluna d está aberta, de d1 até d8.",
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
     ],
     "pose": "pensativo"
    },
    {
     "fen": "2r3k1/pp1R1ppp/8/8/8/8/PP3PPP/6K1 w - - 0 1",
     "texto": "**Aula 10, Torre na 7ª fileira:** A torre branca chegou à **7ª fileira**: lá estão os peões pretos que ainda não andaram.",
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
     "fen": "6k1/5ppp/3p4/2pPp3/2P1P3/8/4BPPP/2B3K1 w - - 0 1",
     "texto": "**Aula 11, Bispo bom e bispo ruim:** Os peões brancos de c4, d5 e e4 estão em **casas claras**.",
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
     "fen": "2b3k1/5ppp/3p4/4p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 12, Casas fortes: o posto avançado do cavalo:** A casa d5 é uma **casa forte**, um **posto avançado**: ela está protegida pelos peões brancos de c4 e e4, e **nenhum peão preto** consegue atacá-la.",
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
     "fen": "6k1/pp1n2pp/8/8/8/3B4/PP4PP/6K1 w - - 0 1",
     "texto": "**Aula 13, Bispo ou cavalo?:** O bispo e o cavalo valem os mesmos **3 pontos**, mas cada um brilha num tipo de posição. Esta é uma posição **aberta**: poucos peões no centro e diagonais livres. Olhe até onde vai o bispo branco!",
     "setas": [
      {
       "de": "d3",
       "para": "a6",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "b1",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "f1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/p2nb1pp/8/8/8/2BB4/P5PP/6K1 w - - 0 1",
     "texto": "**Aula 14, O par de bispos:** Quem tem os dois bispos tem o **par de bispos**. Um anda nas casas claras e o outro nas escuras: juntos, cobrem o tabuleiro inteiro, sem buraco nenhum.",
     "setas": [
      {
       "de": "d3",
       "para": "a6",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "b1",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "f1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a5",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "g7",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "e1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "2r3k1/pp2bppp/5n2/3p4/3P4/2PB4/PP3PPP/R5KN w - - 0 1",
     "texto": "**Aula 15, A pior peça: melhore a sua peça mais fraca:** Quando não há tática no tabuleiro, faça a pergunta: **qual é a minha pior peça?** Aqui é o cavalo branco de h1, no canto, longe do centro e da ação.",
     "destaques": [
      {
       "casas": [
        "h1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Toda peça quer um bom emprego: torre na coluna aberta, cavalo na casa forte, bispo livre.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "casa",
      "fen": "5rk1/pp4pp/2p5/8/8/2P5/PP4PP/5RK1 w - - 0 1",
      "pergunta": "Toque numa casa de uma coluna aberta",
      "resposta": [
       "d1",
       "d2",
       "d3",
       "d4",
       "d5",
       "d6",
       "d7",
       "d8",
       "e1",
       "e2",
       "e3",
       "e4",
       "e5",
       "e6",
       "e7",
       "e8",
       "f1",
       "f2",
       "f3",
       "f4",
       "f5",
       "f6",
       "f7",
       "f8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6pp/2p1p3/3p4/3P4/2P1P3/3BB1PP/6K1 w - - 0 1",
      "pergunta": "Toque no bispo branco ruim",
      "resposta": [
       "d2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Torre na 7ª fileira ataca…",
      "opcoes": [
       "Os peões que ainda não andaram",
       "O próprio rei"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Posição fechada favorece…",
      "opcoes": [
       "O cavalo",
       "O bispo"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "6k1/6pp/4p3/3p4/3P4/4P3/6PP/1N4K1 w - - 0 1",
      "pergunta": "Toque numa casa forte para o cavalo branco",
      "resposta": [
       "e5",
       "c5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "O par de bispos gosta de posição…",
     "opcoes": [
      "Aberta",
      "Fechada"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Pior peça é…",
     "opcoes": [
      "A que faz menos coisas",
      "A que vale menos"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Coluna semiaberta tem…",
     "opcoes": [
      "Só peão do adversário",
      "Nenhum peão"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Um cavalo em posto avançado…",
     "opcoes": [
      "Não pode ser expulso por peões",
      "Precisa voltar logo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "Ilhas de peões",
   "icone": "🏝️",
   "ilustra": "mapa",
   "objetivo": "Contar as ilhas de peões (grupos separados por colunas vazias) e entender que menos ilhas é melhor.",
   "atividade": "Partidas em que, a cada troca de peões, os dois jogadores contam as suas ilhas. No fim, quem tiver menos ilhas explica por quê.",
   "abertura": "Os seus peões vivem em ilhas. Quanto menos ilhas, mais fortes eles ficam!",
   "teoria": [
    {
     "fen": "6k1/ppp2ppp/8/8/3P4/8/PP3PPP/6K1 w - - 0 1",
     "texto": "Uma **ilha de peões** é um grupo de peões em colunas vizinhas, separado dos outros por colunas sem peão seu.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "6k1/ppp2ppp/8/8/3P4/8/PP3PPP/6K1 w - - 0 1",
     "texto": "As brancas têm **3 ilhas**: a e b; d sozinho; f, g e h.",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "f2",
        "g2",
        "h2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/ppp2ppp/8/8/3P4/8/PP3PPP/6K1 w - - 0 1",
     "texto": "As pretas têm só **2 ilhas**: a, b e c; f, g e h.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a7",
        "b7",
        "c7",
        "f7",
        "g7",
        "h7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Peões da mesma ilha protegem uns aos outros. Ilhas demais deixam peões **sozinhos** e fracos.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: conte as ilhas. **Menos ilhas** costuma ser melhor!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ilhas",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quantas ilhas de peões as brancas têm?",
      "opcoes": [
       "2",
       "3",
       "4"
      ],
      "correta": 0,
      "fen": "6k1/p5p1/8/8/8/8/PPP2PPP/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas ilhas de peões as brancas têm?",
      "opcoes": [
       "3",
       "2",
       "4"
      ],
      "correta": 0,
      "fen": "6k1/p5p1/8/8/8/3P4/P1P3PP/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas ilhas de peões as pretas têm?",
      "opcoes": [
       "4",
       "3",
       "2"
      ],
      "correta": 0,
      "fen": "6k1/p1p2p1p/4p3/8/8/8/P6P/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem está melhor na estrutura de peões?",
      "opcoes": [
       "As pretas: menos ilhas",
       "As brancas"
      ],
      "correta": 0,
      "fen": "6k1/pp3pp1/8/8/8/4P3/P1P3P1/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que menos ilhas é melhor?",
      "opcoes": [
       "Os peões se protegem mais",
       "Porque andam mais rápido"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Quantas ilhas de peões as brancas têm?",
     "opcoes": [
      "1",
      "2",
      "3"
     ],
     "correta": 0,
     "fen": "6k1/7p/8/8/8/P2P4/1PP5/6K1 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O que separa uma ilha da outra?",
     "opcoes": [
      "Uma coluna sem peão seu",
      "Uma fileira vazia"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas ilhas de peões as brancas têm?",
     "opcoes": [
      "4",
      "3",
      "5"
     ],
     "correta": 0,
     "fen": "6k1/p6p/8/8/4P3/2P5/P5P1/6K1 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma ilha com um peão só é…",
     "opcoes": [
      "Um peão isolado",
      "Um peão passado sempre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "Peões dobrados",
   "icone": "👥",
   "ilustra": "tres",
   "objetivo": "Reconhecer os peões dobrados (dois peões da mesma cor na mesma coluna) e saber por que costumam ser fracos.",
   "atividade": "Partidas em que cada jogador evita dobrar os próprios peões. Se acontecer, a dupla discute se a troca valeu a pena (abriu coluna? ganhou o par de bispos?).",
   "abertura": "Dois peões na mesma coluna: um atrapalha o outro!",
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
     "fen": "rnbqk1nr/ppp2ppp/3p4/4p3/1b2P3/P1N2N2/1PPP1PPP/R1BQKB1R b KQkq - 0 1",
     "texto": "Como eles aparecem? Depois de uma **captura** feita por um peão. Aqui o bispo preto captura o cavalo em c3, e o peão branco de b2 retoma: agora as brancas têm dois peões na coluna c.",
     "animacao": [
      "b4c3",
      "b2c3"
     ]
    },
    {
     "fen": "rnbqk1nr/ppp2ppp/3p4/4p3/4P3/P1P2N2/2PP1PPP/R1BQKB1R b KQkq - 0 1",
     "texto": "Mas nem sempre é ruim! Em troca, a coluna **b** ficou semiaberta para uma torre branca, e as brancas ganharam o **par de bispos**: as pretas trocaram o bispo das casas escuras.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "b1",
        "b2",
        "b3",
        "b4",
        "b5",
        "b6"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "c1",
        "f1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/1p4p1/4k3/8/8/2PK4/2P3P1/8 w - - 0 1",
     "texto": "No **final** a fraqueza aparece de verdade: aqui as brancas têm um peão a mais, mas os dois peões da coluna c andam juntos devagar e o peão preto de b7 segura os dois. Ganhar fica muito mais difícil.",
     "destaques": [
      {
       "casas": [
        "c2",
        "c3"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "b7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peões dobrados ficam bloqueados e não se protegem, e no final valem quase como um só. Evite capturar de um jeito que dobre os seus peões, a não ser que ganhe algo em troca: uma coluna aberta, o par de bispos ou um ataque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dobrados",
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
      "tipo": "multipla",
      "pergunta": "Peões dobrados são…",
      "opcoes": [
       "Dois peões da mesma cor na mesma coluna",
       "Dois peões lado a lado"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que os peões dobrados costumam ser fracos?",
      "opcoes": [
       "Um bloqueia o outro e eles não se protegem",
       "Porque valem menos pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "6k1/pp5p/4p3/4p3/8/8/PP4PP/6K1 w - - 0 1",
      "pergunta": "Toque num peão preto dobrado",
      "resposta": [
       "e5",
       "e6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Como aparecem os peões dobrados?",
     "opcoes": [
      "Quando um peão captura e vai para a coluna de outro peão seu",
      "Quando um peão anda duas casas"
     ],
     "correta": 0
    },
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
     "tipo": "multipla",
     "pergunta": "Aceitar peões dobrados pode valer a pena quando…",
     "opcoes": [
      "A captura abre uma coluna para a torre",
      "Nunca"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantos peões brancos estão dobrados?",
     "opcoes": [
      "2",
      "0",
      "3"
     ],
     "correta": 0,
     "fen": "6k1/p5pp/8/8/8/6P1/P5PP/6K1 w - - 0 1"
    }
   ]
  },
  {
   "id": "5-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "O peão isolado",
   "icone": "🧍",
   "ilustra": "alvo",
   "objetivo": "Reconhecer o peão isolado (sem peões seus nas colunas vizinhas), atacá-lo e bloqueá-lo na casa da frente.",
   "atividade": "Partidas em que, se aparecer um peão isolado, o adversário ganha um ponto se conseguir bloqueá-lo com uma peça.",
   "abertura": "Um peão sem amigos do lado: ninguém pode protegê-lo com peão!",
   "teoria": [
    {
     "fen": "3r2k1/pp3ppp/4pn2/8/3P4/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "O peão branco de d4 não tem peões brancos nas colunas c e e: é um **peão isolado**.",
     "pose": "apresentando",
     "ilustra": "alvo",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r2k1/pp3ppp/4pn2/8/3P4/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "Ele só pode ser defendido por **peças**, e as peças ficam presas defendendo.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "d8",
       "para": "d4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r2k1/pp3ppp/4pn2/8/3P4/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "A casa da frente dele, d5, é ótima para as pretas: ali uma peça preta **bloqueia** o peão e ninguém a expulsa com peão.",
     "pose": "atencao",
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
     "fen": "inicial",
     "texto": "Mas o peão isolado também tem vantagens: dá espaço e abre colunas para as peças de quem o tem.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: contra o peão isolado, **bloqueie** a casa da frente e **ataque** com as peças.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Isolado",
    "itens": [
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
      "fen": "6k1/pp3ppp/2p5/8/3P4/P1P5/6PP/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "a3"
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
      "tipo": "multipla",
      "pergunta": "O peão isolado só pode ser defendido por…",
      "opcoes": [
       "Peças",
       "Peões"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra o peão isolado, um bom plano é…",
      "opcoes": [
       "Bloquear a casa da frente e atacá-lo",
       "Trocar todas as peças sem pensar"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/p1p2pp1/3p4/8/8/2P5/PP3PP1/6K1 w - - 0 1",
     "pergunta": "Toque no peão preto isolado",
     "resposta": [
      "a7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça é ótima para bloquear um peão isolado?",
     "opcoes": [
      "O cavalo",
      "O rei, sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma vantagem do peão isolado é…",
     "opcoes": [
      "Dar espaço e colunas abertas para as peças",
      "Ser impossível de capturar"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "6k1/pp4pp/3p4/8/4P3/2P5/1P4PP/6K1 w - - 0 1",
     "pergunta": "Toque no peão branco isolado",
     "resposta": [
      "e4"
     ]
    }
   ]
  },
  {
   "id": "5-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "Peão atrasado e casa fraca",
   "icone": "🐢",
   "ilustra": "escorregador",
   "objetivo": "Reconhecer o peão atrasado (que ficou para trás dos vizinhos e não pode avançar com segurança) e a casa fraca na frente dele.",
   "atividade": "Partidas com a \"caça à casa fraca\": quem encontrar uma casa fraca do adversário e colocar uma peça nela ganha um ponto.",
   "abertura": "Um peão que ficou para trás deixa um buraco na frente dele. Esse buraco é uma casa fraca!",
   "teoria": [
    {
     "fen": "6k1/5ppp/3p1n2/2p1p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "O peão preto de d6 ficou **atrasado**: os vizinhos c5 e e5 já avançaram e não podem mais protegê-lo.",
     "pose": "apresentando",
     "ilustra": "escorregador",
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
     "fen": "6k1/5ppp/3p1n2/2p1p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "Se ele avançar para d5, os peões brancos de c4 e e4 o capturam. Então ele fica preso.",
     "pose": "pensativo",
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
     "fen": "6k1/5ppp/3p1n2/2p1p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "E a casa d5 vira uma **casa fraca** das pretas: um lugar perfeito para o cavalo branco.",
     "pose": "atencao",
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
     "fen": "inicial",
     "texto": "Casa fraca é a casa que os peões do adversário **não conseguem mais defender**.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ache o peão atrasado, ocupe a casa fraca na frente dele e ataque o peão.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Atrasado",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/6p1/3p4/2p1p3/2P1P3/8/6P1/6K1 w - - 0 1",
      "pergunta": "Toque no peão preto atrasado",
      "resposta": [
       "d6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/3p4/2p1p3/2P1P3/8/6P1/7K w - - 0 1",
      "pergunta": "Toque na casa fraca das pretas, na frente do peão atrasado",
      "resposta": [
       "d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão atrasado é fraco porque…",
      "opcoes": [
       "Os vizinhos já avançaram e não o protegem",
       "Ele está na última fileira"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O que é uma casa fraca?",
      "opcoes": [
       "Uma casa que os peões do adversário não conseguem mais defender",
       "Uma casa clara"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça adora uma casa fraca do adversário?",
      "opcoes": [
       "O cavalo",
       "O rei"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/6p1/2p5/1p1p4/1P1P4/2P5/6P1/6K1 w - - 0 1",
     "pergunta": "Toque no peão branco atrasado",
     "resposta": [
      "c3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão atrasado pode avançar com segurança?",
     "opcoes": [
      "Não: seria capturado",
      "Sim, sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Casa fraca e posto avançado são…",
     "opcoes": [
      "A mesma ideia vista dos dois lados",
      "Coisas sem relação"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para atacar um peão atrasado, as torres usam…",
     "opcoes": [
      "A coluna semiaberta dele",
      "A diagonal"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "Cadeia de peões: ataque a base",
   "icone": "⛓️",
   "ilustra": "escada",
   "objetivo": "Reconhecer uma cadeia de peões (peões em diagonal que se protegem) e saber que o ponto fraco é a base.",
   "atividade": "Partidas que começam de uma posição com cadeias de peões travadas. Cada jogador tenta atacar a base da cadeia do adversário com um peão.",
   "abertura": "Peões em escadinha protegem uns aos outros. Mas toda escada tem um pé!",
   "teoria": [
    {
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "Os peões brancos de d4 e e5 formam uma **cadeia**: estão na diagonal, e o de trás protege o da frente. As pretas têm a cadeia delas também: d5 e e6.",
     "pose": "apresentando",
     "ilustra": "escada",
     "destaques": [
      {
       "casas": [
        "d4",
        "e5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "d5",
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "O peão de trás, d4, é a **base** da cadeia: ele protege o de e5, mas **ninguém** protege ele. A base é o elo mais fraco.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 b - - 0 1",
     "texto": "Por isso, a ideia das pretas é atacar a base com outro peão: c7 vai a c5!",
     "pose": "atencao",
     "animacao": [
      "c7c5"
     ]
    },
    {
     "fen": "6k1/5pp1/4p3/2ppP3/3P4/8/5PP1/6K1 w - c6 0 1",
     "texto": "Agora o peão preto de c5 ataca d4. Se a base cair (ou tiver de capturar em c5), o peão de e5 perde quem o protegia e fica sozinho.",
     "setas": [
      {
       "de": "c5",
       "para": "d4",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "As brancas fazem o mesmo com a cadeia preta: a base dela é o peão de e6. O peão de f avança, f4 e depois f5, para atacar essa base.",
     "setas": [
      {
       "de": "f2",
       "para": "f4",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "A cadeia também diz **onde atacar**: ela \"aponta\" para um lado. A cadeia branca (d4, e5) aponta para o lado do rei preto: é ali que as brancas atacam, com f4 e f5 e as peças. As pretas atacam do outro lado, com c5 e b5.",
     "destaques": [
      {
       "casas": [
        "f6",
        "g7",
        "h7"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "c5",
        "b5"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: numa cadeia de peões, o de trás é a **base**, e ninguém protege a base. Ataque a base com um peão, e ataque do lado para onde a sua cadeia aponta.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cadeias",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/6p1/4p3/3pP3/3P4/8/6P1/6K1 w - - 0 1",
      "pergunta": "Toque na base da cadeia de peões brancos",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/4p3/3pP3/3P4/8/6P1/7K w - - 0 1",
      "pergunta": "Toque na base da cadeia de peões pretos",
      "resposta": [
       "e6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peão da cadeia não é protegido por outro peão?",
      "opcoes": [
       "A base",
       "O da frente"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Como as pretas atacam a base d4 da cadeia branca?",
      "opcoes": [
       "Com o peão de c: c5",
       "Com o rei"
      ],
      "correta": 0,
      "fen": "6k1/2p3p1/4p3/3pP3/3P4/8/6P1/6K1 w - - 0 1"
     },
     {
      "tipo": "casa",
      "fen": "6k1/7p/8/3p4/2pP4/2P5/1P5P/6K1 w - - 0 1",
      "pergunta": "Toque na base da cadeia de peões brancos",
      "resposta": [
       "b2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Cadeia de peões é…",
     "opcoes": [
      "Peões em diagonal que se protegem",
      "Peões na mesma coluna"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "6k1/7p/3p4/4pP2/4P3/8/7P/6K1 w - - 0 1",
     "pergunta": "Toque na base da cadeia de peões pretos",
     "resposta": [
      "d6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Atacar a base da cadeia é bom porque…",
     "opcoes": [
      "A base não tem peão que a proteja",
      "Ela vale mais pontos"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Peões brancos em d4 e e5: a base é…",
     "opcoes": [
      "d4",
      "e5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "O peão passado no meio-jogo",
   "icone": "🛑",
   "ilustra": "muro",
   "objetivo": "Empurrar o próprio peão passado com o apoio das peças, e bloquear o do adversário com uma peça na casa da frente.",
   "atividade": "Partidas em que um lado começa com um peão passado no centro. O outro lado ganha um ponto se bloqueá-lo com um cavalo.",
   "abertura": "Peão passado no meio-jogo: ou ele anda, ou alguém o bloqueia!",
   "teoria": [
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
     "fen": "6k1/5ppp/5n2/3P4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "O cavalo é o melhor bloqueador: de d6, ele ainda ataca várias casas.",
     "setas": [
      {
       "de": "f6",
       "para": "e8",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Regra de ouro: **peão passado precisa ser empurrado**; peão passado do adversário precisa ser **bloqueado**.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: empurre o seu passado com as peças atrás dele; bloqueie o dele na casa da frente.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Passado no meio-jogo",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/3n2p1/8/4P3/8/8/6P1/4R1K1 w - - 0 1",
      "pergunta": "Toque na casa onde as pretas bloqueiam o peão passado branco",
      "resposta": [
       "e6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/5n2/8/2P5/8/6P1/2R3K1 w - - 0 1",
      "pergunta": "Toque na casa onde as pretas bloqueiam o peão passado branco",
      "resposta": [
       "c5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça bloqueia melhor um peão passado?",
      "opcoes": [
       "O cavalo",
       "A dama"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Onde fica a torre que empurra o peão passado?",
      "opcoes": [
       "Atrás dele",
       "Na frente dele"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Peão passado do adversário avançando: o que fazer?",
      "opcoes": [
       "Bloquear na casa da frente",
       "Deixar correr"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/6p1/3n4/8/5P2/8/6P1/5RK1 w - - 0 1",
     "pergunta": "Toque na casa onde as pretas bloqueiam o peão passado branco",
     "resposta": [
      "f5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "\"Peão passado precisa ser…\"",
     "opcoes": [
      "Empurrado",
      "Esquecido"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Um peão passado bloqueado por um cavalo fica…",
     "opcoes": [
      "Parado",
      "Mais rápido"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que a dama é um bloqueador ruim?",
     "opcoes": [
      "Ela vale muito e pode ser expulsa por peças menores",
      "Porque não anda para a frente"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "Caça às fraquezas",
   "icone": "🔍",
   "ilustra": "lupa",
   "objetivo": "Encontrar as fraquezas de peões do adversário (dobrados, isolados, atrasados, casas fracas) e montar um plano contra elas.",
   "atividade": "Caça em equipes no tabuleiro grande: cada equipe lista as fraquezas das duas cores. Depois, partidas.",
   "abertura": "Toda posição tem uma fraqueza escondida. Vamos caçar!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Caça às fraquezas**: peões dobrados, isolados, atrasados e casas fracas.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "6k1/pp3ppp/3p4/8/8/2P5/PPP2PPP/6K1 w - - 0 1",
     "texto": "**Aula 18, Peões dobrados:** Os peões brancos de c2 e c3 estão na **mesma coluna**: são **peões dobrados**.",
     "destaques": [
      {
       "casas": [
        "c2",
        "c3"
       ],
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "3r2k1/pp3ppp/4pn2/8/3P4/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 19, O peão isolado:** O peão branco de d4 não tem peões brancos nas colunas c e e: é um **peão isolado**.",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3p1n2/2p1p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 20, Peão atrasado e casa fraca:** O peão preto de d6 ficou **atrasado**: os vizinhos c5 e e5 já avançaram e não podem mais protegê-lo.",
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
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "**Aula 21, Cadeia de peões: ataque a base:** Os peões brancos de d4 e e5 formam uma **cadeia**: estão na diagonal, e o de trás protege o da frente. As pretas têm a cadeia delas também: d5 e e6.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "d5",
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/5n2/3P4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 22, O peão passado no meio-jogo:** O peão branco de d5 é passado e tem a torre branca **atrás**, empurrando.",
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
     "fen": "inicial",
     "texto": "Depois de achar a fraqueza: **ataque-a** com as peças, ou **ocupe** a casa fraca.",
     "pose": "pensativo"
    },
    {
     "fen": "2r3k1/pp3ppp/3p4/8/8/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "O peão preto de d6 é isolado. A torre branca já o mira pela coluna d!",
     "pose": "atencao",
     "setas": [
      {
       "de": "d1",
       "para": "d6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ache a fraqueza do adversário e jogue contra ela. E cuide das suas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/p1p2pp1/2p5/8/8/8/PP3PP1/6K1 w - - 0 1",
      "pergunta": "Toque num peão preto dobrado",
      "resposta": [
       "c6",
       "c7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/pp4p1/4p3/8/8/3P4/P1P3P1/6K1 w - - 0 1",
      "pergunta": "Toque no peão preto isolado",
      "resposta": [
       "e6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/2p5/1p1p4/1P1P4/8/6P1/6K1 w - - 0 1",
      "pergunta": "Toque no peão preto atrasado",
      "resposta": [
       "c6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas ilhas de peões as pretas têm?",
      "opcoes": [
       "3",
       "2",
       "4"
      ],
      "correta": 0,
      "fen": "6k1/p5pp/2p5/3p4/8/8/P5P1/6K1 w - - 0 1"
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/4p3/3pP3/3P4/8/6P1/6K1 w - - 0 1",
      "pergunta": "Toque na base da cadeia de peões brancos",
      "resposta": [
       "d4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/pp5p/8/8/4P3/8/PP4PP/6K1 w - - 0 1",
     "pergunta": "Toque no peão branco isolado",
     "resposta": [
      "e4"
     ]
    },
    {
     "tipo": "casa",
     "fen": "6k1/6p1/3p4/2p1p3/2P1P3/8/6P1/6K1 w - - 0 1",
     "pergunta": "Toque na casa fraca das pretas",
     "resposta": [
      "d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Achou a fraqueza do adversário. E agora?",
     "opcoes": [
      "Atacar com as peças ou ocupar a casa fraca",
      "Ignorar"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual estrutura é melhor?",
     "opcoes": [
      "Peões unidos, sem ilhas sobrando",
      "Muitos peões isolados"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão e torneio do 3º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar ilhas de peões, dobrados, isolados, atrasados, cadeias e peão passado, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço), com relógio e anotação. No fim, cada aluno aponta uma fraqueza de peões da sua partida.",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **ilhas**, **peões dobrados**, **isolados**, **atrasados**, **cadeias** e **peão passado**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "6k1/ppp2ppp/8/8/3P4/8/PP3PPP/6K1 w - - 0 1",
     "texto": "**Aula 17, Ilhas de peões:** As brancas têm **3 ilhas**: a e b; d sozinho; f, g e h.",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "f2",
        "g2",
        "h2"
       ],
       "cor": "verde"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "6k1/pp3ppp/3p4/8/8/2P5/PPP2PPP/6K1 w - - 0 1",
     "texto": "**Aula 18, Peões dobrados:** Os peões brancos de c2 e c3 estão na **mesma coluna**: são **peões dobrados**.",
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
     "fen": "3r2k1/pp3ppp/4pn2/8/3P4/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 19, O peão isolado:** O peão branco de d4 não tem peões brancos nas colunas c e e: é um **peão isolado**.",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/3p1n2/2p1p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 20, Peão atrasado e casa fraca:** O peão preto de d6 ficou **atrasado**: os vizinhos c5 e e5 já avançaram e não podem mais protegê-lo.",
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
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "**Aula 21, Cadeia de peões: ataque a base:** Os peões brancos de d4 e e5 formam uma **cadeia**: estão na diagonal, e o de trás protege o da frente. As pretas têm a cadeia delas também: d5 e e6.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "d5",
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/5n2/3P4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 22, O peão passado no meio-jogo:** O peão branco de d5 é passado e tem a torre branca **atrás**, empurrando.",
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
     "fen": "inicial",
     "texto": "Os peões não voltam para trás: cada lance de peão muda a posição para sempre. Pense antes!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quantas ilhas de peões as brancas têm?",
      "opcoes": [
       "2",
       "3"
      ],
      "correta": 0,
      "fen": "6k1/p6p/8/8/8/8/PP3PP1/6K1 w - - 0 1"
     },
     {
      "tipo": "casa",
      "fen": "6k1/p5p1/8/8/8/7P/P6P/6K1 w - - 0 1",
      "pergunta": "Toque num peão branco dobrado",
      "resposta": [
       "h2",
       "h3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/p5p1/8/8/8/2P1P3/P4P2/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "a2",
       "c3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/2p5/3p4/3P4/2P5/6P1/6K1 w - - 0 1",
      "pergunta": "Toque na base da cadeia de peões brancos",
      "resposta": [
       "c3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão passado do adversário deve ser…",
      "opcoes": [
       "Bloqueado",
       "Ignorado"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Peão atrasado deixa na frente dele…",
     "opcoes": [
      "Uma casa fraca",
      "Uma coluna aberta"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Peões dobrados ficam…",
     "opcoes": [
      "Na mesma coluna",
      "Na mesma fileira"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma ilha com um peão só tem…",
     "opcoes": [
      "Um peão isolado",
      "Um peão dobrado"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Peões podem voltar para trás?",
     "opcoes": [
      "Não",
      "Sim"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Como fazer um plano",
   "icone": "🗺️",
   "ilustra": "mapa",
   "objetivo": "Montar um plano simples quando não há tática: ver a ameaça do adversário, achar a fraqueza dele, melhorar a pior peça.",
   "atividade": "Partidas com \"pausa do plano\": no 10º lance, cada jogador escreve o seu plano em uma frase e confere no fim se seguiu.",
   "abertura": "Quem joga sem plano anda em círculos. Vamos aprender a montar um!",
   "teoria": [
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
     "texto": "E a cada lance do adversário, faça de novo a primeira pergunta: **o que ele quer agora?** Se ele criar uma ameaça, o plano espera: primeiro a defesa.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: as três perguntas são **o que ele quer**, **onde ele é fraco** e **qual é a minha pior peça**. Com as respostas, escolha um objetivo e leve as peças até ele, juntas.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Plano",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é a primeira pergunta antes de jogar?",
      "opcoes": [
       "O que o adversário quer?",
       "Qual é a peça mais bonita?"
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
      "pergunta": "Um bom plano usa as peças…",
      "opcoes": [
       "Juntas, na mesma direção",
       "Cada uma para um lado"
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
     "tipo": "multipla",
     "pergunta": "Plano bom é…",
     "opcoes": [
      "Um objetivo de cada vez, com todas as peças",
      "Mudar de ideia a cada lance"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de seguir o seu plano, você confere…",
     "opcoes": [
      "Se o adversário tem alguma ameaça",
      "Quantos minutos faltam para o recreio"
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
     "pergunta": "Qual destas NÃO é uma pergunta do plano?",
     "opcoes": [
      "Qual é a cor da minha camiseta?",
      "Qual é a minha pior peça?"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "Quando atacar o rei",
   "icone": "⚔️",
   "ilustra": "raio",
   "objetivo": "Saber quando um ataque ao rei tem chance: rei no centro, poucas peças defendendo, muitas peças suas perto.",
   "atividade": "Partidas em que, antes de começar um ataque, o aluno conta as peças que atacam e as que defendem o rei adversário.",
   "abertura": "Atacar o rei é emocionante. Mas quando é a hora certa?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Antes de atacar o rei, **conte**: quantas peças minhas estão perto do rei dele? E quantas defendem?",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "5rk1/p4pp1/8/7Q/8/3B4/5PPP/6K1 w - - 0 1",
     "texto": "Aqui a dama e o bispo brancos miram h7, e nenhuma peça preta defende essa casa.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "h5",
       "para": "h7",
       "cor": "vermelho"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "5rk1/p4pp1/8/7Q/8/3B4/5PPP/6K1 w - - 0 1",
     "texto": "Sua vez: dê o xeque-mate!",
     "pose": "curioso",
     "interativo": {
      "lance": "h5h7",
      "acerto": "Xeque-mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Sinais de ataque: rei **no centro**, rei sem peões na frente, ou **mais atacantes que defensores**.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ataque quando tiver mais peças perto do rei dele. Sem isso, melhore as peças primeiro!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Atacar?",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/1q3PPP/4R1K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e1e8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando o ataque ao rei tem mais chance?",
      "opcoes": [
       "Quando há mais atacantes que defensores",
       "Sempre, logo no começo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei preto ainda está no centro, sem roque. Isso é…",
      "opcoes": [
       "Um sinal para atacar",
       "Bom para as pretas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/1q3PPP/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Atacar com uma peça só costuma…",
      "opcoes": [
       "Não funcionar: o ataque precisa de várias peças",
       "Dar mate sempre"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r5k1/5p1p/5Q1B/8/8/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "f6g7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Os peões na frente do rei foram embora. O rei ficou…",
     "opcoes": [
      "Mais exposto ao ataque",
      "Mais seguro"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de atacar, você conta…",
     "opcoes": [
      "Atacantes e defensores perto do rei",
      "Os peões do outro lado"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Sem peças suficientes para atacar, o melhor é…",
     "opcoes": [
      "Trazer mais peças antes",
      "Atacar mesmo assim"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Trocar ou não trocar?",
   "icone": "🔄",
   "ilustra": "balanca",
   "objetivo": "Decidir as trocas: quem tem vantagem de material troca peças; quem ataca evita trocar; troque a sua peça ruim pela boa dele.",
   "atividade": "Partidas em que, antes de cada troca, o jogador diz em voz alta por que a troca é boa para ele.",
   "abertura": "Toda troca muda a partida. Vamos aprender quando trocar!",
   "teoria": [
    {
     "fen": "3r2k1/p4ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "Trocar ou não trocar? Há regras que ajudam. **Regra 1**: com **material a mais**, troque **peças**. Aqui as brancas têm um peão a mais: trocando as torres, sobra um final de reis e peões em que esse peão decide.",
     "pose": "apresentando",
     "ilustra": "balanca",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "3r2k1/p4ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "Mas não troque os **peões**: são eles que viram dama no final. Com vantagem, troque peças; com desvantagem, tente trocar peões e procure um empate.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3q1rk1/p4pp1/8/7Q/8/3B4/5PPP/6K1 w - - 0 1",
     "texto": "**Regra 2**: quem está **atacando** evita trocas. Aqui a dama e o bispo brancos miram h7, perto do rei preto. Trocar a dama branca acabaria com o ataque. Já quem defende gosta de trocar as peças que atacam.",
     "pose": "atencao",
     "setas": [
      {
       "de": "h5",
       "para": "h7",
       "cor": "vermelho"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2b3k1/5ppp/3p4/2pPp3/2P1P3/8/4BPPP/6K1 w - - 0 1",
     "texto": "**Regra 3**: troque a sua **peça ruim** pela **peça boa** do adversário. O bispo branco de e2 está preso atrás dos peões em casas claras, enquanto o bispo preto de c8 está livre. Levar o bispo a g4 para trocá-lo é uma ótima ideia.",
     "destaques": [
      {
       "casas": [
        "e2"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "c8"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "g4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "1n4k1/3n1ppp/3p4/2pPp3/2P1P3/2N2N2/5PPP/6K1 w - - 0 1",
     "texto": "**Regra 4**: quem tem **menos espaço** gosta de trocar. As pretas estão apertadas, com os cavalos se atrapalhando atrás dos peões. Cada troca abre espaço para as peças que sobram respirarem.",
     "destaques": [
      {
       "casas": [
        "d7",
        "b8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de trocar, pergunte **quem fica melhor depois da troca**. Com vantagem, troque peças e guarde os peões; atacando, não troque; troque a sua peça ruim pela boa dele; apertado, troque para respirar.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Trocas",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Você tem uma torre a mais. Trocar as damas é…",
      "opcoes": [
       "Bom: a vantagem fica mais clara",
       "Ruim"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Você está atacando o rei dele. Ele oferece troca de damas. Você…",
      "opcoes": [
       "Evita a troca e mantém o ataque",
       "Troca na hora"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O seu bispo é ruim e o cavalo dele está num posto avançado. Trocar os dois é…",
      "opcoes": [
       "Bom para você",
       "Ruim para você"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Com material a menos, você prefere…",
      "opcoes": [
       "Evitar trocas",
       "Trocar tudo"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a pergunta antes de toda troca?",
      "opcoes": [
       "Quem fica melhor depois da troca?",
       "Qual peça é mais bonita?"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Defendendo contra um ataque, trocar as peças atacantes é…",
     "opcoes": [
      "Bom",
      "Ruim"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Com um peão a mais no final, trocar as últimas peças pode…",
     "opcoes": [
      "Levar a um final de peões ganho",
      "Sempre empatar"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Pouco espaço e peças apertadas: as trocas…",
     "opcoes": [
      "Ajudam a respirar",
      "Pioram sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Trocar sem pensar é…",
     "opcoes": [
      "Um erro comum",
      "Sempre bom"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Analisando a própria partida",
   "icone": "🧐",
   "ilustra": "lupa",
   "objetivo": "Rever as próprias partidas a partir da súmula: achar o momento decisivo, os erros e o que fazer diferente.",
   "atividade": "Cada aluno traz uma súmula de partida do torneio, reproduz no tabuleiro com um colega e marca os 3 momentos mais importantes.",
   "abertura": "Quem estuda as próprias partidas aprende o dobro!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Toda partida ensina alguma coisa, principalmente as que a gente perde. Com a **súmula**, dá para reproduzir a partida lance por lance depois do jogo, com calma.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "inicial",
     "texto": "Vamos analisar uma partida curta: 1. e4 e5 2. Bc4 Cc6 3. Dh5 Cf6. Reproduza junto, lance por lance.",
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
     "texto": "Primeiro passo: achar o **momento decisivo**, o lance em que a partida mudou de lado. Aqui foi o último lance das pretas: o cavalo foi para f6 e ninguém defende f7, atacado pela dama e pelo bispo brancos.",
     "pose": "atencao",
     "setas": [
      {
       "de": "h5",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      }
     ],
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
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "E as brancas aproveitaram: a dama captura em f7, e é xeque-mate.",
     "animacao": [
      "h5f7"
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "Segundo passo: para cada erro, perguntar **o que eu deixei de ver?** As pretas não olharam a ameaça do adversário. O lance certo era defender f7, por exemplo com a dama em e7 ou com o peão em g6, que ainda ataca a dama.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "d8",
       "para": "e7",
       "cor": "azul"
      },
      {
       "de": "g7",
       "para": "g6",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "Terceiro passo: dar **nome** ao erro. Foi uma tática que você não viu? Uma ameaça dele que passou batido? Uma peça deixada sem defesa? Pouco tempo no relógio? Aqui foi uma **ameaça não vista**.",
     "pose": "pensativo",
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
     "texto": "Quarto passo: escrever **uma lição** da partida, numa frase: \"Na próxima vez, antes de jogar, eu vou olhar o que o lance dele ameaça.\" Com o tempo, as suas lições mostram os erros que você mais repete.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: reproduza a partida pela súmula, ache o momento decisivo, descubra o que deixou de ver, dê nome ao erro e anote a lição. Analise também as vitórias: o adversário pode ter errado antes de você perceber!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Análise",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Para analisar uma partida, você precisa…",
      "opcoes": [
       "Da súmula com os lances anotados",
       "Lembrar de cabeça"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O momento decisivo é…",
      "opcoes": [
       "Onde a partida mudou de lado",
       "O primeiro lance"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Você perdeu uma peça no lance 15. O que perguntar?",
      "opcoes": [
       "O que eu deixei de ver?",
       "De quem é a culpa?"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando é melhor analisar a partida?",
      "opcoes": [
       "Logo depois, com a partida fresca na memória",
       "Nunca"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Analisar as partidas que você ganhou também é útil?",
      "opcoes": [
       "Sim: até vitórias têm erros",
       "Não"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Analisar com o adversário depois da partida é…",
     "opcoes": [
      "Uma boa forma de aprender",
      "Proibido"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "No fim da análise, você escreve…",
     "opcoes": [
      "Uma lição para a próxima partida",
      "Só o resultado"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Os erros mais comuns são…",
     "opcoes": [
      "Peças penduradas e ameaças não vistas",
      "Lances de rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para que serve a súmula depois do torneio?",
     "opcoes": [
      "Para estudar a partida",
      "Para jogar fora"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "Lances candidatos: pense antes de jogar",
   "icone": "🤔",
   "ilustra": "quebracabeca",
   "objetivo": "Antes de jogar, listar 2 ou 3 lances candidatos e conferir cada um: xeques, capturas e ameaças, e a resposta do adversário.",
   "atividade": "Partidas com \"lista de candidatos\": em cada lance importante, o aluno escreve 2 candidatos antes de escolher.",
   "abertura": "Os melhores jogadores não jogam o primeiro lance que veem. Eles comparam!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Lances candidatos** são os 2 ou 3 lances que parecem bons numa posição. Em vez de jogar o primeiro que aparece, liste os candidatos e compare.",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
    },
    {
     "fen": "6k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Por onde começar a lista? Pelos lances mais fortes: **xeques**, **capturas** e **ameaças**. Aqui não há xeque, mas há uma captura: o cavalo preto em d5 está sem defesa.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "d1",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Sua vez: capture o cavalo preto!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d5",
      "acerto": "Peça de graça!"
     }
    },
    {
     "fen": "6k1/5ppp/4p3/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Agora cuidado: a captura mais óbvia nem sempre é boa. Aqui o cavalo preto está **protegido** pelo peão de e6. Se a torre capturar, o peão retoma: a torre (5 pontos) sai pelo cavalo (3).",
     "pose": "atencao",
     "setas": [
      {
       "de": "d1",
       "para": "d5",
       "cor": "vermelho"
      },
      {
       "de": "e6",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4r1k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "E olhe também os xeques, capturas e ameaças **dele**. Aqui, se a torre branca sair de d1 para capturar o cavalo, a torre preta dá **xeque-mate** em e1: o rei branco está preso pelos próprios peões.",
     "pose": "surpreso",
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
        "e1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4r1k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Por isso, para cada candidato, pergunte: **qual é a melhor resposta dele?** Aqui o lance seguro é abrir uma saída para o rei, como o peão de h2 para h3. A captura pode esperar.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "h2",
       "para": "h3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: liste 2 ou 3 candidatos, começando por xeques, capturas e ameaças; para cada um, procure a melhor resposta do adversário; só então escolha. Pense antes de tocar na peça!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Candidatos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/3b4/8/5PPP/3Q2K1 w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "d1d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais lances você olha primeiro?",
      "opcoes": [
       "Xeques, capturas e ameaças",
       "Lances de peão na beira"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Achou um lance bom. O que fazer antes de jogar?",
      "opcoes": [
       "Ver a melhor resposta do adversário",
       "Jogar rápido"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/4n3/8/5PPP/4R1K1 w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "e1e4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos candidatos você costuma comparar?",
      "opcoes": [
       "2 ou 3",
       "Só 1"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6kr/5p2/6p1/8/8/8/1B3PPP/6K1 w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "b2h8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que comparar candidatos?",
     "opcoes": [
      "O primeiro lance que vemos nem sempre é o melhor",
      "Para gastar tempo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de jogar, você também olha…",
     "opcoes": [
      "As ameaças do adversário",
      "A janela"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Jogar sem pensar na resposta do adversário é…",
     "opcoes": [
      "Um erro comum",
      "O certo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "O tempo no relógio",
   "icone": "⏳",
   "ilustra": "alarme",
   "objetivo": "Distribuir o tempo do relógio: rápido na abertura conhecida, mais tempo nos momentos críticos, e nunca ficar sem tempo.",
   "atividade": "Partidas de 15 minutos com relógio. Ao fim, cada um anota quanto tempo sobrou e onde gastou mais.",
   "abertura": "Uma partida bem jogada pode ser perdida no relógio. Vamos cuidar do tempo!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O tempo do relógio também é uma peça do jogo: quem fica sem tempo perde, mesmo com a posição ganha. Primeira regra: na **abertura**, jogue rápido os lances que você já conhece, sem gastar muito tempo.",
     "pose": "apresentando",
     "ilustra": "alarme",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6"
     ]
    },
    {
     "fen": "4r1k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Segunda regra: gaste tempo nos **momentos críticos**. Esta posição merece minutos: há uma captura tentadora, mas a torre preta ameaça mate na última fileira. Um lance apressado aqui perde a partida.",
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
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Outros momentos críticos: uma **troca** que muda o tipo de final, a decisão de **atacar** o rei, ou quando o adversário faz uma **ameaça**. Nos lances simples (retomar uma peça, um lance único), jogue rápido.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Com **pouco tempo**, simplifique: confira só os xeques e capturas do adversário, jogue lances seguros e, se estiver ganhando, troque peças. Uma posição simples é mais fácil de jogar rápido.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Nas partidas com **incremento** (como 10+5), cada lance devolve alguns segundos. Mesmo com pouco tempo, dá para continuar com calma: um lance seguro por vez.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "E use o tempo **do adversário**: enquanto ele pensa, você pode pensar no plano geral. Quando chegar a sua vez, sobra só conferir o lance.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rápido no que é simples, devagar no que é importante, simples quando o tempo aperta, e nunca deixe o tempo acabar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Tempo",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Onde gastar mais tempo?",
      "opcoes": [
       "Nos momentos críticos",
       "Nos primeiros lances conhecidos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Faltam 30 segundos e a posição é complicada. O que fazer?",
      "opcoes": [
       "Jogar lances seguros e rápidos",
       "Pensar 5 minutos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Gastar metade do tempo nos 5 primeiros lances é…",
      "opcoes": [
       "Um erro",
       "Uma boa ideia"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O adversário está com pouco tempo. Você…",
      "opcoes": [
       "Joga lances seguros e deixa ele decidir rápido",
       "Oferece empate na hora"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Um momento crítico é…",
      "opcoes": [
       "Quando uma decisão muda a partida",
       "Qualquer lance de peão"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Com o relógio, perder por tempo é…",
     "opcoes": [
      "Perder a partida",
      "Empate sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Lance óbvio (só uma recaptura possível): quanto tempo gastar?",
     "opcoes": [
      "Pouco",
      "Muito"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Um bom hábito é…",
     "opcoes": [
      "Olhar o relógio de vez em quando",
      "Nunca olhar o relógio"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem tem mais tempo no final…",
     "opcoes": [
      "Pode pensar com calma nos lances difíceis",
      "Perde sempre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: festival de estratégia",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar o ano: regras de torneio, empates, peças bem colocadas, estrutura de peões e plano.",
   "atividade": "Festival de estratégia: estações pela sala, cada uma com uma posição e uma pergunta. As duplas passam por todas e anotam as respostas.",
   "abertura": "Festival de estratégia: tudo o que a gente aprendeu no ano!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste ano: **regras de torneio**, **empates**, **peças no lugar certo**, **estrutura de peões** e **plano**.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "8/8/5k2/8/3K4/4N3/8/8 w - - 0 1",
     "texto": "**Aula 3, O relógio de xadrez:** Quando o tempo de alguém acaba, ele **perde**, mas só se o adversário ainda puder dar mate. Aqui as pretas só têm o rei: se o tempo das brancas acabar, a partida é **empate**, porque um rei sozinho nunca dá mate.",
     "destaques": [
      {
       "casas": [
        "f6"
       ],
       "cor": "azul"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "6k1/6pp/8/4p3/4P3/5N2/6PP/6K1 w - - 0 1",
     "texto": "**Aula 6, Regras de torneio:** **Peça tocada, peça jogada**: se você tocar de propósito numa peça **sua**, precisa jogar com ela, se ela tiver lance permitido. Tocou no cavalo branco? Então o lance tem que ser de cavalo, para uma destas casas.",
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
     "fen": "2r3k1/pp1R1ppp/8/8/8/8/PP3PPP/6K1 w - - 0 1",
     "texto": "**Aula 10, Torre na 7ª fileira:** A torre branca chegou à **7ª fileira**: lá estão os peões pretos que ainda não andaram.",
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
     "fen": "6k1/p2nb1pp/8/8/8/2BB4/P5PP/6K1 w - - 0 1",
     "texto": "**Aula 14, O par de bispos:** Quem tem os dois bispos tem o **par de bispos**. Um anda nas casas claras e o outro nas escuras: juntos, cobrem o tabuleiro inteiro, sem buraco nenhum.",
     "setas": [
      {
       "de": "d3",
       "para": "a6",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "b1",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "f1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a5",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "g7",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "a1",
       "cor": "verde"
      },
      {
       "de": "c3",
       "para": "e1",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/pp3ppp/3p4/8/8/2P5/PPP2PPP/6K1 w - - 0 1",
     "texto": "**Aula 18, Peões dobrados:** Os peões brancos de c2 e c3 estão na **mesma coluna**: são **peões dobrados**.",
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
     "fen": "6k1/2p2pp1/4p3/3pP3/3P4/8/5PP1/6K1 w - - 0 1",
     "texto": "**Aula 21, Cadeia de peões: ataque a base:** Os peões brancos de d4 e e5 formam uma **cadeia**: estão na diagonal, e o de trás protege o da frente. As pretas têm a cadeia delas também: d5 e e6.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "d5",
        "e6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "5rk1/p4pp1/8/7Q/8/3B4/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 26, Quando atacar o rei:** Aqui a dama e o bispo brancos miram h7, e nenhuma peça preta defende essa casa.",
     "setas": [
      {
       "de": "h5",
       "para": "h7",
       "cor": "vermelho"
      },
      {
       "de": "d3",
       "para": "h7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "**Aula 29, Lances candidatos: pense antes de jogar:** Por onde começar a lista? Pelos lances mais fortes: **xeques**, **capturas** e **ameaças**. Aqui não há xeque, mas há uma captura: o cavalo preto em d5 está sem defesa.",
     "setas": [
      {
       "de": "d1",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Torre na coluna aberta, cavalo na casa forte, bispo livre, e um plano contra a fraqueza dele!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: pense antes de jogar, anote a partida e estude depois!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "casa",
      "fen": "5rk1/ppp3pp/8/8/8/8/PPP3PP/5RK1 w - - 0 1",
      "pergunta": "Toque numa casa de uma coluna aberta que nenhuma torre ocupa",
      "resposta": [
       "d1",
       "d2",
       "d3",
       "d4",
       "d5",
       "d6",
       "d7",
       "d8",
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
      "fen": "6k1/6p1/3p4/2pPp3/2P1P3/3B4/6P1/6K1 w - - 0 1",
      "pergunta": "Toque no bispo branco ruim",
      "resposta": [
       "d3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/p5p1/8/8/8/8/P1PP2P1/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "a2",
       "g2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Xeque perpétuo é…",
      "opcoes": [
       "Empate",
       "Vitória"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Rei e cavalo contra rei é…",
      "opcoes": [
       "Empate",
       "Vitória do cavalo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Como se anota o cavalo capturando em f7 com xeque?",
     "opcoes": [
      "Cxf7+",
      "Cf7x"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "6k1/6p1/3p4/2p1p3/2P1P3/8/6P1/6K1 w - - 0 1",
     "pergunta": "Toque na casa fraca das pretas",
     "resposta": [
      "d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Com material a mais, você…",
     "opcoes": [
      "Troca peças",
      "Evita trocas"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A primeira pergunta do plano é…",
     "opcoes": [
      "O que o adversário quer?",
      "Que horas são?"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "5-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o ano com um torneio oficial: relógio, anotação e regras de torneio.",
   "atividade": "Torneio de encerramento em 5 rodadas (sistema suíço), com relógio e anotação, e entrega dos certificados do ano.",
   "abertura": "Último dia do ano: torneio de verdade e festa!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Último dia: **torneio de encerramento**, com relógio, anotação e as regras oficiais.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "6rk/7p/8/8/8/5Q1P/r4PPK/1q6 w - - 0 1",
     "texto": "**Aula 5, Xeque perpétuo:** Xeque em f6: a torre preta tapa em g7. Xeque em f8: a torre volta para g8…",
     "animacao": [
      "f3f6",
      "g8g7",
      "f6f8",
      "g7g8"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "2b3k1/5ppp/3p4/4p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 12, Casas fortes: o posto avançado do cavalo:** A casa d5 é uma **casa forte**, um **posto avançado**: ela está protegida pelos peões brancos de c4 e e4, e **nenhum peão preto** consegue atacá-la.",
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
     "fen": "6k1/5ppp/3p1n2/2p1p3/2P1P3/5N2/5PPP/6K1 w - - 0 1",
     "texto": "**Aula 20, Peão atrasado e casa fraca:** O peão preto de d6 ficou **atrasado**: os vizinhos c5 e e5 já avançaram e não podem mais protegê-lo.",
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
     "fen": "inicial",
     "texto": "Lembre: peça tocada é peça jogada, aperte o relógio com a mesma mão e aperte a mão do adversário no fim.",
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
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h5f7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Torre na 7ª fileira ataca…",
      "opcoes": [
       "Os peões que não andaram",
       "O próprio rei"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Rei e bispo contra rei é…",
      "opcoes": [
       "Empate",
       "Vitória do bispo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "6k1/p5p1/8/8/8/1P6/PP4P1/6K1 w - - 0 1",
     "pergunta": "Toque num peão branco dobrado",
     "resposta": [
      "b2",
      "b3"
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
 ]
};
