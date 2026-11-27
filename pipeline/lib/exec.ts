import { spawn, spawnSync } from 'node:child_process';

export function run(cmd: string, args: string[], opts: { cwd?: string; quiet?: boolean } = {}): string {
  const r = spawnSync(cmd, args, { cwd: opts.cwd, encoding: 'utf8', maxBuffer: 1024 * 1024 * 512 });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(' ')} failed (${r.status}):\n${r.stderr?.slice(-4000)}`);
  return (r.stdout ?? '') + (r.stderr ?? '');
}

export function runAsync(cmd: string, args: string[], opts: { cwd?: string; onLine?: (l: string) => void } = {}): Promise<{ code: number; out: string }> {
  return new Promise((res) => {
    const p = spawn(cmd, args, { cwd: opts.cwd });
    let out = '';
    const on = (d: Buffer) => { const s = d.toString(); out += s; if (opts.onLine) s.split('\n').forEach((l) => l && opts.onLine!(l)); };
    p.stdout.on('data', on); p.stderr.on('data', on);
    p.on('close', (code) => res({ code: code ?? 1, out }));
  });
}

export const log = (...a: unknown[]) => console.log('\x1b[36m[vid]\x1b[0m', ...a);
export const warn = (...a: unknown[]) => console.warn('\x1b[33m[warn]\x1b[0m', ...a);
