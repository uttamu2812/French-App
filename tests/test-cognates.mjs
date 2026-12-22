import assert from 'node:assert/strict';
import fs from 'node:fs';
import {COGNATE_ROWS,enrichCognateVocabulary,cognateKey} from '../modules/cognate-data.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
import {installMastery} from '../modules/mastery.js';

const read=path=>JSON.parse(fs.readFileSync(new URL('../data/'+path,import.meta.url)));
const content=read('content.json');content.dictionary=read('dictionary.json');
const originalVocabulary=structuredClone(content.vocabulary), originalDictionary=structuredClone(content.dictionary);
const meta=enrichCognateVocabulary(content);
assert.equal(COGNATE_ROWS.length,392);
assert.equal(COGNATE_ROWS.filter(w=>w.kind==='true').length,322);
assert.equal(COGNATE_ROWS.filter(w=>w.kind==='false').length,70);
assert.equal(meta.size,COGNATE_ROWS.length);
assert.equal(new Set(COGNATE_ROWS.map(w=>w.type+':'+cognateKey(w.fr,w.type))).size,COGNATE_ROWS.length);
assert.deepEqual(content.vocabulary.slice(0,originalVocabulary.length),originalVocabulary,'Existing vocabulary identity/level/source must be unchanged');
assert.equal(content.vocabulary.length,originalVocabulary.length+160);
assert.equal(new Set(content.vocabulary.map(w=>w.id)).size,content.vocabulary.length);
for(const [k,old] of Object.entries(originalDictionary)){assert.equal(content.dictionary[k].en,old.en,k);assert.equal(content.dictionary[k].ipa,old.ipa,k)}
for(const lv of ['A0','A1','A2','B1'])for(const kind of ['true','false'])assert.ok(COGNATE_ROWS.some(w=>w.level===lv&&w.kind===kind));
const resolve=makeDictionaryResolver(content.dictionary);
let tokens=0;
for(const c of COGNATE_ROWS){
 assert.ok(c.fr&&c.en&&c.hint,c.fr);
 if(c.type==='N')assert.ok(c.gender==='feminine'||c.gender==='masculine',c.fr);
 if(c.kind==='false')assert.ok(c.lookalike&&c.note&&c.example&&c.exampleEn,c.fr);
 if(c.example)assert.ok(c.exampleEn,c.fr);
 for(const token of (c.fr+' '+(c.example||'')).match(/[\p{L}]+(?:['’\-][\p{L}]+)*/gu)||[]){
  const found=resolve(token);assert.ok(found?.item&&!['english','notation'].includes(found.kind),'Missing French gloss: '+token);tokens++;
 }
}
const entry=content.vocabulary.find(w=>meta.get(w.id)?.fr==='la librairie');
assert.ok(originalVocabulary.some(w=>w.id===entry.id),'Existing bookstore ID must be retained');
assert.equal(meta.get(entry.id).en,'bookstore');
assert.equal(meta.get(entry.id).lookalike,'library');
assert.equal(resolve('librairie').item.cognateLookalike,'library');
assert.equal(COGNATE_ROWS.find(w=>w.fr==='important').hint,'ehn-por-tahn (nasal in/an; silent t)');

const events={},spoken=[],weakRecords=[],stores={'parlons-v142':JSON.stringify({words:{[entry.id]:{skills:{Listening:{ok:1,total:1}},due:123,streak:1}},favorites:[entry.id],collections:{},custom:[],questions:{},font:'normal'})};
let markup='',answer='',lab;
globalThis.localStorage={getItem:k=>stores[k]||null,setItem:(k,v)=>stores[k]=v};
globalThis.document={documentElement:{dataset:{}},addEventListener:(name,fn)=>(events[name]??=[]).push(fn),querySelector:id=>id==='#vm-answer'?{value:answer}:null};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VOC=content.vocabulary.map((w,i)=>({i,id:w.id,fr:w.fr,en:w.en,lv:w.level,tp:w.topic,ty:w.type,p:w.pronunciation||'',cognate:meta.get(w.id)}));
lab=installMastery({VOC,U:[],CONTENT:content,S:{},esc,say:(fr,rate)=>spoken.push([fr,rate]),render:()=>markup=lab.vocab(),act(){},weak:{record:x=>weakRecords.push(x)},mic(){},ai:async()=>'',legacy:()=>'<p>Original</p>',sentenceLab:{practice(){return ''}}});
for(const fn of events.change)fn({target:{dataset:{mf:'level'},value:'A0'}});markup=lab.vocab();
const click=async a=>{for(const fn of events.click)await fn({target:{closest:s=>s==='[data-master]'?{dataset:{master:a}}:null}})};
const change=(mf,value)=>{for(const fn of events.change)fn({target:{dataset:{mf},value}})};
assert.match(markup,/True friends <small>96/);
assert.match(markup,/False friends <small>19/);
await click('cognate:True friends');
assert.match(markup,/96 matching entries/);
assert.match(markup,/vm-cognate-true/);assert.doesNotMatch(markup,/vm-cognate-false/);
assert.match(markup,/vm-pron-hint/);assert.doesNotMatch(markup,/<details class="vm-word-details"[^>]*\bopen[ >]/);
await click('cognate:False friends');assert.match(markup,/19 matching entries/);
assert.match(markup,/vm-cognate-false/);assert.doesNotMatch(markup,/vm-cognate-true/);
change('query','library');assert.match(markup,/1 matching entries/);
assert.match(markup,/la librairie/);assert.match(markup,/bookstore/);assert.match(markup,/English lookalike: <b>library/);
assert.match(markup,/lee-breh-ree/);assert.match(markup,/Library = bibliothèque/);
assert.match(markup,/aria-pressed="true">★/); // retained favorite
await click('audio:la librairie');await click('slow:la librairie');
assert.deepEqual(spoken,[['la librairie',undefined],['la librairie',.65]]);
await click('vm:Practice');await click('skill:Recognition');
assert.match(markup,/la librairie/);assert.doesNotMatch(markup,/English lookalike: <b>|bookstore/);
answer='library';await click('check');assert.equal(weakRecords.at(-1).ok,false);
answer='bookstore';await click('check');assert.equal(weakRecords.at(-1).ok,true);
const db=JSON.parse(stores['parlons-v142']);assert.equal(db.words[entry.id].skills.Listening.ok,1);
assert.ok(db.favorites.includes(entry.id));
await click('vm:Explore');await click('cognate:All');change('query','');
assert.doesNotMatch(markup,/Cognate filters follow recommended study difficulty/);
console.log('PASS: 392 classified cognates, 322 true / 70 false/partial, '+tokens+' mapped tokens, existing IDs and favorite/history preservation, all four levels, filters, lookalike search, pronunciation, native French audio, recognition and Weak Areas integration.');
