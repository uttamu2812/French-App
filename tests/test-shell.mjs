import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../Parlons_Claude_Artifact.html',import.meta.url),'utf8');
const payload={};for(const m of html.matchAll(/<script type="application\/json" id="(bundle-[^"]+)">([\s\S]*?)<\/script>/g))payload[m[1]]=m[2];
const source=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const events={},els={},storage={};
function el(key=''){if(els[key])return els[key];const classes=new Set();const obj={innerHTML:'',textContent:payload[key]||'',dataset:{},style:{},classList:{add(...a){for(const c of a)classes.add(c)},remove(...a){for(const c of a)classes.delete(c)},toggle(c,force){const on=force===undefined?!classes.has(c):force;if(on)classes.add(c);else classes.delete(c);return on},contains(c){return classes.has(c)}},addEventListener(){},setAttribute(){},removeAttribute(){},append(){},appendChild(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},blur(){},focus(){},contentWindow:{postMessage(){}}};return els[key]=obj}
const mobileButtons=['learn','practice'].map(category=>{const b=el('mobile-'+category);b.dataset.category=category;return b});
const doc={querySelector:s=>s.startsWith('#')?el(s):null,querySelectorAll:s=>s==='#mobile-nav [data-category]'||s==='#mobile-nav button'?mobileButtons:[],getElementById:s=>el(s),createElement:t=>el('created-'+t),body:el('body'),documentElement:el('html'),addEventListener:(n,f)=>(events[n]??=[]).push(f)};
const errors=[];const ctx={document:doc,localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v,removeItem:k=>delete storage[k]},navigator:{},location:{protocol:'file:',origin:'null'},MutationObserver:class{observe(){}},console:{...console,error:(...x)=>errors.push(x)},setTimeout,clearTimeout,URL,Blob,AbortController,matchMedia:()=>({matches:false}),addEventListener(){},innerWidth:1440,window:null};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(source,ctx,{filename:'artifact.js'});await new Promise(r=>setTimeout(r,100));
assert.equal(errors.length,0,JSON.stringify(errors.map(x=>x.map(String))));assert.match(el('#app').innerHTML,/Your next 30 minutes/);
const action=a=>{const target={closest:sel=>sel==='[data-a]'?{dataset:{a}}:null};for(const fn of events.click||[])fn({target})};
for(const level of ['A0','A1','A2','B1']){action('pathlevel:'+level);assert.match(el('#app').innerHTML,new RegExp('<b>'+level+'</b>'));for(const tab of ['learn','vocab','basic','foundations','sentences','questions','reading','pronunciation','workbook','chat','partner','adaptive','weak','prog','readiness','today']){action('tab:'+tab);const h=el('#app').innerHTML;assert.ok(h.length>300,level+' '+tab);assert.doesNotMatch(h,/App could not start/);assert.equal((h.match(/data-a="pathlevel:/g)||[]).length,tab==="basic"?0:4,level+' '+tab);assert.doesNotMatch(el('#desktop-nav').innerHTML,/data-a="pathlevel:/);assert.doesNotMatch(h,/data-a="(?:learnlv|mslv|vlv|lvl):|data-mf="(?:level|ql)"|data-sl-field="(?:level|qrlevel)"|id="(?:vp-level|adaptive-level)"/);if(tab==='partner'){assert.match(h,new RegExp('<strong>'+level+'</strong>'));assert.doesNotMatch(h,/id="vp-level"/)}if(tab==='basic'){assert.match(h,/Listen &amp; repeat/);assert.match(h,/Shared essentials/);assert.match(h,/Simple conversations/)}if(tab==='prog')assert.match(h,/Basics · shared progress/);if(tab==='questions'){assert.match(h,/160 everyday intents/);assert.doesNotMatch(h,/Sentence recall practice|Lesson bank/)}if(tab==='reading')assert.match(h,/Play full text/);if(tab==='readiness')assert.match(h,new RegExp(level+' readiness check'));if(tab==='learn'){assert.match(h,/data-a="open:/);assert.match(h,/academy-roadmap-grid/);assert.match(h,/academy-toolbar/);assert.equal(doc.body.classList.contains('lesson-workspace'),true);assert.equal(el('#coach').hidden,true)}else assert.equal(doc.body.classList.contains('lesson-workspace'),false);}console.log('Rendered all 16 views:',level)}
action('qrpractice');assert.match(el('#app').innerHTML,/Sentence recall practice/);assert.match(el('#app').innerHTML,/Sentence Mastery Lab/);
const moduleAction=(selector,key,value)=>{const target={closest:sel=>sel===selector?{dataset:{[key]:value}}:null};for(const fn of events.click||[])fn({target})};
// Basics is a shared library, not level evidence. Its selector is hidden only here.
action('tab:basic');const pathBefore=storage['parlons-level-path-v1'];
moduleAction('[data-basic]','basic','ready');
assert.equal(storage['parlons-level-path-v1'],pathBefore);
assert.match(el('#app').innerHTML,/1\/1291/);
action('tab:today');action('pathlevel:A0');action('tab:basic');assert.match(el('#app').innerHTML,/1\/1291/);
assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,0);
action('tab:today');action('pathlevel:B1');
action('tab:questions');moduleAction('[data-cq]','cq','mode:formation');assert.match(el('#app').innerHTML,/Question Formation Lab/);moduleAction('[data-qf]','qf','tab:builder');assert.match(el('#app').innerHTML,/Compare six tenses/);assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,4);
action('tab:sentences');moduleAction('[data-sl]','sl','mode:Lesson drills');assert.match(el('#app').innerHTML,/Lesson drills/);assert.doesNotMatch(el('#app').innerHTML,/data-mf="ql"/);
assert.equal(JSON.parse(storage['parlons-level-path-v1']).selected,'B1');console.log('PASS: embedded artifact startup and 64 level/module navigation renders in DOM stub.');
const academyLessons=JSON.parse(payload['bundle-content']).lessons;
for(const level of ['A0','A1','A2','B1']){
 action('pathlevel:'+level);action('tab:learn');
 for(const [i,u] of academyLessons.entries()){
  if(u.level!==level)continue;
  action('open:'+i);let h=el('#app').innerHTML;assert.match(h,/Learning objective/);assert.match(h,/academy-stages/);assert.match(h,/academy-rule-grid/);assert.match(h,/<details class="academy-roadmap"><summary>/);assert.doesNotMatch(h,/<main|<aside|<nav\b|Class notes & reference tables/);
  action('mode:examples');h=el('#app').innerHTML;assert.match(h,/French &amp; English examples/);assert.match(h,/academy-example-grid/);assert.match(h,/audio-slow/);
  action('mode:lessoncheck');assert.match(el('#app').innerHTML,/Rule & meaning practice|Original quiz/);
  action('mode:lessonassessment');assert.match(el('#app').innerHTML,/Lesson assessment|Original quiz/);
  action('mode:reference');assert.match(el('#app').innerHTML,/Original class notes|No imported notes/);assert.equal((el('#app').innerHTML.match(/data-a="pathlevel:/g)||[]).length,4);
  action('back');
 }
}
action('pathlevel:A1');action('tab:learn');action('open:10');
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
assert.equal((nav.match(/data-a="tab:[^"]+"/g)||[]).length,12);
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
assert.doesNotMatch(el('#mobile-more').innerHTML,/tab:chat|tab:prog|tab:learn/);
el('mobile-practice').onclick();
assert.equal(el('#mobile-more').hidden,true);
el('mobile-learn').onclick();
assert.equal((el('#mobile-more').innerHTML.match(/data-a="tab:[^"]+"/g)||[]).length,4);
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
