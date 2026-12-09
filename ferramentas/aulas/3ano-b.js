// 3º ano, aulas 17 a 32: remoção do defensor e desvio (3º bimestre); mate em 1 e mate em 2 (4º bimestre).
'use strict';
const { F, depoisDe, passo, cor, mc, lance } = require('./base');

const A = [];
const aula = a => A.push(a);
const ini = 'inicial';
const ex = (instrucao, itens) => ({ instrucao, itens });
const verm = (de, para) => ({ de, para, cor: 'vermelho' });
const M1 = 'Dê xeque-mate em 1 lance', M2 = 'Dê xeque-mate em 2 lances';

// ================================================================ 3º BIMESTRE: remoção do defensor e desvio
// (aulas 17 a 24: veja o bloco logo abaixo)
require('./3ano-c')(aula);

// ================================================================ 4º BIMESTRE: mate em 1 e mate em 2
{
  const M = F('Kg3 kh8 Qc7 Nf8');
  aula({ titulo: 'Mate em 1: olhe todos os xeques', icone: '👑', ilustra: 'coroa',
    objetivo: 'Achar o mate em 1 com um método: listar todos os xeques e conferir se o rei consegue fugir, tapar ou capturar.',
    atividade: 'Partidas com o "detetive do mate": antes de cada lance, o aluno confere se tem algum xeque que é mate.',
    abertura: 'Existe um lance que termina o jogo. Como achar?',
    teoria: [
      passo(ini, 'No **mate em 1**, um único lance termina o jogo. Como achar esse lance?', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(M, 'Primeiro, liste **todos os xeques**: os da dama branca e os do cavalo branco.', { pose: 'pensativo', destaques: cor(['c7', 'f8'], 'amarelo') }),
      passo(M, 'Para cada xeque, pergunte: o rei preto pode **fugir**, **tapar** ou **capturar**? Se não pode nada, é mate!', { pose: 'atencao' }),
      passo(M, 'Sua vez: ache o xeque que é mate!', { pose: 'curioso', interativo: { lance: 'c7h7', acerto: 'Xeque-mate!' } }),
      passo(ini, 'Resumo: todos os xeques, um por um. Fugir, tapar ou capturar? Nada? Mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate em 1', [
      lance(F('Kc2 ka8 Qd4 Nb5'), M1, ['d4a7']),
      lance(F('Ka1 kf8 Qc4 Nd8'), M1, ['c4f7']),
      lance(F('Ka3 kh8 Qa7 Nf5'), M1, ['a7g7']),
      mc('Para conferir se um xeque é mate, perguntamos se o rei pode…', ['Fugir, tapar ou capturar', 'Rocar ou promover'], 0),
      lance(F('Kg3 ka7 Qb4 Nd8'), M1, ['b4b7'])
    ]),
    avaliacao: [
      lance(F('Kb3 ke8 Qc7 Nf5'), M1, ['c7e7']),
      lance(F('Kg3 ka6 Qb1 Na4'), M1, ['b1b6']),
      lance(F('Kb1 kh8 Qg6 Nh5'), M1, ['g6g7']),
      mc('Qual é o primeiro passo para achar um mate em 1?', ['Listar todos os xeques', 'Capturar a peça mais perto'], 0)
    ] });
}
{
  const C = F('kg8 pf7 pg7 ph7 Ke3 Rc2 nb5');
  aula({ titulo: 'Mate em 1 na última fileira', icone: '🚪', ilustra: 'castelo',
    objetivo: 'Reconhecer o mate do corredor: o rei preso atrás dos próprios peões leva mate na última fileira.',
    atividade: 'Partidas com a "porta fechada": cada aluno confere, de tempos em tempos, se o próprio rei tem uma casa de fuga.',
    abertura: 'O rei atrás dos peões pode ficar trancado. É o mate do corredor!',
    teoria: [
      passo(C, 'O rei preto está atrás dos próprios peões: ele não tem para onde ir.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['f7', 'g7', 'h7'], 'vermelho') }),
      passo(C, 'Uma torre ou a dama na última fileira dá mate. É o **mate do corredor**!', { pose: 'atencao', setas: [verm('c2', 'c8')] }),
      passo(C, 'Sua vez: dê o mate do corredor com a torre branca!', { pose: 'curioso', interativo: { lance: 'c2c8', acerto: 'Mate do corredor!' } }),
      passo(F('kh8 ph7 pg7 Kc2 Rb4 Bb2'), 'Com o rei no canto, até dois peões bastam para trancar a porta.', { destaques: cor(['g7', 'h7'], 'vermelho') }),
      passo(ini, 'Resumo: rei trancado atrás dos peões? Procure a última fileira!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate do corredor', [
      lance(F('kg8 pf7 pg7 ph7 Kg2 Ra3 nd3'), M1, ['a3a8']),
      lance(F('kg8 pf7 pg7 ph7 Kb3 Re3 nb2'), M1, ['e3e8']),
      lance(F('kh8 ph7 pg7 Kc1 Rb5 Bc5'), M1, ['b5b8']),
      mc('No mate do corredor, quem tranca o rei?', ['Os próprios peões dele', 'Os peões do adversário'], 0),
      lance(F('kg8 pf7 pg7 ph7 Kg3 Rb4 nh3'), M1, ['b4b8'])
    ]),
    avaliacao: [
      lance(F('kg8 pf7 pg7 ph7 Kd3 Re5 nh2'), M1, ['e5e8']),
      lance(F('kh8 ph7 pg7 Kd1 Rd7 Bh1'), M1, ['d7d8']),
      lance(F('kg8 pf7 pg7 ph7 Kg1 Ra6 nh1'), M1, ['a6a8']),
      mc('Como evitar levar o mate do corredor?', ['Abrir uma casa de fuga para o rei', 'Avançar todos os peões do outro lado'], 0)
    ] });
}
{
  aula({ titulo: 'Mate com duas peças', icone: '🤝', ilustra: 'tres',
    objetivo: 'Dar mate com duas peças trabalhando juntas: dama e cavalo, torre e bispo, duas torres.',
    atividade: 'Partidas em que cada aluno tenta levar duas peças para perto do rei adversário antes de atacar.',
    abertura: 'Uma peça sozinha raramente dá mate. Duas juntas, sim!',
    teoria: [
      passo(ini, 'Uma peça sozinha raramente dá mate. **Duas peças juntas** são muito mais fortes!', { pose: 'apresentando', ilustra: 'tres' }),
      passo(F('Kc2 kb8 Qh1 Na5'), 'Dama e cavalo: o cavalo branco protege a casa, e a dama branca dá o mate colada no rei.', { animacao: ['h1b7'] }),
      passo(F('Kc3 ka8 Rc7 Re3'), 'Duas torres: uma tranca a fileira, a outra dá o mate.', { animacao: ['e3e8'] }),
      passo(F('Kc1 kf8 Qc7 Ng5'), 'Sua vez: dê o mate com a dama branca, protegida pelo cavalo!', { pose: 'curioso', interativo: { lance: 'c7f7', acerto: 'Trabalho em equipe!' } }),
      passo(ini, 'Resumo: traga duas peças para perto do rei. Uma protege, a outra dá o mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Duas peças', [
      lance(F('Ke3 ka6 Rb4 Rf1'), M1, ['f1a1']),
      lance(F('Kg2 kh6 Qb1 Nh4'), M1, ['b1g6']),
      lance(F('kh8 ph7 pg7 Kb1 Re6 Bc6'), M1, ['e6e8']),
      lance(F('Kd3 ka8 Rb1 Re5'), M1, ['e5a5']),
      mc('Por que a dama colada no rei não é capturada?', ['Outra peça protege a dama', 'O rei não pode capturar a dama'], 0)
    ]),
    avaliacao: [
      lance(F('Kb1 kf8 Qd5 Ng5'), M1, ['d5f7']),
      lance(F('Kh3 ka7 Rg1 Rb5'), M1, ['g1a1']),
      lance(F('kh8 ph7 pg7 Kc2 Rf3 Bc7'), M1, ['f3f8']),
      lance(F('Ka2 kh7 Qg2 Ne6'), M1, ['g2g7'])
    ] });
}
{
  const R = F('Kc1 kc8 Rb2 Rg3'), R2 = depoisDe(['g3g7', 'c8d8'], R);
  aula({ titulo: 'Mate em 2: xeque, resposta e mate', icone: '2️⃣', ilustra: 'escada',
    objetivo: 'Achar o mate em 2: um primeiro lance forte (quase sempre xeque), a resposta obrigatória e o mate.',
    atividade: 'Partidas com o desafio do "dois lances à frente": antes de dar xeque, o aluno diz como o adversário vai responder.',
    abertura: 'Agora a gente pensa dois lances à frente!',
    teoria: [
      passo(ini, 'No **mate em 2**, você joga, o adversário responde, e você dá o mate.', { pose: 'apresentando', ilustra: 'escada' }),
      passo(R, 'A torre branca dá xeque em g7. O rei preto só tem uma resposta: ir para a última fileira.', { animacao: ['g3g7', 'c8d8'] }),
      passo(R2, 'Agora a outra torre branca dá o mate em b8!', { animacao: ['b2b8'] }),
      passo(F('Kb3 kb8 Rc3 Rd2'), 'Sua vez: dê o mate em 2 com as torres brancas. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'd2d7', acerto: 'Primeiro lance certo! O mate vem a seguir.' } }),
      passo(ini, 'Dica: o melhor primeiro lance deixa o rei com uma resposta só, e aí o mate fica fácil.', { pose: 'atencao' }),
      passo(ini, 'Resumo: xeque, resposta, mate. Pense sempre na resposta do adversário!', { pose: 'aprovando' })
    ],
    exercicios: ex('Mate em 2', [
      lance(F('Ka2 ka7 Rc6 Rg3'), M2, ['g3b3', 'a7a8', 'c6a6']),
      lance(F('Kb2 kc8 Rf1 Rd2'), M2, ['f1f7', 'c8b8', 'd2d8']),
      lance(F('Kc3 kc8 Qa1 Rb4'), M2, ['a1a7', 'c8d8', 'b4b8']),
      mc('No mate em 2, o primeiro lance quase sempre é…', ['Um xeque que deixa o rei com poucas casas', 'Um lance de peão'], 0),
      lance(F('Kc2 ke8 Rb4 Rf1'), M2, ['b4b7', 'e8d8', 'f1f8'])
    ]),
    avaliacao: [
      lance(F('Kb3 ka7 Qf5 Re1'), M2, ['f5b5', 'a7a8', 'e1a1']),
      lance(F('Kd1 kd8 Rc2 Ra4'), M2, ['a4a7', 'd8e8', 'c2c8']),
      lance(F('Kg3 kg8 Rf3 Rb4'), M2, ['b4b7', 'g8h8', 'f3f8']),
      lance(F('Kd3 ka6 Qf5 Rh2'), M2, ['h2b2', 'a6a7', 'f5a5'])
    ] });
}
{
  const T = F('kg8 pf7 pg7 ph7 Ka3 Rb3 Rc3 rc7'), T2 = depoisDe(['b3b8', 'c7c8'], T);
  aula({ titulo: 'Mate em 2 na última fileira', icone: '🧱', ilustra: 'castelo',
    objetivo: 'Dar mate em 2 na última fileira quando o adversário consegue tapar o primeiro xeque.',
    atividade: 'Partidas com a "porta dupla": quem tiver duas peças pesadas mirando a última fileira avisa a dupla e tenta o mate.',
    abertura: 'Ele tapou o xeque? Então vem o segundo!',
    teoria: [
      passo(T, 'O rei preto está trancado, mas a torre preta pode **tapar** o xeque na última fileira.', { pose: 'apresentando', ilustra: 'castelo', destaques: cor(['c7'], 'azul') }),
      passo(T, 'A torre branca dá xeque em b8, e a torre preta tapa em c8.', { animacao: ['b3b8', 'c7c8'] }),
      passo(T2, 'Agora a outra torre branca captura em c8: é mate! Duas peças contra uma defensora.', { animacao: ['b8c8'] }),
      passo(F('kh8 pg7 ph7 Kh2 Qb1 Rh1 re1'), 'Sua vez: dê o mate em 2 na última fileira. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'b1b8', acerto: 'Isso! Agora ele tapa e você dá o mate.' } }),
      passo(ini, 'Resumo: conte atacantes e defensores da última fileira. Se você tem mais, é mate!', { pose: 'aprovando' })
    ],
    exercicios: ex('Última fileira', [
      lance(F('kg8 pf7 pg7 ph7 Kb1 Rh2 Ra7 rc5'), M2, ['a7a8', 'c5c8', 'a8c8']),
      lance(F('kh8 pg7 ph7 Kb1 Qa3 Rg1 rf4'), M2, ['a3a8', 'f4f8', 'a8f8']),
      lance(F('kg8 pf7 pg7 ph7 Ka1 Rh5 Rc4 rd7'), M2, ['c4c8', 'd7d8', 'c8d8']),
      mc('Quando o adversário tapa o xeque, o que dá o mate?', ['A segunda peça, capturando quem tapou', 'O rei'], 0),
      lance(F('kh8 pg7 ph7 Ka3 Qc3 Rc2 rd2'), M2, ['c3c8', 'd2d8', 'c8d8'])
    ]),
    avaliacao: [
      lance(F('kg8 pf7 pg7 ph7 Kc1 Rf6 Rc3 re6'), M2, ['c3c8', 'e6e8', 'c8e8']),
      lance(F('kh8 pg7 ph7 Kd1 Qg6 Rd3 rf7'), M2, ['d3d8', 'f7f8', 'd8f8']),
      lance(F('kg8 pf7 pg7 ph7 Kb1 Rc3 Rd1 rd5'), M2, ['c3c8', 'd5d8', 'c8d8']),
      lance(F('kh8 pg7 ph7 Kf1 Qg1 Rb3 rc6'), M2, ['b3b8', 'c6c8', 'b8c8'])
    ] });
}
{
  const D = F('Kg1 kg8 Pf2 Pg2 Ph2 Na4 rd8 pf7 pg7 ph7');
  aula({ titulo: 'Defesa contra o mate', icone: '🛡️', ilustra: 'escudo',
    objetivo: 'Ver a ameaça de mate do adversário e se defender: abrir uma casa de fuga ou cobrir a última fileira.',
    atividade: 'Partidas com o "alarme do mate": antes de cada lance, o aluno confere se o adversário ameaça mate em 1.',
    abertura: 'Quem sabe dar mate também precisa saber se defender!',
    teoria: [
      passo(ini, 'Quem sabe dar mate também precisa saber se **defender** do mate!', { pose: 'apresentando', ilustra: 'escudo' }),
      passo(D, 'A torre preta ameaça ir para d1 e dar o mate do corredor no rei branco.', { pose: 'atencao', setas: [verm('d8', 'd1')] }),
      passo(D, 'Defesa 1: abra uma **janela**. Sua vez: leve o peão branco até ==h3==.', { pose: 'curioso', interativo: { lance: 'h2h3', acerto: 'Agora o rei tem por onde fugir!' } }),
      passo(F('Kg1 kh8 Pf2 Pg2 Ph2 Ra7 re8 pf7 pg7 ph7'), 'Defesa 2: **cubra** a última fileira. Sua vez: leve a torre branca até ==a1==.', { pose: 'curioso', interativo: { lance: 'a7a1', acerto: 'Fileira protegida!' } }),
      passo(ini, 'Resumo: a cada lance dele, pergunte: ele ameaça mate? Se sim, abra a janela ou cubra a fileira!', { pose: 'aprovando' })
    ],
    exercicios: ex('Defenda-se', [
      lance(F('Kg1 kg8 Pf2 Pg2 Ph2 Nb4 rc8 pf7 pg7 ph7'), 'Defenda-se: abra uma janela com o peão branco até g3', ['g2g3']),
      lance(F('Kh1 kg8 Pf2 Pg2 Ph2 Ra7 rd8 pf7 pg7 ph7'), 'Defenda-se: leve a torre branca para a1', ['a7a1']),
      mc('O que a torre preta ameaça?', ['Mate na primeira fileira', 'Capturar um peão branco'], 0, null, { fen: F('Kg1 kg8 Pf2 Pg2 Ph2 Nc5 re8 pf7 pg7 ph7') }),
      mc('Qual é a pergunta do alarme do mate?', ['Ele ameaça mate em 1?', 'Quantos peões ele tem?'], 0),
      mc('Uma "janela" para o rei é…', ['Uma casa de fuga aberta por um peão', 'Uma torre na última fileira'], 0)
    ]),
    avaliacao: [
      lance(F('Kg1 kg8 Pf2 Pg2 Ph2 Nd4 rb8 pf7 pg7 ph7'), 'Defenda-se: abra uma janela com o peão branco até h3', ['h2h3']),
      mc('Qual destes lances NÃO evita o mate?', ['Bispo branco para f3', 'Peão branco para h3', 'Peão branco para g3'], 0, 'Depois de Bf3, a torre preta dá xeque em e1 e o bispo não consegue tapar.', { fen: F('Kg1 kg8 Pf2 Pg2 Ph2 Bb7 re8 pf7 pg7 ph7') }),
      lance(F('Kg1 kh8 Pf2 Pg2 Ph2 Rb6 rc8 pf7 pg7 ph7'), 'Defenda-se: leve a torre branca para b1', ['b6b1']),
      mc('Quando é bom abrir a janela do rei?', ['Quando der tempo, antes que o mate apareça', 'Só depois de levar xeque'], 0)
    ] });
}
{
  aula({ titulo: 'Revisão do ano: festival de táticas', icone: '🎉', ilustra: 'festa',
    objetivo: 'Revisar todas as táticas e mates do ano em um festival de problemas.',
    atividade: 'Festival em equipes: cada equipe resolve problemas no tabuleiro grande e ganha pontos. Depois, partidas livres.',
    abertura: 'Festival de táticas: garfo, cravada, espeto, descoberto, xeque duplo e mates!',
    teoria: [
      passo(ini, 'Neste ano: **garfo**, **cravada**, **espeto**, **descoberto**, **xeque duplo**, **remoção do defensor**, **desvio** e **mates**!', { pose: 'apresentando', ilustra: 'festa' }),
      passo(ini, 'O método vale para tudo: **xeques**, **capturas** e **ameaças**, nessa ordem.', { pose: 'pensativo' }),
      passo(F('Kf2 kf8 Qg5 Rd6'), 'Sua vez: dê o mate em 2. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'd6d7', acerto: 'Primeiro lance certo!' } }),
      passo(ini, 'Resumo: em toda posição tem uma ideia esperando. Procure!', { pose: 'aprovando' })
    ],
    exercicios: ex('Festival', [
      lance(F('Kc3 kh7 Rd5 Rg1'), M1, ['d5h5']),
      lance(F('Kb2 ka8 Rc5 Rb6'), M1, ['c5a5']),
      lance(F('kg8 pf7 pg7 ph7 Kh2 Rc2 nc8'), M1, ['c2c8']),
      lance(F('Kg1 kh6 Qb5 Rb4'), M2, ['b4g4', 'h6h7', 'b5h5']),
      lance(F('Kf2 ke8 Rf5 Rh2'), M2, ['h2h7', 'e8d8', 'f5f8'])
    ]),
    avaliacao: [
      lance(F('Ke1 kh6 Qf7 Nh8'), M1, ['f7g6']),
      lance(F('kh8 ph7 pg7 Ke3 Rd1 Bh4'), M1, ['d1d8']),
      lance(F('Kc3 ke8 Rf6 Ra6'), M2, ['a6a7', 'e8d8', 'f6f8']),
      lance(F('kh8 pg7 ph7 Kc3 Qh2 Rc2 re2'), M2, ['h2b8', 'e2e8', 'b8e8'])
    ] });
}
{
  aula({ titulo: 'Torneio de encerramento', icone: '🏆', ilustra: 'coroa',
    objetivo: 'Jogar o torneio de encerramento do ano usando tudo o que foi aprendido.',
    atividade: 'Torneio de encerramento em 4 ou 5 rodadas (sistema suíço), com anotação e premiação no fim.',
    abertura: 'Último dia do ano: torneio de encerramento!',
    teoria: [
      passo(ini, 'Hoje é o **torneio de encerramento**! Antes, um aquecimento rápido.', { pose: 'apresentando', ilustra: 'coroa' }),
      passo(F('kh8 pg7 ph7 Kb3 Qh2 Rg5 re4'), 'Aquecimento: dê o mate em 2. Eu respondo pelas pretas!', { pose: 'curioso', interativo: { lance: 'h2b8', acerto: 'Aquecido!' } }),
      passo(ini, 'Lembre: a cada lance, **o que ele ameaça?** e **tenho uma tática?** Bom torneio!', { pose: 'aprovando' })
    ],
    exercicios: ex('Aquecimento', [
      lance(F('Kf2 ka6 Rb8 Rd4'), M1, ['d4a4']),
      lance(F('kh8 ph7 pg7 Kf1 Rc1 Ba7'), M1, ['c1c8']),
      lance(F('Kb2 kd8 Rg2 Rb7'), M1, ['g2g8'])
    ]),
    avaliacao: [
      lance(F('Kb1 kf8 Qd7 Ng5'), M1, ['d7f7']),
      lance(F('kh8 pg7 ph7 Ka3 Qa2 Ra4 rf4'), M2, ['a4a8', 'f4f8', 'a8f8'])
    ] });
}

module.exports = A;
