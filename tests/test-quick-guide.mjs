import assert from 'node:assert/strict';
import fs from 'node:fs';
import {QUICK_GUIDE,renderQuickGuide} from '../modules/quick-guide.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
const resolve=makeDictionaryResolver(JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))));
let tokens=0,audio=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
assert.equal(QUICK_GUIDE.length,8);
for(const topic of QUICK_GUIDE){
 const html=renderQuickGuide(topic.id,esc);
 assert.match(html,/<h1>Quick Guide<\/h1>/);
 assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);
 assert.equal((html.match(/<table class="qg-table"/g)||[]).length,topic.tables.length);
 assert.doesNotMatch(html,/data-a="pathlevel:/);
 for(const t of topic.tables)for(const row of t.rows){
  assert.equal(row.length,t.headers.length,t.title);
  for(const c of row)if(typeof c==='object'){
   for(const token of c.fr.match(/[\p{L}\p{M}]+(?:[’'\-][\p{L}\p{M}]+)*/gu)||[]){
    const hit=resolve(token);
    assert.ok(hit&&hit.kind!=='english','Missing French mapping: '+token);
    tokens++;
   }
   if(c.audio){assert.ok(html.includes('data-a="noteaudio:'+esc(encodeURIComponent(c.fr))+'"'));audio++;}
  }
 }
}
const regular=QUICK_GUIDE[0].tables[0].rows;
assert.deepEqual(regular[3].slice(1).map(x=>x.fr),['nous parlons','nous finissons','nous attendons']);
assert.deepEqual(regular[5].slice(1).map(x=>x.fr),['ils parlent','ils finissent','ils attendent']);
const tenses=QUICK_GUIDE[0].tables[2].rows;
assert.deepEqual(tenses[1].slice(2,5).map(x=>x.fr),['j’ai parlé','j’ai fini','j’ai attendu']);
assert.deepEqual(tenses[4].slice(2,5).map(x=>x.fr),['je parlerai','je finirai','j’attendrai']);
assert.deepEqual(tenses[5].slice(2,5).map(x=>x.fr),['je parlerais','je finirais','j’attendrais']);
console.log('Quick Guide:',QUICK_GUIDE.length,'topics,',QUICK_GUIDE.reduce((n,t)=>n+t.tables.length,0),'tables,',tokens,'mapped French token instances,',audio,'playable cells.');
