import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const composers=JSON.parse(await readFile(new URL('../data/composers.json',import.meta.url),'utf8'));
const works=JSON.parse(await readFile(new URL('../data/works.json',import.meta.url),'utf8'));
const curated=JSON.parse(await readFile(new URL('../data/curated-fifty.json',import.meta.url),'utf8'));
const catalogue=JSON.parse(await readFile(new URL('../data/catalogue.json',import.meta.url),'utf8'));
const readme=await readFile(new URL('../README.md',import.meta.url),'utf8');

test('README numeric claims match atlas and listening data',()=>{
  const totalWorks=works.entries.reduce((sum,entry)=>sum+entry.works.length,0);
  const curatedCount=curated.pieces.length;
  const bach=curated.pieces.filter(piece=>piece.composer==='bach').length;
  const nonBachComposers=new Set(curated.pieces.filter(piece=>piece.composer!=='bach').map(piece=>piece.composer)).size;
  const movementCount=catalogue.works.flatMap(work=>work.movements).length+catalogue.miniatures.length;
  assert.equal(composers.length,102);
  assert.equal(totalWorks,510);
  assert.equal(curatedCount,50);
  assert.equal(bach,30);
  assert.equal(nonBachComposers,7);
  assert.equal(movementCount,45);
  assert.match(readme,/102 composers/);
  assert.match(readme,/50 pieces or named\s+movements: 30 Bach Inventions\/Sinfonias and 20 selections across seven other\s+composers/);
  assert.match(readme,/510 linked works and 45 additional local\s+MIDI movements/);
});
