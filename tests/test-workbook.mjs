import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const html=readFileSync('saison-practice.html','utf8');
const source=html.match(/<script>(const units=[\s\S]*?const extra=[\s\S]*?;)<\/script>/)[1];
const ctx=vm.createContext({});
vm.runInContext(source+';globalThis.inventory={units,data,extra};',ctx);
const {units,data,extra}=JSON.parse(JSON.stringify(ctx.inventory));
const models=JSON.parse(html.match(/id="workbook-models">([\s\S]*?)<\/script>/)[1]);
assert.equal(units.length,10);assert.equal(data.length,17);assert.equal(extra.length,69);
const inventory=JSON.stringify({units,data,extra});
assert.equal(createHash('sha256').update(inventory).digest('hex'),'f2cbe09fb25fa617d5d5df9e59c26e5b36b904ee5ba25df20edf0681f0d5a80e','Original source payload changed');
assert.equal(data.reduce((n,x)=>n+x.rows.length,0),121);
assert.equal(extra.reduce((n,x)=>n+x.rows.length,0),1414);
let newKeys=0,open=0;
for(const [i,m] of extra.entries())for(const [j,r] of m.rows.entries()){
 const spec=models[i+'-'+j]||{}, a=spec.answer??r.a, opts=spec.options||r.opts;
 assert.ok(a, 'Missing solution '+i+'-'+j);
 if(!r.a)newKeys++;
 if(spec.mode==='open')open++;
 if(opts)assert.ok(opts.includes(a),'Answer unavailable in options '+i+'-'+j);
}
assert.equal(newKeys,966);assert.equal(open,22);
for(let i=41;i<=45;i++)assert.deepEqual(extra[i],extra[i-5]);
assert.ok(!/\bconfirm\s*\(/.test(readFileSync('modules/workbook.js','utf8')),'Workbook must not use blocked modal confirms');
const old={ '0-0':{value:'Je m’appelle Anna.',correct:true} };
const storage=new Map([['saison-listening-v4',JSON.stringify(old)],['saison-extra-v5',JSON.stringify({'41-0':{value:'previous',correct:true}})]]);
const messages=[],speech=[];
function mock(){
 class Node {
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.dataset={};this.value='';this.hidden=false;this.checked=false;this.disabled=false;this.handlers={};this._text='';}
  set textContent(t){this._text=String(t);this.children=[];} get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
  append(...nodes){this.children.push(...nodes);} replaceChildren(...nodes){this.children=nodes;this._text='';}
  setAttribute(k,v){this.attrs[k]=String(v);} addEventListener(k,f){this.handlers[k]=f;}
  querySelector(){return null;} focus(){} click(){if(!this.disabled)this.onclick?.({target:this});}
 }
 const ids=Object.fromEntries(['workbook-models','accent','local-speed','stats','progress','nav','heading','content','workbook-notice','workbook-stop','workbook-export','workbook-import','workbook-file'].map(x=>[x,new Node()]));
 ids['workbook-models'].textContent=JSON.stringify(models); ids.accent.value='fr-CA';
 const document={getElementById:id=>ids[id],createElement:t=>new Node(t),createTextNode:t=>{const n=new Node('#text');n.textContent=t;return n;}};
 const parent={location:{origin:'https://example.test'},document:{getElementById:()=>null},postMessage:(m,o)=>messages.push([m,o])};
 const localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
 const speechSynthesis={cancel(){},getVoices:()=>[{lang:'fr-CA'},{lang:'en-CA'}],speak:v=>speech.push(v)};
 const SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
 const window={speechSynthesis,SpeechSynthesisUtterance};
 const c=vm.createContext({document,parent,window,localStorage,speechSynthesis,SpeechSynthesisUtterance});
 vm.runInContext(source+'\n'+readFileSync('modules/workbook.js','utf8'),c);
 const walk=(n,f)=>f(n)?n:n.children.map(x=>walk(x,f)).find(Boolean);
 const row=k=>walk(ids.content,n=>n.dataset.workbookKey===k);
 const find=(n,cls)=>walk(n,x=>(x.className||'').split(' ').includes(cls));
 const button=(n,t)=>walk(n,x=>x.tagName==='BUTTON'&&x.textContent===t);
 const run=s=>vm.runInContext(s,c);
 return {ids,row,find,button,run};
}
let t=mock();
assert.match(t.ids.stats.textContent,/1\/121 completed/);
assert.match(t.find(t.row('0-0'),'workbook-solution').textContent,/Anna/);
let r=t.row('0-1'), sol=t.find(r,'workbook-solution');
assert.equal(sol.hidden,true);assert.equal(sol.textContent,'');
t.find(r,'workbook-check').click();assert.match(t.find(r,'feedback').textContent,/Enter an answer/);
assert.equal(messages.length,0);
t.find(r,'workbook-reveal').click();assert.equal(sol.hidden,false);assert.match(sol.textContent,/espagnole/);
assert.equal(messages.length,1);assert.equal(messages[0][0].item.evidence,false);
t.find(r,'workbook-reveal').click();assert.equal(sol.hidden,true);
t.find(r,'workbook-reveal').click();assert.equal(sol.hidden,false);assert.equal(messages.length,1);
let play=t.find(sol,'audio-play');play.click();assert.equal(speech.at(-1).lang,'fr-CA');
t.find(sol,'audio-slow').click();assert.ok(speech.at(-1).rate<speech.at(-2).rate);
t=mock();r=t.row('0-1');assert.equal(t.find(r,'workbook-solution').hidden,false);
t.button(r,'Retry').click();assert.equal(t.find(r,'workbook-solution').hidden,true);
t.run("section='extra';moduleIndex=14;render()");
assert.match(t.ids.stats.textContent,/0\/1389 completed/); // Duplicate legacy progress not counted.
r=t.row('14-0');const ctrl=t.find(r,'workbook-control');ctrl.children[0].value="J'ai mangé une pomme.";ctrl.handlers.input();
t.find(r,'workbook-check').click();assert.match(t.find(r,'feedback').textContent,/Correct/);
const count=messages.length;t.find(r,'workbook-check').click();assert.equal(messages.length,count);
t.run("moduleIndex=26;render()");r=t.row('26-0');t.find(r,'workbook-reveal').click();
assert.match(t.find(r,'workbook-solution').textContent,/réunion/);
t.run("moduleIndex=53;render()");r=t.row('53-0');t.find(r,'workbook-reveal').click();
assert.match(t.find(r,'workbook-solution').textContent,/Sample response/);t.button(r,'I remembered').click();
assert.match(t.ids.stats.textContent,/1 self-rated/);
t.run("moduleIndex=14;listening=true;render()");r=t.row('14-1');assert.match(t.find(r,'workbook-prompt').textContent,/Listen and write/);assert.equal(t.find(r,'workbook-solution').hidden,true);
t.run("importMap({'0-0':{value:'test',correct:true}},data,state)");
assert.equal(t.run("importMap({'0-0':{value:'test',correct:true}},data,state)['0-0'].value"),'test');
assert.equal(JSON.parse(storage.get('saison-extra-v5'))['41-0'].correct,true);
assert.ok(readFileSync('sw.js','utf8').includes('./modules/workbook.js'));
const bundle=readFileSync('Parlons_Claude_Artifact.html','utf8');
const workbook=JSON.parse(bundle.match(/id="bundle-workbook">([\s\S]*?)<\/script>/)[1]);
assert.ok(workbook.includes('function rowUI('));assert.ok(!workbook.includes('src="modules/workbook.js"'));
console.log('PASS: immutable workbook data, 966 new model/sample solutions, all 1,535 rows keyed, existing progress, reveal/retry, normal/slow audio calls, duplicate handling and bundled runtime (mock DOM).');
