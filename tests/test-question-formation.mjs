import assert from 'node:assert/strict';
import fs from 'node:fs';
import {QF_ACTIONS,QF_GUIDE,QF_GUIDE_EN,QF_GUIDE_INVERSION,QF_SUBJECTS,QF_TENSES,QF_STYLES,qfAllowed,qfComplements,qfGenerate,qfAlternatives,qfNormalized,qfComparisonRows,QF_COMPARISON_TYPES} from '../modules/question-formation-data.js';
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
// Each row must hold meaning, pronoun, tense and object fixed across the three registers.
const comparisonState={action:'parler',subject:'vous',tense:'present',pattern:'yes',complement:0};
const matrix=qfComparisonRows(comparisonState);
assert.equal(matrix.length,142);
assert.equal(new Set(matrix.map(r=>r.action+':'+r.pattern)).size,matrix.length);
assert.deepEqual(matrix.slice(0,6).map(r=>r.type),['who','what','why','where','when','how']);
assert.equal(new Set(matrix.map(r=>r.action)).size,33);
for(const [subject] of QF_SUBJECTS)for(const [tense] of QF_TENSES){
 const rows=qfComparisonRows({...comparisonState,subject,tense});
 assert.equal(rows.length,matrix.length);
 for(const r of rows){
  assert.equal(r.styles.length,subject==='je'?2:3);
  assert.equal(new Set(r.styles.map(m=>m.en)).size,1);
  assert.ok(r.styles.every(m=>m.tense===tense&&m.subject===subject&&m.verb===r.action));
 }
}
for(const [type] of QF_COMPARISON_TYPES)assert.ok(qfComparisonRows(comparisonState,{type}).every(r=>r.type===type));
assert.ok(qfComparisonRows(comparisonState,{verb:'selected'}).every(r=>r.action==='parler'));
assert.deepEqual(qfComparisonRows(comparisonState,{verb:'être',type:'who'}),[]);
gen({action:'parler',pattern:'towhom',style:'spoken'},'Vous parlez à qui ?','Who do you speak to?');
gen({action:'parler',pattern:'towhom'},'À qui est-ce que vous parlez ?','Who do you speak to?');
gen({action:'parler',pattern:'towhom',style:'inversion'},'À qui parlez-vous ?','Who do you speak to?');
gen({action:'travailler',pattern:'withwhom',style:'spoken'},'Vous travaillez avec qui ?','Who do you work with?');
gen({action:'travailler',pattern:'withwhom',style:'standard'},'Avec qui est-ce que vous travaillez ?','Who do you work with?');
gen({action:'travailler',pattern:'withwhom',style:'inversion'},'Avec qui travaillez-vous ?','Who do you work with?');
assert.equal(qfGenerate({subject:'je',style:'inversion'}),null);assert.equal(qfGenerate({action:'être',pattern:'howmany'}),null);
assert.equal(qfNormalized(' Qu’est-ce que tu fais ? '),"qu'est-ce que tu fais");assert.equal(QF_GUIDE.length,QF_GUIDE_EN.length);
assert.deepEqual(qfAllowed('A0').tenses.map(x=>x[0]),['present']);assert.equal(qfAllowed('B1').tenses.length,6);
const words=new Set(),unique=new Set(),dict=JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))),resolve=makeDictionaryResolver(dict);let cases=0;
const collect=t=>{for(const w of t.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[])words.add(w)};
assert.equal(QF_GUIDE.length,56);assert.equal(QF_GUIDE_INVERSION.length,56);assert.deepEqual(QF_STYLES.map(x=>x[0]),["inversion","standard","spoken"]);
QF_GUIDE.forEach((x,i)=>{collect(x[2]);collect(x[3]);collect(QF_GUIDE_INVERSION[i]);assert.ok(QF_GUIDE_EN[i])});
for(const a of QF_ACTIONS)for(const pattern of a.patterns)for(const [subject] of QF_SUBJECTS)for(const [tense] of QF_TENSES)for(const [style] of QF_STYLES)for(const gender of ['m','f'])for(const plural of [false,true])for(let complement=0;complement<qfComplements(a.id,pattern).length;complement++){
 const m=qfGenerate({action:a.id,pattern,subject,tense,style,gender,plural,complement});if(subject==='je'&&style==='inversion'){assert.equal(m,null);continue}
 assert.ok(m);assert.match(m.fr,/ \?$/);assert.match(m.en,/\?$/);assert.doesNotMatch(m.fr,/undefined|est-ce que (?:il|elle|on)\b|qu’\s/);assert.doesNotMatch(m.en,/undefined|did \w+ be /i);collect(m.fr);collect(m.statement);unique.add(m.fr);cases++;
}
for(const w of words){const q=resolve(w);assert.ok(q?.item&&q.kind!=='variant','Unmapped '+w)}
assert.deepEqual(resolve('qu’aime-t-il').parts.map(x=>x.fr),["qu'","aime","t","il"]);
for(const level of ['A0','A1','A2','B1']){const deck=qfDeck(level);assert.equal(new Set(deck.map(x=>x.id)).size,deck.length);assert.ok(deck.every(x=>qfAllowed(level).tenses.some(t=>t[0]===x.tense)))}
const events={},stored={},spoken=[],weak=[];let englishFirst=false,active=true,lv='A0',lab,markup='',rec=false,cb,micCb,partnerCtx;
const doc={addEventListener:(k,f)=>(events[k]??=[]).push(f),querySelector:()=>null};
const opts={esc:String,render:()=>markup=lab.view(),toast:()=>{},say:(fr,speed,end,error,options)=>spoken.push({fr,speed,end,error,options}),englishFirst:()=>englishFirst,stopAudio(){},weak:{record:x=>weak.push(x)},getLevel:()=>lv,isActive:()=>active,mic:fn=>micCb=fn,storage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},ai:async()=> 'Claude feedback',openPartner:x=>partnerCtx=x,recorder:{active:()=>rec,start:x=>{rec=true;cb=x;x.state('Recording')},stop:()=>{rec=false;cb.result(new Blob(['voice']))},abort:()=>{rec=false}},doc,env:{URL:{createObjectURL:()=> 'blob:qf',revokeObjectURL(){}},addEventListener(){}}};
lab=installQuestionFormation(opts);markup=lab.view();
const click=async (a,extra={})=>{for(const f of events.click)await f({target:{closest:s=>s==='[data-qf]'?{dataset:{qf:a,...extra}}:null}})};
const change=(id,value)=>events.change.forEach(f=>f({target:{id:'qf-'+id,value}}));const input=value=>events.input.forEach(f=>f({target:{id:'qf-answer',value}}));
assert.match(markup,/Do you speak French/);assert.match(markup,/Où est la gare/);assert.match(markup,/Combien de temps cela prend-il/);assert.match(markup,/Quelle heure est-il/);assert.ok(markup.indexOf("Inversion / direct")<markup.indexOf("Everyday speech"));assert.doesNotMatch(markup,/Could you tell me where/);
assert.ok(markup.indexOf('Core verb and question-word patterns')<markup.indexOf('Everyday questions · location, time, duration and more'));
assert.ok(markup.indexOf('Do you speak French')<markup.indexOf('Où est la gare'));

