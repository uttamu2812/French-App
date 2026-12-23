import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EVERYDAY_QA} from '../modules/everyday-qa-data.js';
import {QUESTION_INTENTS,CORE_QUESTION_COUNT} from '../modules/question-data.js';
import {QUESTION_ANSWERS,questionContinuousPairs,CONTINUOUS_MISSING_INTENTS,questionDialogueReply} from '../modules/question-conversation-data.js';
import {aiQuestionQueue} from '../modules/ai-questions.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
import {installQuestions,questionMatches} from '../modules/questions.js';
import {BASIC_ITEMS} from '../modules/basics-data.js';
assert.equal(EVERYDAY_QA.length,396);
assert.equal(new Set(EVERYDAY_QA.map(x=>x.id)).size,396);
assert.deepEqual(EVERYDAY_QA.flatMap(x=>x.source).sort((a,b)=>a-b),Array.from({length:398},(_,i)=>i+1));
assert.equal(CORE_QUESTION_COUNT,169);
assert.equal(QUESTION_INTENTS.length,500);
assert.equal(new Set(EVERYDAY_QA.map(x=>x.intent)).size,389);
assert.equal(aiQuestionQueue().length,1500);
assert.equal(CONTINUOUS_MISSING_INTENTS.length,111);
for(const lv of ['A0','A1','A2','B1']){
 const all=questionContinuousPairs(lv);
 assert.equal(all.length,507);
 assert.deepEqual(all.slice(0,396),EVERYDAY_QA);
 assert.equal(new Set(all.map(q=>q.id)).size,507);
 assert.deepEqual(new Set(all.map(q=>q.intent)),new Set(QUESTION_INTENTS.map(q=>q.id)));
 for(const pair of all.slice(396)){
  const item=QUESTION_INTENTS.find(q=>q.id===pair.intent);
  assert.ok(item);
  assert.deepEqual(pair.styles,item.styles);
  assert.equal(pair.answer,questionDialogueReply(item,lv).fr);
  assert.equal(pair.answerEn,questionDialogueReply(item,lv).en);
 }
}
const resolve=makeDictionaryResolver(JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))));
for(const lv of ['A0','A1','A2','B1'])for(const pair of questionContinuousPairs(lv).slice(396)){
 for(const fr of [pair.answer,...Object.values(pair.styles)])for(const w of fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){
  const d=resolve(w);assert.ok(d?.item&&d.kind!=='variant',pair.id+' '+w)
 }
}
let tokens=0;
for(const x of EVERYDAY_QA){
 const q=QUESTION_INTENTS.find(q=>q.id===x.intent);
 assert.ok(q&&QUESTION_ANSWERS[q.id],x.id);
 assert.equal(new Set(Object.values(x.styles)).size,3);
 for(const fr of [...Object.values(x.styles),x.answer]){
  for(const w of fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){
   tokens++;const d=resolve(w);assert.ok(d?.item&&d.kind!=='variant',x.id+' '+w);
  }
 }
 for(const form of Object.values(x.styles))assert.ok(questionMatches(q,form),x.id+' '+form);
 assert.ok(x.en&&x.answerEn);
}
assert.equal(BASIC_ITEMS.filter(x=>x.id.startsWith('basic-qa-')).length,45);
const content=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));
assert.equal(content.vocabulary.filter(x=>x.id.startsWith('qa-v1711-')).length,92);
const source=fs.readFileSync(new URL('../modules/sentence-lab.js',import.meta.url),'utf8');
const rows=Function('EVERYDAY_QA',source.slice(source.indexOf('const reviewRows='),source.indexOf('const dayKey='))+';return reviewRows;')(EVERYDAY_QA);
assert.equal(rows.length,303);assert.equal(rows.slice(276).filter(r=>r[1]==='Everyday conversation').length,27);

