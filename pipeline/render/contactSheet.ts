/** Contact sheet: tile N frames (from stills or a rendered video) into one image for review. */
import { run } from '../lib/exec';

export function contactSheetFromImages(files: string[], out: string, cols = 4, thumbW = 480) {
  const rows = Math.ceil(files.length / cols);
  const inputs = files.flatMap((f) => ['-i', f]);
  const scaled = files.map((_, i) => `[${i}:v]scale=${thumbW}:-2,setsar=1[v${i}]`).join(';');
  const pads = Array.from({ length: rows * cols - files.length }, (_, k) => `color=c=black:s=${thumbW}x${Math.round((thumbW * 9) / 16)}:d=1[p${k}]`).join(';');
  const labels = [...files.map((_, i) => `[v${i}]`), ...Array.from({ length: rows * cols - files.length }, (_, k) => `[p${k}]`)].join('');
  const filter = `${scaled}${pads ? ';' + pads : ''};${labels}xstack=inputs=${rows * cols}:layout=${layout(cols, rows, thumbW)}[out]`;
  run('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', filter, '-map', '[out]', '-frames:v', '1', out]);
  return out;
}

function layout(cols: number, rows: number, w: number) {
  const h = `h0`;
  const cells: string[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push(`${c === 0 ? 0 : Array.from({ length: c }, () => 'w0').join('+')}_${r === 0 ? 0 : Array.from({ length: r }, () => h).join('+')}`);
  void w;
  return cells.join('|');
}

export function contactSheetFromVideo(video: string, out: string, n = 16, cols = 4, durationSec?: number) {
  const dur = durationSec ?? parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).trim());
  const step = dur / n;
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-vf', `fps=1/${step.toFixed(4)},scale=480:-2,tile=${cols}x${Math.ceil(n / cols)}:padding=4:color=black`, '-frames:v', '1', out]);
  return out;
}
