import assert from 'node:assert/strict';
import fs from 'node:fs';
import {EXAM_SPEAKING_TOPICS as topics,EXAM_SPEAKING_QUESTIONS as qs,EXAM_TASK1_SECONDS,EXAM_FREQUENT_IDS as frequentIds,EXAM_INTRO_ORDER as introOrder} from '../modules/exam-speaking-data.js';
import {installExamSpeaking,validExamSpeakingBackup,validExamSpeakingProfile,examIntroSegments,EXAM_INTRO_PLAYBACK,selectIntroFrenchVoice} from '../modules/exam-speaking.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
const dictionary=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const content=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));
assert.equal(topics.length,6);assert.equal(qs.length,42);assert.equal(new Set(qs.map(x=>x.id)).size,42);
assert.equal(EXAM_TASK1_SECONDS,120);assert.equal(frequentIds.length,12);assert.equal(new Set(frequentIds).size,12);assert.ok(frequentIds.every(id=>qs.some(q=>q.id===id)));
for(const t of topics){assert.equal(qs.filter(q=>q.topic===t.id).length,7);assert.ok(t.template&&t.en&&t.example&&t.exampleEn)}
const readingData=JSON.parse(fs.readFileSync(new URL('../data/reading.json',import.meta.url)));
const original=readingData.passages.find(p=>p.id==='b1-my-intro');
assert.equal(original.level,'B1');
const fullScript=original.sentences.map(s=>s.fr).join(' ');
assert.deepEqual(introOrder,['identity','family','french','leisure','work','plans']);
const ordered=introOrder.map(id=>topics.find(t=>t.id===id));
assert.equal(ordered.map(t=>t.example).join(' '),fullScript);
assert.equal(ordered.map(t=>t.exampleEn).join(' '),original.sentences.map(s=>s.en).join(' '));
assert.deepEqual(ordered.flatMap(t=>t.introLines),original.sentences.map((_,i)=>i));
assert.ok(original.sentences.every(p=>typeof p.pronunciation==='string'&&p.pronunciation.length>20));
assert.ok(topics.every(t=>t.templatePronunciation&&t.introLines.map(i=>original.sentences[i].fr).join(' ')===t.example));
const parts=original.sentences.map(s=>s.fr),segments=examIntroSegments(parts);
assert.equal(segments.map(s=>s.fr).join(' '),fullScript);
assert.ok(segments.length>parts.length);assert.equal(segments.filter(s=>s.paragraphEnd).length,parts.length);
const basicCa={lang:'fr-CA',name:'Basic CA'},enhancedCa={lang:'fr_CA',name:'CA Natural'},enhancedFr={lang:'fr-FR',name:'FR Enhanced'},enVoice={lang:'en-CA',name:'English Natural'};
assert.equal(selectIntroFrenchVoice([enVoice,enhancedFr,basicCa,enhancedCa]),enhancedCa);
assert.equal(selectIntroFrenchVoice([enhancedFr,basicCa]),basicCa);
assert.equal(selectIntroFrenchVoice([enVoice,enhancedFr]),enhancedFr);
assert.equal(selectIntroFrenchVoice([enVoice]),null);
assert.ok(EXAM_INTRO_PLAYBACK.slow.rate<EXAM_INTRO_PLAYBACK.natural.rate);assert.ok(EXAM_INTRO_PLAYBACK.natural.paragraphGap>EXAM_INTRO_PLAYBACK.natural.sentenceGap);
for(const [id,patterns] of Object.entries({identity:[/date de naissance/,/\[âge\]/,/\[ville\]/],family:[/frères/,/marié depuis/,/enfant/,/j’habite/],french:[/Je parle/,/\[langue\]/],leisure:[/qualité/,/passionnée/,/temps libre/],work:[/diplôme/,/mois et année/,/expérience professionnelle/,/métier/],plans:[/J’apprends le français/,/Merci de m’avoir écouté/]}))for(const pattern of patterns)assert.match(topics.find(t=>t.id===id).template,pattern);

for(const fact of [/28 décembre 1989/,/trente-sept ans/,/neuf ans/,/huit ans/,/hindi/,/bengali/,/master en informatique/,/août 2012/,/quatorze ans/,/Kolkata/,/Toronto/,/deux frères/,/responsable/,/technologie/,/cuisiner et voyager/,/calme, organisée/])assert.match(fullScript,fact);
const models=qs.map(q=>q.reply).join(' ');
for(const fact of [/28 décembre 1989/,/trente-sept ans/,/neuf ans/,/huit ans/,/hindi/,/bengali/,/master en informatique/,/août 2012/,/quatorze ans/])assert.match(models,fact);