let ui='',lab,active=true,level='A1',timerId=0,utterances=[];
const events={},timers=new Map(),store=new Map();
const doc={addEventListener:(k,h)=>(events[k]??=[]).push(h),querySelector:()=>null};
lab=installQuestions({esc:String,say:(fr,speed,end,error)=>utterances.push({fr,speed,end,error}),render:()=>{ui=lab.view()},stopAudio(){},toast(){},weak:{record(){}},getLevel:()=>level,isActive:()=>active,storage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},recorder:{active:()=>false,abort(){}},doc,env:{setTimeout(fn){timers.set(++timerId,fn);return timerId},clearTimeout(id){timers.delete(id)}}});
const click=async a=>{for(const h of events.click)await h({target:{closest:s=>s==='[data-cq]'?{dataset:{cq:a}}:null}})};
const change=(id,value)=>events.change.forEach(h=>h({target:{id,value}}));
const tick=()=>{const [id,fn]=timers.entries().next().value;timers.delete(id);fn()};
await click('mode:continuous');
assert.match(ui,/507 pairs · 500 question intents/);assert.match(ui,/value="2" selected/);
await click('qa-play');
const first=EVERYDAY_QA[0],second=EVERYDAY_QA[1];
for(const fr of [first.styles.spoken,first.answer,first.styles.spoken,first.answer]){
 assert.equal(utterances.at(-1).fr,fr);utterances.at(-1).end();tick();
}
assert.equal(utterances.at(-1).fr,second.styles.spoken);
assert.equal(lab.stats().heard,1);
const stale=utterances.at(-1);await click('qa-pause');stale.end();assert.equal(timers.size,0);
await click('qa-resume');assert.equal(utterances.at(-1).fr,second.styles.spoken);
await click('qa-stop');change('qa-repeat','3');change('qa-style','inversion');change('qa-speed','slow');await click('qa-play');
for(let n=0;n<6;n++){let u=utterances.at(-1);assert.equal(u.fr,n%2?first.answer:first.styles.inversion);assert.equal(u.speed,.55);u.end();tick()}
assert.equal(utterances.at(-1).fr,second.styles.inversion);
utterances.at(-1).error();assert.match(ui,/Audio unavailable/);assert.equal(timers.size,0);
await click('qa-english');assert.ok(!ui.includes(second.answerEn));change('qa-topic','Identity & greetings');await click('qa-play');assert.equal(utterances.at(-1).fr,first.styles.inversion);
await click('mode:bank');assert.equal(timers.size,0);assert.equal(lab.stats('A0').heard,0);
// New pairs follow the original 396, including the final pair and next-line playback.
await click('mode:continuous');change('qa-topic','All');change('qa-repeat','1');change('qa-style','inversion');change('qa-position','396');
await click('qa-resume');
const extended=questionContinuousPairs('A1'),lastOld=extended[395],firstNew=extended[396];
assert.equal(utterances.at(-1).fr,lastOld.styles.inversion);
utterances.at(-1).end();tick();assert.equal(utterances.at(-1).fr,lastOld.answer);
utterances.at(-1).end();tick();assert.equal(utterances.at(-1).fr,firstNew.styles.inversion);
assert.match(ui,/Pair 397\/507/);
await click('qa-pause');assert.equal(JSON.parse(store.get('parlons-qa-player-v1')).pair,firstNew.id);
await click('qa-resume');assert.equal(utterances.at(-1).fr,firstNew.styles.inversion);
// Exercise every added pair through the real queue (one question and answer each).
for(let n=396;n<extended.length;n++){
 const pair=extended[n];assert.equal(utterances.at(-1).fr,pair.styles.inversion);
 utterances.at(-1).end();tick();assert.equal(utterances.at(-1).fr,pair.answer);
 utterances.at(-1).end();if(n<extended.length-1)tick();
}
assert.match(ui,/Finished/);assert.equal(timers.size,0);assert.equal(JSON.parse(store.get('parlons-qa-player-v1')).coverage,2);

console.log('PASS: all 398 source indices, original 396 pairs plus 111 supplemental pairs (507 total, 500 unique intents, all 4 levels), '+tokens+' mapped original French token occurrences; repeated question→answer order, automatic advance, pause/resume, cancellation, slow audio, English toggle, topic filtering and level-isolated progress.');
