// 5º ano (10 e 11 anos): estratégia e regras de torneio. 32 aulas, 4 bimestres de 8. Base: currículo de
// referência "Xadrez do Básico ao Primeiro Torneio" (colunas abertas, peças boas e ruins, peões dobrados e
// isolados, xeque perpétuo, repetição, regra dos 50 lances, relógio e anotação).
//
// Cada aula tem 50 minutos: no máximo uns 20 minutos de teoria e o resto é partida, com a atividade
// prática da aula. A aula 1 é uma revisão geral, porque todo ano chegam alunos novos.
// Estratégia quase nunca tem um lance único: por isso os exercícios são, em geral, de tocar na casa
// (com todas as respostas boas aceitas) ou de múltipla escolha. Os xeques perpétuos foram conferidos
// por busca (as pretas não escapam dos xeques).
'use strict';
const { F, depoisDe, raios, passo, cor, mc, mcEstado, casa, casaPeca, lance } = require('./base');
const revisaoBasica = require('./revisao');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const M1 = 'Dê xeque-mate em 1 lance';
const XMA = 'Xeque, mate ou afogamento?', EST3 = ['Xeque', 'Xeque-mate', 'Empate por afogamento'];
const col = c => [1, 2, 3, 4, 5, 6, 7, 8].map(r => c + r);

