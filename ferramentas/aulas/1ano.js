// 1º ano (6 e 7 anos): a grade do ano letivo, 32 aulas (4 bimestres de 8; a 8ª de cada bimestre é
// revisão ou mini-torneio, e absorve a semana perdida com feriado ou evento da escola).
//
// Ritmo: todas as peças no 1º bimestre (como no currículo do ChessKid, que ensina as seis peças nas
// duas primeiras lições); xeque, mate, roque e a primeira partida completa no 2º; mates básicos e
// segurança das peças no 3º; táticas e finais básicos no 4º.
//
// As aulas são montadas com os passos e exercícios do banco (1ano-a.js e 1ano-b.js, 52 aulas curtas
// já conferidas pelas regras): { de: [[aula do banco, [passos]], ...] }. Cada passo continua sendo
// conferido no gerador e no verificador do site.
'use strict';
const { passo, F, depoisDe, mc, mcEstado, casa, casaPeca, casaAtacada, lance, raios, setasPara, verde, cor, vai } = require('./base');
const BANCO = [...require('./1ano-a'), ...require('./1ano-b')];
const b = n => { const a = BANCO[n - 1]; if (!a) throw new Error('aula do banco inexistente: ' + n); return a; };
// um item da lista pode ser [aula do banco, [índices]] ou um exercício novo escrito aqui mesmo
const pega = (lista, campo) => lista.flatMap(el => {
  if (!Array.isArray(el)) return [el];
  const [n, idx] = el;
  const fonte = campo === 'teoria' ? b(n).teoria : campo === 'exercicios' ? b(n).exercicios.itens : b(n).avaliacao;
  return (idx === 'todos' ? fonte.map((_, i) => i) : idx).map(i => {
    if (!fonte[i]) throw new Error('aula ' + n + ': ' + campo + ' ' + i + ' não existe');
    return fonte[i];
  });
});

const A = [];
// aula inteira do banco (com ajustes opcionais)
const inteira = (n, extra) => {
  const a = Object.assign({}, b(n), extra || {});
  if (extra && extra.trocaEx) { a.exercicios = Object.assign({}, a.exercicios, { itens: a.exercicios.itens.map((x, i) => extra.trocaEx[i] || x) }); delete a.trocaEx; }
  if (extra && extra.trocaDes) { a.avaliacao = a.avaliacao.map((x, i) => extra.trocaDes[i] || x); delete a.trocaDes; }
  A.push(a);
};
// aula juntando partes do banco
function junta(a) {
  const teoria = pega(a.teoria, 'teoria');
  if (a.fim) teoria.push(passo('inicial', a.fim, { pose: 'aprovando' }));
  A.push({ titulo: a.titulo, icone: a.icone, ilustra: a.ilustra, objetivo: a.objetivo, atividade: a.atividade, abertura: a.abertura,
    teoria, exercicios: { instrucao: a.instrucao || 'Pratique', itens: pega(a.exercicios, 'exercicios') }, avaliacao: pega(a.avaliacao, 'avaliacao') });
}

// ================================================================ 1º BIMESTRE: o tabuleiro e todas as peças
junta({ titulo: 'Bem-vindos ao tabuleiro!', icone: '♟️', ilustra: 'festa',
  objetivo: 'Conhecer o jogo e o tabuleiro: dois exércitos, as brancas começam, 64 casas e o canto claro à direita.',
  atividade: 'Cada dupla monta o tabuleiro com o canto claro à direita e conta as casas de uma fileira.',
  abertura: 'Hoje começa uma aventura: vamos conhecer o xadrez e o seu tabuleiro!',
  teoria: [[1, [0, 1, 4, 5, 7]], [2, [0, 1, 2, 5, 6]]],
  fim: 'Resumo: dois exércitos, as brancas começam, e o canto da direita é claro!',
  exercicios: [[1, [0, 3]], [2, [0, 1, 2, 3]]], avaliacao: [[1, [0, 2]], [2, [0, 3]]] });

junta({ titulo: 'Fileiras, colunas, diagonais e o nome das casas', icone: '🗺️', ilustra: 'mapa',
  objetivo: 'Reconhecer fileiras (números), colunas (letras), diagonais e dizer o nome de uma casa.',
  atividade: 'Batalha das casas: o professor fala "e4!" e as duplas põem uma tampinha na casa certa.',
  abertura: 'Hoje vamos passear pelo tabuleiro: ruas, prédios e escorregadores!',
  teoria: [[3, [1, 2, 4, 6]], [4, [0, 1, 4, 5]], [5, [1, 2, 6]], [6, [0, 1, 2, 5]]],
  fim: 'Resumo: fileira é deitada e tem número, coluna é em pé e tem letra, diagonal é inclinada. Casa: letra e número!',
  exercicios: [[3, [0]], [4, [4]], [5, [0, 3]], [6, [0, 3]]], avaliacao: [[3, [1]], [4, [1]], [5, [0]], [6, [1]]] });

