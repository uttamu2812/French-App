import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CORE_QUESTION_COUNT,QUESTION_INTENTS,QUESTION_LEVELS,QUESTION_STYLES} from '../modules/question-data.js';
import {installQuestions,questionMatches} from '../modules/questions.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';

assert.equal(QUESTION_INTENTS.length,500);
assert.equal(new Set(QUESTION_INTENTS.map(x=>x.id)).size,500);
assert.equal(new Set(QUESTION_INTENTS.map(x=>x.topic)).size,16);
assert.equal(new Set(QUESTION_INTENTS.slice(0,CORE_QUESTION_COUNT).flatMap(x=>Object.values(x.forms))).size,676);
const dictionary=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const resolve=makeDictionaryResolver(dictionary);let tokens=0;
for(const item of QUESTION_INTENTS){assert.deepEqual(Object.keys(item.forms),QUESTION_LEVELS);assert.equal(new Set(Object.values(item.forms)).size,item.id.startsWith("qa-q-")?3:4,item.id);assert.deepEqual(Object.keys(item.styles),QUESTION_STYLES.map(x=>x[0]));assert.equal(new Set(Object.values(item.styles)).size,3,item.id);assert.equal(item.forms.A0,item.styles.spoken);assert.equal(item.forms.A1,item.styles.standard);assert.equal(item.forms.A2,item.styles.inversion);assert.doesNotMatch(Object.values(item.forms).join(' '),/(?<!\p{L})(?:tu|ton|ta|tes|toi)(?!\p{L})/iu);for(const fr of [...Object.values(item.forms),...Object.values(item.legacyForms||{})]){assert.match(fr,/\?$/);for(const w of fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){tokens++;const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped: '+w)}}}
const first=QUESTION_INTENTS[0];assert.ok(questionMatches(first,first.forms.A0.toUpperCase().replaceAll('’',"'")+'  '));assert.ok(questionMatches(first,first.forms.B1));assert.ok(!questionMatches(first,'Je suis Paul.'));
assert.ok(questionMatches(first,'Tu t’appelles comment ?'));
assert.ok(questionMatches(first,first.styles.inversion));
assert.equal(QUESTION_INTENTS.filter(x=>x.legacyForms).length,80);
assert.equal(QUESTION_INTENTS.slice(0,CORE_QUESTION_COUNT).filter(x=>!x.legacyForms).length,89);
for(const topic of new Set(QUESTION_INTENTS.map(x=>x.topic)))assert.equal(QUESTION_INTENTS.slice(0,CORE_QUESTION_COUNT).filter(x=>x.topic===topic).length,({"Home & daily routine":13,"School & learning":11,"Food & restaurants":12,"Transport & travel":12,"Friends & leisure":11}[topic] || 10));
assert.equal(QUESTION_INTENTS.slice(0,CORE_QUESTION_COUNT).filter(x=>Object.hasOwn(x.styles,'standard')&&x.styles.standard.startsWith('Pourquoi')).length,6);
assert.deepEqual(resolve('s’arrête-t-il').parts.map(p=>p.fr),["s'","arrête","t","il"]);
const events={},stored={},spoken=[],weak=[],timers=new Map();let timerId=0;
const tick=()=>{const first=timers.entries().next().value;assert.ok(first,'Expected a queued playback step');timers.delete(first[0]);first[1]()};let markup='',rec=false,cb,active=true,lv='A0',lab,voiceCb,captureOn=false,captureCallbacks;
const doc={addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:()=>null};
const recorder={active:()=>rec,start:x=>{rec=true;cb=x;x.state('Recording')},stop:()=>{rec=false;cb.result(new Blob(['sample']))},abort:()=>{rec=false}};
const voiceCapture={supported:()=>true,active:()=>captureOn,start:x=>{captureOn=true;captureCallbacks=x;x.state('Listening · French (Canada)…')},stop:()=>{captureOn=false;captureCallbacks.result({text:first.legacyForms.A1,blob:new Blob(['actual voice'])})},abort:()=>{captureOn=false}};
const opts={voiceCapture,esc:String,say:(fr,speed,end,error)=>spoken.push({fr,speed,end,error}),render:()=>markup=lab.view(),stopAudio(){},toast(){},weak:{record:x=>weak.push(x)},isActive:()=>active,getLevel:()=>lv,mic:fn=>voiceCb=fn,storage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},recorder,doc,env:{setTimeout(fn){const id=++timerId;timers.set(id,fn);return id},clearTimeout(id){timers.delete(id)},URL:{createObjectURL:()=> 'blob:cq-test',revokeObjectURL(){}},addEventListener(){}},ai:async()=> 'Claude feedback'};
lab=installQuestions(opts);markup=lab.view();
const click=async a=>{for(const h of events.click)await h({target:{closest:s=>s==='[data-cq]'?({dataset:{cq:a}}):null}})};
const input=(id,value)=>events.input.forEach(h=>h({target:{id,value}}));const change=(id,value)=>events.change.forEach(h=>h({target:{id,value}})); 
assert.match(markup,/Daily question workout/);await click('mode:bank');
assert.match(markup,/500 question intents/);assert.match(markup,/Same meaning, different question styles \(3\)/);assert.match(markup,/Vous vous appelez comment/);assert.match(markup,/Comment est-ce que vous vous appelez/);assert.match(markup,/Comment vous appelez-vous/);assert.doesNotMatch(markup,/Tu t’appelles comment/);
await click('slow:name:inversion');assert.equal(spoken.at(-1).speed,.55);assert.equal(spoken.at(-1).fr,first.styles.inversion);spoken.at(-1).end();assert.equal(lab.stats().heard,0);
await click('display:legacy');assert.match(markup,/Tu t’appelles comment/);
await click('play:name:old-A0');assert.equal(spoken.at(-1).fr,first.legacyForms.A0);spoken.at(-1).end();assert.equal(lab.stats().heard,0);
await click('display:levels');assert.match(markup,/Pourriez-vous me dire comment vous vous appelez/);
await click('slow:name:B1');assert.equal(spoken.at(-1).speed,.55);assert.equal(spoken.at(-1).fr,first.forms.B1);spoken.at(-1).end();assert.equal(lab.stats().heard,0);
await click('play:name:A0');spoken.at(-1).end();assert.equal(lab.stats().heard,1);
change('cq-topic','Dates, days & months');assert.match(markup,/11 question intents/);assert.match(markup,/On est le combien/);assert.doesNotMatch(markup,/Tu t’appelles comment/);
change('cq-topic','All');input('cq-search','washroom');assert.match(markup,/1 question intents/);assert.match(markup,/toilettes/);input('cq-search','');await click('mode:listen');assert.match(markup,/unlock the choices/);assert.doesNotMatch(markup,/Vous vous appelez comment/);
await click('choice:name');assert.equal(weak.length,0);
await click('hear');const stale=spoken.at(-1);await click('stop');stale.end();assert.match(markup,/unlock the choices/);
await click('hear-slow');spoken.at(-1).end();assert.match(markup,/What is your name/);await click('choice:name');assert.equal(weak.at(-1).kind,'checked');assert.equal(weak.at(-1).ok,true);assert.equal(lab.stats().checked,1);await click('choice:name');assert.equal(weak.length,1);
await click('mode:ask');assert.doesNotMatch(markup,/Vous vous appelez comment/);assert.doesNotMatch(markup,/data-cq="mic"/);await click('record');assert.match(markup,/Stop speaking/);assert.equal(captureCallbacks.locale,'fr-CA');assert.equal(captureCallbacks.record,true);await click('check');assert.equal(lab.stats().recalled,0);await click('record');assert.match(markup,/blob:cq-test/);assert.match(markup,/Transcript ready/);assert.ok(markup.includes(first.legacyForms.A1));await click('delete');assert.doesNotMatch(markup,/blob:cq-test/);
await click('check');assert.equal(lab.stats().recalled,1);assert.equal(weak.at(-1).skill,'Speaking');
await click('next');await click('again');assert.equal(weak.at(-1).evidence,false);assert.equal(lab.stats().again,1);
await click('mode:bank');await click('filter');assert.match(markup,/1 question intents/);await click('filter');
lv='B1';lab.setLevel();markup=lab.view();assert.match(markup,/Pourriez-vous me dire comment vous vous appelez/);assert.equal(lab.stats().checked,0);assert.equal(lab.stats('A0').checked,1);
await click('mode:reply');assert.match(markup,/Answer this question aloud/);input('cq-answer','Je m’appelle Paul.');await click('ai');assert.match(markup,/Claude feedback/);
// Full-page playback must read the three displayed styles per row, not just the first.
// Simulated completion and timers verify the exact queue order without real audio delays.
lv='A0';lab.setLevel();await click('mode:bank');await click('display:styles');
assert.match(markup,/Play all from here \(3 styles\)/);change('cq-player-auto-next','off');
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
await click('all');spoken.at(-1).end();assert.equal(timers.size,1);input('cq-search','What is your name');assert.equal(timers.size,0);
await click('all');const errorUtterance=spoken.at(-1);errorUtterance.error();errorUtterance.end();assert.equal(timers.size,0);assert.doesNotMatch(markup,/cq-style-cell cq-speaking/);
await click('display:level');await click('all');assert.equal(spoken.at(-1).fr,first.forms.A0);spoken.at(-1).end();assert.equal(timers.size,0);

console.log('PASS: 500 intents, 1500 three-style examples, 676 original level forms, 320 earlier forms accepted, 16 topics, '+tokens+' mapped token occurrences; level isolation, search/topic, 60-entry normal/30-entry slow three-style page queues, stop/error/page isolation, comparison, audio gate, stale callbacks, checked listening, alternate forms, real-clip mock, transcript and self-rating evidence, local restore.');

// V16.9 full reply dataset, level-specific workout, guided conversations and richer practice.
const {QUESTION_ANSWERS,QUESTION_SCENARIOS,QUESTION_MISTAKES,QUESTION_TRANSFORMS,QUESTION_DIALOGUES,questionDialogueGroups,questionDialogueReply}=await import('../modules/question-conversation-data.js');
assert.equal(Object.keys(QUESTION_ANSWERS).length,500);
let replyTokens=0;
for(const item of QUESTION_INTENTS){const a=QUESTION_ANSWERS[item.id];assert.ok(a,item.id);for(const m of [...Object.values(a.models),a.negative].filter(Boolean)){assert.ok(m.en&&m.fr);for(const w of m.fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){replyTokens++;const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped reply: '+w)}}}
assert.equal(QUESTION_SCENARIOS.length,16);
for(const sc of QUESTION_SCENARIOS){for(const id of sc.ids)assert.ok(QUESTION_INTENTS.some(q=>q.id===id&&q.topic===sc.topic));}
for(const t of [...QUESTION_TRANSFORMS.map(t=>t.statement),...QUESTION_MISTAKES.map(t=>t.correct)])for(const w of t.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped reference: '+w)}
await click('mode:bank');change('cq-topic','Identity & greetings');input('cq-search','What is your name');await click('display:answers');
assert.match(markup,/A0 · Short/);assert.match(markup,/A1 · Full/);assert.match(markup,/A2\/B1 · Expanded/);assert.match(markup,/Answer · works with all three styles/);assert.doesNotMatch(markup,/Related follow-up/);
await click('play:name:answer-A0');assert.equal(spoken.at(-1).fr,QUESTION_ANSWERS.name.models.A0.fr);spoken.at(-1).end();
change('cq-player-style','qa');change('cq-player-repeat','2');change('cq-player-pause','5');
const qaStart=spoken.length;await click('all');for(let n=0;n<4;n++){spoken.at(-1).end();if(n<3)tick()}
assert.deepEqual(spoken.slice(qaStart).map(x=>x.fr),[first.forms.A0,QUESTION_ANSWERS.name.models.A0.fr,first.forms.A0,QUESTION_ANSWERS.name.models.A0.fr]);
await click('practice-reply:name');assert.doesNotMatch(markup,/Sample replies<\/h3>/);
input('cq-answer',QUESTION_ANSWERS.name.models.A0.fr);await click('check-reply');assert.match(markup,/Matches a sample reply/);assert.equal(lab.stats().replied,1);assert.match(markup,/Sample replies/);
await click('mode:listen');await click('listen-type:dictation');assert.match(markup,/unlock the writing prompt/);await click('dictation-check');await click('hear');spoken.at(-1).end();input('cq-answer',first.forms.A0);await click('dictation-check');assert.match(markup,/Correct dictation/);
await click('mode:conversation');assert.match(markup,/Introductions · Guided offline conversation/);change('cq-topic','Food & restaurants');assert.match(markup,/At a restaurant · Guided offline conversation/);await click('reveal');assert.match(markup,/Sample replies/);await click('next');assert.doesNotMatch(markup,/Sample replies<\/h3>/);
// One Speak button in conversation captures both a clip and editable transcript.
await click('mode:conversation');assert.doesNotMatch(markup,/data-cq="mic"/);await click('record');captureOn=false;captureCallbacks.result({text:'Je m’appelle Alex.',blob:new Blob(['same utterance'])});assert.match(markup,/blob:cq-test/);assert.match(markup,/Je m’appelle Alex/);assert.match(markup,/Transcript ready/);assert.doesNotMatch(markup,/Sample replies<\/h3>/);
await click('record');captureOn=false;captureCallbacks.result({text:'বাংলা',blob:new Blob(['voice'])});assert.match(markup,/blob:cq-test/);assert.match(markup,/non-French script/);assert.doesNotMatch(markup,/বাংলা/);
await click('record');const delayedCapture=captureCallbacks;await click('next');assert.equal(captureOn,false);delayedCapture.result({text:'stale answer',blob:new Blob(['stale'])});assert.doesNotMatch(markup,/stale answer|blob:cq-test/);
await click('record');captureOn=false;captureCallbacks.fail('Speech recognition unavailable.');assert.match(markup,/Microphone fallback/);change('cq-capture-mode','record');await click('record');assert.equal(rec,true);await click('record');assert.match(markup,/blob:cq-test/);assert.match(markup,/No transcript/);change('cq-capture-mode','auto');
await click('mode:formation');assert.match(markup,/Transform a statement into a question/);input('cq-transform-input',first.styles.inversion);await click('transform-check');assert.match(markup,/Matches the selected style/);
await click('mode:daily');assert.match(markup,/15 minutes/);assert.equal(lab.exportData().daily.A0.ids.length,10);await click('daily-start:ask');assert.match(markup,/1\/10/);await click('daily-done:ask');await click('daily-back');assert.match(markup,/1\/5 stages completed/);
lv='B1';lab.setLevel();markup=lab.view();assert.match(markup,/0\/5 stages completed/);assert.equal(lab.stats().replied,0);assert.equal(lab.exportData().daily.A0.done.length,1);
await click('mode:review');assert.match(markup,/Replies matched/);
console.log('PASS: 500 curated answer sets, '+replyTokens+' mapped reply token occurrences, 16 guided scenario paths, 12 transformations, Q→A repeat queue, answer hide/reveal and match, dictation gate, daily and reply progress isolated by level.');


// V17.6 reference dialogue: complete, non-circular ordered situations; preserve
// both the original bank's order and the original progress/assessment IDs.
lv='A0';lab.setLevel();markup=lab.view();
const dialogueIds=QUESTION_DIALOGUES.flatMap(g=>g.ids);
assert.equal(dialogueIds.length,500);
for(const item of QUESTION_INTENTS){for(const lv of QUESTION_LEVELS){const reply=questionDialogueReply(item,lv);assert.ok(reply.fr&&reply.en);assert.doesNotMatch(reply.fr,/\?/);for(const w of reply.fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped dialogue reply: '+w)}}}
assert.match(QUESTION_ANSWERS.name.models.B1.fr,/Et vous/);

assert.deepEqual([...dialogueIds].sort(),QUESTION_INTENTS.map(x=>x.id).sort());
for(const g of questionDialogueGroups(QUESTION_INTENTS))assert.ok(g.questions.every(x=>x.topic===g.topic),g.name);
assert.deepEqual(dialogueIds.slice(0,3),['name','origin','canada-since']);
await click('mode:bank');change('cq-topic','Identity & greetings');await click('display:answers');
assert.deepEqual([...markup.matchAll(/data-cq-turn="([^"]+)"/g)].map(m=>m[1]),questionDialogueGroups(QUESTION_INTENTS.filter(x=>x.topic==="Identity & greetings")).flatMap(g=>g.questions.map(x=>x.id)));
assert.match(markup,/Next question/);
assert.match(markup,/Everyday speech/);assert.match(markup,/Est-ce que/);assert.match(markup,/Inversion/);
assert.match(markup,/A0 · Short · Your level/);
assert.ok(markup.indexOf(first.styles.spoken)<markup.indexOf(QUESTION_ANSWERS.name.models.A1.fr));
assert.ok(markup.indexOf(QUESTION_ANSWERS.name.models.A1.fr)<markup.indexOf(QUESTION_INTENTS.find(q=>q.id==='origin').styles.spoken));
const topicDialogue=questionDialogueGroups(QUESTION_INTENTS.filter(x=>x.topic==='Identity & greetings')).flatMap(g=>g.questions);
change('cq-player-repeat','1');change('cq-player-pause','1.5');change('cq-player-style','all');
const expectedPairs=topicDialogue.flatMap(x=>QUESTION_STYLES.flatMap(([key])=>[x.styles[key],QUESTION_ANSWERS[x.id].models.A0.fr]));
const playFrom=spoken.length;await click('all-slow');for(let n=0;n<expectedPairs.length;n++){const u=spoken.at(-1);assert.equal(u.fr,expectedPairs[n]);assert.equal(u.speed,.55);assert.match(markup,/cq-speaking/);u.end();if(n<expectedPairs.length-1)tick()}
assert.deepEqual(spoken.slice(playFrom).map(x=>x.fr),expectedPairs);assert.equal(timers.size,0);
const oneScene=questionDialogueGroups(topicDialogue)[0].questions;
const sequence=oneScene.flatMap(x=>[x.forms.A0,QUESTION_ANSWERS[x.id].models.A0.fr]);
const sceneStart=spoken.length;await click('scene:0');for(let n=0;n<sequence.length;n++){assert.equal(spoken.at(-1).fr,sequence[n]);spoken.at(-1).end();if(n<sequence.length-1)tick()}
assert.deepEqual(spoken.slice(sceneStart).map(x=>x.fr),sequence);
await click('dialogue-play:qa');assert.equal(spoken.at(-1).fr,first.forms.A0);spoken.at(-1).end();tick();assert.equal(spoken.at(-1).fr,QUESTION_ANSWERS.name.models.A0.fr);await click('stop');assert.equal(timers.size,0);
await click('english');assert.doesNotMatch(markup,/What is your name\?/);assert.doesNotMatch(markup,/My name is Alex\./);await click('english');
input('cq-search','What is your name');assert.equal([...markup.matchAll(/data-cq-turn=/g)].length,1);await click('exchange-slow:name');assert.equal(spoken.at(-1).fr,first.forms.A0);spoken.at(-1).end();tick();assert.equal(spoken.at(-1).fr,QUESTION_ANSWERS.name.models.A0.fr);spoken.at(-1).end();
lv='B1';lab.setLevel();markup=lab.view();change('cq-topic','Identity & greetings');assert.match(markup,/B1 · Polite wording/);assert.match(markup,/A2\/B1 · Expanded · Your level/);await click('scene:0');assert.equal(spoken.at(-1).fr,first.forms.B1);spoken.at(-1).end();tick();assert.equal(spoken.at(-1).fr,questionDialogueReply(first,'B1').fr);await click('stop');
lv='A0';lab.setLevel();markup=lab.view();
console.log('PASS: all 500 dialogue intents once, scene order, all 3 question→reply versions, scene and continuous playback, per-exchange audio, active answer level, English toggle, search, B1 and stop.');

const restored=installQuestions(opts);assert.equal(restored.stats('A0').checked,1);assert.equal(restored.stats('A0').replied,1);
