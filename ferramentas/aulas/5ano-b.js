// 5º ano, 3º e 4º bimestres (aulas 17 a 32): estrutura de peões e o plano da partida.
'use strict';
const { F, depoisDe, raios, setasPara, passo, cor, mc, casa, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const M1 = 'Dê xeque-mate em 1 lance';

// ================================================================ 3º BIMESTRE: estrutura de peões
{
  const I = F('Kg1 Pa2 Pb2 Pd4 Pf2 Pg2 Ph2 kg8 pa7 pb7 pc7 pf7 pg7 ph7');
  aula({ titulo: 'Ilhas de peões', icone: '🏝️', ilustra: 'mapa',
    objetivo: 'Contar as ilhas de peões (grupos separados por colunas vazias) e entender que menos ilhas é melhor.',
    atividade: 'Partidas em que, a cada troca de peões, os dois jogadores contam as suas ilhas. No fim, quem tiver menos ilhas explica por quê.',
    abertura: 'Os seus peões vivem em ilhas. Quanto menos ilhas, mais fortes eles ficam!',
    teoria: [
      passo(I, 'Uma **ilha de peões** é um grupo de peões em colunas vizinhas, separado dos outros por colunas sem peão seu.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(I, 'As brancas têm **3 ilhas**: a e b; d sozinho; f, g e h.', { destaques: cor(['a2', 'b2', 'f2', 'g2', 'h2'], 'verde') }),
      passo(I, 'As pretas têm só **2 ilhas**: a, b e c; f, g e h.', { pose: 'pensativo', destaques: cor(['a7', 'b7', 'c7', 'f7', 'g7', 'h7'], 'azul') }),
      passo(ini, 'Peões da mesma ilha protegem uns aos outros. Ilhas demais deixam peões **sozinhos** e fracos.', { pose: 'atencao' }),
      passo(ini, 'Resumo: conte as ilhas. **Menos ilhas** costuma ser melhor!', { pose: 'aprovando' })
    ],
    exercicios: ex('Ilhas', [
      mc('Quantas ilhas de peões as brancas têm?', ['2', '3', '4'], 0, null, { fen: F('Kg1 Pa2 Pb2 Pc2 Pf2 Pg2 Ph2 kg8 pa7 pg7') }),
      mc('Quantas ilhas de peões as brancas têm?', ['3', '2', '4'], 0, null, { fen: F('Kg1 Pa2 Pc2 Pd3 Pg2 Ph2 kg8 pa7 pg7') }),
      mc('Quantas ilhas de peões as pretas têm?', ['4', '3', '2'], 0, null, { fen: F('Kg1 Pa2 Ph2 kg8 pa7 pc7 pe6 pf7 ph7') }),
      mc('Quem está melhor na estrutura de peões?', ['As pretas: menos ilhas', 'As brancas'], 0, null, { fen: F('Kg1 Pa2 Pc2 Pe3 Pg2 kg8 pa7 pb7 pf7 pg7') }),
      mc('Por que menos ilhas é melhor?', ['Os peões se protegem mais', 'Porque andam mais rápido'], 0)
    ]),
    avaliacao: [
      mc('Quantas ilhas de peões as brancas têm?', ['1', '2', '3'], 0, null, { fen: F('Kg1 Pa3 Pb2 Pc2 Pd3 kg8 ph7') }),
      mc('O que separa uma ilha da outra?', ['Uma coluna sem peão seu', 'Uma fileira vazia'], 0),
      mc('Quantas ilhas de peões as brancas têm?', ['4', '3', '5'], 0, null, { fen: F('Kg1 Pa2 Pc3 Pe4 Pg2 kg8 pa7 ph7') }),
      mc('Uma ilha com um peão só é…', ['Um peão isolado', 'Um peão passado sempre'], 0)
    ] });
}
{
  const D = F('Kg1 Pa2 Pb2 Pc2 Pc3 Pf2 Pg2 Ph2 kg8 pa7 pb7 pd6 pf7 pg7 ph7');
  const NI = depoisDe(['e2e4', 'e7e5', 'b1c3', 'f8b4', 'g1f3', 'd7d6', 'a2a3']), NI2 = depoisDe(['b4c3', 'b2c3'], NI), FIN = F('Kd3 Pc2 Pc3 Pg2 ke6 pb7 pg7');
  aula({ titulo: 'Peões dobrados', icone: '👥', ilustra: 'tres',
    objetivo: 'Reconhecer os peões dobrados (dois peões da mesma cor na mesma coluna) e saber por que costumam ser fracos.',
    atividade: 'Partidas em que cada jogador evita dobrar os próprios peões. Se acontecer, a dupla discute se a troca valeu a pena (abriu coluna? ganhou o par de bispos?).',
    abertura: 'Dois peões na mesma coluna: um atrapalha o outro!',
    teoria: [
      passo(D, 'Os peões brancos de c2 e c3 estão na **mesma coluna**: são **peões dobrados**.', { pose: 'apresentando', ilustra: 'tres', destaques: cor(['c2', 'c3'], 'vermelho') }),
      passo(D, 'Problema 1: o peão de trás fica **bloqueado** pelo da frente. O de c2 não anda enquanto o de c3 estiver ali. Problema 2: um não protege o outro, porque o peão só protege na **diagonal**.', { pose: 'pensativo', destaques: [...cor(['c2'], 'vermelho'), ...cor(['b4', 'd4'], 'azul')] }),
      passo(NI, 'Como eles aparecem? Depois de uma **captura** feita por um peão. Aqui o bispo preto captura o cavalo em c3, e o peão branco de b2 retoma: agora as brancas têm dois peões na coluna c.', { animacao: ['b4c3', 'b2c3'] }),
      passo(NI2, 'Mas nem sempre é ruim! Em troca, a coluna **b** ficou semiaberta para uma torre branca, e as brancas ganharam o **par de bispos**: as pretas trocaram o bispo das casas escuras.', { pose: 'atencao', destaques: [...cor(['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], 'verde'), ...cor(['c1', 'f1'], 'amarelo')] }),
      passo(FIN, 'No **final** a fraqueza aparece de verdade: aqui as brancas têm um peão a mais, mas os dois peões da coluna c andam juntos devagar e o peão preto de b7 segura os dois. Ganhar fica muito mais difícil.', { destaques: [...cor(['c2', 'c3'], 'amarelo'), ...cor(['b7'], 'azul')] }),
      passo(ini, 'Resumo: peões dobrados ficam bloqueados e não se protegem, e no final valem quase como um só. Evite capturar de um jeito que dobre os seus peões, a não ser que ganhe algo em troca: uma coluna aberta, o par de bispos ou um ataque.', { pose: 'aprovando' })
    ],
    exercicios: ex('Dobrados', [
      casa(F('Kg1 Pa2 Pb2 Pf2 Pf3 Ph2 kg8 pa7 pb7 pf7 pg7 ph7'), 'Toque num peão branco dobrado', ['f2', 'f3']),
      casa(F('Kg1 Pa2 Pd3 Pd4 Pg2 Ph2 kg8 pa7 pc6 pg7 ph7'), 'Toque num peão branco dobrado', ['d3', 'd4']),
      mc('Peões dobrados são…', ['Dois peões da mesma cor na mesma coluna', 'Dois peões lado a lado'], 0),
      mc('Por que os peões dobrados costumam ser fracos?', ['Um bloqueia o outro e eles não se protegem', 'Porque valem menos pontos'], 0),
      casa(F('Kg1 Pa2 Pb2 Pg2 Ph2 kg8 pa7 pb7 pe6 pe5 ph7'), 'Toque num peão preto dobrado', ['e5', 'e6'])
    ]),
    avaliacao: [
      mc('Como aparecem os peões dobrados?', ['Quando um peão captura e vai para a coluna de outro peão seu', 'Quando um peão anda duas casas'], 0),
      casa(F('Kg1 Pb2 Pb3 Pf2 Pg2 kg8 pa7 pf7 pg7'), 'Toque num peão branco dobrado', ['b2', 'b3']),
      mc('Aceitar peões dobrados pode valer a pena quando…', ['A captura abre uma coluna para a torre', 'Nunca'], 0),
      mc('Quantos peões brancos estão dobrados?', ['2', '0', '3'], 0, null, { fen: F('Kg1 Pa2 Pg2 Pg3 Ph2 kg8 pa7 pg7 ph7') })
    ] });
}
{
  const IS = F('Kg1 Rd1 Pa2 Pb2 Pd4 Pf2 Pg2 Ph2 kg8 rd8 nf6 pa7 pb7 pe6 pf7 pg7 ph7');
  aula({ titulo: 'O peão isolado', icone: '🧍', ilustra: 'alvo',
    objetivo: 'Reconhecer o peão isolado (sem peões seus nas colunas vizinhas), atacá-lo e bloqueá-lo na casa da frente.',
    atividade: 'Partidas em que, se aparecer um peão isolado, o adversário ganha um ponto se conseguir bloqueá-lo com uma peça.',
    abertura: 'Um peão sem amigos do lado: ninguém pode protegê-lo com peão!',
    teoria: [
      passo(IS, 'O peão branco de d4 não tem peões brancos nas colunas c e e: é um **peão isolado**.', { pose: 'apresentando', ilustra: 'alvo', destaques: cor(['d4'], 'vermelho') }),
      passo(IS, 'Ele só pode ser defendido por **peças**, e as peças ficam presas defendendo.', { pose: 'pensativo', setas: [verm('d8', 'd4')] }),
      passo(IS, 'A casa da frente dele, d5, é ótima para as pretas: ali uma peça preta **bloqueia** o peão e ninguém a expulsa com peão.', { pose: 'atencao', destaques: cor(['d5'], 'verde') }),
      passo(ini, 'Mas o peão isolado também tem vantagens: dá espaço e abre colunas para as peças de quem o tem.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: contra o peão isolado, **bloqueie** a casa da frente e **ataque** com as peças.', { pose: 'aprovando' })
    ],
    exercicios: ex('Isolado', [
      casa(F('Kg1 Pa2 Pb2 Pe3 Pg2 Ph2 kg8 pa7 pb7 pf7 pg7 ph7'), 'Toque no peão branco isolado', ['e3']),
      casa(F('Kg1 Pa3 Pc3 Pd4 Pg2 Ph2 kg8 pa7 pb7 pc6 pf7 pg7 ph7'), 'Toque no peão branco isolado', ['a3']),
      casa(F('Kg1 Pa2 Pb2 Pd4 Pf2 Pg2 kg8 pa7 pb7 pe6 pf7 pg7'), 'Toque na casa onde uma peça preta bloqueia o peão branco isolado', ['d5']),
      mc('O peão isolado só pode ser defendido por…', ['Peças', 'Peões'], 0),
      mc('Contra o peão isolado, um bom plano é…', ['Bloquear a casa da frente e atacá-lo', 'Trocar todas as peças sem pensar'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Pa2 Pb2 Pc3 Pf2 Pg2 kg8 pa7 pc7 pd6 pf7 pg7'), 'Toque no peão preto isolado', ['a7']),
      mc('Qual peça é ótima para bloquear um peão isolado?', ['O cavalo', 'O rei, sempre'], 0),
      mc('Uma vantagem do peão isolado é…', ['Dar espaço e colunas abertas para as peças', 'Ser impossível de capturar'], 0),
      casa(F('Kg1 Pb2 Pc3 Pe4 Pg2 Ph2 kg8 pa7 pb7 pd6 pg7 ph7'), 'Toque no peão branco isolado', ['e4'])
    ] });
}
{
  const AT = F('Kg1 Nf3 Pc4 Pe4 Pf2 Pg2 Ph2 kg8 nf6 pc5 pd6 pe5 pf7 pg7 ph7');
  aula({ titulo: 'Peão atrasado e casa fraca', icone: '🐢', ilustra: 'escorregador',
    objetivo: 'Reconhecer o peão atrasado (que ficou para trás dos vizinhos e não pode avançar com segurança) e a casa fraca na frente dele.',
    atividade: 'Partidas com a "caça à casa fraca": quem encontrar uma casa fraca do adversário e colocar uma peça nela ganha um ponto.',
    abertura: 'Um peão que ficou para trás deixa um buraco na frente dele. Esse buraco é uma casa fraca!',
    teoria: [
      passo(AT, 'O peão preto de d6 ficou **atrasado**: os vizinhos c5 e e5 já avançaram e não podem mais protegê-lo.', { pose: 'apresentando', ilustra: 'escorregador', destaques: cor(['d6'], 'vermelho') }),
      passo(AT, 'Se ele avançar para d5, os peões brancos de c4 e e4 o capturam. Então ele fica preso.', { pose: 'pensativo', destaques: cor(['d5'], 'amarelo') }),
      passo(AT, 'E a casa d5 vira uma **casa fraca** das pretas: um lugar perfeito para o cavalo branco.', { pose: 'atencao', destaques: cor(['d5'], 'verde') }),
      passo(ini, 'Casa fraca é a casa que os peões do adversário **não conseguem mais defender**.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: ache o peão atrasado, ocupe a casa fraca na frente dele e ataque o peão.', { pose: 'aprovando' })
    ],
    exercicios: ex('Atrasado', [
      casa(F('Kg1 Pc4 Pe4 Pg2 kg8 pc5 pd6 pe5 pg7'), 'Toque no peão preto atrasado', ['d6']),
      casa(F('Kh1 Pc4 Pe4 Pg2 kg8 pc5 pd6 pe5 pg7'), 'Toque na casa fraca das pretas, na frente do peão atrasado', ['d5']),
      mc('O peão atrasado é fraco porque…', ['Os vizinhos já avançaram e não o protegem', 'Ele está na última fileira'], 0),
      mc('O que é uma casa fraca?', ['Uma casa que os peões do adversário não conseguem mais defender', 'Uma casa clara'], 0),
      mc('Qual peça adora uma casa fraca do adversário?', ['O cavalo', 'O rei'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Pb4 Pc3 Pd4 Pg2 kg8 pb5 pc6 pd5 pg7'), 'Toque no peão branco atrasado', ['c3']),
      mc('O peão atrasado pode avançar com segurança?', ['Não: seria capturado', 'Sim, sempre'], 0),
      mc('Casa fraca e posto avançado são…', ['A mesma ideia vista dos dois lados', 'Coisas sem relação'], 0),
      mc('Para atacar um peão atrasado, as torres usam…', ['A coluna semiaberta dele', 'A diagonal'], 0)
    ] });
}
{
  const CD = F('Kg1 Pd4 Pe5 Pf2 Pg2 kg8 pc7 pd5 pe6 pf7 pg7');
  const CDB = F('Kg1 Pd4 Pe5 Pf2 Pg2 kg8 pc7 pd5 pe6 pf7 pg7', 'b'), CDC = depoisDe(['c7c5'], CDB);
  aula({ titulo: 'Cadeia de peões: ataque a base', icone: '⛓️', ilustra: 'escada',
    objetivo: 'Reconhecer uma cadeia de peões (peões em diagonal que se protegem) e saber que o ponto fraco é a base.',
    atividade: 'Partidas que começam de uma posição com cadeias de peões travadas. Cada jogador tenta atacar a base da cadeia do adversário com um peão.',
    abertura: 'Peões em escadinha protegem uns aos outros. Mas toda escada tem um pé!',
    teoria: [
      passo(CD, 'Os peões brancos de d4 e e5 formam uma **cadeia**: estão na diagonal, e o de trás protege o da frente. As pretas têm a cadeia delas também: d5 e e6.', { pose: 'apresentando', ilustra: 'escada', destaques: [...cor(['d4', 'e5'], 'verde'), ...cor(['d5', 'e6'], 'azul')] }),
      passo(CD, 'O peão de trás, d4, é a **base** da cadeia: ele protege o de e5, mas **ninguém** protege ele. A base é o elo mais fraco.', { pose: 'pensativo', destaques: cor(['d4'], 'vermelho') }),
      passo(CDB, 'Por isso, a ideia das pretas é atacar a base com outro peão: c7 vai a c5!', { pose: 'atencao', animacao: ['c7c5'] }),
      passo(CDC, 'Agora o peão preto de c5 ataca d4. Se a base cair (ou tiver de capturar em c5), o peão de e5 perde quem o protegia e fica sozinho.', { setas: [verm('c5', 'd4')], destaques: cor(['e5'], 'amarelo') }),
      passo(CD, 'As brancas fazem o mesmo com a cadeia preta: a base dela é o peão de e6. O peão de f avança, f4 e depois f5, para atacar essa base.', { setas: [{ de: 'f2', para: 'f4', cor: 'verde' }], destaques: cor(['e6'], 'vermelho') }),
      passo(CD, 'A cadeia também diz **onde atacar**: ela "aponta" para um lado. A cadeia branca (d4, e5) aponta para o lado do rei preto: é ali que as brancas atacam, com f4 e f5 e as peças. As pretas atacam do outro lado, com c5 e b5.', { destaques: [...cor(['f6', 'g7', 'h7'], 'amarelo'), ...cor(['c5', 'b5'], 'azul')] }),
      passo(ini, 'Resumo: numa cadeia de peões, o de trás é a **base**, e ninguém protege a base. Ataque a base com um peão, e ataque do lado para onde a sua cadeia aponta.', { pose: 'aprovando' })
    ],
    exercicios: ex('Cadeias', [
      casa(F('Kg1 Pd4 Pe5 Pg2 kg8 pd5 pe6 pg7'), 'Toque na base da cadeia de peões brancos', ['d4']),
      casa(F('Kh1 Pd4 Pe5 Pg2 kg8 pd5 pe6 pg7'), 'Toque na base da cadeia de peões pretos', ['e6']),
      mc('Qual peão da cadeia não é protegido por outro peão?', ['A base', 'O da frente'], 0),
      mc('Como as pretas atacam a base d4 da cadeia branca?', ['Com o peão de c: c5', 'Com o rei'], 0, null, { fen: F('Kg1 Pd4 Pe5 Pg2 kg8 pc7 pd5 pe6 pg7') }),
      casa(F('Kg1 Pb2 Pc3 Pd4 Ph2 kg8 pc4 pd5 ph7'), 'Toque na base da cadeia de peões brancos', ['b2'])
    ]),
    avaliacao: [
      mc('Cadeia de peões é…', ['Peões em diagonal que se protegem', 'Peões na mesma coluna'], 0),
      casa(F('Kg1 Pe4 Pf5 Ph2 kg8 pd6 pe5 ph7'), 'Toque na base da cadeia de peões pretos', ['d6']),
      mc('Atacar a base da cadeia é bom porque…', ['A base não tem peão que a proteja', 'Ela vale mais pontos'], 0),
      mc('Peões brancos em d4 e e5: a base é…', ['d4', 'e5'], 0)
    ] });
}
{
  const PP = F('Kg1 Rd1 Pd5 Pf2 Pg2 Ph2 kg8 nf6 pf7 pg7 ph7');
  aula({ titulo: 'O peão passado no meio-jogo', icone: '🛑', ilustra: 'muro',
    objetivo: 'Empurrar o próprio peão passado com o apoio das peças, e bloquear o do adversário com uma peça na casa da frente.',
    atividade: 'Partidas em que um lado começa com um peão passado no centro. O outro lado ganha um ponto se bloqueá-lo com um cavalo.',
    abertura: 'Peão passado no meio-jogo: ou ele anda, ou alguém o bloqueia!',
    teoria: [
      passo(PP, 'O peão branco de d5 é passado e tem a torre branca **atrás**, empurrando.', { pose: 'apresentando', ilustra: 'muro', destaques: cor(['d5'], 'verde') }),
      passo(PP, 'A melhor defesa das pretas é **bloquear**: pôr uma peça na casa da frente, d6.', { pose: 'pensativo', destaques: cor(['d6'], 'amarelo') }),
      passo(PP, 'O cavalo é o melhor bloqueador: de d6, ele ainda ataca várias casas.', { setas: [{ de: 'f6', para: 'e8', cor: 'azul' }] }),
      passo(ini, 'Regra de ouro: **peão passado precisa ser empurrado**; peão passado do adversário precisa ser **bloqueado**.', { pose: 'atencao' }),
      passo(ini, 'Resumo: empurre o seu passado com as peças atrás dele; bloqueie o dele na casa da frente.', { pose: 'aprovando' })
    ],
    exercicios: ex('Passado no meio-jogo', [
      casa(F('Kg1 Re1 Pe5 Pg2 kg8 nd7 pg7'), 'Toque na casa onde as pretas bloqueiam o peão passado branco', ['e6']),
      casa(F('Kg1 Rc1 Pc4 Pg2 kg8 nf6 pg7'), 'Toque na casa onde as pretas bloqueiam o peão passado branco', ['c5']),
      mc('Qual peça bloqueia melhor um peão passado?', ['O cavalo', 'A dama'], 0),
      mc('Onde fica a torre que empurra o peão passado?', ['Atrás dele', 'Na frente dele'], 0),
      mc('Peão passado do adversário avançando: o que fazer?', ['Bloquear na casa da frente', 'Deixar correr'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Rf1 Pf4 Pg2 kg8 nd6 pg7'), 'Toque na casa onde as pretas bloqueiam o peão passado branco', ['f5']),
      mc('"Peão passado precisa ser…"', ['Empurrado', 'Esquecido'], 0),
      mc('Um peão passado bloqueado por um cavalo fica…', ['Parado', 'Mais rápido'], 0),
      mc('Por que a dama é um bloqueador ruim?', ['Ela vale muito e pode ser expulsa por peças menores', 'Porque não anda para a frente'], 0)
    ] });
}
{
  aula({ titulo: 'Caça às fraquezas', icone: '🔍', ilustra: 'lupa',
    objetivo: 'Encontrar as fraquezas de peões do adversário (dobrados, isolados, atrasados, casas fracas) e montar um plano contra elas.',
    atividade: 'Caça em equipes no tabuleiro grande: cada equipe lista as fraquezas das duas cores. Depois, partidas.',
    abertura: 'Toda posição tem uma fraqueza escondida. Vamos caçar!',
    teoria: [
      passo(ini, '**Caça às fraquezas**: peões dobrados, isolados, atrasados e casas fracas.', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(ini, 'Depois de achar a fraqueza: **ataque-a** com as peças, ou **ocupe** a casa fraca.', { pose: 'pensativo' }),
      passo(F('Kg1 Rd1 Pa2 Pb2 Pf2 Pg2 Ph2 kg8 rc8 pa7 pb7 pd6 pf7 pg7 ph7'), 'O peão preto de d6 é isolado. A torre branca já o mira pela coluna d!', { pose: 'atencao', setas: [verm('d1', 'd6')] }),
      passo(ini, 'Resumo: ache a fraqueza do adversário e jogue contra ela. E cuide das suas!', { pose: 'aprovando' })
    ],
    exercicios: ex('Caça', [
      casa(F('Kg1 Pa2 Pb2 Pf2 Pg2 kg8 pa7 pc7 pc6 pf7 pg7'), 'Toque num peão preto dobrado', ['c6', 'c7']),
      casa(F('Kg1 Pa2 Pc2 Pd3 Pg2 kg8 pa7 pb7 pe6 pg7'), 'Toque no peão preto isolado', ['e6']),
      casa(F('Kg1 Pb4 Pd4 Pg2 kg8 pb5 pc6 pd5 pg7'), 'Toque no peão preto atrasado', ['c6']),
      mc('Quantas ilhas de peões as pretas têm?', ['3', '2', '4'], 0, null, { fen: F('Kg1 Pa2 Pg2 kg8 pa7 pc6 pd5 pg7 ph7') }),
      casa(F('Kg1 Pd4 Pe5 Pg2 kg8 pd5 pe6 pg7'), 'Toque na base da cadeia de peões brancos', ['d4'])
    ]),
    avaliacao: [
      casa(F('Kg1 Pa2 Pb2 Pe4 Pg2 Ph2 kg8 pa7 pb7 ph7'), 'Toque no peão branco isolado', ['e4']),
      casa(F('Kg1 Pc4 Pe4 Pg2 kg8 pc5 pd6 pe5 pg7'), 'Toque na casa fraca das pretas', ['d5']),
      mc('Achou a fraqueza do adversário. E agora?', ['Atacar com as peças ou ocupar a casa fraca', 'Ignorar'], 0),
      mc('Qual estrutura é melhor?', ['Peões unidos, sem ilhas sobrando', 'Muitos peões isolados'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 3º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar ilhas de peões, dobrados, isolados, atrasados, cadeias e peão passado, e jogar o torneio do bimestre.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço), com relógio e anotação. No fim, cada aluno aponta uma fraqueza de peões da sua partida.',
    abertura: 'Revisão rápida e depois: torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: **ilhas**, **peões dobrados**, **isolados**, **atrasados**, **cadeias** e **peão passado**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Os peões não voltam para trás: cada lance de peão muda a posição para sempre. Pense antes!', { pose: 'atencao' }),
      passo(ini, 'Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      mc('Quantas ilhas de peões as brancas têm?', ['2', '3'], 0, null, { fen: F('Kg1 Pa2 Pb2 Pf2 Pg2 kg8 pa7 ph7') }),
      casa(F('Kg1 Pa2 Ph2 Ph3 kg8 pa7 pg7'), 'Toque num peão branco dobrado', ['h2', 'h3']),
      casa(F('Kg1 Pa2 Pc3 Pe3 Pf2 kg8 pa7 pg7'), 'Toque no peão branco isolado', ['a2', 'c3']),
      casa(F('Kg1 Pc3 Pd4 Pg2 kg8 pc6 pd5 pg7'), 'Toque na base da cadeia de peões brancos', ['c3']),
      mc('O peão passado do adversário deve ser…', ['Bloqueado', 'Ignorado'], 0)
    ]),
    avaliacao: [
      mc('Peão atrasado deixa na frente dele…', ['Uma casa fraca', 'Uma coluna aberta'], 0),
      mc('Peões dobrados ficam…', ['Na mesma coluna', 'Na mesma fileira'], 0),
      mc('Uma ilha com um peão só tem…', ['Um peão isolado', 'Um peão dobrado'], 0),
      mc('Peões podem voltar para trás?', ['Não', 'Sim'], 0)
    ] });
}

// ================================================================ 4º BIMESTRE: o plano e a partida inteira
{
  const PL = F('Kg1 Qd2 Rc1 Rf1 Nd4 Pa2 Pb2 Pe3 Pf2 Pg2 Ph2 kg8 qd6 rb8 rf8 nf6 bd7 pa7 pc6 pd5 pf7 pg7 ph7');
  const PL2 = F('Kg1 Qd2 Rc1 Rc2 Nd4 Pa2 Pb3 Pe3 Pf2 Pg2 Ph2 kg8 qd6 rb8 rf8 nf6 bd7 pa7 pc6 pd5 pf7 pg7 ph7');
  aula({ titulo: 'Como fazer um plano', icone: '🗺️', ilustra: 'mapa',
    objetivo: 'Montar um plano simples quando não há tática: ver a ameaça do adversário, achar a fraqueza dele, melhorar a pior peça.',
    atividade: 'Partidas com "pausa do plano": no 10º lance, cada jogador escreve o seu plano em uma frase e confere no fim se seguiu.',
    abertura: 'Quem joga sem plano anda em círculos. Vamos aprender a montar um!',
    teoria: [
      passo(PL, 'Quando não há tática no tabuleiro, a gente faz um **plano**. Um bom plano começa com três perguntas. Vamos respondê-las nesta posição, com as brancas para jogar.', { pose: 'apresentando', ilustra: 'mapa' }),
      passo(PL, 'Pergunta 1: **o que o adversário quer?** A torre preta de b8 ataca o peão branco de b2. Se as brancas não fizerem nada, ela captura.', { pose: 'pensativo', setas: [verm('b8', 'b2')], destaques: cor(['b2'], 'vermelho') }),
      passo(PL, 'Pergunta 2: **onde ele é fraco?** O peão preto de c6 não tem nenhum peão vizinho para protegê-lo e fica na coluna c, onde a torre branca já está. É um **alvo**.', { pose: 'pensativo', setas: raios(PL, 'c1', 'verde').filter(x => x.para[0] === 'c'), destaques: cor(['c6'], 'vermelho') }),
      passo(PL, 'Pergunta 3: **qual é a minha pior peça?** A torre branca de f1 não faz nada, presa atrás do peão de f2.', { pose: 'pensativo', destaques: cor(['f1'], 'vermelho') }),
      passo(PL2, 'Com as respostas, o plano aparece: defender o b2 (com b3), levar a torre de f1 para a coluna c e **dobrar as torres** contra o c6. Aqui está o plano feito.', { pose: 'atencao', destaques: [...cor(['b3', 'c1', 'c2'], 'verde'), ...cor(['c6'], 'vermelho')] }),
      passo(PL2, 'Repare: as peças brancas trabalham **juntas** contra o mesmo alvo. As duas torres e o cavalo miram c6. Um plano é isso: um objetivo, e as peças indo até ele, um lance por vez.', { setas: [{ de: 'd4', para: 'c6', cor: 'amarelo' }], destaques: cor(['c1', 'c2'], 'amarelo') }),
      passo(ini, 'E a cada lance do adversário, faça de novo a primeira pergunta: **o que ele quer agora?** Se ele criar uma ameaça, o plano espera: primeiro a defesa.', { pose: 'atencao' }),
      passo(ini, 'Resumo: as três perguntas são **o que ele quer**, **onde ele é fraco** e **qual é a minha pior peça**. Com as respostas, escolha um objetivo e leve as peças até ele, juntas.', { pose: 'aprovando' })
    ],
    exercicios: ex('Plano', [
      mc('Qual é a primeira pergunta antes de jogar?', ['O que o adversário quer?', 'Qual é a peça mais bonita?'], 0),
      mc('O peão preto de d6 está isolado. Um bom plano para as brancas é…', ['Atacá-lo com as torres pela coluna d', 'Avançar o peão h sem motivo'], 0, null, { fen: F('Kg1 Rd1 Re1 Pa2 Pb2 Pf2 Pg2 Ph2 kg8 rc8 re8 pa7 pb7 pd6 pf7 pg7 ph7') }),
      mc('Sem tática, o que fazer?', ['Melhorar a pior peça', 'Mexer o rei para lá e para cá'], 0),
      mc('Um bom plano usa as peças…', ['Juntas, na mesma direção', 'Cada uma para um lado'], 0),
      mc('O rei preto está no centro e as colunas estão abertas. Plano das brancas?', ['Abrir linhas e atacar o rei', 'Trocar todas as peças'], 0)
    ]),
    avaliacao: [
      mc('Plano bom é…', ['Um objetivo de cada vez, com todas as peças', 'Mudar de ideia a cada lance'], 0),
      mc('Antes de seguir o seu plano, você confere…', ['Se o adversário tem alguma ameaça', 'Quantos minutos faltam para o recreio'], 0),
      mc('Uma fraqueza do adversário pode ser…', ['Um peão isolado ou uma casa fraca', 'Uma peça bem colocada'], 0),
      mc('Qual destas NÃO é uma pergunta do plano?', ['Qual é a cor da minha camiseta?', 'Qual é a minha pior peça?'], 0)
    ] });
}
{
  const AR = F('Kg1 Qh5 Bd3 Pf2 Pg2 Ph2 kg8 rf8 pf7 pg7 pa7');
  aula({ titulo: 'Quando atacar o rei', icone: '⚔️', ilustra: 'raio',
    objetivo: 'Saber quando um ataque ao rei tem chance: rei no centro, poucas peças defendendo, muitas peças suas perto.',
    atividade: 'Partidas em que, antes de começar um ataque, o aluno conta as peças que atacam e as que defendem o rei adversário.',
    abertura: 'Atacar o rei é emocionante. Mas quando é a hora certa?',
    teoria: [
      passo(ini, 'Antes de atacar o rei, **conte**: quantas peças minhas estão perto do rei dele? E quantas defendem?', { pose: 'apresentando', ilustra: 'raio' }),
      passo(AR, 'Aqui a dama e o bispo brancos miram h7, e nenhuma peça preta defende essa casa.', { pose: 'pensativo', setas: [verm('h5', 'h7'), verm('d3', 'h7')] }),
      passo(AR, 'Sua vez: dê o xeque-mate!', { pose: 'curioso', interativo: { lance: 'h5h7', acerto: 'Xeque-mate!' } }),
      passo(ini, 'Sinais de ataque: rei **no centro**, rei sem peões na frente, ou **mais atacantes que defensores**.', { pose: 'atencao' }),
      passo(ini, 'Resumo: ataque quando tiver mais peças perto do rei dele. Sem isso, melhore as peças primeiro!', { pose: 'aprovando' })
    ],
    exercicios: ex('Atacar?', [
      lance(F('Kg1 Re1 Pf2 Pg2 Ph2 kg8 pf7 pg7 ph7 qb2'), M1, ['e1e8']),
      mc('Quando o ataque ao rei tem mais chance?', ['Quando há mais atacantes que defensores', 'Sempre, logo no começo'], 0),
      mc('O rei preto ainda está no centro, sem roque. Isso é…', ['Um sinal para atacar', 'Bom para as pretas'], 0),
      lance(F('Kg1 Rd1 Pf2 Pg2 Ph2 kg8 pf7 pg7 ph7 qb2'), M1, ['d1d8']),
      mc('Atacar com uma peça só costuma…', ['Não funcionar: o ataque precisa de várias peças', 'Dar mate sempre'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 Qf6 Bh6 Pf2 Pg2 Ph2 kg8 ra8 pf7 ph7'), M1, ['f6g7']),
      mc('Os peões na frente do rei foram embora. O rei ficou…', ['Mais exposto ao ataque', 'Mais seguro'], 0),
      mc('Antes de atacar, você conta…', ['Atacantes e defensores perto do rei', 'Os peões do outro lado'], 0),
      mc('Sem peças suficientes para atacar, o melhor é…', ['Trazer mais peças antes', 'Atacar mesmo assim'], 0)
    ] });
}
{
  const TR1 = F('Kg1 Rd1 Pa2 Pb2 Pf2 Pg2 Ph2 kg8 rd8 pa7 pf7 pg7 ph7'), TR2 = F('Kg1 Qh5 Bd3 Pf2 Pg2 Ph2 kg8 qd8 rf8 pf7 pg7 pa7');
  const TR3 = F('Kg1 Be2 Pc4 Pd5 Pe4 Pf2 Pg2 Ph2 kg8 bc8 pc5 pd6 pe5 pf7 pg7 ph7'), TR4 = F('Kg1 Nf3 Nc3 Pc4 Pd5 Pe4 Pf2 Pg2 Ph2 kg8 nd7 nb8 pc5 pd6 pe5 pf7 pg7 ph7');
  aula({ titulo: 'Trocar ou não trocar?', icone: '🔄', ilustra: 'balanca',
    objetivo: 'Decidir as trocas: quem tem vantagem de material troca peças; quem ataca evita trocar; troque a sua peça ruim pela boa dele.',
    atividade: 'Partidas em que, antes de cada troca, o jogador diz em voz alta por que a troca é boa para ele.',
    abertura: 'Toda troca muda a partida. Vamos aprender quando trocar!',
    teoria: [
      passo(TR1, 'Trocar ou não trocar? Há regras que ajudam. **Regra 1**: com **material a mais**, troque **peças**. Aqui as brancas têm um peão a mais: trocando as torres, sobra um final de reis e peões em que esse peão decide.', { pose: 'apresentando', ilustra: 'balanca', setas: [{ de: 'd1', para: 'd8', cor: 'amarelo' }] }),
      passo(TR1, 'Mas não troque os **peões**: são eles que viram dama no final. Com vantagem, troque peças; com desvantagem, tente trocar peões e procure um empate.', { pose: 'pensativo', destaques: cor(['a2', 'b2'], 'verde') }),
      passo(TR2, '**Regra 2**: quem está **atacando** evita trocas. Aqui a dama e o bispo brancos miram h7, perto do rei preto. Trocar a dama branca acabaria com o ataque. Já quem defende gosta de trocar as peças que atacam.', { pose: 'atencao', setas: [verm('h5', 'h7'), verm('d3', 'h7')] }),
      passo(TR3, '**Regra 3**: troque a sua **peça ruim** pela **peça boa** do adversário. O bispo branco de e2 está preso atrás dos peões em casas claras, enquanto o bispo preto de c8 está livre. Levar o bispo a g4 para trocá-lo é uma ótima ideia.', { destaques: [...cor(['e2'], 'vermelho'), ...cor(['c8'], 'verde'), ...cor(['g4'], 'amarelo')] }),
      passo(TR4, '**Regra 4**: quem tem **menos espaço** gosta de trocar. As pretas estão apertadas, com os cavalos se atrapalhando atrás dos peões. Cada troca abre espaço para as peças que sobram respirarem.', { destaques: cor(['d7', 'b8'], 'vermelho') }),
      passo(ini, 'Resumo: antes de trocar, pergunte **quem fica melhor depois da troca**. Com vantagem, troque peças e guarde os peões; atacando, não troque; troque a sua peça ruim pela boa dele; apertado, troque para respirar.', { pose: 'aprovando' })
    ],
    exercicios: ex('Trocas', [
      mc('Você tem uma torre a mais. Trocar as damas é…', ['Bom: a vantagem fica mais clara', 'Ruim'], 0),
      mc('Você está atacando o rei dele. Ele oferece troca de damas. Você…', ['Evita a troca e mantém o ataque', 'Troca na hora'], 0),
      mc('O seu bispo é ruim e o cavalo dele está num posto avançado. Trocar os dois é…', ['Bom para você', 'Ruim para você'], 0),
      mc('Com material a menos, você prefere…', ['Evitar trocas', 'Trocar tudo'], 0),
      mc('Qual é a pergunta antes de toda troca?', ['Quem fica melhor depois da troca?', 'Qual peça é mais bonita?'], 0)
    ]),
    avaliacao: [
      mc('Defendendo contra um ataque, trocar as peças atacantes é…', ['Bom', 'Ruim'], 0),
      mc('Com um peão a mais no final, trocar as últimas peças pode…', ['Levar a um final de peões ganho', 'Sempre empatar'], 0),
      mc('Pouco espaço e peças apertadas: as trocas…', ['Ajudam a respirar', 'Pioram sempre'], 0),
      mc('Trocar sem pensar é…', ['Um erro comum', 'Sempre bom'], 0)
    ] });
}
{
  const SC = depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']);
  aula({ titulo: 'Analisando a própria partida', icone: '🧐', ilustra: 'lupa',
    objetivo: 'Rever as próprias partidas a partir da súmula: achar o momento decisivo, os erros e o que fazer diferente.',
    atividade: 'Cada aluno traz uma súmula de partida do torneio, reproduz no tabuleiro com um colega e marca os 3 momentos mais importantes.',
    abertura: 'Quem estuda as próprias partidas aprende o dobro!',
    teoria: [
      passo(ini, 'Toda partida ensina alguma coisa, principalmente as que a gente perde. Com a **súmula**, dá para reproduzir a partida lance por lance depois do jogo, com calma.', { pose: 'apresentando', ilustra: 'lupa' }),
      passo(ini, 'Vamos analisar uma partida curta: 1. e4 e5 2. Bc4 Cc6 3. Dh5 Cf6. Reproduza junto, lance por lance.', { animacao: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6'] }),
      passo(SC, 'Primeiro passo: achar o **momento decisivo**, o lance em que a partida mudou de lado. Aqui foi o último lance das pretas: o cavalo foi para f6 e ninguém defende f7, atacado pela dama e pelo bispo brancos.', { pose: 'atencao', setas: [verm('h5', 'f7'), verm('c4', 'f7')], destaques: cor(['f7'], 'vermelho') }),
      passo(SC, 'E as brancas aproveitaram: a dama captura em f7, e é xeque-mate.', { animacao: ['h5f7'] }),
      passo(SC, 'Segundo passo: para cada erro, perguntar **o que eu deixei de ver?** As pretas não olharam a ameaça do adversário. O lance certo era defender f7, por exemplo com a dama em e7 ou com o peão em g6, que ainda ataca a dama.', { pose: 'pensativo', setas: [{ de: 'd8', para: 'e7', cor: 'azul' }, { de: 'g7', para: 'g6', cor: 'azul' }] }),
      passo(SC, 'Terceiro passo: dar **nome** ao erro. Foi uma tática que você não viu? Uma ameaça dele que passou batido? Uma peça deixada sem defesa? Pouco tempo no relógio? Aqui foi uma **ameaça não vista**.', { pose: 'pensativo', destaques: cor(['f7'], 'vermelho') }),
      passo(ini, 'Quarto passo: escrever **uma lição** da partida, numa frase: "Na próxima vez, antes de jogar, eu vou olhar o que o lance dele ameaça." Com o tempo, as suas lições mostram os erros que você mais repete.', { pose: 'atencao' }),
      passo(ini, 'Resumo: reproduza a partida pela súmula, ache o momento decisivo, descubra o que deixou de ver, dê nome ao erro e anote a lição. Analise também as vitórias: o adversário pode ter errado antes de você perceber!', { pose: 'aprovando' })
    ],
    exercicios: ex('Análise', [
      mc('Para analisar uma partida, você precisa…', ['Da súmula com os lances anotados', 'Lembrar de cabeça'], 0),
      mc('O momento decisivo é…', ['Onde a partida mudou de lado', 'O primeiro lance'], 0),
      mc('Você perdeu uma peça no lance 15. O que perguntar?', ['O que eu deixei de ver?', 'De quem é a culpa?'], 0),
      mc('Quando é melhor analisar a partida?', ['Logo depois, com a partida fresca na memória', 'Nunca'], 0),
      mc('Analisar as partidas que você ganhou também é útil?', ['Sim: até vitórias têm erros', 'Não'], 0)
    ]),
    avaliacao: [
      mc('Analisar com o adversário depois da partida é…', ['Uma boa forma de aprender', 'Proibido'], 0),
      mc('No fim da análise, você escreve…', ['Uma lição para a próxima partida', 'Só o resultado'], 0),
      mc('Os erros mais comuns são…', ['Peças penduradas e ameaças não vistas', 'Lances de rei'], 0),
      mc('Para que serve a súmula depois do torneio?', ['Para estudar a partida', 'Para jogar fora'], 0)
    ] });
}
{
  const LC = F('Kg1 Rd1 Pf2 Pg2 Ph2 kg8 nd5 pf7 pg7 ph7'), LC2 = F('Kg1 Rd1 Pf2 Pg2 Ph2 kg8 nd5 pe6 pf7 pg7 ph7'), LC3 = F('Kg1 Rd1 Pf2 Pg2 Ph2 kg8 re8 nd5 pf7 pg7 ph7');
  aula({ titulo: 'Lances candidatos: pense antes de jogar', icone: '🤔', ilustra: 'quebracabeca',
    objetivo: 'Antes de jogar, listar 2 ou 3 lances candidatos e conferir cada um: xeques, capturas e ameaças, e a resposta do adversário.',
    atividade: 'Partidas com "lista de candidatos": em cada lance importante, o aluno escreve 2 candidatos antes de escolher.',
    abertura: 'Os melhores jogadores não jogam o primeiro lance que veem. Eles comparam!',
    teoria: [
      passo(ini, '**Lances candidatos** são os 2 ou 3 lances que parecem bons numa posição. Em vez de jogar o primeiro que aparece, liste os candidatos e compare.', { pose: 'apresentando', ilustra: 'quebracabeca' }),
      passo(LC, 'Por onde começar a lista? Pelos lances mais fortes: **xeques**, **capturas** e **ameaças**. Aqui não há xeque, mas há uma captura: o cavalo preto em d5 está sem defesa.', { pose: 'pensativo', setas: [{ de: 'd1', para: 'd5', cor: 'amarelo' }] }),
      passo(LC, 'Sua vez: capture o cavalo preto!', { pose: 'curioso', interativo: { lance: 'd1d5', acerto: 'Peça de graça!' } }),
      passo(LC2, 'Agora cuidado: a captura mais óbvia nem sempre é boa. Aqui o cavalo preto está **protegido** pelo peão de e6. Se a torre capturar, o peão retoma: a torre (5 pontos) sai pelo cavalo (3).', { pose: 'atencao', setas: [verm('d1', 'd5'), verm('e6', 'd5')] }),
      passo(LC3, 'E olhe também os xeques, capturas e ameaças **dele**. Aqui, se a torre branca sair de d1 para capturar o cavalo, a torre preta dá **xeque-mate** em e1: o rei branco está preso pelos próprios peões.', { pose: 'surpreso', setas: [verm('e8', 'e1')], destaques: cor(['e1'], 'vermelho') }),
      passo(LC3, 'Por isso, para cada candidato, pergunte: **qual é a melhor resposta dele?** Aqui o lance seguro é abrir uma saída para o rei, como o peão de h2 para h3. A captura pode esperar.', { pose: 'pensativo', setas: [{ de: 'h2', para: 'h3', cor: 'verde' }] }),
      passo(ini, 'Resumo: liste 2 ou 3 candidatos, começando por xeques, capturas e ameaças; para cada um, procure a melhor resposta do adversário; só então escolha. Pense antes de tocar na peça!', { pose: 'aprovando' })
    ],
    exercicios: ex('Candidatos', [
      lance(F('Kg1 Qd1 Pf2 Pg2 Ph2 kg8 bd4 pf7 pg7 ph7'), 'Capture o bispo preto', ['d1d4']),
      mc('Quais lances você olha primeiro?', ['Xeques, capturas e ameaças', 'Lances de peão na beira'], 0),
      mc('Achou um lance bom. O que fazer antes de jogar?', ['Ver a melhor resposta do adversário', 'Jogar rápido'], 0),
      lance(F('Kg1 Re1 Pf2 Pg2 Ph2 kg8 ne4 pf7 pg7 ph7'), 'Capture o cavalo preto', ['e1e4']),
      mc('Quantos candidatos você costuma comparar?', ['2 ou 3', 'Só 1'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 Bb2 Pf2 Pg2 Ph2 kg8 rh8 pf7 pg6'), 'Capture a torre preta', ['b2h8']),
      mc('Por que comparar candidatos?', ['O primeiro lance que vemos nem sempre é o melhor', 'Para gastar tempo'], 0),
      mc('Antes de jogar, você também olha…', ['As ameaças do adversário', 'A janela'], 0),
      mc('Jogar sem pensar na resposta do adversário é…', ['Um erro comum', 'O certo'], 0)
    ] });
}
{
  const CRI = F('Kg1 Rd1 Pf2 Pg2 Ph2 kg8 re8 nd5 pf7 pg7 ph7');
  aula({ titulo: 'O tempo no relógio', icone: '⏳', ilustra: 'alarme',
    objetivo: 'Distribuir o tempo do relógio: rápido na abertura conhecida, mais tempo nos momentos críticos, e nunca ficar sem tempo.',
    atividade: 'Partidas de 15 minutos com relógio. Ao fim, cada um anota quanto tempo sobrou e onde gastou mais.',
    abertura: 'Uma partida bem jogada pode ser perdida no relógio. Vamos cuidar do tempo!',
    teoria: [
      passo(ini, 'O tempo do relógio também é uma peça do jogo: quem fica sem tempo perde, mesmo com a posição ganha. Primeira regra: na **abertura**, jogue rápido os lances que você já conhece, sem gastar muito tempo.', { pose: 'apresentando', ilustra: 'alarme', animacao: ['e2e4', 'e7e5', 'g1f3', 'b8c6'] }),
      passo(CRI, 'Segunda regra: gaste tempo nos **momentos críticos**. Esta posição merece minutos: há uma captura tentadora, mas a torre preta ameaça mate na última fileira. Um lance apressado aqui perde a partida.', { pose: 'atencao', setas: [verm('e8', 'e1')], destaques: cor(['d5'], 'amarelo') }),
      passo(ini, 'Outros momentos críticos: uma **troca** que muda o tipo de final, a decisão de **atacar** o rei, ou quando o adversário faz uma **ameaça**. Nos lances simples (retomar uma peça, um lance único), jogue rápido.', { pose: 'pensativo' }),
      passo(ini, 'Com **pouco tempo**, simplifique: confira só os xeques e capturas do adversário, jogue lances seguros e, se estiver ganhando, troque peças. Uma posição simples é mais fácil de jogar rápido.', { pose: 'atencao' }),
      passo(ini, 'Nas partidas com **incremento** (como 10+5), cada lance devolve alguns segundos. Mesmo com pouco tempo, dá para continuar com calma: um lance seguro por vez.', { pose: 'pensativo' }),
      passo(ini, 'E use o tempo **do adversário**: enquanto ele pensa, você pode pensar no plano geral. Quando chegar a sua vez, sobra só conferir o lance.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: rápido no que é simples, devagar no que é importante, simples quando o tempo aperta, e nunca deixe o tempo acabar!', { pose: 'aprovando' })
    ],
    exercicios: ex('Tempo', [
      mc('Onde gastar mais tempo?', ['Nos momentos críticos', 'Nos primeiros lances conhecidos'], 0),
      mc('Faltam 30 segundos e a posição é complicada. O que fazer?', ['Jogar lances seguros e rápidos', 'Pensar 5 minutos'], 0),
      mc('Gastar metade do tempo nos 5 primeiros lances é…', ['Um erro', 'Uma boa ideia'], 0),
      mc('O adversário está com pouco tempo. Você…', ['Joga lances seguros e deixa ele decidir rápido', 'Oferece empate na hora'], 0),
      mc('Um momento crítico é…', ['Quando uma decisão muda a partida', 'Qualquer lance de peão'], 0)
    ]),
    avaliacao: [
      mc('Com o relógio, perder por tempo é…', ['Perder a partida', 'Empate sempre'], 0),
      mc('Lance óbvio (só uma recaptura possível): quanto tempo gastar?', ['Pouco', 'Muito'], 0),
      mc('Um bom hábito é…', ['Olhar o relógio de vez em quando', 'Nunca olhar o relógio'], 0),
      mc('Quem tem mais tempo no final…', ['Pode pensar com calma nos lances difíceis', 'Perde sempre'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do ano: festival de estratégia', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar o ano: regras de torneio, empates, peças bem colocadas, estrutura de peões e plano.',
    atividade: 'Festival de estratégia: estações pela sala, cada uma com uma posição e uma pergunta. As duplas passam por todas e anotam as respostas.',
    abertura: 'Festival de estratégia: tudo o que a gente aprendeu no ano!',
    teoria: [
      passo(ini, 'Neste ano: **regras de torneio**, **empates**, **peças no lugar certo**, **estrutura de peões** e **plano**.', { pose: 'apresentando', ilustra: 'festa' }),
      passo(ini, 'Torre na coluna aberta, cavalo na casa forte, bispo livre, e um plano contra a fraqueza dele!', { pose: 'pensativo' }),
      passo(ini, 'Resumo: pense antes de jogar, anote a partida e estude depois!', { pose: 'aprovando' })
    ],
    exercicios: ex('Festival', [
      casa(F('Kg1 Rf1 Pa2 Pb2 Pc2 Pg2 Ph2 kg8 rf8 pa7 pb7 pc7 pg7 ph7'), 'Toque numa casa de uma coluna aberta que nenhuma torre ocupa', ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8']),
      casa(F('Kg1 Bd3 Pc4 Pd5 Pe4 Pg2 kg8 pc5 pd6 pe5 pg7'), 'Toque no bispo branco ruim', ['d3']),
      casa(F('Kg1 Pa2 Pc2 Pd2 Pg2 kg8 pa7 pg7'), 'Toque no peão branco isolado', ['a2', 'g2']),
      mc('Xeque perpétuo é…', ['Empate', 'Vitória'], 0),
      mc('Rei e cavalo contra rei é…', ['Empate', 'Vitória do cavalo'], 0)
    ]),
    avaliacao: [
      mc('Como se anota o cavalo capturando em f7 com xeque?', ['Cxf7+', 'Cf7x'], 0),
      casa(F('Kg1 Pc4 Pe4 Pg2 kg8 pc5 pd6 pe5 pg7'), 'Toque na casa fraca das pretas', ['d5']),
      mc('Com material a mais, você…', ['Troca peças', 'Evita trocas'], 0),
      mc('A primeira pergunta do plano é…', ['O que o adversário quer?', 'Que horas são?'], 0)
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Encerrar o ano com um torneio oficial: relógio, anotação e regras de torneio.',
    atividade: 'Torneio de encerramento em 5 rodadas (sistema suíço), com relógio e anotação, e entrega dos certificados do ano.',
    abertura: 'Último dia do ano: torneio de verdade e festa!',
    teoria: [
      passo(ini, 'Último dia: **torneio de encerramento**, com relógio, anotação e as regras oficiais.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Lembre: peça tocada é peça jogada, aperte o relógio com a mesma mão e aperte a mão do adversário no fim.', { pose: 'pensativo' }),
      passo(ini, 'Parabéns pelo ano! Bom torneio!', { pose: 'comemorando' })
    ],
    exercicios: ex('Aquecimento', [
      lance(depoisDe(['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6']), M1, ['h5f7']),
      mc('Torre na 7ª fileira ataca…', ['Os peões que não andaram', 'O próprio rei'], 0),
      mc('Rei e bispo contra rei é…', ['Empate', 'Vitória do bispo'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Pa2 Pb2 Pb3 Pg2 kg8 pa7 pg7'), 'Toque num peão branco dobrado', ['b2', 'b3']),
      mc('Peça tocada…', ['Peça jogada', 'Pode trocar'], 0)
    ] });
}

module.exports = A;