junta({ titulo: 'O exército e como arrumar o tabuleiro', icone: '🛡️', ilustra: 'escudo',
  objetivo: 'Conhecer o nome e a casa inicial de cada peça e arrumar o tabuleiro sozinho.',
  atividade: 'Corrida de arrumação: cada dupla arruma o tabuleiro e o colega confere a dama na sua cor.',
  abertura: 'Chegou a hora de conhecer o exército e arrumar o tabuleiro!',
  teoria: [[7, [0, 1, 2, 3, 4, 5, 6, 7]], [19, [1, 8]]],
  fim: 'Resumo: torres nos cantos, depois cavalos e bispos, a dama na sua cor, o rei do lado e os peões na frente!',
  exercicios: [[7, [0, 1, 2, 4]], [19, [0, 3]]], avaliacao: [[7, [0, 2]], [19, [0, 3]]] });

junta({ titulo: 'A torre: anda e captura', icone: '🚂', ilustra: 'trem',
  objetivo: 'Mover a torre em linha reta, quantas casas quiser, e capturar com ela.',
  atividade: 'Trem da torre: só torres e peões no tabuleiro; quem captura todos os peões do colega vence.',
  abertura: 'Vamos conhecer a torre, que anda igual a um trem!',
  teoria: [[8, [0, 1, 2, 3, 4]], [9, [0, 2, 3, 4]]],
  fim: 'Resumo: a torre anda reto, quantas casas quiser, e captura sem pular ninguém.',
  exercicios: [[8, [0, 1, 3]], [9, [0, 1, 4]]], avaliacao: [[8, [0, 1]], [9, [0, 1]]] });

junta({ titulo: 'O bispo e a dama', icone: '👑', ilustra: 'coroa',
  objetivo: 'Mover o bispo na diagonal (sempre na mesma cor) e a dama, que junta a torre e o bispo.',
  atividade: 'Caça aos peões: dama e bispos contra 6 peões; o colega move os peões.',
  abertura: 'Hoje tem escorregador e super-heroína: o bispo e a dama!',
  teoria: [[10, [0, 1, 2, 3, 5, 7]], [11, [0, 1, 2, 3, 5]]],
  fim: 'Resumo: o bispo anda na diagonal e nunca muda de cor. A dama anda reto e na diagonal!',
  exercicios: [[10, [0, 1, 2]], [11, [0, 1, 2]]], avaliacao: [[10, [0, 1]], [11, [0, 1]]] });

junta({ titulo: 'O rei e o cavalo', icone: '🐴', ilustra: 'cavalinho',
  objetivo: 'Mover o rei (uma casa) e o cavalo (em L, pulando), e capturar com eles.',
  atividade: 'Pula-pula do cavalo: um cavalo branco precisa capturar 4 peões parados, no menor número de pulos.',
  abertura: 'O chefe e o pulador: hoje é o rei e o cavalo!',
  teoria: [[12, [0, 1, 2, 4, 6]], [14, [0, 1, 2, 4, 5]], [15, [2, 4]]],
  fim: 'Resumo: o rei anda uma casa e nunca encosta no outro rei. O cavalo anda em L e pula!',
  exercicios: [[12, [0, 3, 4]], [14, [0, 2, 3]], [15, [0]]], avaliacao: [[12, [0, 2]], [14, [0, 1]], [15, [1]]] });

junta({ titulo: 'O peão e a promoção', icone: '💂', ilustra: 'soldado',
  objetivo: 'Mover o peão (para a frente, 2 casas no primeiro lance), capturar na diagonal e promover.',
  atividade: 'Jogo dos peões em duplas: vence quem chegar ao outro lado primeiro.',
  abertura: 'O soldadinho corajoso tem um sonho: virar dama!',
  teoria: [[16, [0, 1, 2, 3, 4]], [17, [0, 1, 2]], [18, [1, 3]]],
  fim: 'Resumo: o peão anda reto, captura na diagonal e, do outro lado, vira dama!',
  exercicios: [[16, [0, 3]], [17, [0, 3]], [18, [0, 2]]], avaliacao: [[16, [1]], [17, [0, 3]], [18, [0]]] });