await click('audio',{qfText:'Vous parlez français ?',qfSlow:'1'});assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();
await click('tab:builder');assert.match(markup,/Compare six tenses/);assert.match(markup,/Compare pronouns/);assert.match(markup,/Object \/ action \/ destination/);
assert.match(markup,/Same meaning, different question styles \(3\)/);
assert.match(markup,/142 question comparisons/);assert.match(markup,/<option value="inversion" selected>Inversion/);assert.match(markup,/Inversion<\/th><th[^>]*>Est-ce que<\/th><th[^>]*>Everyday speech/);
assert.match(markup,/1–12 of 142/);
for(const r of matrix.slice(0,6))for(const m of r.styles)assert.ok(markup.includes(m.fr));
await click('compare-next');assert.match(markup,/13–24 of 142/);
await click('compare-prev');assert.match(markup,/1–12 of 142/);
change('compare-type','who');assert.match(markup,/À qui parlez-vous/);assert.match(markup,/Avec qui travaillez-vous/);
change('compare-verb','travailler');assert.match(markup,/Who do you work with/);assert.match(markup,/1–1 of 1/);
await click('audio',{qfText:'Avec qui travaillez-vous ?',qfSlow:'1'});assert.equal(spoken.at(-1).speed,.55);assert.equal(spoken.at(-1).fr,'Avec qui travaillez-vous ?');spoken.at(-1).end();
change('subject','je');assert.match(markup,/Not generated with je/);assert.match(markup,/Who do I work with/);
change('subject','vous');change('compare-verb','être');assert.match(markup,/No natural template/);
change('compare-verb','selected');assert.match(markup,/Who do you speak to/);change('compare-type','all');change('compare-verb','all');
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
lv='B1';lab.setLevel();markup=lab.view();assert.equal(lab.stats().matched,0);await click('tab:patterns');assert.ok(markup.indexOf('Core verb and question-word patterns')<markup.indexOf('Everyday questions · location, time, duration and more'));await click('tab:builder');assert.match(markup,/Conditionnel/);
// English is available for the question model, not for hidden listening answers.
active=true;englishFirst=true;await click('tab:patterns');assert.match(markup,/data-qf-en="Do you speak French\?"/);
await click('audio',{qfText:'Parlez-vous français ?',qfEn:'Do you speak French?',qfSlow:'1'});
assert.equal(spoken.at(-1).fr,'Do you speak French?');assert.equal(spoken.at(-1).options.lang,'en-CA');spoken.at(-1).end();
assert.equal(spoken.at(-1).fr,'Parlez-vous français ?');assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();
await click('audio',{qfText:'Parlez-vous français ?',qfEn:'Do you speak French?'});const pending=spoken.at(-1);lab.pauseForExternalAudio();pending.end();assert.equal(spoken.at(-1),pending);
await click('tab:practice');await click('drill:listen');await click('hear');assert.equal(spoken.at(-1).options.lang,undefined);spoken.at(-1).end();
console.log('PASS: Formation reference uses English-first audio with cancellation; listening drills remain French-only.');

const restored=installQuestionFormation(opts);assert.equal(restored.stats().matched,0);lv='A0';assert.equal(restored.stats().matched,1);
console.log('PASS: '+cases+' supported parameter cases, '+unique.size+' unique French questions, '+words.size+' distinct mapped tokens, 56 guide patterns; 142 comparison rows, six core WH families, filters, pagination, 3-style equivalence; builder, compatible alternatives, word order, listening gate, stale callbacks, recorded clip, transcript evidence, review and per-level persistence.');