// ================================================================ 1º BIMESTRE: revisão e regras de torneio
{
  const R = F('Kh1 kb8 Rd4 Bf2'), PR = F('Kh1 kh7 Pe7');
  aula({ revisaoGeral: true, titulo: 'Revisão geral: as peças e as regras', icone: '♟️', ilustra: 'festa',
    objetivo: 'Relembrar (e apresentar para quem chegou agora) o movimento das peças, o xeque-mate, o afogamento e os lances especiais.',
    atividade: 'Duplas misturadas: um aluno que já joga com um aluno novo. Partida livre, com o veterano explicando os lances especiais quando aparecerem.',
    abertura: 'Bem-vindos ao 5º ano! Este é o ano da estratégia e dos torneios, mas antes a gente relembra tudo.',
    teoria: [
      passo(ini, 'Bem-vindos ao 5º ano: o ano da **estratégia** e dos **torneios**! Antes, vamos relembrar tudo.', { pose: 'apresentando', ilustra: 'festa' }),
      ...revisaoBasica(),
      passo(ini, 'Neste ano a gente aprende a **pensar** a partida: onde pôr cada peça e qual é o plano. Resumo de hoje: cada peça tem o seu movimento, o rei nunca fica em xeque e o objetivo é o xeque-mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Relembrando', [
      casaPeca(F('Kh1 kb8 Ne5'), 'Toque numa casa onde o cavalo pode ir', 'e5'),
      mcEstado(F('Kf7 kh8 Rh1', 'b'), XMA, EST3),
      lance(F('Kb6 kb8 Qh1'), M1, ['h1h8']),
      mcEstado(F('Kf7 kh8 Qg6', 'b'), XMA, EST3),
      mc('Quais são os lances especiais?', ['Roque, en passant e promoção', 'Garfo, cravada e espeto'], 0)
    ]),
    avaliacao: [
      lance(F('Kg6 kg8 Ra1'), M1, ['a1a8']),
      mcEstado(F('Kb6 ka8 Qc8', 'b'), XMA, EST3),
      casaPeca(F('Ka1 kh8 Bd5'), 'Toque numa casa onde o bispo pode ir', 'd5'),
      mc('Afogamento é…', ['Empate', 'Vitória de quem afogou'], 0)
    ] });
}
{
  const AB1 = depoisDe(['e2e4', 'e7e5']), CAP = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'd2d4']);
  const MATE = depoisDe(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6']), AB = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5']);
  const PRO = F('Kb1 kh6 Pe7'), DOIS = F('Kg1 kg8 Nb1 Nf3');
  aula({ titulo: 'Anotação completa da partida', icone: '✍️', ilustra: 'mapa',
    objetivo: 'Anotar a partida inteira: peças, capturas, xeques, roques e promoções, na notação algébrica.',
    atividade: 'Partidas com anotação obrigatória. No fim, as duplas trocam as súmulas e conferem se dá para reproduzir a partida.',
    abertura: 'Em torneio, todo lance é escrito. Quem anota bem pode estudar as próprias partidas!',
    teoria: [
      passo(ini, 'Anotar é escrever cada lance da partida. Em torneio, todos os lances vão para a **súmula**, uma folha com o nome dos jogadores e duas colunas: brancas e pretas. Para isso, cada casa tem um nome: a **letra da coluna** e o **número da fileira**.', { pose: 'apresentando', ilustra: 'mapa', destaques: cor(['e4', 'd5'], 'amarelo') }),
      passo(ini, 'Cada peça tem uma letra: **R** rei, **D** dama, **T** torre, **B** bispo, **C** cavalo. O **peão** não tem letra: para ele, escreve-se só a casa.', { destaques: [...cor(['e1', 'e8'], 'amarelo'), ...cor(['d1', 'd8'], 'verde'), ...cor(['a1', 'h1', 'a8', 'h8'], 'azul')] }),
      passo(ini, 'O lance do peão é a casa onde ele chega. O peão branco foi para e4: escreve-se **e4**. O peão preto respondeu indo para e5: **e5**.', { animacao: ['e2e4', 'e7e5'] }),
      passo(AB1, 'Para as outras peças: a **letra** e a **casa de chegada**. O cavalo branco foi para f3: **Cf3**. O cavalo preto foi para c6: **Cc6**. Na súmula, isso fica: **1. e4 e5 2. Cf3 Cc6**.', { animacao: ['g1f3', 'b8c6'] }),
      passo(CAP, 'A **captura** usa um **x**. O peão preto de e5 capturou em d4: como o peão não tem letra, escreve-se a coluna de onde ele saiu, **exd4**. Depois o cavalo branco capturou em d4: **Cxd4**.', { animacao: ['e5d4', 'f3d4'] }),
      passo(MATE, 'O **xeque** ganha um **+** no fim do lance, como **Bb5+**. O **xeque-mate** ganha um **#**: aqui a dama branca captura em f7 e é mate, **Dxf7#**.', { pose: 'atencao', animacao: ['h5f7'] }),
      passo(AB, 'O roque tem um símbolo só dele: o **roque pequeno** é **O-O** e o **roque grande** é **O-O-O**. Aqui as brancas fizeram O-O.', { animacao: ['e1g1'] }),
      passo(PRO, 'Na **promoção**, escreve-se a casa e a letra da peça nova. O peão branco chega a e8 e vira dama: **e8=D**.', { animacao: ['e7e8q'] }),
      passo(DOIS, 'Quando **duas peças iguais** podem ir para a mesma casa, diga de onde saiu a que jogou. Os dois cavalos brancos alcançam d2: se for o de b1, escreve-se **Cbd2**; se for o de f3, **Cfd2**.', { setas: [{ de: 'b1', para: 'd2', cor: 'verde' }, { de: 'f3', para: 'd2', cor: 'verde' }], destaques: cor(['d2'], 'amarelo') }),
      passo(ini, 'Resumo: peão é só a casa; as outras peças, letra mais casa; **x** captura, **+** xeque, **#** mate, **O-O** e **O-O-O** os roques. Anote **depois** de jogar, lance por lance, e com a súmula você reproduz a partida para estudar.', { pose: 'aprovando' })
    ],
    exercicios: ex('Anotação', [
      mc('Como se anota o cavalo branco capturando o peão preto de e5?', ['Cxe5', 'Ce5x', 'xe5'], 0, null, { fen: F('Kh1 Nf3 Pd4 kg8 nc6 pe5') }),
      mc('O que quer dizer Bb5+?', ['O bispo vai para b5 e dá xeque', 'O bispo captura em b5'], 0),
      mc('Como se anota o roque pequeno?', ['O-O', 'O-O-O', 'R-g1'], 0),
      mc('O peão de d7 chega a d8 e vira dama. Como se anota?', ['d8=D', 'Dd8', 'd8+'], 0),
      mc('Qual símbolo indica xeque-mate?', ['#', '+', 'x'], 0)
    ]),
    avaliacao: [
      mc('Como se anota a dama indo para h5?', ['Dh5', 'Rh5', 'Qh5'], 0),
      mc('Lance "exd5": o que aconteceu?', ['O peão de e capturou em d5', 'O rei foi para d5'], 0),
      mc('Como se anota o roque grande?', ['O-O-O', 'O-O', 'R-c1'], 0),
      mc('Por que anotar a partida?', ['Para estudar a partida depois e resolver dúvidas', 'Para jogar mais rápido'], 0)
    ] });
}
{
  const MAT = F('Kd4 Ne3 kf6'), MAT2 = F('Kd4 Ne3 kf6 rd8');
  aula({ titulo: 'O relógio de xadrez', icone: '⏱️', ilustra: 'alarme',
    objetivo: 'Usar o relógio de xadrez: apertar com a mesma mão que jogou, controlar o tempo e saber o que acontece quando ele acaba.',
    atividade: 'Partidas com relógio (10 minutos para cada um). Regra da aula: apertar o relógio sempre com a mão que mexeu a peça.',
    abertura: 'Em torneio, cada jogador tem um tempo. Vamos aprender a usar o relógio!',
    teoria: [
      passo(ini, 'Em torneio, cada jogador tem um **tempo** para a partida inteira, marcado pelo **relógio de xadrez**. Ele tem dois mostradores, um para cada jogador, e só corre o tempo de **quem tem a vez**.', { pose: 'apresentando', ilustra: 'alarme' }),
      passo(ini, 'Quem joga de pretas liga o relógio, e o tempo das brancas começa a correr. A partir daí: você faz o lance, **solta a peça** e **aperta o relógio com a mesma mão** que jogou. Só então o tempo do adversário corre.', { pose: 'pensativo', animacao: ['e2e4'] }),
      passo(ini, 'O ritmo é escrito assim: **"10 minutos"** quer dizer 10 minutos para cada um na partida toda. **"15+10"** quer dizer 15 minutos e mais **10 segundos de bônus** a cada lance feito: é o **incremento**, que ajuda quem está apertado.', { pose: 'atencao' }),
      passo(ini, 'Os nomes dos ritmos: **bullet**, com 1 ou 2 minutos; **blitz**, de 3 a 5; **rápido**, de 10 a 60; e **clássico**, com mais de uma hora para cada um. Nas aulas, o mais comum é rápido ou blitz.', { pose: 'pensativo' }),
      passo(MAT, 'Quando o tempo de alguém acaba, ele **perde**, mas só se o adversário ainda puder dar mate. Aqui as pretas só têm o rei: se o tempo das brancas acabar, a partida é **empate**, porque um rei sozinho nunca dá mate.', { pose: 'atencao', destaques: cor(['f6'], 'azul') }),
      passo(MAT2, 'Já aqui as pretas têm uma torre, que dá mate com a ajuda do rei. Se o tempo das brancas acabar nesta posição, as brancas **perdem**, mesmo tendo uma peça a mais.', { destaques: cor(['d8'], 'vermelho') }),
      passo(ini, 'Usar bem o tempo: jogue rápido o que você **já conhece** (a abertura), pense mais nos **momentos importantes** (uma tática, uma troca, um ataque) e nunca deixe sobrar pouco tempo para o final, onde cada lance conta.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: o relógio marca o tempo de quem tem a vez; jogue, solte a peça e aperte com a mesma mão; tempo esgotado perde, a não ser que o adversário não possa dar mate.', { pose: 'aprovando' })
    ],
    exercicios: ex('Relógio', [
      mc('Com qual mão você aperta o relógio?', ['A mesma que mexeu a peça', 'Qualquer uma'], 0),
      mc('O seu tempo acabou e o adversário tem dama e rei. Resultado?', ['Você perde', 'Empate'], 0),
      mc('O seu tempo acabou e o adversário só tem o rei. Resultado?', ['Empate: ele não tem como dar mate', 'Você perde'], 0),
      mc('Quando o relógio do adversário corre?', ['Depois que você joga e aperta', 'O tempo todo'], 0),
      mc('Qual é a melhor forma de usar o tempo?', ['Guardar tempo para o meio-jogo e o final', 'Gastar tudo na abertura'], 0)
    ]),
    avaliacao: [
      mc('Você esqueceu de apertar o relógio. O que acontece?', ['O seu tempo continua correndo', 'O relógio para sozinho'], 0),
      mc('Pode apertar o relógio antes de terminar o lance?', ['Não: primeiro termina o lance, depois aperta', 'Sim'], 0),
      mc('Em uma partida de 10 minutos, cada jogador tem…', ['10 minutos', '5 minutos'], 0),
      mc('O que acontece quando o tempo acaba?', ['Quem ficou sem tempo perde (se o outro puder dar mate)', 'A partida recomeça'], 0)
    ] });
}
{
  const IG = F('Kg1 Pf2 Pg2 Ph2 Rc1 kg8 pf7 pg7 ph7 rc8'), REP = F('Kg1 Nf3 Pg2 Ph2 kg8 nf6 pg7 ph7');
  aula({ titulo: 'Os empates no xadrez', icone: '🤝', ilustra: 'empate',
    objetivo: 'Conhecer todos os empates: afogamento, acordo, repetição de posição, regra dos 50 lances e material insuficiente.',
    atividade: 'Partidas em que, ao terminar empatada, a dupla precisa dizer qual dos cinco tipos de empate aconteceu.',
    abertura: 'Nem toda partida tem vencedor. Vamos conhecer os cinco tipos de empate!',
    teoria: [
      passo(F('Kf7 kh8 Qg6', 'b'), 'A partida pode terminar empatada de **cinco** jeitos. O primeiro é o **afogamento**: quem tem a vez **não** está em xeque e não tem nenhum lance permitido. Aqui o rei preto não pode ir para g8, g7 nem h7.', { pose: 'apresentando', ilustra: 'empate', destaques: cor(['g8', 'g7', 'h7'], 'vermelho') }),
      passo(IG, 'O segundo é o **acordo**: um jogador oferece o empate e o outro aceita. Quem oferece faz isso logo **depois de jogar**, antes de apertar o relógio. Numa posição igual como esta, com o mesmo material dos dois lados, é comum.', { pose: 'pensativo', destaques: cor(['c1', 'c8'], 'azul') }),
      passo(REP, 'O terceiro é a **repetição**: a **mesma posição** aparece **três vezes**, com o mesmo jogador para jogar. Os cavalos vão e voltam, e a posição se repete.', { animacao: ['f3g5', 'f6g4', 'g5f3', 'g4f6'] }),
      passo(REP, 'Por que vale empate? Se nenhum dos dois consegue (ou quer) fazer outra coisa, a partida não sairia do lugar. Por isso o **xeque perpétuo**, que veremos na próxima aula, também acaba em empate por repetição.', { pose: 'pensativo', destaques: cor(['f3', 'f6'], 'azul') }),
      passo(F('Kd4 Rd1 Bc4 kf8 re8'), 'O quarto é a **regra dos 50 lances**: se os dois jogadores fizerem **50 lances** cada um **sem nenhuma captura** e **sem mexer nenhum peão**, a partida pode ser declarada empate. Uma captura ou um lance de peão começa a contagem de novo.', { pose: 'atencao' }),
      passo(F('Kc3 kf6 Bd3'), 'O quinto é o **material insuficiente**: nenhum dos dois tem peças para dar mate. Rei e bispo contra rei **não** dão mate, por mais que tentem.', { pose: 'atencao', destaques: cor(['d3'], 'azul') }),
      passo(F('Kc3 kf6 Nd3'), 'Rei e cavalo contra rei também não dão mate. Mas atenção: rei e **torre**, rei e **dama** ou rei e **dois bispos** contra rei **dão** mate, e aí a partida continua!', { destaques: cor(['d3'], 'azul') }),
      passo(ini, 'Resumo dos cinco empates: **afogamento**, **acordo**, **repetição** três vezes, **50 lances** sem captura nem lance de peão, e **material insuficiente**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Empates', [
      mc('Rei e cavalo contra rei: o que acontece?', ['Empate: não dá para dar mate', 'Quem tem o cavalo vence'], 0),
      mc('Quantas vezes a mesma posição precisa aparecer para ser empate?', ['3', '2', '5'], 0),
      mc('Na regra dos 50 lances, o que zera a contagem?', ['Uma captura ou um lance de peão', 'Um xeque'], 0),
      mcEstado(F('Kb6 ka8 Rb7', 'b'), XMA, EST3),
      mc('Rei e torre contra rei é empate?', ['Não: a torre dá mate', 'Sim'], 0)
    ]),
    avaliacao: [
      mc('Rei e dois cavalos contra rei sozinho: dá para forçar o mate?', ['Não: é empate', 'Sim, sempre'], 0),
      mc('Os dois jogadores combinaram o empate. Que empate é esse?', ['Por acordo', 'Por afogamento'], 0),
      mcEstado(F('Kc6 ka8 Qb6', 'b'), XMA, EST3),
      mc('Rei e bispo contra rei e bispo: resultado?', ['Empate: material insuficiente', 'Ganha quem jogar primeiro'], 0)
    ] });
}
{
  const P = F('Kh2 Pf2 Pg2 Ph3 Qf3 kh8 rg8 ph7 qb1 ra2'), P2 = depoisDe(['f3f6', 'g8g7', 'f6f8', 'g7g8'], P);
  aula({ titulo: 'Xeque perpétuo', icone: '♾️', ilustra: 'empate',
    objetivo: 'Salvar uma posição perdida com xeques sem fim: o xeque perpétuo leva ao empate por repetição.',
    atividade: 'Partidas com material desigual (um lado com uma torre a mais). Quem está atrás procura xeques que nunca acabam.',
    abertura: 'Perdendo muito? Às vezes dá para empatar com xeques que nunca acabam!',
    teoria: [
      passo(P, 'As pretas têm dama e torre a mais e ameaçam mate. Mas a dama branca tem um truque: **xeques sem fim**.', { pose: 'apresentando', ilustra: 'empate' }),
      passo(P, 'Xeque em f6: a torre preta tapa em g7. Xeque em f8: a torre volta para g8…', { animacao: ['f3f6', 'g8g7', 'f6f8', 'g7g8'] }),
      passo(P2, '…e tudo se repete. É o **xeque perpétuo**: a posição se repete e a partida termina **empatada**!', { pose: 'surpreso' }),
      passo(F('Kh2 Pf2 Pg2 Ph3 Qa6 kh8 rg8 ph7 qb1 ra2'), 'Sua vez: dê xeque com a dama branca e comece o perpétuo!', { pose: 'curioso', interativo: { lance: 'a6f6', acerto: 'Xeque perpétuo à vista!' } }),
      passo(ini, 'Resumo: perdendo? Procure **xeques que nunca acabam**. Ganhando? Cuidado com o seu rei!', { pose: 'aprovando' })
    ],
    exercicios: ex('Perpétuo', [
      lance(F('Ka2 Pc2 Pb2 Pa3 Qh6 ka8 rb8 pa7 qg1 rh2'), 'Dê xeque com a dama branca e comece o xeque perpétuo', ['h6c6']),
      mc('O xeque perpétuo termina em…', ['Empate', 'Vitória de quem dá os xeques'], 0),
      mc('Quem procura o xeque perpétuo?', ['Quem está perdendo', 'Quem está ganhando'], 0),
      mc('Por que o xeque perpétuo é empate?', ['A mesma posição se repete', 'Porque acabaram as peças'], 0),
      mc('Ganhando a partida, o que você confere?', ['Se o adversário tem xeques sem fim', 'Se o relógio está bonito'], 0)
    ]),
    avaliacao: [
      mc('Depois dos xeques, a torre preta volta para g8. A posição…', ['Se repete', 'Muda sempre'], 0, null, { fen: P2 }),
      mc('Xeque perpétuo é um tipo de…', ['Empate por repetição', 'Xeque-mate'], 0),
      mc('Para fugir do perpétuo, o rei de quem está ganhando precisa…', ['De um lugar seguro, longe dos xeques', 'Ficar perto da dama adversária'], 0),
      mc('Quantas vezes a posição precisa se repetir?', ['3', '10'], 0)
    ] });
}
{
  const TOC = F('Kg1 Nf3 Pe4 Pg2 Ph2 kg8 pe5 pg7 ph7', 'w'), ILE = F('Ke1 Be2 Pd2 Pf2 kg8 re8');
  aula({ titulo: 'Regras de torneio', icone: '📋', ilustra: 'trofeu',
    objetivo: 'Conhecer as regras de torneio: peça tocada é peça jogada, lance ilegal, como chamar o árbitro e como se comportar.',
    atividade: 'Torneio-relâmpago com as regras oficiais: peça tocada, ajusto, relógio e anotação. Um aluno por rodada faz o papel de árbitro.',
    abertura: 'Torneio tem regras. Quem conhece as regras joga tranquilo!',
    teoria: [
      passo(TOC, '**Peça tocada, peça jogada**: se você tocar de propósito numa peça **sua**, precisa jogar com ela, se ela tiver lance permitido. Tocou no cavalo branco? Então o lance tem que ser de cavalo, para uma destas casas.', { pose: 'apresentando', ilustra: 'trofeu', setas: [{ de: 'f3', para: 'g5', cor: 'verde' }, { de: 'f3', para: 'h4', cor: 'verde' }, { de: 'f3', para: 'd4', cor: 'verde' }, { de: 'f3', para: 'e5', cor: 'verde' }, { de: 'f3', para: 'e1', cor: 'verde' }, { de: 'f3', para: 'd2', cor: 'verde' }] }),
      passo(TOC, 'Se você tocar numa peça **do adversário**, precisa **capturá-la**, se der. Aqui, quem tocar no peão preto de e5 tem que capturá-lo: com o cavalo branco, que alcança e5.', { pose: 'atencao', setas: [{ de: 'f3', para: 'e5', cor: 'amarelo' }], destaques: cor(['e5'], 'vermelho') }),
      passo(TOC, 'Quer só **arrumar** uma peça que ficou torta na casa? Diga **"ajusto"** antes de tocar. E o lance termina quando você **solta** a peça na casa nova: depois disso, não dá para voltar atrás.', { pose: 'pensativo', destaques: cor(['f3'], 'amarelo') }),
      passo(ILE, 'Um **lance ilegal** é desfeito: por exemplo, mexer uma peça cravada no rei. O bispo branco de e2 não pode sair, porque a torre preta daria xeque no rei. Em torneio, quem joga um lance ilegal ainda perde tempo no relógio, e no segundo pode perder a partida.', { pose: 'atencao', setas: [{ de: 'e8', para: 'e1', cor: 'vermelho' }], destaques: cor(['e2'], 'vermelho') }),
      passo(ini, 'O **relógio** se aperta com a **mesma mão** que jogou, e só depois de soltar a peça. Enquanto o seu tempo corre, você pensa; enquanto o do adversário corre, você espera em silêncio.', { pose: 'pensativo' }),
      passo(ini, 'Durante a partida: **sem conversa**, sem dar palpite nas outras mesas e sem celular. Quer oferecer empate? Faça o seu lance, diga "empate?" e aperte o relógio. O adversário responde jogando ou aceitando.', { pose: 'atencao' }),
      passo(ini, 'Surgiu uma dúvida ou um problema? **Pare o relógio** e chame o **árbitro**, que é quem decide. Nada de discutir com o adversário!', { pose: 'pensativo' }),
      passo(ini, 'Resumo: peça tocada é peça jogada; "ajusto" antes de arrumar; lance acaba ao soltar a peça; relógio com a mesma mão; silêncio; dúvida é com o árbitro. E no fim, **aperte a mão** do adversário, ganhando ou perdendo.', { pose: 'aprovando' })
    ],
    exercicios: ex('Regras', [
      mc('Você tocou no seu cavalo, mas queria mexer o bispo. E agora?', ['Precisa jogar com o cavalo', 'Pode mexer o bispo'], 0),
      mc('O que dizer antes de arrumar uma peça na casa?', ['Ajusto', 'Xeque'], 0),
      mc('Você soltou a peça na casa nova. Ainda pode mudar o lance?', ['Não: o lance acabou', 'Sim, até apertar o relógio'], 0),
      mc('Surgiu uma dúvida na partida. O que fazer?', ['Parar o relógio e chamar o árbitro', 'Discutir com o adversário'], 0),
      mc('Você tocou numa peça do adversário que pode capturar. E agora?', ['Precisa capturá-la', 'Pode jogar outro lance'], 0)
    ]),
    avaliacao: [
      mc('O que fazer no fim da partida?', ['Apertar a mão do adversário', 'Sair correndo'], 0),
      mc('Pode falar durante a partida para ajudar o colega da outra mesa?', ['Não', 'Sim'], 0),
      mc('Você fez um lance ilegal. O que acontece?', ['O lance é desfeito e você joga outro lance legal (em torneio pode haver punição de tempo)', 'Nada'], 0),
      mc('"Peça tocada, peça jogada" vale para…', ['As suas peças e as do adversário', 'Só para o rei'], 0)
    ] });
}
{
  const AB = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5']);
  const LIG = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1', 'g8f6', 'd2d3', 'd7d6', 'c1g5', 'c8g4', 'b1c3', 'd8d7', 'd1d2', 'e8g8']);
  const DAMA = depoisDe(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g7g6']);
  const MESMA = depoisDe(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f3g5', 'g8f6', 'g5f3', 'f8c5', 'f3g1']);
  aula({ titulo: 'Abertura: os princípios', icone: '🚀', ilustra: 'foguete',
    objetivo: 'Revisar os princípios da abertura: centro, desenvolvimento das peças menores, roque e não mexer a mesma peça duas vezes.',
    atividade: 'Partidas em que, nos primeiros 10 lances, cada jogador ganha um ponto por princípio cumprido (centro, cavalos e bispos fora, roque).',
    abertura: 'Começar bem é meio caminho andado! Vamos revisar os princípios da abertura.',
    teoria: [
      passo(ini, 'A abertura são os primeiros lances da partida. Quem começa bem chega ao meio-jogo com as peças prontas. Os princípios são quatro: **centro**, **desenvolvimento**, **roque** e **ligar as torres**.', { pose: 'apresentando', ilustra: 'foguete' }),
      passo(ini, 'Primeiro, o **centro**: as casas d4, e4, d5 e e5. Uma peça no centro alcança mais casas, e quem manda no centro tem mais espaço. Por isso os melhores primeiros lances são peões do centro, como e4 e d4.', { destaques: cor(['d4', 'e4', 'd5', 'e5'], 'amarelo') }),
      passo(ini, 'Depois, o **desenvolvimento**: tirar os **cavalos** e os **bispos** da primeira fileira. Os cavalos vão bem para f3 e c6 (ou c3 e f6), olhando para o centro.', { animacao: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'] }),
      passo(AB, 'Aqui os dois lados seguiram os princípios: peão no centro, cavalo e bispo desenvolvidos, e o caminho do rei até a torre já está livre.', { destaques: cor(['e4', 'f3', 'c4', 'e5', 'c6', 'c5'], 'verde') }),
      passo(AB, 'Sua vez: faça o roque pequeno com as brancas!', { pose: 'curioso', interativo: { lance: 'e1g1', acerto: 'Rei seguro e torre pronta!' } }),
      passo(LIG, 'Por último, **ligar as torres**: tirar também a dama e o outro bispo, até que as duas torres se vejam na primeira fileira. Aí elas se protegem e podem ir para as colunas abertas.', { destaques: cor(['a1', 'f1'], 'amarelo') }),
      passo(DAMA, 'O que evitar: tirar a **dama cedo**. Aqui a dama branca saiu no 2º lance e já está sendo atacada pelo peão preto de g6: ela vai ter de fugir, e as pretas seguem se desenvolvendo, ganhando tempo.', { pose: 'atencao', setas: [{ de: 'g6', para: 'h5', cor: 'vermelho' }], destaques: cor(['h5'], 'vermelho') }),
      passo(MESMA, 'Também evite mexer a **mesma peça** várias vezes e deixar o **rei no centro**. Aqui o cavalo branco já deu quatro passos e voltou para casa, enquanto as pretas desenvolveram três peças.', { pose: 'atencao', destaques: [...cor(['g1'], 'vermelho'), ...cor(['f6', 'c6', 'c5'], 'verde')] }),
      passo(ini, 'Resumo: peões no centro, cavalos e bispos para fora, roque cedo e torres ligadas. Sem pressa com a dama e sem mexer a mesma peça à toa. Depois disso, pense no plano!', { pose: 'aprovando' })
    ],
    exercicios: ex('Princípios', [
      mc('Qual destes lances segue os princípios da abertura?', ['Cf3', 'h4', 'Ta3'], 0, null, { fen: ini }),
      mc('Por que fazer o roque cedo?', ['Protege o rei e ativa a torre', 'Porque é obrigatório'], 0),
      mc('Tirar a dama logo no começo costuma ser…', ['Arriscado: ela vira alvo das peças menores', 'Sempre o melhor'], 0),
      mc('Quais peças saem primeiro?', ['Cavalos e bispos', 'Torres'], 0),
      mc('O que é "ligar as torres"?', ['Tirar as peças do meio para as torres se protegerem', 'Pôr as torres na mesma coluna do rei'], 0)
    ]),
    avaliacao: [
      mc('Qual princípio as brancas esqueceram?', ['Tirar as peças: só mexeram peões', 'O centro'], 0, null, { fen: depoisDe(['a2a4', 'e7e5', 'h2h4', 'b8c6', 'b2b3', 'g8f6']) }),
      mc('Mexer o mesmo cavalo quatro vezes na abertura é…', ['Perder tempo', 'Uma boa ideia'], 0),
      mc('Depois do roque, o que vem?', ['Ligar as torres e pensar num plano', 'Mexer o rei de novo'], 0),
      mc('Qual destes é um lance de centro?', ['d4', 'a4', 'h3'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 1º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar anotação, relógio, empates, perpétuo e regras de torneio, e jogar o torneio do bimestre.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço), com relógio e anotação, seguindo as regras oficiais.',
    abertura: 'Revisão rápida e depois: torneio de verdade, com relógio e anotação!',
    teoria: [
      passo(ini, 'Neste bimestre: **anotação**, **relógio**, os cinco **empates**, o **xeque perpétuo** e as **regras de torneio**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Lembrete: peça tocada é peça jogada, aperte o relógio com a mesma mão e anote todos os lances.', { pose: 'pensativo' }),
      passo(ini, 'Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      mc('Como se anota o bispo capturando em f7 com xeque?', ['Bxf7+', 'Bf7x', 'Bf7#'], 0),
      mc('Rei e bispo contra rei: resultado?', ['Empate', 'Vitória do bispo'], 0),
      mc('Peça tocada…', ['Peça jogada', 'Pode trocar de peça'], 0),
      mc('Xeque perpétuo é…', ['Empate', 'Vitória'], 0),
      mc('O seu tempo acabou e o adversário tem uma torre. Resultado?', ['Você perde', 'Empate'], 0)
    ]),
    avaliacao: [
      mc('Regra dos 50 lances: o que reinicia a contagem?', ['Captura ou lance de peão', 'Lance de rei'], 0),
      mc('Como se anota o roque pequeno?', ['O-O', 'O-O-O'], 0),
      mc('Para empatar por repetição, a posição aparece…', ['3 vezes', '2 vezes'], 0),
      mc('Quem pode decidir uma dúvida no torneio?', ['O árbitro', 'O colega da mesa ao lado'], 0)
    ] });
}

// ================================================================ 2º BIMESTRE: as peças no lugar certo
{
  const C = F('Kg1 Ra1 Rf1 Pa2 Pb2 Pc2 Pe4 Pf2 Pg2 Ph2 kg8 ra8 rf8 pa7 pb7 pc7 pe5 pf7 pg7 ph7');
  aula({ titulo: 'Colunas abertas: a estrada das torres', icone: '🛣️', ilustra: 'rua',
    objetivo: 'Reconhecer colunas abertas e semiabertas e colocar as torres nelas.',
    atividade: 'Partidas em que cada jogador ganha um ponto extra quando colocar uma torre numa coluna aberta antes do adversário.',
    abertura: 'As torres precisam de estradas livres. As estradas são as colunas abertas!',
    teoria: [
      passo(C, 'Uma **coluna aberta** não tem nenhum peão. Aqui, a coluna d está aberta.', { pose: 'apresentando', ilustra: 'rua', destaques: cor(col('d'), 'verde') }),
      passo(C, 'Torre numa coluna aberta fica **ativa**: pode invadir o campo do adversário.', { pose: 'pensativo' }),
      passo(C, 'Sua vez: leve a torre branca de a1 para a coluna aberta, em ==d1==!', { pose: 'curioso', interativo: { lance: 'a1d1', acerto: 'A torre pegou a estrada!' } }),
      passo(ini, 'Coluna **semiaberta**: só tem peão do adversário. A torre ataca esse peão.', { pose: 'atencao' }),
      passo(ini, 'Resumo: ache as colunas abertas e chegue primeiro com as torres!', { pose: 'aprovando' })
    ],
    exercicios: ex('Colunas abertas', [
      casa(F('Kg1 Rf1 Pa2 Pb2 Pd4 Pf2 Pg2 Ph2 kg8 rf8 pa7 pb7 pd5 pf7 pg7 ph7'), 'Toque numa casa da coluna aberta', [...col('c'), ...col('e')]),
      mc('Uma coluna aberta tem…', ['Nenhum peão', 'Só peões brancos'], 0),
      casa(F('Kg1 Ra1 Pa2 Pb2 Pc3 Pf2 Pg2 Ph2 kg8 ra8 pa7 pb7 pc6 pf7 pg7 ph7'), 'Toque na casa da primeira fileira onde a torre branca ocupa uma coluna aberta', ['d1', 'e1']),
      mc('Qual coluna é semiaberta para as brancas?', ['A coluna c: só tem o peão preto', 'A coluna a'], 0, null, { fen: F('Kg1 Pa2 Pb2 Pd4 Pe3 Pf2 Pg2 Ph2 kg8 pa7 pb7 pc6 pd5 pf7 pg7 ph7') }),
      mc('Por que a torre gosta de colunas abertas?', ['Ela pode andar até o campo do adversário', 'Porque fica protegida pelos peões'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Rd1 Pa2 Pb2 Pc2 Pf2 Pg2 Ph2 kg8 rd8 pa7 pb7 pc7 pf7 pg7 ph7'), 'Toque numa casa de uma coluna aberta que nenhuma torre ocupa', col('e')),
      mc('Duas torres na mesma coluna aberta são chamadas de…', ['Torres dobradas', 'Torres cravadas'], 0),
      mc('Coluna semiaberta tem…', ['Só peão do adversário', 'Nenhum peão'], 0),
      mc('Quem chega primeiro na coluna aberta…', ['Costuma dominar a coluna', 'Perde a torre'], 0)
    ] });
}
{
  const T7 = F('Kg1 Rd7 Pa2 Pb2 Pf2 Pg2 Ph2 kg8 rc8 pa7 pb7 pf7 pg7 ph7');
  aula({ titulo: 'Torre na 7ª fileira', icone: '🐷', ilustra: 'aguia',
    objetivo: 'Levar a torre para a 7ª fileira, onde ela ataca os peões que ainda não andaram e prende o rei adversário.',
    atividade: 'Partidas que começam com torres e peões. Quem colocar uma torre na 7ª fileira (2ª para as pretas) ganha um ponto extra.',
    abertura: 'A torre que invade a 7ª fileira come tudo o que encontra pela frente!',
    teoria: [
      passo(T7, 'A torre branca chegou à **7ª fileira**: lá estão os peões pretos que ainda não andaram.', { pose: 'apresentando', ilustra: 'aguia', destaques: cor(['b7', 'f7'], 'vermelho') }),
      passo(T7, 'Ela ataca os peões pretos de b7 e f7, e o rei preto fica preso na última fileira.', { setas: [verm('d7', 'b7'), verm('d7', 'f7')] }),
      passo(F('Kg1 Rd1 Pa2 Pb2 Pf2 Pg2 Ph3 kg8 rc8 pa7 pb7 pf7 pg7 ph7'), 'Sua vez: leve a torre branca para a 7ª fileira, em ==d7==!', { pose: 'curioso', interativo: { lance: 'd1d7', acerto: 'Invasão!' } }),
      passo(ini, 'Duas torres na 7ª fileira são ainda mais fortes: muitas vezes dão até mate!', { pose: 'atencao' }),
      passo(ini, 'Resumo: coluna aberta é a estrada; a **7ª fileira** é o destino da torre.', { pose: 'aprovando' })
    ],
    exercicios: ex('7ª fileira', [
      mc('Quantos peões pretos a torre branca ataca na 7ª fileira?', ['2', '3', '1'], 0, null, { fen: F('Kg1 Re7 Pa2 Pf2 Pg2 kg8 rb8 pa7 pc7 pf7') }),
      casa(F('Kg1 Rc1 Pa2 Pf2 Pg2 Ph2 kg8 re8 pa7 pf7 pg7 ph7'), 'Toque na casa da 7ª fileira onde a torre branca pode chegar', ['c7']),
      mc('Por que a 7ª fileira é boa para a torre?', ['Ataca os peões que não andaram e prende o rei', 'Porque ela fica escondida'], 0),
      mc('Para as pretas, a "7ª fileira" é…', ['A 2ª fileira', 'A 8ª fileira'], 0),
      lance(F('Kg1 Rb7 Re1 Pf2 Pg2 Ph2 kg8 pf7 pg7 ph7 ra2'), M1, ['e1e8'])
    ]),
    avaliacao: [
      mc('Duas torres brancas na 7ª fileira são chamadas de…', ['Porcos na 7ª (de tão comilonas!)', 'Torres cravadas'], 0),
      casa(F('Kh1 Ra1 Pf2 Pg2 Ph2 kg8 rd8 pb6 pf7 pg7 ph7'), 'Toque na casa da 7ª fileira onde a torre branca pode chegar', ['a7']),
      mc('Antes de ir para a 7ª fileira, a torre usa…', ['Uma coluna aberta', 'Uma diagonal'], 0),
      mc('A torre na 7ª fileira prende o rei adversário…', ['Na última fileira', 'No centro'], 0)
    ] });
}
{
  const BR = F('Kg1 Be2 Bc1 Pc4 Pd5 Pe4 Pf2 Pg2 Ph2 kg8 pc5 pd6 pe5 pf7 pg7 ph7');
  aula({ titulo: 'Bispo bom e bispo ruim', icone: '⛪', ilustra: 'muro',
    objetivo: 'Reconhecer o bispo ruim (preso atrás dos próprios peões, nas casas da mesma cor) e o bispo bom.',
    atividade: 'Partidas em que, no fim, cada aluno diz qual dos seus bispos era bom e qual era ruim, e por quê.',
    abertura: 'Dois bispos, duas cores de casa. Um deles pode ficar preso atrás dos próprios peões!',
    teoria: [
      passo(BR, 'Os peões brancos de c4, d5 e e4 estão em **casas claras**.', { pose: 'apresentando', ilustra: 'muro', destaques: cor(['c4', 'd5', 'e4'], 'amarelo') }),
      passo(BR, 'O bispo branco de e2 anda nas casas claras e fica **preso atrás** desses peões: é o **bispo ruim**.', { destaques: cor(['e2'], 'vermelho') }),
      passo(BR, 'O bispo branco de c1 anda nas casas escuras, livre: é o **bispo bom**.', { pose: 'pensativo', destaques: cor(['c1'], 'verde') }),
      passo(ini, 'Regra: ponha os peões em casas da **cor contrária** à do seu bispo, para ele ficar livre.', { pose: 'atencao' }),
      passo(ini, 'Resumo: bispo preso atrás dos próprios peões é ruim. Bispo livre é bom!', { pose: 'aprovando' })
    ],
    exercicios: ex('Bom ou ruim?', [
      casa(F('Kg1 Bd3 Bg5 Pc4 Pd5 Pe4 Pg2 Ph2 kg8 pc5 pd6 pe5 pg7 ph7'), 'Toque no bispo branco ruim', ['d3']),
      casa(F('Kg1 Bd2 Bf1 Pc3 Pd4 Pe3 Pg2 Ph2 kg8 pc6 pd5 pe6 pg7 ph7'), 'Toque no bispo branco bom', ['f1']),
      mc('Peões brancos em casas escuras deixam qual bispo branco ruim?', ['O de casas escuras', 'O de casas claras'], 0),
      mc('Para o bispo ficar bom, os seus peões devem estar…', ['Em casas da cor contrária à dele', 'Em casas da mesma cor dele'], 0),
      mc('Por que o bispo ruim é ruim?', ['Os próprios peões bloqueiam as diagonais', 'Porque ele vale menos pontos'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Be3 Bf3 Pd4 Pe5 Pf4 Pg2 Ph2 kg8 pd5 pe6 pf5 pg7 ph7'), 'Toque no bispo branco ruim', ['e3']),
      mc('Um bispo ruim pode virar bom?', ['Sim, se sair para a frente dos peões ou se os peões mudarem', 'Nunca'], 0),
      mc('Bispo bom anda…', ['Livre, sem os próprios peões no caminho', 'Atrás dos próprios peões'], 0),
      mc('Trocar o seu bispo ruim pelo bispo bom do adversário é…', ['Uma boa troca', 'Uma troca ruim'], 0)
    ] });
}
{
  const PO = F('Kg1 Nf3 Pc4 Pe4 Pf2 Pg2 Ph2 kg8 bc8 pd6 pe5 pf7 pg7 ph7');
  aula({ titulo: 'Casas fortes: o posto avançado do cavalo', icone: '🏕️', ilustra: 'castelo',
    objetivo: 'Encontrar casas fortes (postos avançados): casas protegidas por um peão, onde nenhum peão adversário consegue atacar.',
    atividade: 'Partidas em que cada jogador tenta instalar um cavalo num posto avançado. Quem conseguir explica para a turma.',
    abertura: 'Um cavalo bem instalado no campo do adversário vale mais que uma torre!',
    teoria: [
      passo(PO, 'A casa d5 é um **posto avançado**: o peão branco de c4 (e o de e4) a protege, e nenhum peão preto pode atacá-la.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['d5'], 'verde') }),
      passo(PO, 'Um cavalo em d5 não pode ser expulso por peões. Ele fica lá, forte, para sempre!', { pose: 'pensativo' }),
      passo(PO, 'O cavalo branco chega lá passando por c3: Cd2, Cb1, Cc3 e Cd5.', { setas: [{ de: 'f3', para: 'd2', cor: 'azul' }] }),
      passo(ini, 'Para achar uma casa forte: ela está protegida pelo seu peão? Algum peão dele pode atacá-la? Se não, é posto avançado!', { pose: 'atencao' }),
      passo(ini, 'Resumo: cavalo em casa forte, no campo do adversário, é uma peça monstruosa!', { pose: 'aprovando' })
    ],
    exercicios: ex('Casas fortes', [
      casa(F('Kg1 Nc3 Pd4 Pe3 Pf2 Pg2 Ph2 kg8 pd5 pe6 pg7 ph7'), 'Toque numa casa forte para o cavalo branco no campo das pretas', ['e5', 'c5']),
      mc('Uma casa forte é…', ['Protegida pelo seu peão e sem peão adversário que possa atacá-la', 'Qualquer casa no centro'], 0),
      mc('Por que o cavalo é a melhor peça para um posto avançado?', ['De lá ele ataca muitas casas e não pode ser expulso por peões', 'Porque anda em linha reta'], 0),
      casa(F('Kg1 Nd2 Pc4 Pd3 Pf2 Pg2 Ph2 kg8 pc5 pd6 pf7 pg7 ph7'), 'Toque na casa forte para o cavalo branco no centro', ['d5']),
      mc('Um peão adversário pode atacar a casa. Ela ainda é um posto avançado?', ['Não', 'Sim'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Nf3 Pc3 Pd4 Pf2 Pg2 Ph2 kg8 pc6 pd5 pg7 ph7'), 'Toque numa casa forte para o cavalo branco no campo das pretas', ['e5', 'c5']),
      mc('Um cavalo num posto avançado costuma ser…', ['Mais forte que um bispo ruim', 'A pior peça do tabuleiro'], 0),
      mc('Quem pode expulsar um cavalo de um posto avançado?', ['Só as peças, não os peões', 'Os peões'], 0),
      mc('Um posto avançado fica de preferência…', ['No campo do adversário, protegido por peão', 'Na sua primeira fileira'], 0)
    ] });
}
{
  aula({ titulo: 'Bispo ou cavalo?', icone: '⚖️', ilustra: 'balanca',
    objetivo: 'Saber quando o bispo é melhor (posições abertas, peões dos dois lados) e quando o cavalo é melhor (posições fechadas, casas fortes).',
    atividade: 'Partidas que começam com bispo contra cavalo. No fim, a dupla diz se a posição era aberta ou fechada e qual peça foi melhor.',
    abertura: 'Os dois valem 3 pontos. Mas cada um brilha num tipo de posição!',
    teoria: [
      passo(F('Kg1 Bd3 Pa2 Pb2 Pg2 Ph2 kg8 nd7 pa7 pb7 pg7 ph7'), 'Posição **aberta**, com peões dos dois lados: o **bispo** anda longe e é melhor.', { pose: 'apresentando', ilustra: 'balanca' }),
      passo(F('Kg1 Bc1 Pc4 Pd5 Pe4 Pg2 Ph2 kg8 nd7 pc5 pd6 pe5 pg7 ph7'), 'Posição **fechada**, com peões travados: o **cavalo** pula por cima e é melhor.', { pose: 'pensativo' }),
      passo(ini, 'O cavalo é lento para ir de um lado ao outro. O bispo atravessa o tabuleiro num lance só.', { pose: 'pensativo' }),
      passo(ini, 'Resumo: aberta, com peões espalhados? **Bispo**. Fechada, com peões travados e casas fortes? **Cavalo**.', { pose: 'aprovando' })
    ],
    exercicios: ex('Bispo ou cavalo?', [
      mc('Qual peça é melhor nesta posição?', ['O bispo branco: a posição é aberta', 'O cavalo preto'], 0, null, { fen: F('Kg1 Bd3 Pa3 Pb2 Pg2 Ph3 kg8 nc6 pa7 pb7 pg7 ph7') }),
      mc('Qual peça é melhor nesta posição?', ['O cavalo preto: a posição é fechada', 'O bispo branco'], 0, null, { fen: F('Kg1 Bd2 Pa4 Pb3 Pc4 Pd5 Pe4 kg8 nd7 pa5 pb6 pc5 pd6 pe5') }),
      mc('Em posições fechadas, o cavalo é bom porque…', ['Pula por cima dos peões', 'Anda em diagonal'], 0),
      mc('Peões dos dois lados do tabuleiro favorecem…', ['O bispo', 'O cavalo'], 0),
      mc('Bispo e cavalo valem…', ['Mais ou menos o mesmo: 3 pontos', 'O bispo vale o dobro'], 0)
    ]),
    avaliacao: [
      mc('Posição com muitos peões travados no centro favorece…', ['O cavalo', 'O bispo'], 0),
      mc('Qual peça atravessa o tabuleiro num lance só?', ['O bispo', 'O cavalo'], 0),
      mc('Qual peça pode ir para casas das duas cores?', ['O cavalo', 'O bispo'], 0),
      mc('Qual peça é melhor nesta posição?', ['O bispo branco: posição aberta e peões dos dois lados', 'O cavalo preto'], 0, null, { fen: F('Kf2 Be3 Pa4 Pb3 Pg3 Ph4 kf7 ne6 pa5 pb6 pg6 ph5') })
    ] });
}
{
  aula({ titulo: 'O par de bispos', icone: '👯', ilustra: 'tres',
    objetivo: 'Entender a força do par de bispos em posições abertas: juntos, eles cobrem casas das duas cores.',
    atividade: 'Partidas em que um lado começa com os dois bispos e o outro com bispo e cavalo. Depois troca.',
    abertura: 'Um bispo só vê uma cor. Dois bispos juntos veem o tabuleiro inteiro!',
    teoria: [
      passo(F('Kg1 Bd3 Bc3 Pa2 Pg2 Ph2 kg8 nd7 be7 pa7 pg7 ph7'), 'Os dois bispos brancos juntos controlam **casas claras e escuras**. Isso é o **par de bispos**.', { pose: 'apresentando', ilustra: 'tres', destaques: cor(['d3', 'c3'], 'verde') }),
      passo(ini, 'Em posições **abertas**, o par de bispos costuma ser mais forte que bispo e cavalo.', { pose: 'pensativo' }),
      passo(ini, 'Por isso, muitos jogadores evitam trocar um bispo por um cavalo sem motivo.', { pose: 'atencao' }),
      passo(ini, 'Resumo: tem o par de bispos? **Abra a posição** e deixe os dois trabalharem juntos!', { pose: 'aprovando' })
    ],
    exercicios: ex('Par de bispos', [
      mc('O par de bispos é forte porque…', ['Controla casas das duas cores', 'Vale 10 pontos'], 0),
      mc('Com o par de bispos, você quer a posição…', ['Aberta', 'Fechada'], 0),
      mc('Quem tem o par de bispos nesta posição?', ['As brancas', 'As pretas'], 0, null, { fen: F('Kg1 Bd3 Be3 Pa2 Pg2 Ph2 kg8 nf6 bd6 pa7 pg7 ph7') }),
      mc('Trocar um bispo por cavalo sem motivo…', ['Entrega o par de bispos', 'Ganha o par de bispos'], 0),
      mc('Num final aberto, com peões dos dois lados, o par de bispos…', ['Costuma ser melhor que bispo e cavalo', 'É sempre pior'], 0)
    ]),
    avaliacao: [
      mc('Quantas cores de casa o par de bispos controla?', ['As duas', 'Só uma'], 0),
      mc('Quem tem o par de bispos nesta posição?', ['As pretas', 'As brancas'], 0, null, { fen: F('Kg1 Nf3 Bd3 Pa2 Pg2 Ph2 kg8 bb7 be7 pa7 pg7 ph7') }),
      mc('Para enfrentar o par de bispos, o outro lado prefere…', ['Fechar a posição', 'Abrir a posição'], 0),
      mc('O par de bispos é uma vantagem…', ['Pequena, que cresce com a posição aberta', 'Que ganha na hora'], 0)
    ] });
}
{
  aula({ titulo: 'A pior peça: melhore a sua peça mais fraca', icone: '🔧', ilustra: 'lupa',
    objetivo: 'Encontrar a peça menos ativa e levá-la para uma casa melhor quando não há tática no tabuleiro.',
    atividade: 'Partidas em que, a cada 5 lances, o aluno aponta a sua pior peça e tenta melhorá-la no lance seguinte.',
    abertura: 'Sem tática à vista? Procure a sua pior peça e dê um emprego para ela!',
    teoria: [
      passo(F('Kg1 Ra1 Nh1 Bd3 Pa2 Pb2 Pc3 Pd4 Pf2 Pg2 Ph2 kg8 rc8 nf6 be7 pa7 pb7 pd5 pf7 pg7 ph7'), 'Quando não há tática, pergunte: **qual é a minha pior peça?** Aqui é o cavalo branco de h1.', { pose: 'apresentando', ilustra: 'lupa', destaques: cor(['h1'], 'vermelho') }),
      passo(ini, 'A pior peça é a que faz **menos coisas**: presa, sem casas, longe da ação.', { pose: 'pensativo' }),
      passo(ini, 'Depois, pense: **onde ela estaria bem?** E leve-a para lá, passo a passo.', { pose: 'atencao' }),
      passo(ini, 'Resumo: ache a pior peça e melhore-a. Uma peça ruim a menos é como uma peça boa a mais!', { pose: 'aprovando' })
    ],
    exercicios: ex('A pior peça', [
      casa(F('Kg1 Rf1 Na3 Bd3 Pa2 Pb2 Pd4 Pf2 Pg2 Ph2 kg8 rf8 nf6 bd6 pa7 pb7 pd5 pf7 pg7 ph7'), 'Toque na pior peça branca', ['a3']),
      casa(F('Kg1 Rf1 Nf3 Bg5 Ra1 Pa2 Pb2 Pd4 Pf2 Pg2 Ph2 kg8 rf8 nf6 bd6 pa7 pb7 pd5 pf7 pg7 ph7'), 'Toque na torre branca que ainda não saiu do canto', ['a1']),
      mc('Qual é a pior peça?', ['A que faz menos coisas', 'A que vale menos pontos'], 0),
      mc('Sem tática no tabuleiro, um bom plano é…', ['Melhorar a pior peça', 'Mexer o rei sem motivo'], 0),
      mc('Um cavalo no canto do tabuleiro costuma ser…', ['Ruim: controla poucas casas', 'Ótimo'], 0)
    ]),
    avaliacao: [
      casa(F('Kg1 Rf1 Nf3 Bh1 Pa2 Pb2 Pd4 Pf2 Pg2 Ph3 kg8 rf8 nf6 bd6 pa7 pb7 pd5 pf7 pg7 ph7'), 'Toque na pior peça branca', ['h1']),
      mc('Um bispo preso atrás dos próprios peões é…', ['Uma peça ruim', 'Uma peça ótima'], 0),
      mc('O que fazer com a pior peça?', ['Levá-la para uma casa melhor', 'Deixar onde está'], 0),
      mc('Quantas casas controla um cavalo no canto?', ['2', '8'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 2º bimestre', icone: '🏆', ilustra: 'trofeu',
    objetivo: 'Revisar colunas abertas, 7ª fileira, bispo bom e ruim, casas fortes, bispo ou cavalo, par de bispos e pior peça, e jogar o torneio.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço), com relógio e anotação. No fim, cada aluno mostra a melhor casa de uma peça sua.',
    abertura: 'Revisão rápida e depois: torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: **colunas abertas**, **7ª fileira**, **bispo bom e ruim**, **casas fortes**, **par de bispos** e **pior peça**.', { pose: 'apresentando', ilustra: 'trofeu' }),
      passo(ini, 'Toda peça quer um bom emprego: torre na coluna aberta, cavalo na casa forte, bispo livre.', { pose: 'pensativo' }),
      passo(ini, 'Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      casa(F('Kg1 Rf1 Pa2 Pb2 Pc3 Pg2 Ph2 kg8 rf8 pa7 pb7 pc6 pg7 ph7'), 'Toque numa casa de uma coluna aberta', [...col('d'), ...col('e'), ...col('f')]),
      casa(F('Kg1 Bd2 Be2 Pc3 Pd4 Pe3 Pg2 Ph2 kg8 pc6 pd5 pe6 pg7 ph7'), 'Toque no bispo branco ruim', ['d2']),
      mc('Torre na 7ª fileira ataca…', ['Os peões que ainda não andaram', 'O próprio rei'], 0),
      mc('Posição fechada favorece…', ['O cavalo', 'O bispo'], 0),
      casa(F('Kg1 Nb1 Pd4 Pe3 Pg2 Ph2 kg8 pd5 pe6 pg7 ph7'), 'Toque numa casa forte para o cavalo branco', ['e5', 'c5'])
    ]),
    avaliacao: [
      mc('O par de bispos gosta de posição…', ['Aberta', 'Fechada'], 0),
      mc('Pior peça é…', ['A que faz menos coisas', 'A que vale menos'], 0),
      mc('Coluna semiaberta tem…', ['Só peão do adversário', 'Nenhum peão'], 0),
      mc('Um cavalo em posto avançado…', ['Não pode ser expulso por peões', 'Precisa voltar logo'], 0)
    ] });
}

module.exports = [...A, ...require('./5ano-b')];
