// Gerado por ferramentas/gera-aulas.js 3 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['3'] = {
 "serie": "3",
 "nome": "3º ano",
 "idade": "8 e 9 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano das táticas: garfo e cravada no 1º bimestre; espeto, ataque descoberto e xeque duplo no 2º; remoção do defensor, desvio, atração e sobrecarga no 3º; mates em 1 e em 2 no 4º. Cada aula: 20 a 25 minutos de teoria e o resto é prática (exercícios e partidas).",
 "bimestres": [
  "Revisão, garfos e cravadas",
  "Espeto, ataque descoberto e xeque duplo",
  "Remoção do defensor e desvio",
  "Mate em 1 e mate em 2"
 ],
 "aulas": [
  {
   "id": "3-01",
   "semana": 1,
   "bimestre": 1,
   "revisaoGeral": true,
   "titulo": "Revisão geral: as peças e as regras",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate e os lances especiais.",
   "atividade": "Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances especiais quando aparecerem.",
   "abertura": "Bem-vindos ao 3º ano! Este é o ano das táticas, mas antes a gente relembra tudo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Bem-vindos ao 3º ano, o ano das **táticas**! Antes, vamos relembrar tudo do começo.",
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
     "texto": "Neste ano, a gente aprende as **táticas**: lances espertos que ganham peças, como o garfo e a cravada. Resumo de hoje: cada peça tem o seu movimento, o rei nunca fica em xeque e o objetivo é o xeque-mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Relembrando",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/8/2N5/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "d2",
       "e3",
       "b2",
       "a3",
       "d6",
       "e5",
       "b6",
       "a5"
      ],
      "origem": "c4"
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
      "pergunta": "Qual peça nunca pode ser capturada?",
      "opcoes": [
       "O rei",
       "A dama",
       "A torre"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/4K3/8/8/8/7R/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h2h8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/5P2/8/8/8/8/8/7K w - - 0 1",
      "pergunta": "Promova o peão branco: escolha a dama",
      "solucao": [
       "f7f8q"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7k/8/8/8/4R3/8/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa onde a torre branca pode ir",
     "resposta": [
      "f4",
      "g4",
      "h4",
      "d4",
      "c4",
      "b4",
      "a4",
      "e3",
      "e2",
      "e1",
      "e5",
      "e6",
      "e7",
      "e8"
     ],
     "origem": "e4"
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/2Q5/8 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "c2c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No roque, quais peças andam juntas?",
     "opcoes": [
      "O rei e a torre",
      "O rei e a dama"
     ],
     "correta": 0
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
   "id": "3-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "Revisão: o valor das peças e as trocas",
   "icone": "🪙",
   "ilustra": "moedas",
   "objetivo": "Relembrar quanto vale cada peça e saber quando uma troca é boa ou ruim.",
   "atividade": "Partidas com placar de pontos: a cada captura, a dupla anota os pontos ganhos e perdidos.",
   "abertura": "Cada peça tem um valor. Quem sabe contar, troca bem!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Cada peça tem um **valor**: peão 1, cavalo 3, bispo 3, torre 5 e dama 9.",
     "pose": "apresentando",
     "ilustra": "moedas"
    },
    {
     "fen": "inicial",
     "texto": "O rei não tem preço: se ele cair, acabou o jogo!",
     "destaques": [
      {
       "casas": [
        "e1",
        "e8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "6k1/5r2/8/8/2B5/8/8/6K1 w - - 0 1",
     "texto": "Troca boa: o bispo branco (3) captura a torre preta (5). Ganho de 2 pontos!",
     "animacao": [
      "c4f7",
      "g8f7"
     ]
    },
    {
     "fen": "2b4k/1p6/8/8/8/1Q6/8/6K1 w - - 0 1",
     "texto": "Troca ruim: a dama branca (9) captura um peão (1) e o bispo preto captura a dama.",
     "pose": "atencao",
     "animacao": [
      "b3b7",
      "c8b7"
     ]
    },
    {
     "fen": "7k/6rp/8/8/8/8/1B6/6K1 w - - 0 1",
     "texto": "Sua vez: troque o bispo branco pela torre preta, capturando em ==g7==.",
     "pose": "curioso",
     "interativo": {
      "lance": "b2g7",
      "acerto": "Troca boa!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de trocar, some os pontos. Dê peça barata, ganhe peça cara!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Valor das peças",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quanto vale a torre?",
      "opcoes": [
       "5 pontos",
       "3 pontos",
       "9 pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Trocar o seu bispo pela torre do adversário é…",
      "opcoes": [
       "Bom: você ganha 2 pontos",
       "Ruim: você perde 2 pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/4p3/3r4/8/2N5/8/6K1 w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "c3d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Vale a pena a dama branca capturar o peão preto de d7?",
      "opcoes": [
       "Não: o bispo preto captura a dama",
       "Sim, peão de graça"
      ],
      "correta": 0,
      "fen": "2b3k1/3p4/8/8/8/3Q4/8/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Cavalo (3) por dama (9): quantos pontos você ganha?",
      "opcoes": [
       "6",
       "3",
       "9"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5p2/4q3/8/8/8/8/4R1K1 w - - 0 1",
     "pergunta": "Capture a dama preta",
     "solucao": [
      "e1e6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual troca é boa para você?",
     "opcoes": [
      "O seu bispo pela torre dele",
      "A sua torre pelo bispo dele",
      "A sua dama pelo cavalo dele"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Um cavalo e um bispo juntos valem…",
     "opcoes": [
      "6 pontos",
      "10 pontos"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "7k/5rp1/8/8/2B5/8/8/6K1 w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "c4f7"
     ]
    }
   ]
  },
  {
   "id": "3-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "Revisão: peças penduradas e a pergunta mágica",
   "icone": "🕵️",
   "ilustra": "lupa",
   "objetivo": "Achar peças penduradas (atacadas e sem defesa) dos dois lados e perguntar, a cada lance, o que o adversário ameaça.",
   "atividade": "Partidas com a pergunta mágica: antes de jogar, o aluno diz em voz alta o que o outro ameaça.",
   "abertura": "Antes de cada lance, duas perguntas: o que ele ameaça? Tem peça pendurada?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Antes de cada lance, duas perguntas: **o que ele ameaça?** e **tem peça pendurada?**",
     "pose": "pensativo",
     "ilustra": "lupa"
    },
    {
     "fen": "6k1/5p2/8/8/4b3/8/8/4R1K1 w - - 0 1",
     "texto": "Peça **pendurada** é a que está atacada e ninguém defende. O bispo preto está assim!",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "vermelho"
      }
     ],
     "setas": [
      {
       "de": "e1",
       "para": "e4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5p2/8/8/4b3/8/8/4R1K1 w - - 0 1",
     "texto": "Sua vez: capture o bispo preto pendurado, levando a torre branca para ==e4==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e1e4",
      "acerto": "Bispo de graça!"
     }
    },
    {
     "fen": "6k1/8/8/8/1q3B2/2N5/8/6K1 w - - 0 1",
     "texto": "Agora é o contrário: a dama preta ameaça o cavalo branco, que está sem defesa.",
     "pose": "atencao",
     "setas": [
      {
       "de": "b4",
       "para": "c3",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/8/8/8/1q3B2/2N5/8/6K1 w - - 0 1",
     "texto": "Sua vez: salve o cavalo branco, levando ele para ==d5==.",
     "pose": "curioso",
     "interativo": {
      "lance": "c3d5",
      "acerto": "Cavalo salvo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: capture o que está pendurado do lado dele e salve o que está pendurado do seu.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Pendurada?",
    "itens": [
     {
      "tipo": "casa",
      "fen": "3r2k1/8/8/8/8/2NB4/8/6K1 w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/p7/2n5/8/8/8/8/2R3K1 w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "c1c6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça preta está pendurada?",
      "opcoes": [
       "O bispo preto",
       "O cavalo preto"
      ],
      "correta": 0,
      "fen": "6k1/1p6/2nb4/8/8/8/8/3R2K1 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/1b6/8/8/4N3/8/6P1/6K1 w - - 0 1",
      "pergunta": "Salve o cavalo branco do bispo preto: leve ele para g5",
      "solucao": [
       "e4g5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a pergunta mágica?",
      "opcoes": [
       "O que ele ameaça?",
       "Quanto tempo falta?"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/2p5/8/8/1b6/8/8/4Q1K1 w - - 0 1",
     "pergunta": "Capture o bispo preto",
     "solucao": [
      "e1b4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/3n4/8/2B5/8/6P1/6K1 w - - 0 1",
     "pergunta": "Salve o bispo branco do cavalo preto: leve ele para b3",
     "solucao": [
      "c4b3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma peça pendurada é…",
     "opcoes": [
      "Uma peça atacada e sem defesa",
      "Uma peça que não pode se mexer"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "6k1/8/3q4/1B6/8/8/3R4/6K1 w - - 0 1",
     "pergunta": "Toque na peça branca que a dama preta ataca",
     "resposta": [
      "d2"
     ]
    }
   ]
  },
  {
   "id": "3-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "O garfo do cavalo",
   "icone": "🍴",
   "ilustra": "garfo",
   "objetivo": "Achar garfos de cavalo com xeque: o rei precisa fugir e o cavalo captura a outra peça.",
   "atividade": "Gincana do garfo: nas partidas, cada garfo de cavalo encontrado vale uma estrela no quadro.",
   "abertura": "O cavalo é o rei do garfo. Hoje vamos caçar garfos com xeque!",
   "teoria": [
    {
     "fen": "2b5/2k5/8/8/3N4/2r5/8/1K6 w - - 0 1",
     "texto": "O cavalo é o rei do **garfo**: ele ataca em várias direções ao mesmo tempo.",
     "pose": "apresentando",
     "ilustra": "garfo"
    },
    {
     "fen": "2b5/2k5/8/8/3N4/2r5/8/1K6 w - - 0 1",
     "texto": "O cavalo branco pula para b5: dá xeque no rei preto e ataca a torre preta!",
     "animacao": [
      "d4b5"
     ]
    },
    {
     "fen": "2b5/2k5/8/1N6/8/2r5/8/1K6 b - - 0 1",
     "texto": "O rei preto precisa fugir primeiro. Depois, o cavalo branco captura a torre.",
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
     "texto": "Garfo **real**: xeque no rei e ataque na dama. É o garfo mais forte de todos!",
     "pose": "surpreso",
     "animacao": [
      "c4d6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Dica: procure as casas de onde o cavalo dá xeque. Alguma delas ataca outra peça?",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: garfo com xeque não tem defesa. O rei foge e o cavalo captura!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfo do cavalo",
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
     "fen": "8/4k3/8/8/3r3N/b7/8/6K1 w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "h4f5"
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
    },
    {
     "tipo": "autoral",
     "fen": "8/3q4/k1N5/8/8/8/8/6K1 w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "c6b8"
     ]
    }
   ]
  },
  {
   "id": "3-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "Garfo de todas as peças",
   "icone": "🔱",
   "ilustra": "garfo",
   "objetivo": "Fazer garfos com o peão, o bispo, a torre e a dama, e não só com o cavalo.",
   "atividade": "Partidas com desafio: tentar fazer um garfo com uma peça que não seja o cavalo.",
   "abertura": "Não é só o cavalo: toda peça pode garfar!",
   "teoria": [
    {
     "fen": "k7/8/8/8/3n1n2/8/4P3/1K6 w - - 0 1",
     "texto": "Toda peça pode fazer **garfo**. O peão branco, por exemplo, ataca duas casas!",
     "pose": "apresentando",
     "ilustra": "garfo"
    },
    {
     "fen": "k7/8/8/8/3n1n2/8/4P3/1K6 w - - 0 1",
     "texto": "O peão branco avança e ataca os dois cavalos pretos. Um deles vai cair!",
     "animacao": [
      "e2e3"
     ]
    },
    {
     "fen": "1k6/r7/8/4n3/8/B1K5/8/8 w - - 0 1",
     "texto": "O bispo branco também garfa: em d6, ele dá xeque e ataca o cavalo preto.",
     "animacao": [
      "a3d6"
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
     "texto": "A torre e até o rei fazem garfo. Procure sempre duas peças na mira!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: qualquer peça garfa. O garfo de peão é ótimo: o peão vale pouco!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfos",
    "itens": [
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
      "fen": "8/8/4k3/8/8/8/r1B1n3/5K2 w - - 0 1",
      "pergunta": "Faça o garfo com o bispo branco",
      "solucao": [
       "c2b3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/8/1R6/8/n1b5/5K2/8 w - - 0 1",
      "pergunta": "Faça o garfo com a torre branca",
      "solucao": [
       "b5c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/b7/1n1Q4/8/1K6 w - - 0 1",
      "pergunta": "Faça o garfo com a dama branca",
      "solucao": [
       "d3c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças podem fazer garfo?",
      "opcoes": [
       "Todas as peças",
       "Só o cavalo"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/7k/8/5b1n/8/5KP1/8 w - - 0 1",
     "pergunta": "Faça o garfo com o peão branco",
     "solucao": [
      "g2g3"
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
     "tipo": "autoral",
     "fen": "2k5/8/8/8/6b1/4K3/n7/7Q w - - 0 1",
     "pergunta": "Faça o garfo com a dama branca",
     "solucao": [
      "h1a8"
     ]
    }
   ]
  },
  {
   "id": "3-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "A cravada",
   "icone": "📌",
   "ilustra": "alfinete",
   "objetivo": "Cravar uma peça na frente do rei: ela não pode sair do lugar, e vira alvo fácil.",
   "atividade": "Partidas com caça à cravada: quem cravar uma peça do adversário marca um ponto extra.",
   "abertura": "Hoje a gente prende peças com um alfinete: a cravada!",
   "teoria": [
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "A **cravada** prende uma peça na frente do rei, como um alfinete.",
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
     "texto": "A torre preta não pode sair: o rei ficaria em xeque, e isso é proibido!",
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
     "fen": "4k3/5r2/6B1/8/8/8/1K2n3/8 b - - 0 1",
     "texto": "Peça cravada é alvo fácil: o bispo branco captura a torre na próxima jogada.",
     "animacao": [
      "e8d8",
      "g6f7"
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
     "fen": "inicial",
     "texto": "Bispo, torre e dama cravam, porque andam em linha. Cavalo, rei e peão não cravam.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: alinhe a sua peça com a peça dele e o rei. A peça do meio fica presa!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Crave!",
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
      "fen": "8/2n2k2/1R6/8/8/8/3K4/5b2 w - - 0 1",
      "pergunta": "Crave o cavalo preto com a torre branca",
      "solucao": [
       "b6b7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças podem cravar?",
      "opcoes": [
       "Bispo, torre e dama",
       "Cavalo e peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2k3b1/3n4/7Q/8/8/8/8/3K4 w - - 0 1",
      "pergunta": "Crave o bispo preto com a dama branca",
      "solucao": [
       "h6h8"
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
     "fen": "3b4/8/4n2k/8/8/8/8/Q2K4 w - - 0 1",
     "pergunta": "Crave o cavalo preto com a dama branca",
     "solucao": [
      "a1a6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma peça cravada na frente do rei pode sair do lugar?",
     "opcoes": [
      "Não: deixaria o rei em xeque",
      "Sim, quando quiser"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "8/7k/6r1/1B6/8/8/8/n2K4 w - - 0 1",
     "pergunta": "Crave a torre preta com o bispo branco",
     "solucao": [
      "b5d3"
     ]
    }
   ]
  },
  {
   "id": "3-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Cravada contra a dama e o ataque à peça cravada",
   "icone": "📍",
   "ilustra": "alfinete",
   "objetivo": "Cravar uma peça na frente da dama (cravada relativa) e atacar a peça cravada com um peão.",
   "atividade": "Partidas com a regra do alfinete: quem cravar uma peça tenta atacá-la de novo, de preferência com um peão.",
   "abertura": "A cravada também funciona contra a dama. E a peça cravada vira alvo!",
   "teoria": [
    {
     "fen": "8/8/k7/q7/7B/1Kn5/8/8 w - - 0 1",
     "texto": "Às vezes, atrás da peça cravada não está o rei, e sim a **dama**.",
     "pose": "apresentando",
     "ilustra": "alfinete"
    },
    {
     "fen": "8/8/k7/q7/7B/1Kn5/8/8 w - - 0 1",
     "texto": "O bispo branco vai para e1 e crava o cavalo preto na frente da dama preta.",
     "animacao": [
      "h4e1"
     ]
    },
    {
     "fen": "8/8/k7/q7/8/1Kn5/8/4B3 b - - 0 1",
     "texto": "Se o cavalo sair, o bispo captura a dama. Sair é permitido, mas custa caro: é a cravada **relativa**.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e1",
       "para": "a5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/k7/5B2/8/8/8/3nK3/2q5 w - - 0 1",
     "texto": "Sua vez: crave o cavalo preto contra a dama com o bispo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "f6g5",
      "acerto": "Cravada!"
     }
    },
    {
     "fen": "4k3/1p6/2n5/1B6/3P4/8/8/6K1 w - - 0 1",
     "texto": "Peça cravada é alvo: ataque ela com um peão! O cavalo preto não pode fugir.",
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
     "fen": "4k3/1p6/2n5/1B6/3P4/8/8/6K1 w - - 0 1",
     "texto": "Sua vez: ataque o cavalo preto cravado, avançando o peão branco até ==d5==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d5",
      "acerto": "O cavalo está perdido!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: cravou? Agora ataque a peça cravada, de preferência com um peão!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cravada contra a dama",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/q7/3k4/8/7B/4nK2/8/8 w - - 0 1",
      "pergunta": "Crave o cavalo preto com o bispo branco",
      "solucao": [
       "h4f2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/k7/1R6/8/8/4n1q1/4K3/8 w - - 0 1",
      "pergunta": "Crave o cavalo preto com a torre branca",
      "solucao": [
       "b6b3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na cravada relativa, a peça que fica atrás é…",
      "opcoes": [
       "A dama ou outra peça valiosa",
       "O rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6q1/k7/8/8/8/6nK/8/3R4 w - - 0 1",
      "pergunta": "Crave o cavalo preto com a torre branca",
      "solucao": [
       "d1g1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O cavalo preto está cravado. Contra qual peça?",
      "opcoes": [
       "A dama preta",
       "O rei preto"
      ],
      "correta": 0,
      "fen": "3q2k1/8/5n2/6B1/8/8/8/6K1 w - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "2k5/8/8/8/8/8/4nKB1/3q4 w - - 0 1",
     "pergunta": "Crave o cavalo preto com o bispo branco",
     "solucao": [
      "g2f3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/3k4/8/4R3/8/5n1q/5K2/8 w - - 0 1",
     "pergunta": "Crave o cavalo preto com a torre branca",
     "solucao": [
      "e5e3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Atrás da peça cravada está o rei. A cravada é…",
     "opcoes": [
      "Absoluta: a peça não pode sair",
      "Relativa: a peça pode sair"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é a melhor peça para atacar uma peça cravada?",
     "opcoes": [
      "O peão, porque vale pouco",
      "A dama, porque é forte"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "Revisão e mini-torneio do 1º bimestre",
   "icone": "🏆",
   "ilustra": "coroa",
   "objetivo": "Revisar garfos e cravadas e jogar o primeiro mini-torneio do ano.",
   "atividade": "Mini-torneio da turma em 3 rodadas (sistema suíço). Cada garfo ou cravada feito na partida vale um aplauso!",
   "abertura": "Revisão rápida e depois: mini-torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **garfo** (atacar duas peças) e **cravada** (prender uma peça na frente de outra).",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "6k1/5r2/8/8/2B5/8/8/6K1 w - - 0 1",
     "texto": "**Aula 2, Revisão: o valor das peças e as trocas:** Troca boa: o bispo branco (3) captura a torre preta (5). Ganho de 2 pontos!",
     "animacao": [
      "c4f7",
      "g8f7"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "6k1/5p2/8/8/4b3/8/8/4R1K1 w - - 0 1",
     "texto": "**Aula 3, Revisão: peças penduradas e a pergunta mágica:** Peça **pendurada** é a que está atacada e ninguém defende. O bispo preto está assim!",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "vermelho"
      }
     ],
     "setas": [
      {
       "de": "e1",
       "para": "e4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "2b5/2k5/8/8/3N4/2r5/8/1K6 w - - 0 1",
     "texto": "**Aula 4, O garfo do cavalo:** O cavalo branco pula para b5: dá xeque no rei preto e ataca a torre preta!",
     "animacao": [
      "d4b5"
     ]
    },
    {
     "fen": "k7/8/8/8/3n1n2/8/4P3/1K6 w - - 0 1",
     "texto": "**Aula 5, Garfo de todas as peças:** O peão branco avança e ataca os dois cavalos pretos. Um deles vai cair!",
     "animacao": [
      "e2e3"
     ]
    },
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "**Aula 6, A cravada:** O bispo branco vai para g6. Agora a torre preta está na frente do rei preto.",
     "animacao": [
      "f5g6"
     ]
    },
    {
     "fen": "8/8/k7/q7/7B/1Kn5/8/8 w - - 0 1",
     "texto": "**Aula 7, Cravada contra a dama e o ataque à peça cravada:** O bispo branco vai para e1 e crava o cavalo preto na frente da dama preta.",
     "animacao": [
      "h4e1"
     ]
    },
    {
     "fen": "8/7k/4N1q1/8/8/8/8/K7 w - - 0 1",
     "texto": "Garfo: o cavalo branco dá xeque no rei preto e ataca a dama preta ao mesmo tempo.",
     "animacao": [
      "e6f8"
     ]
    },
    {
     "fen": "k7/8/3n4/3r4/8/8/8/K2B4 w - - 0 1",
     "texto": "Cravada: o bispo branco prende o cavalo preto na frente do rei preto.",
     "animacao": [
      "d1f3"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: em cada lance, procure um garfo ou uma cravada. Bom mini-torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfo ou cravada",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/6N1/3r1k2/8/8/8/7b/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "g7e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/k7/1r6/6n1/8/B7/8/7K w - - 0 1",
      "pergunta": "Crave a torre preta com o bispo branco",
      "solucao": [
       "a3c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6r1/4k3/8/B7/8/n7/8/3K4 w - - 0 1",
      "pergunta": "Faça o garfo com o bispo branco",
      "solucao": [
       "a5b4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/n4b2/3K4/2R5/8 w - - 0 1",
      "pergunta": "Crave o cavalo preto com a torre branca",
      "solucao": [
       "c2a2"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7r/8/5k2/8/8/6b1/K2N4/8 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "d2e4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4N3/3q3k/8/8/8/7r/8/K7 w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "e8f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/2n5/4k3/3r4/8/6K1/2B5/8 w - - 0 1",
     "pergunta": "Crave a torre preta com o bispo branco",
     "solucao": [
      "c2b3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/4k3/8/7R/8/8/n3b2K/8 w - - 0 1",
     "pergunta": "Faça o garfo com a torre branca",
     "solucao": [
      "h5e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/k1n4b/8/1Q6/8/7K/8 w - - 0 1",
     "pergunta": "Crave o cavalo preto com a dama branca",
     "solucao": [
      "b4d6"
     ]
    }
   ]
  },
  {
   "id": "3-09",
   "semana": 9,
   "bimestre": 2,
   "titulo": "O espeto",
   "icone": "🍢",
   "ilustra": "alvo",
   "objetivo": "Atacar uma peça valiosa (de preferência o rei) que, ao sair da frente, deixa outra peça para ser capturada.",
   "atividade": "Partidas com caça ao espeto: quando o rei ou a dama ficarem na mesma linha de outra peça, a dupla para e procura o espeto.",
   "abertura": "Hoje a gente espeta duas peças numa linha só!",
   "teoria": [
    {
     "fen": "b3k3/6R1/8/8/8/8/5K2/8 w - - 0 1",
     "texto": "O **espeto** é a cravada ao contrário: a peça mais valiosa fica na frente.",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "b3k3/6R1/8/8/8/8/5K2/8 w - - 0 1",
     "texto": "A torre branca dá xeque em g8. O rei preto precisa sair da frente…",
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
     "texto": "O espeto com xeque é o mais forte: o rei é obrigado a sair da frente.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei ou dama na mesma linha de outra peça? Procure o espeto!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Espeto",
    "itens": [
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
     },
     {
      "tipo": "multipla",
      "pergunta": "No espeto, a peça mais valiosa fica…",
      "opcoes": [
       "Na frente",
       "Atrás"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/b4k2/8/8/1K6/7R/8 w - - 0 1",
      "pergunta": "Faça o espeto com a torre branca",
      "solucao": [
       "h2h6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/3r4/4k3/8/8/8/6B1/6K1 w - - 0 1",
     "pergunta": "Faça o espeto com o bispo branco",
     "solucao": [
      "g2h3"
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
     "tipo": "autoral",
     "fen": "8/4k2b/2R5/8/8/8/8/3K4 w - - 0 1",
     "pergunta": "Faça o espeto com a torre branca",
     "solucao": [
      "c6c7"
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
    }
   ]
  },
  {
   "id": "3-10",
   "semana": 10,
   "bimestre": 2,
   "titulo": "Cravada ou espeto?",
   "icone": "⚖️",
   "ilustra": "alfinete",
   "objetivo": "Diferenciar a cravada (a peça barata na frente) do espeto (a peça valiosa na frente) e usar as duas.",
   "atividade": "Partidas com o desafio da linha: a cada lance, procurar duas peças do adversário na mesma linha.",
   "abertura": "Cravada e espeto moram na mesma linha. Qual é qual?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Cravada e espeto usam a mesma linha. A diferença é **quem está na frente**.",
     "pose": "pensativo",
     "ilustra": "alfinete"
    },
    {
     "fen": "2n4k/6r1/8/B7/8/8/5K2/8 w - - 0 1",
     "texto": "Cravada: o bispo branco ataca a torre preta, e atrás dela está o rei preto.",
     "animacao": [
      "a5c3"
     ]
    },
    {
     "fen": "2r5/3k4/8/7B/8/6K1/8/8 w - - 0 1",
     "texto": "Espeto: o bispo branco ataca o rei preto, e atrás dele está a torre preta.",
     "animacao": [
      "h5g4"
     ]
    },
    {
     "fen": "8/n7/k4b2/8/7R/6K1/8/8 w - - 0 1",
     "texto": "Sua vez: crave o bispo preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "h4h6",
      "acerto": "Cravada!"
     }
    },
    {
     "fen": "r3k3/8/8/8/8/7Q/8/4K3 w - - 0 1",
     "texto": "Sua vez: faça o espeto com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "h3h8",
      "acerto": "Espeto!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: mesma linha, duas táticas. A cravada prende, o espeto empurra!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cravada ou espeto",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "n7/k7/8/2r5/8/8/1B2K3/8 w - - 0 1",
      "pergunta": "Crave a torre preta com o bispo branco",
      "solucao": [
       "b2d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7Q/8/4k3/8/8/6K1/8/4r3 w - - 0 1",
      "pergunta": "Faça o espeto com a dama branca",
      "solucao": [
       "h8e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/k7/8/8/6q1/8/5Kn1/2R5 w - - 0 1",
      "pergunta": "Crave o cavalo preto com a torre branca",
      "solucao": [
       "c1g1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O bispo branco fez cravada ou espeto?",
      "opcoes": [
       "Espeto",
       "Cravada"
      ],
      "correta": 0,
      "explicacao": "O rei preto está na frente da torre preta.",
      "fen": "8/3r4/4k3/8/8/7B/8/6K1 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "8/8/3k3b/8/R7/5K2/8/8 w - - 0 1",
      "pergunta": "Faça o espeto com a torre branca",
      "solucao": [
       "a4a6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/2k5/8/3q4/8/3nK3/8/R7 w - - 0 1",
     "pergunta": "Crave o cavalo preto com a torre branca",
     "solucao": [
      "a1d1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k2r2/8/8/8/8/8/Q7/2K5 w - - 0 1",
     "pergunta": "Faça o espeto com a dama branca",
     "solucao": [
      "a2a8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "k7/1r1B4/8/8/8/8/8/4n1K1 w - - 0 1",
     "pergunta": "Crave a torre preta com o bispo branco",
     "solucao": [
      "d7c6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Na cravada, a peça da frente vale…",
     "opcoes": [
      "Menos que a de trás",
      "Mais que a de trás"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-11",
   "semana": 11,
   "bimestre": 2,
   "titulo": "O ataque descoberto",
   "icone": "🎭",
   "ilustra": "lupa",
   "objetivo": "Tirar uma peça da frente de outra: a peça que sai faz uma ameaça e a de trás ataca ao mesmo tempo.",
   "atividade": "Partidas com o \"esconde-esconde\": a dupla procura peças suas escondidas atrás de outras, prontas para um ataque descoberto.",
   "abertura": "Uma peça sai da frente e… surpresa! A de trás ataca.",
   "teoria": [
    {
     "fen": "8/3k4/4n3/8/8/2RB2q1/8/K7 w - - 0 1",
     "texto": "O bispo branco está na frente da torre branca. A torre está \"escondida\".",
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
     "texto": "O bispo branco sai dando xeque… e a torre branca passa a atacar a dama preta!",
     "animacao": [
      "d3b5"
     ]
    },
    {
     "fen": "8/3k4/4n3/1B6/8/2R3q1/8/K7 b - - 0 1",
     "texto": "São duas ameaças de uma vez: o rei preto precisa fugir e a dama preta cai.",
     "setas": [
      {
       "de": "b5",
       "para": "d7",
       "cor": "vermelho"
      },
      {
       "de": "c3",
       "para": "g3",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "k7/8/8/qBR5/8/8/8/2K5 w - - 0 1",
     "texto": "Sua vez: tire o bispo branco da frente dando xeque, e a torre ataca a dama!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5c6",
      "acerto": "Ataque descoberto!"
     }
    },
    {
     "fen": "inicial",
     "texto": "O segredo: a peça que sai precisa fazer uma ameaça forte, de preferência um xeque.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça escondida atrás de outra? Tire a da frente com uma ameaça!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Ataque descoberto",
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
      "tipo": "multipla",
      "pergunta": "No ataque descoberto, quem ataca primeiro é…",
      "opcoes": [
       "A peça que sai da frente",
       "O rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/8/3RNq2/8/8/1K1b4/8 w - - 0 1",
      "pergunta": "Faça o ataque descoberto com o cavalo branco",
      "solucao": [
       "e5d7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/qNR5/8/8/8/8/6b1/2K5 w - - 0 1",
      "pergunta": "Faça o ataque descoberto com o cavalo branco",
      "solucao": [
       "b7d6"
      ]
     }
    ]
   },
   "avaliacao": [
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
     "fen": "8/5R2/1k3N2/8/8/5q2/7b/2K5 w - - 0 1",
     "pergunta": "Faça o ataque descoberto com o cavalo branco",
     "solucao": [
      "f6d7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que é bom a peça da frente sair dando xeque?",
     "opcoes": [
      "O adversário só consegue salvar o rei",
      "Porque o xeque ganha a partida"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "4n3/2k5/8/4q3/8/4B3/K3R3/8 w - - 0 1",
     "pergunta": "Faça o ataque descoberto com o bispo branco",
     "solucao": [
      "e3b6"
     ]
    }
   ]
  },
  {
   "id": "3-12",
   "semana": 12,
   "bimestre": 2,
   "titulo": "O xeque descoberto",
   "icone": "🎩",
   "ilustra": "coroa",
   "objetivo": "Tirar uma peça da frente para a peça de trás dar xeque, e usar a peça que saiu para capturar ou atacar.",
   "atividade": "Partidas com o \"truque de mágica\": quem der um xeque descoberto mostra o truque para a turma no fim.",
   "abertura": "Hoje tem truque de mágica: o xeque aparece do nada!",
   "teoria": [
    {
     "fen": "8/1k1BR3/8/8/8/5q2/8/K7 w - - 0 1",
     "texto": "O bispo branco está na frente da torre branca, que mira o rei preto.",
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
     "texto": "O bispo sai e ataca a dama preta. Ao mesmo tempo, a torre dá **xeque descoberto**!",
     "animacao": [
      "d7g4"
     ]
    },
    {
     "fen": "8/1k2R3/8/8/6B1/5q2/8/K7 b - - 0 1",
     "texto": "O rei preto precisa sair do xeque, e o bispo branco captura a dama.",
     "setas": [
      {
       "de": "e7",
       "para": "b7",
       "cor": "vermelho"
      },
      {
       "de": "g4",
       "para": "f3",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/5k2/4q3/5N2/5R2/8/8/1K6 w - - 0 1",
     "texto": "Sua vez: tire o cavalo branco da frente para a torre dar xeque, e ataque a dama!",
     "pose": "curioso",
     "interativo": {
      "lance": "f5d4",
      "acerto": "Xeque descoberto!"
     }
    },
    {
     "fen": "inicial",
     "texto": "No xeque descoberto, a peça que sai pode ir para quase qualquer casa: o adversário não tem tempo de capturar.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça na frente da sua torre, bispo ou dama, mirando o rei? Prepare o truque!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Xeque descoberto",
    "itens": [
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
      "fen": "2R1B1k1/8/8/8/6q1/8/8/K7 w - - 0 1",
      "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
      "solucao": [
       "e8d7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No xeque descoberto, quem dá o xeque é…",
      "opcoes": [
       "A peça de trás",
       "A peça que saiu da frente"
      ],
      "correta": 0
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
      "fen": "8/7k/8/5q1B/8/8/7R/K7 w - - 0 1",
      "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
      "solucao": [
       "h5g4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1k6/8/1B6/8/1R6/K7/3q4/8 w - - 0 1",
     "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
     "solucao": [
      "b6e3"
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
     "tipo": "multipla",
     "pergunta": "Depois de um xeque descoberto, o adversário…",
     "opcoes": [
      "Precisa salvar o rei primeiro",
      "Pode capturar a peça que saiu"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "8/4k3/3r1N2/6B1/8/8/8/1K6 w - - 0 1",
     "pergunta": "Dê um xeque descoberto e ganhe a torre preta",
     "solucao": [
      "f6e4"
     ]
    }
   ]
  },
  {
   "id": "3-13",
   "semana": 13,
   "bimestre": 2,
   "titulo": "O xeque duplo",
   "icone": "⚡",
   "ilustra": "tres",
   "objetivo": "Dar xeque com duas peças ao mesmo tempo: o único jeito de sair é mover o rei.",
   "atividade": "Partidas com caça ao relâmpago: cada xeque duplo vale um ponto extra no placar da turma.",
   "abertura": "O xeque mais poderoso do xadrez: o xeque duplo!",
   "teoria": [
    {
     "fen": "1RN3k1/8/6q1/8/8/8/K7/8 w - - 0 1",
     "texto": "O **xeque duplo** é um xeque descoberto em que a peça que sai também dá xeque.",
     "pose": "apresentando",
     "ilustra": "tres"
    },
    {
     "fen": "1RN3k1/8/6q1/8/8/8/K7/8 w - - 0 1",
     "texto": "O cavalo branco pula para e7: ele dá xeque, e a torre branca também!",
     "animacao": [
      "c8e7"
     ]
    },
    {
     "fen": "1R4k1/4N3/6q1/8/8/8/K7/8 b - - 0 1",
     "texto": "Dois xeques ao mesmo tempo: não dá para tapar nem capturar os dois. O rei preto tem que fugir!",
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
     "fen": "1R4k1/4N3/6q1/8/8/8/K7/8 b - - 0 1",
     "texto": "E o cavalo branco ainda ataca a dama preta. Depois que o rei foge, ela cai!",
     "setas": [
      {
       "de": "e7",
       "para": "g6",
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
     "texto": "Resumo: no xeque duplo, só o rei pode se mexer. É a arma mais forte das táticas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Xeque duplo",
    "itens": [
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
     },
     {
      "tipo": "multipla",
      "pergunta": "Contra um xeque duplo, o que o adversário pode fazer?",
      "opcoes": [
       "Só mover o rei",
       "Tapar um dos xeques",
       "Capturar uma das peças"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/1q6/4k3/8/4N3/8/2K1R3/8 w - - 0 1",
      "pergunta": "Faça o xeque duplo com o cavalo branco",
      "solucao": [
       "e4c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/B3q3/RK6/8/8 w - - 0 1",
      "pergunta": "Faça o xeque duplo com o bispo branco",
      "solucao": [
       "a4c6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/k1N2R2/8/8/8/q7/8/3K4 w - - 0 1",
     "pergunta": "Faça o xeque duplo com o cavalo branco",
     "solucao": [
      "c7b5"
     ]
    },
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
   "id": "3-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "Qual é a tática?",
   "icone": "🔎",
   "ilustra": "mapa",
   "objetivo": "Reconhecer pelo nome as cinco táticas do ano e usar o método: xeques, capturas e ameaças.",
   "atividade": "Partidas com narrador: quando alguém fizer uma tática, o colega ao lado diz o nome dela.",
   "abertura": "Garfo, cravada, espeto, descoberto, xeque duplo: você reconhece todas?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Já conhecemos cinco táticas: **garfo**, **cravada**, **espeto**, **ataque descoberto** e **xeque duplo**.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "inicial",
     "texto": "Para achar uma tática, olhe nesta ordem: os **xeques**, as **capturas** e as **ameaças**.",
     "pose": "pensativo"
    },
    {
     "fen": "6q1/8/2k1N3/8/8/1B3r2/8/1K6 w - - 0 1",
     "texto": "Às vezes uma jogada junta duas táticas. O cavalo branco faz um garfo e descobre o bispo branco!",
     "animacao": [
      "e6d4"
     ]
    },
    {
     "fen": "8/8/1k1B1r2/8/5N2/6q1/8/K7 w - - 0 1",
     "texto": "Sua vez: ache a jogada do cavalo branco que junta garfo e ataque descoberto!",
     "pose": "curioso",
     "interativo": {
      "lance": "f4d5",
      "acerto": "Duas táticas numa jogada só!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeques, capturas e ameaças, nessa ordem. E dê nome à tática!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Dê o nome",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Qual tática o cavalo branco fez?",
      "opcoes": [
       "Garfo",
       "Cravada",
       "Espeto"
      ],
      "correta": 0,
      "fen": "6q1/4N3/6k1/8/8/8/5K2/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual tática o bispo branco fez?",
      "opcoes": [
       "Cravada",
       "Garfo",
       "Espeto"
      ],
      "correta": 0,
      "fen": "n6k/6r1/5B2/8/8/8/8/2K5 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual tática a torre branca fez?",
      "opcoes": [
       "Espeto",
       "Garfo",
       "Cravada"
      ],
      "correta": 0,
      "fen": "8/2b2k1R/8/8/8/7K/8/8 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/1r6/4N3/5K2/8/4q3 w - - 0 1",
      "pergunta": "Ache a tática do cavalo branco",
      "solucao": [
       "e4d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3b3n/3k4/8/8/8/8/2Q4K w - - 0 1",
      "pergunta": "Ache a tática da dama branca",
      "solucao": [
       "c1h6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual tática o cavalo branco fez?",
     "opcoes": [
      "Xeque duplo",
      "Garfo",
      "Cravada"
     ],
     "correta": 0,
     "fen": "5k2/8/4N2B/2r5/8/8/8/6K1 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual tática o bispo branco fez?",
     "opcoes": [
      "Ataque descoberto",
      "Garfo",
      "Cravada"
     ],
     "correta": 0,
     "fen": "1k6/8/8/8/5B2/8/8/1q1RK3 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "8/2k5/3r4/8/8/3n4/8/1K4B1 w - - 0 1",
     "pergunta": "Ache a tática do bispo branco",
     "solucao": [
      "g1h2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "R2B1k2/8/3q4/8/8/5K2/8/8 w - - 0 1",
     "pergunta": "Ache a tática do bispo branco",
     "solucao": [
      "d8c7"
     ]
    }
   ]
  },
  {
   "id": "3-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "Caça às táticas",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Achar a tática escondida em posições misturadas, sem saber antes qual é.",
   "atividade": "Caça em equipes: o professor monta posições no tabuleiro grande e as equipes disputam quem acha a tática primeiro. Depois, partidas.",
   "abertura": "Hoje é caça às táticas: em cada posição tem uma escondida!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje é **caça às táticas**! Em cada posição tem uma tática escondida, e você não sabe qual.",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "2n4k/6r1/8/B7/8/8/5K2/8 w - - 0 1",
     "texto": "**Aula 10, Cravada ou espeto?:** Cravada: o bispo branco ataca a torre preta, e atrás dela está o rei preto.",
     "animacao": [
      "a5c3"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/3k4/4n3/8/8/2RB2q1/8/K7 w - - 0 1",
     "texto": "**Aula 11, O ataque descoberto:** O bispo branco está na frente da torre branca. A torre está \"escondida\".",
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
     "fen": "8/1k1BR3/8/8/8/5q2/8/K7 w - - 0 1",
     "texto": "**Aula 12, O xeque descoberto:** O bispo branco está na frente da torre branca, que mira o rei preto.",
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
     "fen": "1RN3k1/8/6q1/8/8/8/K7/8 w - - 0 1",
     "texto": "**Aula 13, O xeque duplo:** O cavalo branco pula para e7: ele dá xeque, e a torre branca também!",
     "animacao": [
      "c8e7"
     ]
    },
    {
     "fen": "6q1/8/2k1N3/8/8/1B3r2/8/1K6 w - - 0 1",
     "texto": "**Aula 14, Qual é a tática?:** Às vezes uma jogada junta duas táticas. O cavalo branco faz um garfo e descobre o bispo branco!",
     "animacao": [
      "e6d4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "O método de sempre: primeiro os **xeques**, depois as **capturas**, depois as **ameaças**.",
     "pose": "pensativo"
    },
    {
     "fen": "1q1k4/8/8/3r4/3N4/8/6K1/8 w - - 0 1",
     "texto": "Sua vez: ache a tática do cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4c6",
      "acerto": "Garfo!"
     }
    },
    {
     "fen": "8/8/4k2b/8/R7/8/2K5/8 w - - 0 1",
     "texto": "Agora ache a tática da torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a4a6",
      "acerto": "Espeto!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: em toda posição, procure. Quem procura acha!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Caça às táticas",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/3qr2k/4N3/8/8/8/K7 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "e5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2k2b2/8/8/8/7K/R7 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "a1a6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5q2/3k1N2/8/8/5R2/8/8/6K1 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "f7e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/6q1/3N4/8/8/8/3R3K w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d5f4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a ordem para procurar táticas?",
      "opcoes": [
       "Xeques, capturas e ameaças",
       "Ameaças, peões e roque"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3k4/6N1/8/6r1/8/3q4/1K6/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "g7e6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/7k/4r3/8/8/7N/7Q/3K4 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "h3g5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5k2/8/5b2/8/8/7n/8/1Q3K2 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "b1f5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/5k2/8/3r4/5K2/7Q/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "h2h8"
     ]
    }
   ]
  },
  {
   "id": "3-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "Revisão e torneio do 2º bimestre",
   "icone": "🏆",
   "ilustra": "coroa",
   "objetivo": "Revisar espeto, ataque descoberto e xeque duplo, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço), com anotação dos lances. Táticas feitas na partida são mostradas no fim.",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **espeto**, **ataque descoberto** e **xeque duplo**.",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "b3k3/6R1/8/8/8/8/5K2/8 w - - 0 1",
     "texto": "**Aula 9, O espeto:** A torre branca dá xeque em g8. O rei preto precisa sair da frente…",
     "animacao": [
      "g7g8"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "2n4k/6r1/8/B7/8/8/5K2/8 w - - 0 1",
     "texto": "**Aula 10, Cravada ou espeto?:** Cravada: o bispo branco ataca a torre preta, e atrás dela está o rei preto.",
     "animacao": [
      "a5c3"
     ]
    },
    {
     "fen": "8/3k4/4n3/8/8/2RB2q1/8/K7 w - - 0 1",
     "texto": "**Aula 11, O ataque descoberto:** O bispo branco está na frente da torre branca. A torre está \"escondida\".",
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
     "fen": "8/1k1BR3/8/8/8/5q2/8/K7 w - - 0 1",
     "texto": "**Aula 12, O xeque descoberto:** O bispo branco está na frente da torre branca, que mira o rei preto.",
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
     "fen": "1RN3k1/8/6q1/8/8/8/K7/8 w - - 0 1",
     "texto": "**Aula 13, O xeque duplo:** O cavalo branco pula para e7: ele dá xeque, e a torre branca também!",
     "animacao": [
      "c8e7"
     ]
    },
    {
     "fen": "6q1/8/2k1N3/8/8/1B3r2/8/1K6 w - - 0 1",
     "texto": "**Aula 14, Qual é a tática?:** Às vezes uma jogada junta duas táticas. O cavalo branco faz um garfo e descobre o bispo branco!",
     "animacao": [
      "e6d4"
     ]
    },
    {
     "fen": "r7/1k6/4B3/8/8/8/8/3K4 w - - 0 1",
     "texto": "Espeto: o bispo branco ataca o rei preto, e a torre preta, que está atrás, cai.",
     "animacao": [
      "e6d5"
     ]
    },
    {
     "fen": "8/8/3k4/8/8/3B4/2R3K1/1q6 w - - 0 1",
     "texto": "Ataque descoberto: a torre branca sai dando xeque, e o bispo branco ataca a dama preta.",
     "animacao": [
      "c2c6"
     ]
    },
    {
     "fen": "1q6/4k3/8/4N3/8/4R3/8/5K2 w - - 0 1",
     "texto": "Xeque duplo: o cavalo branco e a torre branca dão xeque juntos!",
     "animacao": [
      "e5c6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: procure as linhas e as peças escondidas. Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3RN2k/8/8/8/2q5/5K2/8/8 w - - 0 1",
      "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
      "solucao": [
       "e8d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k2n1/8/8/3b4/Q7/3K4/8 w - - 0 1",
      "pergunta": "Faça o garfo com a dama branca",
      "solucao": [
       "a3a4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2r5/3k4/8/8/8/3B4/K7 w - - 0 1",
      "pergunta": "Faça o espeto com o bispo branco",
      "solucao": [
       "d2f4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/4k3/3r4/B7/8/8/7n/2K5 w - - 0 1",
      "pergunta": "Crave a torre preta com o bispo branco",
      "solucao": [
       "a5b4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k1b2/8/7r/4N3/8/8/8/5K2 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "e5f7"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/2k5/3N4/8/8/r5B1/8/2K5 w - - 0 1",
     "pergunta": "Faça o xeque duplo com o cavalo branco",
     "solucao": [
      "d6b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/1k6/8/1N6/1R6/8/q7/6K1 w - - 0 1",
     "pergunta": "Dê um xeque descoberto e ganhe a dama preta",
     "solucao": [
      "b5c3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/2Q5/4k3/8/6r1/2K5/8/8 w - - 0 1",
     "pergunta": "Faça o espeto com a dama branca",
     "solucao": [
      "c7c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/1k6/8/8/8/1b6/4n3/1KQ5 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "c1b2"
     ]
    }
   ]
  },
  {
   "id": "3-17",
   "semana": 17,
   "bimestre": 3,
   "titulo": "Remoção do defensor",
   "icone": "🧹",
   "ilustra": "escudo",
   "objetivo": "Capturar (ou trocar) a peça que defende outra: sem a defensora, a outra peça fica pendurada.",
   "atividade": "Partidas com a pergunta do guarda-costas: \"quem defende essa peça dele? Dá para tirar o guarda-costas?\"",
   "abertura": "Toda peça defendida tem um guarda-costas. E se a gente tirar o guarda-costas?",
   "teoria": [
    {
     "fen": "8/8/4k3/8/1p2b3/2n5/5K2/3NR3 w - - 0 1",
     "texto": "A torre branca ataca o bispo preto, mas ele tem um guarda-costas: o cavalo preto.",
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
     "texto": "**Remoção do defensor**: o cavalo branco captura o guarda-costas, e o peão preto recaptura.",
     "animacao": [
      "d1c3",
      "b4c3"
     ]
    },
    {
     "fen": "8/8/4k3/8/4b3/2p5/5K2/4R3 w - - 0 1",
     "texto": "Agora o bispo preto ficou sem defesa, e a torre branca captura de graça!",
     "animacao": [
      "e1e4"
     ]
    },
    {
     "fen": "1B6/8/6k1/8/5np1/1R3r2/K7/8 w - - 0 1",
     "texto": "Sua vez: o bispo branco ataca o cavalo preto, que é defendido pela torre preta. Tire o defensor!",
     "pose": "curioso",
     "interativo": {
      "lance": "b3f3",
      "acerto": "Guarda-costas removido!"
     }
    },
    {
     "fen": "inicial",
     "texto": "A troca do defensor é de igual para igual. O lucro vem no lance seguinte!",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça defendida por uma só? Capture a defensora, e depois a peça!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Tire o defensor",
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
      "fen": "8/4B1k1/4p3/3r2n1/3R4/K7/8/8 w - - 0 1",
      "pergunta": "Tire o defensor do cavalo preto e ganhe uma peça",
      "solucao": [
       "d4d5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na remoção do defensor, o primeiro lance captura…",
      "opcoes": [
       "A peça que defende",
       "A peça defendida"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/8/p1n4k/1bR5/8/8/8/1K3B2 w - - 0 1",
      "pergunta": "Tire o defensor do cavalo preto e ganhe uma peça",
      "solucao": [
       "f1b5"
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
     "fen": "8/8/3B1k2/7p/5nr1/8/3K2R1/8 w - - 0 1",
     "pergunta": "Tire o defensor do cavalo preto e ganhe uma peça",
     "solucao": [
      "g2g4"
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
     "tipo": "multipla",
     "pergunta": "Por que a remoção do defensor funciona?",
     "opcoes": [
      "A peça que estava protegida fica pendurada",
      "Porque a torre vale mais"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-18",
   "semana": 18,
   "bimestre": 3,
   "titulo": "Desvio: tire o defensor do lugar",
   "icone": "↪️",
   "ilustra": "escudo",
   "objetivo": "Obrigar uma peça defensora (muitas vezes o rei) a sair do lugar com um xeque ou um sacrifício.",
   "atividade": "Partidas com o desafio do \"puxa e empurra\": procurar um xeque que obriga o rei dele a sair de perto de uma peça.",
   "abertura": "Se não dá para capturar o defensor, a gente obriga ele a sair do lugar!",
   "teoria": [
    {
     "fen": "3nkr2/3R4/7B/8/8/8/6K1/8 w - - 0 1",
     "texto": "O rei preto defende a torre preta de f8. O bispo branco ataca, mas o rei protege.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "setas": [
      {
       "de": "h6",
       "para": "f8",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "3nkr2/3R4/7B/8/8/8/6K1/8 w - - 0 1",
     "texto": "**Desvio**: a torre branca captura em d8 com xeque, e o rei preto é obrigado a capturar.",
     "animacao": [
      "d7d8",
      "e8d8"
     ]
    },
    {
     "fen": "3k1r2/8/7B/8/8/8/6K1/8 w - - 0 1",
     "texto": "O rei saiu de perto da torre. Agora o bispo branco captura em f8!",
     "animacao": [
      "h6f8"
     ]
    },
    {
     "fen": "8/3q4/4k1B1/8/8/8/3Q4/7K w - - 0 1",
     "texto": "Sua vez: o rei preto defende a dama preta. Desvie o rei com o bispo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "g6f5",
      "acerto": "Desvio!"
     }
    },
    {
     "fen": "inicial",
     "texto": "O desvio quase sempre é um **sacrifício**: você entrega uma peça, mas ganha uma maior.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: quem está defendendo? Dá para obrigar essa peça a sair do lugar com um xeque?",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Desvio",
    "itens": [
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
      "fen": "8/Q1q5/3k4/8/8/8/7K/B7 w - - 0 1",
      "pergunta": "Desvie o rei preto e ganhe a dama preta",
      "solucao": [
       "a1e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No desvio, o seu primeiro lance costuma ser…",
      "opcoes": [
       "Um sacrifício com xeque",
       "Um lance de peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/1q5Q/2k5/8/8/8/3R4/3K4 w - - 0 1",
      "pergunta": "Desvie o rei preto e ganhe a dama preta",
      "solucao": [
       "d2d6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/5k2/6r1/1B6/8/3Q4/8/3K4 w - - 0 1",
     "pergunta": "Desvie o rei preto e ganhe a torre preta",
     "solucao": [
      "b5e8"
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
     "fen": "8/8/3k1B2/2r5/8/2Q5/6K1/8 w - - 0 1",
     "pergunta": "Desvie o rei preto e ganhe a torre preta",
     "solucao": [
      "f6e7"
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
  {
   "id": "3-19",
   "semana": 19,
   "bimestre": 3,
   "titulo": "Atração: puxe a peça para a armadilha",
   "icone": "🧲",
   "ilustra": "alvo",
   "objetivo": "Oferecer uma peça para atrair a dama (ou outra peça) do adversário para uma casa onde ela é capturada.",
   "atividade": "Partidas com o \"ímã\": quando a dama dele estiver numa linha com o rei, a dupla procura um jeito de atraí-la.",
   "abertura": "Hoje a gente usa um ímã: puxa a peça dele para a armadilha!",
   "teoria": [
    {
     "fen": "q3k3/8/8/2R5/8/3K4/2Q5/r7 w - - 0 1",
     "texto": "A dama preta está longe e segura. Será que dá para **atrair** ela para perto?",
     "pose": "apresentando",
     "ilustra": "alvo"
    },
    {
     "fen": "q3k3/8/8/2R5/8/3K4/2Q5/r7 w - - 0 1",
     "texto": "A torre branca dá xeque em c8. A dama preta captura… e cai na armadilha!",
     "animacao": [
      "c5c8",
      "a8c8"
     ]
    },
    {
     "fen": "2q1k3/8/8/8/8/3K4/2Q5/r7 w - - 0 1",
     "texto": "A dama branca captura a dama preta em c8 com xeque. Torre por dama: ótimo negócio!",
     "animacao": [
      "c2c8"
     ]
    },
    {
     "fen": "8/k7/8/4B3/4Q3/8/K7/6q1 w - - 0 1",
     "texto": "Sua vez: ofereça o bispo branco com xeque e atraia a dama preta!",
     "pose": "curioso",
     "interativo": {
      "lance": "e5d4",
      "acerto": "Atraída!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: a peça dele está na linha da sua dama? Ofereça uma isca com xeque!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Atração",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/4B3/8/8/3q4/1K6/8/5Q2 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "e7f6"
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
      "fen": "8/7Q/2k5/8/8/3BK3/6q1/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d3e4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Na atração, a isca é…",
      "opcoes": [
       "Uma peça que você oferece",
       "O seu rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/3k4/B7/7Q/q7/5K2/8/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "a6b5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/3k3q/8/6r1/2Q5/8/K4R2 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "f1f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3Q4/8/7k/B7/8/1K6/8/2q5 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "a5d2"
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
     "tipo": "multipla",
     "pergunta": "Desvio e atração são parecidos porque…",
     "opcoes": [
      "Os dois obrigam uma peça dele a ir para onde você quer",
      "Os dois são lances de rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-20",
   "semana": 20,
   "bimestre": 3,
   "titulo": "Combinações: duas táticas juntas",
   "icone": "🧩",
   "ilustra": "tres",
   "objetivo": "Reconhecer jogadas que juntam duas táticas, como garfo com ataque descoberto ou garfo com xeque duplo.",
   "atividade": "Partidas com o \"combo\": quem fizer uma jogada com duas táticas juntas explica para a turma no fim.",
   "abertura": "Uma tática é bom. Duas juntas é um combo!",
   "teoria": [
    {
     "fen": "2q1k3/8/8/8/2N5/8/8/2R3K1 w - - 0 1",
     "texto": "Às vezes uma jogada junta **duas táticas**. Isso é uma **combinação**!",
     "pose": "apresentando",
     "ilustra": "tres"
    },
    {
     "fen": "2q1k3/8/8/8/2N5/8/8/2R3K1 w - - 0 1",
     "texto": "O cavalo branco pula para d6: dá xeque, ataca a dama… e ainda descobre a torre branca!",
     "animacao": [
      "c4d6"
     ]
    },
    {
     "fen": "8/2k5/8/8/5r2/3KN3/3B4/8 w - - 0 1",
     "texto": "Sua vez: ache o combo do cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e3d5",
      "acerto": "Combo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: depois de achar uma tática, olhe de novo. Pode ter mais uma escondida!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Combos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/2k1r3/5N2/8/7Q/8/3K4 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "f5d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3k1r2/8/3q4/4N3/8/6B1/4K3 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "e4f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/6k1/7r/8/3q4/1K2N3/5B2/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "e3f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Uma combinação é…",
      "opcoes": [
       "Uma jogada (ou sequência) que junta táticas",
       "Uma abertura famosa"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "2B5/3N4/4k1r1/8/8/8/8/3K4 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d7f8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/8/3k1r2/2N5/1B6/1K6/8/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "c5e4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3R4/3N4/8/3k4/4q3/8/7K/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "d7f6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "BR6/6k1/8/p7/1r2n3/8/8/7K w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "b8b4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Achou uma tática. E agora?",
     "opcoes": [
      "Olhar de novo: pode ter outra melhor",
      "Jogar na hora, sem pensar"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-21",
   "semana": 21,
   "bimestre": 3,
   "titulo": "Confira antes de capturar",
   "icone": "🔍",
   "ilustra": "lupa",
   "objetivo": "Antes de capturar, conferir se a peça está mesmo sem defesa, para não cair em armadilhas.",
   "atividade": "Partidas com a \"conferência\": antes de toda captura, o aluno diz em voz alta quem defende a peça.",
   "abertura": "Peça de graça? Confira antes: pode ser uma armadilha!",
   "teoria": [
    {
     "fen": "8/k7/4p3/1n3b2/8/8/8/1Q2K3 w - - 0 1",
     "texto": "A dama branca ataca o cavalo preto e o bispo preto. Qual capturar?",
     "pose": "pensativo",
     "ilustra": "lupa",
     "setas": [
      {
       "de": "b1",
       "para": "b5",
       "cor": "vermelho"
      },
      {
       "de": "b1",
       "para": "f5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/k7/4p3/1n3b2/8/8/8/1Q2K3 w - - 0 1",
     "texto": "O bispo preto tem um guarda-costas: o peão preto de e6. Capturar ali perde a dama!",
     "pose": "atencao",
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
     "fen": "8/k7/4p3/1n3b2/8/8/8/1Q2K3 w - - 0 1",
     "texto": "Sua vez: capture a peça que está realmente sem defesa!",
     "pose": "curioso",
     "interativo": {
      "lance": "b1b5",
      "acerto": "Conferiu e acertou!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de capturar, pergunte: **quem defende essa peça?**",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Confira",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k7/3b4/p7/4nQ2/8/8/2K5/8 w - - 0 1",
      "pergunta": "Ganhe uma peça: capture a que está sem defesa",
      "solucao": [
       "f5e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/1n6/3p4/1Rb5/8/5K2 w - - 0 1",
      "pergunta": "Ganhe uma peça: capture a que está sem defesa",
      "solucao": [
       "b3b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A dama branca pode capturar o bispo preto de f5?",
      "opcoes": [
       "Não: o peão preto recaptura e eu perco a dama",
       "Sim, o bispo está de graça"
      ],
      "correta": 0,
      "fen": "8/k7/4p3/1n3b2/8/8/2Q5/2K5 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "1k6/1p1r4/1n2Q3/8/8/1K6/8/8 w - - 0 1",
      "pergunta": "Ganhe uma peça: capture a que está sem defesa",
      "solucao": [
       "e6b6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Antes de capturar, a pergunta é…",
      "opcoes": [
       "Quem defende essa peça?",
       "Quantos lances faltam?"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/6n1/1k6/8/1p6/8/1b4RK/8 w - - 0 1",
     "pergunta": "Ganhe uma peça: capture a que está sem defesa",
     "solucao": [
      "g2b2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/5p1k/8/4r2n/8/8/7Q/7K w - - 0 1",
     "pergunta": "Ganhe uma peça: capture a que está sem defesa",
     "solucao": [
      "h2e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2n1k3/1B2b3/4R3/8/6p1/8/8/4K3 w - - 0 1",
     "pergunta": "Ganhe uma peça: capture a que está sem defesa",
     "solucao": [
      "b7c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma peça atacada e defendida por um peão…",
     "opcoes": [
      "Não está de graça",
      "Está sempre de graça"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-22",
   "semana": 22,
   "bimestre": 3,
   "titulo": "Sobrecarga e lance intermediário",
   "icone": "🏋️",
   "ilustra": "alvo",
   "objetivo": "Reconhecer a peça sobrecarregada (que defende duas coisas ao mesmo tempo) e, antes de recapturar, procurar um lance mais forte.",
   "atividade": "Partidas com duas perguntas antes de cada lance: \"tem peça dele fazendo dois trabalhos?\" e \"antes de recapturar, tenho um xeque?\"",
   "abertura": "Uma peça que faz dois trabalhos ao mesmo tempo acaba não fazendo nenhum!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Duas táticas novas: a **sobrecarga** e o **lance intermediário**.",
     "pose": "apresentando",
     "ilustra": "alvo"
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
     "fen": "6k1/6pp/4p3/3n1b2/7N/8/6PP/3R2K1 w - - 0 1",
     "texto": "Sua vez: o peão preto de e6 defende o cavalo e o bispo. Sobrecarregue o peão e ganhe uma peça!",
     "pose": "curioso",
     "interativo": {
      "lance": "h4f5",
      "acerto": "Sobrecarga!"
     }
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
     "texto": "Resumo: procure a peça que faz dois trabalhos. E antes de recapturar, olhe os xeques!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Sobrecarga e lance intermediário",
    "itens": [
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
     },
     {
      "tipo": "multipla",
      "pergunta": "Uma peça sobrecarregada é a que…",
      "opcoes": [
       "Defende duas coisas ao mesmo tempo",
       "Já foi capturada",
       "Está no canto do tabuleiro"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "1k6/pp6/3p4/2b1n3/N7/8/PP6/1K2R3 w - - 0 1",
      "pergunta": "O peão preto defende duas peças. Ache a tática das brancas",
      "solucao": [
       "a4c5"
      ]
     }
    ]
   },
   "avaliacao": [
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
     "tipo": "multipla",
     "pergunta": "O adversário capturou uma peça sua. Antes de recapturar, o que você olha?",
     "opcoes": [
      "Se existe um xeque ou uma ameaça mais forte",
      "Nada: recapturar é sempre o melhor"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Na sobrecarga, qual peça você captura primeiro?",
     "opcoes": [
      "Uma das peças que a sobrecarregada defende",
      "O rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-23",
   "semana": 23,
   "bimestre": 3,
   "titulo": "O xeque que ganha peça",
   "icone": "⚔️",
   "ilustra": "coroa",
   "objetivo": "Olhar todos os xeques da posição: muitos deles atacam outra peça ao mesmo tempo.",
   "atividade": "Partidas com a \"lista de xeques\": antes de jogar, o aluno conta quantos xeques ele tem.",
   "abertura": "Todo xeque merece uma olhada: alguns ganham peça!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Todo **xeque** merece uma olhada. Muitos xeques atacam outra peça ao mesmo tempo!",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "8/k7/8/8/8/1n6/b7/4Q2K w - - 0 1",
     "texto": "A dama branca dá xeque em f2 e, de lá, ataca o cavalo preto. Depois que o rei foge, ela captura.",
     "animacao": [
      "e1f2"
     ]
    },
    {
     "fen": "5k2/3Q4/8/8/8/n7/4K3/6b1 w - - 0 1",
     "texto": "Sua vez: ache o xeque da dama branca que ganha uma peça!",
     "pose": "curioso",
     "interativo": {
      "lance": "d7d6",
      "acerto": "Xeque e ataque!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: liste os xeques. Algum deles ataca outra peça? Então ganhe!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Xeques que ganham",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/6k1/8/Q7/2b5/5K2/8/1n6 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "a5a1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/6k1/8/8/3rn3/8/7B/4K3 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "h2e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k4n1/8/8/8/5R2/3b4/K7/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "f4f8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que um xeque com ataque a outra peça é tão forte?",
      "opcoes": [
       "O adversário precisa salvar o rei primeiro",
       "Porque o xeque vale 10 pontos"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "8/7k/4r3/8/8/7N/7Q/3K4 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "h3g5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3q4/k3N3/4r3/6B1/8/8/8/1K6 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "e7c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k5/8/1nr5/3N4/4B3/8/K7/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "d5e7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/8/b7/4q1NR/8/K7/8/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "g5f7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é a primeira coisa a procurar numa posição?",
     "opcoes": [
      "Os xeques",
      "Os lances de peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-24",
   "semana": 24,
   "bimestre": 3,
   "titulo": "Revisão e torneio do 3º bimestre",
   "icone": "🏆",
   "ilustra": "coroa",
   "objetivo": "Revisar remoção do defensor, desvio e atração, e jogar o torneio do bimestre.",
   "atividade": "Torneio do bimestre em 4 rodadas (sistema suíço), com anotação. No fim, cada aluno mostra a melhor tática da sua partida.",
   "abertura": "Revisão rápida e depois: torneio!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste bimestre: **remoção do defensor**, **desvio**, **atração** e **combinações**.",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "8/8/4k3/8/1p2b3/2n5/5K2/3NR3 w - - 0 1",
     "texto": "**Aula 17, Remoção do defensor:** A torre branca ataca o bispo preto, mas ele tem um guarda-costas: o cavalo preto.",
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
     ],
     "pose": "pensativo"
    },
    {
     "fen": "3nkr2/3R4/7B/8/8/8/6K1/8 w - - 0 1",
     "texto": "**Aula 18, Desvio: tire o defensor do lugar:** O rei preto defende a torre preta de f8. O bispo branco ataca, mas o rei protege.",
     "setas": [
      {
       "de": "h6",
       "para": "f8",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "q3k3/8/8/2R5/8/3K4/2Q5/r7 w - - 0 1",
     "texto": "**Aula 19, Atração: puxe a peça para a armadilha:** A torre branca dá xeque em c8. A dama preta captura… e cai na armadilha!",
     "animacao": [
      "c5c8",
      "a8c8"
     ]
    },
    {
     "fen": "2q1k3/8/8/8/2N5/8/8/2R3K1 w - - 0 1",
     "texto": "**Aula 20, Combinações: duas táticas juntas:** O cavalo branco pula para d6: dá xeque, ataca a dama… e ainda descobre a torre branca!",
     "animacao": [
      "c4d6"
     ]
    },
    {
     "fen": "8/k7/4p3/1n3b2/8/8/8/1Q2K3 w - - 0 1",
     "texto": "**Aula 21, Confira antes de capturar:** A dama branca ataca o cavalo preto e o bispo preto. Qual capturar?",
     "setas": [
      {
       "de": "b1",
       "para": "b5",
       "cor": "vermelho"
      },
      {
       "de": "b1",
       "para": "f5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1n2r1k1/6pp/8/8/4b3/2N5/6PP/1R4K1 w - - 0 1",
     "texto": "**Aula 22, Sobrecarga e lance intermediário:** A torre preta faz **dois trabalhos**: defende o cavalo preto de b8 e o bispo preto de e4. Ela está **sobrecarregada**.",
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
     "fen": "8/k7/8/8/8/1n6/b7/4Q2K w - - 0 1",
     "texto": "**Aula 23, O xeque que ganha peça:** A dama branca dá xeque em f2 e, de lá, ataca o cavalo preto. Depois que o rei foge, ela captura.",
     "animacao": [
      "e1f2"
     ]
    },
    {
     "fen": "8/3n2k1/8/8/3p4/4b3/6N1/3R3K w - - 0 1",
     "texto": "O cavalo branco captura o bispo e o peão preto recaptura: a coluna d se abre para a torre branca!",
     "animacao": [
      "g2e3",
      "d4e3",
      "d1d7"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: quem defende? Dá para capturar, desviar ou atrair? Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/1R6/1r2p3/3n4/8/5B1K w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "f1d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/4p2N/5b2/8/3n3R/K7/8/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "h7f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/k7/2b2p2/4n3/2R5/3N4/7K/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "d3e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5k2/B3q3/8/8/2K4Q/8 w - - 0 1",
      "pergunta": "Ache a tática das brancas",
      "solucao": [
       "a5c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/4n3/8/6b1/8/K5p1/8/4Q3 w - - 0 1",
      "pergunta": "Ganhe uma peça: capture a que está sem defesa",
      "solucao": [
       "e1g3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/8/8/4bR2/4p3/3n4/1N1K4/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "b2d3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/1B5k/6q1/8/8/2K5/6Q1/8 w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "b7e4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/k7/p7/1n2Q3/8/6r1/8/K7 w - - 0 1",
     "pergunta": "Ganhe uma peça: capture a que está sem defesa",
     "solucao": [
      "e5g3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/2k5/3q4/8/6K1/8/3B3Q w - - 0 1",
     "pergunta": "Ache a tática das brancas",
     "solucao": [
      "d1f3"
     ]
    }
   ]
  },
  {
   "id": "3-25",
   "semana": 25,
   "bimestre": 4,
   "titulo": "Mate em 1: olhe todos os xeques",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Achar o mate em 1 com um método: listar todos os xeques e conferir se o rei consegue fugir, tapar ou capturar.",
   "atividade": "Partidas com o \"detetive do mate\": antes de cada lance, o aluno confere se tem algum xeque que é mate.",
   "abertura": "Existe um lance que termina o jogo. Como achar?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No **mate em 1**, um único lance termina o jogo. Como achar esse lance?",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "5N1k/2Q5/8/8/8/6K1/8/8 w - - 0 1",
     "texto": "Primeiro, liste **todos os xeques**: os da dama branca e os do cavalo branco.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "c7",
        "f8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "5N1k/2Q5/8/8/8/6K1/8/8 w - - 0 1",
     "texto": "Para cada xeque, pergunte: o rei preto pode **fugir**, **tapar** ou **capturar**? Se não pode nada, é mate!",
     "pose": "atencao"
    },
    {
     "fen": "5N1k/2Q5/8/8/8/6K1/8/8 w - - 0 1",
     "texto": "Sua vez: ache o xeque que é mate!",
     "pose": "curioso",
     "interativo": {
      "lance": "c7h7",
      "acerto": "Xeque-mate!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: todos os xeques, um por um. Fugir, tapar ou capturar? Nada? Mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate em 1",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k7/8/8/1N6/3Q4/8/2K5/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d4a7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3N1k2/8/8/8/2Q5/8/8/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "c4f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/Q7/8/5N2/8/K7/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a7g7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para conferir se um xeque é mate, perguntamos se o rei pode…",
      "opcoes": [
       "Fugir, tapar ou capturar",
       "Rocar ou promover"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "3N4/k7/8/8/1Q6/6K1/8/8 w - - 0 1",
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
     "fen": "4k3/2Q5/8/5N2/8/1K6/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "c7e7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/k7/8/N7/6K1/8/1Q6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "b1b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/6Q1/7N/8/8/8/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "g6g7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é o primeiro passo para achar um mate em 1?",
     "opcoes": [
      "Listar todos os xeques",
      "Capturar a peça mais perto"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-26",
   "semana": 26,
   "bimestre": 4,
   "titulo": "Mate em 1 na última fileira",
   "icone": "🚪",
   "ilustra": "castelo",
   "objetivo": "Reconhecer o mate do corredor: o rei preso atrás dos próprios peões leva mate na última fileira.",
   "atividade": "Partidas com a \"porta fechada\": cada aluno confere, de tempos em tempos, se o próprio rei tem uma casa de fuga.",
   "abertura": "O rei atrás dos peões pode ficar trancado. É o mate do corredor!",
   "teoria": [
    {
     "fen": "6k1/5ppp/8/1n6/8/4K3/2R5/8 w - - 0 1",
     "texto": "O rei preto está atrás dos próprios peões: ele não tem para onde ir.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "f7",
        "g7",
        "h7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/1n6/8/4K3/2R5/8 w - - 0 1",
     "texto": "Uma torre ou a dama na última fileira dá mate. É o **mate do corredor**!",
     "pose": "atencao",
     "setas": [
      {
       "de": "c2",
       "para": "c8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/1n6/8/4K3/2R5/8 w - - 0 1",
     "texto": "Sua vez: dê o mate do corredor com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "c2c8",
      "acerto": "Mate do corredor!"
     }
    },
    {
     "fen": "7k/6pp/8/8/1R6/8/1BK5/8 w - - 0 1",
     "texto": "Com o rei no canto, até dois peões bastam para trancar a porta.",
     "destaques": [
      {
       "casas": [
        "g7",
        "h7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei trancado atrás dos peões? Procure a última fileira!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do corredor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/R2n4/6K1/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "a3a8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/1K2R3/1n6/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e3e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/1RB5/8/8/8/2K5 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b5b8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate do corredor, quem tranca o rei?",
      "opcoes": [
       "Os próprios peões dele",
       "Os peões do adversário"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/1R6/6Kn/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b4b8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/4R3/8/3K4/7n/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "e5e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/3R2pp/8/8/8/8/8/3K3B w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d7d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/R7/8/8/8/8/6Kn w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "a6a8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Como evitar levar o mate do corredor?",
     "opcoes": [
      "Abrir uma casa de fuga para o rei",
      "Avançar todos os peões do outro lado"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-27",
   "semana": 27,
   "bimestre": 4,
   "titulo": "Mate com duas peças",
   "icone": "🤝",
   "ilustra": "tres",
   "objetivo": "Dar mate com duas peças trabalhando juntas: dama e cavalo, torre e bispo, duas torres.",
   "atividade": "Partidas em que cada aluno tenta levar duas peças para perto do rei adversário antes de atacar.",
   "abertura": "Uma peça sozinha raramente dá mate. Duas juntas, sim!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Uma peça sozinha raramente dá mate. **Duas peças juntas** são muito mais fortes!",
     "pose": "apresentando",
     "ilustra": "tres"
    },
    {
     "fen": "1k6/8/8/N7/8/8/2K5/7Q w - - 0 1",
     "texto": "Dama e cavalo: o cavalo branco protege a casa, e a dama branca dá o mate colada no rei.",
     "animacao": [
      "h1b7"
     ]
    },
    {
     "fen": "k7/2R5/8/8/8/2K1R3/8/8 w - - 0 1",
     "texto": "Duas torres: uma tranca a fileira, a outra dá o mate.",
     "animacao": [
      "e3e8"
     ]
    },
    {
     "fen": "5k2/2Q5/8/6N1/8/8/8/2K5 w - - 0 1",
     "texto": "Sua vez: dê o mate com a dama branca, protegida pelo cavalo!",
     "pose": "curioso",
     "interativo": {
      "lance": "c7f7",
      "acerto": "Trabalho em equipe!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: traga duas peças para perto do rei. Uma protege, a outra dá o mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Duas peças",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/k7/8/1R6/4K3/8/5R2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "f1a1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/7k/8/7N/8/6K1/1Q6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "b1g6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/2B1R3/8/8/8/8/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e6e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/4R3/8/3K4/8/1R6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "e5a5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Por que a dama colada no rei não é capturada?",
      "opcoes": [
       "Outra peça protege a dama",
       "O rei não pode capturar a dama"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5k2/8/8/3Q2N1/8/8/8/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d5f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/k7/8/1R6/8/7K/8/6R1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "g1a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/2B3pp/8/8/8/5R2/2K5/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "f3f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/7k/4N3/8/8/8/K5Q1/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "g2g7"
     ]
    }
   ]
  },
  {
   "id": "3-28",
   "semana": 28,
   "bimestre": 4,
   "titulo": "Mate em 2: xeque, resposta e mate",
   "icone": "2️⃣",
   "ilustra": "escada",
   "objetivo": "Achar o mate em 2: um primeiro lance forte (quase sempre xeque), a resposta obrigatória e o mate.",
   "atividade": "Partidas com o desafio do \"dois lances à frente\": antes de dar xeque, o aluno diz como o adversário vai responder.",
   "abertura": "Agora a gente pensa dois lances à frente!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "No **mate em 2**, você joga, o adversário responde, e você dá o mate.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "2k5/8/8/8/8/6R1/1R6/2K5 w - - 0 1",
     "texto": "A torre branca dá xeque em g7. O rei preto só tem uma resposta: ir para a última fileira.",
     "animacao": [
      "g3g7",
      "c8d8"
     ]
    },
    {
     "fen": "3k4/6R1/8/8/8/8/1R6/2K5 w - - 0 1",
     "texto": "Agora a outra torre branca dá o mate em b8!",
     "animacao": [
      "b2b8"
     ]
    },
    {
     "fen": "1k6/8/8/8/8/1KR5/3R4/8 w - - 0 1",
     "texto": "Sua vez: dê o mate em 2 com as torres brancas. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "d2d7",
      "acerto": "Primeiro lance certo! O mate vem a seguir."
     }
    },
    {
     "fen": "inicial",
     "texto": "Dica: o melhor primeiro lance deixa o rei com uma resposta só, e aí o mate fica fácil.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeque, resposta, mate. Pense sempre na resposta do adversário!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate em 2",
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
      "fen": "2k5/8/8/8/8/8/1K1R4/5R2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "f1f7",
       "c8b8",
       "d2d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/8/8/1R6/2K5/8/Q7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a1a7",
       "c8d8",
       "b4b8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate em 2, o primeiro lance quase sempre é…",
      "opcoes": [
       "Um xeque que deixa o rei com poucas casas",
       "Um lance de peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/8/1R6/8/2K5/5R2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b4b7",
       "e8d8",
       "f1f8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/k7/8/5Q2/8/1K6/8/4R3 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "f5b5",
      "a7a8",
      "e1a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/8/8/8/R7/8/2R5/3K4 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "a4a7",
      "d8e8",
      "c2c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/8/8/8/1R6/5RK1/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "b4b7",
      "g8h8",
      "f3f8"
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
   "id": "3-29",
   "semana": 29,
   "bimestre": 4,
   "titulo": "Mate em 2 na última fileira",
   "icone": "🧱",
   "ilustra": "castelo",
   "objetivo": "Dar mate em 2 na última fileira quando o adversário consegue tapar o primeiro xeque.",
   "atividade": "Partidas com a \"porta dupla\": quem tiver duas peças pesadas mirando a última fileira avisa a dupla e tenta o mate.",
   "abertura": "Ele tapou o xeque? Então vem o segundo!",
   "teoria": [
    {
     "fen": "6k1/2r2ppp/8/8/8/KRR5/8/8 w - - 0 1",
     "texto": "O rei preto está trancado, mas a torre preta pode **tapar** o xeque na última fileira.",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "c7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "6k1/2r2ppp/8/8/8/KRR5/8/8 w - - 0 1",
     "texto": "A torre branca dá xeque em b8, e a torre preta tapa em c8.",
     "animacao": [
      "b3b8",
      "c7c8"
     ]
    },
    {
     "fen": "1Rr3k1/5ppp/8/8/8/K1R5/8/8 w - - 0 1",
     "texto": "Agora a outra torre branca captura em c8: é mate! Duas peças contra uma defensora.",
     "animacao": [
      "b8c8"
     ]
    },
    {
     "fen": "7k/6pp/8/8/8/8/7K/1Q2r2R w - - 0 1",
     "texto": "Sua vez: dê o mate em 2 na última fileira. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "b1b8",
      "acerto": "Isso! Agora ele tapa e você dá o mate."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: conte atacantes e defensores da última fileira. Se você tem mais, é mate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Última fileira",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/R4ppp/8/2r5/8/8/7R/1K6 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a7a8",
       "c5c8",
       "a8c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/8/5r2/Q7/8/1K4R1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "a3a8",
       "f4f8",
       "a8f8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/3r1ppp/8/7R/2R5/8/8/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c4c8",
       "d7d8",
       "c8d8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando o adversário tapa o xeque, o que dá o mate?",
      "opcoes": [
       "A segunda peça, capturando quem tapou",
       "O rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/8/8/K1Q5/2Rr4/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "c3c8",
       "d2d8",
       "c8d8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/4rR2/8/8/2R5/8/2K5 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c3c8",
      "e6e8",
      "c8e8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/5rpp/6Q1/8/8/3R4/8/3K4 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "d3d8",
      "f7f8",
      "d8f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/3r4/8/2R5/8/1K1R4 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "c3c8",
      "d5d8",
      "c8d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/6pp/2r5/8/8/1R6/8/5KQ1 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "b3b8",
      "c6c8",
      "b8c8"
     ]
    }
   ]
  },
  {
   "id": "3-30",
   "semana": 30,
   "bimestre": 4,
   "titulo": "Defesa contra o mate",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Ver a ameaça de mate do adversário e se defender: abrir uma casa de fuga ou cobrir a última fileira.",
   "atividade": "Partidas com o \"alarme do mate\": antes de cada lance, o aluno confere se o adversário ameaça mate em 1.",
   "abertura": "Quem sabe dar mate também precisa saber se defender!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quem sabe dar mate também precisa saber se **defender** do mate!",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "3r2k1/5ppp/8/8/N7/8/5PPP/6K1 w - - 0 1",
     "texto": "A torre preta ameaça ir para d1 e dar o mate do corredor no rei branco.",
     "pose": "atencao",
     "setas": [
      {
       "de": "d8",
       "para": "d1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "3r2k1/5ppp/8/8/N7/8/5PPP/6K1 w - - 0 1",
     "texto": "Defesa 1: abra uma **janela**. Sua vez: leve o peão branco até ==h3==.",
     "pose": "curioso",
     "interativo": {
      "lance": "h2h3",
      "acerto": "Agora o rei tem por onde fugir!"
     }
    },
    {
     "fen": "4r2k/R4ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
     "texto": "Defesa 2: **cubra** a última fileira. Sua vez: leve a torre branca até ==a1==.",
     "pose": "curioso",
     "interativo": {
      "lance": "a7a1",
      "acerto": "Fileira protegida!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: a cada lance dele, pergunte: ele ameaça mate? Se sim, abra a janela ou cubra a fileira!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Defenda-se",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "2r3k1/5ppp/8/8/1N6/8/5PPP/6K1 w - - 0 1",
      "pergunta": "Defenda-se: abra uma janela com o peão branco até g3",
      "solucao": [
       "g2g3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3r2k1/R4ppp/8/8/8/8/5PPP/7K w - - 0 1",
      "pergunta": "Defenda-se: leve a torre branca para a1",
      "solucao": [
       "a7a1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O que a torre preta ameaça?",
      "opcoes": [
       "Mate na primeira fileira",
       "Capturar um peão branco"
      ],
      "correta": 0,
      "fen": "4r1k1/5ppp/8/2N5/8/8/5PPP/6K1 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é a pergunta do alarme do mate?",
      "opcoes": [
       "Ele ameaça mate em 1?",
       "Quantos peões ele tem?"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Uma \"janela\" para o rei é…",
      "opcoes": [
       "Uma casa de fuga aberta por um peão",
       "Uma torre na última fileira"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1r4k1/5ppp/8/8/3N4/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Defenda-se: abra uma janela com o peão branco até h3",
     "solucao": [
      "h2h3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual destes lances NÃO evita o mate?",
     "opcoes": [
      "Bispo branco para f3",
      "Peão branco para h3",
      "Peão branco para g3"
     ],
     "correta": 0,
     "explicacao": "Depois de Bf3, a torre preta dá xeque em e1 e o bispo não consegue tapar.",
     "fen": "4r1k1/1B3ppp/8/8/8/8/5PPP/6K1 w - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "2r4k/5ppp/1R6/8/8/8/5PPP/6K1 w - - 0 1",
     "pergunta": "Defenda-se: leve a torre branca para b1",
     "solucao": [
      "b6b1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando é bom abrir a janela do rei?",
     "opcoes": [
      "Quando der tempo, antes que o mate apareça",
      "Só depois de levar xeque"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "3-31",
   "semana": 31,
   "bimestre": 4,
   "titulo": "Revisão do ano: festival de táticas",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Revisar todas as táticas e mates do ano em um festival de problemas.",
   "atividade": "Festival em equipes: cada equipe resolve problemas no tabuleiro grande e ganha pontos. Depois, partidas livres.",
   "abertura": "Festival de táticas: garfo, cravada, espeto, descoberto, xeque duplo e mates!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Neste ano: **garfo**, **cravada**, **espeto**, **descoberto**, **xeque duplo**, **remoção do defensor**, **desvio** e **mates**!",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "6k1/5p2/8/8/4b3/8/8/4R1K1 w - - 0 1",
     "texto": "**Aula 3, Revisão: peças penduradas e a pergunta mágica:** Peça **pendurada** é a que está atacada e ninguém defende. O bispo preto está assim!",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "vermelho"
      }
     ],
     "setas": [
      {
       "de": "e1",
       "para": "e4",
       "cor": "vermelho"
      }
     ],
     "pose": "pensativo"
    },
    {
     "fen": "4k3/5r2/8/5B2/8/8/1K2n3/8 w - - 0 1",
     "texto": "**Aula 6, A cravada:** O bispo branco vai para g6. Agora a torre preta está na frente do rei preto.",
     "animacao": [
      "f5g6"
     ]
    },
    {
     "fen": "2n4k/6r1/8/B7/8/8/5K2/8 w - - 0 1",
     "texto": "**Aula 10, Cravada ou espeto?:** Cravada: o bispo branco ataca a torre preta, e atrás dela está o rei preto.",
     "animacao": [
      "a5c3"
     ]
    },
    {
     "fen": "1RN3k1/8/6q1/8/8/8/K7/8 w - - 0 1",
     "texto": "**Aula 13, O xeque duplo:** O cavalo branco pula para e7: ele dá xeque, e a torre branca também!",
     "animacao": [
      "c8e7"
     ]
    },
    {
     "fen": "3nkr2/3R4/7B/8/8/8/6K1/8 w - - 0 1",
     "texto": "**Aula 18, Desvio: tire o defensor do lugar:** O rei preto defende a torre preta de f8. O bispo branco ataca, mas o rei protege.",
     "setas": [
      {
       "de": "h6",
       "para": "f8",
       "cor": "vermelho"
      }
     ],
     "destaques": [
      {
       "casas": [
        "e8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1n2r1k1/6pp/8/8/4b3/2N5/6PP/1R4K1 w - - 0 1",
     "texto": "**Aula 22, Sobrecarga e lance intermediário:** A torre preta faz **dois trabalhos**: defende o cavalo preto de b8 e o bispo preto de e4. Ela está **sobrecarregada**.",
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
     "fen": "6k1/5ppp/8/1n6/8/4K3/2R5/8 w - - 0 1",
     "texto": "**Aula 26, Mate em 1 na última fileira:** O rei preto está atrás dos próprios peões: ele não tem para onde ir.",
     "destaques": [
      {
       "casas": [
        "f7",
        "g7",
        "h7"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/2r2ppp/8/8/8/KRR5/8/8 w - - 0 1",
     "texto": "**Aula 29, Mate em 2 na última fileira:** O rei preto está trancado, mas a torre preta pode **tapar** o xeque na última fileira.",
     "destaques": [
      {
       "casas": [
        "c7"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O método vale para tudo: **xeques**, **capturas** e **ameaças**, nessa ordem.",
     "pose": "pensativo"
    },
    {
     "fen": "5k2/8/3R4/6Q1/8/8/5K2/8 w - - 0 1",
     "texto": "Sua vez: dê o mate em 2. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "d6d7",
      "acerto": "Primeiro lance certo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: em toda posição tem uma ideia esperando. Procure!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Festival",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/7k/8/3R4/8/2K5/8/6R1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d5h5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/1R6/2R5/8/8/1K6/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "c5a5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2n3k1/5ppp/8/8/8/8/2R4K/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "c2c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/7k/1Q6/1R6/8/8/6K1 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "b4g4",
       "h6h7",
       "b5h5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/5R2/8/8/5K1R/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 2 lances",
      "solucao": [
       "h2h7",
       "e8d8",
       "f5f8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7N/5Q2/7k/8/8/8/8/4K3 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "f7g6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/6pp/8/8/7B/4K3/8/3R4 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d1d8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "4k3/8/R4R2/8/8/2K5/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "a6a7",
      "e8d8",
      "f6f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/6pp/8/8/8/2K5/2R1r2Q/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "h2b8",
      "e2e8",
      "b8e8"
     ]
    }
   ]
  },
  {
   "id": "3-32",
   "semana": 32,
   "bimestre": 4,
   "titulo": "Torneio de encerramento",
   "icone": "🏆",
   "ilustra": "coroa",
   "objetivo": "Jogar o torneio de encerramento do ano usando tudo o que foi aprendido.",
   "atividade": "Torneio de encerramento em 4 ou 5 rodadas (sistema suíço), com anotação e premiação no fim.",
   "abertura": "Último dia do ano: torneio de encerramento!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje é o **torneio de encerramento**! Antes, um aquecimento rápido.",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "k7/8/8/8/3n1n2/8/4P3/1K6 w - - 0 1",
     "texto": "**Aula 5, Garfo de todas as peças:** O peão branco avança e ataca os dois cavalos pretos. Um deles vai cair!",
     "animacao": [
      "e2e3"
     ],
     "pose": "pensativo"
    },
    {
     "fen": "8/1k1BR3/8/8/8/5q2/8/K7 w - - 0 1",
     "texto": "**Aula 12, O xeque descoberto:** O bispo branco está na frente da torre branca, que mira o rei preto.",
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
     "fen": "2q1k3/8/8/8/2N5/8/8/2R3K1 w - - 0 1",
     "texto": "**Aula 20, Combinações: duas táticas juntas:** O cavalo branco pula para d6: dá xeque, ataca a dama… e ainda descobre a torre branca!",
     "animacao": [
      "c4d6"
     ]
    },
    {
     "fen": "2k5/8/8/8/8/6R1/1R6/2K5 w - - 0 1",
     "texto": "**Aula 28, Mate em 2: xeque, resposta e mate:** A torre branca dá xeque em g7. O rei preto só tem uma resposta: ir para a última fileira.",
     "animacao": [
      "g3g7",
      "c8d8"
     ]
    },
    {
     "fen": "7k/6pp/8/6R1/4r3/1K6/7Q/8 w - - 0 1",
     "texto": "Aquecimento: dê o mate em 2. Eu respondo pelas pretas!",
     "pose": "curioso",
     "interativo": {
      "lance": "h2b8",
      "acerto": "Aquecido!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Lembre: a cada lance, **o que ele ameaça?** e **tenho uma tática?** Bom torneio!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Aquecimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1R6/8/k7/8/3R4/8/5K2/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "d4a4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/B5pp/8/8/8/8/8/2R2K2 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "c1c8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/1R6/8/8/8/8/1K4R1/8 w - - 0 1",
      "pergunta": "Dê xeque-mate em 1 lance",
      "solucao": [
       "g2g8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "5k2/3Q4/8/6N1/8/8/8/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate em 1 lance",
     "solucao": [
      "d7f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/6pp/8/8/R4r2/K7/Q7/8 w - - 0 1",
     "pergunta": "Dê xeque-mate em 2 lances",
     "solucao": [
      "a4a8",
      "f4f8",
      "a8f8"
     ]
    }
   ]
  }
 ]
};
