# Xadrez com Z — página de vendas (repositório público)

Este repositório publica a página de vendas do sistema Xadrez com Z em
https://xadrezcomz.github.io/express (`index.html`, `css/site.css`, `js/site.js`, `img/`). Detalhes em `README.md`.

## Regras

- **Repositório público.** Nada de senha, chave, token ou dado pessoal em arquivo. O único e-mail na página é
  `prollipe@hotmail.com` (contato e chave Pix), liberado pelo dono; outro e-mail só com autorização dele.
- Do repositório privado `xadrezcomz/xadrez-com-z` só vêm **imagens**: nunca copie código, aulas, arquivos ou
  dados de lá para cá.
- Capturas do sistema só com **dados inventados**: nada de nome real de aluno ou escola, e nada do avatar pessoal
  do professor Fhellipe (`sistema/aulas/avatar/`) sem o dono autorizar. As poses de `avatar-exemplo/` são liberadas.
- Sem bibliotecas, fontes ou scripts de fora: tudo no repositório. A página precisa funcionar de 320 px a 1920 px
  sem rolagem lateral; confira no Playwright em vários tamanhos antes de publicar.
- Preços e textos de venda só mudam com o dono. Não prometa no texto o que o sistema não faz (ex.: plano para
  escolas ainda não existe).
- Publicar é fazer push na `main` (o workflow `publica.yml` põe no ar). Mantenha a marcação de versão `?v=` nos
  links de CSS e JS do `index.html`.

## Vídeos das lições

`videos/` é o gerador dos vídeos do curso Xadrez Express, usado pelo repositório privado
`xadrezcomz/express-licoes` (passo a passo em `videos/LEIA-ME.md`). Ele não vai ao ar (o workflow apaga a pasta
antes de publicar) e depende de `js/xadrez.js`, `img/logo.svg`, `img/pecas-express/`, `fontes/` e
`ferramentas/gera-pecas-express.py`: mantenha esses arquivos. As lições (textos e áudios) ficam no repositório
privado, nunca aqui.

## Estrutura atual (dez/2026)

- `/` (index.html): site pessoal do @xadrezcomz: desafio, partida e frase do dia, com o menu "Meus produtos".
  As seções do curso continuam no HTML, escondidas pela classe `pessoal` no `<body>`.
- `/curso/`: página de vendas do curso Xadrez Express (cópia da página antiga, com `<base href="../">`).
- `/sistema/`: página de vendas do sistema Xadrez com Z (arquivos próprios em `sistema/`).
- Seção Aprender e o verificador `valida-aprender.js` voltaram e rodam na publicação.
