// Standalone regression test: node test-dictionary.mjs (no packages required).
import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {EVERYDAY_QA} from '../modules/everyday-qa-data.js';
const dir=new URL('../',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,dir),'utf8');
const dict=JSON.parse(read('data/dictionary.json')),content=JSON.parse(read('data/content.json'));
const moduleCode=read('modules/dictionary.js');
const {makeDictionaryResolver,normalizeDictionary,bindDictionaryGestures}=await import('data:text/javascript;base64,'+Buffer.from(moduleCode).toString('base64'));
const resolve=makeDictionaryResolver(dict);
const tests=[['a','has'],["m’appelle",'my name'],['COURAIENT','running'],["quatre‑vingt‑dix-neuf",'99'],['dépanneur','convenience'],['ÇA','that'],["l’arbre",'tree'],['nouveaux','new'],['fermez','close'],['où','where'],['ou','or'],['suis','am'],['été','summer'],['peux','can'],['voudrais','would like'],['poubelle','garbage'],['j’ai','I have'],['d’enregistrement','record'],['fêtes','celebration'],['Québec','Québec'],['épluchez','peel'],['reçois','receive'],['hache','letter H'],['parfaitement','perfectly']];
for(const [w,g] of tests)assert.ok(resolve(w)?.item?.en.toLowerCase().includes(g.toLowerCase()),w+': '+JSON.stringify(resolve(w)));
assert.equal(resolve('QXZUNMAPPEDWORD'),null);
assert.equal(resolve('cat').kind,'english');
assert.equal(normalizeDictionary(' « J’aime ! » '),"j'aime");
const tokenRe=/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu;
const testStrings=(strings,exceptions=new Set())=>{let total=0,hit=0,missing=new Set;for(const s of strings)for(const t of (s.match(tokenRe)||[])){const k=normalizeDictionary(t);if(exceptions.has(k))continue;total++;const r=resolve(t);if(r?.item)hit++;else missing.add(t)}return{total,hit,missing:[...missing].sort()}};
const lesson=content.lessons.flatMap(l=>[...l.cards.map(c=>c.fr),...l.sentenceExercises.map(c=>c.fr),...l.guide.examples.map(x=>x[0])]);
let cover=testStrings(lesson,new Set(['cat']));console.log('Lesson token instances',cover);assert.equal(cover.missing.length,0);
assert.equal(content.lessons.length,78);
assert.equal(new Set(content.vocabulary.map(x=>x.id)).size,content.vocabulary.length);
// Execute unchanged generator code with a minimal DOM stub and expose only test state.
let src=read('modules/sentence-lab.js').replace(/^import .*;\n/m,'').replace('export function installSentenceLab','function installSentenceLab').replace('return {view,generate,practice,openPractice,openReview,','return {view,generate,practice,openPractice,openReview,s,verbs,');
const store={},scope={EVERYDAY_QA,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},document:{addEventListener(){},body:{},querySelector(){return null},getElementById(){return null}},window:{addEventListener(){}},MutationObserver:class{observe(){}},console,setTimeout,clearTimeout};
vm.createContext(scope);
vm.runInContext(src+'\nthis.install=installSentenceLab',scope);
const U=content.lessons.map(l=>({id:l.id,n:l.title,lv:l.level,b:l.sentenceExercises.map(c=>[c.fr,c.en]),c:[],g:[]}));
const lab=scope.install({U,esc:String,say(){},render(){},toast(){},weak:{record(){}},act(){},mic(){},ai(){},legacy(){}});
let n=0,forms=new Set;
for(let v=0;v<lab.verbs.length;v++)for(let p=0;p<8;p++)for(let o=0;o<lab.verbs[v][5].length;o++)for(let t=0;t<4;t++)for(const tense of ['Present','Past','Near future','Future','Conditional','Imperfect'])for(const form of ['Positive','Negative','Question']){
 Object.assign(lab.s,{v,p,o,t,tense,form});const result=lab.generate();for(const word of result.match(tokenRe)||[])forms.add(word);n++;
}
let gen=testStrings([...forms]);console.log('Generated combinations',n,'distinct spellings',forms.size,'missing',gen.missing);
assert.equal(gen.missing.length,0);
// Simulated pointer gestures: double-click does not submit choices; single click activates.
const listeners={},calls=[];let activated=0,mode=false;
const node={nodeType:3,textContent:'Je parle français.'};
const button={isConnected:true,contains:x=>x===node,closest(sel){if(sel.includes('button.opt'))return this;return null},matches(){return false},click(){activated++},textContent:node.textContent};
const doc={addEventListener(type,cb){listeners[type]=cb},caretPositionFromPoint(){return {offsetNode:node,offset:4}},getSelection(){return {toString:()=>'',anchorNode:null}}};
bindDictionaryGestures({doc,enabled:()=>mode,open:(w,c)=>calls.push([w,c])});
const e=()=>({target:button,detail:1,clientX:4,clientY:4,preventDefault(){},stopImmediatePropagation(){}});
listeners.pointerdown(e());listeners.click(e());listeners.click(e());assert.equal(activated,0);assert.equal(calls[0][0],'parle');
listeners.click(e());await new Promise(r=>setTimeout(r,370));assert.equal(activated,1);
mode=true;listeners.click(e());assert.equal(activated,1);assert.equal(calls.at(-1)[0],'parle');
console.log('Gesture mock tests pass; dictionary checks',tests.length);
