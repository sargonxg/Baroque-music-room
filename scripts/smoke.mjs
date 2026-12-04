#!/usr/bin/env node
import {spawnSync} from 'node:child_process';
import {access, readFile, stat} from 'node:fs/promises';
import {join} from 'node:path';

const run=spawnSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'});
if(run.status!==0)process.exit(run.status??1);

const html=await readFile('dist/index.html','utf8');
const required=[
  'Baroque · A listening atlas',
  'Listen across Baroque Europe',
  'Skip to the atlas',
  'Composer atlas',
  'Listen with the score',
  'role="status"',
  'opensheetmusicdisplay'
];
for(const needle of required){
  if(!html.includes(needle)){
    console.error('smoke: missing string in dist/index.html:', needle);
    process.exit(1);
  }
}

for(const path of ['dist/index.html','dist/_headers','dist/assets','dist/data/composers.json']){
  await access(path);
}
const info=await stat('dist/index.html');
if(info.size<50_000){
  console.error('smoke: dist/index.html unexpectedly small');
  process.exit(1);
}

const headers=await readFile('dist/_headers','utf8');
if(!headers.includes('Content-Security-Policy:')||headers.includes('unsafe-inline')){
  console.error('smoke: unexpected CSP headers');
  process.exit(1);
}

await access(join('dist','assets','score-renderer','osmd-2.3.0.min.js'));
console.log('smoke ok: dist built with atlas, listening desk and CSP headers');
