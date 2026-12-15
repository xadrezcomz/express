# Xadrez com Z — página de vendas

Página de vendas do **Xadrez com Z**, o sistema do professor de xadrez escolar, publicada em
https://xadrezcomz.github.io/express. É uma página única e estática, sem etapa de build e sem nada de fora:
`index.html`, `css/site.css`, `js/site.js` e as imagens em `img/`. Para ver no computador:
`python3 -m http.server` nesta pasta e abra http://localhost:8000.

O sistema em si fica no repositório privado `xadrezcomz/xadrez-com-z`. O botão **Entrar** leva a
https://xadrez-com-z.xadrez.workers.dev/entrar.html.

## Efeitos e partes animadas

- `js/efeitos.js`: o voo das peças no topo (canvas com rastro e fagulhas; a peça mais perto segue o mouse, o clique
  dá impulso), a frase do topo que troca, a tela que inclina, os números que contam, as entradas ao rolar, a liga
  da temporada (troféus por quinzena, com os botões de resultado; mesmas metas do sistema), a criptografia que embaralha o dado e o brilho dos cartões.
- `js/aula-demo.js`: a aula de demonstração (Mate com a torre), escrita só para esta página: passos com setas e
  casas marcadas e, no fim, o visitante dá o xeque-mate (tocando ou arrastando a torre). Não use aulas do sistema aqui.
- As peças ficam em `img/pecas/` (cópia do conjunto do Xadrez Express; `img/pecas-express/` é dos vídeos).
- Quem pede menos movimento no aparelho (`prefers-reduced-motion`) vê tudo parado.

## Como a compra funciona

Por enquanto a venda é manual: o botão de cada plano abre uma janela com o valor, a **chave Pix**
(`prollipe@hotmail.com`) e um botão que abre o e-mail já preenchido para o professor mandar o comprovante
e os dados. O acesso é criado à mão em até 24 horas. A chave e o e-mail ficam no começo de `js/site.js`
e no `index.html` (procure `prollipe@hotmail.com`).

Planos (em `index.html`, seção `#planos`; o botão de cada um leva `data-plano` e `data-valor`):

| Plano | Total | Por mês |
|---|---|---|
| 3 meses | R$ 147 | R$ 49 |
| 6 meses | R$ 264 | R$ 44 |
| Plano Ano Letivo (9 meses, destaque) | R$ 351 | R$ 39 |
| 12 meses | R$ 420 | R$ 35 |

Meu Avatar: serviço único de R$ 150 a R$ 300, pedido por e-mail. Plano para escolas: ainda não existe
no sistema; a seção só recolhe interessados por e-mail.

## As imagens

- `img/sistema/*.webp`: capturas do sistema feitas no Playwright com **dados inventados** (alunos, escolas
  e turmas de exemplo). Nunca use nome real de aluno ou escola nem o avatar pessoal do professor
  (as poses de `avatar-*.webp` são o exemplo liberado pelo dono).
- `img/icone-*.png` e `img/compartilhar.jpg` (prévia do link no WhatsApp, 1200x630): os mesmos do sistema.
- Só imagens vêm do repositório privado: código, aulas e dados de lá nunca entram aqui (este é público).

## Publicar

`.github/workflows/publica.yml` publica no GitHub Pages a cada mudança na branch `main`
(Settings → Pages → Source: "GitHub Actions"). Ele tira do ar a oficina dos vídeos e marca a versão
dos arquivos (`?v=...`) nos links de `index.html`.

## Vídeos das lições

Os vídeos curtos do curso Xadrez Express saem de `videos/`: o áudio da fala e um arquivo de texto com os
lances viram um MP4 vertical com o tabuleiro 2D. O passo a passo está em
[`videos/LEIA-ME.md`](videos/LEIA-ME.md). O gerador é usado pelo repositório privado
`xadrezcomz/express-licoes` e depende de `js/xadrez.js` (regras do xadrez), `img/logo.svg`,
`img/pecas-express/` e `fontes/`: não apague esses arquivos. Os desenhos das peças saem de
`ferramentas/gera-pecas-express.py`.

## O site antigo

O site do curso Xadrez Express (página do curso, seção Aprender, desafio e partida do dia) saiu do ar
quando esta página entrou. Ele continua no histórico do git: o commit `fa7da84` é o último com ele.

## Créditos

Peças dos vídeos: desenho próprio do Xadrez Express. Fontes dos vídeos: Chakra Petch e Exo 2 (OFL).
