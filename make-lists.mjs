// Writes the readable lists in lists/ from original.js and new.js.
// Run: node make-lists.mjs
import fs from 'node:fs';
import vm from 'node:vm';

const here = new URL('./', import.meta.url);
const code = ['original.js', 'new.js'].map(f => fs.readFileSync(new URL(f, here), 'utf8')).join('\n');
const { ORIGINAL, NEW, DECK, ROLLS, LEVELS } = vm.runInNewContext(code + '\n;({ ORIGINAL, NEW, DECK, ROLLS, LEVELS })');

const show = text => text.replace(/\{(\w+)\}/g, (_, k) => {
  if (!ROLLS[k]) throw new Error(`No roll called {${k}}`);
  return ROLLS[k].any;
});

// Checks that stop a bad card from getting into the deck.
const names = DECK.map(d => d.name);
const dupes = names.filter((x, i) => names.indexOf(x) !== i);
if (dupes.length) throw new Error('Duplicate names: ' + dupes.join(', '));
for (const d of ORIGINAL) {
  if (typeof d.verdict === 'number' && d.verdict === d.from) throw new Error(`${d.name} is "moved" to its own level`);
  if (d.verdict !== 'keep' && !d.why) throw new Error(`${d.name} needs a reason`);
}
for (const d of DECK) show(d.rule);

const verdict = d => d.verdict === 'keep' ? 'Kept' : d.verdict === 'cut' ? 'Cut' : `Moved to ${LEVELS[d.verdict]}`;
const row = cells => `| ${cells.join(' | ')} |`;

let a = `# Original drawbacks by difficulty\n\n${ORIGINAL.length} drawbacks from Drawback Chess, with my verdict on each for bughouse. The score is the official 0-100 difficulty. A dash means it wasn't in the saved glossary, so the level is my guess.\n`;
LEVELS.forEach((l, i) => {
  const t = ORIGINAL.filter(d => d.from === i);
  a += `\n## ${l} (${t.length})\n\n${row(['Drawback', 'Score', 'Original rule', 'For bughouse', 'Why'])}\n${row(['---', '---', '---', '---', '---'])}\n`;
  a += t.map(d => row([d.name, d.score ?? '-', d.rule, verdict(d), d.why])).join('\n') + '\n';
});

let b = `# Bughouse drawbacks by difficulty\n\n${DECK.length} cards: originals that carry over, originals that moved to a different level, and new ones written for bughouse.\n`;
LEVELS.forEach((l, i) => {
  const t = DECK.filter(d => d.level === i);
  b += `\n## ${l} (${t.length})\n`;
  for (const [kind, title] of [['kept', 'Kept'], ['moved', 'Moved here'], ['new', 'New']]) {
    const k = t.filter(d => d.kind === kind);
    if (!k.length) continue;
    b += `\n### ${title} (${k.length})\n\n`;
    b += k.map(d => `- **${d.name}:** ${show(d.rule)}${kind === 'moved' ? ` *(was ${LEVELS[d.from]})*` : ''}${d.inPerson ? ' *(in person only)*' : ''}`).join('\n') + '\n';
  }
});

fs.mkdirSync(new URL('lists/', here), { recursive: true });
fs.writeFileSync(new URL('lists/original.md', here), a);
fs.writeFileSync(new URL('lists/bughouse.md', here), b);

const c = f => ORIGINAL.filter(f).length;
console.log(`originals ${ORIGINAL.length}: kept ${c(d => d.verdict === 'keep')}, moved ${c(d => typeof d.verdict === 'number')}, cut ${c(d => d.verdict === 'cut')}`);
console.log(`new ${NEW.length}, deck ${DECK.length}`);
LEVELS.forEach((l, i) => {
  const t = DECK.filter(d => d.level === i), k = x => t.filter(d => d.kind === x).length;
  console.log(`${l}: ${t.length} (kept ${k('kept')}, moved ${k('moved')}, new ${k('new')})`);
});
