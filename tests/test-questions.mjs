import assert from 'node:assert/strict';
import fs from 'node:fs';
import {QUESTION_INTENTS,QUESTION_LEVELS,QUESTION_STYLES} from '../modules/question-data.js';
import {installQuestions,questionMatches} from '../modules/questions.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';

assert.equal(QUESTION_INTENTS.length,96);
assert.equal(new Set(QUESTION_INTENTS.map(x=>x.id)).size,96);
assert.equal(new Set(QUESTION_INTENTS.map(x=>x.topic)).size,16);
assert.equal(new Set(QUESTION_INTENTS.flatMap(x=>Object.values(x.forms))).size,384);
const dictionary=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const resolve=makeDictionaryResolver(dictionary);let tokens=0;
for(const item of QUESTION_INTENTS){assert.deepEqual(Object.keys(item.forms),QUESTION_LEVELS);assert.equal(new Set(Object.values(item.forms)).size,4,item.id);assert.deepEqual(Object.keys(item.styles),QUESTION_STYLES.map(x=>x[0]));assert.equal(new Set(Object.values(item.styles)).size,3,item.id);assert.equal(item.forms.A0,item.styles.spoken);assert.equal(item.forms.A1,item.styles.standard);assert.equal(item.forms.A2,item.styles.inversion);assert.doesNotMatch(Object.values(item.forms).join(' '),/(?<!\p{L})(?:tu|ton|ta|tes|toi)(?!\p{L})/iu);for(const fr of [...Object.values(item.forms),...Object.values(item.legacyForms||{})]){assert.match(fr,/\?$/);for(const w of fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){tokens++;const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped: '+w)}}}
const first=QUESTION_INTENTS[0];assert.ok(questionMatches(first,first.forms.A0.toUpperCase().replaceAll('’',"'")+'  '));assert.ok(questionMatches(first,first.forms.B1));assert.ok(!questionMatches(first,'Je suis Paul.'));
assert.ok(questionMatches(first,'Tu t’appelles comment ?'));
assert.ok(questionMatches(first,first.styles.inversion));
assert.equal(QUESTION_INTENTS.filter(x=>x.legacyForms).length,80);
assert.equal(QUESTION_INTENTS.filter(x=>!x.legacyForms).length,16);
for(const topic of new Set(QUESTION_INTENTS.map(x=>x.topic)))assert.equal(QUESTION_INTENTS.filter(x=>x.topic===topic).length,6);
assert.equal(QUESTION_INTENTS.filter(x=>Object.hasOwn(x.styles,'standard')&&x.styles.standard.startsWith('Pourquoi')).length,6);
assert.deepEqual(resolve('s’arrête-t-il').parts.map(p=>p.fr),["s'","arrête","t","il"]);
const events={},stored={},spoken=[],weak=[],timers=new Map();let timerId=0;
const tick=()=>{const first=timers.entries().next().value;assert.ok(first,'Expected a queued playback step');timers.delete(first[0]);first[1]()};let markup='',rec=false,cb,active=true,lv='A0',lab,voiceCb;
const doc={addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:()=>null};
const recorder={active:()=>rec,start:x=>{rec=true;cb=x;x.state('Recording')},stop:()=>{rec=false;cb.result(new Blob(['sample']))},abort:()=>{rec=false}};
const opts={esc:String,say:(fr,speed,end,error)=>spoken.push({fr,speed,end,error}),render:()=>markup=lab.view(),stopAudio(){},toast(){},weak:{record:x=>weak.push(x)},isActive:()=>active,getLevel:()=>lv,mic:fn=>voiceCb=fn,storage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},recorder,doc,env:{setTimeout(fn){const id=++timerId;timers.set(id,fn);return id},clearTimeout(id){timers.delete(id)},URL:{createObjectURL:()=> 'blob:cq-test',revokeObjectURL(){}},addEventListener(){}},ai:async()=> 'Claude feedback'};
lab=installQuestions(opts);markup=lab.view();
const click=async a=>{for(const h of events.click)await h({target:{closest:s=>s==='[data-cq]'?({dataset:{cq:a}}):null}})};
const input=(id,value)=>events.input.forEach(h=>h({target:{id,value}}));const change=(id,value)=>events.change.forEach(h=>h({target:{id,value}})); 
assert.match(markup,/96 question intents/);assert.match(markup,/Same meaning, different question styles \(3\)/);assert.match(markup,/Vous vous appelez comment/);assert.match(markup,/Comment est-ce que vous vous appelez/);assert.match(markup,/Comment vous appelez-vous/);assert.doesNotMatch(markup,/Tu t’appelles comment/);
await click('slow:name:inversion');assert.equal(spoken.at(-1).speed,.55);assert.equal(spoken.at(-1).fr,first.styles.inversion);spoken.at(-1).end();assert.equal(lab.stats().heard,0);
await click('display:legacy');assert.match(markup,/Tu t’appelles comment/);
await click('play:name:old-A0');assert.equal(spoken.at(-1).fr,first.legacyForms.A0);spoken.at(-1).end();assert.equal(lab.stats().heard,0);
await click('display:levels');assert.match(markup,/Pourriez-vous me dire comment vous vous appelez/);
await click('slow:name:B1');assert.equal(spoken.at(-1).speed,.55);assert.equal(spoken.at(-1).fr,first.forms.B1);spoken.at(-1).end();assert.equal(lab.stats().heard,0);
await click('play:name:A0');spoken.at(-1).end();assert.equal(lab.stats().heard,1);
change('cq-topic','Dates, days & months');assert.match(markup,/6 question intents/);assert.match(markup,/On est le combien/);assert.doesNotMatch(markup,/Tu t’appelles comment/);
change('cq-topic','All');input('cq-search','washroom');assert.match(markup,/1 question intents/);assert.match(markup,/toilettes/);input('cq-search','');await click('mode:listen');assert.match(markup,/unlock the choices/);assert.doesNotMatch(markup,/Vous vous appelez comment/);
await click('choice:name');assert.equal(weak.length,0);
await click('hear');const stale=spoken.at(-1);await click('stop');stale.end();assert.match(markup,/unlock the choices/);
await click('hear-slow');spoken.at(-1).end();assert.match(markup,/What is your name/);await click('choice:name');assert.equal(weak.at(-1).kind,'checked');assert.equal(weak.at(-1).ok,true);assert.equal(lab.stats().checked,1);await click('choice:name');assert.equal(weak.length,1);
await click('mode:ask');assert.doesNotMatch(markup,/Vous vous appelez comment/);await click('record');assert.match(markup,/Stop recording/);await click('record');assert.match(markup,/blob:cq-test/);await click('delete');assert.doesNotMatch(markup,/blob:cq-test/);
await click('mic');voiceCb(first.legacyForms.A1);await click('check');assert.equal(lab.stats().recalled,1);assert.equal(weak.at(-1).skill,'Speaking');
await click('next');await click('again');assert.equal(weak.at(-1).evidence,false);assert.equal(lab.stats().again,1);
await click('mode:bank');await click('filter');assert.match(markup,/1 question intents/);await click('filter');
lv='B1';lab.setLevel();markup=lab.view();assert.match(markup,/Pourriez-vous me dire comment vous vous appelez/);assert.equal(lab.stats().checked,0);assert.equal(lab.stats('A0').checked,1);
await click('mode:reply');assert.match(markup,/Answer this question aloud/);input('cq-answer','Je m’appelle Paul.');await click('ai');assert.match(markup,/Claude feedback/);
// Full-page playback must read the three displayed styles per row, not just the first.
// Simulated completion and timers verify the exact queue order without real audio delays.
lv='A0';lab.setLevel();await click('mode:bank');await click('display:styles');
assert.match(markup,/Play page \(3 styles\)/);
const ordered=[...new Set(QUESTION_INTENTS.map(x=>x.topic))].flatMap(topic=>QUESTION_INTENTS.filter(x=>x.topic===topic));
const expectedPage=ordered.slice(0,20).flatMap(x=>QUESTION_STYLES.map(([k])=>x.styles[k]));
const beforePage=lab.exportData().levels.A0||{};const start=spoken.length;await click('all');
for(let n=0;n<expectedPage.length;n++){
 const utterance=spoken.at(-1);assert.equal(utterance.fr,expectedPage[n]);assert.equal(utterance.speed,undefined);assert.match(markup,/cq-style-cell cq-speaking/);
 utterance.end();if(n<expectedPage.length-1)tick();
}
assert.deepEqual(spoken.slice(start).map(x=>x.fr),expectedPage);assert.equal(timers.size,0);assert.doesNotMatch(markup,/cq-style-cell cq-speaking/);
assert.equal(lab.stats().heard,20); // reference styles must not multiply active-level heard counts
const afterPage=lab.exportData().levels.A0;for(const x of ordered.slice(0,20))assert.equal(afterPage[x.id].heard,(beforePage[x.id]?.heard||0)+1);
await click('next-page');await click('all');assert.equal(spoken.at(-1).fr,ordered[20].styles.spoken);
const completed=spoken.at(-1);completed.end();assert.equal(timers.size,1);await click('stop');assert.equal(timers.size,0);completed.end();assert.equal(timers.size,0);
change('cq-topic','Identity & greetings');
const topicQuestions=ordered.filter(x=>x.topic==='Identity & greetings');
const expectedSlow=topicQuestions.flatMap(x=>QUESTION_STYLES.map(([k])=>x.styles[k]));
const slowStart=spoken.length;await click('all-slow');
for(let n=0;n<expectedSlow.length;n++){assert.equal(spoken.at(-1).fr,expectedSlow[n]);assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();if(n<expectedSlow.length-1)tick()}
assert.deepEqual(spoken.slice(slowStart).map(x=>x.fr),expectedSlow);assert.equal(timers.size,0);
await click('all');const beforeStop=spoken.at(-1);await click('stop');beforeStop.end();assert.equal(timers.size,0);assert.doesNotMatch(markup,/cq-style-cell cq-speaking/);
await click('all');spoken.at(-1).end();assert.equal(timers.size,1);input('cq-search','name');assert.equal(timers.size,0);
await click('all');const errorUtterance=spoken.at(-1);errorUtterance.error();errorUtterance.end();assert.equal(timers.size,0);assert.doesNotMatch(markup,/cq-style-cell cq-speaking/);
await click('display:level');await click('all');assert.equal(spoken.at(-1).fr,first.forms.A0);spoken.at(-1).end();assert.equal(timers.size,0);
const restored=installQuestions(opts);assert.equal(restored.stats('A0').checked,1);
console.log('PASS: 96 intents, 288 three-style examples, 384 level forms, 320 earlier forms accepted, 16 topics, '+tokens+' mapped token occurrences; level isolation, search/topic, 60-entry normal/18-entry slow three-style page queues, stop/error/page isolation, comparison, audio gate, stale callbacks, checked listening, alternate forms, real-clip mock, transcript and self-rating evidence, local restore.');
