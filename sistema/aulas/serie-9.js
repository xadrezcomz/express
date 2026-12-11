// Gerado por ferramentas/gera-aulas.js 9 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['9'] = {
 "serie": "9",
 "nome": "9º ano",
 "idade": "14 e 15 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano do enxadrista de torneio: estrutura de peões em posições reais de abertura (isolado, dobrados, pendentes, atrasado, cadeia, ataque de minoria, casas fracas e rupturas) no 1º bimestre; o pensamento (o que o adversário quer, profilaxia, pior peça, lances candidatos, trocas, defesa ativa e checagem de segurança) no 2º; análise de partidas famosas (a Imortal, Réti x Tartakower, a caça ao rei de Lasker, a Partida do Século de Fischer), das próprias partidas e com o computador no 3º; preparação para o torneio (regras da FIDE, relógio, repertório, sistemas de torneio, rating e preparação) no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Revisão e estrutura de peões",
  "Profilaxia e o pensamento do enxadrista",
  "Análise de partidas",
  "Preparação para o torneio"
 ],
 "aulas": [
  {
   "id": "9-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: táticas, finais e aberturas",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) as táticas, os mates, os finais e os princípios de abertura, e apresentar o ano: estratégia, análise e torneio.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre com relógio (10 minutos para cada); depois, os dois olham juntos o lance que decidiu a partida.",
   "abertura": "Bem-vindos ao 9º ano! O ano de pensar como um enxadrista de torneio.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 9º ano! Neste ano: **estrutura de peões**, **profilaxia** (pensar no plano do adversário), **análise** de partidas famosas e a **preparação para o torneio**.",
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
     "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1",
     "texto": "Um gostinho do ano: os peões formam o **esqueleto** da posição. Eles quase não voltam atrás e decidem onde as peças ficam bem. Aqui, o peão branco de d4 está sozinho: é um **peão isolado**.",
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
     "fen": "inicial",
     "texto": "E uma pergunta para fazer a cada lance, o ano inteiro: **o que o adversário quer fazer?** É a base da profilaxia.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/6pp/2q5/3N4/8/8/6PP/6K1 w - - 0 1",
      "pergunta": "Ache o garfo do cavalo branco",
      "solucao": [
       "d5e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3r2k1/5ppp/1q6/3Q4/8/8/5PPP/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d5d8",
       "b6d8",
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k4/8/8/3KP3/8/8/8 w - - 0 1",
      "pergunta": "As brancas jogam e vencem. Qual é o lance do rei branco?",
      "solucao": [
       "d4d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na abertura, o mais importante é…",
      "opcoes": [
       "Desenvolver as peças, lutar pelo centro e rocar",
       "Mexer a dama logo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/8/q5PP/2R4K w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "c1c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A posição de Lucena é para…",
     "opcoes": [
      "Vencer, construindo a ponte",
      "Empatar"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Profilaxia é…",
     "opcoes": [
      "Pensar no plano do adversário e impedi-lo",
      "Trocar todas as peças"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "O peão isolado: atacar e bloquear",
   "icone": "🧍",
   "ilustra": "alvo",
   "objetivo": "Jogar com e contra o peão isolado da dama: quem o tem ataca e prepara a ruptura d4-d5; quem joga contra bloqueia a casa da frente e troca peças.",
   "atividade": "Partidas a partir da posição do peão isolado (Caro-Kann, Ataque Panov). Um lado ataca com o peão isolado, o outro bloqueia; depois troquem.",
   "abertura": "Um peão sozinho no centro: força ou fraqueza? Depende de quem joga!",
   "teoria": [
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
     "fen": "r1bq1rk1/pp2bppp/2n2n2/3p2B1/3N4/2N3P1/PP2PPBP/R2Q1RK1 b - - 0 1",
     "texto": "Do outro lado: aqui o isolado é preto (em d5), e o cavalo branco de d4 está na frente dele, bloqueando.",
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
     "fen": "inicial",
     "texto": "Com o isolado: **ataque**, mantenha as peças e procure a ruptura **d4-d5**. Contra o isolado: **bloqueie** a casa da frente e **troque peças**: no final, o isolado é só fraco.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: o isolado é forte no meio-jogo e fraco no final.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O peão isolado",
    "itens": [
     {
      "tipo": "casa",
      "fen": "r1bq1rk1/pp3ppp/2n1pb2/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/pp2bppp/2n2n2/3p2B1/3p4/2N2NP1/PP2PPBP/R2Q1RK1 w - - 0 1",
      "pergunta": "Recupere o peão: pegue em d4 com o cavalo branco, na frente do peão isolado",
      "solucao": [
       "f3d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra o peão isolado, o melhor é…",
      "opcoes": [
       "Bloquear a casa da frente e trocar peças",
       "Trocar todos os peões"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "r1bq1rk1/pp2bpp1/2n2n1p/3p2B1/3N4/2N3P1/PP2PPBP/R2Q1RK1 w - - 0 1",
      "pergunta": "Toque no peão preto isolado",
      "resposta": [
       "d5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Quem tem o peão isolado deve…",
     "opcoes": [
      "Atacar e manter as peças no tabuleiro",
      "Trocar as peças e ir para o final"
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
    },
    {
     "tipo": "multipla",
     "pergunta": "No final, o peão isolado costuma ser…",
     "opcoes": [
      "Uma fraqueza",
      "Uma força"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "Peões dobrados e peões pendentes",
   "icone": "👥",
   "ilustra": "tres",
   "objetivo": "Avaliar os peões dobrados (fraqueza em troca de colunas e do par de bispos) e os peões pendentes (c e d lado a lado, sem vizinhos), e saber quando avançá-los.",
   "atividade": "Partidas a partir da Defesa Nimzo-Índia com os peões dobrados (1.d4 Cf6 2.c4 e6 3.Cc3 Bb4 4.a3 Bxc3+ 5.bxc3). Quem ficou com os dobrados tenta usar o par de bispos.",
   "abertura": "Peão dobrado é sempre ruim? Nem sempre!",
   "teoria": [
    {
     "fen": "rnbqk2r/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR b KQkq - 0 1",
     "texto": "Na Nimzo-Índia, as pretas trocam o bispo pelo cavalo e as brancas ficam com **peões dobrados** em c3 e c4.",
     "pose": "apresentando",
     "ilustra": "tres",
     "destaques": [
      {
       "casas": [
        "c3",
        "c4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqk2r/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR b KQkq - 0 1",
     "texto": "Em troca, as brancas têm o **par de bispos** e a coluna b semiaberta. Os dobrados são um alvo (sobretudo c4), mas também controlam casas do centro.",
     "destaques": [
      {
       "casas": [
        "b4",
        "d4",
        "d5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rn1q1rk1/pb2bpp1/5n1p/2pp4/7B/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 1",
     "texto": "**Peões pendentes**: os peões pretos de c5 e d5, lado a lado, sem peões nas colunas b e e. Eles controlam o centro…",
     "destaques": [
      {
       "casas": [
        "c5",
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rn1q1rk1/pb2bpp1/5n1p/2pp4/7B/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 1",
     "texto": "…mas podem virar alvos. O avanço de um deles cria uma casa fraca para o adversário. O avanço certo, na hora certa, abre linhas para o ataque.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "b4",
        "e4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **dobrados** = fraqueza com compensação; **pendentes** = força no centro, mas cuidado com os ataques.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dobrados e pendentes",
    "itens": [
     {
      "tipo": "casa",
      "fen": "rnbq1rk1/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR w KQ - 0 1",
      "pergunta": "Toque num peão branco dobrado",
      "resposta": [
       "c3",
       "c4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Toque num peão preto dobrado",
      "resposta": [
       "c6",
       "c7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "rn1q1rk1/pb2bpp1/5n1p/2pp4/7B/2NBPN2/PP3PPP/2RQ1RK1 b - - 0 1",
      "pergunta": "Toque num peão preto pendente",
      "resposta": [
       "c5",
       "d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Nimzo-Índia, a compensação das brancas pelos dobrados é…",
      "opcoes": [
       "O par de bispos",
       "Um peão a mais"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Peões pendentes são…",
     "opcoes": [
      "Dois peões lado a lado nas colunas c e d, sem peões vizinhos",
      "Dois peões na mesma coluna"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Os peões pretos de c5 e d5 são…",
     "opcoes": [
      "Pendentes",
      "Dobrados"
     ],
     "correta": 0,
     "fen": "rn1q1rk1/pb2bpp1/5n1p/2pp4/7B/2NBPN2/PP2QPPP/R4RK1 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O que acontece quando um peão pendente avança?",
     "opcoes": [
      "Ele deixa para trás uma casa fraca",
      "Ele vira dama"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "Peão atrasado e cadeia de peões",
   "icone": "⛓️",
   "ilustra": "escada",
   "objetivo": "Reconhecer o peão atrasado e a casa fraca na frente dele (a Siciliana Sveshnikov), e atacar a base de uma cadeia de peões (a Francesa).",
   "atividade": "Partidas começando na Francesa Avanço (1.e4 e6 2.d4 d5 3.e5 c5). As pretas atacam a base d4; as brancas defendem a cadeia.",
   "abertura": "Cadeia de peões: onde está o ponto fraco? Na base!",
   "teoria": [
    {
     "fen": "r1bqkb1r/pp3ppp/2np1n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1",
     "texto": "Na Siciliana Sveshnikov, o peão preto de d6 é **atrasado**: não pode avançar com segurança e nenhum peão preto o protege.",
     "pose": "apresentando",
     "ilustra": "escada",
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
     "fen": "r1bqkb1r/pp3ppp/2np1n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1",
     "texto": "Na frente dele, a casa **d5** é fraca para as pretas: o cavalo branco adora ir para lá.",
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
     "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "Na Francesa Avanço, os peões brancos de d4 e e5 formam uma **cadeia**. O peão da frente é protegido pelo de trás.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "O ponto fraco é a **base** da cadeia, o peão de d4: ninguém de peão o protege. As pretas o atacam com c5, o cavalo e a dama.",
     "setas": [
      {
       "de": "c5",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "c6",
       "para": "d4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na frente do **peão atrasado** há uma **casa fraca**; numa **cadeia**, ataque a **base**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Atrasado e cadeia",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/5p1p/p1np1p2/1p2p3/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 1",
      "pergunta": "Leve o cavalo branco de c3 para d5, a casa fraca das pretas",
      "solucao": [
       "c3d5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Toque na base da cadeia de peões brancos",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/P1P2N2/1P3PPP/RNBQKB1R b KQkq - 0 1",
      "pergunta": "Ataque a base da cadeia: leve a dama preta para b6",
      "solucao": [
       "d8b6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão atrasado é fraco porque…",
      "opcoes": [
       "Não pode avançar e nenhum peão o protege",
       "Já avançou demais"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2NN4/PP2BPPP/R1BQ1RK1 b - - 0 1",
     "pergunta": "Ataque a base da cadeia branca: avance o peão preto para f5",
     "solucao": [
      "f7f5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Numa cadeia de peões, o melhor alvo é…",
     "opcoes": [
      "A base",
      "O peão da frente"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual casa é a fraqueza das pretas nesta posição?",
     "opcoes": [
      "d5",
      "f5"
     ],
     "correta": 0,
     "fen": "r1bqkb1r/1p3ppp/p1np1n2/4p1B1/4P3/N1N5/PPP2PPP/R2QKB1R b KQkq - 0 1"
    }
   ]
  },
  {
   "id": "9-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "O ataque de minoria",
   "icone": "🐜",
   "ilustra": "soldado",
   "objetivo": "Conhecer a estrutura Carlsbad (Gambito da Dama, variante das trocas) e o ataque de minoria: dois peões contra três, para criar uma fraqueza no lado da dama das pretas.",
   "atividade": "Partidas começando na estrutura Carlsbad. As brancas fazem o ataque de minoria (b4-b5); as pretas procuram jogo no lado do rei.",
   "abertura": "Dois peões atacando três? Parece estranho, mas funciona!",
   "teoria": [
    {
     "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 0 1",
     "texto": "A estrutura **Carlsbad**: no lado da dama, as brancas têm dois peões (a e b) e as pretas três (a, b e c).",
     "pose": "apresentando",
     "ilustra": "soldado",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "a7",
        "b7",
        "c6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 0 1",
     "texto": "O **ataque de minoria**: as brancas avançam b4 e b5, com a minoria (2 peões) contra a maioria (3).",
     "setas": [
      {
       "de": "b2",
       "para": "b4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 0 1",
     "texto": "Depois de b5 e a troca em c6, o peão preto de c6 (ou de d5) fica **fraco**, e as peças brancas o atacam.",
     "destaques": [
      {
       "casas": [
        "c6",
        "d5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Enquanto isso, as pretas costumam jogar no lado do **rei**, com as peças. É uma corrida de planos!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Carlsbad, as brancas fazem o **ataque de minoria** para criar uma fraqueza no lado da dama.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ataque de minoria",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 1",
      "pergunta": "Comece o ataque de minoria: avance o peão branco de b2 para b4",
      "solucao": [
       "b2b4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No ataque de minoria, as brancas atacam com…",
      "opcoes": [
       "Dois peões contra três",
       "Três peões contra dois"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bqr1k1/1p3ppp/p1pb1nn1/3p2B1/PP1P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 1",
      "pergunta": "Continue o ataque de minoria: avance o peão branco para b5",
      "solucao": [
       "b4b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O objetivo do ataque de minoria é…",
      "opcoes": [
       "Criar um peão fraco no lado da dama das pretas",
       "Dar mate no rei preto"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual peão das brancas vai avançar em seguida no ataque de minoria?",
     "opcoes": [
      "O de b4, para b5",
      "O de h2, para h4"
     ],
     "correta": 0,
     "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - b3 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "A estrutura Carlsbad aparece em qual abertura?",
     "opcoes": [
      "Gambito da Dama, variante das trocas",
      "Defesa Siciliana"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Enquanto as brancas fazem o ataque de minoria, as pretas costumam…",
     "opcoes": [
      "Procurar jogo no lado do rei",
      "Ficar paradas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "Casas fracas e postos avançados",
   "icone": "🏕️",
   "ilustra": "castelo",
   "objetivo": "Encontrar as casas fracas do adversário (que nenhum peão dele pode atacar) e transformá-las em postos avançados para as peças, principalmente o cavalo.",
   "atividade": "Caça às casas fracas: em cada partida, depois do 10º lance, os dois jogadores param e apontam uma casa fraca do adversário.",
   "abertura": "Uma casa que nenhum peão pode atacar: lugar perfeito para um cavalo!",
   "teoria": [
    {
     "fen": "r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 0 1",
     "texto": "O cavalo branco de d5 está num **posto avançado**: no campo das pretas, protegido, e nenhum peão preto pode expulsá-lo.",
     "pose": "apresentando",
     "ilustra": "castelo",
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
     "fen": "r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 0 1",
     "texto": "Uma **casa fraca** é a que nenhum peão do dono pode mais atacar. Ela aparece quando os peões avançam: peão não volta atrás!",
     "destaques": [
      {
       "casas": [
        "f5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1",
     "texto": "Por isso, antes de avançar um peão, pergunte: **que casas eu deixo para trás?**",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "O cavalo é a peça que mais gosta de postos avançados: lá ele ataca muitas casas e não pode ser expulso.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ache as **casas fracas** dele e ocupe-as com as suas peças, de preferência um cavalo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Postos avançados",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Posto avançado é uma casa…",
      "opcoes": [
       "No campo do adversário, protegida, que nenhum peão dele pode atacar",
       "Na primeira fileira"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/5ppp/p1np1b2/1p1Np3/4P3/N1P5/PP3PPP/R2QKB1R b KQkq - 0 1",
      "pergunta": "Jogue Bg5: as pretas tentam trocar o bispo pelo cavalo forte de d5",
      "solucao": [
       "f6g5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça mais gosta de um posto avançado?",
      "opcoes": [
       "O cavalo",
       "A torre"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Depois de ...f5, qual casa continua sendo a grande fraqueza das pretas?",
      "opcoes": [
       "d5",
       "e4"
      ],
      "correta": 0,
      "fen": "r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Casa fraca é a que…",
     "opcoes": [
      "Nenhum peão do dono pode mais atacar",
      "Está vazia"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que pensar antes de avançar um peão?",
     "opcoes": [
      "Peão não volta atrás e deixa casas fracas",
      "Porque o peão vale pouco"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Onde está o cavalo branco forte?",
     "opcoes": [
      "Em d5, no posto avançado",
      "Em a3"
     ],
     "correta": 0,
     "fen": "r1bqkb1r/5p1p/p1np4/1p1Npp2/4P3/N2B4/PPP2PPP/R2QK2R b KQkq - 0 1"
    }
   ]
  },
  {
   "id": "9-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Rupturas: abrir linhas com peões",
   "icone": "💥",
   "ilustra": "raio",
   "objetivo": "Usar a ruptura de peões no meio-jogo para abrir linhas para as peças: a ruptura d4-d5 do peão isolado e as rupturas f5 e c5 contra as cadeias.",
   "atividade": "Partidas a partir da Índia do Rei com os centros fechados. Cada lado escolhe a sua ruptura (pretas f5, brancas c5) e a prepara antes de jogar.",
   "abertura": "Peões travados? Uma ruptura abre o jogo!",
   "teoria": [
    {
     "fen": "r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2NN4/PP2BPPP/R1BQ1RK1 w - f6 0 1",
     "texto": "Na Índia do Rei, os centros estão travados. As pretas rompem com **f5**, atacando a base da cadeia branca (e4).",
     "pose": "apresentando",
     "ilustra": "raio",
     "destaques": [
      {
       "casas": [
        "f5",
        "e4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2NN4/PP2BPPP/R1BQ1RK1 w - f6 0 1",
     "texto": "As brancas respondem com a sua ruptura no lado da dama: **c5**, contra o peão preto de d6.",
     "destaques": [
      {
       "casas": [
        "c4",
        "d6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pp2nppp/4pb2/3n4/3PB3/2N2N2/PP3PPP/R1BQR1K1 w - - 0 1",
     "texto": "Com o peão isolado, a ruptura é **d4-d5**: ela abre linhas para as peças brancas, que estão mais ativas.",
     "destaques": [
      {
       "casas": [
        "d4",
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Antes de romper, **prepare**: as peças precisam estar prontas para usar as linhas que vão abrir.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: a **ruptura** abre linhas. Rompa no lado onde suas peças estão mais fortes.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rupturas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N2P2/PP2B1PP/R1BQNRK1 b - - 0 1",
      "pergunta": "Rompa com o peão preto: avance para f5",
      "solucao": [
       "f7f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Índia do Rei com o centro fechado, as brancas rompem no…",
      "opcoes": [
       "Lado da dama, com c5",
       "Lado do rei, com f4"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2r1kb1r/pp3pp1/1qn1b2p/3pPp2/1P1P4/P1N1BN2/5PPP/R2Q1RK1 w k - 0 1",
      "pergunta": "Jogue Ch4: o cavalo branco ataca o peão preto de f5",
      "solucao": [
       "f3h4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Antes de uma ruptura, é preciso…",
      "opcoes": [
       "Preparar as peças para usar as linhas abertas",
       "Trocar as damas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bq1rk1/1ppnnpbp/3p2p1/p2Pp3/2P1P3/P1N5/1P1NBPPP/1RBQ1RK1 b - - 0 1",
     "pergunta": "Rompa com o peão preto: avance para f5",
     "solucao": [
      "f7f5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Ruptura é…",
     "opcoes": [
      "Um avanço de peão que abre linhas",
      "Uma troca de damas"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Com o peão isolado em d4, a ruptura das brancas é…",
     "opcoes": [
      "d4-d5",
      "b2-b4"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar as estruturas de peões (isolado, dobrados, pendentes, atrasado, cadeia, Carlsbad, casas fracas e rupturas) e jogar o torneio do bimestre.",
   "atividade": "Torneio da turma com relógio. Depois de cada partida, os dois dizem qual estrutura de peões apareceu.",
   "abertura": "Os peões contam a história da partida. Vamos revisar!",
   "teoria": [
    {
     "fen": "rn1q1rk1/pb2bpp1/5n1p/2pp4/7B/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 1",
     "texto": "Neste bimestre: **isolado**, **dobrados**, **pendentes**, **atrasado** e **casa fraca**, **cadeia**, **ataque de minoria** e **rupturas**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1",
     "texto": "**Aula 2, O peão isolado: atacar e bloquear:** O peão branco de d4 é **isolado**: não há peão branco nas colunas c e e para protegê-lo.",
     "destaques": [
      {
       "casas": [
        "d4"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rnbqk2r/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR b KQkq - 0 1",
     "texto": "**Aula 3, Peões dobrados e peões pendentes:** Na Nimzo-Índia, as pretas trocam o bispo pelo cavalo e as brancas ficam com **peões dobrados** em c3 e c4.",
     "destaques": [
      {
       "casas": [
        "c3",
        "c4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pp3ppp/2np1n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1",
     "texto": "**Aula 4, Peão atrasado e cadeia de peões:** Na Siciliana Sveshnikov, o peão preto de d6 é **atrasado**: não pode avançar com segurança e nenhum peão preto o protege.",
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
     "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 0 1",
     "texto": "**Aula 5, O ataque de minoria:** A estrutura **Carlsbad**: no lado da dama, as brancas têm dois peões (a e b) e as pretas três (a, b e c).",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "a7",
        "b7",
        "c6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 0 1",
     "texto": "**Aula 6, Casas fracas e postos avançados:** O cavalo branco de d5 está num **posto avançado**: no campo das pretas, protegido, e nenhum peão preto pode expulsá-lo.",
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
     "fen": "r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2NN4/PP2BPPP/R1BQ1RK1 w - f6 0 1",
     "texto": "**Aula 7, Rupturas: abrir linhas com peões:** Na Índia do Rei, os centros estão travados. As pretas rompem com **f5**, atacando a base da cadeia branca (e4).",
     "destaques": [
      {
       "casas": [
        "f5",
        "e4"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "No torneio: quando não souber o que fazer, olhe os peões. Eles dizem onde estão as fraquezas e para onde vão as peças.",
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
      "tipo": "casa",
      "fen": "r1bq1rk1/pp3ppp/2n1pb2/3n4/3PB3/2N2N2/PP3PPP/R1BQR1K1 b - - 0 1",
      "pergunta": "Toque no peão branco isolado",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "rnbqk2r/pp1p1ppp/4pn2/2p5/2PP4/P1P5/4PPPP/R1BQKBNR w KQkq c6 0 1",
      "pergunta": "Toque num peão branco dobrado",
      "resposta": [
       "c3",
       "c4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r2qkbnr/pp1b1ppp/2n1p3/2ppP3/3P4/2P2N2/PP2BPPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Ataque a base da cadeia: leve a dama preta para b6",
      "solucao": [
       "d8b6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqrnk1/pp3ppp/2pb1n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 1",
      "pergunta": "Comece o ataque de minoria: avance o peão branco de b2 para b4",
      "solucao": [
       "b2b4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra o peão isolado, a casa ideal para bloquear é…",
      "opcoes": [
       "A casa da frente dele",
       "A casa de trás"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "r1bqkb1r/1p3ppp/p1np1n2/1N2p1B1/4P3/2N5/PPP2PPP/R2QKB1R w KQkq - 0 1",
     "pergunta": "Toque no peão preto atrasado",
     "resposta": [
      "d6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Numa cadeia de peões, ataque…",
     "opcoes": [
      "A base",
      "O peão da frente"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Ataque de minoria: quantos peões contra quantos?",
     "opcoes": [
      "Dois contra três",
      "Três contra dois"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "O que o adversário quer?",
   "icone": "👀",
   "ilustra": "lupa",
   "objetivo": "Criar o hábito de, antes de cada lance, perguntar qual é a ameaça do último lance do adversário.",
   "atividade": "Partidas com uma regra: antes de jogar, cada um diz em voz alta o que o lance do adversário ameaça. Quem esquecer de dizer perde 30 segundos no relógio.",
   "abertura": "A pergunta mais importante do xadrez: o que ele quer?",
   "teoria": [
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "A dama branca foi para h5. O que ela quer? Ela e o bispo branco miram o peão preto de f7: a ameaça é **Dxf7**, com mate!",
     "pose": "apresentando",
     "ilustra": "lupa",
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
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "Quem não pergunta, cai. Quem pergunta, defende: g6 ou De7 protegem o peão.",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1",
     "texto": "Nem toda ameaça é tática. Às vezes o adversário quer **cravar** uma peça, **trocar** a sua melhor peça ou **ganhar espaço**.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Antes de cada lance, três perguntas: o que ele **ameaça**? O que ele **quer fazer depois**? E só então: o que **eu** quero?",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **leia o lance do adversário** antes de pensar no seu.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O que ele quer?",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
      "pergunta": "Defenda o peão de f7: leve o cavalo preto para f6, tapando a dama branca",
      "solucao": [
       "g8f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O que o cavalo branco de g5 pode fazer agora?",
      "opcoes": [
       "Capturar em f7, atacando a dama e a torre pretas",
       "Dar mate em h7"
      ],
      "correta": 0,
      "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Defenda-se com contra-ataque: avance o peão preto para d5, fechando a diagonal do bispo branco",
      "solucao": [
       "d7d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Antes de pensar no seu lance, pergunte…",
      "opcoes": [
       "O que o lance do adversário ameaça",
       "Qual peça é a mais bonita"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual é a ideia tática das brancas aqui?",
     "opcoes": [
      "Cxe5: o bispo preto de g4 fica sem defesa e há o mate de Légal",
      "Nenhuma"
     ],
     "correta": 0,
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O que a dama preta de b6 ataca?",
     "opcoes": [
      "O peão branco de b2",
      "O rei branco"
     ],
     "correta": 0,
     "fen": "rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/4P3/PPPN1PPP/R2QKBNR w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Ameaça não é só tática. Ela também pode ser…",
     "opcoes": [
      "Um plano: ganhar espaço, trocar uma peça boa, cravar",
      "Uma regra do torneio"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "Profilaxia: impedir o plano do adversário",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Fazer lances profiláticos: impedir antes de acontecer uma cravada, uma ameaça de mate no corredor ou a melhor jogada do adversário.",
   "atividade": "Partidas em que cada jogador, uma vez por partida, anota um lance profilático que fez (ou poderia ter feito). No fim, a dupla compara.",
   "abertura": "O melhor remédio é a prevenção!",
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
     "texto": "Resumo: descubra o plano do adversário e **impeça-o antes**. É a profilaxia.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Profilaxia",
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
      "tipo": "multipla",
      "pergunta": "Lance profilático é…",
      "opcoes": [
       "Um lance que impede o plano do adversário",
       "Um lance que dá xeque"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQR1K1 b - - 0 1",
      "pergunta": "Jogue h6: impeça o cavalo branco de ir para g5",
      "solucao": [
       "h7h6"
      ]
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
     "pergunta": "O lance h3 na Italiana serve para…",
     "opcoes": [
      "Impedir o bispo preto de ir para g4",
      "Atacar o rei preto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "A pior peça e a manobra",
   "icone": "🔧",
   "ilustra": "escada",
   "objetivo": "Encontrar a pior peça e levá-la, com uma manobra de vários lances, para uma casa melhor (como o caminho Cb1-d2-f1-g3 na Italiana).",
   "atividade": "Partidas lentas: duas vezes por partida, antes de jogar, cada um aponta a sua pior peça e diz para onde ela deveria ir.",
   "abertura": "Uma peça ruim é como um jogador no banco de reservas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quando não há tática nem plano claro, pergunte: **qual é a minha pior peça?** Melhorar a pior peça quase sempre é um bom lance.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "r1bq1rk1/1pp2pp1/3p1nnp/p1b1p3/P1B1P3/2PP1NN1/1P3PPP/R1BQR1K1 b - - 0 1",
     "texto": "Na Italiana, o cavalo branco de b1 não tinha uma boa casa. Ele fez a **manobra** b1-d2-f1-g3 e agora mira f5 e h5.",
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
     "fen": "r1bq1rk1/1pp2pp1/3p1nnp/p1b1p3/P1B1P3/2PP1NN1/1P3PPP/R1BQR1K1 b - - 0 1",
     "texto": "O cavalo preto fez o mesmo do outro lado: c6-e7-g6. Manobras assim, de 3 ou 4 lances, são típicas das posições fechadas.",
     "destaques": [
      {
       "casas": [
        "g6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Uma peça ruim pode ser: um bispo preso atrás dos próprios peões, um cavalo na borda, uma torre sem coluna.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ache a **pior peça** e faça a **manobra** para levá-la a uma casa boa.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A pior peça",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/1pp1nppp/3p1n2/p1b1p3/P1B1P3/2PP1N2/1P3PPP/RNBQR1K1 w - - 0 1",
      "pergunta": "Comece a manobra: leve o cavalo branco de b1 para d2",
      "solucao": [
       "b1d2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/1pp2ppp/3p1nn1/p1b1p3/P1B1P3/2PP1N2/1P1N1PPP/R1BQR1K1 w - - 0 1",
      "pergunta": "Continue a manobra: leve o cavalo branco de d2 para f1",
      "solucao": [
       "d2f1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual destas costuma ser uma peça ruim?",
      "opcoes": [
       "Um bispo preso atrás dos próprios peões",
       "Uma torre numa coluna aberta"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/1pp2ppp/2np1n2/p1b1p3/P1B1P3/2PP1N2/1P3PPP/RNBQR1K1 b - - 0 1",
      "pergunta": "Comece a manobra das pretas: leve o cavalo preto de c6 para e7, a caminho de g6",
      "solucao": [
       "c6e7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Sem tática e sem plano claro, um bom lance é…",
     "opcoes": [
      "Melhorar a pior peça",
      "Avançar um peão qualquer"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para onde vai o cavalo branco de f1 na manobra?",
     "opcoes": [
      "Para g3, mirando f5 e h5",
      "De volta para b1"
     ],
     "correta": 0,
     "fen": "r1bq1rk1/1pp2pp1/3p1nnp/p1b1p3/P1B1P3/2PP1N2/1P3PPP/R1BQRNK1 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma manobra é…",
     "opcoes": [
      "Uma sequência de lances para levar uma peça a uma casa melhor",
      "Uma troca de peças"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "Lances candidatos e cálculo",
   "icone": "🤔",
   "ilustra": "quebracabeca",
   "objetivo": "Calcular com método: listar os lances candidatos (xeques, capturas e ameaças primeiro), calcular cada um até o fim e só então escolher.",
   "atividade": "Partidas com relógio mais lento. Antes de cada captura ou xeque, o jogador anota na súmula os candidatos que considerou.",
   "abertura": "Grandes jogadores não calculam tudo: calculam os lances certos!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Os **lances candidatos** são os lances que merecem ser calculados. Comece pelos lances **forçantes**: **xeques**, **capturas** e **ameaças**.",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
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
     "texto": "Resumo: **xeques, capturas e ameaças** primeiro. Calcule até o fim e só então jogue.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Candidatos",
    "itens": [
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
      "tipo": "multipla",
      "pergunta": "Quais lances você examina primeiro?",
      "opcoes": [
       "Xeques, capturas e ameaças",
       "Lances de peão de torre"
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
     "fen": "6k1/6pp/2q5/5N2/8/8/6PP/6K1 w - - 0 1",
     "pergunta": "Ache o garfo do cavalo branco",
     "solucao": [
      "f5e7"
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
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que não jogar o primeiro lance que vem à cabeça?",
     "opcoes": [
      "Pode haver um candidato melhor",
      "Porque o relógio não deixa"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Trocas certas e trocas erradas",
   "icone": "🔄",
   "ilustra": "balanca",
   "objetivo": "Decidir as trocas pela posição, não pelo valor das peças: trocar a peça ativa do adversário, guardar as suas peças boas e trocar o bispo bom dele.",
   "atividade": "Partidas em que, a cada troca, quem a fez explica: qual peça boa ou ruim saiu do tabuleiro?",
   "abertura": "Bispo por cavalo vale 3 por 3. Mas nem toda troca é igual!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Uma troca \"igual\" no valor pode ser boa ou ruim. Pergunte: **qual peça sai**? A mais ativa ou a mais passiva?",
     "pose": "apresentando",
     "ilustra": "balanca"
    },
    {
     "fen": "r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/2P2N1P/PPBP1PP1/RNBQR1K1 b - - 0 1",
     "texto": "Na Espanhola, as brancas guardam o bispo de casas claras recuando-o para c2: ele é o melhor atacante delas. As pretas queriam trocá-lo com o cavalo.",
     "destaques": [
      {
       "casas": [
        "c2"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "a5",
       "para": "c4",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/pp3ppp/3p4/2p1p3/3n4/3P4/PP2NPPP/6K1 w - - 0 1",
     "texto": "Regras práticas: troque a **melhor peça** do adversário. Aqui o cavalo preto de d4 é o rei do tabuleiro, e nenhum peão branco pode expulsá-lo: o cavalo branco se troca por ele.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "e2",
       "para": "d4",
       "cor": "amarelo"
      }
     ],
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
     "fen": "6k1/pp1n1ppp/3p4/2pPp3/2P1P1b1/5N2/PP2BPPP/6K1 w - - 0 1",
     "texto": "Troque também a sua **pior peça** pela melhor dele. O bispo branco de e2 é ruim, preso atrás dos peões em casas claras; o bispo preto de g4 está ativo. Se o bispo preto capturar em f3, o bispo branco recaptura e sai do muro de peões. E quem defende troca os atacantes, para o ataque perder a força.",
     "setas": [
      {
       "de": "g4",
       "para": "f3",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/6p1/3rk2p/P7/4K1PP/8/3R4 w - - 0 1",
     "texto": "E lembre: quem tem **vantagem de material** quer trocar peças. Aqui as brancas têm um peão a mais: a torre branca captura em d5 e o final de peões fica fácil. Quem tem espaço evita trocas que aliviam o adversário.",
     "pose": "atencao",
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
     "texto": "Resumo: troque pensando em **quem fica melhor depois**, não só no valor das peças.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Trocas",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quem está se defendendo, de um ataque, deve…",
      "opcoes": [
       "Trocar as peças que atacam",
       "Evitar todas as trocas"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que as brancas recuaram o bispo para c2 em vez de deixá-lo ser trocado?",
      "opcoes": [
       "É a melhor peça de ataque delas",
       "Porque o bispo vale mais que o cavalo"
      ],
      "correta": 0,
      "fen": "r1bq1rk1/4bppp/p2p1n2/npp1p3/4P3/2P2N1P/PPBP1PP1/RNBQR1K1 w - c6 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Com vantagem de material, você…",
      "opcoes": [
       "Troca peças",
       "Evita trocas"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w - - 0 1",
      "pergunta": "Guarde o bispo bom: leve o bispo branco para c2",
      "solucao": [
       "b3c2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual é uma boa troca?",
     "opcoes": [
      "A sua pior peça pela melhor peça dele",
      "A sua melhor peça pela pior dele"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Duas peças valem o mesmo número de pontos. A troca é sempre igual?",
     "opcoes": [
      "Não: depende de qual peça é mais ativa",
      "Sim, sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem tem menos espaço costuma querer…",
     "opcoes": [
      "Trocar peças para respirar",
      "Manter todas as peças"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "Defesa ativa e o contra-ataque",
   "icone": "⚔️",
   "ilustra": "escudo",
   "objetivo": "Defender com atividade: contra-atacar em vez de só proteger, criar ameaças próprias e usar o xeque perpétuo para salvar posições ruins.",
   "atividade": "Partidas começando com um peão a menos para um lado. Quem está atrás tenta criar ameaças e contra-atacar, em vez de só defender.",
   "abertura": "A melhor defesa às vezes é… um ataque!",
   "teoria": [
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "O cavalo branco ameaça Cxf7. Defender só com ...d5 e depois ...Ca5 é a linha clássica: as pretas **contra-atacam** o bispo branco em vez de esperar.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "setas": [
      {
       "de": "g5",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Defesa passiva**: só proteger. **Defesa ativa**: proteger criando uma ameaça. Aqui, depois de ...d5 e exd5, o cavalo preto vai para a5 e ataca o bispo branco: as brancas também precisam se preocupar.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "a5",
       "para": "c4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/5p1p/8/6Q1/8/q7/1r4PP/7K w - - 0 1",
     "texto": "Perdendo muito material? Procure o **xeque perpétuo**: a dama branca dá xeques sem parar e a partida termina empatada. Quando a posição está ruim, não desista: complique, crie ameaças, procure o perpétuo ou o afogamento.",
     "animacao": [
      "g5d8",
      "h8g7",
      "d8g5",
      "g7f8",
      "g5d8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: defenda com **ameaças próprias**. Perdendo, procure o **perpétuo**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Defesa ativa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Contra-ataque: leve o cavalo preto para a5, atacando o bispo branco",
      "solucao": [
       "c6a5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Defesa ativa é…",
      "opcoes": [
       "Defender criando ameaças próprias",
       "Só proteger as peças"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5p1p/5Q2/8/8/q7/1r4PP/7K w - - 0 1",
      "pergunta": "Salve o empate: dê xeque com a dama branca em g5",
      "solucao": [
       "f6g5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Xeque perpétuo é…",
      "opcoes": [
       "Xeques sem fim, que levam ao empate",
       "Um xeque-mate"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/2Q2p1p/8/8/8/q7/1r4PP/7K w - - 0 1",
     "pergunta": "Salve o empate: dê xeque com a dama branca em d8",
     "solucao": [
      "c7d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Com a posição perdida, o melhor é…",
     "opcoes": [
      "Complicar e procurar perpétuo ou afogamento",
      "Desistir logo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que a defesa ativa costuma ser melhor?",
     "opcoes": [
      "O adversário também precisa se defender",
      "Porque é mais bonita"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Caça aos erros: o lance de segurança",
   "icone": "🚨",
   "ilustra": "alarme",
   "objetivo": "Antes de cada lance, fazer a checagem de segurança: o lance deixa alguma peça sem defesa? Abre uma diagonal para o meu rei? Permite um xeque com garfo?",
   "atividade": "Partidas com a \"regra do sentar sobre a mão\": antes de jogar, o jogador põe a mão embaixo da perna e faz a checagem de segurança em voz baixa.",
   "abertura": "Antes de soltar a peça: está tudo seguro?",
   "teoria": [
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
     "fen": "r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/2P2N1P/PPBP1PP1/RNBQR1K1 b - - 0 1",
     "texto": "**Aula 13, Trocas certas e trocas erradas:** Na Espanhola, as brancas guardam o bispo de casas claras recuando-o para c2: ele é o melhor atacante delas. As pretas queriam trocá-lo com o cavalo.",
     "destaques": [
      {
       "casas": [
        "c2"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "a5",
       "para": "c4",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "**Aula 14, Defesa ativa e o contra-ataque:** O cavalo branco ameaça Cxf7. Defender só com ...d5 e depois ...Ca5 é a linha clássica: as pretas **contra-atacam** o bispo branco em vez de esperar.",
     "setas": [
      {
       "de": "g5",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "**Checagem de segurança**, antes de soltar a peça: 1) Que peças minhas ficam sem defesa? 2) Que xeques ele terá? 3) Que capturas ele terá?",
     "pose": "atencao"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Exemplo: as brancas pegam o peão de e5 sem checar. E vem ...Dg5!, atacando o cavalo branco e o peão de g2 ao mesmo tempo.",
     "animacao": [
      "f3e5",
      "d8g5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "A checagem leva poucos segundos e economiza partidas inteiras. Faça sempre, até virar hábito.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de soltar a peça, **xeques, capturas e peças sem defesa** do adversário.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça aos erros",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Puna o erro: leve a dama preta para g5, com ataque duplo",
      "solucao": [
       "d8g5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A primeira pergunta da checagem de segurança é…",
      "opcoes": [
       "Que peças minhas ficam sem defesa?",
       "Qual é o meu plano para o final?"
      ],
      "correta": 0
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
      "pergunta": "Erro grosseiro é…",
      "opcoes": [
       "Um erro que perde material ou a partida de uma vez",
       "Um lance lento"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "pergunta": "Quanto tempo leva a checagem de segurança?",
     "opcoes": [
      "Poucos segundos",
      "Meia hora"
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
   "id": "9-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar o pensamento do enxadrista: a pergunta \"o que ele quer?\", a profilaxia, a pior peça, os lances candidatos, as trocas, a defesa ativa e a checagem de segurança.",
   "atividade": "Torneio da turma com relógio. Em cada partida, o jogador marca na súmula (com um asterisco) um lance em que fez profilaxia ou a checagem de segurança.",
   "abertura": "Pensar bem é o que separa o bom jogador do jogador que só sabe as regras!",
   "teoria": [
    {
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 b - - 0 1",
     "texto": "Neste bimestre: **o que ele quer?**, **profilaxia**, **pior peça**, **lances candidatos**, **trocas certas**, **defesa ativa** e **checagem de segurança**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "**Aula 9, O que o adversário quer?:** A dama branca foi para h5. O que ela quer? Ela e o bispo branco miram o peão preto de f7: a ameaça é **Dxf7**, com mate!",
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
     "pose": "pensativo"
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
     ]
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
     "fen": "r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/2P2N1P/PPBP1PP1/RNBQR1K1 b - - 0 1",
     "texto": "**Aula 13, Trocas certas e trocas erradas:** Na Espanhola, as brancas guardam o bispo de casas claras recuando-o para c2: ele é o melhor atacante delas. As pretas queriam trocá-lo com o cavalo.",
     "destaques": [
      {
       "casas": [
        "c2"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "a5",
       "para": "c4",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "**Aula 14, Defesa ativa e o contra-ataque:** O cavalo branco ameaça Cxf7. Defender só com ...d5 e depois ...Ca5 é a linha clássica: as pretas **contra-atacam** o bispo branco em vez de esperar.",
     "setas": [
      {
       "de": "g5",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "No torneio: pergunte o que ele quer, liste os candidatos e faça a checagem antes de soltar a peça.",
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
      "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP1N1PPP/R1BQ1RK1 b - - 0 1",
      "pergunta": "Jogue h6: impeça o cavalo branco de ir para g5",
      "solucao": [
       "h7h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5R2/8/1k6/8/8/8/1r4P1/7K w - - 0 1",
      "pergunta": "Ache o espeto da torre branca",
      "solucao": [
       "f8b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Puna o erro: capture o peão branco de g2 com a dama preta",
      "solucao": [
       "g5g2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Lances candidatos: quais primeiro?",
      "opcoes": [
       "Xeques, capturas e ameaças",
       "Lances de peão"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/4Qp1p/8/8/8/q7/1r4PP/7K w - - 0 1",
     "pergunta": "Salve o empate: dê xeque com a dama branca em d8",
     "solucao": [
      "e7d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Profilaxia é…",
     "opcoes": [
      "Impedir o plano do adversário antes que aconteça",
      "Atacar sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Sem tática e sem plano, melhore…",
     "opcoes": [
      "A pior peça",
      "A melhor peça"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "Como analisar uma partida",
   "icone": "🧐",
   "ilustra": "lupa",
   "objetivo": "Analisar uma partida com método: anotar, achar os momentos críticos, entender os sinais (!, ?, !!, ??) e tirar uma lição de cada partida.",
   "atividade": "Cada aluno joga uma partida anotada e depois, com o adversário, marca na súmula os dois momentos críticos e o pior erro de cada um.",
   "abertura": "Quem analisa as partidas aprende com cada uma delas, até com as derrotas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre, vamos **analisar partidas**: as dos grandes mestres e as nossas. A análise transforma cada partida em uma aula.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
     "texto": "Os sinais da análise: **!** bom lance, **!!** lance brilhante, **?** erro, **??** erro grave, **!?** lance interessante, **?!** lance duvidoso. Nesta posição vamos ver um lance com **?** e outro com **!**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "g4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
     "texto": "O **momento crítico** é onde a partida muda. Aqui, as pretas jogam ...g6?, e o bispo preto de g4 fica sem proteção suficiente: Cxe5! ganha.",
     "animacao": [
      "g7g6",
      "f3e5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Método: 1) jogue a partida de novo, sem pressa; 2) ache os momentos críticos; 3) pergunte \"o que eu pensei aqui?\"; 4) só no fim, confira com o computador. Veja a partida de novo, desde o começo.",
     "pose": "atencao",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "d7d6",
      "f1c4",
      "c8g4",
      "b1c3",
      "g7g6",
      "f3e5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **anote**, ache os **momentos críticos** e tire **uma lição** de cada partida.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Analisar",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O que quer dizer \"??\" depois de um lance?",
      "opcoes": [
       "Um erro grave",
       "Um lance brilhante"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N1P/PPPP1PP1/R1BQK2R b KQkq - 0 1",
      "pergunta": "Corrija o erro das pretas: capture o cavalo branco em f3 com o bispo preto",
      "solucao": [
       "g4f3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Momento crítico é…",
      "opcoes": [
       "O ponto em que a partida muda de rumo",
       "O primeiro lance"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando usar o computador na análise?",
      "opcoes": [
       "No fim, depois de pensar sozinho",
       "Antes de pensar"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "O que quer dizer \"!!\"?",
     "opcoes": [
      "Um lance brilhante",
      "Um erro"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual foi o erro das pretas?",
     "opcoes": [
      "...g6, deixando o bispo de g4 cair numa tática",
      "...d6"
     ],
     "correta": 0,
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois de cada partida, a lição mais importante é…",
     "opcoes": [
      "Entender o que deu errado e por quê",
      "Só ver quem ganhou"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "A Imortal: Anderssen x Kieseritzky, 1851",
   "icone": "⭐",
   "ilustra": "estrela",
   "objetivo": "Conhecer a Partida Imortal (Londres, 1851): Anderssen entrega um bispo, as duas torres e a dama para dar mate com as peças menores.",
   "atividade": "A turma reproduz a Partida Imortal em duplas, lance a lance, a partir da súmula. Depois, partidas livres em que vale tudo para atacar o rei.",
   "abertura": "A partida mais famosa do século 19: quase todas as peças entregues… e mate!",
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
     "texto": "A lição da Imortal: no ataque, o que conta é **quantas peças atacam o rei**, não quantas estão no tabuleiro.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Imortal, Anderssen sacrificou quase tudo, porque as suas peças estavam todas **ativas** contra o rei.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Imortal",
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
      "fen": "rnb1k1nr/p2p1ppp/3B4/1p1N1N1P/4P1P1/3P1Q2/PqP5/R4Kb1 w kq - 0 1",
      "pergunta": "Feche a dama preta: avance o peão branco para e5",
      "solucao": [
       "e4e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual abertura foi jogada na Imortal?",
      "opcoes": [
       "Gambito do Rei",
       "Defesa Siciliana"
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
     "pergunta": "A lição da Imortal é que, no ataque, conta…",
     "opcoes": [
      "Quantas peças atacam o rei",
      "Quantas peças estão no tabuleiro"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Em que ano foi jogada a Partida Imortal?",
     "opcoes": [
      "1851",
      "1956"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "Réti x Tartakower, 1910: o mate em 3",
   "icone": "💫",
   "ilustra": "raio",
   "objetivo": "Conhecer a miniatura Réti x Tartakower (Viena, 1910): o sacrifício da dama em d8 e o mate em 3 com o xeque duplo.",
   "atividade": "Cada dupla reproduz a partida (só 11 lances!) e depois joga partidas começando na Caro-Kann.",
   "abertura": "Uma partida de 11 lances que todo enxadrista conhece!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Viena, 1910. Richard **Réti**, com as brancas, contra Savielly **Tartakower**, numa Caro-Kann: 1.e4 c6.",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/2KR1BNR b kq - 0 1",
     "texto": "As brancas acabaram de rocar grande. As pretas pegam o cavalo branco em e4, com o rei preto ainda no centro. A coluna d está aberta, com a torre branca em d1.",
     "destaques": [
      {
       "casas": [
        "e8",
        "d1"
       ],
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "f6e4"
     ]
    },
    {
     "fen": "rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/2KR1BNR b kq - 0 1",
     "texto": "Réti entrega a dama: **Dd8+!!** O rei preto é obrigado a capturar…",
     "animacao": [
      "f6e4",
      "d3d8",
      "e8d8"
     ]
    },
    {
     "fen": "rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/2KR1BNR b kq - 0 1",
     "texto": "…e vem o **xeque duplo**: Bg5++, do bispo e da torre ao mesmo tempo. Se Rc7, Bd8#; se Re8, Td8#.",
     "animacao": [
      "f6e4",
      "d3d8",
      "e8d8",
      "d2g5",
      "d8c7",
      "g5d8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei no centro + coluna aberta + xeque duplo = mate. **Role o rei** antes de pegar material!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Réti x Tartakower",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 1",
      "pergunta": "Dê xeque-mate em 3 lances",
      "solucao": [
       "d3d8",
       "e8d8",
       "d2g5",
       "d8c7",
       "g5d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O lance Bg5++ é um…",
      "opcoes": [
       "Xeque duplo",
       "Xeque perpétuo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnb1kb1r/pp3ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual foi o erro das pretas na partida?",
      "opcoes": [
       "Pegar material com o rei ainda no centro",
       "Jogar a Caro-Kann"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d2g5",
      "d8c7",
      "g5d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o xeque duplo é tão forte?",
     "opcoes": [
      "O rei é obrigado a fugir: não dá para tapar nem capturar as duas peças",
      "Porque vale mais pontos"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual abertura foi jogada em Réti x Tartakower?",
     "opcoes": [
      "Caro-Kann",
      "Gambito do Rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "A caça ao rei: Ed. Lasker x Thomas, 1912",
   "icone": "🏹",
   "ilustra": "corre",
   "objetivo": "Conhecer a caça ao rei de Edward Lasker contra George Thomas (Londres, 1912): o sacrifício da dama em h7 e o rei preto caçado de g8 até g1.",
   "atividade": "A turma reproduz a caça ao rei lance a lance. Depois, partidas em que quem conseguir tirar o rei adversário da toca ganha um ponto extra.",
   "abertura": "Um rei que saiu de casa… e atravessou o tabuleiro inteiro até levar mate!",
   "teoria": [
    {
     "fen": "rn1q1rk1/pbpp2pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R b KQ - 0 1",
     "texto": "Londres, 1912. **Edward Lasker** (brancas) contra **George Thomas**. As brancas têm muitas peças apontando para o rei preto.",
     "pose": "apresentando",
     "ilustra": "corre"
    },
    {
     "fen": "rn1q1rk1/pbpp2pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R b KQ - 0 1",
     "texto": "As pretas jogam ...De7, e vem o sacrifício: **Dxh7+!!** O rei preto é obrigado a capturar, e sai da toca.",
     "animacao": [
      "d8e7",
      "h5h7",
      "g8h7"
     ]
    },
    {
     "fen": "rn1q1rk1/pbpp2pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R b KQ - 0 1",
     "texto": "Começa a caça: xeque após xeque, o rei preto é empurrado para a frente: h6, g5, f4, f3, g2… até g1!",
     "animacao": [
      "d8e7",
      "h5h7",
      "g8h7",
      "e4f6",
      "h7h6",
      "e5g4",
      "h6g5",
      "h2h4",
      "g5f4",
      "g2g3",
      "f4f3",
      "d3e2",
      "f3g2",
      "h1h2",
      "g2g1"
     ]
    },
    {
     "fen": "rn3r2/pbppq1p1/1p2pN2/8/3P2NP/6P1/PPPKBP1R/R5k1 b - - 0 1",
     "texto": "E o mate final: **Rd2#** (o roque grande também dava mate). O rei preto atravessou o tabuleiro inteiro.",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "g1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "A lição: com muitas peças perto do rei adversário, um sacrifício que tira o rei da toca pode decidir. Mas **calcule** os xeques antes!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: um rei fora da toca, perseguido por xeques, raramente escapa.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A caça ao rei",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 0 1",
      "pergunta": "Ache o sacrifício da dama branca",
      "solucao": [
       "h5h7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rn3r2/pbppq1p1/1p2pN1k/4N3/3P4/3B4/PPP2PPP/R3K2R w KQ - 0 1",
      "pergunta": "Continue a caça: leve o cavalo branco de e5 para g4, com xeque",
      "solucao": [
       "e5g4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que o sacrifício em h7 funcionou?",
      "opcoes": [
       "Muitas peças brancas estavam perto do rei preto",
       "Porque a dama vale pouco"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rn3r2/pbppq1p1/1p2pN2/8/3P2NP/6P1/PPP1BP1R/R3K1k1 w Q - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e1d2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rn3r2/pbppq1p1/1p2pN2/6k1/3P2N1/3B4/PPP2PPP/R3K2R w KQ - 0 1",
     "pergunta": "Continue a caça: avance o peão branco para h4, com xeque",
     "solucao": [
      "h2h4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Até onde o rei preto foi caçado?",
     "opcoes": [
      "Até g1, a casa do outro lado do tabuleiro",
      "Só até h6"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de um sacrifício para caçar o rei, é preciso…",
     "opcoes": [
      "Calcular os xeques que vêm depois",
      "Trocar as damas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "A Partida do Século: Byrne x Fischer, 1956",
   "icone": "🌟",
   "ilustra": "aguia",
   "objetivo": "Conhecer a Partida do Século (Nova York, 1956): Bobby Fischer, com 13 anos, sacrifica a dama com 17...Be6!! e vence com um \"moinho\" de peças menores.",
   "atividade": "A turma reproduz a partida até o lance 17...Be6!! e discute: por que entregar a dama? Depois, partidas livres.",
   "abertura": "Um menino de 13 anos jogou a \"Partida do Século\"!",
   "teoria": [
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
     "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3RK2R w K - 0 1",
     "texto": "Se Bxb6, vem uma série de xeques descobertos (o \"**moinho**\") e as pretas pegam muito material: torre, bispo, peões… e depois dão mate.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "A lição: uma peça vale o que ela **faz**. As peças menores pretas, ativas e coordenadas, valiam mais que a dama branca.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Partida do Século, Fischer trocou a dama por **atividade** e por um ataque ao rei sem roque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Partida do Século",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 0 1",
      "pergunta": "Jogue como Fischer: leve o bispo preto para e6, entregando a dama",
      "solucao": [
       "g4e6"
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
      "pergunta": "O \"moinho\" é…",
      "opcoes": [
       "Uma série de xeques descobertos que ganha material",
       "Um tipo de roque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "pergunta": "Fischer foi campeão mundial em…",
     "opcoes": [
      "1972",
      "1851"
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
   "id": "9-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "Analisando as próprias partidas",
   "icone": "📒",
   "ilustra": "mapa",
   "objetivo": "Criar o caderno de partidas: guardar as súmulas, classificar os erros (tático, de plano, de tempo) e escolher um ponto para treinar.",
   "atividade": "Cada aluno escolhe uma partida sua do torneio, analisa com um colega e escreve no caderno: o momento crítico, o erro e a lição.",
   "abertura": "Seus erros são o seu melhor professor!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Guarde as suas súmulas num **caderno de partidas**. Depois de cada torneio, analise pelo menos as derrotas.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Classifique os erros: **tático** (deixei uma peça, não vi um garfo), **de plano** (não sabia o que fazer), **de tempo** (joguei rápido demais, ou fiquei sem tempo). Veja: o cavalo preto foi para d4 e deixou o peão de e5. O cavalo branco captura...",
     "pose": "pensativo",
     "animacao": [
      "f3e5",
      "d8g5"
     ]
    },
    {
     "fen": "r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Exemplo de erro tático: as brancas pegaram o peão de e5 e agora a dama preta ataca o cavalo branco e o peão de g2.",
     "destaques": [
      {
       "casas": [
        "e5",
        "g2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Se o mesmo tipo de erro aparece em várias partidas, ele mostra o que você precisa **treinar**. Resumo: **guarde**, **classifique** os erros e **treine** o que mais aparece.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Meus erros",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Deixar uma peça sem defesa é um erro…",
      "opcoes": [
       "Tático",
       "De tempo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1b2bnr/ppppkBpp/8/4N1q1/3nP3/8/PPPP1PPP/RNBQK2R w KQ - 0 1",
      "pergunta": "Corrija o erro: salve o cavalo branco, levando-o para g4",
      "solucao": [
       "e5g4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Ficar sem tempo no relógio numa posição boa é um erro…",
      "opcoes": [
       "De tempo",
       "Tático"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais partidas analisar primeiro?",
      "opcoes": [
       "As derrotas",
       "Só as vitórias"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "\"Não sabia o que fazer e mexi as peças sem objetivo\" é um erro…",
     "opcoes": [
      "De plano",
      "Tático"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O mesmo erro em várias partidas mostra…",
     "opcoes": [
      "O que você precisa treinar",
      "Que você teve azar"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Que tipo de erro as brancas cometeram com Cxe5?",
     "opcoes": [
      "Tático: esqueceram o ataque duplo da dama preta",
      "De tempo"
     ],
     "correta": 0,
     "fen": "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1"
    }
   ]
  },
  {
   "id": "9-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "O computador como professor",
   "icone": "💻",
   "ilustra": "lupa",
   "objetivo": "Usar o computador (o motor de análise e o botão Analisar do sistema) para conferir as próprias análises, entendendo a avaliação em números.",
   "atividade": "Cada dupla analisa uma partida primeiro sem o computador, anota o que achou, e depois confere com o Analisar. Onde vocês concordaram com o motor?",
   "abertura": "O computador joga melhor que todo mundo. Como aprender com ele?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O **motor** (como o Stockfish) avalia a posição com um número: **+1,0** é como um peão a mais para as brancas; **-1,0**, um peão a mais para as pretas; **0,0** é equilíbrio.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "inicial",
     "texto": "Um \"**M3**\" na avaliação quer dizer mate em 3. E um salto grande no número depois de um lance mostra um **erro**.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "No nosso sistema, o botão **🔍 Analisar** abre a posição numa aba nova: dá para mexer as peças e testar as variantes.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "A regra de ouro: **pense primeiro**, depois confira. Se você só olha o computador, não aprende a pensar.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: o computador é um **conferidor**, não um substituto do seu pensamento.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O computador",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "A avaliação +2,0 quer dizer…",
      "opcoes": [
       "Vantagem das brancas, como dois peões a mais",
       "Vantagem das pretas"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "A avaliação -1,0 quer dizer…",
      "opcoes": [
       "Vantagem das pretas, como um peão a mais",
       "Empate"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando conferir com o computador?",
      "opcoes": [
       "Depois de pensar sozinho",
       "Antes de pensar"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "c1c8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "\"M2\" na avaliação quer dizer…",
     "opcoes": [
      "Mate em 2",
      "Dois peões a mais"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "A avaliação saltou de +0,3 para -3,0 depois de um lance das brancas. Esse lance foi…",
     "opcoes": [
      "Um erro grave",
      "Um ótimo lance"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Usar o computador durante uma partida de torneio é…",
     "opcoes": [
      "Proibido: é trapaça",
      "Permitido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão e torneio do 3º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar a análise de partidas e as partidas famosas (Imortal, Réti x Tartakower, Lasker x Thomas, Partida do Século) e jogar o torneio do bimestre.",
   "atividade": "Torneio da turma com súmula. Depois de cada rodada, cada aluno marca um \"!\" e um \"?\" na sua própria partida.",
   "abertura": "Aprendemos com os campeões. Agora é a nossa vez!",
   "teoria": [
    {
     "fen": "rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 1",
     "texto": "Neste bimestre: como **analisar**, a **Imortal**, **Réti x Tartakower**, a **caça ao rei** de Lasker, a **Partida do Século** de Fischer e o **computador** como professor.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
     "texto": "**Aula 17, Como analisar uma partida:** Os sinais da análise: **!** bom lance, **!!** lance brilhante, **?** erro, **??** erro grave, **!?** lance interessante, **?!** lance duvidoso. Nesta posição vamos ver um lance com **?** e outro com **!**.",
     "destaques": [
      {
       "casas": [
        "g4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rnb1k1nr/p2p1ppp/8/1pbN1N1P/4PBP1/3P1Q2/PqP5/R4KR1 w kq - 0 1",
     "texto": "**Aula 18, A Imortal: Anderssen x Kieseritzky, 1851:** As pretas pegaram muito material. Agora Anderssen entrega as **duas torres**: Bd6!, e se as pretas pegarem a torre, e5 fecha a dama preta.",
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
     "fen": "rnb1kb1r/pp3ppp/2p2n2/4q3/4N3/3Q4/PPPB1PPP/2KR1BNR b kq - 0 1",
     "texto": "**Aula 19, Réti x Tartakower, 1910: o mate em 3:** As brancas acabaram de rocar grande. As pretas pegam o cavalo branco em e4, com o rei preto ainda no centro. A coluna d está aberta, com a torre branca em d1.",
     "destaques": [
      {
       "casas": [
        "e8",
        "d1"
       ],
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "f6e4"
     ]
    },
    {
     "fen": "rn1q1rk1/pbpp2pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R b KQ - 0 1",
     "texto": "**Aula 20, A caça ao rei: Ed. Lasker x Thomas, 1912:** As pretas jogam ...De7, e vem o sacrifício: **Dxh7+!!** O rei preto é obrigado a capturar, e sai da toca.",
     "animacao": [
      "d8e7",
      "h5h7",
      "g8h7"
     ]
    },
    {
     "fen": "r2q1rk1/pp2ppbp/1np2np1/2Q5/3PPBb1/2N2N2/PP3PPP/3RKB1R w K - 0 1",
     "texto": "**Aula 21, A Partida do Século: Byrne x Fischer, 1956:** Primeiro golpe: depois de 11.Bg5, **11...Ca4!!** O cavalo preto vai para a borda, mas ataca o cavalo branco de c3, que defende o peão de e4.",
     "animacao": [
      "f4g5",
      "b6a4"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 22, Analisando as próprias partidas:** Classifique os erros: **tático** (deixei uma peça, não vi um garfo), **de plano** (não sabia o que fazer), **de tempo** (joguei rápido demais, ou fiquei sem tempo). Veja: o cavalo preto foi para d4 e deixou o peão de e5. O cavalo branco captura...",
     "animacao": [
      "f3e5",
      "d8g5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "No torneio: anote todos os lances. A súmula de hoje é a aula de amanhã!",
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
      "fen": "rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "g5d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rn3r2/pbppq1pk/1p2pb2/4N3/3PN3/3B4/PPP2PPP/R3K2R w KQ - 0 1",
      "pergunta": "Continue a caça: capture o bispo preto em f6 com o cavalo branco, com xeque",
      "solucao": [
       "e4f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Imortal, Anderssen deu mate com…",
      "opcoes": [
       "As peças menores, depois de entregar a dama e as torres",
       "A dama"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Fischer entregou a dama com…",
      "opcoes": [
       "17...Be6!!",
       "1...e5"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f3f6",
      "g8f6",
      "d6e7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O sinal \"?!\" quer dizer…",
     "opcoes": [
      "Lance duvidoso",
      "Lance brilhante"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Na análise, o computador entra…",
     "opcoes": [
      "No fim, para conferir",
      "No começo, para pensar por você"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "As regras do torneio oficial",
   "icone": "📋",
   "ilustra": "trofeu",
   "objetivo": "Conhecer as regras da FIDE usadas nos torneios: peça tocada, lance ilegal, anotação, oferta de empate, celular e reclamações ao árbitro.",
   "atividade": "Simulado de torneio: partidas com relógio e súmula, e um aluno de cada vez faz o papel de árbitro, resolvendo as dúvidas pelas regras.",
   "abertura": "No torneio oficial, as regras são para valer. Vamos conhecê-las!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Peça tocada, peça jogada**: se você tocar uma peça sua de propósito, tem que jogá-la; se tocar uma peça dele, tem que capturá-la (se puder). Para arrumar, diga antes \"**ajusto**\".",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "inicial",
     "texto": "**Lance ilegal**: na partida clássica, o adversário ganha 2 minutos a mais no relógio; no segundo lance ilegal, você **perde** a partida.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "**Anotação**: na partida clássica, anote todos os lances. Com menos de 5 minutos no relógio (sem acréscimo), pode parar de anotar.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "**Empate**: faça o seu lance, ofereça o empate e aperte o relógio. E o **celular** precisa estar desligado e guardado: se ele tocar, você perde.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça tocada, lance ilegal, anotação, empate e celular. Na dúvida, **pare o relógio e chame o árbitro**.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Regras",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Você tocou o seu cavalo sem dizer \"ajusto\". O que acontece?",
      "opcoes": [
       "Você tem que jogar o cavalo, se ele tiver um lance legal",
       "Nada"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Primeiro lance ilegal numa partida clássica:",
      "opcoes": [
       "O adversário ganha 2 minutos",
       "Você perde a partida"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a ordem certa para oferecer empate?",
      "opcoes": [
       "Jogar o lance, oferecer o empate e apertar o relógio",
       "Apertar o relógio e depois oferecer"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Seu celular tocou durante a partida. O resultado é…",
      "opcoes": [
       "Você perde a partida",
       "Nada acontece"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Com dúvida sobre uma regra durante a partida, você…",
     "opcoes": [
      "Para o relógio e chama o árbitro",
      "Discute com o adversário"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para arrumar uma peça na casa sem ter que jogá-la, você diz…",
     "opcoes": [
      "\"Ajusto\"",
      "\"Xeque\""
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Segundo lance ilegal na mesma partida:",
     "opcoes": [
      "Você perde a partida",
      "O adversário ganha 2 minutos"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "O relógio e o apuro de tempo",
   "icone": "⏱️",
   "ilustra": "alarme",
   "objetivo": "Dividir o tempo da partida, evitar o apuro de tempo (zeitnot) e jogar bem com pouco tempo, usando os padrões táticos que se reconhecem rápido.",
   "atividade": "Partidas com relógio de 10 minutos e 5 segundos de acréscimo. Cada jogador anota quanto tempo tinha no lance 20 e compara com o colega.",
   "abertura": "Uma posição ganha não vale nada se o tempo acabar!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O **apuro de tempo** (ou *zeitnot*) é ficar com pouco tempo e muitos lances pela frente. É quando acontecem os piores erros.",
     "pose": "apresentando",
     "ilustra": "alarme"
    },
    {
     "fen": "inicial",
     "texto": "Uma divisão simples: jogue a abertura **conhecida** rápido; gaste o tempo nos **momentos críticos** do meio-jogo; guarde tempo para o final.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "**Acréscimo** (ou incremento): o relógio soma alguns segundos a cada lance. Com acréscimo, dá para jogar o final com calma.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Se a bandeira cair, você perde, a não ser que o adversário não consiga dar mate de jeito nenhum (por exemplo, se ele só tem o rei): aí é empate.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **divida o tempo**, não gaste à toa na abertura e treine os padrões para jogar rápido.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Contra o relógio",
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
      "tipo": "multipla",
      "pergunta": "Onde gastar mais tempo na partida?",
      "opcoes": [
       "Nos momentos críticos do meio-jogo",
       "Nos primeiros lances conhecidos"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/1R6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b1b8"
      ]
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
     "tipo": "autoral",
     "fen": "k7/7Q/1K6/8/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h7b7"
     ]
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
     "pergunta": "Zeitnot é…",
     "opcoes": [
      "Ficar com pouco tempo e muitos lances pela frente",
      "Uma abertura"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "O seu repertório de aberturas",
   "icone": "📚",
   "ilustra": "mapa",
   "objetivo": "Montar um repertório pequeno e sólido: uma abertura com as brancas, uma resposta contra 1.e4 e uma contra 1.d4, conhecendo os planos e não só os lances.",
   "atividade": "Cada aluno escreve o seu repertório numa ficha (brancas, contra 1.e4, contra 1.d4) e joga três partidas usando só ele.",
   "abertura": "Você não precisa saber todas as aberturas. Precisa saber bem as suas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Um **repertório** é a lista das aberturas que você joga sempre. Para começar: **uma** com as brancas, **uma** contra 1.e4 e **uma** contra 1.d4.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Exemplo com as brancas: a **Italiana**, aberta e com ideias claras.",
     "destaques": [
      {
       "casas": [
        "c4",
        "f7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 1",
     "texto": "Exemplo contra 1.d4… ou com as brancas: o **Gambito da Dama**.",
     "destaques": [
      {
       "casas": [
        "c4",
        "d5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Mais importante que decorar lances: saber os **planos** e as **estruturas de peões** de cada abertura. Assim, quando o adversário sair da teoria, você sabe o que fazer.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: repertório **pequeno**, entenda os **planos**, e anote as partidas para ir melhorando.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Que abertura é esta?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Que abertura é esta?",
      "opcoes": [
       "Defesa Siciliana",
       "Defesa Francesa"
      ],
      "correta": 0,
      "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Que abertura é esta?",
      "opcoes": [
       "Defesa Francesa",
       "Caro-Kann"
      ],
      "correta": 0,
      "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Que abertura é esta?",
      "opcoes": [
       "Abertura Espanhola (Ruy López)",
       "Abertura Italiana"
      ],
      "correta": 0,
      "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Que abertura é esta?",
      "opcoes": [
       "Índia do Rei",
       "Gambito da Dama"
      ],
      "correta": 0,
      "fen": "rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR w KQkq - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Um bom repertório para começar tem…",
      "opcoes": [
       "Uma abertura com as brancas e uma resposta contra 1.e4 e contra 1.d4",
       "Todas as aberturas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Que abertura é esta?",
     "opcoes": [
      "Caro-Kann",
      "Escandinava"
     ],
     "correta": 0,
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Que abertura é esta?",
     "opcoes": [
      "Escandinava",
      "Siciliana"
     ],
     "correta": 0,
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Mais importante que decorar lances é…",
     "opcoes": [
      "Entender os planos e as estruturas de peões",
      "Jogar rápido"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Sistemas de torneio e rating",
   "icone": "📊",
   "ilustra": "escada",
   "objetivo": "Entender como funcionam os torneios (sistema suíço, todos contra todos), os critérios de desempate e o rating Elo.",
   "atividade": "A turma organiza um minitorneio suíço de 3 rodadas: os alunos fazem os emparelhamentos pela pontuação e calculam o desempate no fim.",
   "abertura": "Como o torneio escolhe quem joga contra quem? E o que é o tal do rating?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Todos contra todos** (ou *round-robin*): cada jogador enfrenta todos os outros. Bom para grupos pequenos.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "inicial",
     "texto": "**Sistema suíço**: em cada rodada, jogam entre si os jogadores com a **mesma pontuação** (ou próxima), e ninguém repete adversário. Serve para muitos jogadores em poucas rodadas.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "**Desempate**: quando dois terminam com os mesmos pontos. O mais comum no suíço é o **Buchholz**: a soma dos pontos dos seus adversários.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "O **rating Elo** (de Arpad Elo) mede a força do jogador. Ganhar de quem tem rating maior faz o seu subir mais. No Brasil, a CBX tem rating nacional; a FIDE, o internacional.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **suíço** = mesma pontuação se enfrenta; **Buchholz** = força dos seus adversários; **Elo** = sua força em números.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Torneios",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "No sistema suíço, quem joga contra quem?",
      "opcoes": [
       "Jogadores com a mesma pontuação, sem repetir adversário",
       "Todos contra todos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Num torneio todos contra todos com 6 jogadores, cada um joga…",
      "opcoes": [
       "5 partidas",
       "6 partidas"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O desempate Buchholz soma…",
      "opcoes": [
       "Os pontos dos seus adversários",
       "Os seus lances"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Vitória vale 1 ponto, e empate vale…",
      "opcoes": [
       "Meio ponto",
       "Zero"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Ganhar de um jogador com rating maior que o seu faz o seu rating…",
     "opcoes": [
      "Subir mais",
      "Cair"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O sistema de rating mais usado no xadrez leva o nome de…",
     "opcoes": [
      "Arpad Elo",
      "Bobby Fischer"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para muitos jogadores e poucas rodadas, o melhor sistema é…",
     "opcoes": [
      "O suíço",
      "Todos contra todos"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "Preparação e cabeça no lugar",
   "icone": "🧘",
   "ilustra": "escudo",
   "objetivo": "Preparar-se para o torneio (sono, alimentação, rotina) e cuidar do lado emocional: lidar com a derrota, com a vitória e com a pressão.",
   "atividade": "Partidas com relógio. Depois de cada partida, o aluno escreve uma frase sobre como se sentiu e o que fez para manter a calma.",
   "abertura": "No torneio, a cabeça joga junto com as peças!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Antes do torneio: **durma bem**, coma algo leve, leve água e chegue cedo. Revise o seu repertório, mas não tente aprender abertura nova na véspera.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "inicial",
     "texto": "Durante a partida: se errar, **respire** e continue. Muitas partidas são salvas depois de um erro, porque o adversário também erra.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Depois de uma **derrota**: não leve a partida perdida para a próxima rodada. Analise depois do torneio. Depois de uma **vitória**: atenção, a próxima começa do zero.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "E sempre: **respeito**. Aperte a mão antes e depois, não fale durante a partida e aceite o resultado.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **corpo descansado**, **cabeça calma** e **respeito** ao adversário.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Preparação",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Na véspera do torneio, o melhor é…",
      "opcoes": [
       "Dormir bem e revisar o que você já joga",
       "Ficar acordado estudando abertura nova"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Você cometeu um erro e perdeu um peão. O que fazer?",
      "opcoes": [
       "Respirar e continuar lutando",
       "Desistir"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/3q1p1p/8/8/4N3/8/6PP/6K1 w - - 0 1",
      "pergunta": "Ache o garfo do cavalo branco",
      "solucao": [
       "e4f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Depois de perder uma partida no torneio…",
      "opcoes": [
       "Esqueça e foque na próxima rodada; analise depois",
       "Fique pensando nela a rodada seguinte toda"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Antes e depois da partida, você…",
     "opcoes": [
      "Aperta a mão do adversário",
      "Sai sem falar nada"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Durante a partida, falar com o adversário é…",
     "opcoes": [
      "Proibido, a não ser para oferecer empate ou dizer \"ajusto\"",
      "Permitido"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois de uma vitória, a próxima partida…",
     "opcoes": [
      "Começa do zero: atenção total",
      "Já está ganha"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Simulado: táticas de torneio",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Treinar, contra o relógio, os padrões táticos que mais decidem partidas de torneio: mates de corredor, garfos, espetos e cravadas.",
   "atividade": "Simulado de torneio relâmpago: partidas de 5 minutos. Entre as rodadas, cada aluno resolve uma tática no quadro em menos de 1 minuto.",
   "abertura": "Hoje é dia de simulado: táticas rápidas e partidas relâmpago!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quase todas as partidas de torneio são decididas por **táticas**. Os padrões mais comuns: **mate do corredor**, **garfo**, **espeto**, **cravada**, **ataque duplo**.",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "4R3/8/2k5/8/8/8/2r3P1/7K w - - 0 1",
     "texto": "Exemplo de espeto: Tc8+ e a torre preta de c2 cai depois que o rei sair.",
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
     "texto": "Treine todo dia um pouco: 10 problemas por dia valem mais que 100 num dia só.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: **padrões** táticos reconhecidos rápido = mais tempo no relógio para o resto.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Simulado",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/q7/8/8/8/5PPP/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d1d8"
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
      "fen": "6k1/6pp/2q5/5N2/8/8/6PP/6K1 w - - 0 1",
      "pergunta": "Ache o garfo do cavalo branco",
      "solucao": [
       "f5e7"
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
      "fen": "1q6/8/7Q/4k3/8/8/8/K7 w - - 0 1",
      "pergunta": "Ache o espeto da dama branca",
      "solucao": [
       "h6h2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5R2/8/1k6/8/8/8/1r4P1/7K w - - 0 1",
     "pergunta": "Ache o espeto da torre branca",
     "solucao": [
      "f8b8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/8/q5PP/2R4K w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "c1c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é a melhor forma de treinar táticas?",
     "opcoes": [
      "Um pouco todo dia",
      "Muito num dia só"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: o enxadrista completo",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar o ano: estrutura de peões, profilaxia e pensamento, análise de partidas famosas e a preparação para o torneio.",
   "atividade": "Festival: cada aluno apresenta à turma, no tabuleiro, a sua posição favorita do ano (uma estrutura, uma partida famosa ou uma tática).",
   "abertura": "Que ano! Vamos juntar tudo o que aprendemos.",
   "teoria": [
    {
     "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 1",
     "texto": "1º bimestre: **estrutura de peões** (isolado, dobrados, pendentes, atrasado, cadeia, minoria, casas fracas e rupturas).",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "rnbqk2r/pppp1ppp/4pn2/8/2PP4/P1P5/4PPPP/R1BQKBNR b KQkq - 0 1",
     "texto": "**Aula 3, Peões dobrados e peões pendentes:** Na Nimzo-Índia, as pretas trocam o bispo pelo cavalo e as brancas ficam com **peões dobrados** em c3 e c4.",
     "destaques": [
      {
       "casas": [
        "c3",
        "c4"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 0 1",
     "texto": "**Aula 6, Casas fracas e postos avançados:** O cavalo branco de d5 está num **posto avançado**: no campo das pretas, protegido, e nenhum peão preto pode expulsá-lo.",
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
     "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1",
     "texto": "**Aula 10, Profilaxia: impedir o plano do adversário:** Na Abertura Italiana, as pretas gostariam de jogar Bg4, cravando o cavalo branco de f3 contra a dama.",
     "setas": [
      {
       "de": "c8",
       "para": "g4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnb1k1nr/p2p1ppp/8/1pbN1N1P/4PBP1/3P1Q2/PqP5/R4KR1 w kq - 0 1",
     "texto": "**Aula 18, A Imortal: Anderssen x Kieseritzky, 1851:** As pretas pegaram muito material. Agora Anderssen entrega as **duas torres**: Bd6!, e se as pretas pegarem a torre, e5 fecha a dama preta.",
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
     "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 22, Analisando as próprias partidas:** Classifique os erros: **tático** (deixei uma peça, não vi um garfo), **de plano** (não sabia o que fazer), **de tempo** (joguei rápido demais, ou fiquei sem tempo). Veja: o cavalo preto foi para d4 e deixou o peão de e5. O cavalo branco captura...",
     "animacao": [
      "f3e5",
      "d8g5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "2º bimestre: **o pensamento** (o que ele quer, profilaxia, pior peça, candidatos, trocas, defesa ativa e checagem de segurança).",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "3º bimestre: **análise** (a Imortal, Réti x Tartakower, a caça ao rei, a Partida do Século, as próprias partidas e o computador).",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "4º bimestre: **o torneio** (regras, relógio, repertório, sistemas, rating e preparação).",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: vocês terminam o curso prontos para jogar **torneios de verdade**. Parabéns!",
     "pose": "comemorando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "casa",
      "fen": "r1bqr1k1/pp2bppp/2n2n2/3p2B1/3N4/2N3P1/PP2PPBP/R2Q1RK1 w - - 0 1",
      "pergunta": "Toque no peão preto isolado",
      "resposta": [
       "d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP1N1PPP/R1BQ1RK1 b - - 0 1",
      "pergunta": "Jogue h6: impeça o cavalo branco de ir para g5",
      "solucao": [
       "h7h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "d2g5",
       "d8c7",
       "g5d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No sistema suíço, jogam entre si…",
      "opcoes": [
       "Os jogadores com a mesma pontuação",
       "Os mais novos"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 0 1",
     "pergunta": "Ache o sacrifício da dama branca",
     "solucao": [
      "h5h7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Profilaxia é…",
     "opcoes": [
      "Impedir o plano do adversário",
      "Trocar as damas"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Primeiro lance ilegal numa partida clássica:",
     "opcoes": [
      "O adversário ganha 2 minutos",
      "Nada"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o curso com um torneio oficial da turma: sistema suíço, relógio, súmula e arbitragem, como num torneio de verdade.",
   "atividade": "Torneio de encerramento em sistema suíço, com relógio e súmula. Os próprios alunos fazem os emparelhamentos e a tabela de desempate.",
   "abertura": "O último torneio do curso: joguem como campeões!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O torneio de encerramento é como um torneio oficial: **sistema suíço**, **relógio**, **súmula** e as **regras da FIDE**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 0 1",
     "texto": "**Aula 5, O ataque de minoria:** A estrutura **Carlsbad**: no lado da dama, as brancas têm dois peões (a e b) e as pretas três (a, b e c).",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "a7",
        "b7",
        "c6"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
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
     "fen": "rn1q1rk1/pbpp2pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R b KQ - 0 1",
     "texto": "**Aula 20, A caça ao rei: Ed. Lasker x Thomas, 1912:** As pretas jogam ...De7, e vem o sacrifício: **Dxh7+!!** O rei preto é obrigado a capturar, e sai da toca.",
     "animacao": [
      "d8e7",
      "h5h7",
      "g8h7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Lembrem: o que ele quer? Quais são os candidatos? Checagem de segurança antes de soltar a peça. E respeito sempre.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Boa sorte, e parabéns por todo o caminho até aqui!",
     "pose": "comemorando"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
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
      "fen": "6k1/5p1p/8/8/7Q/q7/1r4PP/7K w - - 0 1",
      "pergunta": "Salve o empate: dê xeque com a dama branca em d8",
      "solucao": [
       "h4d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Antes de soltar a peça, faça…",
      "opcoes": [
       "A checagem de segurança",
       "Uma oferta de empate"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/6pp/2q5/3N4/8/8/6PP/6K1 w - - 0 1",
     "pergunta": "Ache o garfo do cavalo branco",
     "solucao": [
      "d5e7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois do torneio, o mais importante é…",
     "opcoes": [
      "Analisar as partidas e continuar treinando",
      "Guardar o tabuleiro para sempre"
     ],
     "correta": 0
    }
   ]
  }
 ],
 "extras": [
  {
   "id": "9-x01",
   "extra": true,
   "titulo": "Mate de bispo e cavalo",
   "icone": "♞",
   "ilustra": "quebracabeca",
   "objetivo": "Conhecer o mate mais difícil dos básicos: rei, bispo e cavalo contra o rei sozinho, levando o rei preto para o canto da cor do bispo.",
   "atividade": "Duplas: um joga com rei, bispo e cavalo, o outro só com o rei. Começando do centro, quem consegue dar o mate? Troquem os lados e contem os lances (o limite é 50).",
   "abertura": "Hoje é o desafio dos finais básicos: o mate de bispo e cavalo.",
   "teoria": [
    {
     "fen": "8/8/4k3/8/3KN3/3B4/8/8 w - - 0 1",
     "texto": "Rei, bispo e cavalo dão mate no rei sozinho. Mas é o mate básico **mais difícil**: pode levar mais de 30 lances!",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
    },
    {
     "fen": "8/8/2k5/4B3/8/3NK3/8/8 w - - 0 1",
     "texto": "O segredo: o mate só sai no **canto da cor do bispo**. Este bispo branco anda nas casas escuras: os cantos certos são a1 e h8.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a1",
        "h8"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "a8",
        "h1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/2k5/4B3/8/3NK3/8/8 w - - 0 1",
     "texto": "No canto de outra cor o rei preto escapa. Por isso o plano tem três partes: levar o rei preto para a borda, depois para o canto certo, e então dar o mate.",
     "destaques": [
      {
       "casas": [
        "a1",
        "h8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/4N3/6K1/8/7B/8/8/8 w - - 0 1",
     "texto": "O mate no canto: o rei branco segura g7 e h7 de longe, o cavalo branco cobre g8 e o bispo branco dá o xeque.",
     "pose": "curioso",
     "interativo": {
      "lance": "h4f6",
      "acerto": "Xeque-mate! Bispo, cavalo e rei trabalhando juntos."
     }
    },
    {
     "fen": "8/8/8/8/8/B1N5/2K5/k7 w - - 0 1",
     "texto": "No outro canto escuro é igual: o bispo branco dá o xeque na diagonal e o cavalo branco e o rei branco fecham as fugas.",
     "animacao": [
      "a3b2"
     ]
    },
    {
     "fen": "8/8/2k5/4B3/8/3NK3/8/8 w - - 0 1",
     "texto": "Resumo: **canto da cor do bispo**, rei branco perto, o cavalo branco tapa as casas da outra cor. E atenção ao limite de 50 lances!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Bispo e cavalo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/B7/8/1K6/3N4/k7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a5c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/5N1B/5K2/7k w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h3g2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/2K5/B1N5/8/8/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a6b7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "8/4k3/8/3B4/5N2/3K4/8/8 w - - 0 1",
      "pergunta": "Toque num canto onde as brancas podem dar o mate",
      "resposta": [
       "a8",
       "h1"
      ],
      "dica": "O bispo branco anda em casas claras."
     },
     {
      "tipo": "multipla",
      "pergunta": "Em qual canto sai o mate de bispo e cavalo?",
      "opcoes": [
       "No canto da cor do bispo",
       "Em qualquer canto",
       "No canto da cor do cavalo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/7B/8/6K1/4N3/7k w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h5f3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/3N4/1K6/8/B7/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "a4c6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Com o rei preto no centro e jogo perfeito, o mate de bispo e cavalo pode levar…",
     "opcoes": [
      "Até 33 lances",
      "Sempre 3 lances",
      "Mais de 100 lances"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "9-x02",
   "extra": true,
   "titulo": "Dama contra torre e a fortaleza",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Ganhar a torre com a dama usando garfo e espeto, e conhecer a fortaleza: uma posição em que o lado mais fraco segura o empate.",
   "atividade": "Duplas: dama e rei contra torre e rei. Quem tem a dama tenta ganhar a torre em até 20 lances; depois testem a fortaleza da torre com o peão.",
   "abertura": "Hoje é dama contra torre: táticas para ganhar e uma fortaleza para empatar.",
   "teoria": [
    {
     "fen": "4k3/8/8/1r6/8/8/8/K6Q w - - 0 1",
     "texto": "Dama contra torre normalmente vence: a dama dá xeques e procura um **garfo** no rei preto e na torre preta.",
     "pose": "apresentando",
     "ilustra": "garfo"
    },
    {
     "fen": "4k3/8/8/1r6/8/8/8/K6Q w - - 0 1",
     "texto": "Sua vez: um xeque que ataca também a torre preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "h1c6",
      "acerto": "Garfo! Xeque no rei preto e ataque na torre preta."
     }
    },
    {
     "fen": "6r1/8/4k3/8/8/8/8/K1Q5 w - - 0 1",
     "texto": "Outra arma é o **espeto**: o xeque obriga o rei preto a sair e a dama captura a torre preta que estava atrás.",
     "pose": "pensativo",
     "ilustra": "alfinete"
    },
    {
     "fen": "6r1/8/4k3/8/8/8/8/K1Q5 w - - 0 1",
     "texto": "Sua vez: ache o espeto!",
     "interativo": {
      "lance": "c1c4",
      "acerto": "Espeto! O rei preto sai e a torre preta cai."
     }
    },
    {
     "fen": "6k1/6p1/5r2/8/8/8/3Q4/2K5 w - - 0 1",
     "texto": "Mas cuidado: com um peão a torre preta pode montar uma **fortaleza**. O peão de g7 protege a torre, que fica indo e voltando entre f6 e h6.",
     "pose": "pensativo",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "f6",
        "h6"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "g7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/6p1/5r2/8/8/8/3Q4/2K5 w - - 0 1",
     "texto": "O rei branco não consegue passar da 6ª fileira, e o rei preto fica escondido atrás. É empate!",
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
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/6p1/5r2/8/8/8/3Q4/2K5 w - - 0 1",
     "texto": "Resumo: dama contra torre se ganha com **garfo** e **espeto**; mas, numa **fortaleza**, até a dama pode não vencer.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dama contra torre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/8/8/6r1/8/8/8/Q6K w - - 0 1",
      "pergunta": "Ache o garfo da dama branca",
      "solucao": [
       "a1f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "K6Q/8/8/8/1r6/8/8/4k3 w - - 0 1",
      "pergunta": "Ache o garfo da dama branca",
      "solucao": [
       "h8c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1r6/8/3k4/8/8/8/8/5Q1K w - - 0 1",
      "pergunta": "Ache o espeto da dama branca",
      "solucao": [
       "f1f4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "K1Q5/8/8/8/8/4k3/8/6r1 w - - 0 1",
      "pergunta": "Ache o espeto da dama branca",
      "solucao": [
       "c8c5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na fortaleza do peão em g7 e da torre em f6, o que acontece com jogo certo?",
      "opcoes": [
       "Empate",
       "As brancas vencem",
       "As pretas vencem"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "Q6K/8/8/8/6r1/8/8/3k4 w - - 0 1",
     "pergunta": "Ache o garfo da dama branca",
     "solucao": [
      "a8f3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5Q1K/8/8/8/8/3k4/8/1r6 w - - 0 1",
     "pergunta": "Ache o espeto da dama branca",
     "solucao": [
      "f8f5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que é uma fortaleza?",
     "opcoes": [
      "Uma posição em que o lado mais fraco segura o empate",
      "Um roque grande",
      "Um ataque com a dama e a torre juntas"
     ],
     "correta": 0
    }
   ]
  }
 ]
};
