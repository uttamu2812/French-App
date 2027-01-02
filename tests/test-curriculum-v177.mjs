import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {BASIC_ITEMS,basicTopic} from '../modules/basics-data.js';
import {ACADEMY_CURATED} from '../modules/academy-data.js';
import {FOUNDATION_CATEGORIES} from '../modules/foundations-data.js';
import {QUESTION_INTENTS} from '../modules/question-data.js';
import {QUESTION_ANSWERS} from '../modules/question-conversation-data.js';
import {QF_ACTIONS} from '../modules/question-formation-data.js';
import {PARTNER_SCENARIOS} from '../modules/partner.js';
import {enrichCognateVocabulary} from '../modules/cognate-data.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
const read=f=>JSON.parse(fs.readFileSync(new URL('../data/'+f+'.json',import.meta.url)));
const baseline=JSON.parse(fs.readFileSync(new URL('curriculum-v1769-inventory.json',import.meta.url)));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const content=read('content'),dictionary=read('dictionary'),reading=read('reading'),wb=read('a1plus_exercises');
const original=(value,hash,label)=>assert.equal(digest(value),hash,label+' regression');
original(content.lessons,baseline.lessons,'78 lesson records');
assert.equal(content.lessons.length,78);
original(Object.fromEntries(Object.entries(dictionary).slice(0,baseline.dictCount)),baseline.dict,'Existing dictionary');
assert.equal(Object.keys(dictionary).length,baseline.dictCount+365+1616+17+13+31+1+39+5+6+4);
const vocab=content.vocabulary.filter(x=>x.id.startsWith('curriculum-v177-'));assert.equal(vocab.length,65);
enrichCognateVocabulary(content);
original(content.vocabulary.filter(x=>!x.id.startsWith('curriculum-v177-')&&!x.id.startsWith('qa-v1711-')&&!x.id.startsWith('exam-v1713-')&&!x.id.startsWith('exam-v17131-')&&!x.id.startsWith('exam-v17132-')&&!x.id.startsWith('important-v17137-')&&!x.id.startsWith('exam-v17141-')).map(x=>x.id),baseline.vocabIds,'All prior vocabulary IDs including runtime cognates');
original(BASIC_ITEMS.slice(0,baseline.basicCount),baseline.basic,'All prior Basics items');
const basics=BASIC_ITEMS.filter(x=>x.id.startsWith('basic-v177-'));assert.equal(basics.length,70);
assert.equal(BASIC_ITEMS.filter(x=>basicTopic(x)==='Ordinal numbers').length,20);
let fd=[];
for(const [key,[count,hash]] of Object.entries(baseline.foundations)){
 const items=FOUNDATION_CATEGORIES[key].items;original(items.slice(0,count),hash,key+' prior foundations');
 fd.push(...items.slice(count));
}
assert.equal(fd.length,23);assert.ok(fd.every(x=>x.level==='A1'));
original(QUESTION_INTENTS.slice(0,baseline.questionCount).map(({extraForms,...q})=>q),baseline.questions,'Prior question bank');
original(Object.fromEntries(Object.entries(QUESTION_ANSWERS).filter(([id])=>QUESTION_INTENTS.slice(0,baseline.questionCount).some(q=>q.id===id)).map(([id,{alternatives,...a}])=>[id,a])),baseline.replies,'Prior answer sets');
assert.equal(QUESTION_INTENTS.length,500);
// V17.14.1 deliberately revises only the four sample introduction passages.
const priorReading=reading.passages.slice(0,baseline.readingCount);
original(priorReading.filter(p=>!p.id.endsWith('-my-intro')),'14276c0f70e702cb19ecf0db0a7da83a59ee9592aebca06fe6e0201a549cbefb','Prior non-introduction reading passages');
original(priorReading.map(p=>p.id),'ec92027738daa52a6464fbf479928d084d21dbe6a7f41735ffdc6f2ff367e9c8','All prior reading IDs');
const newPassages=reading.passages.slice(baseline.readingCount);assert.equal(newPassages.length,8);assert.equal(newPassages.reduce((n,p)=>n+p.questions.length,0),24);
original(QF_ACTIONS.slice(0,baseline.qfCount),baseline.qf,'Prior question generator actions');
assert.equal(QF_ACTIONS.length,33);
original(PARTNER_SCENARIOS.filter(x=>baseline.partnerIds.includes(x[0])),baseline.partner,'Prior partner scenarios');
assert.equal(PARTNER_SCENARIOS.length,15);
const review=JSON.parse(fs.readFileSync(new URL('../modules/sentence-lab.js',import.meta.url),'utf8').match(/const reviewRows=(\[.*?\]);/s)[1]);
original(review.slice(0,baseline.reviewCount),baseline.reviewRows,'Prior Quick Review indices');assert.equal(review.length,276);
let exercises=[];
for(const [id,n,hash] of baseline.workbook){const rows=wb.units.find(x=>x.id===id).exercises;original(rows.slice(0,n),hash,id+' prior questions');exercises.push(...rows.slice(n))}
assert.equal(exercises.length,25);assert.equal(new Set(exercises.map(x=>x.id)).size,25);
const resolve=makeDictionaryResolver(dictionary);let tokens=0;
const mapped=(fr,label)=>{for(const w of String(fr||'').match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){const r=resolve(w);assert.ok(r?.item&&r.kind!=='variant',label+': Unmapped '+w+' ('+fr+')');tokens++;}};
for(const q of exercises){assert.ok(q.explanation);if(q.type==='mcq'){assert.ok(q.options.includes(q.answer));q.options.forEach(f=>mapped(f,q.id));}if(q.type==='listen'){assert.equal(q.lang,'fr-CA');assert.equal(q.audio_text,q.answer)}if(q.type==='match'){assert.deepEqual(q.answer,Object.fromEntries(q.pairs.map(p=>[p.left,p.right])));q.pairs.forEach(p=>mapped(p.left,q.id));}else if(typeof q.answer==='string')mapped(q.answer,q.id);}
for(const [,,fr,en] of review.slice(baseline.reviewCount)){assert.ok(en);mapped(fr,'quick review');}
for(const x of [...basics,...vocab]){mapped(x.fr,x.id);assert.equal(resolve(x.fr)?.kind,'exact',x.id+' contextual lookup')}
for(const x of fd){mapped(x.fr,'foundations');mapped(x.prompt.replace('___',x.answer),'foundations prompt')}
for(const id of ['a1-jobs','a1-this-and-that','a1-v14-reflexive','a1-telling-the-time','a1-everyday-imperatives','a2-future-going-to-will','a2-past-what-i-did','b1-imperfect-used-to-was','a1-weather-and-seasons']){
 const x=ACADEMY_CURATED[id];assert.ok(x.rules.length>=3&&x.exceptions.length&&x.examples.length>=10&&x.checks.length>=3);
 for(const [fr,en] of x.examples){assert.ok(en);mapped(fr,id)}
}
console.log('PASS: V17.7 additive curriculum, baseline hashes and all old vocabulary IDs, 20 ordinal items, 25 workbook activities, 17 quick review entries, '+tokens+' mapped French tokens in targeted additions.');
