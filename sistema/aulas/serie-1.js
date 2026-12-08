// Gerado por ferramentas/gera-aulas-1ano.js — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['1'] = {
 "serie": "1",
 "nome": "1º ano",
 "idade": "6 e 7 anos",
 "descricao": "O tabuleiro, as peças, xeque, xeque-mate e a primeira partida completa. Linguagem de conversa, histórias e muito movimento.",
 "bimestres": [
  "O reino do tabuleiro",
  "Cavalo, peão e o valor das peças",
  "Xeque e xeque-mate",
  "Jogando de verdade"
 ],
 "aulas": [
  {
   "id": "1-01",
   "semana": 1,
   "bimestre": 1,
   "titulo": "Bem-vindos ao xadrez!",
   "icone": "♟️",
   "ilustra": "festa",
   "objetivo": "Conhecer o jogo: dois exércitos, brancas e pretas, e as brancas começam.",
   "atividade": "Roda de conversa: quem já viu um tabuleiro? Passe uma peça de verdade de mão em mão.",
   "abertura": "Hoje começa uma aventura: vamos conhecer o xadrez, o jogo dos reis!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Oi, turma! Eu sou o professor Fhellipe. Hoje a gente vai conhecer um jogo muito legal: o **xadrez**!",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "inicial",
     "texto": "O xadrez é uma batalha de mentirinha entre dois exércitos: as **brancas** e as **pretas**.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1",
        "a2",
        "b2",
        "c2",
        "d2",
        "e2",
        "f2",
        "g2",
        "h2"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "a7",
        "b7",
        "c7",
        "d7",
        "e7",
        "f7",
        "g7",
        "h7",
        "a8",
        "b8",
        "c8",
        "d8",
        "e8",
        "f8",
        "g8",
        "h8"
       ],
       "cor": "azul"
      }
     ],
     "ilustra": "escudo"
    },
    {
     "fen": "inicial",
     "texto": "Este é o exército das **brancas**. Ele fica pertinho de você.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1",
        "a2",
        "b2",
        "c2",
        "d2",
        "e2",
        "f2",
        "g2",
        "h2"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "E este é o exército das **pretas**, lá do outro lado.",
     "destaques": [
      {
       "casas": [
        "a7",
        "b7",
        "c7",
        "d7",
        "e7",
        "f7",
        "g7",
        "h7",
        "a8",
        "b8",
        "c8",
        "d8",
        "e8",
        "f8",
        "g8",
        "h8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Quem começa? As **brancas** sempre jogam primeiro! Olha só:",
     "pose": "surpreso",
     "animacao": [
      "e2e4"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Depois as pretas respondem. Um lance de cada vez, como numa conversa.",
     "animacao": [
      "e2e4",
      "e7e5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Sua vez! Toque no **rei branco**: é a peça mais alta, com uma cruzinha na cabeça.",
     "pose": "curioso",
     "interativo": {
      "casa": "e1",
      "acerto": "Isso! Esse é o rei, o chefe do exército."
     }
    },
    {
     "fen": "inicial",
     "texto": "O objetivo do jogo é pegar o rei do adversário. Isso tem um nome: **xeque-mate**!",
     "ilustra": "coroa"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dois exércitos, as brancas começam e cada um joga uma vez. Bora praticar?",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Conhecendo o jogo",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quem começa o jogo de xadrez?",
      "opcoes": [
       "As pretas",
       "As brancas",
       "Quem quiser"
      ],
      "correta": 1,
      "explicacao": "As brancas sempre começam."
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque no rei branco",
      "resposta": [
       "e1"
      ],
      "dica": "É a peça mais alta, com uma cruzinha."
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque no rei preto",
      "resposta": [
       "e8"
      ],
      "dica": "Ele fica lá do outro lado, bem no meio."
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos exércitos jogam no xadrez?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1,
      "explicacao": "Dois: as brancas e as pretas."
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque numa peça preta",
      "resposta": [
       "a7",
       "b7",
       "c7",
       "d7",
       "e7",
       "f7",
       "g7",
       "h7",
       "a8",
       "b8",
       "c8",
       "d8",
       "e8",
       "f8",
       "g8",
       "h8"
      ],
      "dica": "As pretas estão lá longe."
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Depois que as brancas jogam, quem joga?",
     "opcoes": [
      "As brancas de novo",
      "As pretas"
     ],
     "correta": 1,
     "explicacao": "Um lance de cada vez."
    },
    {
     "tipo": "casa",
     "fen": "inicial",
     "pergunta": "Toque numa peça branca",
     "resposta": [
      "a1",
      "b1",
      "c1",
      "d1",
      "e1",
      "f1",
      "g1",
      "h1",
      "a2",
      "b2",
      "c2",
      "d2",
      "e2",
      "f2",
      "g2",
      "h2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é o objetivo do xadrez?",
     "opcoes": [
      "Pegar todos os peões",
      "Dar xeque-mate no rei",
      "Chegar primeiro do outro lado"
     ],
     "correta": 1,
     "explicacao": "Quem dá xeque-mate vence."
    },
    {
     "tipo": "multipla",
     "pergunta": "Como se chama este jogo?",
     "opcoes": [
      "Dama",
      "Xadrez",
      "Ludo"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-02",
   "semana": 2,
   "bimestre": 1,
   "titulo": "O tabuleiro",
   "icone": "🏁",
   "ilustra": "mapa",
   "objetivo": "Reconhecer o tabuleiro: 64 casas, claras e escuras, e o canto claro à direita.",
   "atividade": "Cada dupla monta o tabuleiro vazio na posição certa e confere o canto claro à direita.",
   "abertura": "Todo jogo precisa de um campo. O nosso é o tabuleiro!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Este é o **tabuleiro**. É o campo onde a batalha acontece.",
     "pose": "apresentando",
     "ilustra": "mapa"
    },
    {
     "fen": "vazio",
     "texto": "Ele é cheio de quadradinhos, chamados **casas**. Ao todo são 64!"
    },
    {
     "fen": "vazio",
     "texto": "Tem casas **claras** e casas **escuras**: uma clara, uma escura, igual a um tapete.",
     "destaques": [
      {
       "casas": [
        "a2",
        "a4",
        "a6",
        "a8",
        "b1",
        "b3",
        "b5",
        "b7",
        "c2",
        "c4",
        "c6",
        "c8",
        "d1",
        "d3",
        "d5",
        "d7",
        "e2",
        "e4",
        "e6",
        "e8",
        "f1",
        "f3",
        "f5",
        "f7",
        "g2",
        "g4",
        "g6",
        "g8",
        "h1",
        "h3",
        "h5",
        "h7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Contando de um lado até o outro, são **8 casas**.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "E de baixo até em cima, também **8 casas**. Oito vezes oito dá 64!",
     "destaques": [
      {
       "casas": [
        "a1",
        "a2",
        "a3",
        "a4",
        "a5",
        "a6",
        "a7",
        "a8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Regra de ouro: a casa do canto, à sua **direita**, é sempre **clara**.",
     "destaques": [
      {
       "casas": [
        "h1"
       ],
       "cor": "amarelo"
      }
     ],
     "ilustra": "estrela"
    },
    {
     "fen": "vazio",
     "texto": "Sua vez: toque no canto claro que fica perto de você.",
     "pose": "curioso",
     "interativo": {
      "casa": "h1",
      "acerto": "Isso! Canto claro à direita."
     }
    },
    {
     "fen": "vazio",
     "texto": "Se o canto da direita estiver escuro, é só girar o tabuleiro!",
     "pose": "atencao"
    },
    {
     "fen": "vazio",
     "texto": "Resumo: 64 casinhas, claras e escuras, e canto claro à direita.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Casas do tabuleiro",
    "itens": [
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa escura",
      "resposta": [
       "a1",
       "a3",
       "a5",
       "a7",
       "b2",
       "b4",
       "b6",
       "b8",
       "c1",
       "c3",
       "c5",
       "c7",
       "d2",
       "d4",
       "d6",
       "d8",
       "e1",
       "e3",
       "e5",
       "e7",
       "f2",
       "f4",
       "f6",
       "f8",
       "g1",
       "g3",
       "g5",
       "g7",
       "h2",
       "h4",
       "h6",
       "h8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa clara",
      "resposta": [
       "a2",
       "a4",
       "a6",
       "a8",
       "b1",
       "b3",
       "b5",
       "b7",
       "c2",
       "c4",
       "c6",
       "c8",
       "d1",
       "d3",
       "d5",
       "d7",
       "e2",
       "e4",
       "e6",
       "e8",
       "f1",
       "f3",
       "f5",
       "f7",
       "g2",
       "g4",
       "g6",
       "g8",
       "h1",
       "h3",
       "h5",
       "h7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque num canto claro",
      "resposta": [
       "h1",
       "a8"
      ],
      "dica": "Olhe os quatro cantinhos."
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas casas tem o tabuleiro?",
      "opcoes": [
       "8",
       "32",
       "64"
      ],
      "correta": 2,
      "explicacao": "Oito vezes oito: 64."
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque no canto escuro perto de você",
      "resposta": [
       "a1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "A casa do canto à sua direita é…",
     "opcoes": [
      "Clara",
      "Escura"
     ],
     "correta": 0,
     "explicacao": "Canto claro à direita, sempre."
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque numa casa escura",
     "resposta": [
      "a1",
      "a3",
      "a5",
      "a7",
      "b2",
      "b4",
      "b6",
      "b8",
      "c1",
      "c3",
      "c5",
      "c7",
      "d2",
      "d4",
      "d6",
      "d8",
      "e1",
      "e3",
      "e5",
      "e7",
      "f2",
      "f4",
      "f6",
      "f8",
      "g1",
      "g3",
      "g5",
      "g7",
      "h2",
      "h4",
      "h6",
      "h8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas casas tem de um lado até o outro?",
     "opcoes": [
      "6",
      "8",
      "10"
     ],
     "correta": 1
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque no canto claro lá de longe",
     "resposta": [
      "a8"
     ]
    }
   ]
  },
  {
   "id": "1-03",
   "semana": 3,
   "bimestre": 1,
   "titulo": "As fileiras",
   "icone": "🛣️",
   "ilustra": "rua",
   "objetivo": "Reconhecer as fileiras (linhas deitadas) e seus números de 1 a 8.",
   "atividade": "Tabuleiro humano: cada fileira de carteiras é uma fileira do tabuleiro; a turma diz o número.",
   "abertura": "No tabuleiro tem ruas! Elas se chamam fileiras.",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Hoje vamos passear pelo tabuleiro. Primeiro, as **fileiras**!",
     "pose": "apresentando",
     "ilustra": "rua"
    },
    {
     "fen": "vazio",
     "texto": "Fileira é uma linha **deitada**, de um lado até o outro, como uma rua.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "a1",
       "para": "h1",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Cada fileira tem um **número**. Esta é a fileira 1, pertinho de você.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Esta é a fileira **4**, no meio do caminho.",
     "destaques": [
      {
       "casas": [
        "a4",
        "b4",
        "c4",
        "d4",
        "e4",
        "f4",
        "g4",
        "h4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "São **8 fileiras**: da 1, perto de você, até a 8, lá longe. Os números ficam na beirada.",
     "setas": [
      {
       "de": "a1",
       "para": "h1",
       "cor": "azul"
      },
      {
       "de": "a2",
       "para": "h2",
       "cor": "azul"
      },
      {
       "de": "a3",
       "para": "h3",
       "cor": "azul"
      },
      {
       "de": "a4",
       "para": "h4",
       "cor": "azul"
      },
      {
       "de": "a5",
       "para": "h5",
       "cor": "azul"
      },
      {
       "de": "a6",
       "para": "h6",
       "cor": "azul"
      },
      {
       "de": "a7",
       "para": "h7",
       "cor": "azul"
      },
      {
       "de": "a8",
       "para": "h8",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Toda fileira tem **8 casas**.",
     "destaques": [
      {
       "casas": [
        "a3",
        "b3",
        "c3",
        "d3",
        "e3",
        "f3",
        "g3",
        "h3"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Sua vez: toque na casa amarela da fileira 5.",
     "pose": "curioso",
     "destaques": [
      {
       "casas": [
        "c5"
       ],
       "cor": "amarelo"
      }
     ],
     "interativo": {
      "casa": "c5",
      "acerto": "Isso! Fileira 5."
     }
    },
    {
     "fen": "vazio",
     "texto": "Resumo: fileira é deitada e tem número.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Fileiras",
    "itens": [
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa da fileira 1",
      "resposta": [
       "a1",
       "b1",
       "c1",
       "d1",
       "e1",
       "f1",
       "g1",
       "h1"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa da fileira 8",
      "resposta": [
       "a8",
       "b8",
       "c8",
       "d8",
       "e8",
       "f8",
       "g8",
       "h8"
      ],
      "dica": "É a fileira lá de longe."
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa da fileira 4",
      "resposta": [
       "a4",
       "b4",
       "c4",
       "d4",
       "e4",
       "f4",
       "g4",
       "h4"
      ],
      "dica": "Os números ficam na beirada do tabuleiro."
     },
     {
      "tipo": "multipla",
      "pergunta": "Fileira é uma linha…",
      "opcoes": [
       "Em pé",
       "Deitada",
       "Torta"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual fileira está pintada?",
      "opcoes": [
       "Fileira 3",
       "Fileira 6",
       "Fileira 8"
      ],
      "correta": 1,
      "fen": "vazio",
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
        "cor": "verde"
       }
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque numa casa da fileira 3",
     "resposta": [
      "a3",
      "b3",
      "c3",
      "d3",
      "e3",
      "f3",
      "g3",
      "h3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas fileiras tem o tabuleiro?",
     "opcoes": [
      "6",
      "8",
      "10"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual fileira está pintada?",
     "opcoes": [
      "Fileira 2",
      "Fileira 7",
      "Fileira 1"
     ],
     "correta": 0,
     "fen": "vazio",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "c2",
        "d2",
        "e2",
        "f2",
        "g2",
        "h2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque numa casa da fileira 7",
     "resposta": [
      "a7",
      "b7",
      "c7",
      "d7",
      "e7",
      "f7",
      "g7",
      "h7"
     ]
    }
   ]
  },
  {
   "id": "1-04",
   "semana": 4,
   "bimestre": 1,
   "titulo": "As colunas",
   "icone": "🏢",
   "ilustra": "predio",
   "objetivo": "Reconhecer as colunas (linhas em pé) e suas letras de a até h.",
   "atividade": "Cantar as letras das colunas apontando no tabuleiro grande: a, b, c, d, e, f, g, h.",
   "abertura": "Agora os prédios do tabuleiro: as colunas!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Agora as **colunas**! Coluna é uma linha **em pé**, como um prédio.",
     "pose": "apresentando",
     "ilustra": "predio",
     "destaques": [
      {
       "casas": [
        "a1",
        "a2",
        "a3",
        "a4",
        "a5",
        "a6",
        "a7",
        "a8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Cada coluna tem uma **letra**: a, b, c, d, e, f, g, h. Olhe as letrinhas embaixo.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Esta é a coluna **e**.",
     "destaques": [
      {
       "casas": [
        "e1",
        "e2",
        "e3",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Toda coluna tem **8 casas**, de baixo até em cima.",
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
     "fen": "vazio",
     "texto": "Não confunda: **fileira** é deitada, **coluna** é em pé.",
     "destaques": [
      {
       "casas": [
        "a4",
        "b4",
        "c4",
        "d4",
        "e4",
        "f4",
        "g4",
        "h4"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "b1",
        "b2",
        "b3",
        "b4",
        "b5",
        "b6",
        "b7",
        "b8"
       ],
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Sua vez: toque na casa amarela da coluna g.",
     "pose": "curioso",
     "destaques": [
      {
       "casas": [
        "g6"
       ],
       "cor": "amarelo"
      }
     ],
     "interativo": {
      "casa": "g6",
      "acerto": "Isso! Coluna g."
     }
    },
    {
     "fen": "vazio",
     "texto": "Resumo: coluna é em pé e tem letra.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Colunas",
    "itens": [
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa da coluna a",
      "resposta": [
       "a1",
       "a2",
       "a3",
       "a4",
       "a5",
       "a6",
       "a7",
       "a8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa da coluna h",
      "resposta": [
       "h1",
       "h2",
       "h3",
       "h4",
       "h5",
       "h6",
       "h7",
       "h8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque numa casa da coluna d",
      "resposta": [
       "d1",
       "d2",
       "d3",
       "d4",
       "d5",
       "d6",
       "d7",
       "d8"
      ],
      "dica": "As letras ficam embaixo do tabuleiro."
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual coluna está pintada?",
      "opcoes": [
       "Coluna c",
       "Coluna f",
       "Coluna a"
      ],
      "correta": 0,
      "fen": "vazio",
      "destaques": [
       {
        "casas": [
         "c1",
         "c2",
         "c3",
         "c4",
         "c5",
         "c6",
         "c7",
         "c8"
        ],
        "cor": "verde"
       }
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A linha pintada é fileira ou coluna?",
      "opcoes": [
       "Fileira",
       "Coluna"
      ],
      "correta": 1,
      "explicacao": "Está em pé: é coluna.",
      "fen": "vazio",
      "destaques": [
       {
        "casas": [
         "b1",
         "b2",
         "b3",
         "b4",
         "b5",
         "b6",
         "b7",
         "b8"
        ],
        "cor": "verde"
       }
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque numa casa da coluna e",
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
     "pergunta": "A linha pintada é fileira ou coluna?",
     "opcoes": [
      "Fileira",
      "Coluna"
     ],
     "correta": 0,
     "explicacao": "Está deitada: é fileira.",
     "fen": "vazio",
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
       "cor": "verde"
      }
     ]
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque numa casa da coluna b",
     "resposta": [
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
      "b6",
      "b7",
      "b8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "As colunas têm…",
     "opcoes": [
      "Números",
      "Letras",
      "Cores"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-05",
   "semana": 5,
   "bimestre": 1,
   "titulo": "As diagonais",
   "icone": "🛝",
   "ilustra": "escorregador",
   "objetivo": "Reconhecer diagonais: casas da mesma cor que se tocam pelas pontas.",
   "atividade": "Com fita crepe no chão, montar um tabuleiro e \"escorregar\" pelas diagonais pulando de casa em casa.",
   "abertura": "Hoje tem escorregador no tabuleiro!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Hoje tem **escorregador**! No xadrez ele se chama **diagonal**.",
     "pose": "apresentando",
     "ilustra": "escorregador"
    },
    {
     "fen": "vazio",
     "texto": "Diagonal é uma linha **inclinada**: as casas se encostam só pelas pontinhas.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b2",
        "c3",
        "d4",
        "e5",
        "f6",
        "g7",
        "h8"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "a1",
       "para": "h8",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Repare: as casas de uma diagonal têm todas a **mesma cor**.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b2",
        "c3",
        "d4",
        "e5",
        "f6",
        "g7",
        "h8"
       ],
       "cor": "verde"
      }
     ],
     "pose": "surpreso"
    },
    {
     "fen": "vazio",
     "texto": "Esta outra diagonal só tem casas claras.",
     "destaques": [
      {
       "casas": [
        "h1",
        "g2",
        "f3",
        "e4",
        "d5",
        "c6",
        "b7",
        "a8"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Tem diagonal grande e diagonal pequena. Esta tem só **3 casas**.",
     "destaques": [
      {
       "casas": [
        "a3",
        "b2",
        "c1"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Fileira é deitada, coluna é em pé e diagonal é inclinada!",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "c2",
        "d2",
        "e2",
        "f2",
        "g2",
        "h2"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "g1",
        "g2",
        "g3",
        "g4",
        "g5",
        "g6",
        "g7",
        "g8"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "a5",
        "b6",
        "c7",
        "d8"
       ],
       "cor": "roxo"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "Sua vez: toque na última casa do escorregador, lá em cima.",
     "pose": "curioso",
     "destaques": [
      {
       "casas": [
        "b2",
        "c3",
        "d4",
        "e5",
        "f6",
        "g7"
       ],
       "cor": "amarelo"
      }
     ],
     "interativo": {
      "casa": "h8",
      "acerto": "Isso! Chegou no topo."
     }
    },
    {
     "fen": "vazio",
     "texto": "Resumo: diagonal é inclinada e tem casas da mesma cor.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Diagonais",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Essa linha é fileira, coluna ou diagonal?",
      "opcoes": [
       "Fileira",
       "Coluna",
       "Diagonal"
      ],
      "correta": 2,
      "fen": "vazio",
      "destaques": [
       {
        "casas": [
         "h1",
         "g2",
         "f3",
         "e4",
         "d5",
         "c6",
         "b7",
         "a8"
        ],
        "cor": "verde"
       }
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Essa linha é fileira, coluna ou diagonal?",
      "opcoes": [
       "Fileira",
       "Coluna",
       "Diagonal"
      ],
      "correta": 0,
      "fen": "vazio",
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
        "cor": "verde"
       }
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Essa linha é fileira, coluna ou diagonal?",
      "opcoes": [
       "Fileira",
       "Coluna",
       "Diagonal"
      ],
      "correta": 1,
      "fen": "vazio",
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
        "cor": "verde"
       }
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa que falta no escorregador amarelo",
      "resposta": [
       "d4"
      ],
      "dica": "Siga as pontinhas das casas.",
      "destaques": [
       {
        "casas": [
         "a1",
         "b2",
         "c3",
         "e5",
         "f6",
         "g7",
         "h8"
        ],
        "cor": "amarelo"
       }
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "As casas de uma diagonal são…",
      "opcoes": [
       "Da mesma cor",
       "De cores misturadas"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Essa linha é fileira, coluna ou diagonal?",
     "opcoes": [
      "Fileira",
      "Coluna",
      "Diagonal"
     ],
     "correta": 2,
     "fen": "vazio",
     "destaques": [
      {
       "casas": [
        "c1",
        "d2",
        "e3",
        "f4",
        "g5",
        "h6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque na casa que falta no escorregador amarelo",
     "resposta": [
      "e4"
     ],
     "destaques": [
      {
       "casas": [
        "h1",
        "g2",
        "f3",
        "d5",
        "c6",
        "b7",
        "a8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A diagonal é uma linha…",
     "opcoes": [
      "Deitada",
      "Em pé",
      "Inclinada"
     ],
     "correta": 2
    },
    {
     "tipo": "multipla",
     "pergunta": "Essa linha é fileira, coluna ou diagonal?",
     "opcoes": [
      "Fileira",
      "Coluna",
      "Diagonal"
     ],
     "correta": 0,
     "fen": "vazio",
     "destaques": [
      {
       "casas": [
        "a3",
        "b3",
        "c3",
        "d3",
        "e3",
        "f3",
        "g3",
        "h3"
       ],
       "cor": "verde"
      }
     ]
    }
   ]
  },
  {
   "id": "1-06",
   "semana": 6,
   "bimestre": 1,
   "titulo": "O nome das casas",
   "icone": "📮",
   "ilustra": "endereco",
   "objetivo": "Nomear casas: letra da coluna e número da fileira (e4, a1, h8).",
   "atividade": "Batalha de endereços: o professor fala uma casa e as duplas colocam um peão nela.",
   "abertura": "Toda casa do tabuleiro tem um endereço. Vamos aprender a ler!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Toda casa tem um **nome**, como o endereço da sua casa!",
     "pose": "apresentando",
     "ilustra": "endereco"
    },
    {
     "fen": "vazio",
     "texto": "Primeiro vem a **letra** da coluna, depois o **número** da fileira.",
     "destaques": [
      {
       "casas": [
        "e1",
        "e2",
        "e3",
        "e4",
        "e5",
        "e6",
        "e7",
        "e8"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "a4",
        "b4",
        "c4",
        "d4",
        "e4",
        "f4",
        "g4",
        "h4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "vazio",
     "texto": "A coluna **e** e a fileira **4** se encontram aqui: casa ==e4==!",
     "destaques": [
      {
       "casas": [
        "e4"
       ],
       "cor": "verde"
      }
     ],
     "rotulos": [
      "e4"
     ]
    },
    {
     "fen": "vazio",
     "texto": "Olha mais algumas: ==a1==, ==h8== e ==d5==.",
     "rotulos": [
      "a1",
      "h8",
      "d5"
     ]
    },
    {
     "fen": "vazio",
     "texto": "Este é o mapa completo, cada casa com o seu nome!",
     "pose": "surpreso",
     "rotulos": "todas"
    },
    {
     "fen": "vazio",
     "texto": "Sua vez: toque na casa ==c3==.",
     "pose": "curioso",
     "interativo": {
      "casa": "c3",
      "acerto": "Isso! Coluna c, fileira 3."
     }
    },
    {
     "fen": "vazio",
     "texto": "Agora toque na casa ==f6==.",
     "pose": "curioso",
     "interativo": {
      "casa": "f6",
      "acerto": "Mandou bem!"
     }
    },
    {
     "fen": "vazio",
     "texto": "Resumo: letra primeiro, número depois.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Endereço das casas",
    "itens": [
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa d4",
      "resposta": [
       "d4"
      ],
      "dica": "Coluna d, fileira 4."
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa b7",
      "resposta": [
       "b7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa h2",
      "resposta": [
       "h2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é o nome da casa amarela?",
      "opcoes": [
       "g5",
       "e7",
       "b2"
      ],
      "correta": 0,
      "fen": "vazio",
      "destaques": [
       {
        "casas": [
         "g5"
        ],
        "cor": "amarelo"
       }
      ]
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa a8",
      "resposta": [
       "a8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque na casa e2",
     "resposta": [
      "e2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é o nome da casa amarela?",
     "opcoes": [
      "c6",
      "f3",
      "c3"
     ],
     "correta": 0,
     "fen": "vazio",
     "destaques": [
      {
       "casas": [
        "c6"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque na casa h5",
     "resposta": [
      "h5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No nome da casa, o que vem primeiro?",
     "opcoes": [
      "O número",
      "A letra"
     ],
     "correta": 1,
     "explicacao": "Letra primeiro: e4, a1, h8."
    }
   ]
  },
  {
   "id": "1-07",
   "semana": 7,
   "bimestre": 1,
   "titulo": "Conhecendo o exército",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Conhecer o nome e o lugar de cada peça na posição inicial.",
   "atividade": "Bingo das peças: o professor mostra uma peça e a turma grita o nome.",
   "abertura": "Cada exército tem 16 peças. Vamos conhecer todas!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Chegou a hora de conhecer as peças! Cada exército tem 16.",
     "pose": "apresentando",
     "ilustra": "escudo"
    },
    {
     "fen": "inicial",
     "texto": "As **torres** ficam nos cantinhos. Parecem um castelo!",
     "pose": "peca-torre",
     "destaques": [
      {
       "casas": [
        "a1",
        "h1",
        "a8",
        "h8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Do lado delas, os **cavalos**.",
     "pose": "peca-cavalo",
     "destaques": [
      {
       "casas": [
        "b1",
        "g1",
        "b8",
        "g8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Depois vêm os **bispos**, com um chapéu pontudo.",
     "pose": "peca-bispo",
     "destaques": [
      {
       "casas": [
        "c1",
        "f1",
        "c8",
        "f8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "A **dama** é a rainha. Ela gosta da casa da sua cor: dama branca na casa clara!",
     "pose": "peca-dama",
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
     "fen": "inicial",
     "texto": "E o **rei**, o chefe do exército, fica do lado da dama.",
     "pose": "peca-rei",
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
     "fen": "inicial",
     "texto": "Na frente de todos, os **peões**: 8 soldadinhos de cada lado.",
     "pose": "peca-peao",
     "ilustra": "soldado",
     "destaques": [
      {
       "casas": [
        "a2",
        "b2",
        "c2",
        "d2",
        "e2",
        "f2",
        "g2",
        "h2",
        "a7",
        "b7",
        "c7",
        "d7",
        "e7",
        "f7",
        "g7",
        "h7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Sua vez: toque na **dama branca**.",
     "pose": "curioso",
     "interativo": {
      "casa": "d1",
      "acerto": "Isso! A dama branca, na casa clara."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: torre, cavalo, bispo, dama, rei e peões. Cada um com o seu lugar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Onde está?",
    "itens": [
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque numa torre branca",
      "resposta": [
       "a1",
       "h1"
      ],
      "dica": "As torres moram nos cantinhos."
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque num cavalo preto",
      "resposta": [
       "b8",
       "g8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque num bispo branco",
      "resposta": [
       "c1",
       "f1"
      ],
      "dica": "O bispo fica ao lado do cavalo."
     },
     {
      "tipo": "casa",
      "fen": "inicial",
      "pergunta": "Toque no rei preto",
      "resposta": [
       "e8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantos peões cada exército tem?",
      "opcoes": [
       "4",
       "6",
       "8"
      ],
      "correta": 2
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "inicial",
     "pergunta": "Toque na dama preta",
     "resposta": [
      "d8"
     ],
     "dica": "A dama preta fica na casa escura."
    },
    {
     "tipo": "casa",
     "fen": "inicial",
     "pergunta": "Toque num peão branco",
     "resposta": [
      "a2",
      "b2",
      "c2",
      "d2",
      "e2",
      "f2",
      "g2",
      "h2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem é o chefe do exército?",
     "opcoes": [
      "A torre",
      "O rei",
      "O peão"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantas peças tem cada exército?",
     "opcoes": [
      "8",
      "16",
      "32"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-08",
   "semana": 8,
   "bimestre": 1,
   "titulo": "A torre",
   "icone": "🚂",
   "ilustra": "trem",
   "avatar": "peca-torre",
   "objetivo": "Movimentar a torre: linha reta, quantas casas quiser.",
   "atividade": "Trenzinho da torre: as crianças andam em fila só em linha reta pelo tabuleiro do chão.",
   "abertura": "A torre é forte e direta: ela anda igual a um trem nos trilhos.",
   "teoria": [
    {
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "Esta é a **torre**. Ela anda igual a um **trem** nos trilhos: sempre reto!",
     "pose": "apresentando",
     "ilustra": "trem"
    },
    {
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "A torre vai para a frente, para trás e para os lados.",
     "setas": [
      {
       "de": "d4",
       "para": "d8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h4",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "E vai longe, quantas casas quiser! Daqui ela alcança **14 casas**.",
     "destaques": [
      {
       "casas": [
        "e4",
        "f4",
        "g4",
        "h4",
        "c4",
        "b4",
        "a4",
        "d3",
        "d2",
        "d1",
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
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "Mas a torre **não faz curva** e não anda torto.",
     "pose": "atencao",
     "setas": [
      {
       "de": "d4",
       "para": "e5",
       "cor": "vermelho"
      },
      {
       "de": "d4",
       "para": "c3",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "Sua vez: leve a torre branca até a casa ==d8==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d8",
      "acerto": "Isso! Reto para cima, sem parar."
     }
    },
    {
     "fen": "1k6/8/8/8/8/8/7K/R7 w - - 0 1",
     "texto": "Do cantinho, a torre corre a fileira e a coluna inteiras!",
     "setas": [
      {
       "de": "a1",
       "para": "a8",
       "cor": "azul"
      },
      {
       "de": "a1",
       "para": "h1",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/8/8/7K/R7 w - - 0 1",
     "texto": "Leve a torre branca até o outro canto, em ==h1==.",
     "pose": "curioso",
     "interativo": {
      "lance": "a1h1",
      "acerto": "Piuí! O trem chegou."
     }
    },
    {
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "Resumo: a torre anda reto, quantas casas quiser.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Movimento da torre",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/8/2R5/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde a torre branca pode ir",
      "resposta": [
       "d4",
       "e4",
       "f4",
       "g4",
       "h4",
       "b4",
       "a4",
       "c3",
       "c2",
       "c1",
       "c5",
       "c6",
       "c7",
       "c8"
      ],
      "dica": "Olhe a coluna c e a fileira 4.",
      "origem": "c4"
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/8/8/4R3/7K w - - 0 1",
      "pergunta": "Leve a torre branca até e7",
      "solucao": [
       "e2e7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7K/8/8/5R2/8/8/8/k7 w - - 0 1",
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
      "tipo": "multipla",
      "pergunta": "Como a torre anda?",
      "opcoes": [
       "Torto",
       "Reto",
       "Pulando"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/8/1R6/8/7K w - - 0 1",
      "pergunta": "Leve a torre branca até g3",
      "solucao": [
       "b3g3"
      ],
      "dica": "Pela fileira 3."
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7k/8/3R4/8/8/8/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa onde a torre branca pode ir",
     "resposta": [
      "e6",
      "f6",
      "g6",
      "h6",
      "c6",
      "b6",
      "a6",
      "d5",
      "d4",
      "d3",
      "d2",
      "d1",
      "d7",
      "d8"
     ],
     "origem": "d6"
    },
    {
     "tipo": "multipla",
     "pergunta": "A torre faz curva?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "k7/8/8/8/8/8/7K/2R5 w - - 0 1",
     "pergunta": "Leve a torre branca até c8",
     "solucao": [
      "c1c8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Onde a torre fica no começo do jogo?",
     "opcoes": [
      "Nos cantinhos",
      "No meio",
      "Na frente"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-09",
   "semana": 9,
   "bimestre": 1,
   "titulo": "A torre captura",
   "icone": "😋",
   "ilustra": "nham",
   "avatar": "peca-torre",
   "objetivo": "Capturar com a torre e perceber que ela não pula peças.",
   "atividade": "Pega-pega no tabuleiro: torre contra 3 peões; a torre só captura em linha reta.",
   "abertura": "Capturar é tirar a peça do adversário do tabuleiro. Nham!",
   "teoria": [
    {
     "fen": "7k/8/3p4/8/3R1P2/8/8/7K w - - 0 1",
     "texto": "A torre também **captura**! Capturar é tirar a peça do adversário do tabuleiro.",
     "pose": "apresentando",
     "ilustra": "nham"
    },
    {
     "fen": "7k/8/3p4/8/3R1P2/8/8/7K w - - 0 1",
     "texto": "O peão preto em d6 está no caminho da torre. Ela pode capturá-lo!",
     "setas": [
      {
       "de": "d4",
       "para": "d6",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/3p4/8/3R1P2/8/8/7K w - - 0 1",
     "texto": "Capture o peão preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d6",
      "acerto": "Nham! A torre ocupa a casa e o peão sai."
     }
    },
    {
     "fen": "7k/8/3p4/8/3R1P2/8/8/7K w - - 0 1",
     "texto": "A torre **não pula**. O peão branco em f4 é amigo e fecha o caminho.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "e4",
        "c4",
        "b4",
        "a4",
        "d3",
        "d2",
        "d1",
        "d5",
        "d6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/3p4/8/3R1P2/8/8/7K w - - 0 1",
     "texto": "E ninguém captura peça amiga: só as do adversário.",
     "setas": [
      {
       "de": "d4",
       "para": "f4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/3p4/8/3R1P2/8/8/7K w - - 0 1",
     "texto": "Resumo: a torre captura em linha reta e não pula ninguém.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Capturas da torre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/8/1r6/8/8/8/1R5K w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "b1b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/1n2R3/8/8/7K w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "e4b4"
      ],
      "dica": "Ele está na mesma fileira da torre."
     },
     {
      "tipo": "autoral",
      "fen": "7k/3q4/8/8/8/8/3R4/K7 w - - 0 1",
      "pergunta": "Capture a dama preta",
      "solucao": [
       "d2d7"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/8/2P5/8/8/2R2p2/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde a torre branca pode ir",
      "resposta": [
       "d3",
       "e3",
       "f3",
       "b3",
       "a3",
       "c2",
       "c1",
       "c4",
       "c5"
      ],
      "dica": "O peão branco fecha a coluna; o preto pode ser capturado.",
      "origem": "c3"
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/5b2/8/8/8/7K/5R2 w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "f1f6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/r7/8/8/8/R7/7K w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "a2a6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A torre pode capturar uma peça amiga?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "7k/2n5/8/8/8/8/8/1KR5 w - - 0 1",
     "pergunta": "Capture o cavalo preto",
     "solucao": [
      "c1c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Capturar é…",
     "opcoes": [
      "Tirar a peça do adversário",
      "Pular por cima da peça"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-10",
   "semana": 10,
   "bimestre": 1,
   "titulo": "O bispo",
   "icone": "🛝",
   "ilustra": "escorregador",
   "avatar": "peca-bispo",
   "objetivo": "Movimentar o bispo na diagonal e entender que ele nunca muda de cor.",
   "atividade": "Brincadeira do bispo: só pisar nas casas da mesma cor, andando inclinado.",
   "abertura": "O bispo adora escorregador: ele só anda na diagonal!",
   "teoria": [
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "Este é o **bispo**. Ele adora **escorregador**: só anda na diagonal!",
     "pose": "apresentando",
     "ilustra": "escorregador"
    },
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "Para cima, para baixo, para um lado e para o outro: parece um **X**!",
     "setas": [
      {
       "de": "d4",
       "para": "a7",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "g1",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "Quantas casas quiser! Daqui o bispo alcança **13 casas**.",
     "destaques": [
      {
       "casas": [
        "e3",
        "f2",
        "g1",
        "e5",
        "f6",
        "g7",
        "h8",
        "c3",
        "b2",
        "a1",
        "c5",
        "b6",
        "a7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "Segredo do bispo: ele **nunca muda de cor**. Este aqui vive nas casas escuras.",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "e3",
        "f2",
        "g1",
        "e5",
        "f6",
        "g7",
        "h8",
        "c3",
        "b2",
        "a1",
        "c5",
        "b6",
        "a7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Por isso cada exército tem **dois bispos**: um da casa clara e um da casa escura.",
     "destaques": [
      {
       "casas": [
        "c1",
        "f1",
        "c8",
        "f8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "Sua vez: leve o bispo branco até ==a7==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4a7",
      "acerto": "Isso! Escorregou certinho."
     }
    },
    {
     "fen": "k7/8/1p6/8/3B4/4P3/8/7K w - - 0 1",
     "texto": "O bispo **não pula**. O peão branco fecha um caminho, e o peão preto pode ser capturado.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "e5",
        "f6",
        "g7",
        "h8",
        "c3",
        "b2",
        "a1",
        "c5",
        "b6"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/1p6/8/3B4/4P3/8/7K w - - 0 1",
     "texto": "Capture o peão preto com o bispo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4b6",
      "acerto": "Nham! Na diagonal."
     }
    },
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "Resumo: diagonal, quantas casas quiser, sempre na mesma cor.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Movimento do bispo",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/4B3/8/K7/8 w - - 0 1",
      "pergunta": "Toque numa casa onde o bispo branco pode ir",
      "resposta": [
       "f3",
       "g2",
       "h1",
       "f5",
       "g6",
       "h7",
       "d3",
       "c2",
       "b1",
       "d5",
       "c6",
       "b7",
       "a8"
      ],
      "dica": "Pense num X saindo do bispo.",
      "origem": "e4"
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/5r2/8/8/8/1B5K w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "b1f5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O bispo anda…",
      "opcoes": [
       "Reto",
       "Na diagonal",
       "Em L"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/8/8/8/8/7K/2B5 w - - 0 1",
      "pergunta": "Leve o bispo branco até h6",
      "solucao": [
       "c1h6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/7n/8/5B2/8/3P4/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o bispo branco pode ir",
      "resposta": [
       "g4",
       "h3",
       "g6",
       "h7",
       "e4",
       "e6",
       "d7",
       "c8"
      ],
      "origem": "f5"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/2B5/8/8/7K w - - 0 1",
     "pergunta": "Toque numa casa onde o bispo branco pode ir",
     "resposta": [
      "d3",
      "e2",
      "f1",
      "d5",
      "e6",
      "f7",
      "g8",
      "b3",
      "a2",
      "b5",
      "a6"
     ],
     "origem": "c4"
    },
    {
     "tipo": "multipla",
     "pergunta": "O bispo da casa escura pode ir para uma casa clara?",
     "opcoes": [
      "Sim",
      "Não, nunca"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "7k/2q5/8/8/8/6B1/8/K7 w - - 0 1",
     "pergunta": "Capture a dama preta",
     "solucao": [
      "g3c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantos bispos cada exército tem?",
     "opcoes": [
      "1",
      "2",
      "3"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-11",
   "semana": 11,
   "bimestre": 1,
   "titulo": "A dama",
   "icone": "⚡",
   "ilustra": "raio",
   "avatar": "peca-dama",
   "objetivo": "Movimentar a dama: reto e na diagonal (torre + bispo).",
   "atividade": "Estátua da dama: a turma imita as 8 direções da dama com os braços.",
   "abertura": "A dama é a super-heroína do exército. Ela vai para todo lado!",
   "teoria": [
    {
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "Esta é a **dama**, a peça mais forte. Ela é uma super-heroína!",
     "pose": "apresentando",
     "ilustra": "raio"
    },
    {
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "A dama anda **reto**, igual à torre...",
     "setas": [
      {
       "de": "d4",
       "para": "d8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h4",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "...e anda na **diagonal**, igual ao bispo!",
     "setas": [
      {
       "de": "d4",
       "para": "a7",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "g1",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "Juntando tudo, daqui ela alcança **27 casas**!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "e4",
        "f4",
        "g4",
        "h4",
        "c4",
        "b4",
        "a4",
        "d3",
        "d2",
        "d1",
        "d5",
        "d6",
        "d7",
        "d8",
        "e3",
        "f2",
        "g1",
        "e5",
        "f6",
        "g7",
        "h8",
        "c3",
        "b2",
        "a1",
        "c5",
        "b6",
        "a7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "Sua vez: leve a dama branca até ==h8==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4h8",
      "acerto": "Zum! Foi longe."
     }
    },
    {
     "fen": "k7/8/8/1r6/8/8/4Q3/7K w - - 0 1",
     "texto": "Ela também captura, reto ou na diagonal. Capture a torre preta com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "e2b5",
      "acerto": "Nham! Pela diagonal."
     }
    },
    {
     "fen": "inicial",
     "texto": "No começo, a dama fica na casa da **sua cor**: a branca na clara, a preta na escura.",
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
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "Resumo: a dama anda reto e na diagonal. É a mais forte!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Movimento da dama",
    "itens": [
     {
      "tipo": "casa",
      "fen": "8/8/8/4Q3/8/8/k7/6K1 w - - 0 1",
      "pergunta": "Toque numa casa onde a dama branca pode ir",
      "resposta": [
       "f5",
       "g5",
       "h5",
       "d5",
       "c5",
       "b5",
       "a5",
       "e4",
       "e3",
       "e2",
       "e1",
       "e6",
       "e7",
       "e8",
       "f4",
       "g3",
       "h2",
       "f6",
       "g7",
       "h8",
       "d4",
       "c3",
       "b2",
       "a1",
       "d6",
       "c7",
       "b8"
      ],
      "origem": "e5"
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/6n1/8/8/3Q4/7K w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "d2g5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A dama anda como quais peças juntas?",
      "opcoes": [
       "Torre e bispo",
       "Cavalo e peão",
       "Rei e peão"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/8/8/1Q6/7K w - - 0 1",
      "pergunta": "Leve a dama branca até g7",
      "solucao": [
       "b2g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/3r4/8/8/8/7K/3Q4 w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "d1d6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7K/8/8/3Q4/8/8/8/k7 w - - 0 1",
     "pergunta": "Toque numa casa onde a dama branca pode ir",
     "resposta": [
      "e5",
      "f5",
      "g5",
      "h5",
      "c5",
      "b5",
      "a5",
      "d4",
      "d3",
      "d2",
      "d1",
      "d6",
      "d7",
      "d8",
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
     "pergunta": "Qual é a peça mais forte?",
     "opcoes": [
      "Peão",
      "Dama",
      "Rei"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "7k/2b5/8/8/8/8/2Q5/K7 w - - 0 1",
     "pergunta": "Capture o bispo preto",
     "solucao": [
      "c2c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A dama branca começa numa casa…",
     "opcoes": [
      "Clara",
      "Escura"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-12",
   "semana": 12,
   "bimestre": 1,
   "titulo": "O rei",
   "icone": "👑",
   "ilustra": "coroa",
   "avatar": "peca-rei",
   "objetivo": "Movimentar o rei: uma casa para qualquer lado; reis nunca se encostam.",
   "atividade": "Siga o rei: um aluno é o rei e só pode dar um passinho; a turma conta as casas.",
   "abertura": "O rei é o chefe. Ele é devagar, mas é o mais importante!",
   "teoria": [
    {
     "fen": "k7/8/8/8/4K3/8/8/8 w - - 0 1",
     "texto": "Este é o **rei**, o chefe! Ele é o mais importante do jogo.",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "k7/8/8/8/4K3/8/8/8 w - - 0 1",
     "texto": "O rei anda devagarinho: só uma casa, para qualquer lado.",
     "setas": [
      {
       "de": "e4",
       "para": "f4",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "d4",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "e3",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "e5",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "f3",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "f5",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "d3",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "d5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/4K3/8/8/8 w - - 0 1",
     "texto": "No meio do tabuleiro, ele tem **8 casas** para ir.",
     "destaques": [
      {
       "casas": [
        "f4",
        "d4",
        "e3",
        "e5",
        "f3",
        "f5",
        "d3",
        "d5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/8/8/8/K7 w - - 0 1",
     "texto": "No cantinho, só **3 casas**.",
     "destaques": [
      {
       "casas": [
        "b1",
        "a2",
        "b2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/4K3/8/8/8 w - - 0 1",
     "texto": "Sua vez: leve o rei branco para cima, até a casa ==e5==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e4e5",
      "acerto": "Um passinho. Isso!"
     }
    },
    {
     "fen": "7k/8/8/3n4/4K3/8/8/8 w - - 0 1",
     "texto": "O rei também captura, uma casinha só. Capture o cavalo preto com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e4d5",
      "acerto": "Nham! O rei também come."
     }
    },
    {
     "fen": "8/8/4k3/8/4K3/8/8/8 w - - 0 1",
     "texto": "Cuidado: os dois reis **nunca** ficam encostados um no outro!",
     "pose": "atencao",
     "ilustra": "perigo",
     "destaques": [
      {
       "casas": [
        "d5",
        "e5",
        "f5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/4K3/8/8/8 w - - 0 1",
     "texto": "Resumo: o rei anda uma casa e nunca encosta no outro rei.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Movimento do rei",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/8/3K4/8/8 w - - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "e3",
       "c3",
       "d2",
       "d4",
       "e2",
       "e4",
       "c2",
       "c4"
      ],
      "origem": "d3"
     },
     {
      "tipo": "casa",
      "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "g1",
       "h2",
       "g2"
      ],
      "dica": "No canto são poucas casas.",
      "origem": "h1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/1r6/2K5/8/8/8 w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "c4b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas casas o rei anda de cada vez?",
      "opcoes": [
       "1",
       "2",
       "Quantas quiser"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Um rei pode encostar no outro?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 1
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7k/8/8/8/8/8/1K6/8 w - - 0 1",
     "pergunta": "Toque numa casa onde o rei branco pode ir",
     "resposta": [
      "c2",
      "a2",
      "b1",
      "b3",
      "c1",
      "c3",
      "a1",
      "a3"
     ],
     "origem": "b2"
    },
    {
     "tipo": "autoral",
     "fen": "k7/8/8/5Kn1/8/8/8/8 w - - 0 1",
     "pergunta": "Capture o cavalo preto",
     "solucao": [
      "f5g5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça é a mais importante?",
     "opcoes": [
      "Dama",
      "Rei",
      "Torre"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "No cantinho, quantas casas o rei tem?",
     "opcoes": [
      "3",
      "5",
      "8"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-13",
   "semana": 13,
   "bimestre": 1,
   "titulo": "Gincana das peças",
   "icone": "🎯",
   "ilustra": "festa",
   "objetivo": "Revisar o movimento de torre, bispo, dama e rei.",
   "atividade": "Gincana em equipes: cada acerto no tabuleiro grande vale uma estrela no quadro.",
   "abertura": "Dia de gincana! Vamos ver quem lembra de tudo.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Hoje é dia de **gincana**! Vamos lembrar tudo o que aprendemos.",
     "pose": "apresentando",
     "ilustra": "festa"
    },
    {
     "fen": "1k6/8/8/8/3R4/8/7K/8 w - - 0 1",
     "texto": "A torre anda reto, como um trem.",
     "setas": [
      {
       "de": "d4",
       "para": "d8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h4",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
     "texto": "O bispo anda na diagonal, como um escorregador.",
     "setas": [
      {
       "de": "d4",
       "para": "a7",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "g1",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/3Q4/8/7K/8 w - - 0 1",
     "texto": "A dama anda reto e na diagonal.",
     "setas": [
      {
       "de": "d4",
       "para": "d8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "d1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a4",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h4",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a7",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "h8",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "a1",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "g1",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/4K3/8/8/8 w - - 0 1",
     "texto": "E o rei anda uma casinha.",
     "setas": [
      {
       "de": "e4",
       "para": "f4",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "d4",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "e3",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "e5",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "f3",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "f5",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "d3",
       "cor": "azul"
      },
      {
       "de": "e4",
       "para": "d5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Agora é com vocês. Valendo!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Gincana",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7K/8/8/8/8/5R2/8/k7 w - - 0 1",
      "pergunta": "Toque numa casa onde a torre branca pode ir",
      "resposta": [
       "g3",
       "h3",
       "e3",
       "d3",
       "c3",
       "b3",
       "a3",
       "f2",
       "f1",
       "f4",
       "f5",
       "f6",
       "f7",
       "f8"
      ],
      "origem": "f3"
     },
     {
      "tipo": "casa",
      "fen": "7K/8/8/8/8/4B3/8/k7 w - - 0 1",
      "pergunta": "Toque numa casa onde o bispo branco pode ir",
      "resposta": [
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
      "fen": "8/7K/2Q5/8/8/8/k7/8 w - - 0 1",
      "pergunta": "Toque numa casa onde a dama branca pode ir",
      "resposta": [
       "d6",
       "e6",
       "f6",
       "g6",
       "h6",
       "b6",
       "a6",
       "c5",
       "c4",
       "c3",
       "c2",
       "c1",
       "c7",
       "c8",
       "d5",
       "e4",
       "f3",
       "g2",
       "h1",
       "d7",
       "e8",
       "b5",
       "a4",
       "b7",
       "a8"
      ],
      "origem": "c6"
     },
     {
      "tipo": "casa",
      "fen": "8/8/6K1/8/8/8/8/k7 w - - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "h6",
       "f6",
       "g5",
       "g7",
       "h5",
       "h7",
       "f5",
       "f7"
      ],
      "origem": "g6"
     },
     {
      "tipo": "autoral",
      "fen": "k7/3b4/8/8/8/8/8/3R3K w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "d1d7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça anda em X?",
      "opcoes": [
       "Torre",
       "Bispo",
       "Rei"
      ],
      "correta": 1
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7k/8/8/3R4/8/8/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa onde a torre branca pode ir",
     "resposta": [
      "e5",
      "f5",
      "g5",
      "h5",
      "c5",
      "b5",
      "a5",
      "d4",
      "d3",
      "d2",
      "d1",
      "d6",
      "d7",
      "d8"
     ],
     "origem": "d5"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça anda só uma casa?",
     "opcoes": [
      "Rei",
      "Dama",
      "Torre"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "k7/8/8/1r6/8/8/8/5B1K w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "f1b5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça junta a torre e o bispo?",
     "opcoes": [
      "Dama",
      "Rei",
      "Peão"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-14",
   "semana": 14,
   "bimestre": 2,
   "titulo": "O cavalo",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "avatar": "peca-cavalo",
   "objetivo": "Movimentar o cavalo em L e perceber que ele troca de cor a cada pulo.",
   "atividade": "Amarelinha do cavalo: pular em L num tabuleiro de fita no chão.",
   "abertura": "O cavalo é o único que pula! Ele anda desenhando um L.",
   "teoria": [
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "Este é o **cavalo**. Ele é o único que **pula**!",
     "pose": "apresentando",
     "ilustra": "cavalinho"
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "O cavalo anda em **L**: duas casas reto e uma para o lado.",
     "destaques": [
      {
       "casas": [
        "d5",
        "d6"
       ],
       "cor": "amarelo"
      },
      {
       "casas": [
        "e6"
       ],
       "cor": "verde"
      }
     ],
     "setas": [
      {
       "de": "d4",
       "para": "e6",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "Daqui do meio, o cavalo tem **8 casas** para pular.",
     "destaques": [
      {
       "casas": [
        "e2",
        "f3",
        "c2",
        "b3",
        "e6",
        "f5",
        "c6",
        "b5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "Olha o desenho: parece uma estrela em volta dele!",
     "setas": [
      {
       "de": "d4",
       "para": "e2",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "f3",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "c2",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "b3",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "e6",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "f5",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "c6",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "b5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "Truque: o cavalo **sempre troca de cor**. Saiu da casa escura, cai na clara!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "e2",
        "f3",
        "c2",
        "b3",
        "e6",
        "f5",
        "c6",
        "b5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "Sua vez: faça o cavalo branco pular até ==e6==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4e6",
      "acerto": "Hop! Pulo em L."
     }
    },
    {
     "fen": "k7/8/8/8/8/8/8/N6K w - - 0 1",
     "texto": "No cantinho, o cavalo fica fraquinho: só **2 casas**.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "b3",
        "c2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "Resumo: o cavalo anda em L, pula e troca de cor.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Pulo do cavalo",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/8/4N3/8/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "f2",
       "g3",
       "d2",
       "c3",
       "f6",
       "g5",
       "d6",
       "c5"
      ],
      "dica": "Duas casas reto, uma para o lado.",
      "origem": "e4"
     },
     {
      "tipo": "casa",
      "fen": "k6K/8/8/8/8/8/8/1N6 w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "c3",
       "d2",
       "a3"
      ],
      "origem": "b1"
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/8/8/8/6NK w - - 0 1",
      "pergunta": "Pule com o cavalo branco até f3",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Como o cavalo anda?",
      "opcoes": [
       "Em L",
       "Reto",
       "Na diagonal"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/5N2/8/8/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "g3",
       "h4",
       "e3",
       "d4",
       "g7",
       "h6",
       "e7",
       "d6"
      ],
      "origem": "f5"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/8/2N5/8/7K w - - 0 1",
     "pergunta": "Toque numa casa onde o cavalo branco pode ir",
     "resposta": [
      "d1",
      "e2",
      "b1",
      "a2",
      "d5",
      "e4",
      "b5",
      "a4"
     ],
     "origem": "c3"
    },
    {
     "tipo": "multipla",
     "pergunta": "O cavalo pode pular outras peças?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "k7/8/8/8/8/8/8/1N5K w - - 0 1",
     "pergunta": "Pule com o cavalo branco até c3",
     "solucao": [
      "b1c3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O cavalo está numa casa clara. Depois do pulo, ele cai numa casa…",
     "opcoes": [
      "Clara",
      "Escura"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-15",
   "semana": 15,
   "bimestre": 2,
   "titulo": "O cavalo pula e captura",
   "icone": "🐴",
   "ilustra": "cavalinho",
   "avatar": "peca-cavalo",
   "objetivo": "Usar o pulo do cavalo para sair de casa e para capturar.",
   "atividade": "Caça ao tesouro: um cavalo e três \"tesouros\" (peões); quem captura todos em menos pulos?",
   "abertura": "Pulando por cima de todo mundo, o cavalo chega aonde ninguém chega.",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "O cavalo é o único que pode sair logo no começo, **pulando** os peões!",
     "pose": "apresentando",
     "ilustra": "cavalinho",
     "animacao": [
      "g1f3"
     ]
    },
    {
     "fen": "inicial",
     "texto": "As pretas também podem!",
     "animacao": [
      "g1f3",
      "b8c6"
     ]
    },
    {
     "fen": "k7/8/8/2PPP3/2PNP3/2PPP3/8/7K w - - 0 1",
     "texto": "Mesmo cercado, ele pula por cima. Ainda tem **8 casas** para ir!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "e2",
        "f3",
        "c2",
        "b3",
        "e6",
        "f5",
        "c6",
        "b5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "k7/8/2r5/5p2/3N4/8/8/7K w - - 0 1",
     "texto": "O cavalo captura a peça da casa onde ele cai.",
     "setas": [
      {
       "de": "d4",
       "para": "c6",
       "cor": "vermelho"
      },
      {
       "de": "d4",
       "para": "f5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "k7/8/2r5/8/3N4/8/8/7K w - - 0 1",
     "texto": "Capture a torre preta com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4c6",
      "acerto": "Hop, nham! Pulou e capturou."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: o cavalo pula por cima das peças e captura onde cai.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Capturas do cavalo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "k7/8/8/4q3/8/5N2/8/7K w - - 0 1",
      "pergunta": "Capture a dama preta",
      "solucao": [
       "f3e5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/1b6/8/2N5/8/7K w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "c3b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/5r2/8/4N3/8/8/K7 w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "e4f6"
      ]
     },
     {
      "tipo": "casa",
      "fen": "k7/4p3/8/3N4/8/2P5/8/7K w - - 0 1",
      "pergunta": "Toque numa casa onde o cavalo branco pode ir",
      "resposta": [
       "e3",
       "f4",
       "b4",
       "e7",
       "f6",
       "c7",
       "b6"
      ],
      "dica": "Na casa do peão amigo ele não pode cair.",
      "origem": "d5"
     },
     {
      "tipo": "multipla",
      "pergunta": "O cavalo pode pular por cima dos peões?",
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
     "tipo": "autoral",
     "fen": "k7/2n5/8/1N6/8/8/8/7K w - - 0 1",
     "pergunta": "Capture o cavalo preto",
     "solucao": [
      "b5c7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/7r/8/6N1/8/K7 w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "g3h5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando o cavalo pula, as peças que ficaram embaixo…",
     "opcoes": [
      "Saem do tabuleiro",
      "Continuam no lugar"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça pode sair logo no primeiro lance, além dos peões?",
     "opcoes": [
      "O cavalo",
      "A torre",
      "O bispo"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-16",
   "semana": 16,
   "bimestre": 2,
   "titulo": "O peão",
   "icone": "💂",
   "ilustra": "soldado",
   "avatar": "peca-peao",
   "objetivo": "Movimentar o peão: para a frente, uma casa (ou duas no primeiro lance).",
   "atividade": "Marcha dos soldadinhos: as crianças andam só para a frente; no primeiro passo podem dar dois.",
   "abertura": "O peão é o soldadinho corajoso: ele sempre vai em frente.",
   "teoria": [
    {
     "fen": "7k/8/8/8/8/8/4P3/K7 w - - 0 1",
     "texto": "Este é o **peão**, o soldadinho corajoso. Ele só anda **para a frente**!",
     "pose": "apresentando",
     "ilustra": "soldado"
    },
    {
     "fen": "7k/8/8/8/8/8/4P3/K7 w - - 0 1",
     "texto": "No primeiro passo, ele pode andar **2 casas** de uma vez!",
     "destaques": [
      {
       "casas": [
        "e3",
        "e4"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/8/8/4P3/K7 w - - 0 1",
     "texto": "Sua vez: leve o peão branco duas casas, até ==e4==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e2e4",
      "acerto": "Marcha! Dois passos."
     }
    },
    {
     "fen": "7k/8/8/8/4P3/8/8/K7 w - - 0 1",
     "texto": "Depois do primeiro passo, é uma casa de cada vez.",
     "destaques": [
      {
       "casas": [
        "e5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/4P3/8/8/K7 w - - 0 1",
     "texto": "O peão **nunca volta** para trás.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e4",
       "para": "e3",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/3p4/8/8/8/8/8/K7 b - - 0 1",
     "texto": "Os peões pretos andam para baixo e também podem andar **2 casas** no primeiro passo.",
     "destaques": [
      {
       "casas": [
        "d6",
        "d5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/4P3/8/8/K7 w - - 0 1",
     "texto": "Resumo: o peão anda para a frente, uma casa (ou duas na primeira vez).",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Movimento do peão",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/8/8/2P5/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o peão branco pode ir",
      "resposta": [
       "c3",
       "c4"
      ],
      "origem": "c2"
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/5P2/8/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o peão branco pode ir",
      "resposta": [
       "f5"
      ],
      "dica": "Ele já saiu de casa.",
      "origem": "f4"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/8/8/8/3P4/K7 w - - 0 1",
      "pergunta": "Leve o peão branco até d4",
      "solucao": [
       "d2d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Para onde o peão anda?",
      "opcoes": [
       "Para a frente",
       "Para trás",
       "Para os lados"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "7k/6p1/8/8/8/8/8/K7 b - - 0 1",
      "pergunta": "Toque numa casa onde o peão preto pode ir",
      "resposta": [
       "g6",
       "g5"
      ],
      "dica": "O peão preto anda para baixo.",
      "origem": "g7"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7k/8/8/8/8/1P6/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa onde o peão branco pode ir",
     "resposta": [
      "b4"
     ],
     "origem": "b3"
    },
    {
     "tipo": "multipla",
     "pergunta": "No primeiro passo, quantas casas o peão pode andar?",
     "opcoes": [
      "1 ou 2",
      "3",
      "Quantas quiser"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/8/8/6P1/K7 w - - 0 1",
     "pergunta": "Leve o peão branco até g4",
     "solucao": [
      "g2g4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão pode voltar?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-17",
   "semana": 17,
   "bimestre": 2,
   "titulo": "O peão captura",
   "icone": "✂️",
   "ilustra": "nham",
   "avatar": "peca-peao",
   "objetivo": "Capturar com o peão na diagonal e reconhecer o peão travado.",
   "atividade": "Os peões se cumprimentam na diagonal: em duplas, mostrar com os braços onde o peão captura.",
   "abertura": "O peão anda reto, mas captura na diagonal. Que diferente!",
   "teoria": [
    {
     "fen": "7k/8/8/3n1n2/4P3/8/8/K7 w - - 0 1",
     "texto": "O peão é diferente: ele anda reto, mas **captura na diagonal**!",
     "pose": "apresentando",
     "ilustra": "nham",
     "setas": [
      {
       "de": "e4",
       "para": "d5",
       "cor": "vermelho"
      },
      {
       "de": "e4",
       "para": "f5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/3n4/4P3/8/8/K7 w - - 0 1",
     "texto": "Capture o cavalo preto com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e4d5",
      "acerto": "Nham! Na diagonal."
     }
    },
    {
     "fen": "7k/8/8/4p3/4P3/8/8/K7 w - - 0 1",
     "texto": "Se tem alguém bem na frente, o peão fica **travado**: não anda e não captura para a frente.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e4",
       "para": "e5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/1p1p4/2P5/8/8/K7 w - - 0 1",
     "texto": "Duas peças na diagonal? Ele escolhe uma!",
     "setas": [
      {
       "de": "c4",
       "para": "b5",
       "cor": "vermelho"
      },
      {
       "de": "c4",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/3p4/4P3/8/8/K7 w - - 0 1",
     "texto": "Resumo: o peão anda reto e captura na diagonal.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Capturas do peão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/8/4n3/3P4/8/8/K7 w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "d4e5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/3pp3/4P3/8/8/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o peão branco pode ir",
      "resposta": [
       "d5"
      ],
      "dica": "Ele está travado na frente.",
      "origem": "e4"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/8/7b/6P1/8/K7 w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "g3h4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Como o peão captura?",
      "opcoes": [
       "Para a frente",
       "Na diagonal",
       "Para trás"
      ],
      "correta": 1
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/8/r1p5/1P6/K7 w - - 0 1",
      "pergunta": "Toque numa casa onde o peão branco pode ir",
      "resposta": [
       "a3"
      ],
      "origem": "b2"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/8/8/4qp2/5P2/8/8/7K w - - 0 1",
     "pergunta": "Capture a dama preta",
     "solucao": [
      "f4e5"
     ]
    },
    {
     "tipo": "casa",
     "fen": "7k/8/8/8/2pp4/3P4/8/K7 w - - 0 1",
     "pergunta": "Toque numa casa onde o peão branco pode ir",
     "resposta": [
      "c4"
     ],
     "origem": "d3"
    },
    {
     "tipo": "multipla",
     "pergunta": "Um peão com outro peão bem na frente pode andar?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão captura para trás?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-18",
   "semana": 18,
   "bimestre": 2,
   "titulo": "A promoção",
   "icone": "👑",
   "ilustra": "coroa",
   "avatar": "peca-peao",
   "objetivo": "Entender a promoção: o peão que chega ao fim vira outra peça (quase sempre dama).",
   "atividade": "Corrida da coroa: cada peão que chega ao fim do tabuleiro ganha uma coroa de papel.",
   "abertura": "O peão tem um sonho: virar dama!",
   "teoria": [
    {
     "fen": "8/4P3/7k/8/8/8/8/K7 w - - 0 1",
     "texto": "O peão tem um sonho: chegar do **outro lado** do tabuleiro!",
     "pose": "apresentando",
     "ilustra": "coroa",
     "destaques": [
      {
       "casas": [
        "e8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "8/4P3/7k/8/8/8/8/K7 w - - 0 1",
     "texto": "Quando chega lá, ele **vira outra peça**. Quase sempre vira **dama**!",
     "pose": "surpreso",
     "animacao": [
      "e7e8q"
     ]
    },
    {
     "fen": "8/8/7k/8/8/8/3P4/K7 w - - 0 1",
     "texto": "É uma viagem longa: passo a passo até a fileira 8.",
     "setas": [
      {
       "de": "d3",
       "para": "d8",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "8/1P6/7k/8/8/8/8/K7 w - - 0 1",
     "texto": "Sua vez: leve o peão branco até ==b8== e escolha a dama!",
     "pose": "curioso",
     "interativo": {
      "lance": "b7b8q",
      "acerto": "Coroado! Agora é uma dama."
     }
    },
    {
     "fen": "7K/8/8/8/8/k7/3p4/8 b - - 0 1",
     "texto": "Os peões pretos viram dama lá embaixo, na fileira 1.",
     "animacao": [
      "d2d1q"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Por isso todo peão é importante: ele pode virar dama!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Promoção",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/2P5/7k/8/8/8/8/K7 w - - 0 1",
      "pergunta": "Promova o peão branco a dama",
      "solucao": [
       "c7c8q"
      ],
      "dica": "Ande uma casa e escolha a dama."
     },
     {
      "tipo": "autoral",
      "fen": "7r/6P1/8/8/8/k7/8/2K5 w - - 0 1",
      "pergunta": "Capture a torre preta e vire dama",
      "solucao": [
       "g7h8q"
      ],
      "dica": "O peão captura na diagonal."
     },
     {
      "tipo": "multipla",
      "pergunta": "Em qual peça o peão quase sempre se transforma?",
      "opcoes": [
       "Rei",
       "Dama",
       "Peão"
      ],
      "correta": 1
     },
     {
      "tipo": "casa",
      "fen": "8/8/7k/4P3/8/8/8/K7 w - - 0 1",
      "pergunta": "Toque na casa onde o peão branco vai virar dama",
      "resposta": [
       "e8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/P7/7k/8/8/8/8/K7 w - - 0 1",
     "pergunta": "Promova o peão branco a dama",
     "solucao": [
      "a7a8q"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O peão pode virar rei?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    },
    {
     "tipo": "casa",
     "fen": "7K/8/8/8/3p4/8/8/k7 b - - 0 1",
     "pergunta": "Toque na casa onde o peão preto vai virar dama",
     "resposta": [
      "d1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Onde o peão branco vira dama?",
     "opcoes": [
      "Na fileira 8",
      "Na fileira 1",
      "No meio"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-19",
   "semana": 19,
   "bimestre": 2,
   "titulo": "Arrumando o tabuleiro",
   "icone": "🧩",
   "ilustra": "quebracabeca",
   "objetivo": "Montar a posição inicial sozinho.",
   "atividade": "Corrida de montagem: as duplas montam o tabuleiro e o professor confere a dama na sua cor.",
   "abertura": "Hoje você vai aprender a arrumar o tabuleiro sozinho!",
   "teoria": [
    {
     "fen": "vazio",
     "texto": "Hoje você vai aprender a **arrumar** o tabuleiro sozinho!",
     "pose": "apresentando",
     "ilustra": "quebracabeca"
    },
    {
     "fen": "vazio",
     "texto": "Primeiro, gire o tabuleiro: casa **clara** no canto da direita.",
     "destaques": [
      {
       "casas": [
        "h1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Os reis ficam no meio da primeira fileira: nas casas e1 e e8.",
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
     "fen": "3qk3/8/8/8/8/8/8/3QK3 w - - 0 1",
     "texto": "A dama fica ao lado do rei, na casa da **sua cor**: a branca na clara, a preta na escura.",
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
     "fen": "2bqkb2/8/8/8/8/8/8/2BQKB2 w - - 0 1",
     "texto": "Os bispos ficam um de cada lado.",
     "destaques": [
      {
       "casas": [
        "c1",
        "f1",
        "c8",
        "f8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "1nbqkbn1/8/8/8/8/8/8/1NBQKBN1 w - - 0 1",
     "texto": "Os cavalos, do lado dos bispos.",
     "destaques": [
      {
       "casas": [
        "b1",
        "g1",
        "b8",
        "g8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "rnbqkbnr/8/8/8/8/8/8/RNBQKBNR w - - 0 1",
     "texto": "As torres, nos cantinhos.",
     "destaques": [
      {
       "casas": [
        "a1",
        "h1",
        "a8",
        "h8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "E os 8 peões na frente. Prontinho para jogar!",
     "pose": "comemorando"
    },
    {
     "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w - - 0 1",
     "texto": "Está faltando a dama branca! Toque na casa dela.",
     "pose": "curioso",
     "interativo": {
      "casa": "d1",
      "acerto": "Isso! Dama branca na casa clara."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: canto claro à direita, dama na sua cor e peões na frente.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O que está faltando?",
    "itens": [
     {
      "tipo": "casa",
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBN1 w - - 0 1",
      "pergunta": "Falta uma torre branca. Toque na casa dela",
      "resposta": [
       "h1"
      ]
     },
     {
      "tipo": "casa",
      "fen": "rnbqk1nr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w - - 0 1",
      "pergunta": "Falta um bispo preto. Toque na casa dele",
      "resposta": [
       "f8"
      ]
     },
     {
      "tipo": "casa",
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/R1BQKBNR w - - 0 1",
      "pergunta": "Falta um cavalo branco. Toque na casa dele",
      "resposta": [
       "b1"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A dama branca começa numa casa…",
      "opcoes": [
       "Clara",
       "Escura"
      ],
      "correta": 0
     },
     {
      "tipo": "casa",
      "fen": "vazio",
      "pergunta": "Toque na casa onde o rei branco começa",
      "resposta": [
       "e1"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w - - 0 1",
     "pergunta": "Falta a dama preta. Toque na casa dela",
     "resposta": [
      "d8"
     ],
     "dica": "Dama preta na casa escura."
    },
    {
     "tipo": "casa",
     "fen": "vazio",
     "pergunta": "Toque numa casa onde começa um peão preto",
     "resposta": [
      "a7",
      "b7",
      "c7",
      "d7",
      "e7",
      "f7",
      "g7",
      "h7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que fica nos cantinhos?",
     "opcoes": [
      "Torres",
      "Reis",
      "Cavalos"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O canto à sua direita deve ser…",
     "opcoes": [
      "Claro",
      "Escuro"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-20",
   "semana": 20,
   "bimestre": 2,
   "titulo": "O jogo dos peões",
   "icone": "🏁",
   "ilustra": "corrida",
   "objetivo": "Jogar o jogo dos peões: avançar, capturar e chegar primeiro ao outro lado.",
   "atividade": "Torneio relâmpago do jogo dos peões, em duplas, trocando de adversário a cada partida.",
   "abertura": "Hoje tem um jogo só de soldadinhos. Quem chega primeiro do outro lado?",
   "teoria": [
    {
     "fen": "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
     "texto": "Hoje tem **jogo dos peões**! Só os soldadinhos jogam; os reis ficam olhando.",
     "pose": "apresentando",
     "ilustra": "corrida"
    },
    {
     "fen": "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
     "texto": "Quem levar um peão até o outro lado **primeiro**, vence!",
     "destaques": [
      {
       "casas": [
        "a8",
        "b8",
        "c8",
        "d8",
        "e8",
        "f8",
        "g8",
        "h8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
     "texto": "Também vence quem capturar **todos** os peões do adversário."
    },
    {
     "fen": "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
     "texto": "Olha um começo: peão anda, peão responde, peão captura!",
     "animacao": [
      "e2e4",
      "d7d5",
      "e4d5"
     ]
    },
    {
     "fen": "4k3/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/4K3 w - d6 0 1",
     "texto": "Sua vez: capture o peão preto com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e4d5",
      "acerto": "Nham! Agora você está na frente."
     }
    },
    {
     "fen": "4k3/5pp1/8/1P6/8/8/8/4K3 w - - 0 1",
     "texto": "Dica: peão sozinho, sem ninguém para barrar, é perigoso: ele corre para virar dama!",
     "destaques": [
      {
       "casas": [
        "b5",
        "b6",
        "b7",
        "b8"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1",
     "texto": "Agora, em duplas, joguem no tabuleiro de verdade!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Jogo dos peões",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4k3/8/3p4/3p4/2P5/8/8/4K3 w - - 0 1",
      "pergunta": "Capture o peão preto",
      "solucao": [
       "c4d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5P2/7k/8/8/8/8/K7 w - - 0 1",
      "pergunta": "Faça o peão branco virar dama",
      "solucao": [
       "f7f8q"
      ]
     },
     {
      "tipo": "casa",
      "fen": "4k3/8/8/2ppp3/3P4/8/8/4K3 w - - 0 1",
      "pergunta": "Toque numa casa onde o peão branco pode ir",
      "resposta": [
       "c5",
       "e5"
      ],
      "origem": "d4"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem está mais perto de chegar do outro lado?",
      "opcoes": [
       "O peão branco",
       "O peão preto"
      ],
      "correta": 0,
      "explicacao": "O branco precisa de 2 passos; o preto, de 3.",
      "fen": "4k3/8/P7/8/7p/8/8/4K3 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/8/8/8/2P5/4K3 w - - 0 1",
      "pergunta": "Leve o peão branco duas casas para a frente",
      "solucao": [
       "c2c4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/8/8/4pp2/4P3/8/8/4K3 w - - 0 1",
     "pergunta": "Capture o peão preto",
     "solucao": [
      "e4f5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No jogo dos peões, quem vence?",
     "opcoes": [
      "Quem chega primeiro do outro lado",
      "Quem tem a camiseta mais bonita"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "4k3/8/8/8/8/7p/6P1/4K3 w - - 0 1",
     "pergunta": "Toque numa casa onde o peão branco pode ir",
     "resposta": [
      "g3",
      "g4",
      "h3"
     ],
     "origem": "g2"
    },
    {
     "tipo": "multipla",
     "pergunta": "Os peões podem andar para trás?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-21",
   "semana": 21,
   "bimestre": 2,
   "titulo": "Quanto vale cada peça",
   "icone": "🪙",
   "ilustra": "moedas",
   "objetivo": "Conhecer o valor das peças: peão 1, cavalo 3, bispo 3, torre 5, dama 9.",
   "atividade": "Mercadinho do xadrez: trocar peças por moedas de papel e ver quem fica mais rico.",
   "abertura": "Cada peça vale um tanto de moedinhas. Quem vale mais?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Cada peça vale um tanto de **moedinhas**. Vamos ver quem vale mais!",
     "pose": "apresentando",
     "ilustra": "moedas"
    },
    {
     "fen": "4k3/8/8/8/3P4/8/8/4K3 w - - 0 1",
     "texto": "O **peão** vale 1 moedinha.",
     "pose": "peca-peao",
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
     "fen": "4k3/8/8/8/3N4/8/8/4K3 w - - 0 1",
     "texto": "O **cavalo** vale 3.",
     "pose": "peca-cavalo",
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
     "fen": "4k3/8/8/8/3B4/8/8/4K3 w - - 0 1",
     "texto": "O **bispo** também vale 3.",
     "pose": "peca-bispo",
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
     "fen": "4k3/8/8/8/3R4/8/8/4K3 w - - 0 1",
     "texto": "A **torre** vale 5.",
     "pose": "peca-torre",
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
     "fen": "4k3/8/8/8/3Q4/8/8/4K3 w - - 0 1",
     "texto": "A **dama** vale 9! É a mais valiosa.",
     "pose": "peca-dama",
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
     "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "E o **rei**? Ele não tem preço: perdeu o rei, perdeu o jogo!",
     "pose": "peca-rei",
     "ilustra": "coroa"
    },
    {
     "fen": "4k3/3n4/8/8/3R4/8/8/4K3 w - - 0 1",
     "texto": "Dar uma torre (5) por um cavalo (3) é mau negócio!",
     "pose": "atencao",
     "ilustra": "balanca"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peão 1, cavalo 3, bispo 3, torre 5 e dama 9.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Valor das peças",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quanto vale o peão?",
      "opcoes": [
       "1",
       "3",
       "5"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Quem vale mais: a torre ou o cavalo?",
      "opcoes": [
       "A torre",
       "O cavalo"
      ],
      "correta": 0,
      "explicacao": "Torre 5, cavalo 3."
     },
     {
      "tipo": "multipla",
      "pergunta": "Quanto vale a dama?",
      "opcoes": [
       "5",
       "9",
       "3"
      ],
      "correta": 1
     },
     {
      "tipo": "multipla",
      "pergunta": "O cavalo e o bispo valem…",
      "opcoes": [
       "O mesmo: 3",
       "O cavalo vale mais",
       "O bispo vale mais"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/3p1q2/8/4N3/8/8/7K w - - 0 1",
      "pergunta": "Capture a peça preta que vale mais",
      "solucao": [
       "e4f6"
      ],
      "dica": "A dama vale 9!"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Qual peça vale 5?",
     "opcoes": [
      "Torre",
      "Bispo",
      "Peão"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "k7/5r2/8/1p6/2B5/8/8/7K w - - 0 1",
     "pergunta": "Capture a peça preta que vale mais",
     "solucao": [
      "c4f7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei vale…",
     "opcoes": [
      "1 moedinha",
      "Ele não tem preço"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "Duas torres valem…",
     "opcoes": [
      "10",
      "6",
      "2"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-22",
   "semana": 22,
   "bimestre": 2,
   "titulo": "Peça de graça",
   "icone": "🎁",
   "ilustra": "presente",
   "objetivo": "Capturar peças desprotegidas e conferir se a peça está protegida antes.",
   "atividade": "Caça aos presentes: em posições no tabuleiro grande, a turma aponta a peça sem proteção.",
   "abertura": "Às vezes o adversário esquece uma peça sozinha. É um presente!",
   "teoria": [
    {
     "fen": "7k/8/8/3n4/8/8/8/3R3K w - - 0 1",
     "texto": "Às vezes o adversário esquece uma peça sozinha. É um **presente**!",
     "pose": "apresentando",
     "ilustra": "presente"
    },
    {
     "fen": "7k/8/8/3n4/8/8/8/3R3K w - - 0 1",
     "texto": "O cavalo preto em d5 não tem ninguém para protegê-lo.",
     "setas": [
      {
       "de": "d1",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/3n4/8/8/8/3R3K w - - 0 1",
     "texto": "Capture o cavalo preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d5",
      "acerto": "Presente aceito! Ganhou 3 moedinhas."
     }
    },
    {
     "fen": "7k/8/4p3/3n4/8/8/8/3R3K w - - 0 1",
     "texto": "Mas atenção: este cavalo tem um guarda-costas, o peão preto!",
     "pose": "atencao",
     "ilustra": "escudo",
     "setas": [
      {
       "de": "e6",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/4p3/3n4/8/8/8/3R3K w - - 0 1",
     "texto": "Se a torre (5) capturar o cavalo (3), o peão captura a torre. Mau negócio!",
     "pose": "pensativo",
     "ilustra": "balanca"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de jogar, procure os presentes, mas veja se têm guarda-costas!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Presentes",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/3b4/8/8/8/8/3Q2K1 w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "d1d6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/4r3/2N5/8/7K w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "c3e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/4q3/8/8/1B6/K7 w - - 0 1",
      "pergunta": "Capture a dama preta",
      "solucao": [
       "b2e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O cavalo preto está protegido?",
      "opcoes": [
       "Sim, pelo peão preto",
       "Não, está sozinho"
      ],
      "correta": 0,
      "fen": "7k/8/4p3/3n4/8/8/8/3R3K w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/5p2/4n3/3P4/8/8/K7 w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "d4e5"
      ],
      "dica": "Peão (1) por cavalo (3) é bom negócio!"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/1r6/8/8/8/8/1R5K w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "b1b6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Uma peça sem proteção é…",
     "opcoes": [
      "Um presente",
      "Uma peça invisível"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/2b5/8/3N4/8/8/K7 w - - 0 1",
     "pergunta": "Capture o bispo preto",
     "solucao": [
      "d4c6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Antes de capturar, eu devo…",
     "opcoes": [
      "Ver se a peça está protegida",
      "Fechar os olhos"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-23",
   "semana": 23,
   "bimestre": 2,
   "titulo": "Quem está em perigo?",
   "icone": "🚨",
   "ilustra": "alarme",
   "objetivo": "Reconhecer peças atacadas e salvá-las fugindo.",
   "atividade": "Alarme! Quando o professor monta um ataque no tabuleiro grande, a turma faz \"uó-uó\" e aponta a peça.",
   "abertura": "Uma peça atacada pode ser capturada. Vamos ligar o alarme!",
   "teoria": [
    {
     "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
     "texto": "Quando uma peça pode ser capturada, ela está **atacada**.",
     "pose": "apresentando",
     "ilustra": "alarme",
     "setas": [
      {
       "de": "b6",
       "para": "d4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
     "texto": "O bispo preto está mirando no cavalo branco! Perigo!",
     "pose": "atencao",
     "setas": [
      {
       "de": "b6",
       "para": "d4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
     "texto": "Para salvar, o cavalo pode **fugir** para uma casa segura.",
     "setas": [
      {
       "de": "d4",
       "para": "f5",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
     "texto": "Fuja com o cavalo branco para a casa ==f5==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4f5",
      "acerto": "Ufa! Salvou o cavalo."
     }
    },
    {
     "fen": "7k/8/8/8/2B5/4n3/8/3R3K w - - 0 1",
     "texto": "Às vezes são **duas** peças atacadas ao mesmo tempo. Olhe tudo!",
     "pose": "surpreso",
     "setas": [
      {
       "de": "e3",
       "para": "d1",
       "cor": "vermelho"
      },
      {
       "de": "e3",
       "para": "c4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: antes de jogar, pergunte sempre: quem está em perigo?",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Alarme!",
    "itens": [
     {
      "tipo": "casa",
      "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "d4"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/8/5B2/1n6/3R3K w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "d1"
      ],
      "dica": "Olhe os pulos do cavalo preto."
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/5p2/4Q3/8/8/7K w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "e4"
      ],
      "dica": "O peão preto captura na diagonal."
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças brancas o cavalo preto está atacando?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1,
      "fen": "7k/8/8/8/2B5/4n3/8/3R3K w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
      "pergunta": "Salve o cavalo branco: fuja para a casa e6",
      "solucao": [
       "d4e6"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "7k/8/3n4/8/4R3/8/6B1/K7 w - - 0 1",
     "pergunta": "Toque na peça branca que está atacada",
     "resposta": [
      "e4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Peça atacada é a que…",
     "opcoes": [
      "Pode ser capturada",
      "Está protegida"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/3q1B2/P1N5/8/7K w - - 0 1",
     "pergunta": "Toque numa peça branca que está atacada",
     "resposta": [
      "c3",
      "f4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que fazer com uma peça atacada?",
     "opcoes": [
      "Salvar a peça",
      "Esquecer dela"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-24",
   "semana": 24,
   "bimestre": 2,
   "titulo": "Protegendo as peças",
   "icone": "🛡️",
   "ilustra": "escudo",
   "objetivo": "Proteger uma peça atacada com outra peça (o guarda-costas).",
   "atividade": "Guarda-costas: em trios, um é a peça, outro o atacante e o terceiro corre para proteger.",
   "abertura": "Outra forma de salvar uma peça: dar um guarda-costas para ela!",
   "teoria": [
    {
     "fen": "7k/8/1b6/8/3N4/4P3/8/7K w - - 0 1",
     "texto": "Outra forma de salvar uma peça é **proteger**: deixar um amigo cuidando dela.",
     "pose": "apresentando",
     "ilustra": "escudo",
     "destaques": [
      {
       "casas": [
        "e3"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "d4"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/1b6/8/3N4/4P3/8/7K b - - 0 1",
     "texto": "Se o bispo preto capturar o cavalo, o peão branco captura o bispo de volta!",
     "animacao": [
      "b6d4",
      "e3d4"
     ]
    },
    {
     "fen": "7k/8/1b6/8/3N4/8/4P3/7K w - - 0 1",
     "texto": "Proteja o cavalo branco: leve o peão branco até ==e3==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e2e3",
      "acerto": "Guarda-costas no lugar!"
     }
    },
    {
     "fen": "7k/8/1b6/8/3N4/4P3/8/7K w - - 0 1",
     "texto": "Proteger é como ter um **guarda-costas**!",
     "ilustra": "escudo"
    },
    {
     "fen": "7k/8/1b6/8/3N4/4P3/8/7K w - - 0 1",
     "texto": "Resumo: peça atacada pode fugir ou ganhar um guarda-costas.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Guarda-costas",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quem protege o cavalo branco?",
      "opcoes": [
       "O peão branco",
       "O rei branco",
       "Ninguém"
      ],
      "correta": 0,
      "fen": "7k/8/1b6/8/3N4/4P3/8/7K w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O cavalo branco está protegido?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 1,
      "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/3b4/8/8/R7/8/1P6/7K w - - 0 1",
      "pergunta": "Proteja a torre branca com o peão branco",
      "solucao": [
       "b2b3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/3b4/8/8/R7/8/1P6/7K w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "a4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Proteger uma peça é…",
      "opcoes": [
       "Deixar um amigo cuidando dela",
       "Esconder a peça no bolso"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Quem protege o bispo branco?",
     "opcoes": [
      "O peão branco",
      "A torre preta",
      "Ninguém"
     ],
     "correta": 0,
     "fen": "6k1/8/8/8/r2B4/2P5/8/7K w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Se o adversário capturar uma peça protegida, eu…",
     "opcoes": [
      "Capturo de volta",
      "Perco o jogo"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "6k1/4b3/8/8/7R/8/6P1/7K w - - 0 1",
     "pergunta": "Proteja a torre branca com o peão branco",
     "solucao": [
      "g2g3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quem pode ser guarda-costas?",
     "opcoes": [
      "Qualquer peça amiga",
      "Só a dama"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-25",
   "semana": 25,
   "bimestre": 2,
   "titulo": "Capture quem ataca",
   "icone": "⚔️",
   "ilustra": "tres",
   "objetivo": "Conhecer os três jeitos de salvar uma peça: fugir, proteger ou capturar o atacante.",
   "atividade": "Três dedinhos: a cada posição, a turma mostra 1 (fugir), 2 (proteger) ou 3 (capturar).",
   "abertura": "Lembra dos jeitos de salvar uma peça? Hoje tem um terceiro!",
   "teoria": [
    {
     "fen": "7k/8/1b6/8/3N4/8/8/1R5K w - - 0 1",
     "texto": "Peça atacada pode **fugir** ou ser **protegida**. Tem um terceiro jeito: **capturar quem ataca**!",
     "pose": "gesto-tres",
     "ilustra": "tres"
    },
    {
     "fen": "7k/8/1b6/8/3N4/8/8/1R5K w - - 0 1",
     "texto": "O bispo preto ataca o cavalo, mas a torre branca pode capturar o bispo!",
     "setas": [
      {
       "de": "b6",
       "para": "d4",
       "cor": "vermelho"
      },
      {
       "de": "b1",
       "para": "b6",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "7k/8/1b6/8/3N4/8/8/1R5K w - - 0 1",
     "texto": "Capture o bispo preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "b1b6",
      "acerto": "O perigo sumiu e você ganhou uma peça!"
     }
    },
    {
     "fen": "7k/8/1R6/8/3N4/8/8/7K w - - 0 1",
     "texto": "Capturar quem ataca é ótimo: o perigo some e ainda ganha uma peça!",
     "pose": "comemorando"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: fugir, proteger ou capturar quem ataca.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Salve a peça",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/8/8/4n3/6B1/8/K3R3 w - - 0 1",
      "pergunta": "Capture o cavalo preto que ataca o bispo branco",
      "solucao": [
       "e1e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/8/3r1N2/8/1B6/7K w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "b2d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais são os três jeitos de salvar uma peça atacada?",
      "opcoes": [
       "Fugir, proteger ou capturar quem ataca",
       "Chorar, gritar ou desistir"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/5b2/8/8/2R5/8/3P4/7K w - - 0 1",
      "pergunta": "Proteja a torre branca com o peão branco",
      "solucao": [
       "d2d3"
      ]
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/4n3/6B1/8/4R2K w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "g3"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/1b6/P1N5/8/7K w - - 0 1",
     "pergunta": "Capture o bispo preto",
     "solucao": [
      "a3b4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Capturar quem ataca é bom porque…",
     "opcoes": [
      "O perigo some e eu ganho uma peça",
      "Eu perco a vez"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O bispo branco está protegido?",
     "opcoes": [
      "Sim, pelo peão branco",
      "Não"
     ],
     "correta": 0,
     "fen": "7k/8/8/8/3n4/5B2/6P1/K7 w - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
     "pergunta": "Salve o cavalo branco: fuja para a casa f5",
     "solucao": [
      "d4f5"
     ]
    }
   ]
  },
  {
   "id": "1-26",
   "semana": 26,
   "bimestre": 2,
   "titulo": "Revisão e mini-torneio",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Revisar cavalo, peão, promoção, valor e segurança das peças; jogar o primeiro mini-torneio.",
   "atividade": "Mini-torneio da turma: partidas de 10 minutos; registre os resultados no sistema.",
   "abertura": "Fim do bimestre! Revisão rápida e depois... mini-torneio!",
   "teoria": [
    {
     "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
     "texto": "O cavalo pula em L.",
     "pose": "apresentando",
     "setas": [
      {
       "de": "d4",
       "para": "e2",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "f3",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "c2",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "b3",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "e6",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "f5",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "c6",
       "cor": "azul"
      },
      {
       "de": "d4",
       "para": "b5",
       "cor": "azul"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/8/3n4/4P3/K7 w - - 0 1",
     "texto": "O peão anda reto e captura na diagonal.",
     "destaques": [
      {
       "casas": [
        "e3",
        "e4",
        "d3"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "8/4P3/7k/8/8/8/8/K7 w - - 0 1",
     "texto": "O peão que chega ao fim vira dama!",
     "animacao": [
      "e7e8q"
     ],
     "ilustra": "coroa"
    },
    {
     "fen": "inicial",
     "texto": "Peão 1, cavalo 3, bispo 3, torre 5, dama 9.",
     "ilustra": "moedas"
    },
    {
     "fen": "inicial",
     "texto": "E antes de jogar: quem está em perigo? Tem presente? Agora, mini-torneio!",
     "pose": "comemorando",
     "ilustra": "trofeu"
    }
   ],
   "exercicios": {
    "instrucao": "Revisão",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/4N3/8/8/8/7K w - - 0 1",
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
      "tipo": "autoral",
      "fen": "7k/8/8/3n4/2P5/8/8/K7 w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "c4d5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/3P4/7k/8/8/8/8/K7 w - - 0 1",
      "pergunta": "Promova o peão branco a dama",
      "solucao": [
       "d7d8q"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quanto vale a torre?",
      "opcoes": [
       "3",
       "5",
       "9"
      ],
      "correta": 1
     },
     {
      "tipo": "casa",
      "fen": "7k/8/8/8/1p6/2N5/8/5B1K w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/6r1/8/5N2/8/7K w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "f3g5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "k7/8/8/8/8/p7/1P6/7K w - - 0 1",
     "pergunta": "Toque numa casa onde o peão branco pode ir",
     "resposta": [
      "b3",
      "b4",
      "a3"
     ],
     "origem": "b2"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça vale mais?",
     "opcoes": [
      "Cavalo",
      "Dama",
      "Bispo"
     ],
     "correta": 1
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/4b3/8/8/8/8/4R2K w - - 0 1",
     "pergunta": "Capture o bispo preto",
     "solucao": [
      "e1e6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que eu pergunto antes de jogar?",
     "opcoes": [
      "Quem está em perigo?",
      "Que horas são?"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-27",
   "semana": 27,
   "bimestre": 3,
   "titulo": "Xeque!",
   "icone": "🚨",
   "ilustra": "perigo",
   "objetivo": "Reconhecer e dar xeque: o rei atacado.",
   "atividade": "Quando alguém der xeque nas partidas da turma, fala baixinho \"xeque!\" e levanta a mão.",
   "abertura": "Quando o rei é atacado, a gente avisa: xeque!",
   "teoria": [
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Quando o rei está atacado, é **xeque**!",
     "pose": "apresentando",
     "ilustra": "perigo",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Xeque é um aviso: \"cuidado, seu rei está em perigo!\". A torre preta deu xeque no rei branco.",
     "pose": "atencao"
    },
    {
     "fen": "4k3/8/8/8/8/8/8/R6K w - - 0 1",
     "texto": "Você também pode dar xeque!",
     "animacao": [
      "a1a8"
     ]
    },
    {
     "fen": "4k3/4p3/8/8/8/8/3R4/6K1 w - - 0 1",
     "texto": "Sua vez: dê xeque no rei preto com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d2d8",
      "acerto": "Xeque! O rei preto está em perigo."
     }
    },
    {
     "fen": "4k3/8/8/1B6/8/8/8/7K b - - 0 1",
     "texto": "Todas as peças podem dar xeque: até o bispo, pela diagonal.",
     "setas": [
      {
       "de": "b5",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei atacado é xeque!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Xeque",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O rei branco está em xeque?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 0,
      "explicacao": "A torre preta ataca o rei pela coluna.",
      "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei branco está em xeque?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 1,
      "explicacao": "A torre preta está em outra coluna.",
      "fen": "3r3k/8/8/8/8/8/8/4K3 w - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/8/2N5/8/8/7K w - - 0 1",
      "pergunta": "Dê xeque com o cavalo branco",
      "solucao": [
       "c4d6"
      ],
      "dica": "O cavalo ataca em L."
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/8/8/8/8/5B1K w - - 0 1",
      "pergunta": "Dê xeque com o bispo branco",
      "solucao": [
       "f1b5"
      ],
      "dica": "Procure a diagonal do rei preto."
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei preto está em xeque?",
      "opcoes": [
       "Sim",
       "Não"
      ],
      "correta": 0,
      "fen": "4k3/8/8/1B6/8/8/8/7K b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/7p/8/8/8/8/1R6/2K5 w - - 0 1",
     "pergunta": "Dê xeque com a torre branca",
     "solucao": [
      "b2b8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que é xeque?",
     "opcoes": [
      "O rei está atacado",
      "O rei ganhou"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "4k3/8/N7/8/8/8/8/7K w - - 0 1",
     "pergunta": "Dê xeque com o cavalo branco",
     "solucao": [
      "a6c7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei branco está em xeque?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1,
     "fen": "7k/8/8/8/1r6/8/8/4K3 w - - 0 1"
    }
   ]
  },
  {
   "id": "1-28",
   "semana": 28,
   "bimestre": 3,
   "titulo": "Fugindo do xeque",
   "icone": "🏃",
   "ilustra": "corre",
   "objetivo": "Sair do xeque fugindo com o rei para uma casa segura.",
   "atividade": "Pega-pega do rei: o rei só pode fugir para casas que ninguém ataca.",
   "abertura": "Levou xeque? Primeiro jeito de escapar: fugir!",
   "teoria": [
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Quando o seu rei leva xeque, você **precisa** salvar ele na hora!",
     "pose": "apresentando",
     "ilustra": "perigo"
    },
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Primeiro jeito: o rei **foge** para uma casa segura.",
     "ilustra": "corre",
     "destaques": [
      {
       "casas": [
        "f1",
        "d1",
        "f2",
        "d2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Ele não pode ficar na linha da torre: a casa e2 continua atacada.",
     "pose": "atencao",
     "setas": [
      {
       "de": "e8",
       "para": "e2",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Fuja do xeque: leve o rei branco para ==d2==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e1d2",
      "acerto": "Ufa! O rei escapou."
     }
    },
    {
     "fen": "4r2k/8/8/1b6/8/8/8/4K3 w - - 0 1",
     "texto": "Cuidado com as outras peças pretas: agora só **3 casas** são seguras.",
     "pose": "pensativo",
     "destaques": [
      {
       "casas": [
        "d1",
        "f2",
        "d2"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Resumo: rei em xeque foge para uma casa que ninguém ataca.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Fuja!",
    "itens": [
     {
      "tipo": "casa",
      "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "f1",
       "d1",
       "f2",
       "d2"
      ],
      "origem": "e1"
     },
     {
      "tipo": "casa",
      "fen": "3r3k/8/8/8/3K4/8/8/8 w - - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "e4",
       "c4",
       "e3",
       "e5",
       "c3",
       "c5"
      ],
      "dica": "Saia da coluna da torre preta.",
      "origem": "d4"
     },
     {
      "tipo": "casa",
      "fen": "k5q1/8/8/8/8/8/8/6K1 w - - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "h1",
       "f1",
       "h2",
       "f2"
      ],
      "origem": "g1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quando o rei está em xeque, eu…",
      "opcoes": [
       "Preciso salvar o rei",
       "Posso jogar outra peça qualquer"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/8/8/8/P7/K6r w - - 0 1",
      "pergunta": "Fuja do xeque com o rei branco",
      "solucao": [
       "a1b2"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "casa",
     "fen": "4r2k/8/8/8/4K3/8/8/8 w - - 0 1",
     "pergunta": "Toque numa casa onde o rei branco pode ir",
     "resposta": [
      "f4",
      "d4",
      "f3",
      "f5",
      "d3",
      "d5"
     ],
     "origem": "e4"
    },
    {
     "tipo": "autoral",
     "fen": "k7/8/8/8/8/8/7P/r6K w - - 0 1",
     "pergunta": "Fuja do xeque com o rei branco",
     "solucao": [
      "h1g2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei pode fugir para uma casa atacada?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1
    },
    {
     "tipo": "casa",
     "fen": "1r5k/8/8/8/8/8/1K6/8 w - - 0 1",
     "pergunta": "Toque numa casa onde o rei branco pode ir",
     "resposta": [
      "c2",
      "a2",
      "c1",
      "c3",
      "a1",
      "a3"
     ],
     "origem": "b2"
    }
   ]
  },
  {
   "id": "1-29",
   "semana": 29,
   "bimestre": 3,
   "titulo": "Tapando o xeque",
   "icone": "🧱",
   "ilustra": "muro",
   "objetivo": "Sair do xeque colocando uma peça no caminho (bloqueio).",
   "atividade": "Muro humano: dois alunos fazem o xeque com os braços e um terceiro entra na frente.",
   "abertura": "Segundo jeito de escapar do xeque: construir um muro!",
   "teoria": [
    {
     "fen": "4r2k/8/8/8/8/8/3R4/4K3 w - - 0 1",
     "texto": "Segundo jeito: colocar uma peça **na frente**, como um muro!",
     "pose": "apresentando",
     "ilustra": "muro",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/8/8/3R4/4K3 w - - 0 1",
     "texto": "Tape o xeque: leve a torre branca para ==e2==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d2e2",
      "acerto": "Muro levantado! O rei está protegido."
     }
    },
    {
     "fen": "7k/8/8/8/1b6/8/2P5/4K3 w - - 0 1",
     "texto": "Até um peão pode ser o muro.",
     "setas": [
      {
       "de": "b4",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/1b6/8/2P5/4K3 w - - 0 1",
     "texto": "Tape o xeque com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "c2c3",
      "acerto": "Isso! O peão salvou o rei."
     }
    },
    {
     "fen": "7k/8/8/8/8/3n4/8/4K3 w - - 0 1",
     "texto": "Atenção: xeque de **cavalo** não tem muro, porque o cavalo pula!",
     "pose": "atencao",
     "setas": [
      {
       "de": "d3",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dá para fugir ou tapar o xeque.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Muro!",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6rk/8/8/8/8/1R6/8/6K1 w - - 0 1",
      "pergunta": "Tape o xeque com a torre branca",
      "solucao": [
       "b3g3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/q7/8/5N2/8/4K3 w - - 0 1",
      "pergunta": "Tape o xeque com o cavalo branco",
      "solucao": [
       "f3d2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Tapar o xeque é…",
      "opcoes": [
       "Colocar uma peça na frente",
       "Tirar o rei do tabuleiro"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça branca pode tapar o xeque?",
      "opcoes": [
       "O peão branco",
       "O rei branco"
      ],
      "correta": 0,
      "fen": "7k/8/8/8/1b6/8/2P5/4K3 w - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Dá para tapar o xeque de um cavalo?",
      "opcoes": [
       "Sim",
       "Não, o cavalo pula"
      ],
      "correta": 1
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/8/8/2R5/K6r w - - 0 1",
     "pergunta": "Tape o xeque com a torre branca",
     "solucao": [
      "c2c1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/4q3/8/8/8/2B1K3 w - - 0 1",
     "pergunta": "Tape o xeque com o bispo branco",
     "solucao": [
      "c1e3"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quantos jeitos de sair do xeque aprendemos até agora?",
     "opcoes": [
      "1: fugir",
      "2: fugir e tapar"
     ],
     "correta": 1
    },
    {
     "tipo": "multipla",
     "pergunta": "O muro fica…",
     "opcoes": [
      "Entre o rei e quem dá xeque",
      "Atrás do rei"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-30",
   "semana": 30,
   "bimestre": 3,
   "titulo": "Capturando quem dá xeque",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Sair do xeque capturando a peça atacante; os três jeitos de sair do xeque.",
   "atividade": "Três dedinhos: 1 fugir, 2 tapar, 3 capturar. A turma mostra a resposta em cada posição.",
   "abertura": "Terceiro jeito de escapar do xeque: capturar quem atacou!",
   "teoria": [
    {
     "fen": "R3r3/8/7k/8/8/8/8/4K3 w - - 0 1",
     "texto": "Terceiro jeito: **capturar** quem deu o xeque!",
     "pose": "apresentando",
     "ilustra": "alvo",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      },
      {
       "de": "a8",
       "para": "e8",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "R3r3/8/7k/8/8/8/8/4K3 w - - 0 1",
     "texto": "Capture a torre preta com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a8e8",
      "acerto": "Nham! Fim do perigo."
     }
    },
    {
     "fen": "7k/8/8/8/8/8/4q3/4K3 w - - 0 1",
     "texto": "O próprio rei pode capturar, se a peça estiver sozinha.",
     "setas": [
      {
       "de": "e2",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/8/8/8/8/4q3/4K3 w - - 0 1",
     "texto": "Capture a dama preta com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1e2",
      "acerto": "O rei capturou a dama!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Os três jeitos de sair do xeque: **fugir**, **tapar** ou **capturar**!",
     "pose": "gesto-tres",
     "ilustra": "tres"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: em todo xeque, procure os três jeitos.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Capture!",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/6q1/8/8/8/8/1B6/6K1 w - - 0 1",
      "pergunta": "Capture a dama preta",
      "solucao": [
       "b2g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/2N5/8/1b6/8/8/4K3 w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "c6b4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/8/8/8/6n1/7P/7K w - - 0 1",
      "pergunta": "Capture o cavalo preto",
      "solucao": [
       "h2g3"
      ],
      "dica": "O peão captura na diagonal."
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais são os três jeitos de sair do xeque?",
      "opcoes": [
       "Fugir, tapar e capturar",
       "Correr, pular e gritar"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3R4/8/7k/8/8/8/8/K2r4 w - - 0 1",
     "pergunta": "Capture a torre preta",
     "solucao": [
      "d8d1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/8/8/3q4/4K3 w - - 0 1",
     "pergunta": "Capture a dama preta com o rei branco",
     "solucao": [
      "e1d2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Como sair deste xeque capturando?",
     "opcoes": [
      "O cavalo branco captura o bispo preto",
      "O rei branco captura o bispo preto"
     ],
     "correta": 0,
     "fen": "7k/8/2N5/8/1b6/8/8/4K3 w - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei pode capturar uma peça protegida?",
     "opcoes": [
      "Sim",
      "Não, ele ficaria em xeque"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-31",
   "semana": 31,
   "bimestre": 3,
   "titulo": "Xeque-mate!",
   "icone": "🏆",
   "ilustra": "trofeu",
   "objetivo": "Entender o xeque-mate: xeque sem fuga, sem muro e sem captura.",
   "atividade": "Caça ao mate: o professor monta 3 posições no tabuleiro grande; a turma vota \"xeque\" ou \"mate\".",
   "abertura": "Chegou a hora da jogada mais importante: o xeque-mate!",
   "teoria": [
    {
     "fen": "R6k/8/6K1/8/8/8/8/8 b - - 0 1",
     "texto": "**Xeque-mate** é quando o rei está em xeque e **não tem como escapar**. Fim de jogo!",
     "pose": "surpreso",
     "ilustra": "trofeu"
    },
    {
     "fen": "R6k/8/6K1/8/8/8/8/8 b - - 0 1",
     "texto": "O rei preto não pode fugir, ninguém tapa e ninguém captura a torre.",
     "destaques": [
      {
       "casas": [
        "g7",
        "h7",
        "g8"
       ],
       "cor": "vermelho"
      }
     ],
     "setas": [
      {
       "de": "a8",
       "para": "h8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "7k/8/6K1/8/8/8/8/3R4 w - - 0 1",
     "texto": "Olha o mate acontecendo!",
     "animacao": [
      "d1d8"
     ]
    },
    {
     "fen": "7k/8/6K1/8/8/8/8/3R4 w - - 0 1",
     "texto": "Sua vez: dê **xeque-mate** com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d8",
      "acerto": "XEQUE-MATE! Você venceu!"
     }
    },
    {
     "fen": "R6k/8/8/8/8/8/2K5/8 b - - 0 1",
     "texto": "Xeque-mate é diferente de xeque: no xeque o rei escapa, no mate não!",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "h7",
        "g7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeque-mate é o xeque sem saída. Quem dá mate vence!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Xeque-mate",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/1R6 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b1b8"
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
      "tipo": "multipla",
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 1,
      "fen": "R6k/8/6K1/8/8/8/8/8 b - - 0 1"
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
      "explicacao": "O rei preto ainda pode fugir.",
      "fen": "R6k/8/8/8/8/8/2K5/8 b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/7K/8/8/8/8/R7 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "a1a8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/8/2R5 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "c1c8"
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
     "fen": "3R3k/8/6K1/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "No xeque-mate, o rei…",
     "opcoes": [
      "Não consegue escapar",
      "Foge para o canto"
     ],
     "correta": 0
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
  {
   "id": "1-32",
   "semana": 32,
   "bimestre": 3,
   "titulo": "Xeque ou xeque-mate?",
   "icone": "🤔",
   "ilustra": "lupa",
   "objetivo": "Diferenciar xeque de xeque-mate com as três perguntas: fugir, tapar, capturar.",
   "atividade": "Plaquinhas: cada criança tem uma placa \"XEQUE\" e outra \"MATE\" e levanta a certa.",
   "abertura": "Xeque ou xeque-mate? Hoje você vira detetive!",
   "teoria": [
    {
     "fen": "R6k/8/8/8/8/8/2K5/8 b - - 0 1",
     "texto": "Este rei preto está em xeque, mas pode fugir: tem **2 casas** livres.",
     "pose": "apresentando",
     "ilustra": "lupa",
     "destaques": [
      {
       "casas": [
        "h7",
        "g7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "R6k/8/6K1/8/8/8/8/8 b - - 0 1",
     "texto": "Este não tem nenhuma casa: é **xeque-mate**!",
     "pose": "surpreso",
     "destaques": [
      {
       "casas": [
        "g7",
        "h7",
        "g8"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "R6k/8/6K1/8/8/5b2/8/8 b - - 0 1",
     "texto": "Aqui o bispo preto pode capturar a torre. Ufa, não é mate!",
     "setas": [
      {
       "de": "f3",
       "para": "a8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "R6k/3r4/6K1/8/8/8/8/8 b - - 0 1",
     "texto": "E aqui a torre preta pode tapar o xeque. Também não é mate!",
     "setas": [
      {
       "de": "d7",
       "para": "d8",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Perguntas do detetive: pode **fugir**? Pode **tapar**? Pode **capturar**? Se não, é mate!",
     "pose": "gesto-tres",
     "ilustra": "tres"
    }
   ],
   "exercicios": {
    "instrucao": "Detetive",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 1,
      "fen": "3R3k/8/6K1/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 0,
      "explicacao": "O rei preto foge para h7.",
      "fen": "3R3k/8/5K2/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 1,
      "fen": "1k6/1Q6/1K6/8/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 0,
      "explicacao": "O rei preto captura a dama, que está sozinha.",
      "fen": "1k6/1Q6/8/1K6/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 0,
      "explicacao": "O bispo preto captura a torre.",
      "fen": "R6k/8/6K1/8/8/5b2/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 1,
     "fen": "1R4k1/8/6K1/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 1,
     "fen": "R6k/8/7K/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 0,
     "fen": "R6k/3r4/6K1/8/8/8/8/8 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/8/4R3 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "e1e8"
     ]
    }
   ]
  },
  {
   "id": "1-33",
   "semana": 33,
   "bimestre": 3,
   "titulo": "O mate da escadinha",
   "icone": "🪜",
   "ilustra": "escada",
   "objetivo": "Dar o mate com duas torres, subindo degrau por degrau.",
   "atividade": "Escadinha no corpo: duas crianças (as torres) empurram o \"rei\" degrau por degrau até a parede.",
   "abertura": "Com duas torres, a gente sobe a escada até o xeque-mate!",
   "teoria": [
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "Hoje vamos aprender um mate famoso: o **mate da escadinha**! Com duas torres, subindo degrau por degrau.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "Uma torre fecha uma fileira, e a outra dá xeque na fileira de cima.",
     "destaques": [
      {
       "casas": [
        "a4",
        "b4",
        "c4",
        "d4",
        "e4",
        "f4",
        "g4",
        "h4",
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
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "**Degrau 1**: xeque! O rei preto precisa subir.",
     "animacao": [
      "a4a6"
     ],
     "ilustra": "escada"
    },
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "**Degrau 2**: a outra torre sobe e dá xeque de novo!",
     "animacao": [
      "a4a6",
      "g6g7",
      "b5b7"
     ],
     "ilustra": "escada"
    },
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "**Degrau 3**: xeque-mate! O rei chegou no topo e não tem saída.",
     "pose": "comemorando",
     "animacao": [
      "a4a6",
      "g6g7",
      "b5b7",
      "g7g8",
      "a6a8"
     ],
     "ilustra": "escada"
    },
    {
     "fen": "6k1/1R6/R7/8/8/8/8/2K5 w - - 0 1",
     "texto": "Sua vez: suba o último degrau e dê **xeque-mate** com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a6a8",
      "acerto": "Topo da escada: XEQUE-MATE!"
     }
    },
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "Resumo: uma torre segura, a outra sobe. Degrau por degrau!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Escadinha",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/R7/8/8/8/8/8/1RK5 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b1b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/k7/8/1R6/2R4K w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "c1a1"
      ],
      "dica": "A escada também pode ser de lado!"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas torres usamos na escadinha?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "8/6k1/R7/1R6/8/8/8/2K5 w - - 0 1",
      "pergunta": "Faça a escadinha até o xeque-mate",
      "solucao": [
       "b5b7",
       "g7g8",
       "a6a8"
      ],
      "dica": "Primeiro xeque na fileira 7."
     },
     {
      "tipo": "multipla",
      "pergunta": "Na escadinha, o rei adversário vai para…",
      "opcoes": [
       "A beirada do tabuleiro",
       "O meio"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/1R6/8/8/8/8/8/R1K5 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "a1a8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/7k/8/8/5R2/1K4R1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "f2h2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que se chama escadinha?",
     "opcoes": [
      "As torres sobem degrau por degrau",
      "Tem uma escada desenhada no tabuleiro"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 1,
     "fen": "R5k1/1R6/8/8/8/8/8/2K5 b - - 0 1"
    }
   ]
  },
  {
   "id": "1-34",
   "semana": 34,
   "bimestre": 3,
   "titulo": "Praticando a escadinha",
   "icone": "🪜",
   "ilustra": "escada",
   "objetivo": "Treinar a escadinha em várias direções e em dois lances.",
   "atividade": "Duplas: um aluno faz a escadinha no tabuleiro e o outro conta os degraus em voz alta.",
   "abertura": "A escada pode descer, subir ou ir para o lado. Vamos treinar!",
   "teoria": [
    {
     "fen": "7K/8/1R6/R7/4k3/8/8/8 w - - 0 1",
     "texto": "A escadinha também pode **descer**! Olhe as duas torres empurrando o rei para baixo.",
     "pose": "apresentando",
     "ilustra": "escada"
    },
    {
     "fen": "7K/8/1R6/R7/4k3/8/8/8 w - - 0 1",
     "texto": "Degrau, degrau, degrau...",
     "animacao": [
      "a5a4",
      "e4e3",
      "b6b3",
      "e3e2"
     ]
    },
    {
     "fen": "7K/8/1R6/R7/4k3/8/8/8 w - - 0 1",
     "texto": "...e xeque-mate na fileira 1!",
     "pose": "comemorando",
     "animacao": [
      "a5a4",
      "e4e3",
      "b6b3",
      "e3e2",
      "a4a2",
      "e2e1",
      "b3b1"
     ]
    },
    {
     "fen": "7K/8/8/8/8/1R6/R7/4k3 w - - 0 1",
     "texto": "Sua vez: dê o último degrau, xeque-mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "b3b1",
      "acerto": "Mate! A escada desceu até o fim."
     }
    },
    {
     "fen": "7K/8/1R6/R7/4k3/8/8/8 w - - 0 1",
     "texto": "Cuidado: as torres ficam **longe** do rei, senão ele captura uma!",
     "pose": "atencao"
    }
   ],
   "exercicios": {
    "instrucao": "Treino de escadinha",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "5R2/8/8/8/7k/8/6R1/K7 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "f8h8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7K/8/1R6/8/8/R7/4k3/8 w - - 0 1",
      "pergunta": "Faça a escadinha até o xeque-mate",
      "solucao": [
       "b6b2",
       "e2e1",
       "a3a1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "K3k3/7R/8/8/8/8/8/6R1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "g1g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "A escadinha precisa de…",
      "opcoes": [
       "Duas torres trabalhando juntas",
       "Só o rei"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 1,
      "fen": "7K/8/8/8/8/8/R7/1R2k3 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "1R6/8/8/k7/8/8/8/2R4K w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "c1a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7K/8/8/8/8/1R6/R7/4k3 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "b3b1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que as torres ficam longe do rei preto?",
     "opcoes": [
      "Senão ele captura uma torre",
      "Porque fica mais bonito"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 1,
     "fen": "K3k1R1/7R/8/8/8/8/8/8 b - - 0 1"
    }
   ]
  },
  {
   "id": "1-35",
   "semana": 35,
   "bimestre": 3,
   "titulo": "O mate do beijo",
   "icone": "😘",
   "ilustra": "beijo",
   "objetivo": "Dar o mate com dama protegida pelo rei, encostada no rei adversário.",
   "atividade": "Dramatização: a \"dama\" encosta no \"rei\" e o \"rei amigo\" fica atrás protegendo.",
   "abertura": "A dama dá um beijinho no rei adversário... e é mate!",
   "teoria": [
    {
     "fen": "1k6/8/1K6/8/8/8/8/7Q w - - 0 1",
     "texto": "Este é o **mate do beijo**: a dama encosta no rei adversário, com o seu rei protegendo.",
     "pose": "apresentando",
     "ilustra": "beijo"
    },
    {
     "fen": "1k6/8/1K6/8/8/8/8/7Q w - - 0 1",
     "texto": "A dama dá um beijinho... e é xeque-mate!",
     "animacao": [
      "h1b7"
     ],
     "ilustra": "beijo"
    },
    {
     "fen": "1k6/1Q6/1K6/8/8/8/8/8 b - - 0 1",
     "texto": "O rei preto não pode capturar a dama, porque o rei branco protege.",
     "destaques": [
      {
       "casas": [
        "b6"
       ],
       "cor": "azul"
      },
      {
       "casas": [
        "b7"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "1k6/1Q6/8/1K6/8/8/8/8 b - - 0 1",
     "texto": "Sem a proteção do rei, o rei preto captura a dama. Não é mate!",
     "pose": "atencao"
    },
    {
     "fen": "5k2/8/5K2/8/8/8/Q7/8 w - - 0 1",
     "texto": "Sua vez: dê o mate do beijo com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a2f7",
      "acerto": "Smack! Mate do beijo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: dama encostada no rei, com o seu rei protegendo.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do beijo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "3k4/8/3K4/8/8/7Q/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "h3d7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/Q7 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a1g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/2K5/7Q/k7 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "h2b2"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 0,
      "fen": "1k6/1Q6/8/1K6/8/8/8/8 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "No mate do beijo, quem protege a dama?",
      "opcoes": [
       "O rei",
       "Um peão",
       "Ninguém"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/8/4K3/8/8/Q7/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "a3e7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/7K/8/8/8/8/6Q1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "g1g7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que se chama mate do beijo?",
     "opcoes": [
      "A dama encosta no rei adversário",
      "A dama fica bem longe"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 1,
     "fen": "5k2/5Q2/5K2/8/8/8/8/8 b - - 0 1"
    }
   ]
  },
  {
   "id": "1-36",
   "semana": 36,
   "bimestre": 3,
   "titulo": "O mate do corredor",
   "icone": "🚪",
   "ilustra": "corredor",
   "objetivo": "Dar o mate na última fileira e aprender a abrir a \"janelinha\" do rei.",
   "atividade": "Corredor com cadeiras: o \"rei\" fica preso atrás dos \"peões\" e a \"torre\" entra pela frente.",
   "abertura": "O rei escondido atrás dos peões pode ficar preso num corredor!",
   "teoria": [
    {
     "fen": "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
     "texto": "Olha o rei preto escondido atrás dos seus peões. Parece seguro...",
     "pose": "pensativo",
     "ilustra": "corredor"
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
     "texto": "...mas os peões fecham a saída! O rei está preso num **corredor**.",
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
     "fen": "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
     "texto": "A torre entra pela fileira 8: xeque-mate!",
     "animacao": [
      "a1a8"
     ],
     "ilustra": "corredor"
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1",
     "texto": "Sua vez: dê o mate do corredor com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1e8",
      "acerto": "Mate do corredor!"
     }
    },
    {
     "fen": "6k1/5pp1/7p/8/8/8/8/R5K1 w - - 0 1",
     "texto": "Dica de ouro: abra uma **janelinha** para o seu rei, avançando um peãozinho.",
     "pose": "atencao",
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
     "texto": "Resumo: cuidado com o rei preso atrás dos peões!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do corredor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/ppp5/8/8/8/8/8/4Q1K1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "e1e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/6pp/8/8/8/8/8/2R3K1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "c1c8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "É xeque ou xeque-mate?",
      "opcoes": [
       "Xeque",
       "Xeque-mate"
      ],
      "correta": 0,
      "explicacao": "A janelinha salvou o rei preto.",
      "fen": "R5k1/5pp1/7p/8/8/8/8/6K1 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Como evitar o mate do corredor?",
      "opcoes": [
       "Abrir uma janelinha para o rei",
       "Deixar todos os peões juntinhos"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/8/1R6/6K1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "b2b8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/8/8/8/3Q4/1K6 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "d2d8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "É xeque ou xeque-mate?",
     "opcoes": [
      "Xeque",
      "Xeque-mate"
     ],
     "correta": 1,
     "fen": "4R1k1/5ppp/8/8/8/8/8/6K1 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "No mate do corredor, quem prende o rei?",
     "opcoes": [
      "Os próprios peões dele",
      "A dama"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-37",
   "semana": 37,
   "bimestre": 3,
   "titulo": "Afogamento: cuidado com o empate!",
   "icone": "🫧",
   "ilustra": "empate",
   "objetivo": "Reconhecer o afogamento (empate) e evitá-lo quando se está ganhando.",
   "atividade": "Cada aluno monta no tabuleiro um afogamento e um xeque-mate com rei e dama; o colega confere.",
   "abertura": "Cuidado! Às vezes quem está ganhando deixa o jogo empatar.",
   "teoria": [
    {
     "fen": "k7/8/1Q6/8/8/8/8/2K5 b - - 0 1",
     "texto": "Atenção: se o rei **não está em xeque** e o jogador **não tem nenhum lance**, é **afogamento**. E afogamento é **empate**!",
     "pose": "atencao",
     "ilustra": "empate"
    },
    {
     "fen": "k7/8/1Q6/8/8/8/8/2K5 b - - 0 1",
     "texto": "O rei preto não está em xeque, mas todas as casas em volta estão atacadas.",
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
     "fen": "k7/8/8/2Q5/8/8/8/2K5 w - - 0 1",
     "texto": "Quem está ganhando precisa tomar cuidado! Este lance da dama afoga o rei: empate!",
     "pose": "surpreso",
     "animacao": [
      "c5b6"
     ]
    },
    {
     "fen": "k7/8/1K6/8/8/8/8/2Q5 w - - 0 1",
     "texto": "Sua vez: dê xeque-mate com a dama branca, sem afogar!",
     "pose": "curioso",
     "interativo": {
      "lance": "c1c8",
      "acerto": "Mate de verdade! Nada de empate."
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: xeque-mate é vitória. Afogamento é empate!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate ou afogamento?",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Xeque, mate ou afogamento?",
      "opcoes": [
       "Xeque",
       "Xeque-mate",
       "Empate por afogamento"
      ],
      "correta": 2,
      "fen": "k7/8/1Q6/8/8/8/8/2K5 b - - 0 1"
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
      "pergunta": "Afogamento é…",
      "opcoes": [
       "Vitória",
       "Empate",
       "Derrota"
      ],
      "correta": 1
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/1K6/8/8/8/8/2Q5 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "c1c8"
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
     "fen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"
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
     "fen": "4Q2k/8/6K1/8/8/8/8/8 b - - 0 1"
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
     "fen": "R6k/8/8/8/8/8/2K5/8 b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Se o rei não está em xeque e o jogador não tem lance nenhum, é…",
     "opcoes": [
      "Xeque-mate",
      "Afogamento (empate)"
     ],
     "correta": 1
    }
   ]
  },
  {
   "id": "1-38",
   "semana": 38,
   "bimestre": 3,
   "titulo": "O roque",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Fazer o roque pequeno e o grande e conhecer as regras do roque.",
   "atividade": "O rei vai para o castelo: em duplas, cada um faz o roque pequeno e o grande no tabuleiro.",
   "abertura": "Um lance especial: o rei se esconde no castelo!",
   "teoria": [
    {
     "fen": "4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1",
     "texto": "Hoje vamos aprender um lance especial: o **roque**! O rei se esconde no **castelo**.",
     "pose": "apresentando",
     "ilustra": "castelo"
    },
    {
     "fen": "4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1",
     "texto": "No roque, o rei anda **duas casas** para o lado da torre, e a torre pula para o outro lado dele.",
     "animacao": [
      "e1g1"
     ]
    },
    {
     "fen": "4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1",
     "texto": "Do lado da dama também dá! É o **roque grande**.",
     "animacao": [
      "e1c1"
     ]
    },
    {
     "fen": "4k3/8/8/8/8/8/8/4K2R w K - 0 1",
     "texto": "Sua vez: faça o roque com o rei branco, levando ele até ==g1==.",
     "pose": "curioso",
     "interativo": {
      "lance": "e1g1",
      "acerto": "Rei no castelo!"
     }
    },
    {
     "fen": "4k3/8/8/8/8/8/8/4K2R w K - 0 1",
     "texto": "Regras: o rei e a torre ainda não podem ter se mexido, e não pode ter ninguém no meio.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "f1",
        "g1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4r2k/7p/8/8/8/8/8/4K2R w K - 0 1",
     "texto": "E não pode fazer roque para fugir do xeque!",
     "pose": "atencao",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1",
     "texto": "Resumo: o roque protege o rei e coloca a torre no jogo!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Roque",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "4k3/8/8/8/8/8/8/R3K3 w Q - 0 1",
      "pergunta": "Faça o roque grande com o rei branco",
      "solucao": [
       "e1c1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k2r/8/8/8/8/8/8/4K3 b k - 0 1",
      "pergunta": "Faça o roque com o rei preto",
      "solucao": [
       "e8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei branco pode fazer o roque agora?",
      "opcoes": [
       "Sim",
       "Não, tem uma peça no meio"
      ],
      "correta": 1,
      "fen": "4k3/8/8/8/8/8/8/4KB1R w K - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "No roque, quantas casas o rei anda?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1
     },
     {
      "tipo": "casa",
      "fen": "4k3/8/8/8/8/8/8/4K2R w K - 0 1",
      "pergunta": "Toque numa casa onde o rei branco pode ir",
      "resposta": [
       "f1",
       "d1",
       "e2",
       "f2",
       "d2",
       "g1"
      ],
      "dica": "Não se esqueça do roque!",
      "origem": "e1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1",
     "pergunta": "Faça o roque com o rei branco",
     "solucao": [
      "e1g1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O rei branco pode fazer o roque?",
     "opcoes": [
      "Sim",
      "Não, ele está em xeque"
     ],
     "correta": 1,
     "fen": "4r2k/7p/8/8/8/8/8/4K2R w K - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois do roque pequeno, o rei branco fica em…",
     "opcoes": [
      "g1",
      "e1",
      "c1"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O roque serve para…",
     "opcoes": [
      "Proteger o rei",
      "Capturar a dama"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-39",
   "semana": 39,
   "bimestre": 3,
   "titulo": "Caça ao mate",
   "icone": "🏹",
   "ilustra": "alvo",
   "objetivo": "Revisar os mates: escadinha, beijo, corredor e com rei e torre.",
   "atividade": "Caça ao mate em equipes: cada mate encontrado vale uma estrela.",
   "abertura": "Fim do bimestre: vamos caçar xeque-mates!",
   "teoria": [
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "Lembra da escadinha?",
     "pose": "apresentando",
     "animacao": [
      "a4a6",
      "g6g7",
      "b5b7",
      "g7g8",
      "a6a8"
     ],
     "ilustra": "escada"
    },
    {
     "fen": "1k6/8/1K6/8/8/8/8/7Q w - - 0 1",
     "texto": "E do mate do beijo?",
     "animacao": [
      "h1b7"
     ],
     "ilustra": "beijo"
    },
    {
     "fen": "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
     "texto": "E do corredor?",
     "animacao": [
      "a1a8"
     ],
     "ilustra": "corredor"
    },
    {
     "fen": "inicial",
     "texto": "Agora é caça ao mate. Valendo estrelinha!",
     "pose": "comemorando",
     "ilustra": "estrela"
    }
   ],
   "exercicios": {
    "instrucao": "Encontre o mate",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "d1d8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "3k4/8/3K4/8/Q7/8/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a4d7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/R7/8/8/8/8/8/1RK5 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b1b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/1K6/8/8/8/4Q3/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "e2e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7k/5K2/8/8/8/8/8/6R1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "g1h1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/4K3/8/8/8/8/7R w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h1h8"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/8/5R2 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "f1f8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/2K5/7Q/k7 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "h2b2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/8/8/8/8/8/4R1K1 w - - 0 1",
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
     "correta": 1,
     "fen": "R6k/8/7K/8/8/8/8/8 b - - 0 1"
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
    }
   ]
  },
  {
   "id": "1-40",
   "semana": 40,
   "bimestre": 4,
   "titulo": "Começando a partida: o centro",
   "icone": "🎯",
   "ilustra": "alvo",
   "objetivo": "Começar a partida ocupando o centro com os peões.",
   "atividade": "Alvo no tabuleiro: marcar as 4 casas do centro com tampinhas e jogar os primeiros lances.",
   "abertura": "Como começar bem? Mirando no centro!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Como começar bem uma partida? Mire no **centro**!",
     "pose": "apresentando",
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
     "fen": "inicial",
     "texto": "São **4 casas** no meio, as mais importantes. Quem manda no centro, manda no jogo!",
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
     "fen": "inicial",
     "texto": "Jogue o peão branco do rei duas casas, até ==e4==!",
     "pose": "curioso",
     "interativo": {
      "lance": "e2e4",
      "acerto": "Ótimo começo!"
     }
    },
    {
     "fen": "inicial",
     "texto": "As pretas fazem o mesmo. Cada um com o seu peão no centro.",
     "animacao": [
      "e2e4",
      "e7e5"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Bons começos: e4 ou d4. Começos fraquinhos: peões da beirada, como a4 ou h4.",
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
      },
      {
       "de": "a2",
       "para": "a4",
       "cor": "vermelho"
      },
      {
       "de": "h2",
       "para": "h4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: comece pelo centro!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "O centro",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quais são as casas do centro?",
      "opcoes": [
       "d4, e4, d5 e e5",
       "a1, h1, a8 e h8"
      ],
      "correta": 0
     },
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
      "tipo": "autoral",
      "fen": "inicial",
      "pergunta": "Jogue o peão branco até d4",
      "solucao": [
       "d2d4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual é um bom primeiro lance?",
      "opcoes": [
       "e4",
       "a4",
       "h4"
      ],
      "correta": 0,
      "fen": "inicial"
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
      "pergunta": "Jogue o peão branco até d4",
      "solucao": [
       "d2d4"
      ]
     }
    ]
   },
   "avaliacao": [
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
     "pergunta": "Por que jogar no centro?",
     "opcoes": [
      "As peças ficam mais fortes ali",
      "Porque é mais bonito"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
     "pergunta": "Responda com o peão preto até e5",
     "solucao": [
      "e7e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é um começo fraquinho?",
     "opcoes": [
      "e4",
      "d4",
      "h4"
     ],
     "correta": 2
    }
   ]
  },
  {
   "id": "1-41",
   "semana": 41,
   "bimestre": 4,
   "titulo": "Tirando as peças de casa",
   "icone": "🚀",
   "ilustra": "foguete",
   "objetivo": "Desenvolver cavalos e bispos no começo da partida.",
   "atividade": "Corrida do desenvolvimento: quem tira cavalos e bispos primeiro, sem mexer a dama?",
   "abertura": "Depois dos peões, é hora de colocar as peças para jogar!",
   "teoria": [
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "Depois dos peões, é hora de **tirar as peças** de casa: cavalos e bispos!",
     "pose": "apresentando",
     "ilustra": "foguete"
    },
    {
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
     "texto": "O cavalo vai para f3, atacando o peão preto.",
     "animacao": [
      "g1f3"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "O bispo sai para c4, mirando no meio.",
     "animacao": [
      "f1c4"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Sua vez: tire o bispo branco para ==c4==!",
     "pose": "curioso",
     "interativo": {
      "lance": "f1c4",
      "acerto": "Bispo no jogo!"
     }
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Dica: não mexa a mesma peça duas vezes no começo e deixe a dama guardadinha.",
     "pose": "atencao"
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "texto": "Resumo: peões no centro, cavalos e bispos para fora e, depois... roque!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Desenvolvimento",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1",
      "pergunta": "Tire o cavalo branco para f3",
      "solucao": [
       "g1f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
      "pergunta": "Tire o cavalo preto para c6",
      "solucao": [
       "b8c6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças devem sair primeiro?",
      "opcoes": [
       "Cavalos e bispos",
       "Dama e torres",
       "O rei"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 1",
      "pergunta": "Tire o cavalo branco para c3",
      "solucao": [
       "b1c3"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Sair com a dama logo no começo é…",
      "opcoes": [
       "Arriscado",
       "Sempre o melhor"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
     "pergunta": "Tire o bispo branco para b5",
     "solucao": [
      "f1b5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
     "pergunta": "Tire o cavalo preto para f6",
     "solucao": [
      "g8f6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Depois de tirar cavalos e bispos, o que fazer?",
     "opcoes": [
      "O roque",
      "Andar com o rei para o meio"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O que é desenvolver?",
     "opcoes": [
      "Tirar as peças de casa",
      "Voltar as peças para casa"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-42",
   "semana": 42,
   "bimestre": 4,
   "titulo": "Roque cedo, rei seguro",
   "icone": "🏰",
   "ilustra": "castelo",
   "objetivo": "Fazer o roque logo no começo para proteger o rei.",
   "atividade": "Jogar só os 5 primeiros lances de várias partidas: vale ponto quem rocar até o 5º lance.",
   "abertura": "Peças fora de casa? Hora de guardar o rei no castelo!",
   "teoria": [
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Já tiramos o cavalo e o bispo. O caminho do rei até a torre está livre!",
     "pose": "apresentando",
     "ilustra": "castelo",
     "destaques": [
      {
       "casas": [
        "f1",
        "g1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Faça o roque com o rei branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "e1g1",
      "acerto": "Rei no castelo, seguro!"
     }
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Agora o rei está seguro atrás dos peões, e a torre pode entrar no jogo.",
     "animacao": [
      "e1g1",
      "g8f6"
     ]
    },
    {
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Rei no meio do tabuleiro é perigoso: ele fica exposto aos ataques.",
     "pose": "atencao",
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
     "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
     "texto": "Resumo: centro, peças para fora e roque cedo!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Roque cedo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "rnbqk2r/ppppbppp/5n2/4p3/4P3/5N2/PPPPBPPP/RNBQK2R w KQkq - 0 1",
      "pergunta": "Faça o roque com o rei branco",
      "solucao": [
       "e1g1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq - 0 1",
      "pergunta": "Faça o roque com o rei preto",
      "solucao": [
       "e8g8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Onde o rei fica mais seguro?",
      "opcoes": [
       "No cantinho, depois do roque",
       "No meio do tabuleiro"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "O rei branco já pode fazer o roque?",
      "opcoes": [
       "Sim",
       "Não, o bispo branco ainda está no caminho"
      ],
      "correta": 1,
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1"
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
     "fen": "rnbqk2r/ppppppbp/5np1/8/8/5NP1/PPPPPPBP/RNBQK2R w KQkq - 0 1",
     "pergunta": "Faça o roque com o rei branco",
     "solucao": [
      "e1g1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Por que fazer o roque cedo?",
     "opcoes": [
      "Para proteger o rei",
      "Para perder tempo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Para o roque pequeno das brancas, quais casas precisam estar vazias?",
     "opcoes": [
      "f1 e g1",
      "a1 e b1"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 0 1",
     "pergunta": "Faça o roque com o rei preto",
     "solucao": [
      "e8g8"
     ]
    }
   ]
  },
  {
   "id": "1-43",
   "semana": 43,
   "bimestre": 4,
   "titulo": "Cuidado com o mate do pastor",
   "icone": "🐑",
   "ilustra": "pastor",
   "objetivo": "Conhecer o mate do pastor e saber se defender.",
   "atividade": "Cada dupla tenta o mate do pastor; o colega precisa defender. Depois trocam.",
   "abertura": "Existe uma armadilha famosa logo no começo. Vamos aprender a escapar dela!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Cuidado com uma armadilha famosa: o **mate do pastor**!",
     "pose": "apresentando",
     "ilustra": "pastor"
    },
    {
     "fen": "inicial",
     "texto": "Olha: o bispo e a dama atacam a casa f7 juntos... e é mate!",
     "pose": "surpreso",
     "animacao": [
      "e2e4",
      "e7e5",
      "f1c4",
      "b8c6",
      "d1h5",
      "g8f6",
      "h5f7"
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "A casa **f7** é o ponto fraco: só o rei preto protege ela.",
     "destaques": [
      {
       "casas": [
        "f7"
       ],
       "cor": "vermelho"
      }
     ],
     "setas": [
      {
       "de": "c4",
       "para": "f7",
       "cor": "vermelho"
      },
      {
       "de": "h5",
       "para": "f7",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "Defenda com o peão preto: jogue até ==g6==, atacando a dama!",
     "pose": "curioso",
     "interativo": {
      "lance": "g7g6",
      "acerto": "Defendido! E ainda atacou a dama."
     }
    },
    {
     "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
     "texto": "A dama branca foge, e as pretas tiram o cavalo para proteger. Tudo certo!",
     "animacao": [
      "g7g6",
      "h5f3",
      "g8f6"
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: proteja f7 e ataque a dama que chegou cedo demais!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Mate do pastor",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê o mate do pastor com a dama branca",
      "solucao": [
       "h5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1",
      "pergunta": "Defenda-se: jogue o peão preto até g6",
      "solucao": [
       "g7g6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual casa a dama branca e o bispo branco estão atacando juntos?",
      "opcoes": [
       "f7",
       "a7",
       "e8"
      ],
      "correta": 0,
      "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê o mate do pastor com a dama branca",
      "solucao": [
       "f3f7"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Como se defender do mate do pastor?",
      "opcoes": [
       "Proteger f7 e atacar a dama",
       "Andar com o rei para a frente"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "rnbqk2r/pppp1ppp/5n2/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
     "pergunta": "Dê o mate do pastor com a dama branca",
     "solucao": [
      "h5f7"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual é a casa fraca das pretas no começo?",
     "opcoes": [
      "f7",
      "e5",
      "a8"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1",
     "pergunta": "Proteja o peão preto de e5 com o cavalo preto",
     "solucao": [
      "b8c6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "A dama branca ainda pode capturar em f7?",
     "opcoes": [
      "Sim",
      "Não, o peão preto fechou o caminho"
     ],
     "correta": 1,
     "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1"
    }
   ]
  },
  {
   "id": "1-44",
   "semana": 44,
   "bimestre": 4,
   "titulo": "O garfo do cavalo",
   "icone": "🍴",
   "ilustra": "garfo",
   "objetivo": "Usar o cavalo para atacar duas peças de uma vez (garfo).",
   "atividade": "Garfo de verdade: com um garfo de plástico, \"espetar\" duas peças no tabuleiro grande.",
   "abertura": "O cavalo tem um truque: atacar duas peças ao mesmo tempo!",
   "teoria": [
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "O cavalo tem um truque: atacar **duas peças ao mesmo tempo**. Isso é um **garfo**!",
     "pose": "apresentando",
     "ilustra": "garfo"
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "Olha: se o cavalo pular para c7...",
     "setas": [
      {
       "de": "b5",
       "para": "c7",
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "...ele ataca o rei e a torre juntos! Xeque!",
     "animacao": [
      "b5c7"
     ],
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
     "texto": "O rei foge, e o cavalo captura a torre. Garfo!",
     "animacao": [
      "b5c7",
      "e8d7",
      "c7a8"
     ]
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "Sua vez: faça o garfo com o cavalo branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "b5c7",
      "acerto": "Garfo! Espetou duas peças."
     }
    },
    {
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "texto": "Garfo é como um garfo de verdade: espeta duas coisas de uma vez!",
     "pose": "comemorando",
     "ilustra": "garfo"
    }
   ],
   "exercicios": {
    "instrucao": "Garfo do cavalo",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/2q5/3N4/8/8/8/6K1 w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "d5e7"
      ],
      "dica": "Procure um xeque que também ataque a dama."
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças pretas o cavalo branco está atacando?",
      "opcoes": [
       "1",
       "2",
       "3"
      ],
      "correta": 1,
      "fen": "r3k3/2N5/8/8/8/8/8/7K b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "r7/2Nk4/8/8/8/8/8/7K w - - 0 1",
      "pergunta": "Capture a torre preta com o cavalo branco",
      "solucao": [
       "c7a8"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "O que é um garfo?",
      "opcoes": [
       "Atacar duas peças de uma vez",
       "Proteger uma peça"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/2r1q3/8/8/8/2N5/8/7K w - - 0 1",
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
     "fen": "2k1r3/8/8/5N2/8/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "f5d6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quais peças pretas o cavalo branco ataca?",
     "opcoes": [
      "A dama e a torre",
      "O rei e o peão"
     ],
     "correta": 0,
     "fen": "7k/2r1q3/8/3N4/8/8/8/7K b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "No garfo com xeque, o adversário precisa…",
     "opcoes": [
      "Salvar o rei primeiro",
      "Salvar a torre primeiro"
     ],
     "correta": 0
    },
    {
     "tipo": "autoral",
     "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o cavalo branco",
     "solucao": [
      "b5c7"
     ]
    }
   ]
  },
  {
   "id": "1-45",
   "semana": 45,
   "bimestre": 4,
   "titulo": "Garfo de peão e de dama",
   "icone": "🍴",
   "ilustra": "garfo",
   "objetivo": "Reconhecer garfos feitos pelo peão e pela dama.",
   "atividade": "Quem acha o garfo? Em cada posição do tabuleiro grande, a turma procura a peça que ataca duas.",
   "abertura": "Não é só o cavalo que faz garfo!",
   "teoria": [
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "Não é só o cavalo que faz garfo. O **peão** também faz!",
     "pose": "apresentando",
     "ilustra": "garfo"
    },
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "O peão branco avança e ataca dois cavalos pretos de uma vez!",
     "animacao": [
      "d4d5"
     ]
    },
    {
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "texto": "Faça o garfo com o peão branco!",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d5",
      "acerto": "Garfo de peão!"
     }
    },
    {
     "fen": "4k3/8/8/8/7b/8/8/3Q2K1 w - - 0 1",
     "texto": "A **dama** também faz garfos, porque anda para todo lado.",
     "animacao": [
      "d1a4"
     ]
    },
    {
     "fen": "4k3/8/8/8/7b/8/8/3Q2K1 w - - 0 1",
     "texto": "Faça o garfo com a dama branca: xeque e ataque ao bispo!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1a4",
      "acerto": "Garfo de dama!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Resumo: toda peça pode fazer garfo. Procure sempre duas peças na mira!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Garfos",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7k/8/3r1b2/8/4P3/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o peão branco",
      "solucao": [
       "e4e5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Quantas peças pretas o peão branco ataca?",
      "opcoes": [
       "1",
       "2"
      ],
      "correta": 1,
      "fen": "7k/8/2n1n3/3P4/8/8/8/7K b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quais peças podem fazer garfo?",
      "opcoes": [
       "Todas as peças",
       "Só o cavalo"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "7k/8/8/n1r5/8/1P6/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o peão branco",
      "solucao": [
       "b3b4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/8/1n6/8/8/8/8/4Q2K w - - 0 1",
     "pergunta": "Faça o garfo com a dama branca",
     "solucao": [
      "e1e6"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que a dama branca está atacando?",
     "opcoes": [
      "O rei e o bispo pretos",
      "Só a torre preta"
     ],
     "correta": 0,
     "fen": "4k3/8/8/8/Q6b/8/8/6K1 b - - 0 1"
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/2n1n3/8/3P4/8/8/7K w - - 0 1",
     "pergunta": "Faça o garfo com o peão branco",
     "solucao": [
      "d4d5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O garfo de peão é muito bom porque…",
     "opcoes": [
      "O peão vale pouco e ataca peças que valem mais",
      "O peão anda para trás"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-46",
   "semana": 46,
   "bimestre": 4,
   "titulo": "A cravada",
   "icone": "📌",
   "ilustra": "alfinete",
   "objetivo": "Reconhecer a peça cravada (presa na frente do rei) e atacá-la.",
   "atividade": "Alfinete: uma criança \"cravada\" não pode sair da frente do \"rei\" enquanto o \"bispo\" mira.",
   "abertura": "Tem peça que quer andar, mas está presa com um alfinete!",
   "teoria": [
    {
     "fen": "4k3/8/2n5/1B6/8/8/8/7K b - - 0 1",
     "texto": "Olha o cavalo preto. Ele quer andar, mas **não pode**!",
     "pose": "apresentando",
     "ilustra": "alfinete"
    },
    {
     "fen": "4k3/8/2n5/1B6/8/8/8/7K b - - 0 1",
     "texto": "Se o cavalo sair, o bispo branco ataca o rei preto. O cavalo está **cravado**, preso com um alfinete!",
     "setas": [
      {
       "de": "b5",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "4k3/8/2n5/1B6/8/8/8/7K b - - 0 1",
     "texto": "Peça cravada fica fácil de atacar.",
     "pose": "pensativo"
    },
    {
     "fen": "4k3/8/2n5/1B6/3P4/8/8/7K w - - 0 1",
     "texto": "Ataque o cavalo preto cravado: avance o peão branco até ==d5==.",
     "pose": "curioso",
     "interativo": {
      "lance": "d4d5",
      "acerto": "Ele não pode fugir!"
     }
    },
    {
     "fen": "4k3/8/8/4b3/8/8/8/4R2K b - - 0 1",
     "texto": "A torre também crava, em linha reta.",
     "setas": [
      {
       "de": "e1",
       "para": "e8",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: peça cravada está presa. Ataque ela!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Cravada",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "O cavalo preto pode se mexer?",
      "opcoes": [
       "Sim",
       "Não, ele está cravado"
      ],
      "correta": 1,
      "fen": "4k3/8/2n5/1B6/8/8/8/7K b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/2n5/8/8/8/8/5B1K w - - 0 1",
      "pergunta": "Crave o cavalo preto com o bispo branco",
      "solucao": [
       "f1b5"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Qual peça preta está cravada?",
      "opcoes": [
       "O bispo preto",
       "O rei preto"
      ],
      "correta": 0,
      "fen": "4k3/8/8/4b3/8/8/8/4R2K b - - 0 1"
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5n2/8/6P1/2B5/8/8/7K w - - 0 1",
      "pergunta": "Ataque o cavalo preto cravado com o peão branco",
      "solucao": [
       "g5g6"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Uma peça cravada…",
      "opcoes": [
       "Está presa: se sair, o rei fica em xeque",
       "Pode andar normalmente"
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "4k3/8/8/4b3/8/8/8/R6K w - - 0 1",
     "pergunta": "Crave o bispo preto com a torre branca",
     "solucao": [
      "a1e1"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O cavalo preto está cravado?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 0,
     "fen": "6k1/5n2/8/8/2B5/8/8/7K b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "O cavalo preto está cravado?",
     "opcoes": [
      "Sim",
      "Não"
     ],
     "correta": 1,
     "fen": "6k1/8/5n2/8/2B5/8/8/7K b - - 0 1"
    },
    {
     "tipo": "multipla",
     "pergunta": "Qual peça NÃO consegue cravar?",
     "opcoes": [
      "Cavalo",
      "Bispo",
      "Torre"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-47",
   "semana": 47,
   "bimestre": 4,
   "titulo": "Olho de águia",
   "icone": "🦅",
   "ilustra": "aguia",
   "objetivo": "Criar o hábito de olhar o tabuleiro antes de jogar: ameaças e peças soltas.",
   "atividade": "Antes de cada lance nas partidas da turma, a dupla diz em voz baixa as 3 perguntas.",
   "abertura": "Antes de jogar, faça como a águia: olhe tudo lá de cima!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Antes de jogar, faça como a **águia**: olhe o tabuleiro inteiro!",
     "pose": "apresentando",
     "ilustra": "aguia"
    },
    {
     "fen": "inicial",
     "texto": "Três perguntas mágicas: ele está me atacando? Tem peça de graça? Meu lance deixa alguma peça sozinha?",
     "pose": "gesto-tres",
     "ilustra": "tres"
    },
    {
     "fen": "6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "O adversário deixou a dama sozinha! Olho de águia!",
     "pose": "surpreso",
     "setas": [
      {
       "de": "d1",
       "para": "d5",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w - - 0 1",
     "texto": "Capture a dama preta com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "d1d5",
      "acerto": "Olho de águia! Ganhou a dama."
     }
    },
    {
     "fen": "6k1/5ppp/1n6/8/2B5/8/5PPP/3R2K1 w - - 0 1",
     "texto": "E não esqueça das suas peças: o bispo branco está atacado!",
     "pose": "atencao",
     "setas": [
      {
       "de": "b6",
       "para": "c4",
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: olhe tudo antes de jogar. Sempre!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Olho de águia",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/1r6/8/2N5/5PPP/6K1 w - - 0 1",
      "pergunta": "Capture a torre preta",
      "solucao": [
       "c3b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/4q3/8/8/1B4PP/7K w - - 0 1",
      "pergunta": "Capture a dama preta",
      "solucao": [
       "b2e5"
      ]
     },
     {
      "tipo": "casa",
      "fen": "6k1/5ppp/1n6/8/2B5/8/5PPP/3R2K1 w - - 0 1",
      "pergunta": "Toque na peça branca que está atacada",
      "resposta": [
       "c4"
      ]
     },
     {
      "tipo": "multipla",
      "pergunta": "Antes de jogar, eu devo…",
      "opcoes": [
       "Olhar o tabuleiro inteiro",
       "Jogar bem rápido"
      ],
      "correta": 0
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/3b4/8/5PPP/3Q2K1 w - - 0 1",
      "pergunta": "Capture o bispo preto",
      "solucao": [
       "d1d4"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "6k1/5ppp/8/4q3/8/5N2/5PPP/6K1 w - - 0 1",
     "pergunta": "Capture a dama preta",
     "solucao": [
      "f3e5"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quais são as perguntas mágicas?",
     "opcoes": [
      "Ele me ataca? Tem peça de graça? Deixo alguma peça sozinha?",
      "Qual a cor? Qual o nome? Qual a idade?"
     ],
     "correta": 0
    },
    {
     "tipo": "casa",
     "fen": "6k1/5ppp/1b6/8/3N4/8/5PPP/4R1K1 w - - 0 1",
     "pergunta": "Toque na peça branca que está atacada",
     "resposta": [
      "d4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "6k1/1n3ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1",
     "pergunta": "Capture o cavalo preto",
     "solucao": [
      "b1b7"
     ]
    }
   ]
  },
  {
   "id": "1-48",
   "semana": 48,
   "bimestre": 4,
   "titulo": "Rei e dama contra rei",
   "icone": "👑",
   "ilustra": "coroa",
   "objetivo": "Dar mate com rei e dama: fechar a caixa, trazer o rei e não afogar.",
   "atividade": "Treino em duplas: rei e dama contra rei, começando do meio; trocam quando sair o mate.",
   "abertura": "Com rei e dama, dá para dar mate sempre. Vamos aprender!",
   "teoria": [
    {
     "fen": "8/8/8/4k3/8/8/3K4/7Q w - - 0 1",
     "texto": "Com rei e dama contra o rei sozinho, dá para dar mate sempre!",
     "pose": "apresentando",
     "ilustra": "coroa"
    },
    {
     "fen": "8/8/4k3/7Q/8/8/3K4/8 w - - 0 1",
     "texto": "Primeiro, a dama prende o rei numa **caixa**: ele não passa da fileira 5.",
     "destaques": [
      {
       "casas": [
        "a5",
        "b5",
        "c5",
        "d5",
        "e5",
        "f5",
        "g5"
       ],
       "cor": "vermelho"
      }
     ]
    },
    {
     "fen": "8/8/4k3/7Q/8/8/3K4/8 w - - 0 1",
     "texto": "Depois a dama aperta a caixa e o rei vem ajudar. No fim: mate do beijo ou do corredor!",
     "pose": "gesto-aponta"
    },
    {
     "fen": "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",
     "texto": "Sua vez: dê xeque-mate com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "g1g7",
      "acerto": "Mate! Rei e dama trabalhando juntos."
     }
    },
    {
     "fen": "k7/8/2K5/8/8/8/8/1Q6 w - - 0 1",
     "texto": "Cuidado com o afogamento: deixe sempre uma casinha para o rei, até o mate.",
     "pose": "atencao",
     "destaques": [
      {
       "casas": [
        "a7"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "Resumo: caixa, rei ajudando e mate sem afogar!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rei e dama",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "1k6/8/1K6/8/8/8/4Q3/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "e2e8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "k7/8/2K5/8/8/8/8/1Q6 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "b1b7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/5K2/8/8/8/Q7/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a2f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/6K1/5Q2/7k w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "f2g2"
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
      "fen": "k7/8/1QK5/8/8/8/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "g1g8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/1K6/7Q/1k6 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "h2b2"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Com rei e dama, cuidado para não dar…",
     "opcoes": [
      "Afogamento",
      "Xeque"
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
     "fen": "k7/1Q6/2K5/8/8/8/8/8 b - - 0 1"
    }
   ]
  },
  {
   "id": "1-49",
   "semana": 49,
   "bimestre": 4,
   "titulo": "Rei e torre contra rei",
   "icone": "🚂",
   "ilustra": "trem",
   "objetivo": "Dar mate com rei e torre: reis de frente e torre na beirada.",
   "atividade": "Treino em duplas: rei e torre contra rei; o professor confere os reis \"de frente\".",
   "abertura": "Com rei e torre também dá mate, mas a torre precisa da ajuda do rei.",
   "teoria": [
    {
     "fen": "4k3/8/4K3/8/8/8/8/7R w - - 0 1",
     "texto": "Com rei e torre também dá mate! Mas a torre precisa da ajuda do rei.",
     "pose": "apresentando",
     "ilustra": "trem"
    },
    {
     "fen": "4k3/8/4K3/8/8/8/8/7R w - - 0 1",
     "texto": "O segredo: os reis ficam **de frente** um para o outro, e a torre dá xeque na beirada.",
     "destaques": [
      {
       "casas": [
        "e6",
        "e8"
       ],
       "cor": "amarelo"
      }
     ],
     "animacao": [
      "h1h8"
     ]
    },
    {
     "fen": "2k5/8/2K5/8/8/8/8/R7 w - - 0 1",
     "texto": "Sua vez: dê xeque-mate com a torre branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "a1a8",
      "acerto": "Mate! Reis de frente e torre na beirada."
     }
    },
    {
     "fen": "3k4/8/4K3/8/8/8/8/7R w - - 0 1",
     "texto": "Se os reis não estão de frente, o rei preto foge pelo lado. Paciência!",
     "pose": "pensativo"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: reis de frente e torre na beirada!",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Rei e torre",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "6k1/8/6K1/8/8/8/8/1R6 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b1b8"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "7R/8/8/8/8/1K6/8/1k6 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "h8h1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/R7/8/8/8/5K1k/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "a7h7"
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
      "fen": "4k2R/8/4K3/8/8/8/8/8 b - - 0 1"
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
      "explicacao": "Os reis não estão de frente: o rei preto foge.",
      "fen": "4k2R/8/8/4K3/8/8/8/8 b - - 0 1"
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "8/R7/8/8/8/3K4/8/3k4 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "a7a1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/8/1K6/8/8/8/8/7R w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "h1h8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "No mate com rei e torre, os reis ficam…",
     "opcoes": [
      "De frente um para o outro",
      "Bem longe"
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
     "fen": "k7/8/K7/8/8/8/8/1R6 b - - 0 1"
    }
   ]
  },
  {
   "id": "1-50",
   "semana": 50,
   "bimestre": 4,
   "titulo": "Boas maneiras no xadrez",
   "icone": "🤝",
   "ilustra": "aperto",
   "objetivo": "Conhecer as regras de conduta: cumprimentar, \"toquei, mexi\", silêncio e respeito.",
   "atividade": "Partidas \"oficiais\" com aperto de mão, silêncio e o professor como árbitro.",
   "abertura": "Xadrez é jogo de campeões, e campeão tem boas maneiras!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Xadrez é um jogo de **respeito**! Hoje vamos aprender as boas maneiras.",
     "pose": "apresentando",
     "ilustra": "aperto"
    },
    {
     "fen": "inicial",
     "texto": "Antes e depois da partida, **aperte a mão** do adversário.",
     "ilustra": "aperto"
    },
    {
     "fen": "inicial",
     "texto": "Regra do **toquei, mexi**: tocou numa peça sua, tem que jogar com ela.",
     "pose": "atencao",
     "ilustra": "mao"
    },
    {
     "fen": "inicial",
     "texto": "Para só arrumar uma peça na casa, diga antes: \"**ajeito**\".",
     "ilustra": "mao"
    },
    {
     "fen": "inicial",
     "texto": "Silêncio durante o jogo: o cérebro do amigo está trabalhando!",
     "ilustra": "silencio"
    },
    {
     "fen": "inicial",
     "texto": "Ganhou? Comemore sem zoar. Perdeu? Tudo bem: quem perde aprende!",
     "pose": "aprovando",
     "ilustra": "trofeu"
    }
   ],
   "exercicios": {
    "instrucao": "Boas maneiras",
    "itens": [
     {
      "tipo": "multipla",
      "pergunta": "Quando a partida começa, a gente…",
      "opcoes": [
       "Aperta a mão do adversário",
       "Vira de costas"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Toquei na minha torre. E agora?",
      "opcoes": [
       "Tenho que jogar com a torre",
       "Posso jogar outra peça"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Durante a partida, a gente fala…",
      "opcoes": [
       "Bem baixinho, ou nada",
       "Bem alto"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Perdi a partida. O que eu faço?",
      "opcoes": [
       "Aperto a mão e aprendo",
       "Jogo as peças no chão"
      ],
      "correta": 0
     },
     {
      "tipo": "multipla",
      "pergunta": "Para arrumar uma peça sem jogar com ela, eu digo…",
      "opcoes": [
       "\"Ajeito\"",
       "\"Pronto\""
      ],
      "correta": 0
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "multipla",
     "pergunta": "Ganhei a partida. Como eu comemoro?",
     "opcoes": [
      "Sem zoar o colega",
      "Zoando bastante"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Toquei numa peça do adversário que posso capturar. E agora?",
     "opcoes": [
      "Tenho que capturar ela",
      "Posso fazer outra coisa"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "Quando a partida acaba, a gente…",
     "opcoes": [
      "Aperta a mão",
      "Sai correndo"
     ],
     "correta": 0
    },
    {
     "tipo": "multipla",
     "pergunta": "O que é \"toquei, mexi\"?",
     "opcoes": [
      "Tocou na peça, tem que jogar com ela",
      "Pode tocar em todas as peças"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-51",
   "semana": 51,
   "bimestre": 4,
   "titulo": "Revisão do ano",
   "icone": "🧠",
   "ilustra": "estrela",
   "objetivo": "Revisar o ano todo: peças, xeque, mates e boas maneiras.",
   "atividade": "Quiz em equipes com o tabuleiro grande; cada equipe responde na sua vez.",
   "abertura": "Quanta coisa a gente aprendeu! Vamos lembrar tudo?",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Quanta coisa a gente aprendeu este ano! Vamos lembrar?",
     "pose": "apresentando",
     "ilustra": "estrela"
    },
    {
     "fen": "inicial",
     "texto": "As peças: torre, cavalo, bispo, dama, rei e peões.",
     "destaques": [
      {
       "casas": [
        "a1",
        "b1",
        "c1",
        "d1",
        "e1",
        "f1",
        "g1",
        "h1"
       ],
       "cor": "amarelo"
      }
     ]
    },
    {
     "fen": "4r2k/8/8/8/8/8/8/4K3 w - - 0 1",
     "texto": "Xeque: o rei atacado. Fugir, tapar ou capturar!",
     "setas": [
      {
       "de": "e8",
       "para": "e1",
       "cor": "vermelho"
      }
     ],
     "ilustra": "perigo"
    },
    {
     "fen": "R6k/8/6K1/8/8/8/8/8 b - - 0 1",
     "texto": "Xeque-mate: o xeque sem saída. Fim de jogo!",
     "ilustra": "trofeu"
    },
    {
     "fen": "inicial",
     "texto": "E, claro: boas maneiras e olho de águia. Bora para o quiz!",
     "pose": "comemorando",
     "ilustra": "aguia"
    }
   ],
   "exercicios": {
    "instrucao": "Quiz do ano",
    "itens": [
     {
      "tipo": "casa",
      "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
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
      "fen": "1k6/8/8/8/3B4/8/7K/8 w - - 0 1",
      "pergunta": "Toque numa casa onde o bispo branco pode ir",
      "resposta": [
       "e3",
       "f2",
       "g1",
       "e5",
       "f6",
       "g7",
       "h8",
       "c3",
       "b2",
       "a1",
       "c5",
       "b6",
       "a7"
      ],
      "origem": "d4"
     },
     {
      "tipo": "autoral",
      "fen": "8/4P3/7k/8/8/8/8/K7 w - - 0 1",
      "pergunta": "Promova o peão branco a dama",
      "solucao": [
       "e7e8q"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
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
      "correta": 2,
      "fen": "k7/8/1Q6/8/8/8/8/2K5 b - - 0 1"
     },
     {
      "tipo": "multipla",
      "pergunta": "Quanto vale a dama?",
      "opcoes": [
       "3",
       "5",
       "9"
      ],
      "correta": 2
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "k7/8/3p1q2/8/4N3/8/8/7K w - - 0 1",
     "pergunta": "Capture a dama preta",
     "solucao": [
      "e4f6"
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
     "tipo": "casa",
     "fen": "7k/8/1b6/8/3N4/8/8/7K w - - 0 1",
     "pergunta": "Toque na peça branca que está atacada",
     "resposta": [
      "d4"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "Quais são os três jeitos de sair do xeque?",
     "opcoes": [
      "Fugir, tapar e capturar",
      "Pular, correr e gritar"
     ],
     "correta": 0
    }
   ]
  },
  {
   "id": "1-52",
   "semana": 52,
   "bimestre": 4,
   "titulo": "Festa de encerramento",
   "icone": "🎉",
   "ilustra": "festa",
   "objetivo": "Celebrar o ano: torneio da turma, desafios do campeão e entrega dos certificados.",
   "atividade": "Torneio de encerramento (lance no sistema), pódio no projetor e certificado para todos.",
   "abertura": "Parabéns! Você terminou o 1º ano de xadrez!",
   "teoria": [
    {
     "fen": "inicial",
     "texto": "Parabéns, turma! Vocês terminaram o **1º ano de xadrez**!",
     "pose": "comemorando",
     "ilustra": "festa"
    },
    {
     "fen": "inicial",
     "texto": "Agora vocês sabem mexer todas as peças, dar xeque e dar xeque-mate.",
     "pose": "aprovando",
     "ilustra": "estrela"
    },
    {
     "fen": "8/8/6k1/1R6/R7/8/8/2K5 w - - 0 1",
     "texto": "Sabem até a escadinha!",
     "animacao": [
      "a4a6",
      "g6g7",
      "b5b7",
      "g7g8",
      "a6a8"
     ],
     "ilustra": "escada"
    },
    {
     "fen": "inicial",
     "texto": "Hoje tem **torneio de encerramento** e desafios do campeão!",
     "pose": "vibrando",
     "ilustra": "trofeu"
    },
    {
     "fen": "inicial",
     "texto": "No ano que vem tem mais aventura. Até lá, continuem jogando!",
     "pose": "joinha",
     "ilustra": "coroa"
    }
   ],
   "exercicios": {
    "instrucao": "Desafios do campeão",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "7K/8/8/8/8/1R6/R7/4k3 w - - 0 1",
      "pergunta": "Dê xeque-mate com a torre branca",
      "solucao": [
       "b3b1"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4k3/8/4K3/8/8/Q7/8/8 w - - 0 1",
      "pergunta": "Dê xeque-mate com a dama branca",
      "solucao": [
       "a3e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r3k3/8/8/1N6/8/8/8/7K w - - 0 1",
      "pergunta": "Faça o garfo com o cavalo branco",
      "solucao": [
       "b5c7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
      "pergunta": "Dê o mate do pastor com a dama branca",
      "solucao": [
       "h5f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w - - 0 1",
      "pergunta": "Capture a dama preta",
      "solucao": [
       "d1d5"
      ]
     }
    ]
   },
   "avaliacao": [
    {
     "tipo": "autoral",
     "fen": "7k/8/6K1/8/8/8/8/2R5 w - - 0 1",
     "pergunta": "Dê xeque-mate com a torre branca",
     "solucao": [
      "c1c8"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/8/3K4/8/8/7Q/8/8 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "h3d7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "1k6/ppp5/8/8/8/8/8/4Q1K1 w - - 0 1",
     "pergunta": "Dê xeque-mate com a dama branca",
     "solucao": [
      "e1e8"
     ]
    },
    {
     "tipo": "multipla",
     "pergunta": "O que você mais gostou de aprender?",
     "opcoes": [
      "Os mates",
      "As peças",
      "Os garfos",
      "Tudo!"
     ],
     "correta": 3,
     "explicacao": "Toda resposta vale: parabéns pelo ano!"
    }
   ]
  }
 ]
};
