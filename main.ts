// Last-Line Deduper: keep each line's last occurrence, order by last occurrence.
import { readFileSync, writeFileSync } from 'node:fs';
const inp = process.env.MAKEFUN_INPUT || 'input.txt';
const out = process.env.MAKEFUN_OUTPUT || 'output.txt';
const text = readFileSync(inp, 'utf8');
const lines = text.split('\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();
const last = new Map<string, number>();
for (let i = 0; i < lines.length; i++) last.set(lines[i], i);
const idx = [...last.values()].sort((a, b) => a - b);
const kept = new Array<string>(idx.length);
for (let i = 0; i < idx.length; i++) kept[i] = lines[idx[i]];
writeFileSync(out, kept.join('\n') + '\n');
