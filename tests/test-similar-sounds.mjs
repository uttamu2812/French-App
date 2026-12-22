import assert from 'node:assert/strict';
import fs from 'node:fs';
import {SIMILAR_SOUND_GROUPS as groups} from '../modules/similar-sound-data.js';
import {makeDictionaryResolver,normalizeDictionary} from '../modules/dictionary.js';
import {installMastery} from '../modules/mastery.js';

const content=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));
content.dictionary=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const members=groups.flatMap(g=>g.members), lookup=makeDictionaryResolver(content.dictionary);
assert.equal(groups.length,40);assert.equal(members.length,90);
assert.equal(new Set(members.map(m=>m.id)).size,90);
assert.equal(new Set(members.map(m=>normalizeDictionary(m.fr))).size,90);
assert.equal(members.filter(m=>m.id.startsWith('similar-v1766-')).length,16);
assert.equal(new Set(content.vocabulary.map(w=>w.id)).size,content.vocabulary.length);
for(const g of groups){
 assert.ok(g.note&&g.kind&&g.members.length>=2,g.id);
 assert.equal(new Set(g.members.map(m=>m.ipa)).size,g.members.length,g.id);
 for(const m of g.members){
  assert.ok(content.vocabulary.some(w=>w.id===m.id),m.id);
  assert.ok(m.en&&m.exampleEn&&m.example&&m.ipa&&m.hint,m.fr);
  assert.ok(Object.hasOwn(content.dictionary,normalizeDictionary(m.fr)),m.fr);
  assert.ok(normalizeDictionary(m.example).includes(normalizeDictionary(m.fr)),m.example);
  for(const t of (m.fr+' '+m.example).match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)||[]){
   const r=lookup(t);assert.ok(r?.item&&!['variant','english','notation'].includes(r.kind),t);
  }
 }
}
assert.deepEqual(groups[0].members.map(m=>m.fr),['mari','marié','mariage']);
const events={},spoken=[],evidence=[],oldId='v30',store={'parlons-v142':JSON.stringify({words:{[oldId]:{skills:{Listening:{ok:1,total:2}},due:0,streak:1}},custom:[],favorites:[oldId],collections:{},questions:{},font:'normal'})};
let markup='',answer='',lab;
globalThis.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v};
globalThis.document={documentElement:{dataset:{}},addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:id=>id==='#vm-answer'?{value:answer}:null};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VOC=content.vocabulary.map((w,i)=>({i,id:w.id,fr:w.fr,en:w.en,lv:w.level,tp:w.topic,ty:w.type,p:w.pronunciation||'',everydayReply:w.everydayReply}));
lab=installMastery({VOC,U:[],CONTENT:content,S:{},esc,say:(fr,rate)=>spoken.push([fr,rate]),render:()=>markup=lab.vocab(),act(){},weak:{record:r=>evidence.push(r)},mic(){},ai:async()=>'',legacy:()=>'',sentenceLab:{}});
const click=async a=>{for(const fn of events.click)await fn({target:{closest:s=>s==='[data-master]'?{dataset:{master:a}}:null}})};
const search=value=>{for(const f of events.change)f({target:{dataset:{mf:'query'},value}})};

for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'A0'}});markup=lab.vocab();
assert.match(markup,/Similar sounds <small>17 groups/);
assert.match(markup,/Homophones <small>12 groups/);
await click('similar-sounds');assert.match(markup,/17 matching groups/);
assert.match(markup,/mari \/ marié \/ mariage/);
assert.match(markup,/mah-ree/);assert.match(markup,/mah-ryay/);
assert.match(markup,/Sound contrast/);
assert.equal((markup.match(/data-similar-sound-group=/g)||[]).length,6);
assert.doesNotMatch(markup,/data-homophone-group=/);
await click('nextpage');assert.match(markup,/2 \/ 3/);
search('marié');assert.match(markup,/1 matching groups · 3 forms/);
assert.match(markup,/mari \/ marié \/ mariage/);
search('husband');assert.match(markup,/1 matching groups · 3 forms/);
await click('audio:mari');await click('slow:marié');await click('audio:Il est marié.');
assert.deepEqual(spoken,[['mari',undefined],['marié',.65],['Il est marié.',undefined]]);
assert.match(markup,/aria-label="Remove from favorites: mari"/);
await click('homophone-practice:mari');assert.match(markup,/Mon ____ travaille/);
await click('homophone-listen');assert.deepEqual(spoken.at(-1),['Mon mari travaille.',undefined]);
await click('homophone-listen-slow');assert.deepEqual(spoken.at(-1),['Mon mari travaille.',.65]);
answer='marié';await click('check');assert.match(markup,/Model answer: mari/);
answer='mari';await click('check');assert.match(markup,/Correct!/);
const saved=JSON.parse(store['parlons-v142']);assert.equal(saved.words[oldId].skills.Listening.total,4);assert.equal(saved.words[oldId].skills.Listening.ok,2);assert.ok(saved.favorites.includes(oldId));assert.equal(evidence.at(-1).fr,'le mari');
await click('next');assert.match(markup,/Il est ____/);
await click('vm:Explore');search('');for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'B1'}});markup=lab.vocab();assert.match(markup,/40 matching groups · 90 forms/);
search('alarm clock');assert.match(markup,/réveil \/ réveiller/);
await click('homophones');assert.match(markup,/39 matching groups · 95 forms/);
assert.doesNotMatch(markup,/data-similar-sound-group=/);
await click('cognate:All');assert.doesNotMatch(markup,/data-homophone-group=/);
console.log('PASS: 40 groups, 90 words, 16 new canonical IDs, offline lookup, individual pronunciation, group search, pagination, contextual audio and practice, old favorites and progress, separate homophone filter.');
