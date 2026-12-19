import assert from 'node:assert/strict';
import fs from 'node:fs';
import {QF_ACTIONS,QF_GUIDE,QF_GUIDE_EN,QF_SUBJECTS,QF_TENSES,QF_STYLES,qfAllowed,qfComplements,qfGenerate,qfAlternatives,qfNormalized} from '../modules/question-formation-data.js';
import {qfDeck,installQuestionFormation} from '../modules/question-formation.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
import {partnerPrompt} from '../modules/partner.js';
const gen=(state,fr,en)=>{const m=qfGenerate(state);assert.equal(m.fr,fr);if(en)assert.equal(m.en,en)};
gen({},'Est-ce que vous parlez français ?','Do you speak French?');
gen({subject:'il'},'Est-ce qu’il parle français ?','Does he speak French?');
gen({action:'habiter',pattern:'where',subject:'je'},'Où est-ce que j’habite ?','Where do I live?');
gen({action:'faire',pattern:'what',subject:'vous',tense:'past',style:'standard'},'Qu’est-ce que vous avez fait ?','What did you do?');
gen({action:'faire',pattern:'what',subject:'vous',tense:'near',style:'standard'},'Qu’est-ce que vous allez faire ?','What are you going to do?');
gen({action:'acheter',pattern:'howmany',subject:'il',tense:'past',style:'inversion'},'Combien de billets a-t-il achetés ?','How many tickets did he buy?');
gen({action:'acheter',pattern:'howmany',subject:'elle',tense:'past',style:'spoken'},'Elle a acheté combien de billets ?','How many tickets did she buy?');
gen({action:'acheter',pattern:'howmany',subject:'vous',tense:'past'},'Combien de billets est-ce que vous avez achetés ?');
gen({action:'pouvoir',subject:'vous',tense:'conditional',style:'inversion',complement:2},'Pourriez-vous m’aider ?','Could you help me?');
gen({action:'aller',subject:'vous',tense:'past',style:'inversion',gender:'f',plural:true},'Êtes-vous allées au marché ?','Did you go to the market?');
gen({action:'aller',subject:'elle',tense:'past',style:'inversion',complement:1},'Est-elle allée à l’école ?');
gen({action:'être',subject:'vous',tense:'present'},'Est-ce que vous êtes ici ?','Are you here?');
gen({action:'voir',pattern:'who',tense:'past',style:'inversion'},'Qui avez-vous vu ?','Who did you see?');
gen({action:'lire',pattern:'which',tense:'future'},'Quel livre est-ce que vous lirez ?','Which book will you read?');
gen({action:'payer',pattern:'howmuch',tense:'present',style:'spoken'},'Vous paiez combien ?'.replace('paiez','payez'),'How much do you pay?');
assert.equal(qfGenerate({subject:'je',style:'inversion'}),null);assert.equal(qfGenerate({action:'être',pattern:'howmany'}),null);
assert.equal(qfNormalized(' Qu’est-ce que tu fais ? '),"qu'est-ce que tu fais");assert.equal(QF_GUIDE.length,QF_GUIDE_EN.length);
assert.deepEqual(qfAllowed('A0').tenses.map(x=>x[0]),['present']);assert.equal(qfAllowed('B1').tenses.length,6);
const words=new Set(),unique=new Set(),dict=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))),resolve=makeDictionaryResolver(dict);let cases=0;
const collect=t=>{for(const w of t.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[])words.add(w)};
QF_GUIDE.forEach(x=>{collect(x[2]);collect(x[3])});
for(const a of QF_ACTIONS)for(const pattern of a.patterns)for(const [subject] of QF_SUBJECTS)for(const [tense] of QF_TENSES)for(const [style] of QF_STYLES)for(const gender of ['m','f'])for(const plural of [false,true])for(let complement=0;complement<qfComplements(a.id,pattern).length;complement++){
 const m=qfGenerate({action:a.id,pattern,subject,tense,style,gender,plural,complement});if(subject==='je'&&style==='inversion'){assert.equal(m,null);continue}
 assert.ok(m);assert.match(m.fr,/ \?$/);assert.match(m.en,/\?$/);assert.doesNotMatch(m.fr,/undefined|est-ce que (?:il|elle|on)\b|qu’\s/);assert.doesNotMatch(m.en,/undefined|did \w+ be /i);collect(m.fr);collect(m.statement);unique.add(m.fr);cases++;
}
for(const w of words){const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped '+w)}
assert.deepEqual(resolve('qu’aime-t-il').parts.map(x=>x.fr),["qu'","aime","t","il"]);
for(const level of ['A0','A1','A2','B1']){const deck=qfDeck(level);assert.equal(new Set(deck.map(x=>x.id)).size,deck.length);assert.ok(deck.every(x=>qfAllowed(level).tenses.some(t=>t[0]===x.tense)))}
const events={},stored={},spoken=[],weak=[];let active=true,lv='A0',lab,markup='',rec=false,cb,micCb,partnerCtx;
const doc={addEventListener:(k,f)=>(events[k]??=[]).push(f),querySelector:()=>null};
const opts={esc:String,render:()=>markup=lab.view(),toast:()=>{},say:(fr,speed,end,error)=>spoken.push({fr,speed,end,error}),stopAudio(){},weak:{record:x=>weak.push(x)},getLevel:()=>lv,isActive:()=>active,mic:fn=>micCb=fn,storage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},ai:async()=> 'Claude feedback',openPartner:x=>partnerCtx=x,recorder:{active:()=>rec,start:x=>{rec=true;cb=x;x.state('Recording')},stop:()=>{rec=false;cb.result(new Blob(['voice']))},abort:()=>{rec=false}},doc,env:{URL:{createObjectURL:()=> 'blob:qf',revokeObjectURL(){}},addEventListener(){}}};
lab=installQuestionFormation(opts);markup=lab.view();
const click=async (a,extra={})=>{for(const f of events.click)await f({target:{closest:s=>s==='[data-qf]'?{dataset:{qf:a,...extra}}:null}})};
const change=(id,value)=>events.change.forEach(f=>f({target:{id:'qf-'+id,value}}));const input=value=>events.input.forEach(f=>f({target:{id:'qf-answer',value}}));
assert.match(markup,/Do you speak French/);assert.doesNotMatch(markup,/Could you tell me where/);
await click('audio',{qfText:'Vous parlez français ?',qfSlow:'1'});assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();
await click('tab:builder');assert.match(markup,/Compare six tenses/);assert.match(markup,/Compare pronouns/);assert.match(markup,/Object \/ action \/ destination/);
change('complement','1');assert.match(markup,/Do you speak English/);change('subject','il');assert.match(markup,/Does he speak English/);
await click('partner');assert.equal(partnerCtx.questionPractice,true);assert.match(partnerPrompt({level:'A0',scenario:'free',custom:'',history:[],opening:true,lessonContext:partnerCtx}),/Answer their question naturally/);
await click('tab:practice');assert.match(markup,/Put the question in order/);const x=qfDeck('A0')[0],m=qfGenerate(x);assert.doesNotMatch(markup,/Model answer/);
for(let k=0;k<m.fr.replace(/\s*\?$/,'').split(/\s+/).length;k++)await click('pick:'+k);
await click('check');assert.match(markup,/Correct!/);assert.equal(lab.stats().matched,1);assert.equal(weak.at(-1).skill,'Questions');
await click('drill:listen');assert.match(markup,/unlock the choices/);await click('choice:0');assert.equal(lab.stats().listened,0);
await click('hear');const stale=spoken.at(-1);await click('stop');stale.end();assert.match(markup,/unlock the choices/);
await click('slow');spoken.at(-1).end();await click('choice:0');assert.equal(lab.stats().listened,1);
await click('drill:speak');assert.doesNotMatch(markup,/Model answer/);await click('record');await click('record');assert.match(markup,/blob:qf/);await click('delete');assert.doesNotMatch(markup,/blob:qf/);
await click('mic');micCb(qfAlternatives(x)[1].fr);await click('check');assert.equal(lab.stats().spoken,1);assert.equal(weak.at(-1).skill,'Speaking');
await click('next');input('Une autre question.');await click('check');assert.match(markup,/No incorrect score recorded/);await click('ai');assert.match(markup,/Claude feedback/);
await click('again');assert.equal(weak.at(-1).evidence,false);assert.equal(lab.stats().again,1);await click('review');assert.match(markup,/1 \/ 1/);await click('self');assert.match(markup,/1 \/ 1/);
lv='B1';lab.setLevel();markup=lab.view();assert.equal(lab.stats().matched,0);await click('tab:builder');assert.match(markup,/Conditionnel/);
const restored=installQuestionFormation(opts);assert.equal(restored.stats().matched,0);lv='A0';assert.equal(restored.stats().matched,1);
console.log('PASS: '+cases+' supported parameter cases, '+unique.size+' unique French questions, '+words.size+' distinct mapped tokens, 30 guide patterns; builder, compatible alternatives, word order, listening gate, stale callbacks, recorded clip, transcript evidence, review and per-level persistence.');
