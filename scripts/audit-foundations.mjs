import fs from 'node:fs';
import {FOUNDATION_VERBS,FOUNDATION_CATEGORIES} from '../modules/foundations-data.js';
import {fdConjugate,fdEnglish,FD_TENSES,FD_SUBJECTS} from '../modules/foundations.js';
import {makeDictionaryResolver,normalizeDictionary} from '../modules/dictionary.js';
const dict=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url)));
const own=x=>Object.hasOwn(dict,x);
const add=(fr,en,base=fr)=>{const k=normalizeDictionary(fr);if(!k||own(k))return;dict[k]={fr,en,base,source:'V15 Foundations curated form'};};
let count=0;
const corpus=[];
for(const v of FOUNDATION_VERBS){
 add(v.fr,'to '+v.en);
 add(v.inf,'to '+v.en,v.fr);
 for(const [s] of FD_SUBJECTS)for(const t of FD_TENSES)for(const g of ['m','f'])for(const plural of [false,true]){
  const f=fdConjugate(v,s,t[0],g,plural),en=fdEnglish(v,s,t[0]);
  // Full form and each inflected lexical verb; preserve older meanings.
  add(f,en,v.fr);
  const tokens=f.replace(/[’']/g,' ').split(/\s+/);
  if(t[0]!=='near')add(tokens.at(-1),v.en+' ('+t[1]+', '+v.fr+')',v.fr);
  corpus.push(f);count++;
 }
}
for(const c of Object.values(FOUNDATION_CATEGORIES))for(const r of c.items){
 const full=r.prompt.replace('___',r.answer);
 add(r.fr,r.en);add(full,r.translation);corpus.push(full,r.fr,r.answer);
}
const resolver=makeDictionaryResolver(dict);
const tokens=new Set(corpus.flatMap(x=>x.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]));
const misses=[...tokens].filter(x=>{const r=resolver(x);return !r?.item?.en});
console.log({forms:count,entries:Object.keys(dict).length,uniqueTokens:tokens.size,misses});
if(process.argv.includes('--write'))fs.writeFileSync(new URL('../data/dictionary.json',import.meta.url),JSON.stringify(dict));
