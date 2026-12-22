import assert from 'node:assert/strict';
import fs from 'node:fs';
import {FOUNDATION_VERBS as verbs,FOUNDATION_CATEGORIES as cats} from '../modules/foundations-data.js';
import {FD_TENSES,FD_SUBJECTS,fdConjugate,fdEnglish,installFoundations} from '../modules/foundations.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
const verb=x=>verbs.find(v=>v.fr===x);
const cases=[
 ['être','je','present','j','je suis'], ['être','nous','imperfect','m','nous étions'],
 ['avoir','je','past','m','j’ai eu'],['aller','elle','past','m','elle est allée'],
 ['aller','elles','past','m','elles sont allées'],['aller','nous','past','f','nous sommes allées'],
 ['venir','vous','past','f','vous êtes venue'],['sortir','il','past','m','il est sorti'],
 ['faire','vous','present','m','vous faites'],['pouvoir','je','future','m','je pourrai'],
 ['vouloir','je','conditional','m','je voudrais'],['voir','ils','future','m','ils verront'],
 ['manger','nous','imperfect','m','nous mangions'],['manger','je','imperfect','m','je mangeais'],
 ['commencer','nous','imperfect','m','nous commencions'],['commencer','je','imperfect','m','je commençais'],
 ['finir','nous','imperfect','m','nous finissions'],['habiter','je','present','m','j’habite'],
 ['acheter','je','future','m','j’achèterai'],['appeler','tu','conditional','m','tu appellerais'],
 ['se lever','je','present','m','je me lève'],['se lever','je','past','f','je me suis levée'],
 ['se lever','tu','near','m','tu vas te lever'],['s’appeler','je','present','m','je m’appelle'],
 ['se souvenir','elles','past','m','elles se sont souvenues'],['se souvenir','nous','future','m','nous nous souviendrons'],
 ['ouvrir','ils','past','m','ils ont ouvert'],['recevoir','je','present','m','je reçois'],
 ['étudier','nous','imperfect','m','nous étudiions'],['voir','nous','imperfect','m','nous voyions']
];
for(const [v,s,t,g,expected] of cases)assert.equal(fdConjugate(verb(v),s,t,g),expected);
assert.equal(fdConjugate(verb('aller'),'vous','past','f',true),'vous êtes allées');
assert.equal(fdEnglish(verb('être'),'nous','past'),'We were');
assert.equal(fdEnglish(verb('pouvoir'),'elle','present'),'She is able to');
assert.equal(fdEnglish(verb('faire'),'il','present'),'He does');
assert.equal(fdEnglish(verb('se lever'),'je','near'),'I am going to get up');
let n=0;const resolve=makeDictionaryResolver(JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))));
const tokens=new Set();
function checkWords(x){for(const tok of x.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){tokens.add(tok);assert.ok(resolve(tok)?.item?.en,tok)}}
for(const v of verbs)for(const [s] of FD_SUBJECTS)for(const [t] of FD_TENSES)for(const g of ['m','f'])for(const p of [false,true]){
 const fr=fdConjugate(v,s,t,g,p);assert.ok(fr&&!/undefined|null/.test(fr),fr);assert.ok(fdEnglish(v,s,t));checkWords(fr);n++;
}
for(const c of Object.values(cats))for(const r of c.items){checkWords(r.fr);checkWords(r.answer);checkWords(r.prompt.replace('___',r.answer))}
const events={},memory=new Map(),weak=[],acts=[],spoken=[];let markup='',ended=null,stopped=0;
globalThis.document={addEventListener:(name,f)=>(events[name]??=[]).push(f),getElementById:()=>null};
globalThis.localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let lab;
const render=()=>{markup=lab.view()};
lab=installFoundations({esc,say:(t,r,cb)=>{spoken.push({t,r});ended=cb},stopAudio:()=>{stopped++},render,toast:()=>{},weak:{record:x=>weak.push(x)},act:x=>acts.push(x),ai:async()=>'',isActive:()=>true});
render();
const click=async(a,t)=>{await events.click[0]({target:{closest:()=>({dataset:{fd:a,fdText:t}})}})};
const change=(id,value)=>events.change[0]({target:{id,value}});
const input=value=>events.input[0]({target:{id:'fd-answer',value}});
const submit=()=>events.submit[0]({target:{id:'fd-answer-form'},preventDefault(){}});
assert.match(markup,/Active recall/);
await click('learn');
assert.match(markup,/Compare verb tenses/);
assert.equal((markup.match(/<th scope="col">/g)||[]).length,7);
assert.equal((markup.match(/<th scope="row">/g)||[]).length,9);
assert.equal((markup.match(/data-fd="audio-batch"/g)||[]).length,16);
assert.equal((markup.match(/<td><div class="fd-form">[^]*?<\/td>/g)||[]).length,54);
const cellMarkup=markup.match(/<td><div class="fd-form">[^]*?<\/td>/g);
assert.ok(cellMarkup.every(x=>x.includes('data-fd="audio"')));
await click('audio','je suis');assert.equal(spoken.at(-1).t,'je suis');assert.equal(spoken.at(-1).r,undefined);
await click('audio-rate');await click('audio','tu es');assert.equal(spoken.at(-1).r,.55);
await click('audio-rate');
await click('audio-batch',JSON.stringify(['je suis','tu es','il est']));
assert.equal(spoken.at(-1).t,'je suis');ended();assert.equal(spoken.at(-1).t,'tu es');ended();assert.equal(spoken.at(-1).t,'il est');
await click('audio-stop');const beforeStop=spoken.length;ended();assert.equal(spoken.length,beforeStop);assert.ok(stopped>0);
await click('audio-batch',JSON.stringify(['je suis','tu es']));const resume=ended;await click('hide');const afterHide=spoken.length;resume();assert.equal(spoken.length,afterHide);await click('hide');
await click('hide');assert.equal((markup.match(/data-fd="reveal"/g)||[]).length,54);
assert.ok(!markup.includes('je suis'));assert.ok(!markup.includes('data-fd="audio-batch"'));
await click('reveal','je:present');assert.match(markup,/je suis/);
await click('hide');await click('english');assert.match(markup,/I am/);
change('fd-verb','aller');change('fd-focus','past');assert.equal((markup.match(/<th scope="col">/g)||[]).length,2);
await click('practice');change('fd-person','elle');assert.match(markup,/Conjugate elle/);input('elle est allée');submit();assert.equal(weak.at(-1).ok,true);assert.equal(lab.stats().today,1);
await click('retry');input('elle a allé');submit();assert.equal(weak.at(-1).ok,false);assert.equal(lab.stats().due,1);
await click('review');assert.match(markup,/Due revision/);input('elle est allée');submit();assert.equal(lab.stats().due,0);
for(const k of Object.keys(cats)){
 await click('cat:'+k);await click('learn');assert.match(markup,new RegExp(cats[k].title));
 const refRows=markup.match(/<article class="fd-ref-row">[^]*?<\/article>/g);
 assert.equal(refRows.length,cats[k].items.length);
 const batches=[...markup.matchAll(/data-fd="audio-batch" data-fd-text="([^"]*)"/g)].map(m=>JSON.parse(m[1].replaceAll('&quot;','"').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&#39;',"'")));
 assert.equal(batches.length,2);
 const examples=cats[k].items.map(r=>r.prompt.replace('___',r.answer).replace(/\s+([.!?])/g,'$1').replace(/([’'])\s+/g,'$1'));
 assert.deepEqual(batches[1],examples);
 let idx=0;for(const r of cats[k].items){idx+=r.fr.split(/\s+\/\s+/).length;assert.equal(batches[0][idx++],r.prompt.replace('___',r.answer).replace(/\s+([.!?])/g,'$1').replace(/([’'])\s+/g,'$1'))}
 assert.equal(batches[0].length,idx);
 await click('hide');const hiddenBatch=[...markup.matchAll(/data-fd="audio-batch" data-fd-text="([^"]*)"/g)];assert.equal(hiddenBatch.length,1);assert.equal(JSON.parse(hiddenBatch[0][1].replaceAll('&quot;','"').replaceAll('&amp;','&')).length,cats[k].items.reduce((n,r)=>n+r.fr.split(/\s+\/\s+/).length,0));await click('hide');
 
 for(let j=0;j<refRows.length;j++)assert.equal((refRows[j].match(/data-fd="audio"/g)||[]).length,cats[k].items[j].fr.split(/\s+\/\s+/).length+1);
 await click('practice');assert.match(markup,/Complete the sentence/);await click('skip');assert.equal(weak.at(-1).ok,false)
}
await click('cat:phrases');await click('learn');assert.match(markup,/119 of 119 phrases/);change('fd-phrase-topic','Shopping & dining');const shop=cats.phrases.items.filter(x=>x.topic==='Shopping & dining').length;assert.equal((markup.match(/class="fd-ref-row"/g)||[]).length,shop);
events.input[0]({target:{id:'fd-phrase-search',value:'sugar',selectionStart:5}});assert.match(markup,/1 of 119 phrases/);await click('clear-phrase-filter');
await click('cat:verbs');await click('practice');change('fd-mode','choice');assert.match(markup,/fd-choices/);assert.match(markup,/fd-choice-row/);
change('fd-mode','listen');assert.match(markup,/Dictation/);assert.ok(!markup.includes('fd-cue'));
change('fd-mode','speak');assert.match(markup,/Record your voice/);await click('speak-reveal');assert.match(markup,/I recalled it/);await click('self-good');assert.equal(weak.at(-1).skill,'Speaking');assert.equal(weak.at(-1).ok,true);
change('fd-mode','transform');assert.match(markup,/Change .* to /);assert.match(markup,/fd-cue[^]*?data-fd="audio"/);
lab.openVerbs();render();assert.match(markup,/Compare verb tenses/);
const before=lab.stats().today;const again=installFoundations({esc,say:()=>{},render:()=>{},toast:()=>{},weak:{record:()=>{}},act:()=>{},ai:async()=>'',isActive:()=>true});assert.equal(again.stats().today,before);
const d=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));assert.equal(d.lessons.length,78);
console.log('PASS: entry+example and example-only batch payloads for all eight reference categories; phrase topic/search filters; individual, row/column and batch audio controls; sequential callback and cancellation; slow mode; each reference variant and sentence; answer concealment.');
console.log('PASS:',cases.length+5,'specific form/gloss assertions;',n,'generated cases;',tokens.size,'distinct French tokens;',Object.values(cats).reduce((n,c)=>n+c.items.length,0),'foundation prompts; all reference categories, hidden cells, filters, typing, wrong answer, due review, modes, local persistence and Weak Areas mock interactions.');
