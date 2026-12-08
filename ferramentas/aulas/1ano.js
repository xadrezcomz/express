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
const { passo } = require('./base');
const BANCO = [...require('./1ano-a'), ...require('./1ano-b')];
const b = n => { const a = BANCO[n - 1]; if (!a) throw new Error('aula do banco inexistente: ' + n); return a; };
const pega = (lista, campo) => lista.flatMap(([n, idx]) => {
  const fonte = campo === 'teoria' ? b(n).teoria : campo === 'exercicios' ? b(n).exercicios.itens : b(n).avaliacao;
  return (idx === 'todos' ? fonte.map((_, i) => i) : idx).map(i => {
    if (!fonte[i]) throw new Error('aula ' + n + ': ' + campo + ' ' + i + ' não existe');
    return fonte[i];
  });
});

const A = [];
// aula inteira do banco (com ajustes opcionais)
const inteira = (n, extra) => A.push(Object.assign({}, b(n), extra || {}));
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
inteira(27);
junta({ titulo: 'Saindo do xeque: fugir, tapar ou capturar', icone: '🧱', ilustra: 'muro',
  objetivo: 'Sair do xeque dos três jeitos: fugir com o rei, tapar com uma peça ou capturar quem deu xeque.',
  atividade: 'Três dedinhos: 1 fugir, 2 tapar, 3 capturar. A turma mostra a resposta em cada posição.',
  abertura: 'Levou xeque? Tem três jeitos de escapar!',
  teoria: [[28, [0, 1, 3]], [29, [0, 1, 4]], [30, [0, 1, 3, 4]]],
  fim: 'Resumo: em todo xeque, procure os três jeitos: fugir, tapar ou capturar!',
  exercicios: [[28, [0, 4]], [29, [0, 4]], [30, [0, 3]]], avaliacao: [[28, [1, 2]], [29, [0]], [30, [1]]] });
inteira(31);
inteira(32);
inteira(37);
inteira(38);
junta({ titulo: 'Começando a partida', icone: '🚀', ilustra: 'foguete',
  objetivo: 'Começar bem: peão no centro, tirar cavalos e bispos e fazer o roque cedo.',
  atividade: 'Jogar só os 6 primeiros lances: vale ponto quem ocupar o centro, tirar 2 peças e rocar.',
  abertura: 'Como começar bem uma partida? Centro, peças para fora e roque!',
  teoria: [[40, [0, 1, 2, 4]], [41, [0, 1, 2, 3, 4]], [42, [1, 3]]],
  fim: 'Resumo: peão no centro, cavalos e bispos para fora e roque cedo!',
  exercicios: [[40, [1, 3]], [41, [0, 2]], [42, [0, 2]]], avaliacao: [[40, [1]], [41, [3]], [42, [0, 1]]] });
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
  exercicios: [[21, [0, 1, 2, 4]], [22, [0, 3]]], avaliacao: [[21, [0, 1]], [22, [1, 3]]] });
junta({ titulo: 'Peça em perigo: fugir, proteger ou capturar', icone: '🛡️', ilustra: 'escudo',
  objetivo: 'Ver quando uma peça está atacada e salvá-la: fugir, proteger ou capturar quem ataca.',
  atividade: 'Em cada lance das partidas, a dupla pergunta em voz baixa: "quem está em perigo?".',
  abertura: 'Peça atacada? Tem três jeitos de salvar!',
  teoria: [[23, [0, 1, 3]], [24, [0, 2, 3]], [25, [0, 2, 4]]],
  exercicios: [[23, [0, 4]], [24, [0, 2]], [25, [0, 2]]], avaliacao: [[23, [0]], [24, [0]], [25, [1, 3]]] });
inteira(43);
inteira(47);
inteira(39);

// ================================================================ 4º BIMESTRE: táticas e finais
inteira(44);
inteira(45);
inteira(46);
inteira(48);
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

module.exports = A;
