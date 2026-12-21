#!/usr/bin/env node
// Gera um episódio de HISTÓRIA (curiosidades do xadrez contadas como um desenho animado).
//
//   node videos/historia.js 001-partida-no-espaco --voz      grava a fala na ElevenLabs e faz o vídeo
//   node videos/historia.js 001-partida-no-espaco            refaz o vídeo com o áudio já gravado
//   node videos/historia.js 001-partida-no-espaco --foto 12  só uma foto do segundo 12 (para conferir)
//   node videos/historia.js 001-partida-no-espaco --previa   sem áudio, com tempos estimados
//
// O texto fica em historias/NNN-nome.txt, na pasta das lições (express-licoes):
//   episodio: 1
//   titulo: A primeira partida no espaço
//   cena: partida-no-espaco          <- o arquivo videos/historia/cenas/partida-no-espaco.js
//   ---
//   [abertura] Junho de 1970. [nave] A bordo da nave...
// Cada [marca] guarda o segundo da palavra seguinte; a cena usa essas marcas para cortar a
// câmera e animar os personagens no ponto certo da fala.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const voz = require('./voz.js');

const AQUI = __dirname, RAIZ = path.join(AQUI, '..');
const VIZINHA = path.join(AQUI, '..', '..', 'express-licoes');
const BASE = process.env.XE_LICOES ? path.resolve(process.env.XE_LICOES) : (fs.existsSync(VIZINHA) ? VIZINHA : AQUI);
const PASTA = { historias: path.join(BASE, 'historias'), audios: path.join(BASE, 'audios'), prontos: path.join(AQUI, 'prontos') };
const QPS = 30, LARGURA = 1080, ALTURA = 1920, SOBRA = 1.6;
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };

