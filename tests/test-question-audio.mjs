import assert from 'node:assert/strict';
import {questionSpeakerVoices,createQuestionWakeLock} from '../modules/question-audio.js';
import {installQuestions} from '../modules/questions.js';
import {EVERYDAY_QA} from '../modules/everyday-qa-data.js';
const n={voiceURI:'ca-nicolas',name:'Nicolas',lang:'fr-CA'},a={voiceURI:'ca-amelie',name:'Amélie',lang:'fr-CA'},f={voiceURI:'fr-thomas',name:'Thomas',lang:'fr-FR'},e={voiceURI:'en',name:'English',lang:'en-CA'};
let voices=[e,f,a,n],p=questionSpeakerVoices(voices);
assert.deepEqual(p.list,[a,n,f]);assert.equal(p.question,n);assert.equal(p.answer,a);
p=questionSpeakerVoices([n,f]);assert.equal(p.question,n);assert.equal(p.answer,f);
p=questionSpeakerVoices([n]);assert.equal(p.question,n);assert.equal(p.answer,n);
p=questionSpeakerVoices([e]);assert.equal(p.question,null);assert.equal(p.answer,null);
p=questionSpeakerVoices(voices,{question:'ca-amelie',answer:'ca-nicolas'});assert.equal(p.question,a);assert.equal(p.answer,n);
p=questionSpeakerVoices([a,n],{question:'missing'});assert.equal(p.question,n);assert.equal(p.missingQuestion,true);
p=questionSpeakerVoices([a,n],{question:'ca-amelie',answer:'ca-amelie'});assert.equal(p.question,a);assert.equal(p.answer,a);
assert.equal(questionSpeakerVoices([{name:'Unnamed',lang:'fr-FR'}]).question.name,'Unnamed');
// Wake-lock lifecycle, including a delayed grant arriving after the player stopped.
let visible=true,requests=[],released=[];
const lock=()=>{const s={released:false,addEventListener(type,fn){s.releasedCallback=fn},async release(){if(!s.released){s.released=true;released.push(s);s.releasedCallback?.()}}};return s};
const flush=()=>new Promise(r=>setTimeout(r,0));
const wake=createQuestionWakeLock({visible:()=>visible,request:()=>new Promise(res=>requests.push(res))});
wake.setWanted(true);assert.equal(wake.state(),'Requesting');
const stale=lock();wake.setWanted(false);requests.shift()(stale);await flush();assert.ok(stale.released);assert.equal(wake.state(),'Off');
wake.setWanted(true);const firstLock=lock();requests.shift()(firstLock);await flush();assert.equal(wake.state(),'Screen awake');
visible=false;wake.visibility();await flush();assert.ok(firstLock.released);assert.equal(wake.state(),'Waiting for visible tab');
visible=true;wake.visibility();const secondLock=lock();requests.shift()(secondLock);await flush();assert.equal(wake.state(),'Screen awake');secondLock.release();await flush();assert.equal(wake.state(),'Released by device');
wake.setWanted(false);assert.equal(wake.state(),'Off');
const invalid=createQuestionWakeLock({request:()=>Promise.reject(new Error('policy'))});invalid.setWanted(true);await flush();assert.equal(invalid.state(),'Unavailable on this device');
assert.equal(createQuestionWakeLock().state(),'Not supported');
// The actual installed Questions module dispatches selected voices, continues
// reference audio when hidden, persists only completed lines, cancels mic drills.
const storage=new Map(),first=EVERYDAY_QA[0];let lab,events,timers,utterances,doc,ui='',active=true,micOn=false,recording=false,abortCount=0,cancelCount=0,speaking=false,timerID=0,voiceChanged;
function install(){
 events={};timers=new Map();utterances=[];doc={hidden:false,querySelector:()=>null,addEventListener:(k,h)=>(events[k]??=[]).push(h)};
 lab=installQuestions({esc:String,say:(fr,speed,end,error,options)=>{speaking=true;utterances.push({fr,speed,end:()=>{speaking=false;end?.()},error:()=>{speaking=false;error?.()},options})},stopAudio(){speaking=false},render:()=>ui=lab.view(),toast(){},weak:{record(){}},getLevel:()=> 'A1',isActive:()=>active,micIsOn:()=>micOn,cancelMic:()=>{micOn=false;cancelCount++},storage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},getVoices:()=>voices,subscribeVoices:fn=>voiceChanged=fn,audioActive:()=>speaking,recorder:{active:()=>recording,abort(){recording=false;abortCount++}},doc,env:{setTimeout(fn){timers.set(++timerID,fn);return timerID},clearTimeout(id){timers.delete(id)},addEventListener(){}}});
}
const click=async a=>{for(const h of events.click)await h({target:{closest:s=>s==='[data-cq]'?{dataset:{cq:a}}:null}})};
const change=(id,value,checked)=>events.change.forEach(h=>h({target:{id,value,checked}}));
const tick=()=>{const [id,fn]=timers.entries().next().value;timers.delete(id);fn()};
const visibility=hidden=>{doc.hidden=hidden;events.visibilitychange.forEach(h=>h())};
const last=()=>utterances.at(-1);
install();await click('mode:continuous');assert.match(ui,/Continue when switching browser tabs/);assert.match(ui,/Two distinct French voices/);assert.match(ui,/qa-role-question qa-line/);assert.match(ui,/qa-role-answer qa-line/);assert.match(ui,/qa-role-question qa-upcoming-line/);assert.match(ui,/qa-role-answer qa-upcoming-line/);assert.doesNotMatch(ui,/qa-now-playing/);await click('qa-preview:question');assert.equal(last().options.voice,n);await click('qa-preview:answer');assert.equal(last().options.voice,a);
await click('qa-play');assert.equal(last().fr,first.styles.spoken);assert.equal(last().options.voice,n);assert.equal(last().options.questionPlayback,true);assert.match(ui,/qa-role-question qa-line qa-active/);assert.doesNotMatch(ui,/qa-role-answer qa-line qa-active/);assert.match(ui,/qa-now-playing/);
visibility(true);last().end();tick();assert.equal(last().fr,first.answer);assert.equal(last().options.voice,a);
last().end();tick();assert.equal(last().fr,first.styles.spoken);assert.equal(last().options.voice,n);
visibility(false);assert.match(ui,/Repeat 2\/2/);assert.match(ui,/qa-role-question qa-line qa-active/);
last().end();assert.doesNotMatch(ui,/qa-now-playing/);tick();assert.equal(last().fr,first.answer);assert.equal(last().options.voice,a);assert.match(ui,/qa-role-answer qa-line qa-active/);
// Simulate OS suspending an utterance without giving a completion event.
const interrupted=last();visibility(true);speaking=false;visibility(false);assert.match(ui,/Playback interrupted/);interrupted.end();assert.equal(timers.size,0);assert.equal(lab.stats().heard,0);
await click('qa-resume');assert.equal(last().fr,first.answer);last().end();assert.equal(lab.stats().heard,1);tick();assert.equal(last().fr,EVERYDAY_QA[1].styles.spoken);
await click('qa-pause');await click('qa-swap');assert.match(ui,/qa-voice-question/);
await click('qa-resume');assert.equal(last().options.voice,a);last().end();tick();assert.equal(last().options.voice,n);
await click('qa-pause');
// Reload: part, round, position and speaker choices are retained without autoplay.
install();await click('mode:continuous');assert.match(ui,/Pair 2\/396/);assert.match(ui,/saved position/);assert.equal(utterances.length,0);
await click('qa-resume');assert.equal(last().fr,EVERYDAY_QA[1].answer);assert.equal(last().options.voice,n);
change('qa-background','on',false);const stopped=last();visibility(true);stopped.end();assert.equal(timers.size,0);visibility(false);assert.match(ui,/Paused/);
// Changing voices while running pauses; missing explicit selection falls back.
change('qa-voice-question','fr-thomas');await click('qa-play');assert.equal(last().options.voice,f);voices=[a,n];voiceChanged();assert.match(ui,/Saved voice unavailable/);
await click('qa-stop');await click('mode:bank');await click('display:answers');assert.match(ui,/cq-dialogue-questions qa-role-question/);assert.match(ui,/cq-dialogue-reply qa-role-answer/);assert.match(ui,/qa-role-label">Answer · works with all three styles/);change('qa-background','on',true);await click('exchange:name');assert.equal(last().options.voice,a);visibility(true);last().end();tick();assert.equal(last().options.voice,n);last().end();visibility(false);
// Explicit stop and navigating away cancels background reference playback.
await click('exchange:name');const bankStale=last();await click('mode:continuous');bankStale.end();assert.equal(timers.size,0);
await click('qa-play');const external=last();lab.pauseForExternalAudio();external.end();assert.equal(timers.size,0);
await click('mode:ask');micOn=true;visibility(true);assert.ok(cancelCount>0);visibility(false);
recording=true;visibility(true);assert.ok(abortCount>0);assert.equal(recording,false);
console.log('PASS: French voice priority, distinct/explicit choices, fallback and preview; background reference Q&A order, pause on suspension, exact persisted position, swap, reload, microphone safety, external audio and navigation cancellation; screen wake-lock grant/release/denial and stale-request cancellation.');
