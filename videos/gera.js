#!/usr/bin/env node
// Gera os vídeos curtos das lições do Xadrez Express: o áudio da fala + o tabuleiro 2D do
// site com as peças andando, setas e legenda, em MP4 de 1080x1920.
//
//   node videos/gera.js 001-cavalo            um vídeo (usa videos/audios/001-cavalo.*)
//   node videos/gera.js todas                 todas as lições com áudio que ainda não têm vídeo em dia
//   node videos/gera.js 001-cavalo --previa   sem áudio, no ritmo estimado da fala (para conferir os lances)
//   node videos/gera.js 001-cavalo --foto 12  só uma foto do segundo 12 (PNG)
//   node videos/gera.js --rascunho audio.m4a  ouve um áudio gravado e escreve o rascunho da lição
//
//   node videos/gera.js 001-cavalo --voz      sem áudio: grava a fala com a voz clonada (ElevenLabs)
//   node videos/gera.js --vozes               lista as vozes da conta da ElevenLabs
//
// Outras opções: --audio ARQUIVO, --refaz (refaz mesmo que o vídeo esteja em dia).
// O formato do arquivo da lição e o passo a passo estão em videos/LEIA-ME.md.
// Precisa de: node, playwright (chromium), ffmpeg e, para áudio gravado, faster-whisper.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const L = require('./licao.js');
const voz = require('./voz.js');

const AQUI = __dirname;
// As lições do curso (textos e áudios) são vendidas, então moram fora deste repositório, que é
// público: numa pasta privada com licoes/, audios/ e voz.json. Ela é a da variável XE_LICOES ou,
// se existir, a pasta "express-licoes" ao lado deste repositório. Sem nenhuma das duas, vale
// videos/ (onde fica só a lição de exemplo). Os vídeos prontos saem sempre em videos/prontos/.
const VIZINHA = path.join(AQUI, '..', '..', 'express-licoes');
const BASE = process.env.XE_LICOES ? path.resolve(process.env.XE_LICOES) : (fs.existsSync(VIZINHA) ? VIZINHA : AQUI);
const PASTA = { licoes: path.join(BASE, 'licoes'), audios: path.join(BASE, 'audios'), prontos: path.join(AQUI, 'prontos'), cache: path.join(AQUI, '.cache') };
const EXT_AUDIO = ['mp3', 'm4a', 'wav', 'ogg', 'opus', 'aac', 'mp4', 'webm', 'flac'];
const QPS = 30, LARGURA = 1080, ALTURA = 1920;
const SOBRA = 0.8;            // segundos de vídeo depois que a fala termina
const FUSAO = 0.35;           // segundos da fusão na troca entre 2D e 3D ([visao 2d] / [visao 3d])

