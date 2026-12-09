// Gerado por ferramentas/gera-aulas.js 4 — não edite à mão.
window.AULAS = window.AULAS || {};
window.AULAS['4'] = {
 "serie": "4",
 "nome": "4º ano",
 "idade": "9 e 10 anos",
 "descricao": "Aula 1 de revisão geral para os alunos novos. O ano dos finais: mates básicos, peão passado, quadrado e promoção no 1º bimestre; oposição, casas-chave e zugzwang no 2º; finais de peões e rei ativo no 3º; peças contra peões e afogamento no 4º. Cada aula: uns 20 minutos de teoria e o resto partidas.",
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
     "fen": "1k6/8/8/8/3R4/8/7K/5B2 w - - 0 1",
     "texto": "A torre branca anda reto e o bispo branco anda na diagonal, quantas casas quiser.",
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
       "de": "f1",
       "para": "a6",
       "cor": "verde"
      },
      {
       "de": "f1",
       "para": "h3",
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "1k6/8/8/8/4N3/8/7K/8 w - - 0 1",
     "texto": "O cavalo branco anda em L e pode pular as outras peças.",
     "destaques": [
      {
       "casas": [
        "c3",
        "c5",
        "d2",
        "d6",
        "f2",
        "f6",
        "g3",
        "g5"
       ],
       "cor": "verde"
      }
     ]
    },
    {
     "fen": "inicial",
     "texto": "O peão anda para a frente e captura na diagonal. Quando chega ao fim do tabuleiro, **vira outra peça**: a promoção!",
     "pose": "atencao"
    },
    {
     "fen": "k7/8/2K5/8/8/1Q6/8/8 w - - 0 1",
     "texto": "Xeque-mate: o rei está atacado e não tem como escapar. Sua vez: dê o mate com a dama branca!",
     "pose": "curioso",
     "interativo": {
      "lance": "b3b7",
      "acerto": "Xeque-mate!"
     }
    },
    {
     "fen": "k7/8/2K5/1Q6/8/8/8/8 b - - 0 1",
     "texto": "Cuidado: o rei preto não está em xeque, mas não tem nenhum lance. Isso é **afogamento**, e é empate!",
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
     "fen": "inicial",
     "texto": "Neste ano a gente aprende a **ganhar os finais**: transformar um peão em dama e dar mate sem afogar.",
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
      "pergunta": "Jogue o único lance que empata",
      "solucao": [
       "g4f3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/8/8/7P/8/8/7K w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "h4h5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "5k2/8/8/6K1/2p5/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que empata",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "g5g6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/7K/4p3/8/8/8/2k5 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
     "solucao": [
      "h6g5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/4K3/p7/8/8/4k3/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "d4c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/5k2/8/8/4KP2/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "e4f5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/5k2/8/8/5PK1/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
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
      "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "b2c3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/kP6/3K4/8/8/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "d5c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "5k2/8/4K3/6P1/8/8/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que vence",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "b4b5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6p1/8/8/2K5/8/6k1 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "e5e6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/7K/3p4/8/7k/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "d3d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6k1/8/5K2/6P1/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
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
      "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "g3f4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2k5/8/8/1P1K4/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "c4c5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/5k2/8/8/4K1P1/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que vence",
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
     "texto": "Agora as brancas defendem. O rei branco precisa ficar **na frente** do peão preto.",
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
     "texto": "E usar a **oposição**: quando o rei preto avança, o rei branco fica frente a frente com ele.",
     "pose": "pensativo"
    },
    {
     "fen": "8/8/8/3pk3/8/3K4/8/8 w - - 0 1",
     "texto": "Sua vez: pegue a oposição com o rei branco e segure o empate!",
     "pose": "curioso",
     "interativo": {
      "lance": "d3e3",
      "acerto": "Muralha!"
     }
    },
    {
     "fen": "inicial",
     "texto": "Se o rei branco for empurrado até a última fileira, a oposição ainda salva: o rei preto não consegue passar sem afogar ou perder o peão.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: quem defende fica **na frente** do peão e pega a **oposição** sempre que o rei dele chegar perto.",
     "pose": "aprovando"
    }
   ],
   "exercicios": {
    "instrucao": "Defenda",
    "itens": [
     {
      "tipo": "autoral",
      "fen": "8/8/8/2pk4/8/4K3/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
      "solucao": [
       "e3d3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/2pk4/8/4K3/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
      "solucao": [
       "e4d4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/6pk/8/6K1/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que empata",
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
     "pergunta": "Jogue o único lance que empata",
     "solucao": [
      "e3f3"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/8/4kp2/8/3K4 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
     "solucao": [
      "d1e1"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/3pk3/8/3K4/8/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que empata",
      "solucao": [
       "d4c3"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "6k1/8/8/8/8/8/5K1p/8 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que empata",
     "solucao": [
      "c2b2"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/K7/P7/k7/8/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "a6b6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "7k/8/8/8/4K3/7p/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "e6e7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "1k6/8/1PK5/8/8/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "f6f7"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "2k5/8/1KP5/8/8/8/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que vence",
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
     "texto": "O rei branco está na **6ª fileira**, na frente do peão. Esta posição **vence sempre**!",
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
     "fen": "3k4/8/3K4/8/3P4/8/8/8 w - - 0 1",
     "texto": "Com as brancas jogando, o rei vai para o lado do rei preto e abre caminho para o peão.",
     "pose": "pensativo"
    },
    {
     "fen": "3k4/8/3K4/8/3P4/8/8/8 b - - 0 1",
     "texto": "Com as pretas jogando, elas cedem uma casa e o rei branco avança. Vence do mesmo jeito!",
     "pose": "pensativo",
     "animacao": [
      "d8e8",
      "d6c7"
     ]
    },
    {
     "fen": "1k6/8/2K5/1P6/8/8/8/8 w - - 0 1",
     "texto": "Sua vez: leve o rei branco para a 6ª fileira, na frente do peão!",
     "pose": "curioso",
     "interativo": {
      "lance": "c6b6",
      "acerto": "Posição que vence sempre!"
     }
    },
    {
     "fen": "inicial",
     "texto": "A exceção é o **peão de torre**: aí o rei preto fica no canto e empata.",
     "pose": "atencao"
    },
    {
     "fen": "inicial",
     "texto": "Resumo: rei na 6ª fileira, na frente do peão (que não seja de torre)? **Vitória garantida!**",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "g6f6"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "2k5/8/1P1K4/8/8/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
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
      "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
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
     "pergunta": "Jogue o único lance que vence",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "b4c5"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/4kp2/8/3K4/8/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
      "solucao": [
       "d4e4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "4K3/8/8/8/3k4/7P/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "e8f7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/7k/8/8/6PK/8/8 w - - 0 1",
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "h3h4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/3k4/8/4p3/2K5 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "d4d5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "3k4/1K6/7p/8/8/8/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
     "solucao": [
      "b7c6"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/6k1/8/7K/6P1/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "h4g4"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/8/3kp3/8/4K3/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "h3g4"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/8/8/8/8/5kp1/8/4K3 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
      "pergunta": "Jogue o único lance que vence",
      "solucao": [
       "g6g7"
      ]
     },
     {
      "tipo": "autoral",
      "fen": "8/2K5/7p/8/8/8/8/3k4 w - - 0 1",
      "pergunta": "Jogue o único lance que empata",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "d4e5"
     ]
    },
    {
     "tipo": "autoral",
     "fen": "8/8/8/2pk4/8/2K5/8/8 w - - 0 1",
     "pergunta": "Jogue o único lance que empata",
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
     "pergunta": "Jogue o único lance que vence",
     "solucao": [
      "d6d7"
     ]
    }
   ]
  }
 ]
};
