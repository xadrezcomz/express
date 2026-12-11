// Gerado por ferramentas/gera-aulas.js 4 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['4'] = {
 "serie": "4",
 "nome": "4º ano",
 "idade": "9 e 10 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano dos finais: mates básicos, peão passado, quadrado e promoção no 1º bimestre; oposição, casas-chave e zugzwang no 2º; finais de peões e rei ativo no 3º; peças contra peões e afogamento no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Revisão, mates básicos e o peão que vira dama",
  "Oposição, casas-chave e zugzwang",
  "Finais de peões e rei ativo",
  "Peças contra peões e afogamento"
 ],
 "aulas": [
  {
   "id": "4-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: as peças e as regras",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate e o afogamento.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances especiais quando aparecerem.",
   "abertura": "Bem-vindos ao 4º ano! Este é o ano dos finais, mas antes a gente relembra tudo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 4º ano, o ano dos **finais**! Antes, vamos relembrar tudo do começo.",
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
     "texto": "Neste ano a gente aprende a **ganhar os finais**: transformar um peão em dama e dar mate sem afogar. Resumo de hoje: cada peça tem o seu movimento, o rei nunca fica em xeque e o objetivo é o xeque-mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "casa",
      "fen": "1k6/8/8/8/3N4/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "e2",
       "f3",
       "c2",
       "b3",
       "e6",
       "f5",
       "c6",
       "b5"
      ],
      "origem": "d4"
     },
     {
      "tipo": "casa",
      "fen": "8/1k6/8/2R5/8/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde a torre branca pode ir",
      "resposta": [
       "d5",
       "e5",
       "f5",
       "g5",
       "h5",
       "b5",
       "a5",
       "c4",
       "c3",
       "c2",
       "c1",
       "c6",
       "c7",
       "c8"
      ],
      "origem": "c5"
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
      "fen": "7k/5Q2/8/8/8/8/8/7K b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "8/4Q3/8/8/8/2K5/8/2k5 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e7e1"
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
      "fen": "k2R4/8/1K6/8/8/8/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/k1K5/8/8/8/3Q4/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d3a3"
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
     "fen": "7k/8/6K1/8/3Q4/8/8/8 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "g2g8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que acontece quando o peão chega à última fileira?",
     "opcoes": [
      "Vira dama, torre, bispo ou cavalo",
      "Volta para o começo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Mate com dama: a técnica da caixa",
   "icone": "📦",
   "ilustra": "castelo",
   "objetivo": "Dar mate com rei e dama contra rei, apertando a caixa sem afogar.",
   "atividade": "Treino em duplas: um aluno tem rei e dama, o outro só o rei. Quem tem a dama precisa dar mate em até 10 lances. Depois troca.",
   "abertura": "Rei e dama contra rei sozinho: vamos aprender a ganhar sempre, sem afogar!",
   "teoria": [
    {
     "fen": "8/8/8/4k3/8/3Q4/8/K7 w - - 0 1",
     "texto": "A dama branca fica a um **pulo de cavalo** do rei preto. Assim ele fica preso numa **caixa**.",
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
     "fen": "8/8/8/4k3/8/3Q4/8/K7 w - - 0 1",
     "texto": "O rei preto não pode passar pela coluna d nem pela 3ª fileira. A caixa vai encolhendo a cada lance.",
     "setas": [
      {
       "de": "d3",
       "para": "d8",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "d1",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "a3",
       "cor": "verde"
      },
      {
       "de": "d3",
       "para": "h3",
       "cor": "verde"
      },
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
     "fen": "8/7k/5Q2/8/8/8/8/2K5 w - - 0 1",
     "texto": "Com o rei preto na beira, a dama para e o **rei branco vem ajudar**.",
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
     "fen": "inicial",
     "texto": "Resumo: caixa com a dama, rei branco vem ajudar, e antes de cada lance pergunte: **ele ainda tem lance?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate com dama",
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
      "tipo": "multipla",
      "pergunta": "Na técnica da caixa, a dama fica a que distância do rei preto?",
      "opcoes": [
       "A um pulo de cavalo",
       "Colada no rei"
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
     "fen": "8/8/8/8/8/4K2k/4Q3/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "e3f4",
      "h3h4",
      "e2h2"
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
   "id": "4-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "Mate com torre: corte e oposição",
   "icone": "🏰",
   "ilustra": "escada",
   "objetivo": "Dar mate com rei e torre contra rei: a torre corta o rei, os reis ficam frente a frente e a torre dá o mate.",
   "atividade": "Treino em duplas com rei e torre contra rei: quem tem a torre precisa dar mate em até 20 lances. Depois troca.",
   "abertura": "Agora com a torre: ela é mais fraca que a dama, então o rei branco trabalha mais!",
   "teoria": [
    {
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "texto": "A torre sozinha não dá mate: ela **corta** o rei preto e o rei branco chega perto.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "texto": "Os reis estão **frente a frente**, com uma casa entre eles. Agora o xeque da torre é mate!",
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
     "fen": "3k4/8/3K4/8/8/8/8/7R b - - 0 1",
     "texto": "Se o rei preto foge para o lado, o rei branco **segue** e espera o momento do xeque.",
     "pose": "pensativo",
     "animacao": [
      "d8e8"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Às vezes a torre faz um **lance de espera**, só para o rei preto ter que se mexer.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: torre corta, rei branco chega em frente ao rei preto, torre dá o mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate com torre",
    "itens": [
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
      "pergunta": "Para a torre dar mate, onde fica o rei branco?",
      "opcoes": [
       "Em frente ao rei preto, com uma casa entre eles",
       "Longe, no outro canto"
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
     "fen": "8/8/8/8/2K5/8/k7/6R1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c4c3",
      "a2a3",
      "g1a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/2R5/k2K4/8/8/8/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d6c5",
      "a6a5",
      "c7a7"
     ]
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
   "id": "4-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "O peão passado",
   "icone": "🏃",
   "ilustra": "foguete",
   "objetivo": "Reconhecer o peão passado (sem peões adversários na frente nem nas colunas do lado) e empurrá-lo.",
   "atividade": "Partidas que começam só com reis e peões (cada lado com 5 peões). Quem criar um peão passado ganha um ponto extra.",
   "abertura": "Um peão que ninguém consegue parar: o peão passado!",
   "teoria": [
    {
     "fen": "6k1/8/5ppp/8/1P3P2/6P1/8/6K1 w - - 0 1",
     "texto": "Um **peão passado** não tem peão adversário na frente dele, nem nas colunas do lado.",
     "pose": "apresentando",
     "ilustra": "foguete"
    },
    {
     "fen": "6k1/8/5ppp/8/1P3P2/6P1/8/6K1 w - - 0 1",
     "texto": "O peão branco de b4 é passado: nas colunas a, b e c não há peão preto para pará-lo.",
     "destaques": [
      {
       "casas": [
        "b4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/8/5ppp/8/1P3P2/6P1/8/6K1 w - - 0 1",
     "texto": "Os peões brancos de f4 e g3 não são passados: os peões pretos estão na frente.",
     "destaques": [
      {
       "casas": [
        "f4",
        "g3"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/6pp/8/2P5/8/8/6P1/6K1 w - - 0 1",
     "texto": "Sua vez: avance o peão passado branco! Peão passado bom é peão que anda.",
     "pose": "curioso",
     "interativo": {
      "lance": "c5c6",
      "acerto": "Rumo à promoção!"
     }
    },
    {
     "fen": "inicial",
     "texto": "No final, cada peão passado é como uma **dama escondida**. Os dois reis correm para ele!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: tem peão passado? Empurre! O adversário tem? Pare com o rei!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peões passados",
    "itens": [
     {
      "tipo": "casa",
      "fen": "6k1/5pp1/3p4/8/4P3/P7/6P1/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco passado",
      "resposta": [
       "a3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/pp5p/8/3P4/8/8/1P5P/7K w - - 0 1",
      "pergunta": "Toque no peão branco passado",
      "resposta": [
       "d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão branco de e4 é passado?",
      "opcoes": [
       "Não: o peão preto de d6 pode capturá-lo quando ele avançar",
       "Sim"
      ],
      "correta": 0,
      "fen": "6k1/6p1/3p4/8/4P3/8/6P1/6K1 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "1k6/p7/8/5P2/8/8/P7/7K w - - 0 1",
      "pergunta": "Avance o peão passado branco",
      "solucao": [
       "f5f6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/6p1/4p3/2p5/2P5/8/5PP1/6K1 w - - 0 1",
      "pergunta": "Toque no peão branco passado",
      "resposta": [
       "f2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "8/7k/1p4p1/8/P1P5/7P/7K/8 w - - 0 1",
     "pergunta": "Toque no peão branco passado",
     "resposta": [
      "h3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/8/6p1/1P6/8/6P1/6K1/8 w - - 0 1",
     "pergunta": "Avance o peão passado branco",
     "solucao": [
      "b5b6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual destes peões brancos é passado?",
     "opcoes": [
      "O peão de a5",
      "O peão de e4"
     ],
     "correta": 0,
     "fen": "7k/7p/8/P2p4/4P3/8/8/7K w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando o adversário tem um peão passado, o que o seu rei faz?",
     "opcoes": [
      "Vai para a frente dele, para pará-lo",
      "Foge para o canto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "A regra do quadrado",
   "icone": "⬛",
   "ilustra": "corrida",
   "objetivo": "Saber, sem contar lance por lance, se o rei alcança um peão passado: basta ver se ele entra no quadrado do peão.",
   "atividade": "Corridas em duplas: um rei contra um peão em várias posições. Antes de jogar, o aluno diz se o rei alcança ou não, usando o quadrado.",
   "abertura": "O rei alcança o peão? Um truque mágico responde na hora: o quadrado!",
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
     "fen": "inicial",
     "texto": "Cuidado: o quadrado diminui quando o peão anda. E se o peão está na fileira inicial, conte do lance duplo!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: desenhe o quadrado do peão. O rei entra? Alcança. Não entra? O peão vira dama!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O quadrado",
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
      "tipo": "multipla",
      "pergunta": "Brancas jogam. O rei preto alcança o peão branco?",
      "opcoes": [
       "Não: o peão avança e o quadrado fica pequeno demais",
       "Sim"
      ],
      "correta": 0,
      "fen": "2k5/8/8/6P1/8/8/8/7K w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/4K3/p7/8/8/4k3 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "e5d4"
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
     "fen": "8/8/7K/4p3/8/8/8/2k5 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "h6g5"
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
     "pergunta": "O peão avançou uma casa. O quadrado dele…",
     "opcoes": [
      "Fica menor",
      "Fica maior"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "O rei escolta o peão",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Usar o rei na frente do peão para abrir o caminho até a promoção.",
   "atividade": "Partidas de rei e peão contra rei, começando de posições sorteadas. Quem tem o peão tenta promover; o outro tenta capturar ou bloquear.",
   "abertura": "O peão sozinho é fraco. Com o rei como guarda-costas, ele chega lá!",
   "teoria": [
    {
     "fen": "8/3k4/8/8/3PK3/8/8/8 w - - 0 1",
     "texto": "O peão branco sozinho seria parado pelo rei preto. Quem abre o caminho é o **rei branco**.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "8/3k4/8/8/3PK3/8/8/8 w - - 0 1",
     "texto": "Regra de ouro: o rei vai **na frente** do peão, não atrás dele.",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/3k4/8/8/3PK3/8/8/8 w - - 0 1",
     "texto": "Sua vez: leve o rei branco para a frente do peão!",
     "pose": "curioso",
     "interativo": {
      "lance": "e4d5",
      "acerto": "O rei abre o caminho!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Com o rei na frente, ele empurra o rei preto para o lado, e o peão anda atrás, protegido.",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final de rei e peão, **o rei vai na frente**. O peão espera a sua vez.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Escolta",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/2k5/8/8/2PK4/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "d4c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5k2/8/8/4KP2/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "e4f5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5k2/8/8/5PK1/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "g3f4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Onde o rei branco deve ficar para ajudar o peão?",
      "opcoes": [
       "Na frente do peão",
       "Atrás do peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/3P4/5K2/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "f5e6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/3Pk3/1K6/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "b2c3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/kP6/3K4/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "d5c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5k2/8/4K3/6P1/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "e6f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o peão branco não deve correr sozinho?",
     "opcoes": [
      "O rei preto o captura no caminho",
      "Peão não pode andar sozinho"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Promoção: dama ou outra peça?",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Escolher a peça da promoção: quase sempre a dama, mas às vezes a torre (para não afogar) ou o cavalo (para dar garfo).",
   "atividade": "Partidas que começam com peões na 6ª fileira. Antes de promover, o aluno confere: a dama afoga? O cavalo dá garfo?",
   "abertura": "O peão chegou ao fim. Dama, sempre? Quase sempre!",
   "teoria": [
    {
     "fen": "8/5P1k/5K2/8/8/8/8/8 w - - 0 1",
     "texto": "O peão branco vai promover. Mas atenção: se virar **dama** em f8, o rei preto fica sem lance. **Afogamento!**",
     "pose": "atencao",
     "ilustra": "coroa",
     "destaques": [
      {
       "casas": [
        "g8",
        "h8",
        "h6",
        "g6",
        "g7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/5P1k/5K2/8/8/8/8/8 w - - 0 1",
     "texto": "Com uma **torre** em f8, o rei preto ainda pode ir para h6, e depois vem o mate. Sua vez: promova a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "f7f8r",
      "acerto": "Sem afogar!"
     }
    },
    {
     "fen": "8/1q1P1k2/8/8/8/8/7K/8 w - - 0 1",
     "texto": "Aqui, o **cavalo** em d8 dá xeque e ataca a dama preta ao mesmo tempo: um garfo!",
     "pose": "surpreso",
     "setas": [
      {
       "de": "d8",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "d8",
       "para": "b7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/1q1P1k2/8/8/8/8/7K/8 w - - 0 1",
     "texto": "Sua vez: promova o peão branco a cavalo e ganhe a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "d7d8n",
      "acerto": "Garfo na promoção!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: promova a dama, mas antes confira: **afoga?** Então torre. **Garfo de cavalo?** Então cavalo!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Promoção certa",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/6P1/7k/8/6K1/8/8/8 w - - 0 1",
      "pergunta": "Promova o peão branco sem afogar o rei preto",
      "solucao": [
       "g7g8r"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2k1P1q1/8/8/8/8/8/1K6 w - - 0 1",
      "pergunta": "Promova o peão branco e ganhe a dama preta",
      "solucao": [
       "e7e8n"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que o peão branco não deve virar dama aqui?",
      "opcoes": [
       "O rei preto fica afogado: empate",
       "Porque a dama não pode ir para a última fileira"
      ],
      "correta": 0,
      "fen": "8/5P1k/8/7K/8/8/8/8 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "8/1P6/k7/8/K7/8/8/8 w - - 0 1",
      "pergunta": "Promova o peão branco sem afogar o rei preto",
      "solucao": [
       "b7b8r"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na promoção, a peça mais escolhida é…",
      "opcoes": [
       "A dama",
       "O bispo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/6P1/7k/8/7K/8/8/8 w - - 0 1",
     "pergunta": "Promova o peão branco sem afogar o rei preto",
     "solucao": [
      "g7g8r"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão pode virar rei?",
     "opcoes": [
      "Não: dama, torre, bispo ou cavalo",
      "Sim"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando vale a pena promover um cavalo?",
     "opcoes": [
      "Quando ele dá um garfo ou um mate",
      "Nunca"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "8/5P1k/4q3/8/8/5p2/5K2/8 w - - 0 1",
     "pergunta": "Promova o peão branco e ganhe a dama preta",
     "solucao": [
      "f7f8n"
     ]
    }
   ]
  },
  {
   "id": "4-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar mate com dama e torre, peão passado, quadrado e escolta, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço). Nas partidas que chegarem ao final, o professor pergunta: o rei alcança o peão?",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: mate com **dama** e com **torre**, **peão passado**, **quadrado** e **rei na frente do peão**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "8/8/8/4k3/8/3Q4/8/K7 w - - 0 1",
     "texto": "**Aula 2, Mate com dama: a técnica da caixa:** A dama branca fica a um **pulo de cavalo** do rei preto. Assim ele fica preso numa **caixa**.",
     "destaques": [
      {
       "casas": [
        "d3"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "texto": "**Aula 3, Mate com torre: corte e oposição:** Os reis estão **frente a frente**, com uma casa entre eles. Agora o xeque da torre é mate!",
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
     "fen": "6k1/8/5ppp/8/1P3P2/6P1/8/6K1 w - - 0 1",
     "texto": "**Aula 4, O peão passado:** O peão branco de b4 é passado: nas colunas a, b e c não há peão preto para pará-lo.",
     "destaques": [
      {
       "casas": [
        "b4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/8/8/7k/2P5/8/8/K7 b - - 0 1",
     "texto": "**Aula 5, A regra do quadrado:** O peão branco quer chegar a c8. Desenhe um **quadrado** do peão até a última fileira.",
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
     "fen": "8/3k4/8/8/3PK3/8/8/8 w - - 0 1",
     "texto": "**Aula 6, O rei escolta o peão:** Regra de ouro: o rei vai **na frente** do peão, não atrás dele.",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/5P1k/5K2/8/8/8/8/8 w - - 0 1",
     "texto": "**Aula 7, Promoção: dama ou outra peça?:** O peão branco vai promover. Mas atenção: se virar **dama** em f8, o rei preto fica sem lance. **Afogamento!**",
     "destaques": [
      {
       "casas": [
        "g8",
        "h8",
        "h6",
        "g6",
        "g7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/2k5/8/8/1PK5/8/8 w - - 0 1",
     "texto": "Lembra? O rei branco vai na frente do peão. Sua vez: ache o lance que vence!",
     "pose": "curioso",
     "interativo": {
      "lance": "c3c4",
      "acerto": "Rei na frente!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, o rei vira uma peça de ataque. Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/7Q/8/k7/2K5/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "h7a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/k1K5/8/3R4 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d1a1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/1P6/8/8/6K1 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "b4b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6p1/8/8/2K5/8/6k1 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "c3d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/2P5/4K3/8/8/8 w - - 0 1",
      "pergunta": "Avance o peão passado branco",
      "solucao": [
       "c5c6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7Q/8/8/8/8/3K4/8/2k5 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "h8a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/k3P3/8/8/8/2K5 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "e5e6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/7K/3p4/8/7k/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "h6g5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/5KP1/8/8/8/8/1R6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "b1b8"
     ]
    }
   ]
  },
  {
   "id": "4-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "A oposição",
   "icone": "🧍",
   "ilustra": "aperto",
   "objetivo": "Entender a oposição: reis frente a frente, com uma casa entre eles. Quem precisa mexer cede o caminho.",
   "atividade": "Jogo da oposição em duplas: só os dois reis e um peão. Quem conseguir ficar com a oposição três vezes seguidas ganha a rodada.",
   "abertura": "Dois reis frente a frente: quem pisca primeiro perde!",
   "teoria": [
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 w - - 0 1",
     "texto": "Os reis estão **frente a frente**, com uma casa entre eles. Isso é a **oposição**.",
     "pose": "apresentando",
     "ilustra": "aperto",
     "destaques": [
      {
       "casas": [
        "e5",
        "e7"
       ],
       "cor": "amarelo"
      }
     ],
     "setas": []
    },
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 w - - 0 1",
     "texto": "Os reis não podem encostar. Então quem **precisa jogar** tem que sair da frente!",
     "destaques": [
      {
       "casas": [
        "d6",
        "e6",
        "f6"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 w - - 0 1",
     "texto": "Se as brancas jogam, o rei preto mantém a oposição e é **empate**.",
     "pose": "pensativo"
    },
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 b - - 0 1",
     "texto": "Se as pretas jogam, o rei preto tem que ceder, e o rei branco avança: **as brancas vencem**!",
     "pose": "surpreso",
     "animacao": [
      "e7d7",
      "e5f6"
     ]
    },
    {
     "fen": "8/8/5k2/8/6K1/5P2/8/8 w - - 0 1",
     "texto": "Sua vez: ganhe a oposição com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "g4f4",
      "acerto": "Oposição sua!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: reis frente a frente, uma casa no meio. Quem **não** precisa jogar está com a oposição.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Oposição",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/3k4/8/8/3KP3/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "d3d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/8/5K2/6P1/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "f4g4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 1,
      "fen": "8/5k2/8/5K2/4P3/8/8/8 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2k5/8/3K4/2P5/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "d4c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem está com a oposição?",
      "opcoes": [
       "Quem NÃO precisa jogar",
       "Quem precisa jogar"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/2k5/8/1K6/2P5/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "b5c5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Pretas jogam. Qual é o resultado?",
     "opcoes": [
      "As brancas vencem",
      "Empate"
     ],
     "correta": 0,
     "fen": "8/8/3k4/8/3K4/3P4/8/8 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "8/8/1k6/8/8/K1P5/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "a3b4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na oposição, quantas casas ficam entre os dois reis?",
     "opcoes": [
      "Uma",
      "Nenhuma"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "As casas-chave",
   "icone": "🔑",
   "ilustra": "mapa",
   "objetivo": "Conhecer as casas-chave do peão: se o rei do lado do peão chega numa delas, ele vence, não importa quem joga.",
   "atividade": "Corrida das casas-chave: com rei e peão contra rei, o aluno do peão marca as casas-chave antes de começar e tenta chegar numa delas.",
   "abertura": "Toda vitória tem uma chave. No final de peão, ela fica duas casas na frente do peão!",
   "teoria": [
    {
     "fen": "8/4k3/8/8/2K1P3/8/8/8 w - - 0 1",
     "texto": "As **casas-chave** do peão de e4 são d6, e6 e f6: **duas fileiras na frente** do peão.",
     "pose": "apresentando",
     "ilustra": "mapa",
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
     "fen": "8/4k3/8/8/2K1P3/8/8/8 w - - 0 1",
     "texto": "Se o rei branco chegar numa casa-chave, o peão promove, jogue quem jogar.",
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
     "fen": "8/4k3/8/8/2K1P3/8/8/8 w - - 0 1",
     "texto": "O rei branco corre para lá, e o rei preto tenta ficar na frente para impedir.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d6",
        "e6",
        "f6"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "c4",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/4k3/8/8/3K1P2/8/8/8 w - - 0 1",
     "texto": "Sua vez: as casas-chave do peão branco são e6, f6 e g6. Ache o lance que vence!",
     "pose": "curioso",
     "destaques": [
      {
       "casas": [
        "e6",
        "f6",
        "g6"
       ],
       "cor": "verde"
      }
     ],
     "interativo": {
      "lance": "d4e5",
      "acerto": "Rumo à chave!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: ache as casas-chave (duas na frente do peão) e leve o seu rei até uma delas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Casas-chave",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/3P4/8/2K5/8 w - - 0 1",
      "pergunta": "Toque numa casa-chave do peão branco",
      "resposta": [
       "c6",
       "d6",
       "e6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "8/7k/8/8/8/5P2/8/1K6 w - - 0 1",
      "pergunta": "Toque numa casa-chave do peão branco",
      "resposta": [
       "e5",
       "f5",
       "g5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5k2/8/8/4P1K1/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "g3f4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2k5/8/8/1P1K4/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "d4c5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei branco já está numa casa-chave. As brancas vencem…",
      "opcoes": [
       "Jogue quem jogar",
       "Só se for a vez das brancas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/8/2P5/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa-chave do peão branco",
     "resposta": [
      "b5",
      "c5",
      "d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/3Pk3/2K5/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "c4c5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/5k2/8/8/4K1P1/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "e3f4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "As casas-chave de um peão em d4 ficam em…",
     "opcoes": [
      "c6, d6 e e6",
      "c5, d5 e e5"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "Defendendo: o rei na frente do peão",
   "icone": "🧱",
   "ilustra": "muro",
   "objetivo": "Empatar o final de rei e peão contra rei: o rei fica na frente do peão e pega a oposição.",
   "atividade": "Partidas de rei contra rei e peão, trocando os papéis: cada aluno defende 3 vezes e ataca 3 vezes. Quem empatar mais como defensor ganha.",
   "abertura": "Do outro lado: o seu rei sozinho contra rei e peão. Dá para empatar!",
   "teoria": [
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "Agora as brancas **defendem**: as pretas têm um peão a mais e querem fazer dama em d1. Para empatar, o rei branco precisa ficar **na frente** do peão preto, no caminho dele.",
     "pose": "apresentando",
     "ilustra": "muro",
     "destaques": [
      {
       "casas": [
        "d4",
        "d3",
        "d2",
        "d1"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "E usar a **oposição**: o rei branco fica de frente para o rei preto, com **uma casa** entre os dois. Assim o rei preto não consegue passar para a frente do peão.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "e3"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "e4"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "Sua vez: pegue a oposição com o rei branco e segure o empate!",
     "pose": "curioso",
     "interativo": {
      "lance": "d3e3",
      "acerto": "Oposição! O rei preto não passa."
     }
    },
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "Veja a defesa inteira. A cada passo do rei preto, o rei branco volta a ficar de frente para ele ou na frente do peão. O peão avança, mas o rei branco nunca sai do caminho.",
     "animacao": [
      "d3e3",
      "e5f5",
      "e3f3",
      "d5d4",
      "f3e2",
      "f5e4",
      "e2d2",
      "d4d3",
      "d2d1",
      "e4e3",
      "d1e1",
      "d3d2",
      "e1d1",
      "e3d3"
     ]
    },
    {
     "fen": "8/8/8/8/8/3k4/3p4/3K4 w - - 0 1",
     "texto": "No fim, o rei branco foi empurrado até a última fileira, mas está na frente do peão. Agora o rei branco não tem nenhum lance e não está em xeque: é **afogamento**, empate!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "d1"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/8/3pk3/8/2K5/8/8 b - - 0 1",
     "texto": "O erro que perde: sair da frente do peão. Se o rei branco for para c3 (ou c2, ou e2), o rei preto avança para e4, chega à frente do peão, e o peão vira dama.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "c3"
       ],
       "cor": "vermelho"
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
     "fen": "inicial",
     "texto": "Resumo: quem defende fica **na frente** do peão e pega a **oposição** sempre que o rei dele chegar perto. Mesmo empurrado até a última fileira, o rei na frente do peão empata.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Defenda",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/2pk4/8/4K3/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "e3d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2pk4/8/4K3/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "e4d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6pk/8/6K1/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "g4h4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para empatar, o rei branco fica…",
      "opcoes": [
       "Na frente do peão preto",
       "Atrás do peão preto"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/3kp3/8/2K5/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "c2d2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/4pk2/8/4K3/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "e3f3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/4kp2/8/3K4 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "d1e1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/3pk3/8/3K4/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "d4e4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Brancas jogam. Qual é o resultado?",
     "opcoes": [
      "As brancas vencem",
      "Empate",
      "As pretas vencem"
     ],
     "correta": 1,
     "explicacao": "O rei branco está na frente do peão, mas não tem lance: as brancas estão afogadas!",
     "fen": "8/8/8/8/8/4k3/4p3/4K3 w - - 0 1"
    }
   ]
  },
  {
   "id": "4-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "O peão de torre",
   "icone": "🗼",
   "ilustra": "castelo",
   "objetivo": "Saber que o peão da coluna a ou h quase sempre empata se o rei defensor chegar no canto.",
   "atividade": "Partidas de rei e peão de torre contra rei. Quem defende tenta chegar no canto; quem ataca tenta impedir que o rei chegue.",
   "abertura": "O peão de torre é o peão mais teimoso: muitas vezes ele não consegue vencer!",
   "teoria": [
    {
     "fen": "8/1k6/8/PK6/8/8/8/8 w - - 0 1",
     "texto": "Com o peão na coluna a, o rei branco não consegue empurrar o rei preto **para o lado**: não existe lado!",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/1k6/8/PK6/8/8/8/8 w - - 0 1",
     "texto": "O rei preto fica no canto (a8, b8, b7). Ou o peão é capturado, ou o rei preto fica afogado: **empate**!",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a8",
        "b8",
        "b7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/8/8/8/8/2K3k1/p7/8 w - - 0 1",
     "texto": "Sua vez: o rei branco defende. Leve-o para o canto e segure o empate!",
     "pose": "curioso",
     "interativo": {
      "lance": "c3b2",
      "acerto": "No canto, o empate é garantido!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Quem tem o peão de torre só vence se mantiver o rei inimigo **longe do canto**.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão de torre? Quem defende corre para o canto. Quem ataca tenta trancar o rei dele longe.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peão de torre",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 1,
      "fen": "1k6/8/PK6/8/8/8/8/8 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/3K4/p7/8/7k w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "d4c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/8/8/5K1p/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "f2g2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Onde o rei que defende o peão de torre quer chegar?",
      "opcoes": [
       "No canto, na frente do peão",
       "No centro"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/K7/P7/1k6/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "a4b4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/5k2/8/8/8/p1K5/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "c2b2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/K7/P7/k7/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "a6b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/4K3/7p/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "e4f3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que o peão de torre empata tanto?",
     "opcoes": [
      "O rei que ataca não consegue empurrar o defensor para o lado",
      "Porque ele anda mais devagar"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "Zugzwang: a obrigação de jogar",
   "icone": "⏳",
   "ilustra": "balanca",
   "objetivo": "Entender o zugzwang: quando qualquer lance piora a posição, e a obrigação de jogar faz perder.",
   "atividade": "Partidas de finais de peões. Quando um aluno achar que o colega está em zugzwang, ele avisa o professor para conferir.",
   "abertura": "No xadrez não dá para passar a vez. Às vezes, isso faz perder!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Zugzwang** (fala \"tsuk-tsvang\") é quando o jogador preferia passar a vez, mas é obrigado a jogar.",
     "pose": "apresentando",
     "ilustra": "balanca"
    },
    {
     "fen": "5k2/8/4KP2/8/8/8/8/8 w - - 0 1",
     "texto": "Aqui o melhor lance é avançar o peão branco para f7: o rei preto fica **sem bons lances**.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "5k2/8/4KP2/8/8/8/8/8 w - - 0 1",
     "texto": "Sua vez: ache o lance que vence e coloca as pretas em zugzwang!",
     "pose": "curioso",
     "interativo": {
      "lance": "f6f7",
      "acerto": "Zugzwang!"
     }
    },
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 b - - 0 1",
     "texto": "Lembra da oposição? Com as pretas jogando, elas estão em **zugzwang**: qualquer lance do rei cede uma casa.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d7",
        "f7",
        "d8",
        "e8",
        "f8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: às vezes o melhor lance é o que obriga o adversário a jogar. Pergunte: **e se fosse a vez dele?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Zugzwang",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4k3/8/3KP3/8/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "e6e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/1PK5/8/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "b6b7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Pretas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 0,
      "fen": "8/3k4/8/3K4/3P4/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 1,
      "fen": "8/5k2/8/5K2/5P2/8/8/8 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Zugzwang é quando…",
      "opcoes": [
       "Qualquer lance piora a posição, mas é obrigatório jogar",
       "O rei está em xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5k2/8/5PK1/8/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "f6f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k5/8/1KP5/8/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "c6c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Pretas jogam. Qual é o resultado?",
     "opcoes": [
      "As brancas vencem",
      "Empate"
     ],
     "correta": 0,
     "fen": "8/2k5/8/2K5/2P5/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "No xadrez, dá para passar a vez?",
     "opcoes": [
      "Não: todo lance é obrigatório",
      "Sim, uma vez por partida"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "O rei na 6ª fileira",
   "icone": "6️⃣",
   "ilustra": "escada",
   "objetivo": "Saber que o rei na 6ª fileira, na frente do próprio peão, vence sempre (menos com peão de torre).",
   "atividade": "Partidas de rei e peão contra rei começando com o rei do peão na 5ª fileira: a meta é chegar na 6ª. Depois troca quem ataca.",
   "abertura": "Existe uma posição que vence sempre, jogue quem jogar. Vamos guardar de cabeça!",
   "teoria": [
    {
     "fen": "3k4/8/3K4/8/3P4/8/8/8 w - - 0 1",
     "texto": "O rei branco está na **6ª fileira**, na frente do peão. Esta posição **vence sempre**, jogue quem jogar (desde que o peão não seja de torre)!",
     "pose": "apresentando",
     "ilustra": "escada",
     "destaques": [
      {
       "casas": [
        "d6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3k4/8/3K4/8/3P4/8/8/8 w - - 0 1",
     "texto": "Com as brancas jogando, o rei vai para o lado e o peão avança. Veja o caminho: o rei abre espaço, volta para a frente do peão e chega a c7; daí o peão passa até virar dama.",
     "animacao": [
      "d6e6",
      "d8e8",
      "d4d5",
      "e8d8",
      "e6d6",
      "d8e8",
      "d6c7",
      "e8e7",
      "d5d6",
      "e7e6",
      "d6d7",
      "e6e7",
      "d7d8q"
     ]
    },
    {
     "fen": "3k4/8/3K4/8/3P4/8/8/8 b - - 0 1",
     "texto": "Com as pretas jogando, elas são obrigadas a ceder uma casa para um dos lados, e o rei branco avança pelo outro. Vence do mesmo jeito!",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c7",
        "e7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "1k6/8/8/1PK5/8/8/8/8 w - - 0 1",
     "texto": "Sua vez: leve o rei branco para a 6ª fileira, na frente do peão!",
     "pose": "curioso",
     "interativo": {
      "lance": "c5b6",
      "acerto": "Rei na 6ª: vitória garantida!"
     }
    },
    {
     "fen": "k7/8/1K6/P7/8/8/8/8 w - - 0 1",
     "texto": "A exceção é o **peão de torre** (nas colunas a ou h). Aqui o rei preto se esconde no canto a8 e não sai mais de lá: o peão não consegue passar sem afogar o rei preto. É **empate**!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei na 6ª fileira, na frente do peão (que não seja de torre)? **Vitória garantida**, jogue quem jogar. Com peão de torre, o defensor corre para o canto e empata.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rei na 6ª",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 0,
      "fen": "2k5/8/2K5/2P5/8/8/8/8 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/6K1/4P3/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "g6f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/1P1K4/8/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "d6c6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 1,
      "fen": "1k6/8/1K6/8/P7/8/8/8 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/5K2/6P1/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "f6g6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "2k5/8/1K6/3P4/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "b6c6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Pretas jogam. Qual é o resultado?",
     "opcoes": [
      "As brancas vencem",
      "Empate"
     ],
     "correta": 0,
     "fen": "5k2/8/5K2/8/8/8/5P2/8 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "4k3/8/3P1K2/8/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "f6e6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Rei branco na 6ª fileira, na frente do peão do cavalo (coluna b). Quem ganha?",
     "opcoes": [
      "As brancas, jogue quem jogar",
      "Depende de quem joga"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Caça aos finais",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Usar tudo do bimestre: oposição, casas-chave, defesa na frente do peão, peão de torre e zugzwang.",
   "atividade": "Gincana de finais em equipes: cada equipe recebe 6 posições no tabuleiro e precisa dizer o resultado e o primeiro lance.",
   "abertura": "Hoje é caça: cada posição esconde um lance só que funciona!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Caça aos finais**: em cada posição só **um** lance funciona. Os outros entregam o resultado!",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "8/4k3/8/8/2K1P3/8/8/8 w - - 0 1",
     "texto": "**Aula 10, As casas-chave:** As **casas-chave** do peão de e4 são d6, e6 e f6: **duas fileiras na frente** do peão.",
     "destaques": [
      {
       "casas": [
        "d6",
        "e6",
        "f6"
       ],
       "cor": "verde"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "**Aula 11, Defendendo: o rei na frente do peão:** Agora as brancas **defendem**: as pretas têm um peão a mais e querem fazer dama em d1. Para empatar, o rei branco precisa ficar **na frente** do peão preto, no caminho dele.",
     "destaques": [
      {
       "casas": [
        "d4",
        "d3",
        "d2",
        "d1"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/1k6/8/PK6/8/8/8/8 w - - 0 1",
     "texto": "**Aula 12, O peão de torre:** Com o peão na coluna a, o rei branco não consegue empurrar o rei preto **para o lado**: não existe lado!",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "5k2/8/4KP2/8/8/8/8/8 w - - 0 1",
     "texto": "**Aula 13, Zugzwang: a obrigação de jogar:** Aqui o melhor lance é avançar o peão branco para f7: o rei preto fica **sem bons lances**.",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "3k4/8/3K4/8/3P4/8/8/8 w - - 0 1",
     "texto": "**Aula 14, O rei na 6ª fileira:** O rei branco está na **6ª fileira**, na frente do peão. Esta posição **vence sempre**, jogue quem jogar (desde que o peão não seja de torre)!",
     "destaques": [
      {
       "casas": [
        "d6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O método: 1) ache as **casas-chave**; 2) veja quem tem a **oposição**; 3) peão de torre? Corra para o canto!",
     "pose": "pensativo"
    },
    {
     "fen": "8/8/2kP4/5K2/8/8/8/8 w - - 0 1",
     "texto": "Sua vez: ache o lance que vence!",
     "pose": "curioso",
     "interativo": {
      "lance": "f5e6",
      "acerto": "Isso!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de mexer o rei, conte: quem fica com a oposição depois do meu lance?",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/2k5/8/8/1KP5/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "b4c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/4kp2/8/3K4/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "d4e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4K3/8/8/8/3k4/7P/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "e8f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/7k/8/8/6PK/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "h3h4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/3k4/8/4p3/2K5 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "c1d2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/4Pk2/3K4/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "d4d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/1K6/7p/8/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "b7c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/6k1/8/7K/6P1/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "h4g4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/3kp3/8/4K3/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "e2d2"
     ]
    }
   ]
  },
  {
   "id": "4-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar oposição, casas-chave, peão de torre e zugzwang, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço). Partidas que chegarem a rei e peão contra rei: o professor pergunta quem tem a oposição.",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **oposição**, **casas-chave**, **defesa** na frente do peão, **peão de torre** e **zugzwang**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "8/4k3/8/4K3/4P3/8/8/8 w - - 0 1",
     "texto": "**Aula 9, A oposição:** Os reis estão **frente a frente**, com uma casa entre eles. Isso é a **oposição**.",
     "destaques": [
      {
       "casas": [
        "e5",
        "e7"
       ],
       "cor": "amarelo"
      }
     ],
     "setas": [],
     "pose": "pensativo"
    },
    {
     "fen": "8/4k3/8/8/2K1P3/8/8/8 w - - 0 1",
     "texto": "**Aula 10, As casas-chave:** As **casas-chave** do peão de e4 são d6, e6 e f6: **duas fileiras na frente** do peão.",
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
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "**Aula 11, Defendendo: o rei na frente do peão:** Agora as brancas **defendem**: as pretas têm um peão a mais e querem fazer dama em d1. Para empatar, o rei branco precisa ficar **na frente** do peão preto, no caminho dele.",
     "destaques": [
      {
       "casas": [
        "d4",
        "d3",
        "d2",
        "d1"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "5k2/8/4KP2/8/8/8/8/8 w - - 0 1",
     "texto": "**Aula 13, Zugzwang: a obrigação de jogar:** Aqui o melhor lance é avançar o peão branco para f7: o rei preto fica **sem bons lances**.",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "3k4/8/3K4/8/3P4/8/8/8 w - - 0 1",
     "texto": "**Aula 14, O rei na 6ª fileira:** O rei branco está na **6ª fileira**, na frente do peão. Esta posição **vence sempre**, jogue quem jogar (desde que o peão não seja de torre)!",
     "destaques": [
      {
       "casas": [
        "d6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 b - - 0 1",
     "texto": "Pretas jogam: o rei branco está na frente do peão. Se ele mantiver a oposição, é empate.",
     "pose": "pensativo",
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
     "texto": "Resumo: o rei é uma peça forte no final. Use-o! Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/4kP2/7K/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "h3g4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/5kp1/8/4K3 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "e1f1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Pretas jogam. Qual é o resultado?",
      "opcoes": [
       "As brancas vencem",
       "Empate"
      ],
      "correta": 1,
      "fen": "8/1k6/8/PK6/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/5KP1/8/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "g6g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2K5/7p/8/8/8/8/3k4 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "c7d6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/4k3/8/8/3K1P2/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "d4e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/2pk4/8/2K5/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "c3d3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Pretas jogam. Qual é o resultado?",
     "opcoes": [
      "As brancas vencem",
      "Empate"
     ],
     "correta": 0,
     "fen": "4k3/8/4K3/4P3/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "3k4/8/3PK3/8/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "d6d7"
     ]
    }
   ]
  },
  {
   "id": "4-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "O rei ativo",
   "icone": "🤴",
   "ilustra": "coroa",
   "objetivo": "Entender que no final o rei vira uma peça de ataque: vai para o centro, para perto dos peões, e captura os que estiverem sem defesa.",
   "atividade": "Partidas que começam só com reis e peões. Regra da aula: nos primeiros 5 lances, cada jogador precisa mexer o rei pelo menos 2 vezes, rumo ao centro.",
   "abertura": "No começo da partida o rei se esconde. No final, ele sai para lutar!",
   "teoria": [
    {
     "fen": "4k3/pp4p1/8/8/8/8/PP4P1/4K3 w - - 0 1",
     "texto": "Sem damas e torres no tabuleiro, o rei não corre perigo. Então ele **sai para lutar**!",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "4k3/pp4p1/8/8/8/8/PP4P1/4K3 w - - 0 1",
     "texto": "O primeiro passo é ir para o **centro**: de lá, o rei chega rápido a qualquer lado.",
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
     "setas": [
      {
       "de": "e1",
       "para": "d2",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/8/8/2PpK3/8/8/8/k7 w - - 0 1",
     "texto": "Sua vez: capture o peão preto com o rei branco! Rei ativo captura peões.",
     "pose": "curioso",
     "interativo": {
      "lance": "e5d5",
      "acerto": "O rei comeu o peão!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Quem chega primeiro com o rei perto dos peões quase sempre vence o final.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, **ative o rei**: centro primeiro, depois os peões!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rei ativo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/2P5/1K3k2/2p5/8 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "b3c2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/4KpP1/8/1k6 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "e3f3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No final, sem damas, o rei deve ficar…",
      "opcoes": [
       "Ativo, no centro e perto dos peões",
       "Escondido no canto"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/3K4/3p4/1P6/8/6k1/8 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "d6d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que o rei vai para o centro no final?",
      "opcoes": [
       "De lá ele chega rápido a qualquer lado",
       "Porque o centro dá xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/4K2k/2P2p2/8 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "e3f2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/1p4P1/1K6/6k1/8/8 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "b4b5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na abertura o rei se esconde. No final ele…",
     "opcoes": [
      "Sai para lutar",
      "Continua escondido"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem costuma vencer um final de peões?",
     "opcoes": [
      "Quem chega primeiro com o rei perto dos peões",
      "Quem tem o rei mais longe"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "O peão passado afastado",
   "icone": "🎈",
   "ilustra": "foguete",
   "objetivo": "Usar um peão passado longe dos outros para puxar o rei adversário e, enquanto isso, capturar os peões do outro lado.",
   "atividade": "Partidas com reis e peões em que um dos lados começa com um peão passado na coluna a ou h. Depois troca quem tem o peão.",
   "abertura": "Um peão bem longe dos outros funciona como uma isca!",
   "teoria": [
    {
     "fen": "8/5pp1/3k4/8/P2K4/8/5PP1/8 w - - 0 1",
     "texto": "O peão branco de a4 é um **peão passado afastado**: está longe dos outros peões.",
     "pose": "apresentando",
     "ilustra": "foguete",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/5pp1/3k4/8/P2K4/8/5PP1/8 w - - 0 1",
     "texto": "Ele corre para a promoção. O rei preto é obrigado a ir atrás dele, para a coluna a…",
     "setas": [
      {
       "de": "d6",
       "para": "c6",
       "cor": "azul"
      }
     ],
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
     "fen": "8/5pp1/3k4/8/P2K4/8/5PP1/8 w - - 0 1",
     "texto": "…e enquanto isso o rei branco vai para o outro lado e captura os peões pretos!",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "f7",
        "g7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O peão afastado é uma **isca**: puxa o rei adversário para longe da batalha.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: tem um peão passado afastado? Use como isca e ataque com o rei do outro lado!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peão afastado",
    "itens": [
     {
      "tipo": "casa",
      "fen": "8/5p2/3k2p1/8/8/P2K2P1/5P2/8 w - - 0 1",
      "pergunta": "Toque no peão passado afastado das brancas",
      "resposta": [
       "a3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "8/1pp1k3/8/8/7P/8/1PP1K3/8 w - - 0 1",
      "pergunta": "Toque no peão passado afastado das brancas",
      "resposta": [
       "h4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para que serve o peão passado afastado?",
      "opcoes": [
       "Puxar o rei adversário para longe",
       "Proteger o rei"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Enquanto o rei preto corre atrás do peão afastado, o rei branco…",
      "opcoes": [
       "Vai capturar os peões do outro lado",
       "Fica parado esperando"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "8/pp6/2k5/8/6P1/2K5/PP6/8 w - - 0 1",
      "pergunta": "Toque no peão passado afastado das brancas",
      "resposta": [
       "g4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "8/8/3kpp2/8/P2K4/4PP2/8/8 w - - 0 1",
     "pergunta": "Toque no peão passado afastado das brancas",
     "resposta": [
      "a4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão passado afastado fica…",
     "opcoes": [
      "Longe dos outros peões",
      "Bem no meio dos outros peões"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual lado costuma vencer: quem tem o peão passado afastado ou o outro?",
     "opcoes": [
      "Quem tem o peão passado afastado",
      "O outro"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei preto foi atrás do peão afastado. E agora?",
     "opcoes": [
      "O rei branco ataca os peões pretos do outro lado",
      "O rei branco também vai para a coluna a"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "Peões unidos",
   "icone": "🤝",
   "ilustra": "tres",
   "objetivo": "Ver que dois peões unidos (lado a lado) se protegem e são muito difíceis de parar.",
   "atividade": "Partidas de rei e dois peões unidos contra rei: quem tem os peões precisa promover sem ajuda do rei. Depois troca.",
   "abertura": "Um peão sozinho é fraco. Dois peões juntos são uma equipe!",
   "teoria": [
    {
     "fen": "8/5k2/8/4P3/5P2/8/8/K7 w - - 0 1",
     "texto": "Dois peões em colunas vizinhas são **peões unidos**: um protege o outro.",
     "pose": "apresentando",
     "ilustra": "tres",
     "destaques": [
      {
       "casas": [
        "e5",
        "f4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/5k2/8/4P3/5P2/8/8/K7 w - - 0 1",
     "texto": "O rei preto não pode capturar o peão de e5: o peão de f4 o protege.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "f4",
       "para": "e5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/5k2/8/4P3/5P2/8/8/K7 w - - 0 1",
     "texto": "Sua vez: avance o peão branco de f4 e deixe os dois peões lado a lado!",
     "pose": "curioso",
     "interativo": {
      "lance": "f4f5",
      "acerto": "Equipe unida!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Peões unidos andam **juntos**: quando um avança, o outro vem logo atrás para protegê-lo.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: mantenha os peões **unidos** e eles chegam à promoção, mesmo sem o rei.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Peões unidos",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Os peões brancos de d4 e e4 são…",
      "opcoes": [
       "Unidos: estão em colunas vizinhas",
       "Dobrados"
      ],
      "correta": 0,
      "fen": "7k/8/8/8/3PP3/8/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei preto pode capturar o peão branco de d5?",
      "opcoes": [
       "Não: o peão de c4 o protege",
       "Sim"
      ],
      "correta": 0,
      "fen": "8/8/3k4/3P4/2P5/8/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Peões unidos são fortes porque…",
      "opcoes": [
       "Um protege o outro",
       "Andam duas casas"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual par de peões brancos é unido?",
      "opcoes": [
       "b3 e c4",
       "b3 e e4"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Dois peões unidos na 6ª fileira contra o rei sozinho:",
      "opcoes": [
       "Um deles promove",
       "O rei captura os dois"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "O rei preto pode capturar o peão branco de g5?",
     "opcoes": [
      "Não: o peão de f4 o protege",
      "Sim"
     ],
     "correta": 0,
     "fen": "8/8/8/6Pk/5P2/8/8/K7 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando um peão unido avança, o outro…",
     "opcoes": [
      "Vem logo atrás para protegê-lo",
      "Fica parado para sempre"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Peões em a2 e h2 são unidos?",
     "opcoes": [
      "Não: estão longe um do outro",
      "Sim"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O que é melhor no final: dois peões unidos ou dois peões separados?",
     "opcoes": [
      "Unidos",
      "Separados"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "Ruptura: o peão que abre caminho",
   "icone": "💥",
   "ilustra": "raio",
   "objetivo": "Conhecer a ruptura: sacrificar peões para abrir caminho e criar um peão passado.",
   "atividade": "Treino da ruptura em duplas: três peões contra três peões, sem reis por perto. Quem achar a ruptura primeiro vence a rodada.",
   "abertura": "Três peões contra três, frente a frente. Parece empate… mas não é!",
   "teoria": [
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "Três peões contra três, e os reis estão longe. Quem jogar primeiro pode fazer uma **ruptura**!",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "A ideia: sacrificar um peão para abrir caminho, e outro peão passa direto para a promoção.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "b6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "Sua vez: ache a ruptura!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5b6",
      "acerto": "Ruptura!"
     }
    },
    {
     "fen": "6k1/pp6/Pp6/2P5/8/8/8/6K1 b - - 0 1",
     "texto": "Se as pretas capturam, o peão do lado avança, e um dos peões brancos vai promover!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "a6",
        "c5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peões frente a frente? Procure a **ruptura**: entregar um peão para outro passar.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ruptura",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1k6/5ppp/8/5PPP/8/8/8/1K6 w - - 0 1",
      "pergunta": "Ache a ruptura das brancas",
      "solucao": [
       "g5g6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Ruptura é…",
      "opcoes": [
       "Sacrificar peões para criar um peão passado",
       "Trocar as damas"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Depois da ruptura, o que acontece?",
      "opcoes": [
       "Um peão branco passa e promove",
       "Os reis se encontram no meio"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Para a ruptura funcionar, os reis precisam estar…",
      "opcoes": [
       "Longe dos peões",
       "Colados nos peões"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Na ruptura com três peões, qual peão avança primeiro?",
      "opcoes": [
       "O do meio",
       "O da ponta"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Brancas jogam. A ruptura funciona aqui?",
     "opcoes": [
      "Sim: b6 cria um peão passado",
      "Não"
     ],
     "correta": 0,
     "fen": "8/ppp4k/8/PPP5/8/8/7K/8 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão que faz a ruptura…",
     "opcoes": [
      "É sacrificado para abrir caminho",
      "Sempre promove"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Ruptura serve para…",
     "opcoes": [
      "Criar um peão passado",
      "Proteger o rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem tem a vez numa posição de ruptura…",
     "opcoes": [
      "Pode ganhar fazendo a ruptura primeiro",
      "Tem que esperar"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "Corrida de peões: conte os lances",
   "icone": "🏁",
   "ilustra": "corrida",
   "objetivo": "Contar quantos lances cada peão precisa para promover e descobrir quem chega primeiro.",
   "atividade": "Corridas de peões em duplas: antes de jogar, cada um conta os lances que o seu peão precisa. Quem acertar a conta ganha um ponto.",
   "abertura": "Dois peões correndo para virar dama. Quem chega primeiro? Vamos contar!",
   "teoria": [
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "Os dois peões correm para a promoção, e os reis estão longe demais para ajudar. Quem chega primeiro? É só **contar**. O peão branco precisa de **4 lances** para chegar a b8.",
     "pose": "apresentando",
     "ilustra": "corrida",
     "destaques": [
      {
       "casas": [
        "b5",
        "b6",
        "b7",
        "b8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "O peão preto também precisa de **4 lances** para chegar a g1.",
     "destaques": [
      {
       "casas": [
        "g4",
        "g3",
        "g2",
        "g1"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "Empate na conta? Então ganha quem **joga primeiro**. Aqui as brancas jogam: o peão branco chega a b8 um lance antes do preto.",
     "pose": "atencao",
     "animacao": [
      "b4b5",
      "g5g4",
      "b5b6",
      "g4g3",
      "b6b7",
      "g3g2",
      "b7b8q"
     ]
    },
    {
     "fen": "1Q5k/8/8/8/8/8/6p1/K7 b - - 0 1",
     "texto": "E repare: a dama nova chegou dando **xeque** no rei preto de h8! As pretas precisam sair do xeque e não têm tempo de promover. Depois, a dama branca para o peão de g2.",
     "pose": "surpreso",
     "setas": [
      {
       "de": "b8",
       "para": "h8",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "g2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "Por isso, depois de contar, **confira**: a dama nova dá xeque? Ela ataca a casa onde o outro peão vai promover? O peão que promove primeiro às vezes ganha só por causa disso.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "b8",
        "g1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: conte os lances de cada peão. Quem precisa de menos, ganha. Mesmo número? Quem joga primeiro chega primeiro. E confira se a dama nova dá xeque ou para o outro peão.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Corrida",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quantos lances o peão branco precisa para promover?",
      "opcoes": [
       "3",
       "4",
       "5"
      ],
      "correta": 0,
      "fen": "k7/8/8/4P3/3p4/8/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Quem promove primeiro?",
      "opcoes": [
       "As brancas",
       "As pretas"
      ],
      "correta": 0,
      "fen": "k7/8/8/2P5/5p2/8/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Quem promove primeiro?",
      "opcoes": [
       "As pretas",
       "As brancas"
      ],
      "correta": 0,
      "fen": "k7/8/8/8/2P5/5p2/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O peão branco está em d2. Quantos lances até d8?",
      "opcoes": [
       "5: o primeiro lance pode andar duas casas",
       "6"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Os dois peões precisam do mesmo número de lances. Quem chega primeiro?",
      "opcoes": [
       "Quem joga primeiro",
       "Quem tem o peão mais perto do centro"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Pretas jogam. Quem promove primeiro?",
     "opcoes": [
      "As pretas",
      "As brancas"
     ],
     "correta": 0,
     "fen": "k7/8/8/6p1/1P6/8/8/7K b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantos lances o peão preto precisa para promover?",
     "opcoes": [
      "4",
      "3",
      "5"
     ],
     "correta": 0,
     "fen": "k7/8/8/4p3/8/2P5/8/7K w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Brancas jogam. Quem promove primeiro?",
     "opcoes": [
      "As brancas",
      "As pretas"
     ],
     "correta": 0,
     "fen": "k7/8/6P1/8/1p6/8/8/7K w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois de contar, o que mais você confere?",
     "opcoes": [
      "Se a dama nova dá xeque ou captura o outro peão",
      "A cor das casas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "Trocar para o final de peões",
   "icone": "🔄",
   "ilustra": "balanca",
   "objetivo": "Saber quando trocar as últimas peças: se o final de peões é ganho, a troca simplifica a vitória.",
   "atividade": "Partidas que começam com torre e peões de cada lado. Antes de trocar as torres, o aluno precisa dizer se o final de peões é ganho.",
   "abertura": "Trocar ou não trocar? Se o final de peões é ganho, troque!",
   "teoria": [
    {
     "fen": "3rk3/8/4K3/4P3/8/8/8/3R4 w - - 0 1",
     "texto": "As brancas têm um peão a mais. Se as torres saírem, fica um final de **rei e peão contra rei**.",
     "pose": "apresentando",
     "ilustra": "balanca"
    },
    {
     "fen": "3rk3/8/4K3/4P3/8/8/8/3R4 w - - 0 1",
     "texto": "E esse final é ganho: o rei branco está na **6ª fileira**, na frente do peão!",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "e6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3rk3/8/4K3/4P3/8/8/8/3R4 w - - 0 1",
     "texto": "Sua vez: troque as torres! Capture a torre preta.",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d8",
      "acerto": "Troca boa: agora o peão promove!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Mas cuidado: se o final de peões for **empate**, não troque! Pense antes.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de trocar a última peça, pergunte: **o final de peões é ganho?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Trocar ou não?",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1rk5/8/2K5/2P5/8/8/8/1R6 w - - 0 1",
      "pergunta": "Capture a torre preta: o final de peões é ganho",
      "solucao": [
       "b1b8",
       "c8b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5kr1/8/5K2/5P2/8/8/8/6R1 w - - 0 1",
      "pergunta": "Capture a torre preta: o final de peões é ganho",
      "solucao": [
       "g1g8",
       "f8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Com um peão a mais, trocar as torres é bom quando…",
      "opcoes": [
       "O final de peões é ganho",
       "Sempre"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/3kr3/8/3K4/3P4/8/8/4R3 w - - 0 1",
      "pergunta": "Capture a torre preta: o final de peões é ganho",
      "solucao": [
       "e1e7",
       "d7e7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Se as torres saírem, o peão branco de a5 fica sozinho contra o rei preto. Vale trocar?",
      "opcoes": [
       "Não: o rei preto chega ao canto e empata",
       "Sim, sempre"
      ],
      "correta": 0,
      "fen": "3r4/1k6/8/PK6/8/8/8/3R4 w - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "2rk4/8/3K4/3P4/8/8/8/2R5 w - - 0 1",
     "pergunta": "Capture a torre preta: o final de peões é ganho",
     "solucao": [
      "c1c8",
      "d8c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de trocar a última peça, você pergunta…",
     "opcoes": [
      "O final de peões é ganho?",
      "Quantos lances já foram jogados?"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Final de peões ganho: trocar as peças torna a vitória…",
     "opcoes": [
      "Mais fácil",
      "Mais difícil"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem tem material a mais geralmente quer…",
     "opcoes": [
      "Trocar peças",
      "Evitar trocas"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "Caça aos finais 2",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Usar tudo do bimestre: rei ativo, peões unidos, ruptura, corrida e trocas.",
   "atividade": "Gincana de finais em equipes, no tabuleiro grande. Depois, partidas começando de finais de peões sorteados.",
   "abertura": "Nova caça aos finais, agora com o rei ativo e as rupturas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Nova **caça aos finais**! Valem rei ativo, peões unidos, ruptura, corrida e trocas.",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "8/5pp1/3k4/8/P2K4/8/5PP1/8 w - - 0 1",
     "texto": "**Aula 18, O peão passado afastado:** O peão branco de a4 é um **peão passado afastado**: está longe dos outros peões.",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "verde"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/5k2/8/4P3/5P2/8/8/K7 w - - 0 1",
     "texto": "**Aula 19, Peões unidos:** Dois peões em colunas vizinhas são **peões unidos**: um protege o outro.",
     "destaques": [
      {
       "casas": [
        "e5",
        "f4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "**Aula 20, Ruptura: o peão que abre caminho:** A ideia: sacrificar um peão para abrir caminho, e outro peão passa direto para a promoção.",
     "destaques": [
      {
       "casas": [
        "b6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "**Aula 21, Corrida de peões: conte os lances:** Os dois peões correm para a promoção, e os reis estão longe demais para ajudar. Quem chega primeiro? É só **contar**. O peão branco precisa de **4 lances** para chegar a b8.",
     "destaques": [
      {
       "casas": [
        "b5",
        "b6",
        "b7",
        "b8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3rk3/8/4K3/4P3/8/8/8/3R4 w - - 0 1",
     "texto": "**Aula 22, Trocar para o final de peões:** E esse final é ganho: o rei branco está na **6ª fileira**, na frente do peão!",
     "destaques": [
      {
       "casas": [
        "e6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O método: **rei para o centro**, conte os lances, procure rupturas e pense antes de trocar.",
     "pose": "pensativo"
    },
    {
     "fen": "8/8/8/3Kp3/6P1/8/8/7k w - - 0 1",
     "texto": "Sua vez: capture o peão preto com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d5e5",
      "acerto": "Rei ativo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, cada lance de rei conta. Pense antes de mexer!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/ppp4k/8/PPP5/8/8/7K/8 w - - 0 1",
      "pergunta": "Ache a ruptura das brancas",
      "solucao": [
       "b5b6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/k7/8/1PK5/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "c5c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2k5/8/1K6/4P3/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "b4c4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2pk4/8/2K5/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "c4d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/2pk4/8/2K5/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "c3d3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/5p2/2k5/8/8/1K6 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "b1c2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/2Pk4/1K6/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "b5b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/3Kp3/8/8/8/8/6P1/3k4 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "d7e7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/4k3/8/5K2/3P4/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "f5e5"
     ]
    }
   ]
  },
  {
   "id": "4-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão e torneio do 3º bimestre",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar rei ativo, peão passado afastado, peões unidos, ruptura, corrida e trocas, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço). No fim, cada aluno mostra um final da sua partida e diz qual ideia usou.",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **rei ativo**, **peão passado afastado**, **peões unidos**, **ruptura**, **corrida** e **trocas**.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "4k3/pp4p1/8/8/8/8/PP4P1/4K3 w - - 0 1",
     "texto": "**Aula 17, O rei ativo:** O primeiro passo é ir para o **centro**: de lá, o rei chega rápido a qualquer lado.",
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
     "setas": [
      {
       "de": "e1",
       "para": "d2",
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/5pp1/3k4/8/P2K4/8/5PP1/8 w - - 0 1",
     "texto": "**Aula 18, O peão passado afastado:** O peão branco de a4 é um **peão passado afastado**: está longe dos outros peões.",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/5k2/8/4P3/5P2/8/8/K7 w - - 0 1",
     "texto": "**Aula 19, Peões unidos:** Dois peões em colunas vizinhas são **peões unidos**: um protege o outro.",
     "destaques": [
      {
       "casas": [
        "e5",
        "f4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "**Aula 20, Ruptura: o peão que abre caminho:** A ideia: sacrificar um peão para abrir caminho, e outro peão passa direto para a promoção.",
     "destaques": [
      {
       "casas": [
        "b6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "**Aula 21, Corrida de peões: conte os lances:** Os dois peões correm para a promoção, e os reis estão longe demais para ajudar. Quem chega primeiro? É só **contar**. O peão branco precisa de **4 lances** para chegar a b8.",
     "destaques": [
      {
       "casas": [
        "b5",
        "b6",
        "b7",
        "b8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3rk3/8/4K3/4P3/8/8/8/3R4 w - - 0 1",
     "texto": "**Aula 22, Trocar para o final de peões:** E esse final é ganho: o rei branco está na **6ª fileira**, na frente do peão!",
     "destaques": [
      {
       "casas": [
        "e6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/k4ppp/8/5PPP/8/8/K7/8 w - - 0 1",
     "texto": "Lembra da ruptura? Qual peão branco começa? Sua vez!",
     "pose": "curioso",
     "interativo": {
      "lance": "g5g6",
      "acerto": "Ruptura!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, o rei luta e os peões viram damas. Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4k3/8/5P2/4K3/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "e5e6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5K2/6p1/2P5/8/8/8/8/2k5 w - - 0 1",
      "pergunta": "Capture o peão preto com o rei branco",
      "solucao": [
       "f8g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Brancas jogam. Quem promove primeiro?",
      "opcoes": [
       "As brancas",
       "As pretas"
      ],
      "correta": 0,
      "fen": "K7/8/8/4p3/3P4/8/8/7k w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "4rk2/8/5K2/5P2/8/8/8/4R3 w - - 0 1",
      "pergunta": "Capture a torre preta: o final de peões é ganho",
      "solucao": [
       "e1e8",
       "f8e8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "8/8/4kpp1/8/8/1P2KPP1/8/8 w - - 0 1",
      "pergunta": "Toque no peão passado afastado das brancas",
      "resposta": [
       "b3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/1K2P3/1p5k/8/8/8/8 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "b6b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/2k5/8/1p1K4/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "d2c2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Ruptura é…",
     "opcoes": [
      "Entregar peões para criar um peão passado",
      "Trocar as torres"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "8/8/kP6/2K5/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "c5c6"
     ]
    }
   ]
  },
  {
   "id": "4-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Dama contra peão",
   "icone": "👸",
   "ilustra": "coroa",
   "objetivo": "Parar um peão perto da promoção com a dama: ocupar ou vigiar a casa da promoção e trazer o rei.",
   "atividade": "Treino em duplas: dama contra peão na 2ª fileira (do lado dele). Quem tem a dama tenta capturar o peão; o outro tenta promover.",
   "abertura": "O peão está quase virando dama. A sua dama consegue parar?",
   "teoria": [
    {
     "fen": "7K/8/8/8/6Q1/2k5/3p4/8 w - - 0 1",
     "texto": "Dama contra um peão perto da promoção. O peão preto quer virar dama em d1. A primeira tarefa da dama branca é **vigiar** essa casa.",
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
     "fen": "7K/8/8/8/6Q1/2k5/3p4/8 w - - 0 1",
     "texto": "Sua vez: leve a dama branca para d1 e bloqueie o peão!",
     "pose": "curioso",
     "interativo": {
      "lance": "g4d1",
      "acerto": "Peão bloqueado!"
     }
    },
    {
     "fen": "7K/8/8/8/8/2k5/3p4/3Q4 b - - 0 1",
     "texto": "Com a dama em d1, o peão não anda mais. Agora o **rei branco** vem chegando, uma casa por lance, e no fim os dois juntos capturam o peão. A dama só precisa ficar de olho em d1 e no rei preto.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d1"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "g7",
        "f6",
        "e5",
        "d4"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/7K/8/8/8/4Q3/3p4/3k4 w - - 0 1",
     "texto": "Se não dá para bloquear de uma vez, a dama dá **xeques** e se aproxima, até o rei preto ser obrigado a ir para a **frente** do próprio peão, em d1. Aí o peão fica preso, e as brancas ganham um lance para trazer o rei.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "d1"
       ],
       "cor": "amarelo"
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
     "fen": "8/7K/8/8/8/4Q3/3p4/3k4 w - - 0 1",
     "texto": "A cada vez que o rei preto entra na frente do peão, o rei branco anda **uma casa**. Repete: xeque, rei preto na frente do peão, rei branco mais perto. Até capturar o peão ou dar mate.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "h7",
       "para": "g6",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Atenção: contra peão de **torre** ou de **bispo** já na 7ª fileira, com o rei branco longe, às vezes não dá para ganhar: o rei preto vai para o canto e ameaça afogamento. Com peão central, como o de d, a dama sempre vence.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama contra peão? **Vigie a casa da promoção**; se não der, dê xeques até o rei dele ficar na frente do peão; a cada vez, traga o rei uma casa mais perto.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dama contra peão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "K7/8/8/8/1Q6/5k2/4p3/8 w - - 0 1",
      "pergunta": "Pare o peão preto: leve a dama branca para e1",
      "solucao": [
       "b4e1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/7K/6Q1/8/8/2k5/1p6/8 w - - 0 1",
      "pergunta": "Pare o peão preto: leve a dama branca para b1",
      "solucao": [
       "g6b1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para parar o peão preto em d2, a dama branca vigia…",
      "opcoes": [
       "A casa d1",
       "A casa d8"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/K7/8/8/2Q5/4k3/5p2/8 w - - 0 1",
      "pergunta": "Pare o peão preto: leve a dama branca para f1",
      "solucao": [
       "c4f1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Depois de bloquear o peão, quem vem ajudar a capturá-lo?",
      "opcoes": [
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
     "fen": "7K/8/8/6Q1/8/1k6/2p5/8 w - - 0 1",
     "pergunta": "Pare o peão preto: leve a dama branca para c1",
     "solucao": [
      "g5c1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/K7/8/3Q4/6k1/6p1/8 w - - 0 1",
     "pergunta": "Pare o peão preto: leve a dama branca para g1",
     "solucao": [
      "d4g1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A dama dá xeques para quê?",
     "opcoes": [
      "Para obrigar o rei preto a ficar na frente do peão",
      "Só para fazer barulho"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Dama contra peão quase sempre…",
     "opcoes": [
      "Vence a dama",
      "Vence o peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "Torre contra peão",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Parar um peão com a torre: ficar atrás dele ou na frente, e cortar o rei adversário.",
   "atividade": "Treino em duplas: torre contra peão com os reis em lugares diferentes. Quem tem a torre tenta capturar o peão.",
   "abertura": "A torre é forte contra o peão, mas o rei dele ajuda. Vamos ver como parar!",
   "teoria": [
    {
     "fen": "5R2/7K/8/2k5/2p5/8/8/8 w - - 0 1",
     "texto": "A torre branca é mais forte **atrás** do peão: ela vigia todas as casas por onde ele passa.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "c3",
        "c2",
        "c1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "5R2/7K/8/2k5/2p5/8/8/8 w - - 0 1",
     "texto": "Sua vez: leve a torre branca para c8, atrás do peão preto!",
     "pose": "curioso",
     "interativo": {
      "lance": "f8c8",
      "acerto": "Atrás do peão!"
     }
    },
    {
     "fen": "7K/8/8/8/3k4/3p4/8/R7 w - - 0 1",
     "texto": "Outra ideia: ficar **na frente** do peão, na casa da promoção.",
     "pose": "pensativo",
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
     "fen": "inicial",
     "texto": "Se o rei branco estiver longe, a torre também pode **cortar** o rei preto numa coluna ou fileira.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: torre contra peão: **atrás do peão** ou na casa da promoção, e corte o rei!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Torre contra peão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1R6/8/8/8/5k2/4p3/8/K7 w - - 0 1",
      "pergunta": "Leve a torre branca para trás do peão preto, em e8",
      "solucao": [
       "b8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/8/8/1k6/2p5/8/6R1 w - - 0 1",
      "pergunta": "Leve a torre branca para a casa da promoção, c1",
      "solucao": [
       "g1c1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A torre contra o peão é mais forte…",
      "opcoes": [
       "Atrás do peão",
       "Do lado do peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "K7/8/8/8/6k1/5p2/1R6/8 w - - 0 1",
      "pergunta": "Leve a torre branca para f2 e bloqueie o peão preto",
      "solucao": [
       "b2f2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Cortar o rei com a torre quer dizer…",
      "opcoes": [
       "Não deixar o rei passar de uma coluna ou fileira",
       "Dar xeque toda hora"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7R/8/8/4k3/3p4/8/K7/8 w - - 0 1",
     "pergunta": "Leve a torre branca para trás do peão preto, em d8",
     "solucao": [
      "h8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/2k5/1p6/3K4/8/6R1 w - - 0 1",
     "pergunta": "Leve a torre branca para a casa da promoção, b1",
     "solucao": [
      "g1b1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem ajuda a torre a capturar o peão?",
     "opcoes": [
      "O rei branco",
      "O peão preto"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Torre contra peão sem os reis por perto:",
     "opcoes": [
      "A torre para o peão",
      "O peão sempre promove"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Afogamento: a armadilha do final",
   "icone": "🪤",
   "ilustra": "perigo",
   "objetivo": "Usar o afogamento para salvar uma posição perdida e, do outro lado, não cair nessa armadilha.",
   "atividade": "Partidas com dama contra torre (ou dama contra peões). Quem está perdendo procura um afogamento; quem está ganhando confere a cada lance se o rei do outro ainda tem lance.",
   "abertura": "Perdendo? Ainda dá para empatar com uma armadilha: o afogamento!",
   "teoria": [
    {
     "fen": "8/8/8/8/8/3q4/7R/k1K5 w - - 0 1",
     "texto": "As brancas estão perdendo. O rei branco quase não tem casas: só falta sumir a torre…",
     "pose": "apresentando",
     "ilustra": "perigo",
     "destaques": [
      {
       "casas": [
        "b1",
        "b2",
        "c2",
        "d1",
        "d2"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/8/8/8/3q4/7R/k1K5 w - - 0 1",
     "texto": "A torre branca se **sacrifica** com xeque em a2. O rei preto é obrigado a capturar…",
     "pose": "surpreso",
     "animacao": [
      "h2a2",
      "a1a2"
     ]
    },
    {
     "fen": "8/8/8/8/8/3q4/k7/2K5 w - - 0 1",
     "texto": "…e o rei branco não tem lance nenhum, sem estar em xeque. **Afogamento: empate!**",
     "pose": "atencao"
    },
    {
     "fen": "k7/8/K7/2q5/8/1R6/8/8 w - - 0 1",
     "texto": "Sua vez: salve o empate com um afogamento!",
     "pose": "curioso",
     "interativo": {
      "lance": "b3b8",
      "acerto": "Afogado: empate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: perdendo, procure o afogamento. Ganhando, confira sempre: **o rei dele ainda tem lance?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Afogamento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/2q5/K7/1R6/k7 w - - 0 1",
      "pergunta": "Salve o empate: deixe o rei branco afogado",
      "solucao": [
       "b2b1",
       "a1b1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/6q1/6Pk/8/8/5Q2/8 w - - 0 1",
      "pergunta": "Salve o empate: deixe o rei branco afogado",
      "solucao": [
       "f2h4",
       "h5h4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual lance da dama branca afoga o rei preto?",
      "opcoes": [
       "Dama para c7",
       "Dama para c8"
      ],
      "correta": 0,
      "fen": "k7/7Q/1K6/8/8/8/8/8 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/6RK/5q2/5P2/p7/8/8 w - - 0 1",
      "pergunta": "Salve o empate: deixe o rei branco afogado",
      "solucao": [
       "g6g8",
       "h8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem está ganhando precisa conferir…",
      "opcoes": [
       "Se o rei adversário ainda tem lance",
       "Se a dama está bonita"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Afogamento é…",
     "opcoes": [
      "Empate: o rei não está em xeque e não há lance",
      "Vitória de quem afogou"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Brancas jogam. Qual lance afoga o rei preto (e empata)?",
     "opcoes": [
      "Torre para g7",
      "Torre para h7"
     ],
     "correta": 0,
     "explicacao": "Com a torre em g7 o rei preto não tem lance e não está em xeque.",
     "fen": "7k/R7/5K2/8/8/8/8/8 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que a torre branca se sacrifica com xeque?",
     "opcoes": [
      "Para obrigar a captura e ficar sem lances",
      "Para ganhar a dama"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Ganhando com dama contra rei, o perigo é…",
     "opcoes": [
      "Afogar o rei adversário",
      "Dar mate rápido demais"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Torre atrás do peão passado",
   "icone": "🚂",
   "ilustra": "trem",
   "objetivo": "Colocar a torre atrás do peão passado: ela empurra o peão e fica cada vez mais forte.",
   "atividade": "Partidas com torre e peões de cada lado, com um peão passado. Regra da aula: a torre fica atrás do peão passado (o seu ou o do adversário).",
   "abertura": "A torre e o peão passado: lugar de torre é atrás dele!",
   "teoria": [
    {
     "fen": "r7/6k1/8/P7/8/8/6K1/7R w - - 0 1",
     "texto": "O peão branco de a5 é **passado**: nenhum peão preto pode pará-lo. Onde a torre branca fica melhor para ajudar? **Atrás dele!**",
     "pose": "apresentando",
     "ilustra": "trem",
     "destaques": [
      {
       "casas": [
        "a5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "r7/6k1/8/P7/8/8/6K1/7R w - - 0 1",
     "texto": "Sua vez: leve a torre branca para a1, atrás do peão!",
     "pose": "curioso",
     "interativo": {
      "lance": "h1a1",
      "acerto": "Torre atrás do peão!"
     }
    },
    {
     "fen": "r7/6k1/8/P7/8/8/6K1/R7 b - - 0 1",
     "texto": "Atrás do peão, a torre branca o empurra e o protege. E a cada passo que o peão dá, ela ganha **mais casas** na coluna. A torre preta, na frente do peão, vai perdendo casas.",
     "setas": [
      {
       "de": "a1",
       "para": "a4",
       "cor": "verde"
      }
     ],
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "r7/P5k1/8/8/8/8/6K1/R7 w - - 0 1",
     "texto": "Com o peão em a7, a torre preta fica **presa** em a8: se sair da coluna, o peão vira dama. E a torre branca continua livre, pronta para ajudar em outro lugar.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "vermelho"
      },
      {
       "casas": [
        "a1"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "R7/6k1/8/8/p7/8/1r4K1/8 w - - 0 1",
     "texto": "E contra o peão passado **do adversário**? Também atrás dele! Aqui a torre branca persegue o peão preto de a4 por trás, e quanto mais ele anda, mais casas a torre ganha para atacá-lo.",
     "pose": "pensativo",
     "setas": []
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão passado, seu ou dele? **Torre atrás!** Atrás do seu, ela empurra e prende a torre dele. Atrás do dele, ela persegue o peão.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Torre atrás",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1r4k1/8/8/1P6/8/8/6K1/7R w - - 0 1",
      "pergunta": "Leve a torre branca para b1, atrás do peão branco",
      "solucao": [
       "h1b1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Onde a torre fica melhor, junto ao peão passado?",
      "opcoes": [
       "Atrás dele",
       "Na frente dele"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2R5/6k1/8/8/3p4/7K/3r4/8 w - - 0 1",
      "pergunta": "Leve a torre branca para d8, atrás do peão preto",
      "solucao": [
       "c8d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que a torre atrás do peão fica mais forte?",
      "opcoes": [
       "Ganha mais casas a cada passo do peão",
       "Porque ela vale mais"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/2r3k1/8/8/2P5/8/8/4R1K1 w - - 0 1",
      "pergunta": "Leve a torre branca para c1, atrás do peão branco",
      "solucao": [
       "e1c1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/r5k1/8/8/P7/8/8/5R1K w - - 0 1",
     "pergunta": "Leve a torre branca para a1, atrás do peão branco",
     "solucao": [
      "f1a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/5R2/8/8/4p3/7K/4r3/8 w - - 0 1",
     "pergunta": "Leve a torre branca para e7, atrás do peão preto",
     "solucao": [
      "f7e7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Contra o peão passado do adversário, a torre fica…",
     "opcoes": [
      "Atrás dele também",
      "Longe dele"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Torre na frente do próprio peão passado…",
     "opcoes": [
      "Atrapalha o peão",
      "Ajuda o peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "Finais de torre: corte o rei",
   "icone": "✂️",
   "ilustra": "muro",
   "objetivo": "Usar a torre para cortar o rei adversário longe do peão passado.",
   "atividade": "Partidas de torre e peão contra torre. Quem tem o peão tenta cortar o rei adversário antes de avançar.",
   "abertura": "Uma muralha invisível: a torre corta o rei dele!",
   "teoria": [
    {
     "fen": "8/8/6k1/8/3P4/3K4/8/R7 w - - 0 1",
     "texto": "O rei preto quer chegar perto do peão branco. A torre branca pode **cortá-lo**.",
     "pose": "apresentando",
     "ilustra": "muro"
    },
    {
     "fen": "8/8/6k1/8/3P4/3K4/8/R7 w - - 0 1",
     "texto": "Sua vez: leve a torre branca para f1. O rei preto não poderá passar da coluna f!",
     "pose": "curioso",
     "interativo": {
      "lance": "a1f1",
      "acerto": "Rei cortado!"
     }
    },
    {
     "fen": "8/8/6k1/8/3P4/3K4/8/5R2 b - - 0 1",
     "texto": "Agora o rei branco e o peão avançam juntos, e o rei preto fica do outro lado.",
     "pose": "pensativo",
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
        "f8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Quanto **mais longe** o rei dele ficar cortado, mais fácil é vencer.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de avançar o peão, **corte o rei** adversário com a torre.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Corte o rei",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/7k/4P3/4K3/8/1R6 w - - 0 1",
      "pergunta": "Corte o rei preto: leve a torre branca para g1",
      "solucao": [
       "b1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/6k1/8/8/2P5/2K5/R7/8 w - - 0 1",
      "pergunta": "Corte o rei preto: leve a torre branca para e2",
      "solucao": [
       "a2e2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Cortar o rei serve para…",
      "opcoes": [
       "Manter o rei dele longe do peão",
       "Dar mate na hora"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/1k6/8/5P2/5K2/8/7R w - - 0 1",
      "pergunta": "Corte o rei preto: leve a torre branca para d1",
      "solucao": [
       "h1d1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A torre corta o rei numa…",
      "opcoes": [
       "Coluna ou fileira",
       "Diagonal"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/7k/8/8/3P4/3K4/1R6 w - - 0 1",
     "pergunta": "Corte o rei preto: leve a torre branca para f1",
     "solucao": [
      "b1f1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/k7/8/4P3/4K3/7R w - - 0 1",
     "pergunta": "Corte o rei preto: leve a torre branca para c1",
     "solucao": [
      "h1c1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Rei cortado longe do peão: vencer fica…",
     "opcoes": [
      "Mais fácil",
      "Mais difícil"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de avançar o peão, o melhor é…",
     "opcoes": [
      "Cortar o rei adversário",
      "Trocar as torres sempre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Pense no final: o plano",
   "icone": "🧠",
   "ilustra": "mapa",
   "objetivo": "Montar um plano para o final: ativar o rei, criar um peão passado, trocar as peças certas e não afogar.",
   "atividade": "Partidas a partir de finais sorteados. Antes do primeiro lance, cada aluno escreve o seu plano em uma frase.",
   "abertura": "No final, quem tem um plano ganha. Vamos montar o nosso!",
   "teoria": [
    {
     "fen": "6k1/pp4p1/8/8/4K3/8/PP4P1/8 w - - 0 1",
     "texto": "Todo final tem um **plano**. Quatro perguntas ajudam a achar o seu. A primeira: **meu rei está ativo?** No final, o rei vira uma peça de ataque. Aqui o rei branco, no centro, chega a todo lugar; o preto, no canto, demora.",
     "pose": "apresentando",
     "ilustra": "mapa",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "verde"
      },
      {
       "casas": [
        "g8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/pp2kppp/8/8/8/8/PPP1K1PP/8 w - - 0 1",
     "texto": "A segunda: **tenho ou posso criar um peão passado?** Aqui as brancas têm 3 peões contra 2 no lado da dama: avançando juntos, um deles vira passado.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "c2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "3r2k1/p4ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1",
     "texto": "A terceira: **vale trocar?** Com um peão a mais, trocar as torres leva a um final de reis e peões, onde o peão a mais costuma decidir.",
     "pose": "pensativo",
     "setas": [
      {
       "de": "d1",
       "para": "d8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "k7/8/1QK5/8/8/8/8/8 b - - 0 1",
     "texto": "A quarta: **cuidado com o afogamento!** Antes de cada lance no final, confira se o rei dele ainda tem lance. Aqui a dama branca acabou de afogar o rei preto: empate jogando a partida fora.",
     "pose": "atencao",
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
     "fen": "8/8/8/P3k3/8/8/4K3/8 w - - 0 1",
     "texto": "Sua vez: o rei preto está longe do peão. Ache o lance que vence!",
     "pose": "curioso",
     "interativo": {
      "lance": "a5a6",
      "acerto": "Plano certo: o peão corre!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, ative o rei, crie um peão passado, troque peças quando estiver na frente, e confira o afogamento antes de cada lance.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Plano",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual é a primeira pergunta do plano no final?",
      "opcoes": [
       "Meu rei está ativo?",
       "Quantas peças eu já capturei?"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/4k3/P7/8/8/1K6/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "a5a6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/K7/4p3/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "a5b4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Com um peão a mais e só as torres, o plano é…",
      "opcoes": [
       "Trocar as torres se o final de peões for ganho",
       "Nunca trocar nada"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Com dama contra rei, o maior cuidado é…",
      "opcoes": [
       "Não afogar",
       "Não dar xeque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/8/7P/3k4/8/8/K7 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "h5h6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Um peão passado afastado serve como…",
     "opcoes": [
      "Isca para puxar o rei adversário",
      "Escudo do rei"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "No final, o rei deve…",
     "opcoes": [
      "Ir para o centro e lutar",
      "Ficar no canto"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual destas NÃO é uma pergunta do plano?",
     "opcoes": [
      "Qual é a cor do meu tabuleiro?",
      "Posso criar um peão passado?"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: festival de finais",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar os finais do ano: mates básicos, quadrado, oposição, casas-chave, peão de torre, ruptura e afogamento.",
   "atividade": "Festival de finais: estações pela sala, cada uma com uma posição. Os alunos passam em duplas e anotam o lance.",
   "abertura": "Festival de finais: tudo o que a gente aprendeu no ano!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste ano: **mates básicos**, **quadrado**, **oposição**, **casas-chave**, **peão de torre**, **ruptura** e **afogamento**.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "4k3/8/4K3/8/8/8/6R1/8 w - - 0 1",
     "texto": "**Aula 3, Mate com torre: corte e oposição:** Os reis estão **frente a frente**, com uma casa entre eles. Agora o xeque da torre é mate!",
     "destaques": [
      {
       "casas": [
        "e6",
        "e8"
       ],
       "cor": "amarelo"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/3k4/8/8/3PK3/8/8/8 w - - 0 1",
     "texto": "**Aula 6, O rei escolta o peão:** Regra de ouro: o rei vai **na frente** do peão, não atrás dele.",
     "destaques": [
      {
       "casas": [
        "d5"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/4k3/8/8/2K1P3/8/8/8 w - - 0 1",
     "texto": "**Aula 10, As casas-chave:** As **casas-chave** do peão de e4 são d6, e6 e f6: **duas fileiras na frente** do peão.",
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
     "fen": "5k2/8/4KP2/8/8/8/8/8 w - - 0 1",
     "texto": "**Aula 13, Zugzwang: a obrigação de jogar:** Aqui o melhor lance é avançar o peão branco para f7: o rei preto fica **sem bons lances**.",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/5pp1/3k4/8/P2K4/8/5PP1/8 w - - 0 1",
     "texto": "**Aula 18, O peão passado afastado:** O peão branco de a4 é um **peão passado afastado**: está longe dos outros peões.",
     "destaques": [
      {
       "casas": [
        "a4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/6p1/1P6/8/8/K7 w - - 0 1",
     "texto": "**Aula 21, Corrida de peões: conte os lances:** Os dois peões correm para a promoção, e os reis estão longe demais para ajudar. Quem chega primeiro? É só **contar**. O peão branco precisa de **4 lances** para chegar a b8.",
     "destaques": [
      {
       "casas": [
        "b5",
        "b6",
        "b7",
        "b8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "5R2/7K/8/2k5/2p5/8/8/8 w - - 0 1",
     "texto": "**Aula 26, Torre contra peão:** A torre branca é mais forte **atrás** do peão: ela vigia todas as casas por onde ele passa.",
     "destaques": [
      {
       "casas": [
        "c3",
        "c2",
        "c1"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/6k1/8/3P4/3K4/8/5R2 b - - 0 1",
     "texto": "**Aula 29, Finais de torre: corte o rei:** Agora o rei branco e o peão avançam juntos, e o rei preto fica do outro lado.",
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
        "f8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/8/1kP5/4K3/8/8/8 w - - 0 1",
     "texto": "Lembra? O rei branco vai na frente do peão branco. Sua vez: ache o lance que vence!",
     "pose": "curioso",
     "interativo": {
      "lance": "e4d5",
      "acerto": "Oposição!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: no final, o rei luta, o peão vira dama e o afogamento é a última esperança!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/4Q3/8/8/8/1K6/8/k7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e7e1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/1p4K1/8/8/5k2/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "g6f5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/1P6/3K4/8/8/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "d6c6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/8/7P/2K5/8/8/8 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "h5h6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/2q5/K7/1R6/k7 w - - 0 1",
      "pergunta": "Salve o empate: deixe o rei branco afogado",
      "solucao": [
       "b2b1",
       "a1b1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/8/4K3/8/8/8/8/R7 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "a1a8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/2K3k1/p7/8 w - - 0 1",
     "pergunta": "Ache o único lance que empata",
     "solucao": [
      "c3b2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k5/8/8/8/3K4/7P/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "d4e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Peão de torre com o rei adversário no canto:",
     "opcoes": [
      "Empate",
      "Vitória de quem tem o peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "4-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Encerrar o ano com um torneio e uma última olhada nos finais.",
   "atividade": "Torneio de encerramento em 5 rodadas (sistema suíço) e entrega dos certificados do ano.",
   "abertura": "Último dia do ano: torneio e festa!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Último dia: **torneio de encerramento**! Lembre: no final, o rei luta.",
     "pose": "apresentando",
     "ilustra": "trofeu"
    },
    {
     "fen": "8/8/8/7k/2P5/8/8/K7 b - - 0 1",
     "texto": "**Aula 5, A regra do quadrado:** O peão branco quer chegar a c8. Desenhe um **quadrado** do peão até a última fileira.",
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
     "pose": "pensativo"
    },
    {
     "fen": "8/1k6/8/PK6/8/8/8/8 w - - 0 1",
     "texto": "**Aula 12, O peão de torre:** Com o peão na coluna a, o rei branco não consegue empurrar o rei preto **para o lado**: não existe lado!",
     "destaques": [
      {
       "casas": [
        "a8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1",
     "texto": "**Aula 20, Ruptura: o peão que abre caminho:** A ideia: sacrificar um peão para abrir caminho, e outro peão passa direto para a promoção.",
     "destaques": [
      {
       "casas": [
        "b6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r7/6k1/8/P7/8/8/6K1/7R w - - 0 1",
     "texto": "**Aula 28, Torre atrás do peão passado:** O peão branco de a5 é **passado**: nenhum peão preto pode pará-lo. Onde a torre branca fica melhor para ajudar? **Atrás dele!**",
     "destaques": [
      {
       "casas": [
        "a5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Antes de cada lance no final, conte: oposição, quadrado, casas-chave. E não afogue!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Parabéns pelo ano! Agora vocês sabem ganhar os finais. Bom torneio!",
     "pose": "comemorando"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/R7/8/7K/8/7k w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a5a1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/P5k1/8/3K4 w - - 0 1",
      "pergunta": "Ache o único lance que vence",
      "solucao": [
       "a3a4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5p2/8/8/8/3k4/6K1 w - - 0 1",
      "pergunta": "Ache o único lance que empata",
      "solucao": [
       "g1f2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3K4/4p3/8/8/8/8/4P3/2k5 w - - 0 1",
     "pergunta": "Capture o peão preto com o rei branco",
     "solucao": [
      "d8e7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/8/2KP4/8/8/8/8/8 w - - 0 1",
     "pergunta": "Ache o único lance que vence",
     "solucao": [
      "d6d7"
     ]
    }
   ]
  }
 ],
 "extras": [
  {
   "id": "4-x01",
   "extra": true,
   "titulo": "Visualização: xadrez de olhos fechados",
   "icone": "🙈",
   "ilustra": "lupa",
   "objetivo": "Treinar a visualização: acompanhar lances ditados e ver a posição na cabeça, sem mexer nas peças.",
   "atividade": "Xadrez às cegas em duplas: um aluno joga de costas para o tabuleiro e dita os lances em voz alta; o colega mexe as peças. Comecem com 5 lances e aumentem a cada rodada.",
   "abertura": "Hoje vamos jogar xadrez com a cabeça: de olhos fechados!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "**Visualizar** é ver o tabuleiro na cabeça. Os bons jogadores imaginam vários lances antes de mexer uma peça.",
     "pose": "apresentando",
     "ilustra": "lupa"
    },
    {
     "fen": "inicial",
     "texto": "Para isso, cada casa tem um nome: a **coluna** (letra) e a **fileira** (número). Esta é a casa e4.",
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
     "texto": "Truque: a casa do canto à direita de cada jogador é **clara** (h1 e a8). A dama começa na casa da sua cor: a dama branca em d1, a dama preta em d8.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "h1",
        "a8"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "d1",
        "d8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Sua vez: jogue o lance que eu ditar. **1.e4**: o peão branco do rei anda duas casas.",
     "pose": "curioso",
     "interativo": {
      "lance": "e2e4",
      "acerto": "Isso! O peão branco foi para e4."
     }
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "Agora acompanhe: **2.Cf3 Cc6 3.Bc4**. Primeiro com os olhos, depois tente repetir de cabeça.",
     "animacao": [
      "g1f3",
      "b8c6",
      "f1c4"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
     "texto": "Feche os olhos: onde está o bispo branco? Em c4! Ele olha para f7, a casa fraca perto do rei preto.",
     "destaques": [
      {
       "casas": [
        "c4"
       ],
       "cor": "amarelo"
      },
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
     "texto": "No **xadrez às cegas**, um jogador fica de costas e dita os lances em voz alta. Comece com poucos lances e vá aumentando.",
     "pose": "aprovando",
     "ilustra": "silencio"
    }
   ],
   "exercicios": {
    "instrucao": "Siga os lances de cabeça",
    "itens": [
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "De cabeça, sem mexer: 1.e4 e5 2.Cf3 Cc6 3.Bc4. Toque na casa onde está agora o bispo branco que saiu de f1.",
      "resposta": [
       "c4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "De cabeça, sem mexer: 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Bg5. Toque na casa onde está agora o bispo branco que saiu de c1.",
      "resposta": [
       "g5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "De cabeça, sem mexer: 1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4. Toque na casa onde está agora o cavalo branco que saiu de g1.",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "De cabeça: 1.e4 e5 2.Bc4 Cc6 3.Dh5 Cf6 4.Dxf7. O que aconteceu?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 1,
      "explicacao": "É o mate do pastor: a dama branca captura em f7, protegida pelo bispo branco de c4.",
      "fen": "inicial"
     },
     {
      "tipo": "casa",
      "fen": "6k1/2r1q1pp/8/8/8/8/6PP/1N4K1 w - - 0 1",
      "pergunta": "Imagine o cavalo branco indo de b1 para c3 e depois para d5. Toque numa peça preta que ele atacaria em d5.",
      "resposta": [
       "e7",
       "c7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "inicial",
     "pergunta": "De cabeça, sem mexer: 1.e4 e5 2.Cf3 Cc6 3.Bb5 a6 4.Bxc6 dxc6. Toque na casa onde está agora o peão preto que capturou o bispo branco.",
     "resposta": [
      "c6"
     ]
    },
    {
     "tipo": "casa",
     "fen": "inicial",
     "pergunta": "De cabeça, sem mexer: 1.d4 Cf6 2.c4 g6 3.Cc3 Bg7 4.e4 d6 5.Cf3 O-O. Toque na casa onde está agora o rei preto.",
     "resposta": [
      "g8"
     ]
    },
    {
     "tipo": "casa",
     "fen": "2k5/pp3p1p/8/8/8/8/PP6/2K3N1 w - - 0 1",
     "pergunta": "Imagine o cavalo branco indo de g1 para f3 e depois para g5. Toque numa peça preta que ele atacaria em g5.",
     "resposta": [
      "h7",
      "f7"
     ]
    }
   ]
  }
 ]
};
