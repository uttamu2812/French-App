import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../Parlons_Claude_Artifact.html',import.meta.url),'utf8');
const payload={};for(const m of html.matchAll(/<script type="application\/json" id="(bundle-[^"]+)">([\s\S]*?)<\/script>/g))payload[m[1]]=m[2];
const source=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const events={},els={},storage={};
function el(key=''){if(els[key])return els[key];const classes=new Set();const obj={innerHTML:'',textContent:payload[key]||'',dataset:{},style:{},classList:{add(...a){for(const c of a)classes.add(c)},remove(...a){for(const c of a)classes.delete(c)},toggle(c,force){const on=force===undefined?!classes.has(c):force;if(on)classes.add(c);else classes.delete(c);return on},contains(c){return classes.has(c)}},addEventListener(){},setAttribute(){},append(){},appendChild(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},blur(){},focus(){},contentWindow:{postMessage(){}}};return els[key]=obj}
const doc={querySelector:s=>s.startsWith('#')?el(s):null,querySelectorAll:()=>[],getElementById:s=>el(s),createElement:t=>el('created-'+t),body:el('body'),documentElement:el('html'),addEventListener:(n,f)=>(events[n]??=[]).push(f)};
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
assert.match(el('#app').innerHTML,/1\/347/);
action('tab:today');action('pathlevel:A0');action('tab:basic');assert.match(el('#app').innerHTML,/1\/347/);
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