junta({ titulo: 'Gincana das peças', icone: '🏃', ilustra: 'corrida',
  objetivo: 'Revisar o movimento e a captura de todas as peças.', instrucao: 'Gincana',
  atividade: 'Gincana em equipes no tabuleiro grande e, no fim, jogo dos peões.',
  abertura: 'Dia de gincana: vamos ver se vocês já sabem mexer todas as peças!',
  teoria: [[13, [0, 1, 2, 3, 4]], [14, [1]], [16, [0]], [20, [0, 1]]],
  fim: 'Agora é com vocês. Valendo!',
  exercicios: [[13, [0, 1, 2, 3, 4]], [26, [0, 2]]], avaliacao: [[13, [0, 1, 2]], [26, [0]]] });

// ================================================================ 2º BIMESTRE: xeque, mate e a primeira partida
inteira(27, {
  trocaEx: {
    0: mc('O rei branco está em xeque?', ['Sim', 'Não'], 0, 'O bispo preto ataca o rei pela diagonal.', { fen: F('Kd1 kh8 bg4') }),
    4: mc('O rei preto está em xeque?', ['Sim', 'Não'], 0, 'O cavalo branco pula e ataca o rei preto.', { fen: F('Kh1 kc8 Nb6', 'b') }) } });
junta({ titulo: 'Saindo do xeque: fugir, tapar ou capturar', icone: '🧱', ilustra: 'muro',
  objetivo: 'Sair do xeque dos três jeitos: fugir com o rei, tapar com uma peça ou capturar quem deu xeque.',
  atividade: 'Três dedinhos: 1 fugir, 2 tapar, 3 capturar. A turma mostra a resposta em cada posição.',
  abertura: 'Levou xeque? Tem três jeitos de escapar!',
  teoria: [[28, [0, 1, 3]], [29, [0, 1, 4]], [30, [0, 1, 3, 4]]],
  fim: 'Resumo: em todo xeque, procure os três jeitos: fugir, tapar ou capturar!',
  exercicios: [casaPeca(F('Kd1 ka8 rd8'), 'Toque numa casa onde o rei pode ir', 'd1', 'A casa da frente está na linha da torre.'), [28, [4]], [29, [0, 4]], [30, [0, 3]]], avaliacao: [[28, [1, 2]], [29, [0]], [30, [1]]] });
inteira(31, {
  trocaEx: {
    2: mcEstado(F('Kf7 kh8 Rh1', 'b'), 'Xeque, mate ou afogamento?', ['Xeque', 'Xeque-mate', 'Empate por afogamento'], 'O rei preto não tem para onde ir.'),
    3: mcEstado(F('Kc3 ka1 Ra8', 'b'), 'Xeque, mate ou afogamento?', ['Xeque', 'Xeque-mate', 'Empate por afogamento'], 'O rei preto ainda pode fugir para b1.') } });
inteira(32, {
  trocaEx: { 4: mcEstado(F('Kg6 kh8 Re8 nf6', 'b'), 'É xeque ou xeque-mate?', ['Xeque', 'Xeque-mate'], 'O cavalo preto captura a torre.') },
  trocaDes: { 2: mcEstado(F('Kg6 kh8 Ra8 bc6', 'b'), 'É xeque ou xeque-mate?', ['Xeque', 'Xeque-mate'], 'O bispo preto captura a torre ou tapa o xeque.') } });
inteira(37, {
  trocaEx: {
    0: mcEstado(F('Kh8 ka1 Qc2', 'b'), 'Xeque, mate ou afogamento?', ['Xeque', 'Xeque-mate', 'Empate por afogamento'], 'O rei preto não está em xeque e não tem nenhum lance.'),
    4: lance(F('Kb6 ka8 Qh2'), 'Dê xeque-mate com a dama branca', ['h2h8'], 'Leve a dama até a última fileira.') } });
inteira(38, {
  trocaEx: { 4: casaPeca(F('Ke1 kh8 Ra1', 'w', 'Q'), 'Toque numa casa onde o rei pode ir', 'e1', 'Não se esqueça do roque grande!') },
  trocaDes: { 1: mc('O rei branco pode fazer o roque?', ['Sim', 'Não, ele está em xeque'], 1, 'O bispo preto dá xeque: primeiro é preciso sair do xeque.', { fen: F('Ke1 ka8 Rh1 bb4', 'w', 'K') }) } });
