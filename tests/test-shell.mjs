import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {QUICK_GUIDE} from '../modules/quick-guide.js';
const html=fs.readFileSync(new URL('../Parlons_Claude_Artifact.html',import.meta.url),'utf8');
const payload={};for(const m of html.matchAll(/<script type="application\/json" id="(bundle-[^"]+)">([\s\S]*?)<\/script>/g))payload[m[1]]=m[2];
const source=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const events={},els={},storage={};
function el(key=''){if(els[key])return els[key];const classes=new Set();const obj={innerHTML:'',textContent:payload[key]||'',dataset:{},style:{},classList:{add(...a){for(const c of a)classes.add(c)},remove(...a){for(const c of a)classes.delete(c)},toggle(c,force){const on=force===undefined?!classes.has(c):force;if(on)classes.add(c);else classes.delete(c);return on},contains(c){return classes.has(c)}},addEventListener(){},setAttribute(){},removeAttribute(){},append(){},appendChild(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},blur(){},focus(){},contentWindow:{postMessage(){}}};return els[key]=obj}
const mobileButtons=['learn','practice'].map(category=>{const b=el('mobile-'+category);b.dataset.category=category;return b});
const doc={querySelector:s=>s.startsWith('#')?el(s):null,querySelectorAll:s=>s==='#mobile-nav [data-category]'||s==='#mobile-nav button'?mobileButtons:[],getElementById:s=>el(s),createElement:t=>el('created-'+t),body:el('body'),documentElement:el('html'),addEventListener:(n,f)=>(events[n]??=[]).push(f)};
const errors=[];const ctx={document:doc,localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v,removeItem:k=>delete storage[k]},navigator:{},location:{protocol:'file:',origin:'null'},MutationObserver:class{observe(){}},console:{...console,error:(...x)=>errors.push(x)},setTimeout,clearTimeout,URL,Blob,AbortController,matchMedia:()=>({matches:false}),addEventListener(){},innerWidth:1440,window:null};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(source.replace('const idbOpen=','globalThis.__vocabBackupTest={data:fsData,parse:fsParse,valid:x=>mastery.validBackup(x)};\nconst idbOpen='),ctx,{filename:'artifact.js'});await new Promise(r=>setTimeout(r,100));
assert.equal(errors.length,0,JSON.stringify(errors.map(x=>x.map(String))));assert.match(el('#app').innerHTML,/Your next 30 minutes/);
const action=a=>{const target={closest:sel=>sel==='[data-a]'?{dataset:{a}}:null};for(const fn of events.click||[])fn({target})};
for(const level of ['A0','A1','A2','B1']){action('pathlevel:'+level);assert.match(el('#app').innerHTML,new RegExp('<b>'+level+'</b>'));for(const tab of ['learn','quick-guide','vocab','basic','foundations','sentences','questions','reading','exam','pronunciation','workbook','chat','partner','adaptive','weak','prog','readiness','today']){action('tab:'+tab);const h=el('#app').innerHTML;assert.ok(h.length>300,level+' '+tab);assert.doesNotMatch(h,/App could not start/);assert.equal((h.match(/data-a="pathlevel:/g)||[]).length,["basic","learn","quick-guide","vocab","exam"].includes(tab)?0:4,level+' '+tab);assert.doesNotMatch(el('#desktop-nav').innerHTML,/data-a="pathlevel:/);assert.doesNotMatch(h,/data-a="(?:learnlv|mslv|vlv|lvl):|data-mf="ql"|data-sl-field="(?:level|qrlevel)"|id="(?:vp-level|adaptive-level)"/);if(tab==='partner'){assert.match(h,new RegExp('<strong>'+level+'</strong>'));assert.doesNotMatch(h,/id="vp-level"/)}if(tab==='basic'){assert.match(h,/Listen &amp; repeat/);assert.match(h,/Shared essentials/);assert.match(h,/Simple conversations/)}if(tab==='prog')assert.match(h,/Basics · shared progress/);if(tab==='questions'){assert.match(h,/500 everyday intents/);assert.doesNotMatch(h,/Sentence recall practice|Lesson bank/)}if(tab==='reading')assert.match(h,/Play full text/);if(tab==='exam'){assert.match(h,/TCF Canada · Speaking · Task 1/);assert.equal((h.match(/data-exam-draft=/g)||[]).length,6);}if(tab==='readiness')assert.match(h,new RegExp(level+' readiness check'));if(tab==='learn'){assert.match(h,/data-a="open:/);assert.match(h,/academy-roadmap-grid/);assert.match(h,/Full learning roadmap/);assert.equal((h.match(/data-a="open:/g)||[]).length,78);assert.equal((h.match(/data-academy-level=/g)||[]).length,4);assert.equal(doc.body.classList.contains('lesson-workspace'),true);assert.equal(el('#coach').hidden,true)}else assert.equal(doc.body.classList.contains('lesson-workspace'),false);}console.log('Rendered all 17 views:',level)}
action('qrpractice');assert.match(el('#app').innerHTML,/Sentence recall practice/);assert.match(el('#app').innerHTML,/Sentence Mastery Lab/);
const moduleAction=(selector,key,value)=>{const target={closest:sel=>sel===selector?{dataset:{[key]:value}}:null};for(const fn of events.click||[])fn({target})};
// Quick Guide is a shared route; each topic uses the existing French audio adapter.
action('tab:quick-guide');assert.match(el('#app').innerHTML,/Regular verbs · present tense/);
for(const topic of ['articles','preposition-choice','pronouns','prepositions','questions','adjectives','sentence','connectors','verbs']){
 action('qgtopic:'+topic);assert.match(el('#app').innerHTML,new RegExp('data-a="qgtopic:'+topic+'" class="active" aria-pressed="true"'));assert.doesNotMatch(el('#app').innerHTML,/data-a="pathlevel:/);
}
assert.match(el('#desktop-nav').innerHTML,/data-a="tab:quick-guide" aria-current="page"/);
// Every guide shortcut follows its actual action, not a generic route. Check at both ends of the level path.
const guideLessons=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url))).lessons;
const learnedStateKeys=()=>Object.fromEntries(Object.entries(storage).filter(([k])=>/parlons-(foundations|question-formation|sentence-lab|daily-sentences)/.test(k)));
const guideProgress=JSON.stringify(learnedStateKeys());
for(const level of ['A0','B1']){
 action('pathlevel:'+level);
 for(const topic of QUICK_GUIDE)for(const [route] of topic.links){
  action('tab:quick-guide');action('qgtopic:'+topic.id);
  assert.ok(el('#app').innerHTML.includes('data-a="'+route+'"'));
  action(route);
  const h=el('#app').innerHTML,[kind,id]=route.split(':');
  if(kind==='qglesson'){
   const dest=guideLessons.find(l=>l.id===id);assert.ok(dest);
   assert.ok(h.includes('<h1>'+dest.title.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</h1>'),route);
   assert.match(h,/class="academy-layout"/);
   assert.equal(Number(storage['parlons-resume-v143']),guideLessons.indexOf(dest));
   assert.match(el('#desktop-nav').innerHTML,/data-a="tab:learn" aria-current="page"/);
  }else if(id==='questions'){
   assert.match(h,/Question Formation Lab/);assert.match(h,/data-qf="tab:practice" class="on" aria-pressed="true"/);
   assert.match(h,/class="card qf-practice"/);assert.match(h,new RegExp('<b>'+level+'</b>'));
  }else if(id==='sentences'){
   assert.match(h,/Sentence Mastery Lab/);assert.match(h,/class="on" data-sl="mode:Build"/);assert.match(h,/Choose words below/);
   assert.match(h,new RegExp('<b>'+level+'</b>'));
  }else{
   const cat=id==='question-words'?'questions':id;
   assert.match(h,/Foundations Mastery/);assert.match(h,new RegExp('aria-pressed="true" data-fd="cat:'+cat+'"'));
   assert.match(h,/aria-pressed="true" data-fd="practice"/);
   assert.match(h,new RegExp('<b>'+level+'</b>'));
   assert.doesNotMatch(h,/No items match|No prompts match/);
  }
 }
}
assert.equal(JSON.stringify(learnedStateKeys()),guideProgress,'Reference shortcuts do not record exercise attempts');
console.log('PASS: all 44 Quick Guide lesson/practice shortcuts at A0 and B1, scoped practice, active routes and unchanged exercise progress.');

// V17.7: pronunciation contrast controls speak the selected word at normal/slow fr-CA.
const spokenContrast=[];
ctx.SpeechSynthesisUtterance=class {constructor(t){this.text=t}};
ctx.speechSynthesis={cancel(){},getVoices:()=>[{lang:'fr-CA',name:'Mock Canadian French'}],speak:u=>spokenContrast.push(u)};
action('tab:quick-guide');action('qgtopic:articles');action('noteaudio:'+encodeURIComponent('le livre'));assert.equal(spokenContrast.at(-1).text,'le livre');assert.equal(spokenContrast.at(-1).lang,'fr-CA');spokenContrast.length=0;
action('tab:pronunciation');moduleAction('[data-sn]','sn','sec:vowels');
const ouTile=el('#app').innerHTML.match(/data-sn="t:(\d+)" aria-label="ou, as in /);
assert.ok(ouTile);moduleAction('[data-sn]','sn','t:'+ouTile[1]);
const normal=el('#app').innerHTML.match(/data-sn="ex:0" aria-label="Play ([^"]+)"/);
assert.ok(normal);assert.match(el('#app').innerHTML,/data-sn="exslow:0"/);
moduleAction('[data-sn]','sn','ex:0');moduleAction('[data-sn]','sn','exslow:0');
assert.equal(spokenContrast.length,2);assert.equal(spokenContrast[0].text,normal[1]);assert.equal(spokenContrast[1].text,normal[1]);assert.equal(spokenContrast[0].lang,'fr-CA');assert.equal(spokenContrast[1].rate,.55);assert.ok(spokenContrast[0].rate>spokenContrast[1].rate);
// Speaker previews traverse the actual shared synth adapter in the standalone.
const qVoice={name:'Nicolas',voiceURI:'q-ca',lang:'fr-CA'},aVoice={name:'Antoine (Natural)',voiceURI:'a-ca',lang:'fr-CA'};
ctx.speechSynthesis.getVoices=()=>[qVoice,aVoice];
action('tab:questions');moduleAction('[data-cq]','cq','mode:continuous');
assert.match(el('#app').innerHTML,/Natural-quality male answer voice selected/);assert.doesNotMatch(el('#app').innerHTML,/qa-voice-(?:question|answer)|qa-swap/);
moduleAction('[data-cq]','cq','qa-preview:question');moduleAction('[data-cq]','cq','qa-preview:answer');
assert.equal(spokenContrast.at(-2).voice,qVoice);assert.equal(spokenContrast.at(-1).voice,aVoice);
assert.equal(spokenContrast.at(-2).lang,'fr-CA');assert.equal(spokenContrast.at(-1).lang,'fr-CA');
moduleAction('[data-cq]','cq','qa-stop');
delete ctx.speechSynthesis;delete ctx.SpeechSynthesisUtterance;
console.log('PASS: expanded sound contrast normal/slow audio dispatch, same French word, fr-CA voice request.');
// Basics is a shared library, not level evidence. Lessons also have no selector.
action('tab:basic');const pathBefore=storage['parlons-level-path-v1'];
moduleAction('[data-basic]','basic','ready');
assert.equal(storage['parlons-level-path-v1'],pathBefore);
assert.match(el('#app').innerHTML,/1\/1467/);
action('tab:today');action('pathlevel:A0');action('tab:basic');assert.match(el('#app').innerHTML,/1\/1467/);
assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,0);
action('tab:today');action('pathlevel:B1');
action('tab:chat');assert.match(el('#app').innerHTML,/<h1>Camille AI<\/h1>/);
assert.equal((el('#desktop-nav').innerHTML.match(/data-a="tab:chat"/g)||[]).length,1);
action('camille:questions');assert.match(el('#app').innerHTML,/1500 question forms/);assert.match(el('#app').innerHTML,/Camille asks · I answer/);assert.match(el('#app').innerHTML,/I ask Camille/);
assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,4);
action('camille:pronunciation');assert.match(el('#app').innerHTML,/Listen, repeat &amp; compare|Listen, repeat & compare/);assert.match(el('#app').innerHTML,/Optional advanced pronunciation assessment/);
action('camille:conversation');assert.match(el('#app').innerHTML,/Choose a conversation/);
action('camille:learn');assert.match(el('#app').innerHTML,/Learn with Camille/);
action('tab:prog');assert.match(el('#app').innerHTML,/Camille · Topic question practice/);
action('tab:questions');assert.match(el('#app').innerHTML,/Practise with Camille AI/);
console.log('PASS: unified Camille shell, four modes, legacy aliases, exact question pool and level-scoped progress widget.');
action('tab:questions');moduleAction('[data-cq]','cq','mode:formation');assert.match(el('#app').innerHTML,/Question Formation Lab/);moduleAction('[data-qf]','qf','tab:builder');assert.match(el('#app').innerHTML,/Compare six tenses/);assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,4);
action('tab:sentences');moduleAction('[data-sl]','sl','mode:Lesson drills');assert.match(el('#app').innerHTML,/Lesson drills/);assert.doesNotMatch(el('#app').innerHTML,/data-mf="ql"/);
assert.equal(JSON.parse(storage['parlons-level-path-v1']).selected,'B1');console.log('PASS: embedded artifact startup and 68 level/module navigation renders in DOM stub.');
const academyLessons=JSON.parse(payload['bundle-content']).lessons;
for(const level of ['A0','A1','A2','B1']){
 action('tab:today');action('pathlevel:'+level);action('tab:learn');
 for(const [i,u] of academyLessons.entries()){
  if(u.level!==level)continue;
  action('open:'+i);let h=el('#app').innerHTML;assert.match(h,/Learning objective/);assert.match(h,/academy-stages/);assert.match(h,/academy-rule-grid/);assert.match(h,/<details class="academy-roadmap"><summary>/);assert.doesNotMatch(h,/<main|<aside|<nav\b|Class notes & reference tables/);
  action('mode:examples');h=el('#app').innerHTML;assert.match(h,/French &amp; English examples/);assert.match(h,/academy-example-grid/);assert.match(h,/audio-slow/);
  action('mode:lessoncheck');assert.match(el('#app').innerHTML,/Rule & meaning practice|Original quiz/);
  action('mode:lessonassessment');assert.match(el('#app').innerHTML,/Lesson assessment|Original quiz/);
  action('mode:reference');assert.match(el('#app').innerHTML,/Original class notes|No imported notes/);assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,0);
  action('back');
 }
}
// A reference visit to B1 must not alter the user's A0 study level or misfile activity.
action('tab:today');action('pathlevel:A0');action('tab:learn');
const b1Index=academyLessons.findIndex(u=>u.level==='B1');
const levelState=()=>JSON.parse(storage['parlons-level-path-v1']);
const totalLearn=l=>Object.values(levelState().levels[l]?.activity||{}).reduce((a,d)=>a+d.learn,0);
const a0Before=totalLearn('A0'),b1Before=totalLearn('B1');
action('open:'+b1Index);assert.equal(levelState().selected,'A0');
assert.match(el('#app').innerHTML,/B1 · Lesson/);
action('mode:lessoncheck');action('academyanswer:0');
assert.equal(totalLearn('A0'),a0Before);assert.equal(totalLearn('B1'),b1Before+1);
action('mode:examples');action('back');action('resume143:all');
assert.match(el('#app').innerHTML,/B1 · Lesson/);assert.match(el('#app').innerHTML,/French &amp; English examples/);
action('tab:vocab');assert.match(el('#app').innerHTML,/Shared vocabulary/);assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,0);assert.equal(levelState().selected,'A0');
action('tab:today');action('resume143');assert.match(el('#app').innerHTML,/A0 · Lesson/);
action('tab:today');action('pathlevel:A1');action('tab:learn');action('open:10');
assert.equal(el('#coach').hidden,true);el('#shell-coach').onclick();assert.equal(el('#coach').hidden,false);assert.equal(doc.body.classList.contains('lesson-workspace'),true);assert.match(el('#coach').innerHTML,/Explain simply/);
el('#shell-coach').onclick();assert.equal(el('#coach').hidden,true);
assert.match(el('#app').innerHTML,/Article comparison/);action('mode:lessonassessment');assert.match(el('#app').innerHTML,/Question 1\//);action('academyanswer:0');assert.match(el('#app').innerHTML,/role="status"/);action('academynext');assert.match(el('#app').innerHTML,/Question 2\//);
action('mode:examples');action('tab:today');action('resume143');assert.match(el('#app').innerHTML,/French &amp; English examples/);console.log('PASS: all 78 lessons × 5 stages in standalone artifact, bilingual audio, article comparison, actual assessment handler and resume.');

// V17.3: unique navigation destinations; hidden legacy aliases remain callable.
action('tab:today');
assert.match(el('#app').innerHTML,/today-layout/);
assert.match(el('#app').innerHTML,/Due for revision/);
assert.match(el('#app').innerHTML,/data-a="resume143"/);
assert.match(el('#app').innerHTML,/data-a="qrpractice"/);
const nav=el('#desktop-nav').innerHTML;
assert.equal((nav.match(/data-a="tab:[^"]+"/g)||[]).length,14);
assert.doesNotMatch(nav,/data-a="tab:(partner|weak|wordbook|studio)"/);
assert.match(nav,/My Progress/);
assert.equal(el('#coach').hidden,true);
assert.equal(el('#shell-settings').hidden,true);
el('#shell-settings-toggle').onclick();
assert.equal(el('#shell-settings').hidden,false);
assert.match(el('#shell-settings-content').innerHTML,/id="spd"/);
assert.match(el('#shell-settings-content').innerHTML,/data-mf="font"/);
assert.doesNotMatch(el('#app').innerHTML,/id="spd"/);
el('#shell-coach').onclick();
assert.equal(el('#shell-settings').hidden,true);
assert.equal(el('#coach').hidden,false);
action('tab:partner');
assert.equal(el('#coach').hidden,true);
assert.match(el('#app').innerHTML,/aria-label="Camille AI mode"/);
assert.match(el('#desktop-nav').innerHTML,/data-a="tab:chat" aria-current="page"/);
action('tab:weak');
assert.match(el('#desktop-nav').innerHTML,/data-a="tab:prog" aria-current="page"/);
assert.match(el('#app').innerHTML,/Progress workspace/);
el('mobile-practice').onclick();
assert.equal(el('#mobile-more').hidden,false);
assert.equal((el('#mobile-more').innerHTML.match(/data-a="tab:[^"]+"/g)||[]).length,5);
assert.doesNotMatch(el('#mobile-more').innerHTML,/tab:exam/);
assert.match(nav,/<div class="nav-top-link"><button[^>]+data-a="tab:exam"/);
action('tab:exam');assert.match(el('#desktop-nav').innerHTML,/data-a="tab:exam" aria-current="page"/);
assert.match(el('#app').innerHTML,/exam-workbench-nav/);
assert.match(el('#app').innerHTML,/<progress aria-label="Questions self-rated" value="\d+" max="42"/);
el('mobile-practice').onclick();
assert.doesNotMatch(el('#mobile-more').innerHTML,/tab:chat|tab:prog|tab:learn/);
el('mobile-practice').onclick();
assert.equal(el('#mobile-more').hidden,true);
el('mobile-learn').onclick();
assert.equal((el('#mobile-more').innerHTML.match(/data-a="tab:[^"]+"/g)||[]).length,5);
action('tab:basic');
assert.equal(el('#mobile-more').hidden,true);
action('tab:vocab');
assert.match(el('#app').innerHTML,/vm-compact-word/);
assert.match(el('#app').innerHTML,/vm-word-details/);
assert.match(el('#app').innerHTML,/audio-slow/);
assert.match(el('#app').innerHTML,/Add to collection/);
action('tab:questions');
moduleAction('[data-cq]','cq','mode:daily');
assert.match(el('#app').innerHTML,/aria-label="Question practice modes"/);
moduleAction('[data-cq]','cq','mode:bank');
assert.match(el('#app').innerHTML,/Same meaning, different question styles/);
assert.doesNotMatch(el('#app').innerHTML,/aria-label="Question practice modes"/);
// Guided-first presentation and all reference paths remain accessible.
action('tab:basic');assert.match(el('#app').innerHTML,/basic-full-list/);assert.match(el('#app').innerHTML,/batch-play/);
action('tab:foundations');moduleAction('[data-fd]','fd','cat:verbs');moduleAction('[data-fd]','fd','practice');assert.match(el('#app').innerHTML,/Active recall/);
moduleAction('[data-fd]','fd','learn');assert.match(el('#app').innerHTML,/Compare verb tenses/);
action('tab:sentences');assert.match(el('#app').innerHTML,/sl-daily-modes/);assert.match(el('#app').innerHTML,/More sentence learning tools/);
moduleAction('[data-sl]','sl','mode:Generate');assert.match(el('#app').innerHTML,/Generate/);
action('tab:prog');assert.match(el('#app').innerHTML,/Progress workspace/);assert.match(el('#app').innerHTML,/Progress by learning module/);
action('tab:readiness');assert.match(el('#app').innerHTML,/Progress workspace/);
action('tab:partner');assert.match(el('#app').innerHTML,/Voice, translation &amp; recording options/);
action('tab:today');assert.match(el('#app').innerHTML,/today-independent/);
console.log('PASS: guided-first entry, reference modes, configurable Basics batch, single progress workspace, AI options, compact daily dashboard.');
console.log('PASS: unified desktop routes, AI mode aliases, scoped mobile groups, shared settings/coach mutual exclusion, vocabulary audio and details, grouped question modes.');
// V17.8: actual progress-file envelope includes the shared vocabulary store.
const vocabBackup=vm.runInContext('JSON.parse(__vocabBackupTest.data()).vocabulary',ctx);
assert.equal(vocabBackup.vocabLab.version,1);
assert.ok(Array.isArray(vocabBackup.favorites));
assert.equal(vm.runInContext('__vocabBackupTest.valid(JSON.parse(__vocabBackupTest.data()).vocabulary)',ctx),true);
assert.throws(()=>vm.runInContext('__vocabBackupTest.parse(JSON.stringify({...JSON.parse(__vocabBackupTest.data()),vocabulary:{bad:true}}))',ctx),/bad vocabulary backup/);
assert.equal(vm.runInContext('(()=>{const d=JSON.parse(__vocabBackupTest.data());delete d.vocabulary;return __vocabBackupTest.parse(JSON.stringify(d)).vocabulary})()',ctx),undefined);
console.log('PASS: vocabulary progress-file export, valid schema, invalid backup rejection and old-file compatibility.');

// V17.13: additive backup schema and real shell route, without storing personal drafts.
action('pathlevel:A0');action('tab:exam');assert.match(el('#app').innerHTML,/<b>B1<\/b> · TCF Canada exam preparation/);assert.doesNotMatch(el('#app').innerHTML,/data-a="pathlevel:/);assert.match(el('#app').innerHTML,/Full B1 introduction/);moduleAction('[data-exam]','exam','mode:practice');
assert.match(el('#app').innerHTML,/<h2>Most frequent<\/h2>/);assert.equal((el('#app').innerHTML.match(/data-question-id="tcf1-/g)||[]).length,12);
moduleAction('[data-exam]','exam','topic:all');assert.match(el('#app').innerHTML,/42 possible interview prompts/);
assert.equal((el('#app').innerHTML.match(/data-question-id="tcf1-/g)||[]).length,42);
assert.match(el('#app').innerHTML,/exam-topic-nav/);assert.doesNotMatch(el('#app').innerHTML,/id="exam-(topic|question)"/);
assert.doesNotMatch(el('#app').innerHTML,/Sample answer · adapt/);
moduleAction('[data-exam]','exam','rate:review');
assert.equal(JSON.parse(storage['parlons-exam-speaking-v1']).levels.B1.ratings['tcf1-identity-01'],'review');
const examBackup=vm.runInContext('JSON.parse(__vocabBackupTest.data()).examSpeaking',ctx);
assert.equal(examBackup.version,1);
assert.throws(()=>vm.runInContext('__vocabBackupTest.parse(JSON.stringify({...JSON.parse(__vocabBackupTest.data()),examSpeaking:{bad:true}}))',ctx),/bad Exam Prep backup/);
assert.equal(vm.runInContext('(()=>{const d=JSON.parse(__vocabBackupTest.data());delete d.examSpeaking;return __vocabBackupTest.parse(JSON.stringify(d)).examSpeaking})()',ctx),undefined);
action('tab:prog');assert.match(el('#app').innerHTML,/Exam Prep · Speaking · B1/);assert.match(el('#app').innerHTML,/<b>A0<\/b>/);
console.log('PASS: Exam Prep navigation, level progress, optional backward-compatible progress file.');
