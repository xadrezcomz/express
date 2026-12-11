// Gerado por ferramentas/gera-aulas.js 7 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['7'] = {
 "serie": "7",
 "nome": "7º ano",
 "idade": "12 e 13 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano das aberturas: os princípios (centro, desenvolvimento, roque), os erros comuns e os nomes das aberturas no 1º bimestre; a Abertura Italiana e as partidas abertas (Escocesa, Espanhola, Petrov) no 2º; as defesas contra 1.e4 (Siciliana, Francesa, Caro-Kann e Escandinava) no 3º; o Gambito da Dama, 1.d4 e as armadilhas famosas no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas), muitas vezes começando na abertura do dia.",
 "bimestres": [
  "Revisão e os princípios da abertura",
  "A Abertura Italiana e as partidas abertas",
  "Contra 1.e4: a Siciliana e outras defesas",
  "O Gambito da Dama e as armadilhas"
 ],
 "aulas": [
  {
   "id": "7-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: peças, regras, táticas e mates",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) o movimento das peças, o mate, o afogamento, as táticas e as combinações.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre; o veterano anota na súmula os três primeiros lances de cada um.",
   "abertura": "Bem-vindos ao 7º ano! Este é o ano das aberturas. Antes, a gente relembra tudo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 7º ano: o ano das **aberturas**, o jeito de começar bem a partida! Antes, vamos relembrar tudo.",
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
     "texto": "E as táticas: o **garfo** ataca duas peças ao mesmo tempo. Aqui o cavalo branco ataca o rei preto e a dama preta.",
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
     "texto": "Neste ano, as **aberturas**: como chegar bem ao meio da partida, com o centro, as peças desenvolvidas e o rei protegido pelo roque.",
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
      "pergunta": "Neste ano, o assunto principal é…",
      "opcoes": [
       "O começo da partida: as aberturas",
       "Só os finais de rei e peão"
      ],
      "correta": 0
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
   "id": "7-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Revisão das combinações",
   "icone": "🧩",
   "ilustra": "quebracabeca",
   "objetivo": "Relembrar as combinações do 6º ano: lances forçados, sacrifícios e mates em 2.",
   "atividade": "Caça às combinações: nas partidas da turma, quem achar um xeque, uma captura ou uma ameaça forte avisa o adversário depois da partida.",
   "abertura": "As combinações aparecem até na abertura. Vamos relembrar!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Combinação: lances **forçados**, quase sempre com um **sacrifício**, que terminam em mate ou em ganho de material.",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "A ideia: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6.",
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
     "texto": "O sacrifício leva o rei preto para lá, e o garfo vem em seguida.",
     "animacao": [
      "f1f8",
      "g8f8",
      "d4e6",
      "f8e7",
      "e6c7"
     ]
    },
    {
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "Para achar combinações, olhe primeiro os **xeques**, depois as **capturas**, depois as **ameaças**. Aqui, a torre branca captura em f8 com xeque: era o primeiro lance a olhar.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "f1",
       "para": "f8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "Neste ano, você vai ver que muitas **armadilhas de abertura** são combinações curtas, logo nos primeiros lances! Aqui o cavalo preto foi para f6 e esqueceu de defender f7: a dama branca captura em f7 e é mate.",
     "pose": "atencao",
     "setas": [
      {
       "de": "h5",
       "para": "f7",
       "cor": "amarelo"
      },
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeques, capturas e ameaças. A ideia, o obstáculo e o sacrifício.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Combinações",
    "itens": [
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
      "fen": "1Q3rk1/5p1p/5qp1/4B3/8/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Ache a combinação das brancas",
      "solucao": [
       "b8f8",
       "g8f8",
       "e5f6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Num mate em 2, o primeiro lance…",
      "opcoes": [
       "Precisa deixar o mate garantido, qualquer que seja a resposta",
       "Pode ser qualquer xeque"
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
     "fen": "6kN/5ppp/8/8/r2r4/2R3P1/5P1P/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c3c8",
      "d4d8",
      "c8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1Q3nk1/5ppp/8/8/2B5/8/5PPP/2r1n2K w - - 0 1",
     "pergunta": "Ache a combinação das brancas",
     "solucao": [
      "c4f7",
      "g8f7",
      "b8f4"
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
     "pergunta": "A ordem para procurar uma combinação é…",
     "opcoes": [
      "Xeques, capturas e ameaças",
      "Peões, roque e ameaças"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "Os três princípios da abertura",
   "icone": "🏁",
   "ilustra": "mapa",
   "objetivo": "Conhecer os três princípios da abertura: lutar pelo centro, desenvolver as peças e fazer o roque.",
   "atividade": "Partidas com a \"regra dos 3\": nos 10 primeiros lances, cada aluno conta quantas peças desenvolveu e se já fez o roque. Quem cumprir os três princípios ganha um ponto extra no placar da turma.",
   "abertura": "Como começar bem uma partida? Três regrinhas resolvem quase tudo!",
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
     "fen": "inicial",
     "texto": "Por isso, o primeiro lance mais comum é o peão do rei duas casas: e4. As pretas respondem do mesmo jeito.",
     "animacao": [
      "e2e4",
      "e7e5"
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
     "texto": "Resumo: **centro**, **desenvolvimento** e **roque**. E só depois disso, o ataque!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Começando bem",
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
      "tipo": "multipla",
      "pergunta": "Qual destes lances desenvolve uma peça?",
      "opcoes": [
       "h4",
       "Cf3",
       "a3"
      ],
      "correta": 1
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
      "tipo": "multipla",
      "pergunta": "O roque serve para…",
      "opcoes": [
       "Proteger o rei e trazer a torre para o jogo",
       "Ganhar um peão"
      ],
      "correta": 0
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
     "tipo": "multipla",
     "pergunta": "Os três princípios da abertura são…",
     "opcoes": [
      "Centro, desenvolvimento e roque",
      "Dama cedo, peões e xeques"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "r1bqk2r/ppp1bppp/2np1n2/1B2p3/4P3/2P2N2/PP1P1PPP/RNBQR1K1 b kq - 0 1",
     "pergunta": "Faça o roque com as pretas",
     "solucao": [
      "e8g8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça se desenvolve primeiro, na maioria das aberturas?",
     "opcoes": [
      "A dama",
      "Os cavalos"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "7-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "Erros comuns na abertura",
   "icone": "⚠️",
   "ilustra": "perigo",
   "objetivo": "Evitar os erros clássicos da abertura: dama cedo demais, mexer a mesma peça várias vezes, peões demais e abrir o próprio rei.",
   "atividade": "Partidas com o \"juiz de abertura\": um terceiro aluno observa os 10 primeiros lances e anota cada erro (dama cedo, peça repetida, peão da ala do rei).",
   "abertura": "Hoje a gente aprende o que NÃO fazer nos primeiros lances!",
   "teoria": [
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
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "A dama branca precisa fugir, e o cavalo preto sai para f6 defendendo f7 e atacando o centro.",
     "animacao": [
      "h5f3",
      "g8f6"
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "Depois, o cavalo preto ainda pode ir para d4 e atacar a dama de novo. As pretas se desenvolvem, e a dama branca só foge.",
     "setas": [
      {
       "de": "c6",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "d4",
       "para": "f3",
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
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 1",
     "texto": "Sua vez: dê o mate do louco com a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "d8h4",
      "acerto": "Mate em 2 lances: o mais rápido do xadrez!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama no começo só com motivo, cada peça uma vez, poucos peões e o rei protegido.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Castigando os erros",
    "itens": [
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
      "tipo": "multipla",
      "pergunta": "Por que a dama não deve sair cedo demais?",
      "opcoes": [
       "Porque as peças do adversário se desenvolvem atacando a dama",
       "Porque a dama é fraca"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "As pretas enfraqueceram o próprio rei. Ache o lance forte das brancas",
      "solucao": [
       "f3e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual destes é um erro na abertura?",
      "opcoes": [
       "Mexer o mesmo cavalo quatro vezes",
       "Fazer o roque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "pergunta": "Mexer o peão f no começo da partida é perigoso porque…",
     "opcoes": [
      "Abre a diagonal até o rei",
      "O peão f é o mais forte"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas vezes, de preferência, cada peça se mexe na abertura?",
     "opcoes": [
      "Uma vez",
      "Quatro vezes"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "O ponto f7 e o mate do pastor",
   "icone": "🐑",
   "ilustra": "pastor",
   "objetivo": "Entender por que f7 é a casa mais fraca das pretas no começo e saber se defender do mate do pastor sem perder tempo.",
   "atividade": "Partidas de \"sobrevivência\": um aluno tenta o mate do pastor; o outro precisa se defender e, depois, atacar a dama branca com as peças. Depois os dois trocam de cor.",
   "abertura": "Hoje a gente descobre a casa mais fraca do tabuleiro... e como protegê-la!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No começo da partida, a casa **f7** é a mais fraca das pretas: só o rei preto defende o peão dali. Para as brancas, a casa fraca é f2.",
     "pose": "apresentando",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "f2"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 1",
     "texto": "O mate do pastor: o bispo branco e a dama branca miram f7 juntos.",
     "animacao": [
      "d1h5"
     ],
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 1",
     "texto": "Se as pretas não olham, a dama branca captura em f7 com mate.",
     "animacao": [
      "d1h5",
      "g8f6",
      "h5f7"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "Sua vez: tape a diagonal da dama branca com um peão preto!",
     "pose": "curioso",
     "interativo": {
      "lance": "g7g6",
      "acerto": "O peão tapa o caminho e ainda ataca a dama branca!"
     }
    },
    {
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "A dama branca foge e ameaça f7 de novo. As pretas defendem com o cavalo, desenvolvendo uma peça.",
     "animacao": [
      "h5f3",
      "g8f6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: cuide de f7 (e de f2, com as brancas). Contra a dama cedo, defenda **desenvolvendo** e ataque a dama com as peças.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cuidando de f7",
    "itens": [
     {
      "tipo": "casa",
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Toque na casa preta que só o rei preto defende",
      "resposta": [
       "f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "f3f7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual lance das pretas defende f7 com a dama?",
      "opcoes": [
       "De7",
       "h6",
       "a6"
      ],
      "correta": 0,
      "fen": "rnbqk1nr/pppp1ppp/8/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/pppp1ppp/5n2/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h5f7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No começo da partida, a casa mais fraca das pretas é…",
      "opcoes": [
       "f7",
       "a8"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "f3f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/1Q6/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "pergunta": "Leve o cavalo preto de c6 até d4, atacando a dama branca",
     "solucao": [
      "c6d4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra o mate do pastor, o melhor é…",
     "opcoes": [
      "Defender e desenvolver, atacando a dama branca com as peças",
      "Sair com o rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Com as brancas, a casa mais fraca no começo é…",
     "opcoes": [
      "f2",
      "h1"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "Tempo, desenvolvimento e gambitos",
   "icone": "⏱️",
   "ilustra": "alarme",
   "objetivo": "Entender o \"tempo\" na abertura: cada lance conta, desenvolver atacando ganha tempo, e um gambito troca peões por tempo.",
   "atividade": "Partidas com o \"placar de desenvolvimento\": no 8º lance, os dois param e contam as peças desenvolvidas. Quem tiver mais ganha um ponto extra.",
   "abertura": "No xadrez, um lance a mais pode valer mais do que um peão!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Na abertura, cada lance é um **tempo**. Quem desenvolve mais rápido chega primeiro ao ataque.",
     "pose": "apresentando",
     "ilustra": "alarme"
    },
    {
     "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "A dama preta saiu cedo. O cavalo branco se desenvolve **atacando** a dama: as brancas ganham um tempo.",
     "setas": [
      {
       "de": "b1",
       "para": "c3",
       "cor": "amarelo"
      },
      {
       "de": "c3",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "A dama preta precisa fugir. As brancas desenvolveram uma peça; as pretas só mexeram a dama de novo.",
     "animacao": [
      "b1c3",
      "d5a5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Um **gambito** é dar um peão (ou mais) para ganhar tempo. Olhe o Gambito Dinamarquês: as brancas dão dois peões!",
     "animacao": [
      "e2e4",
      "e7e5",
      "d2d4",
      "e5d4",
      "c2c3",
      "d4c3",
      "f1c4",
      "c3b2",
      "c1b2"
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 1",
     "texto": "Em troca, os dois bispos brancos já miram o rei preto, e as pretas ainda não desenvolveram nada.",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "b2",
       "para": "g7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/3p4/8/3QP3/5N2/PPP2PPP/RNB1KB1R b KQkq - 0 1",
     "texto": "Sua vez: desenvolva o cavalo preto atacando a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "b8c6",
      "acerto": "Ganhou um tempo: a dama branca precisa fugir."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: desenvolva com ameaças, não perca lances, e lembre que um gambito troca material por tempo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ganhando tempo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnb1kbnr/ppp2ppp/8/3qp3/8/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Jogue o cavalo branco atacando a dama preta",
      "solucao": [
       "b1c3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças brancas já saíram, sem contar os peões?",
      "opcoes": [
       "0",
       "2",
       "4"
      ],
      "correta": 1,
      "fen": "rnbqkbnr/ppp2ppp/3p4/8/2B1P3/8/PB3PPP/RN1QK1NR w KQkq - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Gambito é…",
      "opcoes": [
       "Dar um peão (ou mais) para ganhar tempo e desenvolvimento",
       "Um tipo de mate"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp1pppp/5n2/4P3/2pP4/8/PP3PPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Fuja com o cavalo preto para o centro, na casa d5",
      "solucao": [
       "f6d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Desenvolver uma peça atacando a dama do adversário…",
      "opcoes": [
       "Ganha um tempo",
       "Perde um tempo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rn2kb1r/pp3ppp/2p1pn2/q4b2/2BP4/2N2N2/PPPB1PPP/R2QK2R w KQkq - 0 1",
     "pergunta": "Jogue o cavalo branco para d5, descobrindo o ataque do bispo branco na dama preta",
     "solucao": [
      "c3d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No Gambito da Dama (1.d4 d5 2.c4), as brancas oferecem…",
     "opcoes": [
      "O peão de c4",
      "A dama"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem ficou mais desenvolvido?",
     "opcoes": [
      "As brancas",
      "As pretas"
     ],
     "correta": 0,
     "fen": "rn2kb1r/ppp2ppp/4pn2/q7/2BP2b1/2N2N2/PPP2PPP/R1BQ1RK1 b kq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Na abertura, mexer a dama várias vezes…",
     "opcoes": [
      "Perde tempo",
      "Ganha tempo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "As famílias e os nomes das aberturas",
   "icone": "🗂️",
   "ilustra": "mapa",
   "objetivo": "Separar as aberturas em famílias (abertas, semiabertas e fechadas) e reconhecer as mais famosas pelo nome.",
   "atividade": "Bingo das aberturas: o professor joga os primeiros lances no projetor; quem tem o nome da abertura na cartela marca. Depois, partidas começando na abertura sorteada.",
   "abertura": "Toda abertura tem nome e sobrenome. Hoje a gente aprende a reconhecê-las!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "As aberturas têm **nomes**: Italiana, Espanhola, Siciliana, Francesa... E estão em três **famílias**.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Abertas**: 1.e4 e5. Os dois peões do rei no centro. Ex.: Italiana, Espanhola, Escocesa.",
     "destaques": [
      {
       "casas": [
        "e4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "**Semiabertas**: 1.e4 e as pretas respondem com outro lance. Ex.: Siciliana (1...c5), Francesa (1...e6), Caro-Kann (1...c6).",
     "destaques": [
      {
       "casas": [
        "c5"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "e4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Fechadas**: começam com 1.d4. A mais famosa é o Gambito da Dama: 1.d4 d5 2.c4.",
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
     "fen": "inicial",
     "texto": "O nome mostra os lances: **Italiana** é 1.e4 e5 2.Cf3 Cc6 3.Bc4. O bispo branco vai para c4, mirando f7.",
     "animacao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1c4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: abertas (1.e4 e5), semiabertas (1.e4 e outra resposta) e fechadas (1.d4). Neste ano, vamos estudar uma de cada família.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Qual é a abertura?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Siciliana",
       "Francesa",
       "Italiana"
      ],
      "correta": 1,
      "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Gambito da Dama",
       "Siciliana",
       "Espanhola"
      ],
      "correta": 1,
      "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "inicial",
      "pergunta": "Jogue a Abertura Italiana com as brancas, na ordem: e4, Cf3 e Bc4 (eu respondo pelas pretas)",
      "solucao": [
       "e2e4",
       "e7e5",
       "g1f3",
       "b8c6",
       "f1c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "1.e4 c5 é uma abertura…",
      "opcoes": [
       "Aberta",
       "Semiaberta",
       "Fechada"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Caro-Kann",
       "Italiana",
       "Escocesa"
      ],
      "correta": 0,
      "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Gambito da Dama",
      "Francesa",
      "Italiana"
     ],
     "correta": 0,
     "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Siciliana",
      "Espanhola",
      "Caro-Kann"
     ],
     "correta": 1,
     "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "1.e4 e5 é uma abertura…",
     "opcoes": [
      "Aberta",
      "Semiaberta",
      "Fechada"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "inicial",
     "pergunta": "Jogue o Gambito da Dama com as brancas: d4 e depois c4 (eu respondo pelas pretas)",
     "solucao": [
      "d2d4",
      "d7d5",
      "c2c4"
     ]
    }
   ]
  },
  {
   "id": "7-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão do 1º bimestre e torneio relâmpago",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar os princípios da abertura, os erros comuns, o ponto f7, o tempo e os nomes das aberturas.",
   "atividade": "Torneio relâmpago (10 minutos por jogador). Antes de cada rodada, cada aluno diz que abertura pretende jogar com as brancas.",
   "abertura": "Revisão do bimestre e, depois, torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Revisão: os três princípios são **centro**, **desenvolvimento** e **roque**.",
     "pose": "apresentando",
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
     "fen": "5rk1/ppq3pp/8/8/3N4/8/PP4PP/5RK1 w - - 0 1",
     "texto": "**Aula 2, Revisão das combinações:** A ideia: se o rei preto estivesse em f8, o cavalo branco daria um garfo em e6.",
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
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 3, Os três princípios da abertura:** Princípio 2: **desenvolva** as peças. Primeiro os cavalos, depois os bispos, cada um uma vez só.",
     "animacao": [
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "texto": "**Aula 4, Erros comuns na abertura:** A dama branca saiu cedo. As peças pretas se desenvolvem atacando a dama, e cada ataque é um lance de graça para as pretas.",
     "setas": [
      {
       "de": "g6",
       "para": "h5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 1",
     "texto": "**Aula 5, O ponto f7 e o mate do pastor:** O mate do pastor: o bispo branco e a dama branca miram f7 juntos.",
     "animacao": [
      "d1h5"
     ],
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "**Aula 6, Tempo, desenvolvimento e gambitos:** A dama preta saiu cedo. O cavalo branco se desenvolve **atacando** a dama: as brancas ganham um tempo.",
     "setas": [
      {
       "de": "b1",
       "para": "c3",
       "cor": "amarelo"
      },
      {
       "de": "c3",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 7, As famílias e os nomes das aberturas:** **Abertas**: 1.e4 e5. Os dois peões do rei no centro. Ex.: Italiana, Espanhola, Escocesa.",
     "destaques": [
      {
       "casas": [
        "e4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Os erros: dama cedo, a mesma peça várias vezes, peões demais e o rei aberto.",
     "pose": "atencao",
     "ilustra": "perigo"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "O ponto f7: a dama branca e o bispo branco miram f7. Defenda e desenvolva!",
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
     "fen": "inicial",
     "texto": "As famílias: abertas (1.e4 e5), semiabertas (1.e4 e outra) e fechadas (1.d4).",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Agora: torneio relâmpago, usando tudo o que a gente aprendeu!",
     "pose": "aprovando",
     "ilustra": "trofeu"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r2qk2r/ppp2pp1/2np1n1p/2b1p2b/2B1P2B/2NP1N1P/PPP2PP1/R2QK2R w KQkq - 0 1",
      "pergunta": "Faça o roque com as brancas",
      "solucao": [
       "e1g1"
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
      "tipo": "multipla",
      "pergunta": "Qual destes lances segue os princípios da abertura?",
      "opcoes": [
       "Cc3",
       "h4",
       "Ta3"
      ],
      "correta": 0,
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/ppp2ppp/2np1n2/8/1bBPP3/2N2N2/PP2QPPP/R1B1K2R b KQkq - 0 1",
      "pergunta": "Faça o roque com as pretas",
      "solucao": [
       "e8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Siciliana",
       "Escandinava",
       "Italiana"
      ],
      "correta": 1,
      "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppp1ppp/4p3/8/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d8h4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 0 1",
     "pergunta": "Fuja com a dama preta para a5",
     "solucao": [
      "d5a5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O roque serve para…",
     "opcoes": [
      "Proteger o rei e ativar a torre",
      "Ganhar a dama"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "1.d4 d5 é uma abertura…",
     "opcoes": [
      "Aberta",
      "Semiaberta",
      "Fechada"
     ],
     "correta": 2
    }
   ]
  },
  {
   "id": "7-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "A Abertura Italiana",
   "icone": "🇮🇹",
   "ilustra": "castelo",
   "objetivo": "Aprender os lances e as ideias da Abertura Italiana: o bispo branco em c4 mirando f7 e o plano com o roque.",
   "atividade": "Todas as partidas da aula começam na Italiana (1.e4 e5 2.Cf3 Cc6 3.Bc4). Cada aluno joga uma vez de brancas e uma de pretas.",
   "abertura": "Hoje a gente aprende uma das aberturas mais antigas e mais jogadas: a Italiana!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A **Abertura Italiana** tem mais de 400 anos! Os lances: 1.e4 e5 2.Cf3 Cc6 3.Bc4.",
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
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "As pretas têm duas respostas principais: o bispo preto em c5 (Giuoco Piano) ou o cavalo preto em f6 (Dois Cavalos).",
     "destaques": [
      {
       "casas": [
        "c5",
        "f6"
       ],
       "cor": "azul"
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
     "fen": "inicial",
     "texto": "Resumo: Italiana é 1.e4 e5 2.Cf3 Cc6 3.Bc4. Bispo em f7, roque cedo e luta pelo centro.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Italiana",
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
      "tipo": "multipla",
      "pergunta": "Na Italiana, o bispo branco de c4 mira…",
      "opcoes": [
       "O ponto f7",
       "A casa a8"
      ],
      "correta": 0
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
      "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Jogue o cavalo preto que ataca o peão branco de e4",
      "solucao": [
       "g8f6"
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
     "tipo": "multipla",
     "pergunta": "Qual é a Abertura Italiana?",
     "opcoes": [
      "1.e4 e5 2.Cf3 Cc6 3.Bc4",
      "1.d4 d5 2.c4",
      "1.e4 c5"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 0 1",
     "pergunta": "Faça o roque com as pretas",
     "solucao": [
      "e8g8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Italiana, as pretas respondem 3...Bc5 ou 3...Cf6. Quantos anos tem esta abertura, mais ou menos?",
     "opcoes": [
      "Uns 10 anos",
      "Mais de 400 anos"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "7-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "Giuoco Piano: c3 e d4",
   "icone": "🎹",
   "ilustra": "predio",
   "objetivo": "Conhecer o Giuoco Piano (3...Bc5) e o plano das brancas de montar o centro com c3 e d4, e a resposta das pretas com ...d5.",
   "atividade": "Partidas começando no Giuoco Piano. Desafio da aula: quem conseguir jogar c3 e d4 (com brancas) ou ...d5 (com pretas) ganha um ponto extra.",
   "abertura": "Giuoco Piano quer dizer \"jogo tranquilo\" em italiano... mas nem sempre é tranquilo!",
   "teoria": [
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "O **Giuoco Piano**: os dois bispos miram f7 e f2. O plano das brancas: c3 e depois d4, um centro de peões.",
     "pose": "apresentando",
     "ilustra": "predio",
     "setas": [
      {
       "de": "c2",
       "para": "c3",
       "cor": "amarelo"
      },
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Sua vez: avance o peão branco para d4!",
     "pose": "curioso",
     "interativo": {
      "lance": "d2d4",
      "acerto": "Centro! O bispo preto de c5 e o peão de e5 são atacados."
     }
    },
    {
     "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq d3 0 1",
     "texto": "As pretas trocam no centro e o bispo preto dá xeque. As brancas tapam com o bispo e os bispos se trocam.",
     "animacao": [
      "e5d4",
      "c3d4",
      "c5b4",
      "c1d2",
      "b4d2",
      "b1d2"
     ]
    },
    {
     "fen": "r1bqk2r/pppp1ppp/2n2n2/8/2BPP3/5N2/PP1N1PPP/R2QK2R b KQkq - 0 1",
     "texto": "Agora o golpe das pretas: ...d5! O peão ataca o centro e o bispo branco ao mesmo tempo.",
     "setas": [
      {
       "de": "d7",
       "para": "d5",
       "cor": "amarelo"
      },
      {
       "de": "d5",
       "para": "e4",
       "cor": "vermelho"
      },
      {
       "de": "d5",
       "para": "c4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Há também o jeito tranquilo, o **Giuoco Pianissimo**: d3, roque e só depois c3 e d4.",
     "animacao": [
      "d2d3",
      "g8f6",
      "e1g1",
      "d7d6",
      "c2c3",
      "e8g8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no Giuoco Piano, c3 prepara d4; as pretas respondem atacando o centro com ...d5.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Giuoco Piano",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Jogue o xeque do bispo preto",
      "solucao": [
       "c5b4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Tape o xeque com o bispo branco",
      "solucao": [
       "c1d2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No Giuoco Piano, para que serve o lance c3?",
      "opcoes": [
       "Preparar d4 e um centro forte",
       "Atacar o rei preto"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1P3/2Bp4/2P2N2/PP3PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Avance o peão preto de d e ataque o bispo branco",
      "solucao": [
       "d7d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "\"Giuoco Piano\" quer dizer…",
      "opcoes": [
       "Jogo tranquilo",
       "Ataque rápido"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqk2r/ppp2ppp/2n5/3n4/2BP4/1Q3N2/PP1N1PPP/R3K2R b KQkq - 0 1",
     "pergunta": "Defenda o cavalo preto de d5 levando o outro cavalo preto para e7",
     "solucao": [
      "c6e7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 1",
     "pergunta": "Jogue o lance do Giuoco Pianissimo: o peão branco para d3",
     "solucao": [
      "d2d3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual lance das pretas forma o Giuoco Piano?",
     "opcoes": [
      "3...Bc5",
      "3...Cf6",
      "3...a6"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra o centro c3 e d4, as pretas contra-atacam com…",
     "opcoes": [
      "...d5",
      "...h5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "Os Dois Cavalos: o ataque a f7",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "objetivo": "Conhecer a Defesa dos Dois Cavalos (3...Cf6), o ataque Cg5 contra f7, a defesa com ...d5 e o \"Fígado frito\".",
   "atividade": "Partidas começando em 1.e4 e5 2.Cf3 Cc6 3.Bc4 Cf6. Quem joga com as pretas precisa lembrar da defesa ...d5 se o cavalo branco for para g5.",
   "abertura": "Dois cavalos pretos, um alvo branco: f7. Quem chega primeiro?",
   "teoria": [
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "A **Defesa dos Dois Cavalos**: 3...Cf6. O cavalo preto ataca o peão de e4.",
     "pose": "apresentando",
     "ilustra": "cavalinho",
     "setas": [
      {
       "de": "f6",
       "para": "e4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "As brancas podem atacar f7 com dois: o cavalo branco em g5 e o bispo branco de c4.",
     "setas": [
      {
       "de": "f3",
       "para": "g5",
       "cor": "amarelo"
      },
      {
       "de": "g5",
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
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Sua vez: tape a diagonal do bispo branco com um peão preto!",
     "pose": "curioso",
     "interativo": {
      "lance": "d7d5",
      "acerto": "O peão tapa o bispo branco e ataca o centro!"
     }
    },
    {
     "fen": "r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq d6 0 1",
     "texto": "O lance principal: as brancas capturam e o cavalo preto ataca o bispo branco. As pretas dão um peão para ganhar tempo.",
     "animacao": [
      "e4d5",
      "c6a5",
      "c4b5",
      "c7c6"
     ]
    },
    {
     "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Cuidado: se o cavalo preto recaptura em d5, vem o **Fígado frito**: o cavalo branco se sacrifica em f7!",
     "animacao": [
      "f6d5",
      "g5f7",
      "e8f7",
      "d1f3"
     ],
     "setas": [
      {
       "de": "f3",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: contra Cg5, as pretas jogam ...d5. E nunca deixe f7 com um defensor só!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Os Dois Cavalos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1pp1/2n2n1p/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "g5f7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Toque numa casa de onde o cavalo branco atacaria f7",
      "resposta": [
       "g5",
       "e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Dê xeque com o bispo branco",
      "solucao": [
       "c4b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
      "pergunta": "Ache o garfo de peão das pretas",
      "solucao": [
       "d7d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Defesa dos Dois Cavalos, o lance Cg5 ataca…",
      "opcoes": [
       "O ponto f7",
       "A torre de a8"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/ppp2ppp/5n2/nB1Pp1N1/8/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "pergunta": "Tape o xeque com um peão preto",
     "solucao": [
      "c7c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "pergunta": "Ache o sacrifício das brancas",
     "solucao": [
      "g5f7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No \"Fígado frito\", as brancas sacrificam o cavalo em…",
     "opcoes": [
      "f7",
      "h7"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra 4.Cg5, a defesa principal das pretas é…",
     "opcoes": [
      "4...d5",
      "4...h5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "Armadilhas da Italiana: Légal e o cavalo em d4",
   "icone": "🪤",
   "ilustra": "alarme",
   "objetivo": "Conhecer duas armadilhas famosas das partidas abertas: o mate de Légal (com o sacrifício da dama) e o cavalo preto em d4 que pega quem come o peão de e5.",
   "atividade": "Partidas livres. Quem conseguir armar (ou desarmar) uma das armadilhas da aula mostra para a turma no final.",
   "abertura": "Hoje: armadilhas! Para usar... e para não cair.",
   "teoria": [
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
     "fen": "inicial",
     "texto": "Resumo: peça que parece cravada pode sair; e peão de graça na abertura pode ser isca. Sempre pergunte: por que ele deixou?",
     "pose": "aprovando"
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
      "fen": "r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQKR2 b Qkq - 0 1",
      "pergunta": "Ache o xeque forte da dama preta",
      "solucao": [
       "g2e4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra o cavalo preto em d4, o melhor para as brancas é…",
      "opcoes": [
       "Não pegar o peão de e5: trocar o cavalo em d4 ou rocar",
       "Pegar sempre o peão de e5"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N4P/PPPP1PP1/R1BbK2R w KQkq - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c4f7",
      "e8e7",
      "c3d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d4f3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No mate de Légal, as brancas entregam…",
     "opcoes": [
      "A dama",
      "A torre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o cavalo branco de f3 podia sair, mesmo \"cravado\"?",
     "opcoes": [
      "Porque perder a dama levava ao mate das pretas",
      "Porque a dama era protegida"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "A Abertura Escocesa",
   "icone": "🏴",
   "ilustra": "raio",
   "objetivo": "Aprender a Escocesa (3.d4): as brancas abrem o centro logo, trocam o peão de d e jogam com as peças ativas.",
   "atividade": "Partidas começando na Escocesa (1.e4 e5 2.Cf3 Cc6 3.d4 exd4 4.Cxd4). Cada aluno joga uma vez de cada cor.",
   "abertura": "Hoje: uma abertura que vai direto ao centro, a Escocesa!",
   "teoria": [
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "A **Escocesa**: em vez do bispo, as brancas jogam 3.d4 e atacam o centro na hora.",
     "pose": "apresentando",
     "ilustra": "raio",
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      },
      {
       "de": "d4",
       "para": "e5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 1",
     "texto": "As pretas trocam o peão. Agora o peão preto de d4 está no meio do tabuleiro.",
     "animacao": [
      "e5d4"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: capture o peão preto de d4 com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "f3d4",
      "acerto": "O cavalo branco no centro: esta é a Escocesa!"
     }
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "Os planos: as brancas desenvolvem rápido (Cc3, Be3, Bc4 ou Bd3, roque). As pretas atacam o cavalo branco central: Bc5 ou Cf6.",
     "setas": [
      {
       "de": "c6",
       "para": "d4",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c5",
        "f6"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "Uma linha muito jogada: as brancas trocam os cavalos e avançam o peão para e5.",
     "animacao": [
      "g8f6",
      "d4c6",
      "b7c6",
      "e4e5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: Escocesa é 1.e4 e5 2.Cf3 Cc6 3.d4. O centro abre logo e as peças brigam desde o começo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Escocesa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Capture o cavalo preto de c6 com o cavalo branco",
      "solucao": [
       "d4c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Defenda o cavalo branco de d4 com o bispo branco",
      "solucao": [
       "c1e3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Escocesa, as brancas…",
      "opcoes": [
       "Abrem o centro logo no 3º lance, com d4",
       "Fazem o roque no 1º lance"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/8/8/3nP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Capture o cavalo preto com a dama branca",
      "solucao": [
       "d1d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r1bqkbnr/ppp2ppp/2np4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Toque na peça preta que ataca o cavalo branco de d4",
      "resposta": [
       "c6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1b1kbnr/pppp1ppp/2n5/8/3NP2q/8/PPP2PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Leve o cavalo branco de b1 até c3, defendendo o peão de e4",
     "solucao": [
      "b1c3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "inicial",
     "pergunta": "Jogue a Escocesa com as brancas: e4, Cf3, d4 e Cxd4 (eu respondo pelas pretas)",
     "solucao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "d2d4",
      "e5d4",
      "f3d4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois de 3.d4 exd4, com que peça as brancas recapturam na Escocesa?",
     "opcoes": [
      "Com o cavalo",
      "Com o rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Escocesa",
      "Italiana",
      "Siciliana"
     ],
     "correta": 0,
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 1"
    }
   ]
  },
  {
   "id": "7-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "A Espanhola (Ruy López)",
   "icone": "🇪🇸",
   "ilustra": "castelo",
   "objetivo": "Aprender a Espanhola (3.Bb5): a pressão no cavalo preto que defende e5, os lances principais e a armadilha da Arca de Noé.",
   "atividade": "Partidas começando na Espanhola (1.e4 e5 2.Cf3 Cc6 3.Bb5 a6 4.Ba4). Atenção para não cair na Arca de Noé!",
   "abertura": "A abertura preferida dos campeões mundiais: a Espanhola!",
   "teoria": [
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "A **Espanhola**, ou Ruy López (um padre espanhol de 1561): 3.Bb5.",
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
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: leve o bispo branco até b5!",
     "pose": "curioso",
     "interativo": {
      "lance": "f1b5",
      "acerto": "A Espanhola!"
     }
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
     "texto": "Resumo: Espanhola é 1.e4 e5 2.Cf3 Cc6 3.Bb5. O bispo pressiona o defensor de e5. E cuidado com bispo preso por peões!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Espanhola",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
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
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Espanhola, o bispo branco de b5 ataca…",
      "opcoes": [
       "O cavalo preto que defende o peão de e5",
       "O rei preto"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 1",
     "pergunta": "Faça o roque com as pretas",
     "solucao": [
      "e8g8"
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
     "tipo": "autoral",
     "fen": "inicial",
     "pergunta": "Jogue a Espanhola com as brancas: e4, Cf3 e Bb5 (eu respondo pelas pretas)",
     "solucao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1b5"
     ]
    }
   ]
  },
  {
   "id": "7-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Petrov e Philidor: as defesas sólidas",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Conhecer duas defesas das pretas contra 2.Cf3: a Petrov (2...Cf6) e a Philidor (2...d6), com a armadilha da Petrov e a Partida da Ópera de Morphy.",
   "atividade": "Partidas em que as pretas escolhem: Petrov ou Philidor. Depois da partida, os dois conferem se alguém caiu numa armadilha.",
   "abertura": "Hoje as pretas se defendem... mas com cuidado para não cair em armadilhas!",
   "teoria": [
    {
     "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "A **Petrov**: as pretas copiam e atacam o peão de e4 com o cavalo: 2...Cf6.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "setas": [
      {
       "de": "f6",
       "para": "e4",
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
     "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Se as brancas pegam em e5, as pretas **não** devem copiar de novo! Olhe a armadilha:",
     "animacao": [
      "f3e5",
      "f6e4",
      "d1e2",
      "e4f6",
      "e5c6"
     ],
     "setas": [
      {
       "de": "e2",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "Sua vez: expulse o cavalo branco com o peão preto: avance para d6!",
     "pose": "curioso",
     "interativo": {
      "lance": "d7d6",
      "acerto": "Primeiro ...d6, depois o cavalo preto pega em e4."
     }
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "A **Philidor**: 2...d6. Sólida, mas um pouco passiva: o bispo preto de f8 fica fechado.",
     "setas": [
      {
       "de": "f8",
       "para": "e7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rn1qkb1r/ppp2ppp/5n2/4p3/2B1P3/5Q2/PPP2PPP/RNB1K2R w KQkq - 0 1",
     "texto": "A Partida da Ópera (Morphy, 1858): a dama branca ataca b7 e f7 ao mesmo tempo. Desenvolvimento rápido vence!",
     "animacao": [
      "f3b3"
     ],
     "setas": [
      {
       "de": "b3",
       "para": "b7",
       "cor": "vermelho"
      },
      {
       "de": "b3",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Petrov, depois de 3.Cxe5, primeiro ...d6. Na Philidor, desenvolva rápido e não troque o bispo à toa.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Petrov e Philidor",
    "itens": [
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
      "fen": "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
      "pergunta": "Leve a dama branca para e2, atacando o cavalo preto",
      "solucao": [
       "d1e2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b3b8",
       "d7b8",
       "d1d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Defesa Petrov, as pretas…",
      "opcoes": [
       "Jogam 2...Cf6 e atacam o peão de e4",
       "Jogam 1...c5"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Petrov, depois de 3.Cxe5, o lance certo das pretas é…",
      "opcoes": [
       "3...d6",
       "3...Cxe4"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rn2kb1r/ppp1qppp/5n2/4p3/2B1P3/1Q6/PPP2PPP/RNB1K2R w KQkq - 0 1",
     "pergunta": "Desenvolva o cavalo branco de b1 para c3",
     "solucao": [
      "b1c3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A Philidor é a defesa…",
     "opcoes": [
      "2...d6",
      "2...Cf6"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Partida da Ópera, Morphy venceu porque…",
     "opcoes": [
      "Desenvolveu as peças muito mais rápido",
      "Ganhou muitos peões"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Recue o cavalo branco para f3",
     "solucao": [
      "e5f3"
     ]
    }
   ]
  },
  {
   "id": "7-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão do 2º bimestre: as partidas abertas",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar a Italiana, o Giuoco Piano, os Dois Cavalos, a Escocesa, a Espanhola, a Petrov e as armadilhas.",
   "atividade": "Torneio relâmpago \"temático\": em cada rodada, o professor sorteia a abertura (Italiana, Escocesa ou Espanhola) e a partida começa nela.",
   "abertura": "Revisão das partidas abertas e torneio temático!",
   "teoria": [
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "A partir daqui, três caminhos para as brancas: Bc4 (Italiana), d4 (Escocesa) e Bb5 (Espanhola).",
     "pose": "apresentando",
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4",
        "b5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "**Aula 9, A Abertura Italiana:** O bispo branco mira **f7**, a casa fraca das pretas. E o cavalo branco ataca o peão de e5.",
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
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 10, Giuoco Piano: c3 e d4:** O **Giuoco Piano**: os dois bispos miram f7 e f2. O plano das brancas: c3 e depois d4, um centro de peões.",
     "setas": [
      {
       "de": "c2",
       "para": "c3",
       "cor": "amarelo"
      },
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 11, Os Dois Cavalos: o ataque a f7:** A **Defesa dos Dois Cavalos**: 3...Cf6. O cavalo preto ataca o peão de e4.",
     "setas": [
      {
       "de": "f6",
       "para": "e4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
     "texto": "**Aula 12, Armadilhas da Italiana: Légal e o cavalo em d4:** O **mate de Légal** (1750): o bispo preto de g4 parece cravar o cavalo branco. Parece...",
     "setas": [
      {
       "de": "g4",
       "para": "d1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "**Aula 13, A Abertura Escocesa:** A **Escocesa**: em vez do bispo, as brancas jogam 3.d4 e atacam o centro na hora.",
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      },
      {
       "de": "d4",
       "para": "e5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "**Aula 14, A Espanhola (Ruy López):** A **Espanhola**, ou Ruy López (um padre espanhol de 1561): 3.Bb5.",
     "animacao": [
      "f1b5"
     ]
    },
    {
     "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "**Aula 15, Petrov e Philidor: as defesas sólidas:** A **Petrov**: as pretas copiam e atacam o peão de e4 com o cavalo: 2...Cf6.",
     "setas": [
      {
       "de": "f6",
       "para": "e4",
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
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Os Dois Cavalos: contra Cg5, as pretas jogam ...d5.",
     "setas": [
      {
       "de": "g5",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "d7",
       "para": "d5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "O Giuoco Piano: c3 prepara d4.",
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "As armadilhas: Légal (a dama entregue), o cavalo preto em d4, a Petrov (copiar de novo perde a dama) e a Arca de Noé.",
     "pose": "atencao",
     "ilustra": "alarme"
    },
    {
     "fen": "inicial",
     "texto": "Agora, o torneio temático!",
     "pose": "aprovando",
     "ilustra": "trofeu"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Italiana",
       "Espanhola",
       "Escocesa"
      ],
      "correta": 1,
      "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1"
     },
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
      "fen": "r1bqkb1r/pppp1pp1/2n2n1p/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "g5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/8/1bBPP3/5N2/PP3PPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Tape o xeque com o cavalo branco",
      "solucao": [
       "b1c3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Escocesa",
       "Petrov",
       "Italiana"
      ],
      "correta": 1,
      "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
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
     "fen": "r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
     "pergunta": "Ache o garfo de peão das pretas",
     "solucao": [
      "d7d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Escocesa, as brancas jogam no 3º lance…",
     "opcoes": [
      "d4",
      "Bb5",
      "Bc4"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Italiana, o bispo branco mira…",
     "opcoes": [
      "f7",
      "h7"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "A Defesa Siciliana",
   "icone": "🌋",
   "ilustra": "raio",
   "objetivo": "Conhecer a Siciliana (1.e4 c5): as pretas lutam por d4 com o peão c, trocam um peão da ala por um peão central e ganham a coluna c.",
   "atividade": "Partidas com 1.e4 c5. As pretas tentam trocar o peão c pelo peão d branco; depois da partida, os dois contam os peões centrais de cada lado.",
   "abertura": "A resposta mais jogada contra 1.e4 nos torneios: a Siciliana!",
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
     "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "As brancas ganham tempo e espaço: as peças brancas saem rápido. É uma luta de ataque contra ataque.",
     "animacao": [
      "g8f6",
      "b1c3"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: Siciliana é 1.e4 c5. As pretas trocam o peão c pelo peão d e jogam pela coluna c.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Siciliana",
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
      "tipo": "multipla",
      "pergunta": "Na Siciliana aberta, as pretas trocam o peão c pelo peão…",
      "opcoes": [
       "d das brancas",
       "h das brancas"
      ],
      "correta": 0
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
      "tipo": "multipla",
      "pergunta": "Quantos peões centrais (nas colunas d e e) as pretas têm?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1,
      "fen": "rnbqkbnr/1p2pppp/p2p4/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 1"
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
     "tipo": "multipla",
     "pergunta": "A Siciliana começa com…",
     "opcoes": [
      "1.e4 c5",
      "1.e4 e5",
      "1.d4 d5"
     ],
     "correta": 0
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
     "tipo": "autoral",
     "fen": "inicial",
     "pergunta": "Jogue a Siciliana aberta com as brancas: e4, Cf3, d4 e Cxd4 (eu respondo pelas pretas)",
     "solucao": [
      "e2e4",
      "c7c5",
      "g1f3",
      "d7d6",
      "d2d4",
      "c5d4",
      "f3d4"
     ]
    }
   ]
  },
  {
   "id": "7-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "Siciliana aberta: Najdorf e Dragão",
   "icone": "🐉",
   "ilustra": "foguete",
   "objetivo": "Conhecer as variantes principais da Siciliana aberta (Najdorf e Dragão) e o plano de roques opostos: cada lado ataca o rei do outro.",
   "atividade": "Partidas começando na Siciliana aberta (até 5.Cc3). As pretas escolhem: Najdorf (5...a6) ou Dragão (5...g6).",
   "abertura": "Najdorf e Dragão: duas variantes famosas e cheias de ataque!",
   "teoria": [
    {
     "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: desenvolva o cavalo branco de b1 para c3, defendendo o peão de e4!",
     "pose": "curioso",
     "interativo": {
      "lance": "b1c3",
      "acerto": "Esta é a posição básica da Siciliana aberta."
     }
    },
    {
     "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 1",
     "texto": "Agora as pretas escolhem. A **Najdorf** (5...a6) prepara ...e5 e ...b5. Era a preferida de Fischer e de Kasparov.",
     "pose": "apresentando",
     "setas": [
      {
       "de": "a7",
       "para": "a6",
       "cor": "amarelo"
      },
      {
       "de": "e7",
       "para": "e5",
       "cor": "azul"
      },
      {
       "de": "b7",
       "para": "b5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 1",
     "texto": "O **Dragão** (5...g6): o bispo preto vai para g7 e mira a diagonal longa, até o rei branco.",
     "animacao": [
      "g7g6",
      "c1e3",
      "f8g7"
     ],
     "setas": [
      {
       "de": "g7",
       "para": "b2",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 0 1",
     "texto": "O plano das brancas no Dragão: roque grande e ataque com os peões da ala do rei (h4, h5, g4).",
     "setas": [
      {
       "de": "e1",
       "para": "c1",
       "cor": "amarelo"
      },
      {
       "de": "h2",
       "para": "h5",
       "cor": "vermelho"
      },
      {
       "de": "g2",
       "para": "g4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 0 1",
     "texto": "O plano das pretas: torre na coluna c e ataque com os peões da ala da dama, contra o rei branco.",
     "setas": [
      {
       "de": "b7",
       "para": "b5",
       "cor": "vermelho"
      },
      {
       "de": "a7",
       "para": "a5",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: com roques opostos, é uma corrida. Quem abre o rei adversário primeiro costuma vencer.",
     "pose": "aprovando",
     "ilustra": "corrida"
    }
   ],
   "exercicios": {
    "instrucao": "Najdorf e Dragão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 0 1",
      "pergunta": "Jogue o lance do Dragão: o bispo preto para g7",
      "solucao": [
       "f8g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Variante do Dragão, o bispo preto fica em…",
      "opcoes": [
       "g7",
       "b4"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Najdorf, as pretas jogam…",
      "opcoes": [
       "5...a6",
       "5...h5"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r2q1rk1/pp1bppbp/2np1np1/8/2BNP3/2N1BP2/PPPQ2PP/R3K2R w KQ - 0 1",
      "pergunta": "Faça o roque grande com as brancas",
      "solucao": [
       "e1c1"
      ]
     },
     {
      "tipo": "casa",
      "fen": "r2qk2r/1p1nbppp/p2pbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/R3KB1R b KQkq g3 0 1",
      "pergunta": "Toque na casa onde o rei branco fica depois do roque grande",
      "resposta": [
       "c1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 0 1",
     "pergunta": "Avance o peão preto para e5, atacando o cavalo branco",
     "solucao": [
      "e7e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando os reis rocam em lados opostos…",
     "opcoes": [
      "Os dois atacam com os peões contra o rei do outro",
      "A partida acaba empatada"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rn1q1rk1/1p2bppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/R3KB1R w KQ - 0 1",
     "pergunta": "Faça o roque grande com as brancas",
     "solucao": [
      "e1c1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual campeão mundial adorava a Najdorf?",
     "opcoes": [
      "Bobby Fischer",
      "Nenhum"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "Siciliana: o Gambito Smith-Morra e as armadilhas",
   "icone": "🪤",
   "ilustra": "alarme",
   "objetivo": "Conhecer o Gambito Smith-Morra (as brancas dão um peão por desenvolvimento) e as armadilhas mais famosas da Siciliana.",
   "atividade": "Partidas com o Smith-Morra (1.e4 c5 2.d4 cxd4 3.c3). As brancas aceitam ficar com um peão a menos e tentam atacar rápido.",
   "abertura": "Um gambito contra a Siciliana... e armadilhas para os dois lados!",
   "teoria": [
    {
     "fen": "rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "O **Gambito Smith-Morra**: as brancas dão o peão de c3 para abrir linhas e desenvolver rápido.",
     "pose": "apresentando",
     "ilustra": "alarme",
     "animacao": [
      "c2c3",
      "d4c3",
      "b1c3"
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/8/4P3/2N5/PP3PPP/R1BQKBNR b KQkq - 0 1",
     "texto": "Em troca do peão, as peças brancas saem rápido, e as colunas c e d ficam abertas para as torres brancas.",
     "setas": [
      {
       "de": "g1",
       "para": "f3",
       "cor": "verde"
      },
      {
       "de": "d1",
       "para": "d7",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 1",
     "texto": "A **Armadilha Siberiana**: as brancas atacaram o cavalo preto com h3. Mas há um lance que ganha a partida...",
     "setas": [
      {
       "de": "h3",
       "para": "g4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 1",
     "texto": "Sua vez: ache o lance das pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "c6d4",
      "acerto": "O cavalo preto ataca a dama branca, e se o peão pega em g4, vem a dama preta em h2: mate!"
     }
    },
    {
     "fen": "rnbqkb1r/pp2pp1p/3p2p1/1B6/3NP1n1/2N1B3/PPP2PPP/R2QK2R b KQkq - 0 1",
     "texto": "No Dragão, cuidado com ...Cg4 cedo: o bispo branco dá xeque em b5, e depois do bloqueio a dama branca captura o cavalo preto.",
     "animacao": [
      "c8d7",
      "d1g4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: um gambito dá tempo e colunas abertas; e nas armadilhas, o segredo é ver os xeques e as ameaças de mate.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Smith-Morra e armadilhas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq - 0 1",
      "pergunta": "Recupere o peão: pegue em c3 com o cavalo branco",
      "solucao": [
       "b1c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pp2pp1p/3p2p1/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "f1b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pp2pppp/5n2/4p3/2B5/2N5/PP3PPP/R1BQK1NR w KQkq - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "c4f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/pp1p1ppp/4p3/4P3/1b1Nn3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "d1g4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No Smith-Morra, as brancas dão um peão para…",
      "opcoes": [
       "Ganhar tempo e abrir colunas para as torres",
       "Trocar as damas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pp2pppp/2n2n2/4p3/2B5/2N2N2/PP3PPP/R1BQK2R w KQkq - 0 1",
     "pergunta": "Troque as damas com xeque",
     "solucao": [
      "d1d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/pp2pppp/3p1n2/8/2B1P3/2N5/PP3PPP/R1BQK1NR w KQkq - 0 1",
     "pergunta": "Avance o peão branco para e5 e ataque o cavalo preto",
     "solucao": [
      "e4e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Armadilha Siberiana, o cavalo preto em d4 ameaça…",
     "opcoes": [
      "A dama branca, e o mate em h2",
      "Só um peão"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Gambito Smith-Morra: 1.e4 c5 2.d4 cxd4 3…",
     "opcoes": [
      "c3",
      "Cf3",
      "Dxd4"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "Siciliana Alapin: 2.c3",
   "icone": "🧱",
   "ilustra": "muro",
   "objetivo": "Conhecer a Alapin (2.c3), um jeito simples de jogar contra a Siciliana: as brancas preparam d4 para ter dois peões no centro.",
   "atividade": "Partidas com 1.e4 c5 2.c3. As brancas tentam montar o centro com d4; as pretas escolhem 2...d5 ou 2...Cf6.",
   "abertura": "Uma arma simples contra a Siciliana: a Alapin!",
   "teoria": [
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "A **Alapin**: 2.c3. As brancas preparam d4. Se as pretas trocam, as brancas recapturam com o peão e ficam com dois peões no centro.",
     "pose": "apresentando",
     "ilustra": "muro",
     "animacao": [
      "c2c3"
     ],
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "Resposta 1: 2...d5. As pretas atacam e4 na hora; depois da troca, a dama preta recaptura em d5.",
     "animacao": [
      "d7d5",
      "e4d5",
      "d8d5",
      "d2d4"
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "Resposta 2: 2...Cf6. O cavalo preto ataca e4. As brancas avançam o peão e o cavalo preto vai para d5.",
     "animacao": [
      "g8f6",
      "e4e5",
      "f6d5",
      "d2d4",
      "c5d4",
      "c3d4"
     ]
    },
    {
     "fen": "rnbqkb1r/pp1ppppp/8/3nP3/3P4/8/PP3PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "Agora as brancas têm dois peões no centro, d4 e e5, e as pretas atacam esses peões com as peças.",
     "destaques": [
      {
       "casas": [
        "d4",
        "e5"
       ],
       "cor": "amarelo"
      }
     ],
     "setas": [
      {
       "de": "b8",
       "para": "c6",
       "cor": "vermelho"
      },
      {
       "de": "d7",
       "para": "d6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnb1kbnr/pp2pppp/8/2pq4/3P4/2P5/PP3PPP/RNBQKBNR b KQkq d3 0 1",
     "texto": "Sua vez: desenvolva o cavalo preto atacando o peão branco de d4!",
     "pose": "curioso",
     "interativo": {
      "lance": "b8c6",
      "acerto": "Pressão em d4!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Alapin, c3 prepara d4. As pretas respondem com ...d5 ou ...Cf6, atacando o centro.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Alapin",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnb1kbnr/pp2pppp/8/2pq4/8/2P5/PP1P1PPP/RNBQKBNR w KQkq - 0 1",
      "pergunta": "Avance o peão branco para d4",
      "solucao": [
       "d2d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pp1ppppp/5n2/2p1P3/8/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Fuja com o cavalo preto para d5",
      "solucao": [
       "f6d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Alapin, para que serve 2.c3?",
      "opcoes": [
       "Preparar d4 e ter dois peões no centro",
       "Atacar o rei preto"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pp2pppp/8/2pp4/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq d6 0 1",
      "pergunta": "Capture o peão preto de d5",
      "solucao": [
       "e4d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Siciliana Alapin",
       "Francesa",
       "Gambito da Dama"
      ],
      "correta": 0,
      "fen": "rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pp2pppp/8/2pP4/8/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 1",
     "pergunta": "Capture o peão branco de d5 com a dama preta",
     "solucao": [
      "d8d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR w KQkq - 0 1",
     "pergunta": "Avance o peão branco para d4",
     "solucao": [
      "d2d4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Alapin, se as pretas trocam em d4, as brancas recapturam com…",
     "opcoes": [
      "O peão de c3",
      "O rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra 2.c3, uma boa resposta das pretas é…",
     "opcoes": [
      "2...d5",
      "2...h5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "A Defesa Francesa",
   "icone": "🇫🇷",
   "ilustra": "muro",
   "objetivo": "Conhecer a Francesa (1.e4 e6 2.d4 d5): a corrente de peões, o ataque à base da corrente com ...c5 e o bispo preto de c8, que fica preso.",
   "atividade": "Partidas com 1.e4 e6 2.d4 d5. Depois de cada partida, os dois apontam a corrente de peões e a base dela.",
   "abertura": "Uma defesa sólida como um muro: a Francesa!",
   "teoria": [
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
     "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "Mais pressão em d4: o cavalo preto e a dama preta em b6. As brancas defendem com c3 e o cavalo branco.",
     "animacao": [
      "d8b6"
     ],
     "setas": [
      {
       "de": "c6",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "c5",
       "para": "d4",
       "cor": "vermelho"
      }
     ]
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
     "fen": "r1b1kbnr/pp3ppp/1qn1p3/3pP3/3P4/3B1N2/PP3PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Uma armadilha: se o cavalo preto pega o peão de d4, o bispo branco dá xeque em b5 e descobre a dama branca contra a dama preta.",
     "animacao": [
      "c6d4",
      "f3d4",
      "b6d4",
      "d3b5"
     ],
     "setas": [
      {
       "de": "d1",
       "para": "d4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Francesa, ataque a base da corrente (d4) com ...c5, e cuide do bispo de c8.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Francesa",
    "itens": [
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
      "fen": "r3kbnr/pp1b1ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQ1RK1 w kq - 0 1",
      "pergunta": "Desenvolva o cavalo branco de b1 para c3, sem pegar nada",
      "solucao": [
       "b1c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/pp2nppp/4p3/2ppP3/3P4/P1P5/2P2PPP/R1BQKBNR w KQkq - 0 1",
      "pergunta": "Ataque o peão preto de g7 com a dama branca",
      "solucao": [
       "d1g4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Francesa, qual bispo preto costuma ficar preso atrás dos peões?",
      "opcoes": [
       "O de c8",
       "O de f8"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "tipo": "autoral",
     "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Desenvolva o cavalo preto atacando o peão branco de d4",
     "solucao": [
      "b8c6"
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
    }
   ]
  },
  {
   "id": "7-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "A Caro-Kann",
   "icone": "🏔️",
   "ilustra": "escudo",
   "objetivo": "Conhecer a Caro-Kann (1.e4 c6 2.d4 d5): como a Francesa, mas o bispo preto de c8 sai antes de ...e6. E duas armadilhas famosas.",
   "atividade": "Partidas com 1.e4 c6. Com as pretas, o objetivo é tirar o bispo de c8 (para f5 ou g4) antes de jogar ...e6.",
   "abertura": "A Caro-Kann: a defesa dos jogadores pacientes!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A **Caro-Kann**: 1.e4 c6 e depois 2...d5. O peão preto de c6 defende d5.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "animacao": [
      "e2e4",
      "c7c6",
      "d2d4",
      "d7d5"
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "A vantagem sobre a Francesa: o bispo preto de c8 tem caminho livre, porque o peão de e7 ainda não saiu.",
     "destaques": [
      {
       "casas": [
        "f5",
        "g4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 1",
     "texto": "Sua vez: leve o bispo preto até f5, atacando o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "c8f5",
      "acerto": "O bispo saiu antes de ...e6. É a Caro-Kann clássica!"
     }
    },
    {
     "fen": "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 0 1",
     "texto": "Uma armadilha famosa: o cavalo preto de d7 tapou o peão de e7, e a dama branca está na coluna e. Um cavalo branco dá mate!",
     "animacao": [
      "e4d6"
     ]
    },
    {
     "fen": "r1bqkb1r/pp1n1ppp/2p1pn2/6N1/2BP4/8/PPP1QPPP/R1B1K1NR b KQkq - 0 1",
     "texto": "Outra: o cavalo branco em g5 mira f7 e e6. Se as pretas jogam ...h6 sem cuidado, vem o sacrifício em f7.",
     "setas": [
      {
       "de": "g5",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "e2",
       "para": "e6",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Caro-Kann, primeiro o bispo de c8 sai, depois ...e6. E cuidado com a coluna e quando o rei ainda está no centro.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Caro-Kann",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 1",
      "pergunta": "Avance o peão preto para d5",
      "solucao": [
       "d7d5"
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
      "tipo": "autoral",
      "fen": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Leve o bispo preto até f5 antes de jogar ...e6",
      "solucao": [
       "c8f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Caro-Kann, as pretas tiram o bispo de c8 antes de ...e6 porque…",
      "opcoes": [
       "Depois de ...e6 o bispo ficaria preso",
       "O bispo de c8 não tem valor"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Caro-Kann",
       "Francesa",
       "Escandinava"
      ],
      "correta": 0,
      "fen": "rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq d6 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pp1nppp1/2p2n1p/8/3PN3/5N2/PPP1QPPP/R1B1KB1R w KQkq - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "e4d6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 0 1",
     "pergunta": "Ataque o bispo preto com o cavalo branco, levando-o para g3",
     "solucao": [
      "e4g3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A Caro-Kann começa com…",
     "opcoes": [
      "1.e4 c6",
      "1.e4 e6",
      "1.d4 c6"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Na armadilha do mate em d6, o que tapava o rei preto?",
     "opcoes": [
      "O cavalo preto de d7, que fechou a saída",
      "A dama preta"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "A Escandinava",
   "icone": "🛶",
   "ilustra": "corre",
   "objetivo": "Conhecer a Escandinava (1.e4 d5): as pretas atacam e4 no primeiro lance, a dama preta sai cedo e as brancas ganham tempo atacando a dama.",
   "atividade": "Partidas com 1.e4 d5. Com as brancas, o objetivo é atacar a dama preta enquanto desenvolve; com as pretas, levar a dama para um lugar seguro (a5 ou d6) e desenvolver.",
   "abertura": "Uma abertura que ataca no primeiro lance: a Escandinava!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "A **Escandinava**: 1.e4 d5. As pretas atacam o peão de e4 logo no primeiro lance.",
     "pose": "apresentando",
     "ilustra": "corre",
     "animacao": [
      "e2e4",
      "d7d5"
     ],
     "setas": [
      {
       "de": "d5",
       "para": "e4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "As brancas capturam, e a dama preta recaptura. A dama preta saiu cedo... e vai ser atacada.",
     "animacao": [
      "e4d5",
      "d8d5"
     ]
    },
    {
     "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "Sua vez: desenvolva o cavalo branco atacando a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "b1c3",
      "acerto": "Desenvolvimento com ganho de tempo!"
     }
    },
    {
     "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 0 1",
     "texto": "A dama preta vai para a5, d6 ou d8. Em a5, ela crava o cavalo branco de c3.",
     "destaques": [
      {
       "casas": [
        "a5",
        "d6",
        "d8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "Outro jeito: 2...Cf6. As pretas recapturam o peão depois com o cavalo, sem tirar a dama.",
     "animacao": [
      "e4d5",
      "g8f6",
      "d2d4",
      "f6d5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: na Escandinava, as brancas ganham tempo atacando a dama; as pretas precisam desenvolver rápido.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "A Escandinava",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Depois de 1.e4 d5, o que as brancas jogam quase sempre?",
      "opcoes": [
       "2.exd5, capturando o peão",
       "2.h4"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Capture o peão branco de d5 com a dama preta",
      "solucao": [
       "d8d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 0 1",
      "pergunta": "Leve o bispo preto até f5",
      "solucao": [
       "c8f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Escandinava, por que as brancas ganham tempo?",
      "opcoes": [
       "Porque desenvolvem as peças atacando a dama preta",
       "Porque têm mais peões"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Escandinava",
       "Siciliana",
       "Italiana"
      ],
      "correta": 0,
      "fen": "rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rn2kb1r/ppp2ppp/4pn2/q4b2/2BP4/2N2N2/PPP2PPP/R1BQK2R w KQkq - 0 1",
     "pergunta": "Desenvolva o bispo branco de c1 para d2, defendendo o cavalo cravado",
     "solucao": [
      "c1d2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A Escandinava começa com…",
     "opcoes": [
      "1.e4 d5",
      "1.d4 d5",
      "1.e4 e5"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR b KQkq d3 0 1",
     "pergunta": "Capture o peão branco de d5 com o cavalo preto",
     "solucao": [
      "f6d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Escandinava, para onde a dama preta costuma ir depois de 3.Cc3?",
     "opcoes": [
      "a5, d6 ou d8",
      "h1"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão do 3º bimestre: contra 1.e4",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar a Siciliana (aberta, Smith-Morra e Alapin), a Francesa, a Caro-Kann e a Escandinava.",
   "atividade": "Torneio relâmpago temático: as pretas sorteiam a defesa (Siciliana, Francesa, Caro-Kann ou Escandinava) e a partida começa nela.",
   "abertura": "Revisão das defesas contra 1.e4 e torneio!",
   "teoria": [
    {
     "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
     "texto": "Contra 1.e4, as pretas têm várias defesas: 1...c5, 1...e6, 1...c6, 1...d5.",
     "pose": "apresentando",
     "setas": [
      {
       "de": "c7",
       "para": "c5",
       "cor": "azul"
      },
      {
       "de": "e7",
       "para": "e6",
       "cor": "azul"
      },
      {
       "de": "c7",
       "para": "c6",
       "cor": "azul"
      },
      {
       "de": "d7",
       "para": "d5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "**Aula 17, A Defesa Siciliana:** Diferente de 1...e5, a posição não fica simétrica: as pretas jogam pela ala da dama e as brancas pela ala do rei.",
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
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 1",
     "texto": "**Aula 18, Siciliana aberta: Najdorf e Dragão:** Agora as pretas escolhem. A **Najdorf** (5...a6) prepara ...e5 e ...b5. Era a preferida de Fischer e de Kasparov.",
     "setas": [
      {
       "de": "a7",
       "para": "a6",
       "cor": "amarelo"
      },
      {
       "de": "e7",
       "para": "e5",
       "cor": "azul"
      },
      {
       "de": "b7",
       "para": "b5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "**Aula 19, Siciliana: o Gambito Smith-Morra e as armadilhas:** O **Gambito Smith-Morra**: as brancas dão o peão de c3 para abrir linhas e desenvolver rápido.",
     "animacao": [
      "c2c3",
      "d4c3",
      "b1c3"
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "**Aula 20, Siciliana Alapin: 2.c3:** A **Alapin**: 2.c3. As brancas preparam d4. Se as pretas trocam, as brancas recapturam com o peão e ficam com dois peões no centro.",
     "animacao": [
      "c2c3"
     ],
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Aula 21, A Defesa Francesa:** Se as brancas avançam o peão para e5, forma-se uma **corrente de peões**: d4 defende e5.",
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
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Aula 22, A Caro-Kann:** A vantagem sobre a Francesa: o bispo preto de c8 tem caminho livre, porque o peão de e7 ainda não saiu.",
     "destaques": [
      {
       "casas": [
        "f5",
        "g4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 1",
     "texto": "**Aula 23, A Escandinava:** As brancas capturam, e a dama preta recaptura. A dama preta saiu cedo... e vai ser atacada.",
     "animacao": [
      "e4d5",
      "d8d5"
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 1",
     "texto": "A **Siciliana**: o peão c troca pelo peão d e a coluna c fica para a torre preta.",
     "destaques": [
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
     "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "A **Francesa**: a corrente de peões. Ataque a base com ...c5.",
     "setas": [
      {
       "de": "c7",
       "para": "c5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 1",
     "texto": "A **Caro-Kann**: o bispo de c8 sai antes de ...e6.",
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
     "fen": "inicial",
     "texto": "A **Escandinava**: a dama preta sai cedo e as brancas ganham tempo. Agora, o torneio!",
     "pose": "aprovando",
     "ilustra": "trofeu"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Francesa",
       "Caro-Kann",
       "Siciliana"
      ],
      "correta": 1,
      "fen": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e4d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pp2pp1p/3p2p1/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "f1b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Escandinava",
       "Siciliana",
       "Francesa"
      ],
      "correta": 2,
      "fen": "rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/pp1p1ppp/4p3/4P3/1b1Nn3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "d1g4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/pp2pppp/5n2/4p3/2B5/2N5/PP3PPP/R1BQK1NR w KQkq - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "c4f7"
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
     "pergunta": "1.e4 c5 2.c3 é a…",
     "opcoes": [
      "Siciliana Alapin",
      "Defesa Francesa"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Na Francesa, a base da corrente branca é o peão de…",
     "opcoes": [
      "d4",
      "e5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "1.d4 e o Gambito da Dama",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Conhecer 1.d4 e o Gambito da Dama (1.d4 d5 2.c4): as brancas oferecem o peão de c4 para tirar o peão preto do centro.",
   "atividade": "Partidas começando em 1.d4 d5 2.c4. As pretas escolhem: aceitar (2...dxc4) ou recusar (2...e6 ou 2...c6).",
   "abertura": "Hoje a gente muda de família: as aberturas fechadas, com 1.d4!",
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
     "texto": "Resumo: 1.d4 d5 2.c4. As pretas aceitam, recusam com ...e6 ou jogam a Eslava com ...c6.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O Gambito da Dama",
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
      "tipo": "multipla",
      "pergunta": "No Gambito da Dama, o peão de c4 ataca…",
      "opcoes": [
       "O peão preto de d5",
       "O rei preto"
      ],
      "correta": 0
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
      "tipo": "multipla",
      "pergunta": "O Gambito da Dama é uma abertura…",
      "opcoes": [
       "Fechada",
       "Aberta"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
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
     "tipo": "autoral",
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Capture o peão branco de c4",
     "solucao": [
      "d5c4"
     ]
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
     "tipo": "multipla",
     "pergunta": "O Gambito da Dama é \"falso\" porque…",
     "opcoes": [
      "As brancas recuperam o peão com facilidade",
      "Ninguém perde peão nenhum"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "Gambito da Dama Aceito",
   "icone": "🎁",
   "ilustra": "presente",
   "objetivo": "Saber jogar o Gambito da Dama Aceito: as brancas recuperam o peão com o bispo, e as pretas não devem tentar segurá-lo com ...b5.",
   "atividade": "Partidas começando em 1.d4 d5 2.c4 dxc4. As brancas tentam recuperar o peão; se as pretas segurarem com ...b5, procurem a armadilha da aula.",
   "abertura": "As pretas aceitaram o presente. E agora?",
   "teoria": [
    {
     "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "O **Gambito da Dama Aceito**: as pretas pegam o peão. As brancas jogam e3 ou e4 e o bispo branco recupera o peão.",
     "pose": "apresentando",
     "ilustra": "presente",
     "setas": [
      {
       "de": "e2",
       "para": "e3",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "O jeito tranquilo: e3, o bispo branco recupera em c4, e as duas partes desenvolvem.",
     "animacao": [
      "e2e3",
      "g8f6",
      "f1c4",
      "e7e6",
      "g1f3",
      "c7c5",
      "e1g1"
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/4P3/PP3PPP/RNBQKBNR b KQkq - 0 1",
     "texto": "Cuidado com a ganância: as pretas defendem o peão com ...b5, as brancas atacam com a4...",
     "animacao": [
      "b7b5",
      "a2a4",
      "c7c6",
      "a4b5",
      "c6b5"
     ]
    },
    {
     "fen": "rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "...e a dama branca aparece em f3, atacando a torre preta de a8 pela diagonal longa! A torre preta está perdida.",
     "animacao": [
      "d1f3"
     ],
     "setas": [
      {
       "de": "f3",
       "para": "a8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkb1r/ppp1pppp/5n2/8/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq - 0 1",
     "texto": "Sua vez: recupere o peão: capture em c4 com o bispo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "f1c4",
      "acerto": "Peão recuperado e bispo desenvolvido!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no Gambito Aceito, as brancas recuperam o peão; as pretas não devem segurar o peão com ...b5.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O Gambito Aceito",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/2p1pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 1",
      "pergunta": "Ache o lance forte das brancas",
      "solucao": [
       "a1a8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp1pppp/8/3nP3/2pP4/8/PP3PPP/RNBQKBNR w KQkq - 0 1",
      "pergunta": "Capture o peão preto de c4 com o bispo branco",
      "solucao": [
       "f1c4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/p1p1pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq b6 0 1",
      "pergunta": "Ataque o peão preto de b5 com o peão branco de a",
      "solucao": [
       "a2a4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No Gambito da Dama Aceito, segurar o peão de c4 com ...b5…",
      "opcoes": [
       "É perigoso: a diagonal longa e a torre de a8 ficam fracas",
       "É sempre bom"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Com que peça as brancas costumam recuperar o peão de c4?",
      "opcoes": [
       "O bispo de f1",
       "O rei"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/p3pppp/8/1p6/2pPP3/8/1P3PPP/RNBQKBNR w KQkq - 0 1",
     "pergunta": "Desenvolva o cavalo branco de b1 para c3, atacando o peão preto de b5",
     "solucao": [
      "b1c3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Capture o peão preto de c4 com o bispo branco",
     "solucao": [
      "f1c4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Gambito da Dama Aceito",
      "Gambito da Dama Recusado"
     ],
     "correta": 0,
     "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "No Gambito Aceito, a dama branca em f3 atacou…",
     "opcoes": [
      "A torre preta de a8",
      "O rei preto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Gambito da Dama Recusado e a armadilha do Elefante",
   "icone": "🐘",
   "ilustra": "alarme",
   "objetivo": "Conhecer o Gambito da Dama Recusado (2...e6), a cravada do bispo branco em g5 e a armadilha do Elefante, em que a \"cravada\" é falsa.",
   "atividade": "Partidas começando no Gambito Recusado (1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Bg5). Quem armar a armadilha do Elefante mostra para a turma.",
   "abertura": "Hoje: um gambito recusado... e um elefante que esmaga quem não presta atenção!",
   "teoria": [
    {
     "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "O **Gambito da Dama Recusado**: 2...e6. As pretas mantêm o peão de d5, firme.",
     "pose": "apresentando",
     "destaques": [
      {
       "casas": [
        "e6",
        "d5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "Os lances principais: Cc3, Cf6 e o bispo branco em g5, que crava o cavalo preto que defende d5.",
     "animacao": [
      "b1c3",
      "g8f6",
      "c1g5"
     ]
    },
    {
     "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 0 1",
     "texto": "O bispo branco ataca o cavalo preto de f6. Se o cavalo sai, a dama preta fica exposta: é uma cravada.",
     "setas": [
      {
       "de": "g5",
       "para": "f6",
       "cor": "vermelho"
      },
      {
       "de": "f6",
       "para": "d8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 1",
     "texto": "A **armadilha do Elefante**: o cavalo branco pegou o peão de d5, achando que o cavalo preto estava cravado. Mas...",
     "pose": "atencao",
     "ilustra": "alarme"
    },
    {
     "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 1",
     "texto": "Sua vez: capture o cavalo branco de d5 com o cavalo preto, mesmo \"cravado\"!",
     "pose": "curioso",
     "interativo": {
      "lance": "f6d5",
      "acerto": "Se o bispo branco pega a dama, vem ...Bb4+ e as pretas recuperam a dama com uma peça a mais!"
     }
    },
    {
     "fen": "r1bqkb1r/pppn1ppp/8/3n2B1/3P4/8/PP2PPPP/R2QKBNR w KQkq - 0 1",
     "texto": "Olhe: o bispo branco pega a dama, o bispo preto dá xeque, e no fim as pretas ficam com uma peça a mais.",
     "animacao": [
      "g5d8",
      "f8b4",
      "d1d2",
      "b4d2",
      "e1d2",
      "e8d8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no Gambito Recusado, o peão de d5 fica firme. E uma cravada só vale se a peça de trás vale mais e não há um contragolpe!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O Gambito Recusado",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 1",
      "pergunta": "Dê o xeque do bispo preto que recupera a dama",
      "solucao": [
       "f8b4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 1",
      "pergunta": "Leve o bispo branco até g5, cravando o cavalo preto",
      "solucao": [
       "c1g5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No Gambito Recusado, as pretas jogam 2…",
      "opcoes": [
       "...e6",
       "...dxc4"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "r1bq1rk1/pp1nbppp/2p1pn2/6B1/2pP4/2NBPN2/PP3PPP/2RQK2R w K - 0 1",
      "pergunta": "Recupere o peão: pegue em c4 com o bispo branco",
      "solucao": [
       "d3c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na armadilha do Elefante, as pretas ficam com…",
      "opcoes": [
       "Uma peça a mais",
       "Um peão a menos"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqk2r/pppnbppp/5n2/3N2B1/3P4/4P3/PP3PPP/R2QKBNR b KQkq - 0 1",
     "pergunta": "Ache o lance das pretas que ganha uma peça",
     "solucao": [
      "f6d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbq1rk1/ppp1bpp1/4pn1p/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 1",
     "pergunta": "Recue o bispo branco para h4, mantendo a cravada",
     "solucao": [
      "g5h4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Gambito da Dama Recusado",
      "Gambito da Dama Aceito"
     ],
     "correta": 0,
     "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "No Gambito Recusado, o bispo branco em g5 crava…",
     "opcoes": [
      "O cavalo preto de f6 contra a dama preta",
      "O rei preto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Eslava e Contragambito Albin",
   "icone": "🧊",
   "ilustra": "raio",
   "objetivo": "Conhecer a Defesa Eslava (2...c6), sólida, e o Contragambito Albin (2...e5), arriscado, com a armadilha de Lasker e a promoção a cavalo.",
   "atividade": "Partidas começando em 1.d4 d5 2.c4: metade das mesas com a Eslava (2...c6), metade com o Albin (2...e5).",
   "abertura": "Uma defesa sólida e um contra-ataque maluco!",
   "teoria": [
    {
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "A **Eslava**: 2...c6. O peão de c6 defende d5, e o bispo preto de c8 continua livre, como na Caro-Kann.",
     "pose": "apresentando",
     "destaques": [
      {
       "casas": [
        "c6",
        "d5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "f5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "Os lances principais: as duas partes desenvolvem os cavalos, e as pretas às vezes pegam o peão de c4.",
     "animacao": [
      "g1f3",
      "g8f6",
      "b1c3",
      "d5c4",
      "a2a4",
      "c8f5"
     ]
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "O **Contragambito Albin**: 2...e5! As pretas dão um peão para atacar.",
     "setas": [
      {
       "de": "d4",
       "para": "e5",
       "cor": "vermelho"
      }
     ],
     "ilustra": "raio"
    },
    {
     "fen": "rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "A **armadilha de Lasker**: o peão preto avança, e se as brancas não tomam cuidado...",
     "animacao": [
      "d4e5",
      "d5d4",
      "e2e3",
      "f8b4",
      "c1d2",
      "d4e3",
      "d2b4",
      "e3f2",
      "e1e2"
     ]
    },
    {
     "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2KpPP/RN1Q1BNR b kq - 0 1",
     "texto": "Sua vez: promova o peão preto capturando o cavalo branco... a **cavalo**, com xeque!",
     "pose": "curioso",
     "interativo": {
      "lance": "f2g1n",
      "acerto": "Promoção a cavalo com xeque! Se fosse dama, não seria xeque e as brancas teriam tempo."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: a Eslava é sólida; o Albin é arriscado. E às vezes o melhor é promover a cavalo!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Eslava e Albin",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/4p3/PP3PPP/RN1QKBNR b KQkq - 0 1",
      "pergunta": "Ache o lance forte das pretas",
      "solucao": [
       "e3f2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 1",
      "pergunta": "Avance o peão branco de a para impedir ...b5",
      "solucao": [
       "a2a4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na Eslava, o peão de c6 defende…",
      "opcoes": [
       "O peão de d5",
       "O rei preto"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp2ppp/8/3pP3/2P5/8/PP2PPPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Avance o peão preto para d4",
      "solucao": [
       "d5d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na armadilha de Lasker, as pretas promovem a…",
      "opcoes": [
       "Cavalo",
       "Dama"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/ppp2ppp/8/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Defenda o peão preto de d4 com o cavalo preto",
     "solucao": [
      "b8c6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é esta abertura?",
     "opcoes": [
      "Defesa Eslava",
      "Contragambito Albin"
     ],
     "correta": 1,
     "fen": "rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq a3 0 1",
     "pergunta": "Leve o bispo preto até f5",
     "solucao": [
      "c8f5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O Albin é um gambito das…",
     "opcoes": [
      "Pretas",
      "Brancas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "7-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "O Sistema Londres e as armadilhas com 1.d4",
   "icone": "🎡",
   "ilustra": "predio",
   "objetivo": "Conhecer o Sistema Londres, um plano fácil com 1.d4 e o bispo em f4, e as armadilhas Englund e Budapeste.",
   "atividade": "Partidas com o Londres: as brancas montam d4, Bf4, e3, Cf3, Bd3, c3, Cbd2 e roque, sem importar o que as pretas façam. Depois, conferem se conseguiram.",
   "abertura": "Um plano que funciona contra quase tudo: o Sistema Londres!",
   "teoria": [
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
     "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 0 1",
     "texto": "A **armadilha Englund** (1.d4 e5): se as brancas fazem lances descuidados, a dama preta come peões e o bispo preto crava.",
     "animacao": [
      "f8b4",
      "d1d2",
      "b4c3",
      "d2c3",
      "b2c1"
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
     "texto": "Resumo: o Londres é um plano simples e sólido. E contra gambitos estranhos, desenvolva com calma e cuide do rei!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Londres e armadilhas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
      "pergunta": "Jogue o lance do Sistema Londres: o bispo branco para f4",
      "solucao": [
       "c1f4"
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
      "tipo": "multipla",
      "pergunta": "No Sistema Londres, por que o bispo vai para f4 antes de e3?",
      "opcoes": [
       "Para não ficar preso atrás do peão de e3",
       "Para dar mate"
      ],
      "correta": 0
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
     "fen": "r1bqk2r/pp3ppp/2nbpn2/2pp4/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R w KQkq - 0 1",
     "pergunta": "Recue o bispo branco para g3, sem trocar",
     "solucao": [
      "f4g3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A pirâmide de peões do Londres fica em…",
     "opcoes": [
      "c3, d4 e e3",
      "a4, b4 e c4"
     ],
     "correta": 0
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
   "id": "7-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Festival de armadilhas",
   "icone": "🎪",
   "ilustra": "festa",
   "objetivo": "Revisar as armadilhas do ano: Légal, o cavalo em d4, a Petrov, a Arca de Noé, a Siberiana, a Caro-Kann, o Elefante, Lasker e Budapeste.",
   "atividade": "Gincana: cada dupla recebe uma armadilha sorteada e precisa montá-la no tabuleiro, jogando os lances desde o começo, e mostrar para a turma.",
   "abertura": "Hoje é festa: todas as armadilhas do ano!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Uma armadilha boa tem uma **isca** (um peão, uma peça \"cravada\") e um **golpe** escondido.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 1",
     "texto": "Légal: a isca é a dama branca. Se o bispo preto pega, vem o mate.",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "c3",
       "para": "d5",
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
     "texto": "A regra de ouro: antes de pegar algo de graça, pergunte **por que** o adversário deixou.",
     "pose": "pensativo",
     "ilustra": "lupa"
    },
    {
     "fen": "inicial",
     "texto": "Agora, a gincana das armadilhas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Armadilhas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1b1kbnr/pppp1Npp/8/8/2BnP3/8/PPPP1PqP/RNBQKR2 b Qkq - 0 1",
      "pergunta": "Ache o xeque forte da dama preta",
      "solucao": [
       "g2e4"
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
      "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 1",
      "pergunta": "Ache o lance das pretas que começa a prender o bispo branco",
      "solucao": [
       "c7c5"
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
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c4f7",
      "e8e7",
      "c3d5"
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
   "id": "7-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano e o seu repertório",
   "icone": "📒",
   "ilustra": "mapa",
   "objetivo": "Revisar as aberturas do ano e montar um repertório pessoal: uma abertura com as brancas, uma defesa contra 1.e4 e uma contra 1.d4.",
   "atividade": "Cada aluno escreve o seu repertório numa ficha (brancas, contra 1.e4, contra 1.d4) e joga duas partidas usando-o: uma de brancas e uma de pretas.",
   "abertura": "Um ano de aberturas! Hoje cada um escolhe as suas.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Um **repertório** é a lista das aberturas que você joga. Basta começar com três escolhas.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "**Aula 3, Os três princípios da abertura:** Princípio 2: **desenvolva** as peças. Primeiro os cavalos, depois os bispos, cada um uma vez só.",
     "animacao": [
      "g1f3",
      "b8c6",
      "f1c4",
      "f8c5"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "**Aula 10, Giuoco Piano: c3 e d4:** O **Giuoco Piano**: os dois bispos miram f7 e f2. O plano das brancas: c3 e depois d4, um centro de peões.",
     "setas": [
      {
       "de": "c2",
       "para": "c3",
       "cor": "amarelo"
      },
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "**Aula 14, A Espanhola (Ruy López):** A **Espanhola**, ou Ruy López (um padre espanhol de 1561): 3.Bb5.",
     "animacao": [
      "f1b5"
     ]
    },
    {
     "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 0 1",
     "texto": "**Aula 18, Siciliana aberta: Najdorf e Dragão:** Agora as pretas escolhem. A **Najdorf** (5...a6) prepara ...e5 e ...b5. Era a preferida de Fischer e de Kasparov.",
     "setas": [
      {
       "de": "a7",
       "para": "a6",
       "cor": "amarelo"
      },
      {
       "de": "e7",
       "para": "e5",
       "cor": "azul"
      },
      {
       "de": "b7",
       "para": "b5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "**Aula 26, Gambito da Dama Aceito:** O **Gambito da Dama Aceito**: as pretas pegam o peão. As brancas jogam e3 ou e4 e o bispo branco recupera o peão.",
     "setas": [
      {
       "de": "e2",
       "para": "e3",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 0 1",
     "texto": "**Aula 29, O Sistema Londres e as armadilhas com 1.d4:** O plano é sempre o mesmo: e3, Cf3, Bd3, c3, Cbd2 e roque. Uma \"pirâmide\" de peões em c3, d4 e e3.",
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
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "1) Com as brancas: por exemplo 1.e4 e a Italiana (Bc4), a Escocesa (d4) ou a Espanhola (Bb5).",
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ],
     "destaques": [
      {
       "casas": [
        "c4",
        "b5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
     "texto": "2) Com as pretas contra 1.e4: 1...e5, a Siciliana, a Francesa, a Caro-Kann ou a Escandinava.",
     "setas": [
      {
       "de": "e7",
       "para": "e5",
       "cor": "azul"
      },
      {
       "de": "c7",
       "para": "c5",
       "cor": "azul"
      },
      {
       "de": "e7",
       "para": "e6",
       "cor": "azul"
      },
      {
       "de": "c7",
       "para": "c6",
       "cor": "azul"
      },
      {
       "de": "d7",
       "para": "d5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1",
     "texto": "3) Com as pretas contra 1.d4: 1...d5 e, contra 2.c4, o Gambito Recusado (...e6) ou a Eslava (...c6).",
     "setas": [
      {
       "de": "d7",
       "para": "d5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Mais importante que decorar lances: entender os **princípios** (centro, desenvolvimento, roque) e as **ideias** de cada abertura.",
     "pose": "pensativo",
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
     "fen": "inicial",
     "texto": "Resumo: escolha poucas aberturas, entenda as ideias e jogue muitas partidas com elas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão do ano",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Italiana",
       "Espanhola",
       "Escocesa"
      ],
      "correta": 0,
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Siciliana",
       "Francesa",
       "Caro-Kann"
      ],
      "correta": 0,
      "fen": "r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é esta abertura?",
      "opcoes": [
       "Gambito da Dama Aceito",
       "Eslava",
       "Londres"
      ],
      "correta": 2,
      "fen": "rnbqkb1r/pppp1ppp/4pn2/8/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/8/2BPP3/5N2/PP1N1PPP/R2QK2R b KQkq - 0 1",
      "pergunta": "Avance o peão preto para d5 e ataque o centro",
      "solucao": [
       "d7d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
      "pergunta": "Ataque a corrente branca pela base: o peão preto para c5",
      "solucao": [
       "c7c5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Um bom repertório para começar tem…",
      "opcoes": [
       "Uma abertura de brancas, uma defesa contra 1.e4 e uma contra 1.d4",
       "Vinte aberturas decoradas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "inicial",
     "pergunta": "Jogue a Espanhola com as brancas: e4, Cf3 e Bb5 (eu respondo pelas pretas)",
     "solucao": [
      "e2e4",
      "e7e5",
      "g1f3",
      "b8c6",
      "f1b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 0 1",
     "pergunta": "Faça o roque grande com as brancas",
     "solucao": [
      "e1c1"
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
   "id": "7-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento: aberturas temáticas",
   "icone": "🏅",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o ano com um torneio em que cada rodada começa numa abertura estudada, colocando em prática os princípios e as ideias do ano.",
   "atividade": "Torneio temático (suíço ou todos contra todos): em cada rodada, a partida começa na abertura sorteada (Italiana, Espanhola, Siciliana, Francesa, Caro-Kann ou Gambito da Dama). Anotação obrigatória.",
   "abertura": "O grande torneio de aberturas do 7º ano!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje é o **torneio de encerramento**! Cada rodada começa numa abertura que a gente estudou.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 1",
     "texto": "**Aula 5, O ponto f7 e o mate do pastor:** O mate do pastor: o bispo branco e a dama branca miram f7 juntos.",
     "animacao": [
      "d1h5"
     ],
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
     "texto": "**Aula 12, Armadilhas da Italiana: Légal e o cavalo em d4:** O **mate de Légal** (1750): o bispo preto de g4 parece cravar o cavalo branco. Parece...",
     "setas": [
      {
       "de": "g4",
       "para": "d1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 1",
     "texto": "**Aula 20, Siciliana Alapin: 2.c3:** A **Alapin**: 2.c3. As brancas preparam d4. Se as pretas trocam, as brancas recapturam com o peão e ficam com dois peões no centro.",
     "animacao": [
      "c2c3"
     ],
     "setas": [
      {
       "de": "d2",
       "para": "d4",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 1",
     "texto": "**Aula 28, Eslava e Contragambito Albin:** A **Eslava**: 2...c6. O peão de c6 defende d5, e o bispo preto de c8 continua livre, como na Caro-Kann.",
     "destaques": [
      {
       "casas": [
        "c6",
        "d5"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "f5"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Regras: anote todos os lances, use o relógio e, no fim da partida, aperte a mão do adversário.",
     "pose": "atencao"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Na abertura, lembre: centro, desenvolvimento, roque... e cuidado com as armadilhas!",
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Depois da partida, os dois analisam juntos: onde a abertura acabou? Quem se desenvolveu melhor?",
     "pose": "pensativo",
     "ilustra": "lupa"
    },
    {
     "fen": "inicial",
     "texto": "Parabéns pelo ano! No 8º ano, a gente vai aprender os finais que todo enxadrista precisa saber.",
     "pose": "aprovando",
     "ilustra": "festa"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N4P/PPPP1PP1/R1BbK2R w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c4f7",
       "e8e7",
       "c3d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e4d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b KQkq - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e5d3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No torneio, a anotação dos lances…",
      "opcoes": [
       "É obrigatória",
       "É proibida"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pppp1ppp/2n5/4p3/2B1N3/5N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
     "pergunta": "Ache o garfo de peão das pretas",
     "solucao": [
      "d7d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 1",
     "pergunta": "Ache o lance das pretas que ganha uma peça",
     "solucao": [
      "f6d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rn1qkb1r/ppp2ppp/5n2/4p3/2B1P3/5Q2/PPP2PPP/RNB1K2R w KQkq - 0 1",
     "pergunta": "Ache o ataque duplo da dama branca",
     "solucao": [
      "f3b3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois do torneio, o melhor jeito de melhorar é…",
     "opcoes": [
      "Analisar as próprias partidas",
      "Esquecer as partidas"
     ],
     "correta": 0
    }
   ]
  }
 ]
};
