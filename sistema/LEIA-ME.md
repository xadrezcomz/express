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
- `aulas/motor/` são cópias de `js/xadrez.js` e `js/tabuleiro.js`; `aulas/pecas/` e `aulas/avatar/`
  são cópias das imagens do site. Se o original mudar, copie de novo.

## Turmas e progresso

Cada turma tem a série do plano de aulas (no cadastro da turma; no automático, vale a série da maioria
dos alunos). Em **Aulas › Plano de aulas**, escolha a turma: o sistema mostra a aula de hoje, as já dadas
(com a data) e deixa repetir qualquer uma. No card da turma, **▶ Dar aula de hoje** abre a próxima aula
direto; no fim da aula, **Registrar** já vem com a turma e a aula marcadas.
