import assert from 'node:assert/strict';
import fs from 'node:fs';
import {HOMOPHONE_GROUPS} from '../modules/homophone-data.js';
import {makeDictionaryResolver,normalizeDictionary} from '../modules/dictionary.js';
import {installMastery} from '../modules/mastery.js';

const content=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));
content.dictionary=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const groups=HOMOPHONE_GROUPS, members=groups.flatMap(g=>g.members);
assert.equal(groups.length,39);assert.equal(members.length,95);
assert.equal(groups.filter(g=>g.near).length,3);
assert.equal(new Set(members.map(m=>m.id)).size,95);
assert.equal(new Set(members.map(m=>normalizeDictionary(m.fr))).size,95);
assert.equal(members.filter(m=>m.id.startsWith('homophone-v1765-')).length,33);
assert.equal(new Set(content.vocabulary.map(w=>w.id)).size,content.vocabulary.length);
const lookup=makeDictionaryResolver(content.dictionary);
for(const g of groups){
 assert.ok(g.ipa&&g.hint&&g.note&&g.kind&&g.members.length>=2);
 for(const m of g.members){
  assert.ok(content.vocabulary.some(w=>w.id===m.id),m.id);
  assert.ok(m.en&&m.exampleEn&&m.example);
  assert.ok(Object.hasOwn(content.dictionary,normalizeDictionary(m.fr)),m.fr);
  const needle=normalizeDictionary(m.fr),sentence=normalizeDictionary(m.example);
  assert.ok(sentence.includes(needle),m.example);
  for(const t of (m.fr+' '+m.example).match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)||[]){
   const r=lookup(t);assert.ok(r?.item&&!['variant','english','notation'].includes(r.kind),t);
  }
 }
}
assert.deepEqual(groups.find(g=>g.id==='ou').members.map(m=>m.fr),['ou','où']);
assert.deepEqual(groups.find(g=>g.id==='a').members.map(m=>m.fr),['a','à','as']);
assert.deepEqual(groups.find(g=>g.id==='marche').members.map(m=>m.fr),['marché','marcher']);
const events={},spoken=[],evidence=[],oldId='v81',store={'parlons-v142':JSON.stringify({words:{[oldId]:{skills:{Listening:{ok:1,total:2}},due:0,streak:1}},custom:[],favorites:[oldId],collections:{},questions:{},font:'normal'})};
let markup='',answer='',lab;
globalThis.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v};
globalThis.document={documentElement:{dataset:{}},addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:id=>id==='#vm-answer'?{value:answer}:null};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VOC=content.vocabulary.map((w,i)=>({i,id:w.id,fr:w.fr,en:w.en,lv:w.level,tp:w.topic,ty:w.type,p:w.pronunciation||'',everydayReply:w.everydayReply}));
lab=installMastery({VOC,U:[],CONTENT:content,S:{},esc,say:(fr,rate)=>spoken.push([fr,rate]),render:()=>markup=lab.vocab(),act(){},weak:{record:r=>evidence.push(r)},mic(){},ai:async()=>'',legacy:()=>'',sentenceLab:{}});
const click=async a=>{for(const fn of events.click)await fn({target:{closest:s=>s==='[data-master]'?{dataset:{master:a}}:null}})};
const search=value=>{for(const f of events.change)f({target:{dataset:{mf:'query'},value}})};
for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'A0'}});markup=lab.vocab();
assert.match(markup,/Homophones <small>12 groups/);
await click('homophones');assert.match(markup,/12 matching groups/);
assert.match(markup,/ou \/ où/);assert.match(markup,/a \/ à \/ as/);assert.match(markup,/marché \/ marcher/);
assert.match(markup,/Similar sounds/);
assert.equal((markup.match(/data-homophone-group=/g)||[]).length,6);
await click('nextpage');assert.match(markup,/2 \/ 2/);assert.equal((markup.match(/data-homophone-group=/g)||[]).length,6);
search('où');assert.match(markup,/1 matching groups · 2 forms/);assert.match(markup,/ou \/ où/);
search('market');assert.match(markup,/1 matching groups · 2 forms/);assert.match(markup,/marché \/ marcher/);
await click('audio:marché');await click('slow:marcher');await click('audio:Je vais au marché.');
assert.deepEqual(spoken,[['marché',undefined],['marcher',.65],['Je vais au marché.',undefined]]);
assert.match(markup,/aria-label="Remove from favorites: marché"/);
await click('homophone-practice:marche');assert.match(markup,/Listen to the full example/);assert.match(markup,/Je vais au ____\./);assert.doesNotMatch(markup,/Je vais au marché\.|lang="fr-CA">marché/);
await click('homophone-listen');assert.deepEqual(spoken.at(-1),['Je vais au marché.',undefined]);
await click('homophone-listen-slow');assert.deepEqual(spoken.at(-1),['Je vais au marché.',.65]);
answer='marcher';await click('check');assert.match(markup,/Model answer: marché/);
answer='marché';await click('check');assert.match(markup,/Correct!/);
const saved=JSON.parse(store['parlons-v142']);assert.equal(saved.words[oldId].skills.Listening.total,4);assert.equal(saved.words[oldId].skills.Listening.ok,2);assert.ok(saved.favorites.includes(oldId));assert.equal(evidence.at(-1).fr,'le marché');
await click('next');assert.match(markup,/Je vais ____\./);
await click('vm:Explore');search('');for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'B1'}});markup=lab.vocab();assert.match(markup,/39 matching groups · 95 forms/);
search('reindeer');assert.match(markup,/reine \/ renne/);
await click('cognate:All');assert.doesNotMatch(markup,/data-homophone-group=/);
for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'A0'}});markup=lab.vocab();await click('replytopic');assert.match(markup,/35 matching entries/);
console.log('PASS: 39 sound groups, 95 unique forms, 33 new stable vocabulary IDs, exact offline lookup, grouped search and level scope, pagination, word/example audio, contextual recall, strict spelling and retained favorite/progress IDs.');
