// Renderiza el vídeo fotograma a fotograma con Chromium y lo codifica con ffmpeg.
// Uso:  node render.mjs es            -> out/westlabs-ia-art4.mp4
//       node render.mjs ca            -> out/westlabs-ia-art4-ca.mp4
//       node render.mjs es --stills 1,4.5,10   -> capturas sueltas en out/stills/
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const dir = path.dirname(fileURLToPath(import.meta.url));
const lang = process.argv[2] === 'ca' ? 'ca' : 'es';
const stillsArg = process.argv.indexOf('--stills');
const audioArg = process.argv.indexOf('--audio');
const audio = audioArg > -1 ? process.argv[audioArg + 1] : null;
const glArg = process.argv.indexOf('--gl');
const glScale = glArg > -1 ? process.argv[glArg + 1] : '1';   // resolución del 3D (1 = 1080×1920)
const url = pathToFileURL(path.join(dir, 'index.html')).href + `?render&lang=${lang}&gl=${glScale}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
await page.goto(url);
await page.waitForFunction('window.__ready === true');
const { total, fps } = await page.evaluate(() => ({ total: window.__TOTAL, fps: window.__FPS }));

if (stillsArg > -1) {
  const out = path.join(dir, 'out', 'stills');
  mkdirSync(out, { recursive: true });
  for (const t of process.argv[stillsArg + 1].split(',').map(Number)) {
    await page.evaluate(t => window.__seek(t), t);
    await page.screenshot({ path: path.join(out, `${lang}-${t.toFixed(2).padStart(5, '0')}.png`) });
  }
  await browser.close();
  process.exit(0);
}

mkdirSync(path.join(dir, 'out'), { recursive: true });
const outFile = path.join(dir, 'out', lang === 'es' ? 'westlabs-ia-art4.mp4' : `westlabs-ia-art4-${lang}.mp4`);
const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
if (audio) args.push('-i', audio);
args.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps),
  '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart');
if (audio) args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
args.push(outFile);
const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });

const frames = Math.round(total * fps);
const t0 = Date.now();
for (let f = 0; f < frames; f++) {
  await page.evaluate(t => window.__seek(t), f / fps);
  const buf = await page.screenshot({ type: 'jpeg', quality: 96 });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (f % 150 === 0) console.log(`${lang}: ${f}/${frames} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('OK', outFile);
