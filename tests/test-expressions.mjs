import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EXPRESSION_GROUPS as groups} from '../modules/expression-data.js';
import {makeDictionaryResolver,normalizeDictionary} from '../modules/dictionary.js';
import {installMastery} from '../modules/mastery.js';
const content=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));
content.dictionary=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const members=groups.flatMap(g=>g.members), lookup=makeDictionaryResolver(content.dictionary);
assert.equal(groups.length,34);assert.equal(members.length,120);
assert.equal(new Set(members.map(m=>m.id)).size,120);
assert.equal(new Set(members.map(m=>normalizeDictionary(m.fr))).size,120);
assert.equal(members.filter(m=>m.id.startsWith('expression-v1768-')).length,67);
assert.equal(new Set(content.vocabulary.map(w=>w.id)).size,content.vocabulary.length);
for(const g of groups){
 assert.ok(g.title&&g.note&&g.kind&&g.members.length>=2,g.id);
 for(const m of g.members){
  assert.ok(content.vocabulary.some(w=>w.id===m.id),m.id);
  assert.ok(m.en&&m.usage,m.fr);
  assert.ok(Object.hasOwn(content.dictionary,normalizeDictionary(m.fr)),m.fr);
  for(const t of m.fr.match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)||[]){
   const r=lookup(t);assert.ok(r?.item&&!['variant','english','notation'].includes(r.kind),t);
  }
 }
}
assert.equal(groups[0].id,'farewell');
assert.equal(groups[0].members.length,6);
const events={},spoken=[],evidence=[],oldId=groups[0].members[0].id,store={'parlons-v142':JSON.stringify({words:{[oldId]:{skills:{Listening:{ok:1,total:2}},due:0,streak:1}},custom:[],favorites:[oldId],collections:{},questions:{},font:'normal'})};
let markup='',answer='',lab;
globalThis.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v};
globalThis.document={documentElement:{dataset:{}},addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:id=>id==='#vm-answer'?{value:answer}:null};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VOC=content.vocabulary.map((w,i)=>({i,id:w.id,fr:w.fr,en:w.en,lv:w.level,tp:w.topic,ty:w.type,p:w.pronunciation||'',everydayReply:w.everydayReply}));
lab=installMastery({VOC,U:[],CONTENT:content,S:{},esc,say:(fr,rate)=>spoken.push([fr,rate]),render:()=>markup=lab.vocab(),act(){},weak:{record:r=>evidence.push(r)},mic(){},ai:async()=>'',legacy:()=>'',sentenceLab:{}});
const click=async a=>{for(const fn of events.click)await fn({target:{closest:s=>s==='[data-master]'?{dataset:{master:a}}:null}})};
const search=value=>{for(const f of events.change)f({target:{dataset:{mf:'query'},value}})};


for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'A0'}});markup=lab.vocab();
assert.match(markup,/Similar expressions <small>22 groups/);
await click('similar-expressions');assert.match(markup,/22 matching groups/);
assert.match(markup,/See you soon \/ later/);assert.match(markup,/within the same day/);
assert.match(markup,/data-expression-group="farewell"/);assert.doesNotMatch(markup,/data-similar-sound-group=/);
assert.equal((markup.match(/data-expression-group=/g)||[]).length,6);
await click('nextpage');assert.match(markup,/2 \/ 4/);
search("à tout à l'heure");assert.match(markup,/1 matching groups · 6 expressions/);
search('see you soon');assert.match(markup,/1 matching groups · 6 expressions/);
await click('audio:À bientôt !');await click('slow:À tout à l’heure !');
assert.deepEqual(spoken,[['À bientôt !',undefined],['À tout à l’heure !',.65]]);
assert.match(markup,/aria-label="Remove from favorites: À bientôt !"/);
await click('homophone-practice:farewell');assert.match(markup,/Recall expression/);assert.match(markup,/See you soon \/ later/);
assert.doesNotMatch(markup,/À bientôt !|À tout à l’heure !/);
answer="À tout à l'heure";await click('check');assert.match(markup,/Correct!/);
const alternate=groups[0].members[1].id,saved=JSON.parse(store['parlons-v142']);
assert.equal(saved.words[alternate].skills.Spelling.ok,1);assert.ok(saved.favorites.includes(oldId));
assert.equal(saved.words[oldId].skills.Listening.total,2);
const before=evidence.length;answer='Au revoir';await click('check');assert.match(markup,/another expression may be valid/);assert.equal(evidence.length,before);
await click('skill:Listening');assert.doesNotMatch(markup,/À bientôt !/);
await click('expression-listen');await click('expression-listen-slow');assert.deepEqual(spoken.slice(-2),[['À bientôt !',undefined],['À bientôt !',.65]]);
answer='À tout à l’heure !';await click('check');assert.match(markup,/Model answer: À bientôt/);
answer='À bientôt';await click('check');assert.match(markup,/Correct!/);
assert.equal(JSON.parse(store['parlons-v142']).words[oldId].skills.Listening.total,4);
await click('vm:Explore');search('');for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'B1'}});markup=lab.vocab();assert.match(markup,/34 matching groups · 120 expressions/);
await click('similar-sounds');assert.match(markup,/40 matching groups · 90 forms/);assert.doesNotMatch(markup,/data-expression-group=/);
await click('homophones');assert.match(markup,/39 matching groups · 95 forms/);
await click('cognate:All');assert.doesNotMatch(markup,/data-homophone-group=/);
console.log('PASS: 34 intent groups, 120 expressions, 67 new canonical IDs, offline lookup, complete-group search, pagination, word audio, alternative recall and exact listening, preserved progress and other filters.');
