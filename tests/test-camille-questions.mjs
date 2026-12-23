import assert from 'node:assert/strict';
import {QUESTION_INTENTS,QUESTION_STYLES} from '../modules/question-data.js';
import {AI_QUESTION_TOPICS,aiQuestionQueue,aiQuestionPrompt,createAIQuestionProgress} from '../modules/ai-questions.js';
import {installPartner} from '../modules/partner.js';
const all=aiQuestionQueue();assert.equal(all.length,1500);assert.equal(AI_QUESTION_TOPICS.length,17);
assert.equal(new Set(all.map(q=>q.key)).size,1500);
for(const q of QUESTION_INTENTS)for(const [style] of QUESTION_STYLES){
 const item=all.find(x=>x.key===q.id+':'+style);assert.equal(item.fr,q.styles[style]);assert.equal(item.en,q.en);
}
assert.equal(AI_QUESTION_TOPICS.slice(1).flatMap(t=>aiQuestionQueue(t)).length,1500);
assert.equal(aiQuestionQueue('All topics','standard').length,500);
for(const q of all){const p=aiQuestionPrompt({item:q,level:'A1',direction:'answer',text:'test',source:'voice'});assert.ok(p.includes(q.fr));assert.match(p,/DO NOT ask a new question/);assert.match(p,/never claim to measure pronunciation/)}
const storageMap=new Map(),storage={getItem:k=>storageMap.get(k),setItem:(k,v)=>storageMap.set(k,v)};
let p=createAIQuestionProgress(storage);
assert.ok(p.record('A1','ask',all[0],'correct','typed',true));assert.ok(p.setCursor('A1','ask','All topics','all',all[1]));
assert.equal(p.stats('A1','ask').practised,1);assert.equal(p.stats('A1','answer').practised,0);assert.equal(p.stats('A0','ask').practised,0);assert.equal(p.stats('A1','ask').assisted,1);
assert.equal(createAIQuestionProgress(storage).cursor('A1','ask','All topics','all',all),1);
assert.ok(p.validBackup(p.exportData()));assert.equal(p.validBackup({records:{bad:{}},cursors:{}}),false);
assert.equal(p.importData({records:{},cursors:{}}),true);
const answer={reply:'Très bien !',translation:'Very good!',status:'correct',corrected:'',explanation:'That response is natural.',suggestions:[]};
const correction={reply:'Merci.',translation:'Thank you.',status:'correction',corrected:'Je m’appelle Alex.',explanation:'Use m’appelle.',suggestions:[]};
let events={},markup='',prompts=[],weak=[],acts=[],spoken=[],end,audioError,hostCallback,voiceJob=null,active=true,connected=true,responses=[];
globalThis.document={addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:()=>null,hidden:false};
const voice={supported:()=>true,active:()=>!!voiceJob,abort:()=>{voiceJob=null},start:j=>{voiceJob=j},stop:()=>{}};
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const click=async(a,t)=>events.click[0]({target:{closest:()=>({dataset:{vp:a,vpText:t}})}});
const input=(id,value)=>events.input[0]({target:{id,value}});
const change=(id,value,checked)=>events.change[0]({target:{id,value,checked}});
let lab;
function install(voiceEngine=voice){
 events={};lab=installPartner({esc,storage,voice:voiceEngine,render:()=>{markup=lab.view()},toast:()=>{},say:(t,r,cb,err)=>{assert.equal(voiceJob,null);spoken.push(t);end=cb;audioError=err},stopAudio:()=>{},weak:{record:r=>weak.push(r)},act:a=>acts.push(a),ask:async prompt=>{prompts.push(prompt);const res=responses.shift()||answer;if(res instanceof Error)throw res;return JSON.stringify(res)},connect:async()=>connected,connected:()=>connected,mic:cb=>{hostCallback=cb},isActive:()=>active});return lab;
}
install();lab.setMode('questions');lab.setLevel('A1');
change('vp-bank-topic','Identity & greetings');change('vp-bank-style','standard');
const batch=aiQuestionQueue('Identity & greetings','standard');
assert.match(markup,new RegExp(batch.length+' question forms'));
await click('start');assert.equal(prompts.length,0,'Opening is local; no AI-generated question');
assert.match(markup,new RegExp(batch[0].fr.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
assert.equal(spoken.at(-1),batch[0].fr);end();assert.ok(voiceJob);
let job=voiceJob;voiceJob=null;job.result({text:'Je m’appelle Alex.',blob:new Blob(['voice'])});await new Promise(r=>setTimeout(r,0));
assert.equal(prompts.length,1);assert.ok(prompts[0].includes(batch[0].fr));assert.equal(lab.questionStats('answer').practised,1);assert.equal(lab.questionStats('answer').accepted,1);
end();assert.equal(spoken.at(-1),batch[1].fr);end();assert.ok(voiceJob);
responses.push(correction);job=voiceJob;voiceJob=null;job.result({text:'Je vas Alex',blob:new Blob(['voice'])});await new Promise(r=>setTimeout(r,0));
assert.equal(lab.questionStats('answer').review,1);assert.ok(weak.at(-1).prompt.includes(batch[1].key));end();end();assert.equal(voiceJob,null,'Correction pauses automatic advance');
assert.match(markup,/2\//);assert.match(markup,/Suggested correction/);
await click('bank-next');assert.equal(spoken.at(-1),batch[2].fr);assert.equal(voiceJob,null);
await click('bank-skip');assert.equal(spoken.at(-1),batch[3].fr);assert.equal(lab.questionStats('answer').practised,2);
lab.leave();
install();lab.setMode('questions');lab.setLevel('A1');change('vp-bank-topic','Identity & greetings');change('vp-bank-style','standard');change('vp-handsfree','on',false);await click('start');assert.equal(spoken.at(-1),batch[3].fr);
await click('new');change('vp-bank-direction','ask');await click('start');assert.match(markup,/Ask Camille in French/);assert.ok(markup.includes(batch[0].en));assert.ok(!markup.includes(batch[0].fr));assert.equal(spoken.at(-1),'Posez cette question en français.');
await click('bank-reveal');assert.ok(markup.includes(batch[0].fr));assert.equal(lab.questionStats('ask').practised,0);
input('vp-draft','Comment vous appelez-vous ?');await click('send');assert.match(prompts.at(-1),/"direction":"ask"/);assert.equal(lab.questionStats('ask').practised,1);assert.equal(lab.questionStats('ask').assisted,1);
end();assert.ok(!markup.includes(batch[1].fr));assert.match(markup,/2\//);responses.push(new Error('rate limited'));input('vp-draft','Vous venez d’où ?');await click('send');assert.match(markup,/rate limited/);assert.equal(lab.questionStats('ask').practised,1);assert.match(markup,/Vous venez d’où/);
await click('send');assert.equal(lab.questionStats('ask').practised,2);
lab.setMode('pronunciation');change('vp-bank-topic','Identity & greetings');change('vp-bank-style','standard');change('vp-handsfree','on',true);await click('start');assert.match(markup,/Pronunciation coaching/);assert.equal(spoken.at(-1),batch[0].fr);end();job=voiceJob;voiceJob=null;job.result({text:batch[0].fr,blob:new Blob(['voice'])});await new Promise(r=>setTimeout(r,0));assert.match(prompts.at(-1),/"direction":"repeat"/);assert.match(markup,/Your last recording/);end();assert.equal(voiceJob,null,'Shadowing pauses for original recording review');assert.equal(lab.questionStats('repeat').practised,1);assert.equal(lab.questionStats('answer').practised,2);
const backup=lab.exportQuestionData();assert.ok(lab.validQuestionBackup(backup));assert.equal(JSON.stringify(backup).includes('Je m’appelle Alex'),false);assert.equal(JSON.stringify(backup).includes('voice bytes'),false);
lab.setLevel('B1');assert.equal(lab.questionStats('answer').practised,0);lab.setLevel('A1');assert.equal(lab.questionStats('answer').practised,2);
connected=false;await click('start');assert.match(markup,/AI-enabled Claude Artifact/);
// Regression: queue advancement is not tied to hands-free, microphone support or TTS.
connected=true;lab.leave();p.importData({records:{},cursors:{}});
function setupManual(engine=voice){install(engine);lab.setMode('questions');lab.setLevel('A1');change('vp-bank-topic','Identity & greetings');change('vp-bank-style','standard');change('vp-handsfree','on',false);}
setupManual(null);
await click('start');end();
assert.match(markup,/vp-auto-next" checked/);
input('vp-draft','Je m’appelle Alex.');await click('send');
assert.match(markup,/1\//);const acceptedEnd=end;end();assert.equal(spoken.at(-1),batch[1].fr);assert.match(markup,/2\//);
acceptedEnd();assert.match(markup,/2\//,'Late TTS completion cannot skip the following question');
end();assert.equal(voiceJob,null);
// Host mic fallback with automatic transcript submission.
change('vp-auto-send','on',true);await click('host-mic');hostCallback('Je viens du Canada.');await new Promise(r=>setTimeout(r,0));end();assert.equal(spoken.at(-1),batch[2].fr);end();
// A correction pauses; resubmitting from the correction card is assessed by Claude.
responses.push(correction);input('vp-draft','Je vas Alex');await click('send');end();end();assert.match(markup,/3\//);
await click('retry','0');input('vp-draft','Je m’appelle Alex.');await click('send');end();assert.equal(spoken.at(-1),batch[3].fr);end();
// Accepted feedback audio failure still advances visually, without further audio/mic.
input('vp-draft','Oui.');await click('send');const lateEnd=end;const said=spoken.length;audioError();assert.match(markup,/5\//);assert.match(markup,/next question is ready/);assert.equal(spoken.length,said);lateEnd();assert.match(markup,/5\//);
// Silent mode advances immediately; opt-out retains the present question.
change('vp-auto-speak','on',false);input('vp-draft','Oui.');await click('send');assert.match(markup,/6\//);
change('vp-auto-next','on',false);input('vp-draft','Oui.');await click('send');assert.match(markup,/6\//);
await click('bank-next');assert.match(markup,/7\//);
change('vp-auto-next','on',true);
for(const status of ['uncertain','coaching']){responses.push({...correction,status});input('vp-draft','Help');await click('send');assert.match(markup,/7\//);}
lab.leave();
// A native microphone used manually also advances after acceptance.
setupManual();await click('start');end();lab.listen();job=voiceJob;voiceJob=null;job.result({text:'Oui.',blob:new Blob(['voice'])});await click('send');end();assert.equal(spoken.at(-1),batch[7].fr);end();assert.equal(voiceJob,null);
// Pause during feedback cancels pending advance. Later manual Next still works.
input('vp-draft','Oui.');await click('send');const cancelledEnd=end;await click('stop-audio');cancelledEnd();assert.match(markup,/8\//);await click('bank-next');assert.equal(spoken.at(-1),batch[8].fr);end();
input('vp-draft','Oui.');await click('send');end();assert.equal(spoken.at(-1),batch[9].fr);end();for(let i=9;i<batch.length;i++){assert.equal(spoken.at(-1),batch[i].fr);input('vp-draft','Oui.');await click('send');end();if(i<batch.length-1)end()}assert.match(markup,/Batch finished/);assert.equal(voiceJob,null);
lab.leave();
console.log('PASS: manual typed/host-mic/native-mic, audio-off and audio-failure auto-next, correction retry recheck, opt-out, cancellation and final-item completion.');
console.log('PASS: 1500 exact canonical forms, 16 topics, local opening/skip, hands-free auto-next and correction pause, ask conceal/reveal, resume, rate limit recovery, pronunciation recording comparison, separate level/direction progress, validated transcript-free backups.');