junta({ titulo: 'Começando a partida', icone: '🚀', ilustra: 'foguete',
  objetivo: 'Começar bem: peão no centro, tirar cavalos e bispos e fazer o roque cedo.',
  atividade: 'Jogar só os 6 primeiros lances: vale ponto quem ocupar o centro, tirar 2 peças e rocar.',
  abertura: 'Como começar bem uma partida? Centro, peças para fora e roque!',
  teoria: [[40, [0, 1, 2, 4]], [41, [0, 1, 2, 3, 4]], [42, [1, 3]]],
  fim: 'Resumo: peão no centro, cavalos e bispos para fora e roque cedo!',
  exercicios: [[40, [1, 3]], lance(depoisDe(['d2d4', 'd7d5']), 'Tire o cavalo branco para c3', ['b1c3']), [41, [2]], [42, [0, 2]]], avaliacao: [[40, [1]], [41, [3]], [42, [0, 1]]] });
inteira(50, { titulo: 'Boas maneiras e o primeiro torneio',
  objetivo: 'Conhecer as regras de conduta (cumprimentar, "toquei, mexi", silêncio) e jogar a primeira partida completa.',
  atividade: 'Primeiro torneio da turma, lançado no sistema: aperto de mão, silêncio e o professor como árbitro.' });

// ================================================================ 3º BIMESTRE: mates e segurança das peças
junta({ titulo: 'O mate da escadinha', icone: '🪜', ilustra: 'escada',
  objetivo: 'Dar o mate com duas torres, degrau por degrau, em qualquer direção.',
  atividade: 'Escadinha no corpo: duas crianças (as torres) empurram o "rei" degrau por degrau até a parede.',
  abertura: 'Com duas torres, a gente sobe a escada até o xeque-mate!',
  teoria: [[33, [0, 1, 2, 3, 4, 5]], [34, [0, 3, 4]], [33, [6]]],
  exercicios: [[33, [0, 1, 3]], [34, [1, 2, 3]]], avaliacao: [[33, [0, 2]], [34, [0, 3]]] });
inteira(35);
inteira(36);
junta({ titulo: 'Quanto vale cada peça', icone: '🪙', ilustra: 'moedas',
  objetivo: 'Saber o valor das peças e aproveitar a peça de graça, conferindo se ela tem proteção.',
  atividade: 'Mercadinho: cada equipe "compra" peças com 39 moedinhas e monta o seu exército.',
  abertura: 'Cada peça vale um tanto de moedinhas. Vamos ver quem vale mais!',
  teoria: [[21, [0, 1, 2, 3, 4, 5, 6, 7]], [22, [0, 2, 3, 4]]],
  fim: 'Resumo: peão 1, cavalo 3, bispo 3, torre 5 e dama 9. Peça sozinha é presente!',
  exercicios: [[21, [0, 1, 2, 4]], [22, [0]], mc('O bispo preto está protegido?', ['Sim, pelo peão preto', 'Não, está sozinho'], 0, 'O peão preto de d6 protege o bispo.', { fen: F('Kh1 kh8 Rc1 bc5 pd6') })], avaliacao: [[21, [0, 1]], [22, [1, 3]]] });
junta({ titulo: 'Peça em perigo: fugir, proteger ou capturar', icone: '🛡️', ilustra: 'escudo',
  objetivo: 'Ver quando uma peça está atacada e salvá-la: fugir, proteger ou capturar quem ataca.',
  atividade: 'Em cada lance das partidas, a dupla pergunta em voz baixa: "quem está em perigo?".',
  abertura: 'Peça atacada? Tem três jeitos de salvar!',
  teoria: [[23, [0, 1, 3]], [24, [0, 2, 3]], [25, [0, 2, 4]]],
  exercicios: [
    casaAtacada(F('Kh1 ka8 Bf4 nd5'), 'Toque na peça branca que está atacada'),
    lance(F('Kh1 ka8 Rd4 bf6'), 'Salve a torre branca: fuja para a casa d1', ['d4d1']),
    mc('Quem protege o cavalo branco?', ['O peão branco', 'O rei branco', 'Ninguém'], 0, 'O peão de d4 protege o cavalo.', { fen: F('Kh1 ka8 Ne5 rc5 Pd4') }),
    [24, [2]], [25, [0, 2]]],
  avaliacao: [[23, [0]], [24, [0]], [25, [1]], lance(F('Kh1 ka8 Nc3 bf6'), 'Salve o cavalo branco: fuja para a casa e4', ['c3e4'])] });
