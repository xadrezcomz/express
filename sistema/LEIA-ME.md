# Xadrez com Z Play — sistema do professor

Abra `xadrez-com-z-play.html` no navegador (Chrome, Edge ou Safari), no computador, tablet ou celular.
Os dados ficam no próprio navegador; use **Exportar** de vez em quando para guardar uma cópia.

## Copie a pasta inteira

O plano de aulas fica na pasta `aulas/`, ao lado do arquivo `.html`. Para usar em outro computador,
copie a pasta `sistema` inteira (o arquivo e a pasta `aulas`). Sem a pasta, o resto do sistema funciona,
mas a aba **Aulas › Plano de aulas** avisa que não encontrou as aulas.

## Plano de aulas

- `aulas/serie-1.js`: as 32 aulas do 1º ano (4 bimestres de 8; a última de cada bimestre é revisão). É gerado por
  `node ferramentas/gera-aulas-1ano.js` a partir de `ferramentas/aulas/1ano.js` (que usa o banco `1ano-a.js` e `1ano-b.js`); não edite à mão.
- Toda aula passa pelo verificador do site: `node ferramentas/valida-aprender.js`.
- `aulas/player.js` e `aulas/aulas.css`: a aula em tela cheia (projetor, tablet ou celular).
  Teclas: → avança, ← volta, F tela cheia, Esc fecha.
- `aulas/motor/xadrez.js` é cópia de `js/xadrez.js`; `aulas/motor/tabuleiro.js` partiu de `js/tabuleiro.js` e
  ganhou as marcações do professor e o editor de posição (não copie o do site por cima). `aulas/pecas/` e
  `aulas/avatar/` são cópias das imagens do site.

## Marcar o tabuleiro e analisar

Em qualquer tabuleiro das aulas:

- **Botão direito** numa casa pinta a casa; **botão direito arrastando** faz uma seta (o salto do cavalo sai em L).
  Fazer a mesma marca de novo apaga; um clique esquerdo limpa tudo.
- A cor vem da tecla segurada: sem tecla **laranja**, **Shift** verde, **Ctrl** vermelho, **Alt** azul,
  **Shift + Alt** roxo. O botão **?** embaixo do tabuleiro mostra a legenda.
- No tablet ou na lousa digital, toque numa das bolinhas coloridas (a caneta): o dedo passa a desenhar.
  Toque de novo na bolinha para voltar a mexer as peças; 🧽 apaga as marcações.
- **🔍 Analisar** abre a posição da tela numa **aba nova** do navegador (`analise.html`, que precisa ficar ao
  lado do sistema), como nos sites de xadrez; a aula continua na aba dela. Na análise, brancas e pretas mexem
  à vontade: os lances ficam numa lista (← → navegam), e jogar outro lance a partir de um lance anterior mostra
  uma variante. **✎ Editar posição** monta qualquer posição (peças, apagar, arrastar, de quem é a vez).
  Se o navegador bloquear a aba nova, a análise abre na própria aula, e **↩ Voltar à aula** devolve o passo.
- Em **Aulas › ♟️ Tabuleiro livre**, o mesmo tabuleiro abre fora de uma aula, começando da posição inicial.

## Turmas e progresso

Cada turma tem a série do plano de aulas (no cadastro da turma; no automático, vale a série da maioria
dos alunos). Em **Aulas › Plano de aulas**, escolha a turma: o sistema mostra a aula de hoje, as já dadas
(com a data) e deixa repetir qualquer uma. No card da turma, **▶ Dar aula de hoje** abre a próxima aula
direto; no fim da aula, **Registrar** já vem com a turma e a aula marcadas.
