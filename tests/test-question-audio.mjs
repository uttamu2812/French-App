import assert from 'node:assert/strict';
import {questionSpeakerVoices,createQuestionWakeLock} from '../modules/question-audio.js';
import {installQuestions} from '../modules/questions.js';
import {EVERYDAY_QA} from '../modules/everyday-qa-data.js';
import {QUESTION_INTENTS,QUESTION_STYLES} from '../modules/question-data.js';
import {questionDialogueGroups,questionDialogueReply} from '../modules/question-conversation-data.js';
const n={voiceURI:'ca-nicolas',name:'Nicolas',lang:'fr-CA'},a={voiceURI:'ca-amelie',name:'Amélie',lang:'fr-CA'},f={voiceURI:'fr-thomas',name:'Thomas',lang:'fr-FR'},e={voiceURI:'en',name:'English',lang:'en-CA'};
const m={voiceURI:'ca-antoine-neural',name:'Microsoft Antoine Online (Natural)',lang:'fr-CA'};
let voices=[e,f,a,n,m],p=questionSpeakerVoices(voices);
assert.deepEqual(p.list,[a,n,m,f]);assert.equal(p.question,n);assert.equal(p.answer,m);assert.equal(p.answerMale,true);assert.equal(p.answerEnhanced,true);
p=questionSpeakerVoices([n,f]);assert.equal(p.question,n);assert.equal(p.answer,f);
p=questionSpeakerVoices([n]);assert.equal(p.question,n);assert.equal(p.answer,n);
p=questionSpeakerVoices([e]);assert.equal(p.question,null);assert.equal(p.answer,null);assert.equal(p.answerMale,false);
p=questionSpeakerVoices(voices,{question:'ca-amelie',answer:'ca-nicolas'});assert.equal(p.question,a);assert.equal(p.answer,m);
p=questionSpeakerVoices([a,n,m],{question:'missing'});assert.equal(p.question,n);assert.equal(p.missingQuestion,true);
p=questionSpeakerVoices([a,n,m],{question:'ca-amelie',answer:'ca-amelie'});assert.equal(p.question,a);assert.equal(p.answer,m);
// Legacy auto question resolution excludes the prior answer choice as before.
p=questionSpeakerVoices(voices,{answer:'ca-nicolas'});assert.equal(p.question,m);assert.equal(p.answer,m);
const compact={name:'Thomas (Compact)',voiceURI:'compact',lang:'fr-CA'};
p=questionSpeakerVoices([m,compact,a]);assert.equal(p.question,m);assert.equal(p.answer,m);
const neutral={name:'Unnamed',lang:'fr-FR'};
p=questionSpeakerVoices([neutral]);assert.equal(p.question,neutral);assert.equal(p.answer,neutral);assert.equal(p.answerMale,false);
const qaApple={name:'Amélie (Enhanced)',voiceURI:'com.apple.voice.enhanced.fr-CA.Amelie',lang:'fr-CA'};
const appleMale={name:'Olivier',voiceURI:'com.apple.voice.enhanced.fr-CA.Olivier',lang:'fr-CA'};
p=questionSpeakerVoices([m,qaApple,appleMale],{question:qaApple.voiceURI});assert.equal(p.question,qaApple);assert.equal(p.answer,appleMale);
const frNatural={name:'Microsoft Henri (Natural)',voiceURI:'fr-FR-HenriNeural',lang:'fr-FR'};
p=questionSpeakerVoices([a,n,frNatural],{question:a.voiceURI});assert.equal(p.answer,frNatural);
p=questionSpeakerVoices([a]);assert.equal(p.answer,a);assert.equal(p.answerMale,false);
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
const storage=new Map(),first=EVERYDAY_QA[0];let lab,events,timers,utterances,doc,ui='',active=true,micOn=false,recording=false,abortCount=0,cancelCount=0,speaking=false,timerID=0,voiceChanged,studyLevel='A1';
function install(){
 events={};timers=new Map();utterances=[];doc={hidden:false,querySelector:()=>null,addEventListener:(k,h)=>(events[k]??=[]).push(h)};
 lab=installQuestions({esc:String,say:(fr,speed,end,error,options)=>{speaking=true;utterances.push({fr,speed,end:()=>{speaking=false;end?.()},error:()=>{speaking=false;error?.()},options})},stopAudio(){speaking=false},render:()=>ui=lab.view(),toast(){},weak:{record(){}},getLevel:()=>studyLevel,isActive:()=>active,micIsOn:()=>micOn,cancelMic:()=>{micOn=false;cancelCount++},storage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},getVoices:()=>voices,subscribeVoices:fn=>voiceChanged=fn,audioActive:()=>speaking,recorder:{active:()=>recording,abort(){recording=false;abortCount++}},doc,env:{setTimeout(fn){timers.set(++timerID,fn);return timerID},clearTimeout(id){timers.delete(id)},addEventListener(){}}});
}
const click=async a=>{for(const h of events.click)await h({target:{closest:s=>s==='[data-cq]'?{dataset:{cq:a}}:null}})};
const change=(id,value,checked)=>events.change.forEach(h=>h({target:{id,value,checked}}));
const tick=()=>{const [id,fn]=timers.entries().next().value;timers.delete(id);fn()};
const visibility=hidden=>{doc.hidden=hidden;events.visibilitychange.forEach(h=>h())};
const last=()=>utterances.at(-1);
install();await click('mode:continuous');assert.match(ui,/Continue when switching browser tabs/);assert.match(ui,/Natural-quality male answer voice selected/);assert.doesNotMatch(ui,/qa-voice-(?:question|answer)|qa-swap/);assert.match(ui,/qa-role-question qa-line/);assert.match(ui,/qa-role-answer qa-line/);assert.match(ui,/qa-role-question qa-upcoming-line/);assert.match(ui,/qa-role-answer qa-upcoming-line/);assert.doesNotMatch(ui,/qa-now-playing/);await click('qa-preview:question');assert.equal(last().options.voice,n);await click('qa-preview:answer');assert.equal(last().options.voice,m);
await click('qa-play');assert.equal(last().fr,first.styles.spoken);assert.equal(last().options.voice,n);assert.equal(last().options.questionPlayback,true);assert.match(ui,/qa-role-question qa-line qa-active/);assert.doesNotMatch(ui,/qa-role-answer qa-line qa-active/);assert.match(ui,/qa-now-playing/);
visibility(true);last().end();tick();assert.equal(last().fr,first.answer);assert.equal(last().options.voice,m);
last().end();tick();assert.equal(last().fr,first.styles.spoken);assert.equal(last().options.voice,n);
visibility(false);assert.match(ui,/Repeat 2\/2/);assert.match(ui,/qa-role-question qa-line qa-active/);
last().end();assert.doesNotMatch(ui,/qa-now-playing/);tick();assert.equal(last().fr,first.answer);assert.equal(last().options.voice,m);assert.match(ui,/qa-role-answer qa-line qa-active/);
// Simulate OS suspending an utterance without giving a completion event.
const interrupted=last();visibility(true);speaking=false;visibility(false);assert.match(ui,/Playback interrupted/);interrupted.end();assert.equal(timers.size,0);assert.equal(lab.stats().heard,0);
await click('qa-resume');assert.equal(last().fr,first.answer);last().end();assert.equal(lab.stats().heard,1);tick();assert.equal(last().fr,EVERYDAY_QA[1].styles.spoken);
await click('qa-pause');
await click('qa-resume');assert.equal(last().options.voice,n);last().end();tick();assert.equal(last().options.voice,m);
await click('qa-pause');
// Reload: part, round, position and speaker choices are retained without autoplay.
install();await click('mode:continuous');assert.match(ui,/Pair 2\/507/);assert.match(ui,/saved position/);assert.equal(utterances.length,0);
await click('qa-resume');assert.equal(last().fr,EVERYDAY_QA[1].answer);assert.equal(last().options.voice,m);
change('qa-background','on',false);const stopped=last();visibility(true);stopped.end();assert.equal(timers.size,0);visibility(false);assert.match(ui,/Paused/);
// Legacy stored choices remain compatible; the previous answer choice no
// longer overrides the automatic male voice. Missing question voice falls back.
const qaKey='parlons-qa-player-v1';
storage.set(qaKey,JSON.stringify({...JSON.parse(storage.get(qaKey)),question:f.voiceURI,answer:a.voiceURI}));
install();await click('mode:continuous');await click('qa-preview:question');assert.equal(last().options.voice,f);await click('qa-preview:answer');assert.equal(last().options.voice,m);
voices=[a,n,m];voiceChanged();assert.match(ui,/Saved question voice unavailable/);
await click('qa-stop');await click('mode:bank');await click('display:answers');assert.match(ui,/cq-dialogue-questions qa-role-question/);assert.match(ui,/cq-dialogue-reply qa-role-answer/);assert.match(ui,/qa-role-label">Answer · works with all three styles/);change('qa-background','on',true);await click('exchange:name');assert.equal(last().options.voice,n);visibility(true);last().end();tick();assert.equal(last().options.voice,m);last().end();visibility(false);
// Explicit stop and navigating away cancels background reference playback.
await click('exchange:name');const bankStale=last();await click('mode:continuous');bankStale.end();assert.equal(timers.size,0);
await click('qa-play');const external=last();lab.pauseForExternalAudio();external.end();assert.equal(timers.size,0);
await click('mode:ask');micOn=true;visibility(true);assert.ok(cancelCount>0);visibility(false);
recording=true;visibility(true);assert.ok(abortCount>0);assert.equal(recording,false);
console.log('PASS: French voice priority, natural male answer, legacy question voice, fallback and preview; background reference Q&A order, pause on suspension, exact persisted position, reload, microphone safety, external audio and navigation cancellation; screen wake-lock grant/release/denial and stale-request cancellation.');

// V17.12.2: automatic bank pagination, stable line/repeat cursor, exact reload,
// one-page opt-out, empty-search recovery, level isolation and completed evidence.
storage.clear();install();await click('mode:bank');await click('display:answers');
const topicName='Places & directions',bankKey='parlons-question-bank-playback-v1';
const selected=questionDialogueGroups(QUESTION_INTENTS.filter(x=>x.topic===topicName)).flatMap(g=>g.questions);
assert.ok(selected.length>20);const expected=selected.flatMap(x=>Array.from({length:2},()=>QUESTION_STYLES.flatMap(([k])=>[x.styles[k],questionDialogueReply(x,'A1').fr])).flat());
change('cq-topic',topicName);change('cq-player-repeat','2');change('cq-player-pause','1.5');
assert.match(ui,/id="cq-player-auto-next" checked/);assert.match(ui,/Play all from here/);
await click('all');
const firstPageLines=20*2*6;
for(let i=0;i<firstPageLines;i++){assert.equal(last().fr,expected[i]);assert.equal(last().options.voice,i%2?m:n);last().end();assert.equal(timers.size,1);tick()}
assert.match(ui,/Page 2 \/ 2/);assert.equal(last().fr,expected[firstPageLines]);
// Pause halfway through second page -> resume exactly the interrupted answer.
last().end();tick();assert.equal(last().fr,expected[firstPageLines+1]);let interruptedBank=last();await click('bank-pause');interruptedBank.end();assert.equal(timers.size,0);assert.match(ui,/Paused — position saved/);
let checkpoint=JSON.parse(storage.get(bankKey)).levels.A1;assert.equal(checkpoint.cursor.id,selected[20].id);assert.equal(checkpoint.cursor.round,0);assert.equal(checkpoint.cursor.slot,1);assert.equal(checkpoint.cursor.page,1);
await click('bank-resume');assert.equal(last().fr,expected[firstPageLines+1]);last().end();tick();assert.equal(last().fr,expected[firstPageLines+2]);last().end();tick();assert.equal(last().fr,expected[firstPageLines+3]);
await click('stop');assert.match(ui,/Stopped — position saved/);assert.equal(timers.size,0);
// Reload and change search to an empty result: Resume remains available, restores
// original topic/question order, speed and repeat, and never autoplays by itself.
install();await click('mode:bank');assert.equal(utterances.length,0);assert.match(ui,/Saved listening position/);
events.input.forEach(h=>h({target:{id:'cq-search',value:'no-such-question-123'}}));assert.match(ui,/No matching questions/);assert.match(ui,/data-cq="bank-resume"\s*>/);await click('bank-resume');assert.equal(last().fr,expected[firstPageLines+3]);assert.match(ui,/Page 2 \/ 2/);
// Moving to another browser tab should continue after each completed utterance;
// come back at the next line with the same saved state.
visibility(true);last().end();tick();assert.equal(last().fr,expected[firstPageLines+4]);visibility(false);
for(let i=firstPageLines+4;i<expected.length;i++){assert.equal(last().fr,expected[i]);last().end();if(i+1<expected.length)tick()}
assert.equal(timers.size,0);assert.match(ui,/Finished — all selected questions played/);assert.equal(JSON.parse(storage.get(bankKey)).levels.A1,undefined);
for(const q of selected)assert.equal(lab.exportData().levels.A1[q.id].heard,1,q.id);
// Start from a later page (no earlier rows), slow mode, and preserve level-local
// checkpoint when switching study levels and previewing a single audio line.
change('cq-player-style','qa');change('cq-player-repeat','1');await click('all-slow');assert.equal(last().fr,selected[20].forms.A1);assert.equal(last().speed,.55);last().end();tick();await click('stop');checkpoint=JSON.parse(storage.get(bankKey)).levels.A1;assert.equal(checkpoint.cursor.slot,1);assert.equal(checkpoint.slow,true);
studyLevel='B1';lab.setLevel();ui=lab.view();assert.match(ui,/data-cq="bank-resume" disabled/);assert.equal(JSON.parse(storage.get(bankKey)).levels.A1.cursor.slot,1);studyLevel='A1';lab.setLevel();ui=lab.view();await click('bank-resume');assert.equal(last().fr,questionDialogueReply(selected[20],'A1').fr);assert.equal(last().speed,.55);last().error();assert.match(ui,/Audio unavailable — resume when ready/);await click('bank-resume');assert.equal(last().fr,questionDialogueReply(selected[20],'A1').fr);await click('bank-pause');
// One-page mode keeps the original stopping behavior and starts a fresh session.
change('cq-topic',topicName);await click('display:styles');change('cq-player-style','level');change('cq-player-auto-next','off',false);await click('all');const normal=QUESTION_INTENTS.filter(x=>x.topic===topicName).slice(0,20);for(let i=0;i<normal.length;i++){assert.equal(last().fr,normal[i].forms.A1);last().end();if(i+1<normal.length)tick()}assert.equal(timers.size,0);assert.match(ui,/Page 1 \/ 2/);assert.equal(JSON.parse(storage.get(bankKey)).levels.A1,undefined);
console.log('PASS: all 27 filtered Q&A intents across two pages and 324 repeated lines; exact pause/stop/reload cursor, separate levels, no heard-count inflation, empty-search restore, browser tab continuation, later-page slow resume, error retry and one-page opt-out.');

// Legacy "finished" cursor advances to the first supplemental bank pair, not
// the end of the expanded playlist, and waits for an explicit Resume.
const oldKey='parlons-qa-player-v1',oldLast=EVERYDAY_QA.at(-1);
storage.set(oldKey,JSON.stringify({topic:'All',repeat:2,style:'spoken',pair:oldLast.id,round:0,part:0,level:'A1',finished:true}));
install();await click('mode:continuous');assert.match(ui,/new questions available/);assert.match(ui,/Pair 397\/507/);assert.equal(utterances.length,0);await click('qa-resume');assert.equal(JSON.parse(storage.get(oldKey)).coverage,2);assert.match(JSON.parse(storage.get(oldKey)).pair,/^bank-/);await click('qa-pause');
console.log('PASS: legacy completed 396-pair queue resumes at first added pair without autoplay.');

// V17.13.3: bilingual reference playback uses English once per logical line,
// before French, without changing French role voices, line cursors or scoring.
storage.clear();install();await click('mode:continuous');
assert.match(ui,/id="cq-english-audio"\s*>/);assert.match(ui,/French-only audio \(default\)/);
change('cq-english-audio','on',true);assert.match(ui,/id="cq-english-audio" checked/);
await click('qa-play');assert.equal(last().fr,first.en);assert.equal(last().options.lang,'en-CA');assert.equal(lab.stats().heard,0);
last().end();assert.equal(last().fr,first.styles.spoken);assert.equal(last().options.voice,n);assert.equal(timers.size,0);
last().end();tick();assert.equal(last().fr,first.answerEn);assert.equal(last().options.lang,'en-CA');
let enInterrupted=last();await click('qa-pause');enInterrupted.end();assert.equal(timers.size,0);assert.equal(last(),enInterrupted);
install();await click('mode:continuous');assert.match(ui,/id="cq-english-audio" checked/);await click('qa-resume');
assert.equal(last().fr,first.answerEn);last().end();assert.equal(last().fr,first.answer);assert.equal(last().options.voice,m);last().end();tick();
assert.equal(last().fr,first.en);last().end();last().end();tick();assert.equal(last().fr,first.answerEn);last().end();last().end();assert.equal(lab.stats().heard,1);
await click('qa-stop');await click('mode:bank');await click('display:answers');await click('play:name:inversion');
const name=QUESTION_INTENTS.find(x=>x.id==='name');assert.equal(last().fr,name.en);last().end();assert.equal(last().fr,name.styles.inversion);last().end();
await click('slow:name:answer-A1');assert.equal(last().fr,questionDialogueReply(name,'A1').en);assert.equal(last().speed,undefined);last().end();assert.equal(last().fr,questionDialogueReply(name,'A1').fr);assert.equal(last().speed,.55);assert.equal(last().options.voice,m);last().end();
await click('all');const before=lab.stats().heard;const savedBefore=JSON.parse(storage.get(bankKey)).levels.A1.cursor;assert.equal(last().options.lang,'en-CA');last().end();assert.deepEqual(JSON.parse(storage.get(bankKey)).levels.A1.cursor,savedBefore);assert.equal(lab.stats().heard,before);
await click('bank-pause');await click('bank-resume');assert.equal(last().options.lang,'en-CA');last().error();assert.equal(last().options.voice,n);last().end();assert.notDeepEqual(JSON.parse(storage.get(bankKey)).levels.A1.cursor,savedBefore);await click('stop');
await click('mode:listen');assert.match(ui,/Listening checks stay French-only/);await click('hear');assert.equal(last().options.lang,undefined);assert.equal(last().options.voice,n);last().end();await click('listen-type:dictation');await click('hear');assert.equal(last().options.lang,undefined);last().end();
await click('mode:bank');change('cq-english-audio','off',false);await click('play:name:spoken');assert.equal(last().fr,name.styles.spoken);assert.equal(last().options.voice,n);
assert.ok(!JSON.stringify(lab.exportData()).includes('english-audio'));console.log('PASS: optional English-first Q&A and individual audio, correct role voices, no early checkpoint or progress, resume/reload, English failure fallback, French-only tests and independent stored preference.');
const {speakQuestionLine}=await import('../modules/question-audio.js');
let calls=[],valid=true,ends=0,errors=0;
const speak=(en='English')=>speakQuestionLine({say:(text,rate,end,error,options)=>calls.push({text,rate,end,error,options}),fr:'Bonjour',en,englishFirst:true,valid:()=>valid,onEnd:()=>ends++,onError:()=>errors++});
speak('');assert.equal(calls.at(-1).text,'Bonjour');calls.at(-1).end();assert.equal(ends,1);
speak();const pending=calls.at(-1);pending.error({error:'interrupted'});pending.end();assert.equal(calls.at(-1),pending);assert.equal(errors,1);
speak();valid=false;const staleEnglish=calls.at(-1);staleEnglish.end();staleEnglish.error({error:'language-unavailable'});assert.equal(calls.at(-1),staleEnglish);assert.equal(ends,1);
// A bilingual bank playlist retains the exact row-major order across pages.
storage.clear();install();await click('mode:bank');await click('display:answers');
change('cq-topic',topicName);change('cq-english-audio','on',true);
const bilingual=selected.flatMap(x=>QUESTION_STYLES.flatMap(([key])=>[[x.en,x.styles[key]],[questionDialogueReply(x,'A1').en,questionDialogueReply(x,'A1').fr]]));
await click('all');
for(let i=0;i<bilingual.length;i++){const [en,fr]=bilingual[i];assert.equal(last().fr,en);last().end();assert.equal(last().fr,fr);assert.equal(last().options.voice,i%2?m:n);last().end();if(i+1<bilingual.length)tick()}
assert.match(ui,/Finished — all selected questions played/);assert.match(ui,/Page 2 \/ 2/);assert.equal(timers.size,0);
for(const x of selected)assert.equal(lab.exportData().levels.A1[x.id].heard,1);
console.log('PASS: bilingual automatic page advance, all 3 styles and replies in order, one heard credit per intent.');

// V17.13.4: common and mode-specific controls live in a single panel before
// content; switching workspaces never duplicates IDs or hides per-item actions.
storage.clear();install();
const splitControls=()=>{
 const html=lab.view(),parts=html.split('<div class="cq-content">');
 assert.equal(parts.length,2);assert.equal((html.match(/id="cq-controls"/g)||[]).length,1);
 assert.match(parts[0],/id="cq-english-audio"/);assert.doesNotMatch(parts[1],/id="cq-english-audio"/);
 return parts;
};
for(const [mode,controls] of [
 ['bank',['id="cq-topic"','id="cq-search"','id="cq-player-style"','id="cq-player-auto-next"','data-cq="display:answers"','data-cq="bank-resume"']],
 ['continuous',['id="qa-topic"','id="qa-position"','id="qa-repeat"','id="qa-speed"','id="qa-background"','data-cq="qa-play"']],
 ['listen',['id="cq-topic"','data-cq="listen-type:dictation"','data-cq="next"']],
 ['conversation',['id="cq-topic"','data-cq="next"','data-cq="english"']]
]){
 await click('mode:'+mode);const [top,body]=splitControls();
 for(const name of controls){assert.ok(top.includes(name),mode+': '+name);assert.ok(!body.includes(name),mode+': duplicate '+name)}
 if(mode==='listen')assert.ok(body.includes('data-cq="hear"'));
 if(mode==='conversation'){assert.ok(body.includes('data-cq="record"'));assert.ok(!body.includes('cq-reveal'))}
}
await click('mode:formation');
for(const h of events.click)await h({target:{closest:s=>s==='[data-qf]'?{dataset:{qf:'tab:builder'}}:null}});
const [formationTop,formationBody]=splitControls();
for(const id of ['qf-action','qf-style','qf-tense','qf-compare-verb','qf-compare-type']){
 assert.ok(formationTop.includes('id="'+id+'"'));assert.ok(!formationBody.includes('id="'+id+'"'));
}
assert.ok(formationBody.includes('qf-matrix'));
await click('mode:bank');await click('display:answers');change('cq-topic','Places & directions');
let [top,body]=splitControls();assert.match(top,/Page 1 \/ 2/);assert.match(body,/Back to question controls/);
await click('next-page');[top,body]=splitControls();assert.match(top,/Page 2 \/ 2/);
assert.match(top,/data-cq="dialogue-play:qa"/);assert.doesNotMatch(body,/data-cq="dialogue-play:qa"/);
console.log('PASS: single contextual question toolbar across modes, formation filters, page navigation and retained independent learning controls.');