function roda(cmd, args, opcoes) {
  const r = spawnSync(cmd, args, Object.assign({ encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }, opcoes));
  if (r.error) throw new Error('Não consegui rodar "' + cmd + '": ' + r.error.message);
  if (r.status !== 0) throw new Error(cmd + ' falhou:\n' + String(r.stderr || '').split('\n').slice(-12).join('\n'));
  return r.stdout;
}
function duracaoDoAudio(arquivo) {
  return Number(roda('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arquivo]).trim());
}
function achaAudio(nome) {
  for (const e of EXT_AUDIO) { const f = path.join(PASTA.audios, nome + '.' + e); if (fs.existsSync(f)) return f; }
  return null;
}
function achaLicao(arg) {
  const tentativas = [arg, arg + '.txt', path.join(PASTA.licoes, arg), path.join(PASTA.licoes, arg + '.txt'),
    path.join(AQUI, 'licoes', arg), path.join(AQUI, 'licoes', arg + '.txt')];
  const f = tentativas.find(t => fs.existsSync(t) && fs.statSync(t).isFile());
  if (!f) throw new Error('Não achei a lição "' + arg + '" (procurei em videos/licoes/)');
  return f;
}

// As palavras ouvidas num áudio, com o segundo de cada uma. Fica guardado em videos/.cache:
// o mesmo áudio só é ouvido uma vez.
function ouve(audio) {
  const st = fs.statSync(audio);
  fs.mkdirSync(PASTA.cache, { recursive: true });
  const guardado = path.join(PASTA.cache, path.basename(audio) + '.' + st.size + '.' + Math.round(st.mtimeMs) + '.json');
  const aoLado = audio.replace(/\.[^.]+$/, '') + '.palavras.json';      // deixado pela ElevenLabs (videos/voz.js)
  if (fs.existsSync(aoLado) && fs.statSync(aoLado).mtimeMs >= st.mtimeMs - 2000) return JSON.parse(fs.readFileSync(aoLado, 'utf8'));
  if (!fs.existsSync(guardado)) {
    process.stdout.write('  ouvindo o áudio... ');
    const t0 = Date.now();
    roda('python3', [path.join(AQUI, 'alinha.py'), audio, guardado]);
    console.log(((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  return JSON.parse(fs.readFileSync(guardado, 'utf8'));
}

// ---------------------------------------------------------------- o vídeo de uma lição
const navegadores = {};   // um Chromium para o 2D e outro para o 3D
const RAIZ = path.join(AQUI, '..');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
async function abrePalco(estilo) {
  // Sem placa de vídeo, o 3D (WebGL) precisa do SwiftShader. O 2D não usa WebGL e sai cerca de
  // 3 vezes mais rápido desenhado direto pelo processador (--disable-gpu), com a mesma imagem.
  const tres = estilo === '3d';
  if (!navegadores[tres]) navegadores[tres] = await require('playwright').chromium.launch({
    args: tres ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : ['--disable-gpu'] });
  const pagina = await navegadores[tres].newPage({ viewport: { width: LARGURA, height: ALTURA }, deviceScaleFactor: 1 });
  pagina.on('pageerror', e => console.error('  ✘ erro no palco: ' + e.message));
  if (estilo === '3d') {
    // o palco 3D usa módulos JavaScript, que o navegador não abre direto do disco:
    // os arquivos do repositório são servidos num endereço de mentira
    // /privado/... vem da pasta privada das lições (ex.: /privado/modelos/mao.fbx, a mão 3D do [mao])
    await pagina.route('http://palco.local/**', rota => {
      const caminho = decodeURIComponent(new URL(rota.request().url()).pathname);
      const raiz = caminho.startsWith('/privado/') ? BASE : RAIZ;
      const f = path.join(raiz, caminho.replace(/^\/privado\//, '/'));
      if (!f.startsWith(raiz) || !fs.existsSync(f)) return rota.fulfill({ status: 404, body: '' });
      rota.fulfill({ status: 200, contentType: TIPOS[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    });
    await pagina.goto('http://palco.local/videos/palco3d.html');
    await pagina.waitForFunction(() => window.XEV_PRONTO, null, { timeout: 60000 });
  } else {
    await pagina.goto('file://' + path.join(AQUI, 'palco.html'));
  }
  return pagina;
}

function aplicaPausas(licao, tempos, audio, nome) {
  const n = tempos.length, cortes = [];
  let total = 0;
  licao.ordens.forEach((a, k) => {
    if (a.tipo !== 'pausa') return;
    const i = a.antesDe;
    const corte = i >= n ? tempos[n - 1].fim + 0.1 : i > 0 ? (tempos[i - 1].fim + tempos[i].ini) / 2 : 0;
    licao.ordens.forEach((o, j) => { if (j < k && o.antesDe === i && o.aos == null) o.aos = corte; });
    cortes.push({ orig: corte - total, seg: a.seg });
    total += a.seg;
    for (let w = i; w < n; w++) { tempos[w].ini += a.seg; tempos[w].fim += a.seg; }
  });
  if (!cortes.length) return null;
  if (!audio) return { total };
  // o áudio com os silêncios, e as palavras dele ao lado (a boca do avatar usa)
  const info = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate,channels', '-of', 'csv=p=0', audio]).stdout.toString().trim().split(',');
  const sr = +info[0] || 44100, cl = (+info[1] || 1) > 1 ? 'stereo' : 'mono';
  let f = '', partes = '', de = 0;
  cortes.forEach((c, k) => {
    f += '[0:a]atrim=' + de.toFixed(3) + ':' + c.orig.toFixed(3) + ',asetpts=PTS-STARTPTS[a' + k + '];anullsrc=r=' + sr + ':cl=' + cl + ',atrim=0:' + c.seg + '[z' + k + '];';
    partes += '[a' + k + '][z' + k + ']'; de = c.orig;
  });
  f += '[0:a]atrim=' + de.toFixed(3) + ',asetpts=PTS-STARTPTS[fim];' + partes + '[fim]concat=n=' + (cortes.length * 2 + 1) + ':v=0:a=1[s]';
  fs.mkdirSync(PASTA.cache, { recursive: true });
  const saida = path.join(PASTA.cache, nome + '.pausado.mp3');
  roda('ffmpeg', ['-v', 'error', '-y', '-i', audio, '-filter_complex', f, '-map', '[s]', '-c:a', 'libmp3lame', '-b:a', '160k', saida]);
  const ouvido = ouve(audio);
  const desloca = t => t + cortes.filter(c => c.orig <= t).reduce((s, c) => s + c.seg, 0);
  fs.writeFileSync(saida.replace(/\.mp3$/, '.palavras.json'), JSON.stringify(Object.assign({}, ouvido,
    { palavras: ouvido.palavras.map(p => Object.assign({}, p, { ini: desloca(p.ini), fim: desloca(p.fim) })) })));
  return { audio: saida, total };
}

async function geraVideo(arquivoLicao, op) {
  const nome = path.basename(arquivoLicao).replace(/\.txt$/, '');
  const licao = L.le(fs.readFileSync(arquivoLicao, 'utf8'), nome);
  const saida = path.join(PASTA.prontos, nome + '.mp4');
  let audio = op.previa ? null : (op.audio || achaAudio(nome));

  if (!audio && !op.previa && op.foto == null) {
    if (!op.voz) {
      if (op.lote) return null;
      throw new Error('A lição "' + nome + '" ainda não tem áudio. Ponha a gravação em videos/audios/' + nome +
        '.m4a (ou .mp3, .ogg, .wav...), ou use --voz com a ElevenLabs, ou --previa para ver sem áudio.');
    }
    console.log('  gravando a fala na ElevenLabs...');
    fs.mkdirSync(PASTA.audios, { recursive: true });
    audio = path.join(PASTA.audios, nome + '.mp3');
    const gravado = await voz.grava(licao.fala, audio, Object.assign({}, voz.config(BASE), licao.voz ? { voz: licao.voz } : {}, licao.velocidade ? { velocidade: licao.velocidade } : {}));
    fs.writeFileSync(audio.replace(/\.mp3$/, '.palavras.json'), JSON.stringify(gravado));
  }
  if (op.lote && !op.refaz && audio && fs.existsSync(saida)) {
    const feito = fs.statSync(saida).mtimeMs;
    if (feito > fs.statSync(arquivoLicao).mtimeMs && feito > fs.statSync(audio).mtimeMs) return null;   // já está em dia
  }
  console.log('▶ ' + nome + (licao.titulo ? '  (' + licao.titulo + ')' : ''));

  // os segundos de cada palavra da fala
  let tempos, durAudio = 0;
  if (audio) {
    durAudio = duracaoDoAudio(audio);
    const ouvido = ouve(audio);
    const r = L.temposOuvidos(licao.palavras, ouvido.palavras, durAudio);
    tempos = r.tempos;
    if (r.casadas < 0.75) {
      console.log('  ⚠ só ' + Math.round(r.casadas * 100) + '% do texto da lição bate com o que foi dito no áudio.' +
        ' Confira se o texto é o mesmo da gravação: os lances podem sair fora do ponto.');
    }
  } else {
    tempos = L.temposEstimados(licao.palavras, 0.3);
  }
  // [pausa 5]: abre um silêncio no áudio antes da palavra seguinte (as ordens anteriores a ela
  // na mesma palavra acontecem no começo do silêncio, como a contagem de um desafio)
  const pausado = aplicaPausas(licao, tempos, audio, nome);
  if (pausado) { audio = pausado.audio || audio; durAudio += pausado.total; }
  const roteiro = L.roteiro(licao, tempos, durAudio);
  if (op.estilo) roteiro.estilo = op.estilo;
  if (roteiro.avatar === 'reel') poeChamadaFinal(roteiro, nome);
  const duracao = roteiro.duracao + SOBRA;
  fs.mkdirSync(PASTA.prontos, { recursive: true });

  // [visao 2d] / [visao 3d]: trechos em estilos diferentes. Sem --2d/--3d no comando, o vídeo
  // é filmado nos dois estilos e emendado; numa foto, vale o estilo daquele segundo.
  const base = roteiro.estilo === '3d' ? '3d' : '2d';
  const trechos = [];
  // no visual "nítido" da edição show, o próprio palco 3D desenha o 2D (as trocas ficam no roteiro)
  const trocaNoPalco = roteiro.visual === 'nitido' && roteiro.edicao === 'show' && base === '3d';
  if (!op.estilo && !trocaNoPalco) {
    let atual = base, desde = 0;
    roteiro.visoes.forEach(v => {
      if (v.estilo === atual) return;
      if (v.t > desde + 0.05) trechos.push({ estilo: atual, de: desde, ate: v.t });
      atual = v.estilo; desde = v.t;
    });
    trechos.push({ estilo: atual, de: desde, ate: duracao });
  }

  if (op.foto != null) {
    const t = op.foto;
    const naquele = trechos.length ? trechos.filter(x => x.de <= t).pop().estilo : roteiro.estilo;
    const pagina = await abrePalco(naquele);
    await pagina.evaluate(r => window.XEV.prepara(r), Object.assign({}, roteiro, { estilo: naquele }));
    await pagina.evaluate(t => window.XEV.quadro(t), t);
    const png = path.join(PASTA.prontos, nome + '-' + String(t).replace('.', '_') + 's.png');
    await pagina.screenshot({ path: png });
    await pagina.close();
    console.log('  foto: ' + path.relative(process.cwd(), png));
    return png;
  }

  const estilos = [...new Set(trechos.map(x => x.estilo))];
  if (estilos.length < 2) {
    await filma(roteiro, trechos.length ? trechos[0].estilo : roteiro.estilo, duracao, audio, saida);
    poeAvatar(roteiro, audio, duracao, saida, nome);
    console.log('  ✔ ' + path.relative(process.cwd(), saida) + '  (' + duracao.toFixed(1) + 's)');
    return saida;
  }

  // filma nos dois estilos (o mesmo roteiro, o mesmo tempo) e emenda os trechos com uma fusão curta
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xe-mix-'));
  const arq = {};
  for (const e of estilos) {
    arq[e] = path.join(tmp, e + '.mp4');
    console.log('  filmando em ' + e.toUpperCase() + '...');
    await filma(roteiro, e, duracao, audio, arq[e]);
  }
  const X = FUSAO;
  const entradas = ['-i', arq['3d'], '-i', arq['2d']];
  const indiceDe = { '3d': 0, '2d': 1 };
  let filtro = '';
  trechos.forEach((x, k) => {
    const de = k === 0 ? 0 : x.de - X;
    filtro += '[' + indiceDe[x.estilo] + ':v]trim=start=' + de.toFixed(3) + ':end=' + x.ate.toFixed(3) + ',setpts=PTS-STARTPTS[s' + k + '];';
  });
  let ant = 's0';
  for (let k = 1; k < trechos.length; k++) {
    const sai = k === trechos.length - 1 ? 'v' : 'x' + k;
    filtro += '[' + ant + '][s' + k + ']xfade=transition=fade:duration=' + X + ':offset=' + (trechos[k].de - X).toFixed(3) + '[' + sai + '];';
    ant = sai;
  }
  roda('ffmpeg', ['-y', '-v', 'error', ...entradas, '-filter_complex', filtro.replace(/;$/, ''),
    '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-r', String(QPS), '-c:a', 'copy', '-movflags', '+faststart', saida]);
  fs.rmSync(tmp, { recursive: true, force: true });
  poeAvatar(roteiro, audio, duracao, saida, nome);
  console.log('  ✔ ' + path.relative(process.cwd(), saida) + '  (' + duracao.toFixed(1) + 's, ' +
    trechos.map(x => x.estilo.toUpperCase() + ' ' + x.de.toFixed(1) + '-' + x.ate.toFixed(1) + 's').join(', ') + ')');
  return saida;
}

// ---------------------------------------------------------------- o avatar do professor
// "avatar: sim" no cabeçalho: o professor (desenho) fica no canto de baixo, falando junto com a voz.
// As poses e o poses.json ficam na pasta privada das lições (avatar/), porque são a imagem do dono.
// A pose muda sozinha conforme a fala (pergunta, atenção, xeque-mate, a peça apresentada, o "até lá")
// e pode ser escolhida no roteiro com [avatar pose]; o videos/avatar.py desenha e cola no vídeo.
const AVATAR = { ancora: [260, 1600], caixa: [0, 1330, 700, 1910], olhos: 54 };
const AVATAR2 = { caixa: [0, 1440, 470, 1910], dx: -30,
  bolha: { cx: 203, cy: 1349, r: 115 },
  // nos Reels: inteiro, com o rosto na zona segura e o corpo descendo por baixo da legenda do app
  reel: { caixa: [0, 1110, 700, 1920], dx: -170 } };   // nos Reels: a bolha encosta no canto de baixo da zona segura (x 80, y 1480)   // a pose única: encosta embaixo, à esquerda
const PECA_POSE = { p: 'peao', r: 'torre', n: 'cavalo', b: 'bispo', q: 'dama', k: 'rei' };
function linhaDoAvatar(roteiro, poses) {
  const tem = p => poses.includes(p);
  const marcas = [];                       // [t, pose, prioridade]
  const giro = ['explica', 'fala', 'apresenta'].filter(tem);
  let g = 0, ultimaTroca = -9, perguntas = 0;
  roteiro.legendas.forEach((b, k) => {
    const txt = b.palavras.map(p => p.texto).join(' ');
    let pose = null;
    if (k === 0 && tem('apresenta')) pose = 'apresenta';
    else if (/(até lá|até a próxima)/i.test(txt)) pose = 'joinha';
    else if (/(parabéns|muito bem|isso aí|ótimo|conseguiu|vencemos)/i.test(txt)) pose = 'comemora';
    else if (/(atenção|cuidado|importante|proibid|perig)/i.test(txt)) pose = 'atencao';
    else if (/\?$/.test(txt.trim())) pose = (perguntas++ % 2) ? 'duvida' : 'pensa';
    else if (b.ini - ultimaTroca > 6 && giro.length) pose = giro[g++ % giro.length];
    if (pose && tem(pose)) { marcas.push([b.ini, pose, 1]); ultimaTroca = b.ini; }
  });
  roteiro.eventos.forEach(ev => {
    if (ev.tipo === 'mostra') {
      const pose = ev.peca === 'logo' ? 'joinha' : PECA_POSE[ev.peca.toLowerCase()];
      if (pose && tem(pose)) marcas.push([ev.t, pose, 2]);
    } else if (ev.tipo === 'lance' && ev.mate && tem('surpreso')) marcas.push([ev.t + (ev.dur || roteiro.durLance), 'surpreso', 2]);
    else if (ev.tipo === 'tela' && ev.modelo === 'alerta' && tem('atencao')) marcas.push([ev.t, 'atencao', 2]);
    else if (ev.tipo === 'avatar') {
      if (!tem(ev.pose)) throw new Error('[avatar ' + ev.pose + ']: as poses são ' + poses.join(', '));
      marcas.push([ev.t, ev.pose, 3]);
    }
  });
  // as marcas mais fortes seguram a pose por um tempo: nada mais fraco troca nesse meio
  marcas.sort((a, b) => a[0] - b[0] || b[2] - a[2]);
  const linha = [[0, marcas.length && marcas[0][0] < 0.5 ? marcas[0][1] : (giro[0] || poses[0])]];
  let trava = -1, forca = 0;
  marcas.forEach(([t, pose, pr]) => {
    const ult = linha[linha.length - 1];
    if (t < trava && pr <= forca) return;
    if (t - ult[0] < 1.2 && pr <= 1) return;            // não troca de pose rápido demais
    if (pose === ult[1]) return;
    if (t - ult[0] < 0.4) { ult[1] = pose; } else linha.push([Math.max(0, t), pose]);
    if (pr >= 2) { trava = t + (pr === 3 ? 4 : 2.8); forca = pr; } else forca = 0;
  });
  return linha;
}
// Nos Reels com o avatar, o vídeo termina com uma chamada no balão de fala (salvar, mandar para um
// amigo, comentar), com o professor fazendo joinha: dá um motivo para compartilhar e um fim claro.
const CHAMADAS = ['Salve este vídeo para não esquecer!', 'Manda para um amigo que joga xadrez!',
  'Você já sabia disso? Comenta aí!', 'Salve e treine na sua próxima partida!'];
function poeChamadaFinal(roteiro, nome) {
  let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const texto = CHAMADAS[h % CHAMADAS.length].split(' ');
  const ult = roteiro.legendas[roteiro.legendas.length - 1];
  const ini = Math.max(roteiro.duracao - 0.2, ult ? ult.fim + 0.25 : 0);
  const pal = texto.map((t, k) => ({ texto: t, ini: ini + k * 0.08, fim: ini + k * 0.08 + 0.08, destaque: false }));
  if (ult) ult.some = Math.min(ult.some, ini);
  roteiro.legendas.push({ ini: ini, fim: pal[pal.length - 1].fim, some: ini + 2.4, palavras: pal, letras: 99, chamada: true });
  roteiro.ctaT = ini;
  roteiro.duracao = ini + 2.2;
}
// o avatar de uma pose só (avatar/avatar.json): os gestos e reações entram por pouco tempo,
// por cima da pose base, e a cabeça acena nas palavras em *destaque*
function linhaDoAvatar2(roteiro, av) {
  const reel = roteiro.avatar === 'reel';
  // nos Reels, a mão do dedo e a da explicação caem fora da tela ou sob a legenda do app: só o rosto
  const gest = Object.assign({}, av.gestos, reel ? av.gestos_reel : {});
  const tem = n => !!(gest[n] || (av.reacoes && av.reacoes[n]) || n === 'pensa');
  const linha = [];                        // [t, nome, duração, prioridade]
  let ultimoGesto = -9, perguntas = 0;
  roteiro.legendas.forEach((b, k) => {
    const txt = b.palavras.map(p => p.texto).join(' ');
    const dur = Math.max(1.6, Math.min(3.2, b.fim - b.ini));
    let g = null;
    if (/(até lá|até a próxima)/i.test(txt)) g = 'joinha';
    else if (/(parabéns|muito bem|isso aí|acertou|conseguiu|vencemos)/i.test(txt)) g = 'comemora';
    else if (/(atenção|cuidado|importante|regra|nunca|sempre|lembre)/i.test(txt)) g = 'dedo';
    else if (/\?$/.test(txt.trim())) g = 'pensa';
    else if (k > 0 && b.ini - ultimoGesto > 7 && b.fim - b.ini > 1.5) g = 'explica';
    if (g && tem(g)) { linha.push([b.ini, g, g === 'comemora' ? 1.8 : dur, 1]); if (g !== 'pensa') ultimoGesto = b.ini; }
  });
  // nos Reels, ele aponta para o tabuleiro nos lances que a fala destaca (o lance lento, o do [zoom],
  // capturas e xeques), no máximo um a cada 6 segundos
  if (tem('aponta')) {
    let ult = -9;
    roteiro.eventos.forEach((ev, k) => {
      if (ev.tipo !== 'lance' || ev.mate) return;
      const forte = ev.dur || ev.capturada || ev.xeque != null || (k && roteiro.eventos[k - 1].tipo === 'zoom');
      if (forte && ev.t - ult > 6) { linha.push([Math.max(0, ev.t - 0.3), 'aponta', 1.8, 2]); ult = ev.t; }
    });
  }
  roteiro.eventos.forEach(ev => {
    if (ev.tipo === 'lance' && ev.mate && tem('surpreso')) linha.push([ev.t + (ev.dur || roteiro.durLance), 'surpreso', 1.7, 2]);
    else if (ev.tipo === 'mostra' && ev.peca === 'logo' && tem('joinha')) linha.push([ev.t, 'joinha', 2.2, 2]);
    else if (ev.tipo === 'tela' && ev.modelo === 'alerta' && tem('dedo')) linha.push([ev.t, 'dedo', 2.2, 2]);
    else if (ev.tipo === 'avatar') {
      if (!tem(ev.pose)) throw new Error('[avatar ' + ev.pose + ']: os gestos são ' + Object.keys(av.gestos || {}).concat(Object.keys(av.reacoes || {}), ['pensa']).join(', '));
      linha.push([ev.t, ev.pose, 2.4, 3]);
    }
  });
  // sem sobrepor: um gesto mais forte corta o mais fraco
  linha.sort((a, b) => a[0] - b[0]);
  const fim = [];
  linha.forEach(g => {
    const ult = fim[fim.length - 1];
    if (ult && g[0] < ult[0] + ult[2]) {
      if (g[3] > ult[3]) { ult[2] = Math.max(0.5, g[0] - ult[0]); if (ult[2] < 0.8) fim.pop(); fim.push(g); }
      return;
    }
    fim.push(g);
  });
  if (roteiro.ctaT != null && tem('joinha')) {
    while (fim.length && fim[fim.length - 1][0] + fim[fim.length - 1][2] > roteiro.ctaT) {
      const u = fim[fim.length - 1]; if (u[0] < roteiro.ctaT - 0.6) { u[2] = roteiro.ctaT - u[0]; break; } fim.pop();
    }
    fim.push([roteiro.ctaT, 'joinha', 2.1, 3]);
  }
  const acenos = [];
  roteiro.legendas.forEach(b => b.palavras.forEach(p => { if (p.destaque) acenos.push(p.ini); }));
  // o professor olha para o tabuleiro quando um lance, uma seta ou uma marca aparece
  const olhares = [];
  roteiro.eventos.forEach(e => {
    if (!['lance', 'seta', 'marca'].includes(e.tipo)) return;
    const u = olhares[olhares.length - 1];
    if (u && e.t - 0.2 < u[0] + u[1] + 0.4) u[1] = Math.min(2.6, e.t + 1.2 - u[0]); else olhares.push([Math.max(0, e.t - 0.2), 1.3]);
  });
  return { linha: fim.map(g => g.slice(0, 3)), acenos: acenos.filter((t, i) => !i || t - acenos[i - 1] > 0.8),
    olhares: olhares.filter(o => !fim.some(g => (g[1] === 'comemora' || g[1] === 'surpreso') && o[0] < g[0] + g[2] && g[0] < o[0] + o[1])) };
}
// "avatar: reel": nos Reels, o canto de baixo fica sob o nome do perfil e a legenda do Instagram.
// Então o avatar vira uma bolha redonda dentro da zona segura e só aparece quando não tampa a
// explicação: na abertura (até o tabuleiro começar a ser usado), enquanto um cartaz grande
// ([mostra ...]) ou uma tela cobre o tabuleiro, e no fecho, depois do último lance.
function janelasDoReel(roteiro, duracao) {
  const tab = ['lance', 'seta', 'marca', 'poe', 'posicao', 'tira', 'mao', 'etiqueta'];
  const ev = roteiro.eventos;
  const js = [];
  const primeiro = ev.find(e => tab.includes(e.tipo) && e.t > 0.3);
  js.push([0.75, Math.min(5.5, Math.max(2.5, primeiro ? primeiro.t - 0.1 : duracao))]);
  ev.forEach((e, k) => {
    if (e.tipo !== 'mostra' && !(e.tipo === 'tela' && e.modelo !== 'celular')) return;
    const fim = ev.slice(k + 1).find(x => ['esconde', 'limpa', 'lance', 'posicao', 'tela', 'mostra'].includes(x.tipo));
    const t1 = fim ? fim.t : duracao;
    if (t1 - e.t >= 1.2) js.push([e.t + 0.15, t1 - 0.05]);
  });
  let ult = 0;
  ev.forEach(e => { if (tab.includes(e.tipo)) ult = Math.max(ult, e.t + (e.tipo === 'lance' ? (e.dur || roteiro.durLance) : 0.3)); });
  if (duracao - (ult + 0.5) >= 1.5) js.push([ult + 0.5, duracao - 0.15]);
  js.sort((a, b) => a[0] - b[0]);
  const fim = [];
  js.forEach(j => {
    const u = fim[fim.length - 1];
    if (u && j[0] - u[1] < 0.8) u[1] = Math.max(u[1], j[1]); else fim.push(j.slice());
  });
  return fim;
}
function poeAvatar(roteiro, audio, duracao, saida, nome) {
  if (!roteiro.avatar) return;
  const umaPose = path.join(BASE, 'avatar', 'avatar.json');
  if (fs.existsSync(umaPose)) {
    const av = JSON.parse(fs.readFileSync(umaPose, 'utf8'));
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xe-avatar-'));
    const entrada = path.join(tmp, 'sem-avatar.mp4');
    fs.renameSync(saida, entrada);
    let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const l = linhaDoAvatar2(roteiro, av);
    const cfg = Object.assign({ pasta: path.join(BASE, 'avatar'), fps: QPS, duracao: duracao, audio: audio, semente: h % 100000,
      caixa: AVATAR2.caixa, dx: AVATAR2.dx, entrada: entrada, saida: saida }, l);
    if (roteiro.avatar === 'reel') { cfg.caixa = AVATAR2.reel.caixa; cfg.dx = AVATAR2.reel.dx; cfg.reel = true; }
    fs.writeFileSync(path.join(tmp, 'avatar.json'), JSON.stringify(cfg));
    console.log('  avatar: ' + (l.linha.map(([t, p]) => p + ' ' + t.toFixed(1) + 's').join(', ') || 'só a pose base'));
    try { roda('python3', [path.join(AQUI, 'avatar2.py'), path.join(tmp, 'avatar.json')]); }
    catch (e) { fs.renameSync(entrada, saida); throw e; }
    fs.rmSync(tmp, { recursive: true, force: true });
    return;
  }
  const pasta = path.join(BASE, 'avatar'), marc = path.join(pasta, 'poses.json');
  if (!fs.existsSync(marc)) { console.log('  ⚠ avatar: não achei ' + marc + '; o vídeo sai sem o avatar'); return; }
  const poses = Object.keys(JSON.parse(fs.readFileSync(marc, 'utf8'))).filter(k => !k.startsWith('_') && fs.existsSync(path.join(pasta, k + '.png')));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xe-avatar-'));
  const entrada = path.join(tmp, 'sem-avatar.mp4');
  fs.renameSync(saida, entrada);
  let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const cfg = { pasta: pasta, fps: QPS, duracao: duracao, poses: linhaDoAvatar(roteiro, poses), audio: audio, semente: h % 100000,
    ancora: AVATAR.ancora, caixa: AVATAR.caixa, olhos: AVATAR.olhos, largura: LARGURA, altura: ALTURA, entrada: entrada, saida: saida };
  fs.writeFileSync(path.join(tmp, 'avatar.json'), JSON.stringify(cfg));
  console.log('  avatar: ' + cfg.poses.map(([t, p]) => p + ' ' + t.toFixed(1) + 's').join(', '));
  try { roda('python3', [path.join(AQUI, 'avatar.py'), path.join(tmp, 'avatar.json')]); }
  catch (e) { fs.renameSync(entrada, saida); throw e; }
  fs.rmSync(tmp, { recursive: true, force: true });
}

function escolheMusica(clima, saida) {
  const pasta = path.join(BASE, 'musicas');
  if (!fs.existsSync(pasta)) return null;
  const opcoes = fs.readdirSync(pasta).filter(f => new RegExp('^' + clima + '(_\\d+)?\\.mp3$').test(f)).sort();
  if (!opcoes.length) return null;
  const nome = path.basename(saida);
  let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return path.join(pasta, opcoes[h % opcoes.length]);
}

// Os efeitos sonoros da edição "show": que som toca, em que segundo e com que volume.
function efeitosSonoros(roteiro) {
  const pasta = path.join(BASE, 'sons');
  if (roteiro.edicao !== 'show' || !fs.existsSync(pasta)) return [];
  const lista = [], som = (nome, t, vol) => {
    const f = path.join(pasta, nome + '.mp3');
    if (fs.existsSync(f)) lista.push({ arquivo: f, t: Math.max(0, t), vol: vol });
  };
  const D = roteiro.durLance;
  roteiro.eventos.forEach(ev => {
    if (ev.tipo === 'lance') {
      if (ev.mate) som('mate', ev.t + D * 0.9, 0.8);
      else if (ev.capturada) som('impacto', ev.t + D * 0.8, 0.55);
      else som('peca', ev.t + D * 0.85, 0.6);
      if (ev.xeque != null && !ev.mate) som('alerta', ev.t + D, 0.35);
    } else if (ev.tipo === 'tela') { som('whoosh', ev.t - 0.1, 0.6); if (ev.modelo === 'alerta') som('alerta', ev.t + 0.15, 0.4); if (ev.modelo === 'carimbo') som('impacto', ev.t + 0.6, 0.5); }
    else if (ev.tipo === 'etiqueta') som('pop', ev.t, 0.6);
    else if (ev.tipo === 'treme') som('impacto', ev.t, 0.55);
    else if (ev.tipo === 'mostra') som('whoosh', ev.t - 0.1, 0.5);
  });
  return lista;
}

// Filma o roteiro num estilo e monta o MP4 com o áudio.
// a tela do celular desenhado pelo palco (palco3d.css, .t-celular i)
const CEL = { x: 240, y: 500, w: 541, h: 920 };
// cada [tela celular] vale até o próximo lance, posição, tela, [limpa] ou [esconde]
// a gravação começa com a página em branco, ainda carregando: pula esse pedaço
const brancos = {};
function inicioSemBranco(arq) {
  if (brancos[arq] != null) return brancos[arq];
  let ini = 0;
  try {
    const r = require('child_process').execFileSync('ffmpeg', ['-v', 'error', '-t', '6', '-i', arq, '-vf',
      'fps=10,scale=54:92,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-'], { encoding: 'utf8' });
    const ys = [...r.matchAll(/YAVG=([\d.]+)/g)].map(m => +m[1]);
    const k = ys.findIndex(y => y < 233);
    ini = k > 0 ? k / 10 + 0.1 : 0;
  } catch (e) {}
  return (brancos[arq] = ini);
}
function janelasDoCelular(roteiro, duracao) {
  const fecha = ['lance', 'posicao', 'tela', 'limpa', 'esconde'];
  const js = []; let aberta = null;
  roteiro.eventos.forEach(ev => {
    if (aberta && fecha.includes(ev.tipo)) { aberta.ate = ev.t; js.push(aberta); aberta = null; }
    if (ev.tipo === 'tela' && ev.modelo === 'celular') {
      const nome = (ev.partes[0] || '').trim(), ini = parseFloat(ev.partes[1]) || 0;
      let arq = path.isAbsolute(nome) ? nome : path.join(BASE, nome);
      if (!/\.(mp4|mov|webm)$/i.test(arq)) arq += '.mp4';
      if (!fs.existsSync(arq)) throw new Error('[tela celular]: não achei a gravação ' + arq);
      aberta = { arquivo: arq, ini: Math.max(ini, inicioSemBranco(arq)), de: Math.max(ev.t, 0.75) };   // depois da capa
    }
  });
  if (aberta) { aberta.ate = duracao; js.push(aberta); }
  return js;
}

async function filma(roteiro, estilo, duracao, audio, saida) {
  const pagina = await abrePalco(estilo);
  await pagina.evaluate(r => window.XEV.prepara(r), Object.assign({}, roteiro, { estilo: estilo }));

  // fotografa só os quadros em que algo muda; cada foto vale por quantos quadros ficar igual
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xe-video-'));
  const total = Math.ceil(duracao * QPS);
  const fotos = [];
  const cdp = await pagina.context().newCDPSession(pagina);     // foto direta do Chromium: bem mais rápida
  for (let q = 0; q < total; q++) {
    const mudou = await pagina.evaluate(t => window.XEV.quadro(t), q / QPS);
    if (mudou || !fotos.length) {
      const f = path.join(tmp, 'q' + String(fotos.length).padStart(5, '0') + '.jpg');
      const foto = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 94, optimizeForSpeed: true });
      fs.writeFileSync(f, Buffer.from(foto.data, 'base64'));
      fotos.push({ arquivo: f, quadros: 1 });
    } else fotos[fotos.length - 1].quadros++;
  }
  await pagina.close();
  let lista = 'ffconcat version 1.0\n';
  fotos.forEach(f => { lista += "file '" + f.arquivo + "'\nduration " + (f.quadros / QPS).toFixed(6) + '\n'; });
  lista += "file '" + fotos[fotos.length - 1].arquivo + "'\n";
  fs.writeFileSync(path.join(tmp, 'lista.txt'), lista);

  // junta as fotos, a barrinha de progresso e o áudio (com o volume padronizado)
  const d = duracao.toFixed(3);
  const args = ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'lista.txt')];
  if (audio) args.push('-i', audio); else args.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo');
  args.push('-f', 'lavfi', '-i', 'color=c=0xffd36b:s=' + LARGURA + 'x10:r=' + QPS);
  // na edição "show", os efeitos sonoros (pasta sons/ das lições) entram no segundo de cada acontecimento
  const sons = efeitosSonoros(roteiro);
  sons.forEach(e => args.push('-i', e.arquivo));
  // música de fundo ("musica: suspense" no cabeçalho -> musicas/suspense.mp3 da pasta das lições), baixinha
  // com várias versões do mesmo clima (suspense_1.mp3, suspense_2.mp3...), cada vídeo pega uma,
  // sempre a mesma para o mesmo vídeo, para os vídeos parecidos não soarem iguais
  const fMusica = roteiro.musica ? escolheMusica(roteiro.musica, saida) : null;
  const comMusica = fMusica && fs.existsSync(fMusica);
  if (comMusica) args.push('-stream_loop', '-1', '-i', fMusica);
  const extras = sons.length + (comMusica ? 1 : 0);
  // [tela celular arquivo | segundo]: a gravação de tela entra dentro do celular desenhado pelo palco
  const clipes = janelasDoCelular(roteiro, duracao);
  clipes.forEach(c => args.push('-i', c.arquivo));
  const base = 3 + sons.length + (comMusica ? 1 : 0);
  let cel = '', ultimo = 'q';
  clipes.forEach((c, k) => {
    cel += '[' + (base + k) + ':v]trim=start=' + c.ini.toFixed(3) + ',setpts=PTS-STARTPTS,fps=' + QPS + ',scale=' + CEL.w + ':' + CEL.h +
      ':force_original_aspect_ratio=increase,crop=' + CEL.w + ':' + CEL.h + ':0:0,format=yuv420p,tpad=stop_mode=clone:stop_duration=600,setpts=PTS+' + c.de.toFixed(3) + '/TB[c' + k + '];' +
      '[' + ultimo + '][c' + k + ']overlay=' + CEL.x + ':' + CEL.y + ':enable=\'between(t,' + c.de.toFixed(3) + ',' + c.ate.toFixed(3) + ')\':eof_action=pass[k' + k + '];';
    ultimo = 'k' + k;
  });
  // com música, a voz é dividida em duas: uma vai para a mistura e a outra comanda o "ducking"
  // (a música baixa sozinha enquanto a voz fala e volta a subir nas pausas)
  let mix = '[1:a]' + (audio ? 'loudnorm=I=-16:TP=-1.5:LRA=11,' : '') + 'apad' + (comMusica ? ',asplit=2[voz][vozsc];' : extras ? '[voz];' : '[a]');
  sons.forEach((e, k) => { const ms = Math.round(e.t * 1000); mix += '[' + (3 + k) + ':a]aresample=48000,adelay=' + ms + ':all=1,volume=' + e.vol + '[s' + k + '];'; });
  if (comMusica) mix += '[' + (3 + sons.length) + ':a]aresample=48000,atrim=0:' + d + ',volume=0.32,afade=t=in:d=0.8,afade=t=out:st=' + Math.max(0, duracao - 1.5).toFixed(2) + ':d=1.5[mu0];' +
    '[mu0][vozsc]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=450:makeup=1[mu];';
  if (extras) mix += '[voz]' + sons.map((e, k) => '[s' + k + ']').join('') + (comMusica ? '[mu]' : '') + 'amix=inputs=' + (extras + 1) + ':normalize=0:duration=first[a]';
  args.push('-filter_complex',
    '[0:v]fps=' + QPS + ',format=yuv420p[q];' + cel + '[' + ultimo + '][2:v]overlay=x=\'-W+W*t/' + d + '\':y=H-10:shortest=0[v];' + mix,
    '-map', '[v]', '-map', '[a]', '-t', d,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(QPS),
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', saida);
  roda('ffmpeg', args);
  fs.rmSync(tmp, { recursive: true, force: true });
}

// ---------------------------------------------------------------- rascunho a partir de um áudio
// Ouve a gravação e escreve videos/licoes/NOME.txt com o texto dito, uma frase por linha,
// pronto para receber as ordens do tabuleiro. O áudio é copiado para videos/audios/.
function rascunho(audio, nome) {
  if (!fs.existsSync(audio)) throw new Error('Não achei o áudio ' + audio);
  nome = nome || path.basename(audio).replace(/\.[^.]+$/, '');
  fs.mkdirSync(PASTA.audios, { recursive: true });
  fs.mkdirSync(PASTA.licoes, { recursive: true });
  const destino = path.join(PASTA.audios, nome + path.extname(audio).toLowerCase());
  if (path.resolve(audio) !== destino) fs.copyFileSync(audio, destino);
  const arquivo = path.join(PASTA.licoes, nome + '.txt');
  if (fs.existsSync(arquivo)) throw new Error('Já existe ' + path.relative(process.cwd(), arquivo) + ': apague ou use --nome OUTRO');
  const ouvido = ouve(destino);
  const numero = (nome.match(/^\d+/) || [''])[0];
  // uma frase por linha
  const frases = ouvido.frases.join(' ').replace(/\s+/g, ' ').replace(/([.!?…])\s+/g, '$1\n').trim();
  fs.writeFileSync(arquivo, 'licao: ' + (numero ? Number(numero) : '') + '\ntitulo: \nposicao: inicial\n---\n' + frases + '\n');
  console.log('Rascunho em ' + path.relative(process.cwd(), arquivo) + '. Falta o título, a posição e as ordens do tabuleiro.');
  return arquivo;
}

// ---------------------------------------------------------------- linha de comando
async function principal() {
  const args = process.argv.slice(2), op = {}, nomes = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--previa') op.previa = true;
    else if (a === '--3d') op.estilo = '3d';
    else if (a === '--2d') op.estilo = '2d';
    else if (a === '--refaz') op.refaz = true;
    else if (a === '--voz') op.voz = true;
    else if (a === '--vozes') op.vozes = true;
    else if (a === '--audio') op.audio = args[++i];
    else if (a === '--foto') op.foto = Number(String(args[++i]).replace(',', '.'));
    else if (a === '--rascunho') op.rascunho = args[++i];
    else if (a === '--nome') op.nome = args[++i];
    else if (a[0] === '-') throw new Error('Opção desconhecida: ' + a);
    else nomes.push(a);
  }
  if (op.rascunho) { rascunho(op.rascunho, op.nome); return; }
  if (op.vozes) {
    (await voz.vozes()).forEach(v => console.log(v.voice_id + '  ' + (v.category || '').padEnd(13) + v.name));
    return;
  }
  if (!nomes.length) {
    console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 16).map(l => l.replace(/^\/\/ ?/, '')).join('\n'));
    return;
  }
  let feitos = 0, falhas = 0;
  try {
    if (nomes.length === 1 && nomes[0] === 'todas') {
      op.lote = true;
      const licoes = fs.readdirSync(PASTA.licoes).filter(f => /\.txt$/.test(f)).sort();
      for (const f of licoes) {
        try { if (await geraVideo(path.join(PASTA.licoes, f), op)) feitos++; }
        catch (e) { falhas++; console.error('  ✘ ' + f + ': ' + e.message); }
      }
      console.log(feitos + ' vídeo(s) gerado(s)' + (falhas ? ', ' + falhas + ' com erro' : '') + '.');
    } else {
      for (const n of nomes) await geraVideo(achaLicao(n), op);
    }
  } finally {
    for (const n of Object.values(navegadores)) await n.close();
  }
  if (falhas) process.exitCode = 1;
}

principal().catch(e => { console.error('✘ ' + e.message); process.exit(1); });
