import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../Parlons_Claude_Artifact.html',import.meta.url),'utf8');
const payload={};for(const m of html.matchAll(/<script type="application\/json" id="(bundle-[^"]+)">([\s\S]*?)<\/script>/g))payload[m[1]]=m[2];
const source=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
const events={},els={},storage={};
function el(key=''){if(els[key])return els[key];const obj={innerHTML:'',textContent:payload[key]||'',dataset:{},style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},setAttribute(){},append(){},appendChild(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},blur(){},focus(){},contentWindow:{postMessage(){}}};return els[key]=obj}
const doc={querySelector:s=>s.startsWith('#')?el(s):null,querySelectorAll:()=>[],getElementById:s=>el(s),createElement:t=>el('created-'+t),body:el('body'),documentElement:el('html'),addEventListener:(n,f)=>(events[n]??=[]).push(f)};
const errors=[];const ctx={document:doc,localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v,removeItem:k=>delete storage[k]},navigator:{},location:{protocol:'file:',origin:'null'},MutationObserver:class{observe(){}},console:{...console,error:(...x)=>errors.push(x)},setTimeout,clearTimeout,URL,Blob,AbortController,matchMedia:()=>({matches:false}),addEventListener(){},innerWidth:1440,window:null};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(source,ctx,{filename:'artifact.js'});await new Promise(r=>setTimeout(r,100));
assert.equal(errors.length,0,JSON.stringify(errors.map(x=>x.map(String))));assert.match(el('#app').innerHTML,/Your next 30 minutes/);
const action=a=>{const target={closest:sel=>sel==='[data-a]'?{dataset:{a}}:null};for(const fn of events.click||[])fn({target})};
for(const level of ['A0','A1','A2','B1']){action('pathlevel:'+level);assert.match(el('#app').innerHTML,new RegExp('<b>'+level+'</b>'));for(const tab of ['learn','vocab','basic','foundations','sentences','questions','reading','pronunciation','workbook','chat','partner','adaptive','weak','prog','readiness','today']){action('tab:'+tab);const h=el('#app').innerHTML;assert.ok(h.length>300,level+' '+tab);assert.doesNotMatch(h,/App could not start/);if(tab==='partner')assert.match(h,new RegExp('value="'+level+'" selected'));if(tab==='basic')assert.match(h,/Listen &amp; repeat/);if(tab==='reading')assert.match(h,/Play full text/);if(tab==='readiness')assert.match(h,new RegExp(level+' readiness check'));if(tab==='learn')assert.match(h,new RegExp('data-a="open:'));}console.log('Rendered all 16 views:',level)}
assert.equal(JSON.parse(storage['parlons-level-path-v1']).selected,'B1');console.log('PASS: embedded artifact startup and 64 level/module navigation renders in DOM stub.');