inteira(43, {
  trocaEx: {
    1: lance(depoisDe(['e2e4', 'e7e5', 'd1f3', 'b8c6', 'f1c4']), 'Defenda-se: jogue o cavalo preto até f6', ['g8f6'], 'O cavalo tapa o caminho da dama até f7.'),
    2: mc('Qual casa a dama branca e o bispo branco estão atacando juntos?', ['f7', 'a7', 'e8'], 0, null, { fen: depoisDe(['e2e4', 'e7e5', 'f1c4', 'f8c5', 'd1f3']) }) } });
inteira(47, { trocaEx: { 2: casaAtacada(F('Kg1 kg8 Pf2 Pg2 Ph2 pf7 pg7 ph7 Rd1 Ba3 nc4'), 'Toque na peça branca que está atacada') } });
inteira(39);

// ================================================================ 4º BIMESTRE: táticas e finais
inteira(44, { trocaDes: { 3: lance(F('Ka1 kd8 rh8 Ng5'), 'Faça o garfo com o cavalo branco', ['g5f7']) } });
inteira(45, { trocaDes: { 2: lance(F('Kb3 kh6 Pf3 ne5 ng5'), 'Faça o garfo com o peão branco', ['f3f4']) } });
inteira(46, {
  trocaEx: {
    0: mc('O cavalo preto pode se mexer?', ['Sim', 'Não, ele está cravado'], 1, 'Se o cavalo sair, a torre branca ataca o rei preto.', { fen: F('Kh1 ke8 ne5 Re1', 'b') }),
    2: mc('Qual peça preta está cravada?', ['O bispo preto', 'O rei preto'], 0, null, { fen: F('Kh1 kh8 bg7 Ba1', 'b') }) } });
inteira(48, { trocaEx: { 1: lance(F('Kf6 kh8 Qa7'), 'Dê xeque-mate com a dama branca', ['a7g7']) } });
inteira(49);
junta({ titulo: 'Caça às táticas', icone: '🏹', ilustra: 'alvo',
  objetivo: 'Revisar garfo, cravada e os mates com rei e dama e com rei e torre.', instrucao: 'Caça às táticas',
  atividade: 'Caça às táticas em equipes: cada garfo, cravada ou mate encontrado vale uma estrela.',
  abertura: 'Hoje vamos caçar garfos, cravadas e mates!',
  teoria: [[44, [0]], [45, [0]], [46, [1]], [49, [1]]],
  fim: 'Agora é caça às táticas. Valendo estrelinha!',
  exercicios: [[44, [4]], [45, [3]], [46, [1]], [47, [0]], [48, [1]], [49, [0]]], avaliacao: [[44, [3]], [46, [0]], [45, [0]], [49, [1]]] });
inteira(51);
inteira(52);

// ================================================================ cabe em 20 minutos
// A aula tem 50 minutos: metade teoria (explicação + exercícios + desafio), metade partidas.
// Aqui ficam só os passos essenciais das aulas que vieram mais longas do banco.
const ENXUGA = {
  1: [0, 1, 2, 4, 5, 7, 8, 9, 10], 2: [0, 2, 3, 4, 7, 8, 13, 14, 15], 3: [0, 1, 2, 3, 4, 5, 6, 7, 9],
  4: [0, 1, 2, 3, 4, 5, 6, 7, 9], 5: [0, 1, 3, 4, 5, 7, 8, 10, 11], 6: [0, 1, 3, 4, 5, 6, 8, 9, 11],
  7: [0, 1, 2, 4, 5, 6, 8, 9, 10], 8: [0, 1, 2, 3, 4, 5, 7, 8, 9], 10: [0, 1, 2, 3, 4, 5, 6, 7, 10],
  15: [0, 2, 3, 4, 5, 7, 8, 9, 11], 17: [0, 1, 2, 3, 4, 5, 6, 7, 9], 20: [0, 1, 2, 4, 5, 8, 9, 10, 12]
};
Object.entries(ENXUGA).forEach(([n, idx]) => { const a = A[n - 1] = Object.assign({}, A[n - 1]); a.teoria = idx.map(i => a.teoria[i]); });
A.forEach((a, i) => {
  if (a.exercicios.itens.length > 6) A[i] = a = Object.assign({}, a, { exercicios: Object.assign({}, a.exercicios, { itens: a.exercicios.itens.slice(0, 6) }) });
  if (a.avaliacao.length > 4) A[i] = Object.assign({}, a, { avaliacao: a.avaliacao.slice(0, 4) });
});

module.exports = A;