function roda(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(cmd + ' falhou: ' + (r.stderr || '').slice(-800));
  return r.stdout;
}
const duracaoDoAudio = a => Number(roda('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a]).trim());

// texto -> cabeçalho, fala (sem as marcas) e o índice da palavra de cada marca
function le(texto) {
  const [cab, corpo] = texto.includes('\n---') ? texto.split(/\n---\s*\n/) : ['', texto];
  const h = {};
  cab.split('\n').forEach(l => { const m = l.match(/^\s*(\w+)\s*:\s*(.*)$/); if (m) h[m[1]] = m[2].trim(); });
  const palavras = [], marcas = [];
  corpo.replace(/\[([^\]]+)\]|(\S+)/g, (_, marca, palavra) => {
    if (marca) marcas.push({ nome: marca.trim(), palavra: palavras.length });
    else palavras.push(palavra);
    return '';
  });
  return { h, palavras, fala: palavras.join(' '), marcas };
}

let navegador = null;
async function abre() {
  if (!navegador) navegador = await require('playwright').chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pagina = await navegador.newPage({ viewport: { width: LARGURA, height: ALTURA }, deviceScaleFactor: 1 });
  pagina.on('pageerror', e => console.error('  ✘ erro na cena: ' + e.message));
  pagina.on('console', m => { if (m.type() === 'error') console.error('  ✘ ' + m.text()); });
  await pagina.route('http://palco.local/**', rota => {
    const f = path.join(RAIZ, decodeURIComponent(new URL(rota.request().url()).pathname));
    if (!f.startsWith(RAIZ) || !fs.existsSync(f)) return rota.fulfill({ status: 404, body: '' });
    rota.fulfill({ status: 200, contentType: TIPOS[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
  });
  await pagina.goto('http://palco.local/videos/historia/episodio.html');
  await pagina.waitForFunction(() => window.XEH, null, { timeout: 60000 });
  return pagina;
}

async function gera(nome, op) {
  const arquivo = fs.existsSync(nome) ? nome : path.join(PASTA.historias, nome.replace(/\.txt$/, '') + '.txt');
  if (!fs.existsSync(arquivo)) throw new Error('Não achei ' + arquivo);
  nome = path.basename(arquivo, '.txt');
  const ep = le(fs.readFileSync(arquivo, 'utf8'));
  const audio = path.join(PASTA.audios, nome + '.mp3'), tempos = audio.replace(/\.mp3$/, '.palavras.json');

  if (op.voz && !op.previa) {
    console.log('  gravando a fala na ElevenLabs...');
    fs.mkdirSync(PASTA.audios, { recursive: true });
    const g = await voz.grava(ep.fala, audio, voz.config(BASE));
    fs.writeFileSync(tempos, JSON.stringify(g));
  }
  const temAudio = !op.previa && fs.existsSync(audio) && fs.existsSync(tempos);
  if (!temAudio && !op.previa && op.foto == null) throw new Error('Ainda não há áudio para "' + nome + '": use --voz (ou --previa)');

  // o segundo de cada palavra: o da ElevenLabs, ou estimado (0,33 s por palavra)
  let ditas, durFala;
  if (temAudio) {
    ditas = JSON.parse(fs.readFileSync(tempos, 'utf8')).palavras;
    if (ditas.length !== ep.palavras.length) console.log('  ⚠ o texto mudou desde a gravação: grave de novo com --voz');
    durFala = duracaoDoAudio(audio);
  } else {
    let t = 0.4; ditas = ep.palavras.map(p => { const d = { p, ini: t, fim: t + 0.3 }; t += /[.!?…]$/.test(p) ? 0.75 : 0.33; return d; });
    durFala = t;
  }
  const marcas = {};
  ep.marcas.forEach(m => { const d = ditas[Math.min(m.palavra, ditas.length - 1)]; marcas[m.nome] = d ? d.ini : durFala; });
  const duracao = durFala + SOBRA;
  const roteiro = { cena: ep.h.cena, titulo: ep.h.titulo || '', episodio: ep.h.episodio || '', marcas, duracao,
    palavras: ep.palavras.map((p, i) => ({ p, ini: ditas[i] ? ditas[i].ini : 0, fim: ditas[i] ? ditas[i].fim : 0 })) };

  console.log('▶ ' + nome + (ep.h.titulo ? '  (' + ep.h.titulo + ')' : ''));
  if (process.env.XE_MARCAS) console.log('  ' + Object.entries(marcas).map(([k, v]) => k + ' ' + v.toFixed(1)).join(' · '));
  const pagina = await abre();
  await pagina.evaluate(r => window.XEH.prepara(r), roteiro);
  fs.mkdirSync(PASTA.prontos, { recursive: true });

  if (op.foto != null) {
    const fotos = [].concat(op.foto);
    for (const s of fotos) {
      await pagina.evaluate(t => window.XEH.quadro(t), s);
      const png = path.join(PASTA.prontos, nome + '-' + String(s).replace('.', '_') + 's.png');
      await pagina.screenshot({ path: png });
      console.log('  foto: ' + path.relative(process.cwd(), png));
    }
    await pagina.close();
    return;
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xe-historia-'));
  const total = Math.ceil(duracao * QPS), cdp = await pagina.context().newCDPSession(pagina);
  const inicio = Date.now();
  for (let q = 0; q < total; q++) {
    await pagina.evaluate(t => window.XEH.quadro(t), q / QPS);
    const foto = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93, optimizeForSpeed: true });
    fs.writeFileSync(path.join(tmp, 'q' + String(q).padStart(5, '0') + '.jpg'), Buffer.from(foto.data, 'base64'));
    if (q % 150 === 149) console.log('  ' + (q + 1) + '/' + total + ' quadros (' + Math.round((Date.now() - inicio) / 1000) + 's)');
  }
  await pagina.close();

  const saida = path.join(PASTA.prontos, nome + '.mp4'), d = duracao.toFixed(3);
  const args = ['-y', '-v', 'error', '-framerate', String(QPS), '-i', path.join(tmp, 'q%05d.jpg')];
  if (temAudio) args.push('-i', audio); else args.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo');
  args.push('-filter_complex', '[1:a]' + (temAudio ? 'loudnorm=I=-16:TP=-1.5:LRA=11,' : '') + 'apad[a]',
    '-map', '0:v', '-map', '[a]', '-t', d, '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', saida);
  roda('ffmpeg', args);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('  ✔ ' + path.relative(process.cwd(), saida) + '  (' + duracao.toFixed(1) + 's, ' + Math.round((Date.now() - inicio) / 1000) + 's para fazer)');
}

async function principal() {
  const args = process.argv.slice(2), op = {}, nomes = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--voz') op.voz = true;
    else if (a === '--previa') op.previa = true;
    else if (a === '--foto') op.foto = String(args[++i]).split(',').map(Number);
    else if (a[0] === '-') throw new Error('Opção desconhecida: ' + a);
    else nomes.push(a);
  }
  if (!nomes.length) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 17).map(l => l.replace(/^\/\/ ?/, '')).join('\n')); return; }
  try { for (const n of nomes) await gera(n, op); }
  finally { if (navegador) await navegador.close(); }
}
principal().catch(e => { console.error('✘ ' + e.message); process.exit(1); });
