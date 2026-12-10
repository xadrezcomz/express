// 3º ano, 3º bimestre (aulas 17 a 24): remoção do defensor, desvio, atração, combinações e sobrecarga.
'use strict';
const { F, depoisDe, passo, cor, mc, lance } = require('./base');

const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const ACHE = 'Ache a tática das brancas';

module.exports = aula => {
{
  const R = F('Kf2 ke6 Nd1 Re1 nc3 be4 pb4'), R2 = depoisDe(['d1c3', 'b4c3'], R);
  aula({ titulo: 'Remoção do defensor', icone: '🧹', ilustra: 'escudo',
    objetivo: 'Capturar (ou trocar) a peça que defende outra: sem a defensora, a outra peça fica pendurada.',
    atividade: 'Partidas com a pergunta do guarda-costas: "quem defende essa peça dele? Dá para tirar o guarda-costas?"',
    abertura: 'Toda peça defendida tem um guarda-costas. E se a gente tirar o guarda-costas?',
    teoria: [
      passo(R, 'A torre branca ataca o bispo preto, mas ele tem um guarda-costas: o cavalo preto.', { pose: 'apresentando', ilustra: 'escudo', setas: [verm('e1', 'e4')], destaques: cor(['c3'], 'azul') }),
      passo(R, '**Remoção do defensor**: o cavalo branco captura o guarda-costas, e o peão preto recaptura.', { animacao: ['d1c3', 'b4c3'] }),
      passo(R2, 'Agora o bispo preto ficou sem defesa, e a torre branca captura de graça!', { animacao: ['e1e4'] }),
      passo(F('Ka2 kg6 Bb8 Rb3 nf4 rf3 pg4'), 'Sua vez: o bispo branco ataca o cavalo preto, que é defendido pela torre preta. Tire o defensor!', { pose: 'curioso', interativo: { lance: 'b3f3', acerto: 'Guarda-costas removido!' } }),
      passo(ini, 'A troca do defensor é de igual para igual. O lucro vem no lance seguinte!', { pose: 'atencao' }),
      passo(ini, 'Resumo: peça defendida por uma só? Capture a defensora, e depois a peça!', { pose: 'aprovando' })
    ],
    exercicios: ex('Tire o defensor', [
      lance(F('Ka2 kd8 Bg1 Rg4 nc5 ba4 pd6'), 'Tire o defensor do bispo preto e ganhe uma peça', ['g1c5']),
      lance(F('Ka3 kf8 Ne3 Rg5 bd5 re5 pd6'), 'Tire o defensor do bispo preto e ganhe uma peça', ['g5e5']),
      lance(F('Ka3 kg7 Be7 Rd4 ng5 rd5 pe6'), 'Tire o defensor do cavalo preto e ganhe uma peça', ['d4d5']),
      mc('Na remoção do defensor, o primeiro lance captura…', ['A peça que defende', 'A peça defendida'], 0),
      lance(F('Kb1 kh6 Bf1 Rc5 nc6 bb5 pa6'), 'Tire o defensor do cavalo preto e ganhe uma peça', ['f1b5'])
    ]),
    avaliacao: [
      lance(F('Kc2 ka7 Bc6 Rg5 ne4 re5 pf6'), 'Tire o defensor do cavalo preto e ganhe uma peça', ['g5e5']),
      lance(F('Kd2 kf6 Bd6 Rg2 nf4 rg4 ph5'), 'Tire o defensor do cavalo preto e ganhe uma peça', ['g2g4']),
      lance(F('Kg2 kd8 Nh5 Ra4 bf4 re4 pf5'), 'Tire o defensor do bispo preto e ganhe uma peça', ['a4e4']),
      mc('Por que a remoção do defensor funciona?', ['A peça que estava protegida fica pendurada', 'Porque a torre vale mais'], 0)
    ] });
}
{
  const D = F('Kg2 ke8 Rd7 Bh6 rf8 nd8'), D2 = depoisDe(['d7d8', 'e8d8'], D);
  aula({ titulo: 'Desvio: tire o defensor do lugar', icone: '↪️', ilustra: 'escudo',
    objetivo: 'Obrigar uma peça defensora (muitas vezes o rei) a sair do lugar com um xeque ou um sacrifício.',
    atividade: 'Partidas com o desafio do "puxa e empurra": procurar um xeque que obriga o rei dele a sair de perto de uma peça.',
    abertura: 'Se não dá para capturar o defensor, a gente obriga ele a sair do lugar!',
    teoria: [
      passo(D, 'O rei preto defende a torre preta de f8. O bispo branco ataca, mas o rei protege.', { pose: 'apresentando', ilustra: 'escudo', setas: [verm('h6', 'f8')], destaques: cor(['e8'], 'azul') }),
      passo(D, '**Desvio**: a torre branca captura em d8 com xeque, e o rei preto é obrigado a capturar.', { animacao: ['d7d8', 'e8d8'] }),
      passo(D2, 'O rei saiu de perto da torre. Agora o bispo branco captura em f8!', { animacao: ['h6f8'] }),
      passo(F('Kh1 ke6 Qd2 Bg6 qd7'), 'Sua vez: o rei preto defende a dama preta. Desvie o rei com o bispo branco!', { pose: 'curioso', interativo: { lance: 'g6f5', acerto: 'Desvio!' } }),
      passo(ini, 'O desvio quase sempre é um **sacrifício**: você entrega uma peça, mas ganha uma maior.', { pose: 'atencao' }),
      passo(ini, 'Resumo: quem está defendendo? Dá para obrigar essa peça a sair do lugar com um xeque?', { pose: 'aprovando' })
    ],
    exercicios: ex('Desvio', [
      lance(F('Ka1 kf6 Qe1 Bd2 qe7'), 'Desvie o rei preto e ganhe a dama preta', ['d2g5']),
      lance(F('Ke2 kf7 Qh8 Bc8 qg8'), 'Desvie o rei preto e ganhe a dama preta', ['c8e6']),
      lance(F('Kh2 kd6 Qa7 Ba1 qc7'), 'Desvie o rei preto e ganhe a dama preta', ['a1e5']),
      mc('No desvio, o seu primeiro lance costuma ser…', ['Um sacrifício com xeque', 'Um lance de peão'], 0),
      lance(F('Kd1 kc6 Qh7 Rd2 qb7'), 'Desvie o rei preto e ganhe a dama preta', ['d2d6'])
    ]),
    avaliacao: [
      lance(F('Kd1 kf7 Qd3 Bb5 rg6'), 'Desvie o rei preto e ganhe a torre preta', ['b5e8']),
      lance(F('Ke1 kc6 Qg1 Rf7 qc5'), 'Desvie o rei preto e ganhe a dama preta', ['f7c7']),
      lance(F('Kg2 kd6 Qc3 Bf6 rc5'), 'Desvie o rei preto e ganhe a torre preta', ['f6e7']),
      lance(F('Kh3 kg6 Qc3 Rb5 qg7'), 'Desvie o rei preto e ganhe a dama preta', ['b5g5'])
    ] });
}
{
  const T = F('Kd3 ke8 Rc5 Qc2 ra1 qa8'), T2 = depoisDe(['c5c8', 'a8c8'], T);
  aula({ titulo: 'Atração: puxe a peça para a armadilha', icone: '🧲', ilustra: 'alvo',
    objetivo: 'Oferecer uma peça para atrair a dama (ou outra peça) do adversário para uma casa onde ela é capturada.',
    atividade: 'Partidas com o "ímã": quando a dama dele estiver numa linha com o rei, a dupla procura um jeito de atraí-la.',
    abertura: 'Hoje a gente usa um ímã: puxa a peça dele para a armadilha!',
    teoria: [
      passo(T, 'A dama preta está longe e segura. Será que dá para **atrair** ela para perto?', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(T, 'A torre branca dá xeque em c8. A dama preta captura… e cai na armadilha!', { animacao: ['c5c8', 'a8c8'] }),
      passo(T2, 'A dama branca captura a dama preta em c8 com xeque. Torre por dama: ótimo negócio!', { animacao: ['c2c8'] }),
      passo(F('Ka2 ka7 Qe4 Be5 qg1'), 'Sua vez: ofereça o bispo branco com xeque e atraia a dama preta!', { pose: 'curioso', interativo: { lance: 'e5d4', acerto: 'Atraída!' } }),
      passo(ini, 'Resumo: a peça dele está na linha da sua dama? Ofereça uma isca com xeque!', { pose: 'aprovando' })
    ],
    exercicios: ex('Atração', [
      lance(F('Kb3 kh8 Qf1 Be7 qd4'), ACHE, ['e7f6']),
      lance(F('Kd3 kh8 Rd6 Qf4 ra8 qh1'), ACHE, ['d6h6']),
      lance(F('Ke3 kc6 Qh7 Bd3 qg2'), ACHE, ['d3e4']),
      mc('Na atração, a isca é…', ['Uma peça que você oferece', 'O seu rei'], 0),
      lance(F('Kf3 kd7 Qh5 Ba6 qa4'), ACHE, ['a6b5'])
    ]),
    avaliacao: [
      lance(F('Ka1 kd6 Rf1 Qc3 rg4 qh6'), ACHE, ['f1f6']),
      lance(F('Kb3 kh6 Qd8 Ba5 qc1'), ACHE, ['a5d2']),
      lance(F('Ke1 kb8 Rh4 Bd2 rf6 nf2'), ACHE, ['d2f4']),
      mc('Desvio e atração são parecidos porque…', ['Os dois obrigam uma peça dele a ir para onde você quer', 'Os dois são lances de rei'], 0)
    ] });
}
{
  const C = F('Kg1 ke8 Rc1 Nc4 qc8');
  aula({ titulo: 'Combinações: duas táticas juntas', icone: '🧩', ilustra: 'tres',
    objetivo: 'Reconhecer jogadas que juntam duas táticas, como garfo com ataque descoberto ou garfo com xeque duplo.',
    atividade: 'Partidas com o "combo": quem fizer uma jogada com duas táticas juntas explica para a turma no fim.',
    abertura: 'Uma tática é bom. Duas juntas é um combo!',
    teoria: [
      passo(C, 'Às vezes uma jogada junta **duas táticas**. Isso é uma **combinação**!', { pose: 'apresentando', ilustra: 'tres' }),
      passo(C, 'O cavalo branco pula para d6: dá xeque, ataca a dama… e ainda descobre a torre branca!', { animacao: ['c4d6'] }),
      passo(F('Kd3 kc7 Bd2 Ne3 rf4'), 'Sua vez: ache o combo do cavalo branco!', { pose: 'curioso', interativo: { lance: 'e3d5', acerto: 'Combo!' } }),
      passo(ini, 'Resumo: depois de achar uma tática, olhe de novo. Pode ter mais uma escondida!', { pose: 'aprovando' })
    ],
    exercicios: ex('Combos', [
      lance(F('Kd1 kc6 Qh3 Nf5 re6'), ACHE, ['f5d4']),
      lance(F('Ke1 kd7 Bg2 Ne4 qd5 rf7'), ACHE, ['e4f6']),
      lance(F('Kb3 kg7 Bf2 Ne3 qd4 rh6'), ACHE, ['e3f5']),
      mc('Uma combinação é…', ['Uma jogada (ou sequência) que junta táticas', 'Uma abertura famosa'], 0),
      lance(F('Kd1 ke6 Bc8 Nd7 rg6'), ACHE, ['d7f8'])
    ]),
    avaliacao: [
      lance(F('Kb3 kd6 Bb4 Nc5 rf6'), ACHE, ['c5e4']),
      lance(F('Kh2 kd5 Rd8 Nd7 qe4'), ACHE, ['d7f6']),
      lance(F('Kh1 kg7 Ba8 Rb8 ne4 rb4 pa5'), ACHE, ['b8b4']),
      mc('Achou uma tática. E agora?', ['Olhar de novo: pode ter outra melhor', 'Jogar na hora, sem pensar'], 0)
    ] });
}
{
  const P = F('Ke1 ka7 Qb1 nb5 bf5 pe6');
  aula({ titulo: 'Confira antes de capturar', icone: '🔍', ilustra: 'lupa',
    objetivo: 'Antes de capturar, conferir se a peça está mesmo sem defesa, para não cair em armadilhas.',
    atividade: 'Partidas com a "conferência": antes de toda captura, o aluno diz em voz alta quem defende a peça.',
    abertura: 'Peça de graça? Confira antes: pode ser uma armadilha!',
    teoria: [
      passo(P, 'A dama branca ataca o cavalo preto e o bispo preto. Qual capturar?', { pose: 'pensativo', ilustra: 'lupa', setas: [verm('b1', 'b5'), verm('b1', 'f5')] }),
      passo(P, 'O bispo preto tem um guarda-costas: o peão preto de e6. Capturar ali perde a dama!', { pose: 'atencao', destaques: cor(['e6'], 'azul') }),
      passo(P, 'Sua vez: capture a peça que está realmente sem defesa!', { pose: 'curioso', interativo: { lance: 'b1b5', acerto: 'Conferiu e acertou!' } }),
      passo(ini, 'Resumo: antes de capturar, pergunte: **quem defende essa peça?**', { pose: 'aprovando' })
    ],
    exercicios: ex('Confira', [
      lance(F('Kc2 ka8 Qf5 ne5 bd7 pa6'), 'Ganhe uma peça: capture a que está sem defesa', ['f5e5']),
      lance(F('Kf1 kg6 Rb3 nb5 bc3 pd4'), 'Ganhe uma peça: capture a que está sem defesa', ['b3b5']),
      mc('A dama branca pode capturar o bispo preto de f5?', ['Não: o peão preto recaptura e eu perco a dama', 'Sim, o bispo está de graça'], 0, null, { fen: F('Kc1 ka7 Qc2 nb5 bf5 pe6') }),
      lance(F('Kb3 kb8 Qe6 rd7 nb6 pb7'), 'Ganhe uma peça: capture a que está sem defesa', ['e6b6']),
      mc('Antes de capturar, a pergunta é…', ['Quem defende essa peça?', 'Quantos lances faltam?'], 0)
    ]),
    avaliacao: [
      lance(F('Kh2 kb6 Rg2 ng7 bb2 pb4'), 'Ganhe uma peça: capture a que está sem defesa', ['g2b2']),
      lance(F('Kh1 kh7 Qh2 re5 nh5 pf7'), 'Ganhe uma peça: capture a que está sem defesa', ['h2e5']),
      lance(F('Ke1 ke8 Bb7 Re6 nc8 be7 pg4'), 'Ganhe uma peça: capture a que está sem defesa', ['b7c8']),
      mc('Uma peça atacada e defendida por um peão…', ['Não está de graça', 'Está sempre de graça'], 0)
    ] });
}
{
  const S = F('Kg1 kg8 Rb1 Nc3 nb8 re8 be4 pg7 ph7 Pg2 Ph2'), Z = F('Kg1 Qd1 Pb2 Pg2 Ph2 kg8 bc3 ra8 pg7 ph7');
  aula({ titulo: 'Sobrecarga e lance intermediário', icone: '🏋️', ilustra: 'alvo',
    objetivo: 'Reconhecer a peça sobrecarregada (que defende duas coisas ao mesmo tempo) e, antes de recapturar, procurar um lance mais forte.',
    atividade: 'Partidas com duas perguntas antes de cada lance: "tem peça dele fazendo dois trabalhos?" e "antes de recapturar, tenho um xeque?"',
    abertura: 'Uma peça que faz dois trabalhos ao mesmo tempo acaba não fazendo nenhum!',
    teoria: [
      passo(ini, 'Duas táticas novas: a **sobrecarga** e o **lance intermediário**.', { pose: 'apresentando', ilustra: 'alvo' }),
      passo(S, 'A torre preta faz **dois trabalhos**: defende o cavalo preto de b8 e o bispo preto de e4. Ela está **sobrecarregada**.', { pose: 'pensativo', destaques: [...cor(['e8'], 'amarelo'), ...cor(['b8', 'e4'], 'azul')] }),
      passo(S, 'O cavalo branco captura o bispo. Se a torre preta recaptura, abandona o cavalo, e a torre branca captura em b8 com xeque!', { animacao: ['c3e4', 'e8e4', 'b1b8'] }),
      passo(F('Kg1 kg8 Rd1 Nh4 nd5 bf5 pe6 pg7 ph7 Pg2 Ph2'), 'Sua vez: o peão preto de e6 defende o cavalo e o bispo. Sobrecarregue o peão e ganhe uma peça!', { pose: 'curioso', interativo: { lance: 'h4f5', acerto: 'Sobrecarga!' } }),
      passo(Z, 'Agora o **lance intermediário**. O bispo preto acabou de capturar o cavalo branco em c3. Recapturar com o peão é o lance "automático"…', { pose: 'pensativo', setas: [{ de: 'b2', para: 'c3', cor: 'azul' }] }),
      passo(Z, '…mas antes vem um xeque que ataca a torre preta! A dama branca captura a torre, e o bispo de c3 continua lá para depois.', { animacao: ['d1d5', 'g8h8', 'd5a8'] }),
      passo(F('Kg1 Nb5 Pf3 Pg2 Ph2 ke8 ne4 ra8 pf7 pg7 ph7'), 'Sua vez: o cavalo preto acabou de capturar em e4. Antes de recapturar, ache o xeque que ganha a torre!', { pose: 'curioso', interativo: { lance: 'b5c7', acerto: 'Lance intermediário!' } }),
      passo(ini, 'Resumo: procure a peça que faz dois trabalhos. E antes de recapturar, olhe os xeques!', { pose: 'aprovando' })
    ],
    exercicios: ex('Sobrecarga e lance intermediário', [
      lance(F('Kb1 kb8 Rg1 Nf3 ng8 rd8 bd4 pb7 pa7 Pb2 Pa2'), 'A torre preta defende duas peças. Ache a tática das brancas', ['f3d4']),
      lance(F('Kg1 Ra1 Bg4 ra8 na5 bc8 Pg2 Ph2 pg7 ph7 kg8'), 'A torre preta defende duas peças. Ache a tática das brancas', ['g4c8']),
      lance(F('Kg1 Nf5 Pb2 Pg2 Ph2 Pf2 kg8 bc3 rc8 pf7 pg7 ph7'), 'O bispo preto acabou de capturar em c3. Ache o lance mais forte das brancas', ['f5e7']),
      mc('Uma peça sobrecarregada é a que…', ['Defende duas coisas ao mesmo tempo', 'Já foi capturada', 'Está no canto do tabuleiro'], 0),
      lance(F('Kb1 kb8 Re1 Na4 ne5 bc5 pd6 pb7 pa7 Pb2 Pa2'), 'O peão preto defende duas peças. Ache a tática das brancas', ['a4c5'])
    ]),
    avaliacao: [
      lance(F('Kb1 Rh1 Bb4 rh8 nh5 bf8 Pb2 Pa2 pb7 pa7 kb8'), 'A torre preta defende duas peças. Ache a tática das brancas', ['b4f8']),
      lance(F('Kg1 Nd5 Pb2 Pg2 Ph2 Pf2 kg8 bc3 rc8 pf7 pg7 ph7'), 'O bispo preto acabou de capturar em c3. Ache o lance mais forte das brancas', ['d5e7']),
      mc('O adversário capturou uma peça sua. Antes de recapturar, o que você olha?', ['Se existe um xeque ou uma ameaça mais forte', 'Nada: recapturar é sempre o melhor'], 0),
      mc('Na sobrecarga, qual peça você captura primeiro?', ['Uma das peças que a sobrecarregada defende', 'O rei'], 0)
    ] });
}
{
  const X1 = F('Kh1 ka7 Qe1 nb3 ba2');
  aula({ titulo: 'O xeque que ganha peça', icone: '⚔️', ilustra: 'coroa',
    objetivo: 'Olhar todos os xeques da posição: muitos deles atacam outra peça ao mesmo tempo.',
    atividade: 'Partidas com a "lista de xeques": antes de jogar, o aluno conta quantos xeques ele tem.',
    abertura: 'Todo xeque merece uma olhada: alguns ganham peça!',
    teoria: [
      passo(ini, 'Todo **xeque** merece uma olhada. Muitos xeques atacam outra peça ao mesmo tempo!', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(X1, 'A dama branca dá xeque em f2 e, de lá, ataca o cavalo preto. Depois que o rei foge, ela captura.', { animacao: ['e1f2'] }),
      passo(F('Ke2 kf8 Qd7 na3 bg1'), 'Sua vez: ache o xeque da dama branca que ganha uma peça!', { pose: 'curioso', interativo: { lance: 'd7d6', acerto: 'Xeque e ataque!' } }),
      passo(ini, 'Resumo: liste os xeques. Algum deles ataca outra peça? Então ganhe!', { pose: 'aprovando' })
    ],
    exercicios: ex('Xeques que ganham', [
      lance(F('Kf3 kg7 Qa5 nb1 bc4'), ACHE, ['a5a1']),
      lance(F('Ke1 kg7 Bh2 rd4 ne4'), ACHE, ['h2e5']),
      lance(F('Ka2 kb8 Rf4 ng8 bd3'), ACHE, ['f4f8']),
      mc('Por que um xeque com ataque a outra peça é tão forte?', ['O adversário precisa salvar o rei primeiro', 'Porque o xeque vale 10 pontos'], 0),
      lance(F('Kd1 kh7 Qh2 Nh3 re6'), ACHE, ['h3g5'])
    ]),
    avaliacao: [
      lance(F('Kb1 ka7 Bg5 Ne7 qd8 re6'), ACHE, ['e7c6']),
      lance(F('Ka2 kc8 Be4 Nd5 rc6 nb6'), ACHE, ['d5e7']),
      lance(F('Ka3 kd8 Rh5 Ng5 qe5 ba6'), ACHE, ['g5f7']),
      mc('Qual é a primeira coisa a procurar numa posição?', ['Os xeques', 'Os lances de peão'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão e torneio do 3º bimestre', icone: '🏆', ilustra: 'coroa',
    objetivo: 'Revisar remoção do defensor, desvio e atração, e jogar o torneio do bimestre.',
    atividade: 'Torneio do bimestre em 4 rodadas (sistema suíço), com anotação. No fim, cada aluno mostra a melhor tática da sua partida.',
    abertura: 'Revisão rápida e depois: torneio!',
    teoria: [
      passo(ini, 'Neste bimestre: **remoção do defensor**, **desvio**, **atração** e **combinações**.', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(F('Kh1 kg7 Ng2 Rd1 nd7 be3 pd4'), 'O cavalo branco captura o bispo e o peão preto recaptura: a coluna d se abre para a torre branca!', { animacao: ['g2e3', 'd4e3', 'd1d7'] }),
      passo(ini, 'Resumo: quem defende? Dá para capturar, desviar ou atrair? Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Revisão', [
      lance(F('Kh1 kg6 Bf1 Rb5 nd3 rb4 pe4'), ACHE, ['f1d3']),
      lance(F('Ka3 ke8 Nh7 Rh4 nd4 bf6 pe7'), ACHE, ['h7f6']),
      lance(F('Kh2 ka7 Nd3 Rc4 ne5 bc6 pf6'), ACHE, ['d3e5']),
      lance(F('Kc2 kf6 Qh2 Ba5 qe5'), ACHE, ['a5c3']),
      lance(F('Ka3 kg8 Qe1 ne7 bg5 pg3'), 'Ganhe uma peça: capture a que está sem defesa', ['e1g3'])
    ]),
    avaliacao: [
      lance(F('Kd2 ke8 Nb2 Rf5 nd3 be5 pe4'), ACHE, ['b2d3']),
      lance(F('Kc3 kh7 Qg2 Bb7 qg6'), ACHE, ['b7e4']),
      lance(F('Ka1 ka7 Qe5 rg3 nb5 pa6'), 'Ganhe uma peça: capture a que está sem defesa', ['e5g3']),
      lance(F('Kg3 kc6 Qh1 Bd1 qd5'), ACHE, ['d1f3'])
    ] });
}
};
