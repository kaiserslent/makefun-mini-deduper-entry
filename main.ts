// Last-Line Deduper: keep each line's last occurrence, order by last occurrence.
// make.fun program protocol: read every /input/<id>.in, write /output/<id>.out.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

function dedup(text: string): string {
  const lines = text.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const seen = new Set<string>();
  const keptReversed: string[] = [];
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (!seen.has(line)) {
      seen.add(line);
      keptReversed.push(line);
    }
  }
  keptReversed.reverse();
  return keptReversed.length ? keptReversed.join('\n') + '\n' : '';
}

if (existsSync('/input')) {
  mkdirSync('/output', { recursive: true });
  for (const name of readdirSync('/input')) {
    if (!name.endsWith('.in')) continue;
    const text = readFileSync('/input/' + name, 'utf8');
    writeFileSync('/output/' + name.slice(0, -3) + '.out', dedup(text));
  }
} else {
  // Local fallback for manual testing only.
  const inp = process.env.MAKEFUN_INPUT || 'input.txt';
  const out = process.env.MAKEFUN_OUTPUT || 'output.txt';
  writeFileSync(out, dedup(readFileSync(inp, 'utf8')));
}