assert.match(topics[0].example,/Arjun/);
assert.doesNotMatch(topics.map(t=>t.example).join(' '),/Alex|Maroc|Ottawa/);
assert.doesNotMatch([fullScript,models,topics.map(t=>t.example).join(' ')].join(' '),/agriculteur|aquarium|jardinage|photograph|poissons|rizières|un frère et une sœur|Bengale-Occidental/i);
assert.ok(qs.find(q=>q.id==='tcf1-identity-04').sampleNote);
const resolver=makeDictionaryResolver(dictionary);
const words=new Set([...topics.flatMap(t=>[t.fr,t.introFr,t.template,t.example]),...qs.flatMap(x=>[x.fr,x.reply]),...original.sentences.map(s=>s.fr)].flatMap(s=>s.match(/[\p{L}\p{M}]+(?:[’'\-][\p{L}\p{M}]+)*/gu)||[]));
for(const w of words){const d=resolver(w);assert.ok(d?.item&&d.kind!=='english',w)}
assert.equal(content.vocabulary.filter(x=>x.id.startsWith('exam-v1713-')).length,8);
assert.equal(Object.values(dictionary).filter(x=>x.source==='V17.13 TCF Task 1 curated gloss').length,17);
let lv='A0',active=true,markup='',clock=1_000_000,callback=null,scheduledGap=0,storage={},listeners={},calls=[],aborts=0,deleted=[],recording=false,captureCb,localRecord=false,localCb,stamp=0,lab;
const doc={querySelector:()=>null,addEventListener:(n,f)=>(listeners[n]??=[]).push(f)};
const voice={supported:()=>true,active:()=>recording,start:x=>{captureCb=x;recording=true;x.state('Listening')},stop:()=>{recording=false;captureCb.result({text:'Je m’appelle Alex.',blob:new Blob(['voice'])})},abort:()=>{aborts++;recording=false}};
const recorder={supported:()=>true,active:()=>localRecord,start:x=>{localCb=x;localRecord=true;x.state('Recording')},stop:()=>{localRecord=false;localCb.result(new Blob(['voice-only']))},abort:()=>{localRecord=false;aborts++}};
const opts={esc:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),say:(fr,speed,end,error,options)=>calls.push({fr,speed,end,error,options}),render:()=>markup=lab.view(),toast:()=>{},getLevel:()=>lv,readingData,isActive:()=>active,storage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v,removeItem:k=>delete storage[k]},onSave:()=>stamp++,voiceCapture:voice,recorder,doc,env:{URL:{createObjectURL:()=> 'blob:exam-test',revokeObjectURL:u=>deleted.push(u)}},now:()=>clock,schedule:(fn,delay)=>(callback=fn,scheduledGap=delay,1),unschedule:()=>callback=null,ai:async prompt=>{assert.match(prompt,/B1 speaking practice/);assert.match(prompt,/not accent/);return 'Bien dit !'}};
lab=installExamSpeaking(opts);markup=lab.view();
const click=async value=>{for(const fn of listeners.click||[])await fn({target:{closest:s=>s==='[data-exam]'?{dataset:{exam:value}}:null}})};
const change=(id,value)=>{for(const fn of listeners.change||[])fn({target:{id,value}})};
const input=(id,value,dataset={})=>{for(const fn of listeners.input||[])fn({target:{id,value,dataset}})};
const finishIntro=(expected,config)=>{
 const start=calls.length-1;
 for(let i=0;i<expected.length;i++){
  assert.equal(calls.at(-1).fr,expected[i].fr);assert.equal(calls.at(-1).speed,config.rate);assert.equal(calls.at(-1).options.examIntroPlayback,true);
  calls.at(-1).end();
  if(i<expected.length-1){assert.ok(callback);assert.equal(scheduledGap,expected[i].paragraphEnd?config.paragraphGap:config.sentenceGap);const next=callback;callback=null;next();}
 }
 assert.equal(calls.length-start,expected.length);assert.equal(callback,null);
};
assert.match(markup,/TCF Canada · Speaking · Task 1 .*B1 practice/);assert.match(markup,/Full B1 introduction/);assert.ok(markup.includes(original.sentences[0].fr));
assert.equal((markup.match(/exam-pronunciation exam-pron-full/g)||[]).length,9);
assert.equal((markup.match(/exam-pronunciation exam-pron-template/g)||[]).length,6);
assert.equal((markup.match(/exam-pronunciation exam-pron-model/g)||[]).length,6);
await click('toggle-pron');assert.doesNotMatch(markup,/exam-pronunciation exam-pron-/);assert.match(markup,/Show pronunciation/);await click('toggle-en');await click('toggle-pron');assert.match(markup,/exam-pronunciation exam-pron-full/);assert.doesNotMatch(markup,/exam-script-en mut/);await click('toggle-en');
await click('play-original');assert.match(markup,/Natural · sentence 1 \/ /);finishIntro(segments,EXAM_INTRO_PLAYBACK.natural);
await click('slow-original');finishIntro(segments,EXAM_INTRO_PLAYBACK.slow);
await click('audio:full-4');assert.match(markup,/exam-intro-current" data-exam-intro-row="4"/);finishIntro(examIntroSegments([parts[4]]),EXAM_INTRO_PLAYBACK.natural);
await click('slow:intro-work');finishIntro(examIntroSegments([parts[5],parts[6]]),EXAM_INTRO_PLAYBACK.slow);
// Stopped, replaced or externally interrupted audio must never advance its old queue.
await click('play-original');calls.at(-1).end();const staleGap=callback;await click('stop-audio');const n=calls.length;assert.equal(callback,null);staleGap();assert.equal(calls.length,n);
await click('play-original');calls.at(-1).end();const externalGap=callback;lab.pauseForExternalAudio();assert.equal(callback,null);const n2=calls.length;externalGap();assert.equal(calls.length,n2);
await click('play-original');const staleEnd=calls.at(-1).end;await click('slow-original');staleEnd();assert.equal(callback,null);calls.at(-1).error();assert.equal(callback,null);
assert.equal((markup.match(/data-exam-draft=/g)||[]).length,6);
assert.match(markup,/Listening <small>Later/);assert.match(markup,/Reading <small>Later/);assert.match(markup,/Writing <small>Later/);
assert.deepEqual([...markup.matchAll(/data-exam-draft="([^"]+)"/g)].map(m=>m[1]),introOrder);
input('','Je m’appelle Alex.',{examDraft:'identity'});input('','Je travaille.',{examDraft:'work'});input('','J’ai deux frères.',{examDraft:'family'});await click('draft');assert.match(markup,/Je m’appelle Alex. J’ai deux frères. Je travaille./);await click('play-draft');finishIntro(examIntroSegments(['Je m’appelle Alex.','J’ai deux frères.','Je travaille.']),EXAM_INTRO_PLAYBACK.natural);
await click('play-examples');finishIntro(segments,EXAM_INTRO_PLAYBACK.natural);await click('stop-audio');
await click('intro-done');assert.equal(lab.stats().intros,1);assert.ok(!JSON.stringify(lab.exportData()).includes('Alex'));
await click('mode:practice');assert.match(markup,/<h2>Most frequent<\/h2>/);assert.match(markup,/not verified exam frequency/);
assert.deepEqual([...markup.matchAll(/data-question-id="([^"]+)"/g)].map(m=>m[1]),frequentIds);
assert.match(markup,/aria-label="Most frequent questions self-rated" value="0" max="12"/);
await click('topic:all');assert.match(markup,/42 possible interview prompts/);assert.doesNotMatch(markup,/Sample answer · adapt/);assert.equal((markup.match(/data-question-id="tcf1-/g)||[]).length,42);
await click('audio:bank-'+qs[0].id);assert.equal(calls.at(-1).fr,qs[0].fr);await click('slow:bank-'+qs[0].id);assert.equal(calls.at(-1).speed,.55);
assert.doesNotMatch(markup,/id="exam-(topic|question)"/);
assert.equal((markup.match(/class="exam-card-toggle" aria-expanded="true"/g)||[]).length,1);
await click('card:'+qs[0].id);assert.equal((markup.match(/class="exam-card-toggle" aria-expanded="true"/g)||[]).length,0);
await click('audio:bank-'+qs[1].id);assert.equal(calls.at(-1).fr,qs[1].fr);assert.match(markup,/data-exam="card:tcf1-identity-02" class="exam-card-toggle" aria-expanded="true"/);
await click('card:'+qs[0].id);
await click('reveal');assert.match(markup,/Sample answer · adapt it to your life/);await click('audio:reply');assert.equal(calls.at(-1).fr,qs[0].reply);await click('reveal');
await click('capture');assert.equal(recording,true);assert.equal(captureCb.locale,'fr-CA');assert.match(markup,/Stop speaking/);await click('capture');assert.match(markup,/blob:exam-test/);assert.match(markup,/Je m’appelle Alex/);await click('feedback');assert.match(markup,/Bien dit/);await click('rate:review');assert.equal(lab.stats().review,1);await click('delete');assert.ok(deleted.length);assert.doesNotMatch(markup,/blob:exam-test/);
await click('topic:frequent');assert.match(markup,/aria-label="Most frequent questions self-rated" value="1" max="12"/);assert.equal(lab.stats().practised,1);
assert.match(markup,/data-rating="review"/);
await click('review');assert.equal((markup.match(/data-question-id="tcf1-/g)||[]).length,1);await click('rate:confident');assert.equal(lab.stats().confident,1);assert.match(markup,/No questions to review/);await click('review');await click('topic:family');assert.equal((markup.match(/data-question-id="tcf1-/g)||[]).length,7);
await click('capture');recording=false;captureCb.result({text:'नमस्ते',blob:new Blob(['voice'])});assert.doesNotMatch(markup,/नमस्ते/);assert.match(markup,/non-French script/);assert.match(markup,/blob:exam-test/);change('exam-capture-mode','record');await click('capture');assert.equal(localRecord,true);await click('capture');assert.match(markup,/No transcript/);change('exam-capture-mode','auto');
await click('capture');const stale=captureCb;await click('card:'+qs.filter(q=>q.topic==='family')[2].id);assert.match(markup,/data-exam="card:tcf1-family-01" class="exam-card-toggle" aria-expanded="true"/); // ignore changes while recording
await click('mode:mock');assert.equal(recording,false);stale.result({text:'STALE',blob:new Blob(['x'])});assert.doesNotMatch(markup,/STALE/);
await click('mock-start');assert.match(markup,/02:00/);assert.doesNotMatch(markup,/Sample answer|Claude feedback|What is your name/);assert.equal(calls.at(-1).fr,qs[0].fr);
input('exam-answer','Je m’appelle Alex.');await click('mock-next');assert.match(markup,/Question 2 \/ 6/);assert.equal(calls.at(-1).fr,qs[7].fr);
clock+=120000;callback();assert.match(markup,/Time is up/);assert.match(markup,/Interview complete/);assert.equal(lab.stats().mocks,1);assert.match(markup,/My name is|What is your name/);assert.ok(!JSON.stringify(lab.exportData()).includes('Alex'));
await click('mock-start');assert.equal(calls.at(-1).fr,qs[1].fr);await click('mock-next');await click('mock-end');assert.equal(lab.stats().mocks,2);
await click('mock-start');active=false;lab.leave();assert.equal(callback,null);assert.equal(lab.stats().mocks,2);
active=true;lv='A2';assert.equal(lab.stats().practised,1);assert.equal(lab.stats().mocks,2);assert.equal(lab.stats('A0').mocks,0);assert.equal(lab.stats('A2').mocks,0);assert.match(lab.progress(),/Speaking · B1/);const legacy=lab.exportData();legacy.levels.A0={mocks:3,intros:1,ratings:{[qs[1].id]:'review'}};assert.ok(lab.importData(legacy));assert.equal(lab.stats().mocks,2);assert.equal(lab.stats('A0').mocks,3);
assert.ok(stamp>0&&aborts>0);const data=lab.exportData();assert.ok(validExamSpeakingBackup(data));assert.equal(validExamSpeakingBackup({version:1,levels:{A0:{mocks:0,intros:0,ratings:{unknown:'confident'}}}}),false);
assert.equal(lab.importData({bad:true}),false);assert.equal(lab.hasProgress(),true);
const restored=installExamSpeaking(opts);assert.equal(restored.stats('B1').confident,1);assert.equal(restored.stats('B1').mocks,2);assert.equal(restored.stats('A0').mocks,3);
console.log('PASS: six bilingual introduction themes, 42 unique bilingual model Q&A, '+words.size+' mapped French tokens, audio, draft preview, recording and transcript mocks, fallback, wrong-script and stale callbacks, answer concealment, self-ratings, review selection, deadline, mock rotation, fixed B1 practice and retained earlier level history and backup validation.');

// V17.13.2: synthetic local profile only. Never include actual learner information in repository tests.
const fixture={schemaVersion:1,kind:'parlons-exam-speaking-profile',introduction:Object.fromEntries(topics.map(t=>[t.id,{fr:'Bonjour. Je m’appelle Camélia.',en:'Hello. My name is Camélia.'}])),fullIntroduction:{fr:'Bonjour, je m’appelle Camélia. Je travaille à Lyon.',en:'Hello, my name is Camélia. I work in Lyon.'},answers:Object.fromEntries(qs.map((q,i)=>[q.id,{fr:'Ma réponse personnelle '+(i+1)+'.',en:'My personal answer '+(i+1)+'.',note:'Synthetic test only'}])),glossary:{exemplex:{fr:'Exemplex',en:'Fictional company name'}}};
assert.ok(validExamSpeakingProfile(fixture));
assert.equal(validExamSpeakingProfile({...fixture,glossary:{'bad!':{fr:'Test',en:'Test'}}}),false);
assert.equal(validExamSpeakingProfile({...fixture,answers:{}}),false);
assert.equal(validExamSpeakingProfile({...fixture,fullIntroduction:{fr:'नमस्ते',en:'Hello'}}),false);
assert.equal(validExamSpeakingProfile({...fixture,something:'extra'}),false);
assert.equal(validExamSpeakingProfile({...fixture,fullIntroduction:{fr:'x'.repeat(8001),en:'Hello'}}),false);
const profileFile=async (value)=>{const json=JSON.stringify(value);for(const f of listeners.change||[])await f({target:{id:'exam-profile-import',files:[{size:json.length,text:async()=>json}]}})};
await click('mode:intro');await profileFile(fixture);assert.match(markup,/Your B1 profile is active/);assert.match(markup,/Camélia/);assert.equal(JSON.parse(storage['parlons-exam-profile-v1']).profile.fullIntroduction.fr,fixture.fullIntroduction.fr);
assert.equal(lab.privateGloss('exemplex').en,'Fictional company name');active=false;assert.equal(lab.privateGloss('exemplex'),null);active=true;
assert.deepEqual([...markup.matchAll(/data-exam-draft="([^"]+)"/g)].map(m=>m[1]),topics.map(t=>t.id));assert.doesNotMatch(markup,/exam-pronunciation exam-pron-(full|model)/);assert.match(markup,/exam-pronunciation exam-pron-template/);await click('audio:intro-identity');finishIntro(examIntroSegments([fixture.introduction.identity.fr]),EXAM_INTRO_PLAYBACK.natural);await click('play-original');finishIntro(examIntroSegments([fixture.fullIntroduction.fr]),EXAM_INTRO_PLAYBACK.natural);
await click('mode:practice');await click('topic:frequent');await click('reveal');assert.match(markup,/Ma réponse personnelle 1\./);await click('topic:all');assert.doesNotMatch(markup,/Ma réponse personnelle/);await click('reveal');assert.match(markup,/My model answer/);assert.match(markup,/Ma réponse personnelle 1\./);assert.match(markup,/1 \/ 42/);await click('audio:reply');assert.equal(calls.at(-1).fr,fixture.answers[qs[0].id].fr);
await click('card:'+qs[5].id);assert.match(markup,/6 \/ 42/);assert.match(markup,/data-exam="card:tcf1-identity-06" class="exam-card-toggle" aria-expanded="true"/);assert.doesNotMatch(markup,/Ma réponse personnelle/);await click('reveal');assert.match(markup,/Ma réponse personnelle 6\./);await click('slow:reply');assert.equal(calls.at(-1).fr,fixture.answers[qs[5].id].fr);
for(let i=0;i<qs.length;i++){await click('card:'+qs[i].id);assert.doesNotMatch(markup,/Ma réponse personnelle/);await click('reveal');assert.ok(markup.includes(fixture.answers[qs[i].id].fr));await click('audio:reply');assert.equal(calls.at(-1).fr,fixture.answers[qs[i].id].fr)}
await click('mode:mock');await click('mock-start');assert.doesNotMatch(markup,/Ma réponse personnelle|Personal practice profile/);await click('mock-end');assert.match(markup,/Ma réponse personnelle/);
assert.doesNotMatch(JSON.stringify(lab.exportData()),/Camélia|Ma réponse personnelle|exemplex/);
await click('mode:intro');await profileFile({...fixture,answers:{}});assert.match(markup,/Invalid profile/);assert.match(markup,/Camélia/);
await click('profile-toggle');assert.match(markup,/Standard sample/);assert.doesNotMatch(markup,/Camélia/);assert.equal(lab.privateGloss('exemplex'),null);await click('profile-toggle');assert.match(markup,/Camélia/);
const personalRestored=installExamSpeaking({...opts,doc:{querySelector:()=>null,addEventListener:()=>{}}});assert.match(personalRestored.view(),/Camélia/);
await click('profile-remove');assert.equal(storage['parlons-exam-profile-v1'],undefined);assert.equal(lab.privateGloss('exemplex'),null);assert.doesNotMatch(markup,/Camélia/);
assert.ok(lab.stats().mocks>=2);assert.equal(lab.stats('A0').mocks,3);
console.log('PASS: private profile schema, local import and reload, 42 customized hidden answers, selected question tracking, normal/slow audio, timed review, sample toggle, invalid import, remove, and transcript-free progress backup.');
