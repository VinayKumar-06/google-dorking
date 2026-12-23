import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
const run = (...a)=>spawnSync(process.execPath,['skills/google-dorking/scripts/query.mjs',...a],{encoding:'utf8'});
for (const [mode,suffix] of Object.entries({person:' biography',photo:' credits',place:' landmark',organisation:' official',paper:' research',document:' filetype:pdf',topic:''}))
  test(mode,()=>{
    const r=run(mode,'హంపి & Hampi','--site','Example.org','--context','India','--exclude','draft','--after','2024-02-29','--before','2025-01-01');
    assert.equal(r.status,0);
    const {query,url}=JSON.parse(r.stdout);
    assert.equal(query,'"హంపి & Hampi" "India"'+suffix+' site:example.org -"draft" after:2024-02-29 before:2025-01-01');
    assert.equal(new URL(url).searchParams.get('q'),query);
    assert.equal(new URL(url).origin,'https://www.google.com');
  });
for (const args of [[''],['a" OR b'],['a','--site','x.org/path'],['a','--after','2025-02-29'],['a','--after','2025-01-01','--before','2024-01-01'],['a','--unknown']])
  test('reject '+JSON.stringify(args),()=>assert.equal(run('topic',...args).status,1));

test('normalizes full-width Latin characters and collapses repeated spaces', () => {
  const r = run('topic', '  \uFF27\uFF41\uFF52\uFF44\uFF45\uFF4E   \uFF33\uFF54\uFF55\uFF44\uFF59  ');
  assert.equal(r.status, 0);
  const { query, url } = JSON.parse(r.stdout);
  assert.equal(query, '"Garden Study"');
  assert.equal(new URL(url).searchParams.get('q'), query);
});

import { readFileSync } from 'node:fs';
const examples = [
  ['document', 'annual report', '--site', 'isro.gov.in'],
  ['photo', 'Pillars of Creation', '--context', 'Webb', '--site', 'nasa.gov'],
  ['topic', 'Hampi', '--site', 'whc.unesco.org']
];
const readme = readFileSync(new URL('./README.md', import.meta.url), 'utf8');
for (const args of examples) {
  test('README query and link for ' + args[1], () => {
    const {query, url} = JSON.parse(run(...args).stdout);
    assert.ok(readme.includes('|' + ' `' + query + '` | [Search](' + url + ')'));
  });
}
