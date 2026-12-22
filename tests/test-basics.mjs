import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BASIC_ITEMS,BASIC_CATEGORIES,BASIC_LEGACY_ITEMS,BASIC_EVERYDAY_REPLIES,BASIC_EXPRESSION_GROUPS,basicTopic,basicNumberValue,basicExample} from '../modules/basics-data.js';
import {BASIC_QUESTION_STYLES,BASIC_QUESTION_STYLE_LABELS} from '../modules/basics-question-styles.js';
import {EXPRESSION_GROUPS} from '../modules/expression-data.js';
import {basicPresentForms} from '../modules/basics-expansion.js';
import {installBasics,normalizeBasicProgress,basicPronHint} from '../modules/basics.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
assert.equal(BASIC_LEGACY_ITEMS.length,128);assert.equal(BASIC_ITEMS.length,1422);
assert.equal(new Set(BASIC_ITEMS.map(x=>x.id)).size,1422);
assert.equal(BASIC_CATEGORIES.length,14);
const priorIds=JSON.parse(fs.readFileSync(new URL('basics-v174-ids.json',import.meta.url)));
assert.equal(priorIds.length,347);for(const id of priorIds)assert.ok(BASIC_ITEMS.some(x=>x.id===id),'Missing old ID '+id);
const nums=BASIC_ITEMS.filter(x=>x.category==='Numbers, dates & time'&&basicTopic(x)==='0–100').map(basicNumberValue).sort((a,b)=>a-b);
assert.deepEqual(nums,Array.from({length:101},(_,i)=>i));
assert.deepEqual(basicPresentForms('être'),['je suis','tu es','il est','elle est','nous sommes','vous êtes','ils sont','elles sont']);
assert.ok(basicPresentForms("s'habiller").includes("je m'habille"));
assert.ok(basicPresentForms('manger').includes('nous mangeons'));
assert.deepEqual(basicPresentForms('falloir'),['il faut']);
assert.ok(BASIC_ITEMS.filter(x=>x.category==='Verbs').every(x=>basicPresentForms(x.fr).length));

for(const old of BASIC_LEGACY_ITEMS){const x=BASIC_ITEMS.find(x=>x.id===old.id);assert.ok(x);for(const k of ['fr','en','example','exampleEn'])assert.equal(x[k],old[k]);}
const resolve=makeDictionaryResolver(JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))));
let words=0;for(const x of BASIC_ITEMS)for(const text of [x.fr,basicExample(x)?.fr||'',x.audio||'',...(x.category==='Verbs'?basicPresentForms(x.fr):[])])for(const w of text.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){words++;assert.ok(resolve(w)?.item&&resolve(w).kind!=='variant','Missing '+w)}
// Every Basics question has three distinct reviewed forms; no new progress IDs.
const basicQuestions=BASIC_ITEMS.filter(x=>x.category==='Everyday questions');
assert.equal(basicQuestions.length,104);
assert.deepEqual(Object.keys(BASIC_QUESTION_STYLES).sort(),basicQuestions.map(q=>q.id).sort());
let styleTokens=0;
for(const q of basicQuestions){
 const st=BASIC_QUESTION_STYLES[q.id],forms=BASIC_QUESTION_STYLE_LABELS.map(([k])=>st[k]);
 assert.equal(new Set(forms).size,3,q.id);
 for(const fr of forms){assert.ok(fr.endsWith('?'),q.id);for(const w of fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){styleTokens++;assert.ok(resolve(w)?.item&&resolve(w).kind!=='variant','Unmapped question style '+w)}}
}
const sourceReplies=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url))).vocabulary.filter(x=>x.everydayReply);
assert.equal(BASIC_EVERYDAY_REPLIES.length,77);
assert.equal(BASIC_EVERYDAY_REPLIES.filter(x=>x.id.startsWith('basic-reply-')).length,45);
assert.deepEqual(new Set(BASIC_EVERYDAY_REPLIES.map(x=>x.replySourceId)),new Set(sourceReplies.map(x=>x.id)));
assert.ok(BASIC_EVERYDAY_REPLIES.every(x=>x.hint&&x.replyNote));
assert.equal(BASIC_EVERYDAY_REPLIES.find(x=>x.fr==='Ça va bien.').id,'basic-3-12');
assert.equal(BASIC_EVERYDAY_REPLIES.find(x=>x.fr==='Pas de problème.').id,'basic-v171-phrases-3');
assert.equal(BASIC_ITEMS.filter(x=>x.category==='Common phrases').length,270);
const key='parlons-basic-v1';
const old={category:'Common phrases',index:25,items:{'basic-0-0':{heard:2,confidence:'ready',checks:2,correct:1},'basic-3-25':{heard:1,confidence:'again',checks:1,correct:0}}};
const migrated=normalizeBasicProgress(old);
assert.equal(migrated.version,2);assert.equal(migrated.category,'Everyday questions');assert.equal(migrated.itemId,'basic-3-25');assert.equal(migrated.items['basic-0-0'].correct,1);
assert.equal(normalizeBasicProgress({category:'Numbers & colours',index:12,items:{}}).category,'Colours');
assert.equal(normalizeBasicProgress({version:99,items:{}}),null);
const events={},stored={[key]:JSON.stringify(old)},spoken=[];let markup='',rec=false,cb,active=true,lab,saves=0,levelEvents=0;
let searchText='';const doc={addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:q=>q==='#basic-search'?{value:searchText}:null};
const recorder={active:()=>rec,start:x=>{rec=true;cb=x;x.state('Recording')},stop:()=>{rec=false;cb.result(new Blob(['audio']))},abort:()=>{rec=false}};
const opts={esc:String,say:(fr,speed,end,error)=>spoken.push({fr,speed,end,error}),render:()=>markup=lab.view(),stopAudio(){},toast(){},weak:{record:()=>levelEvents++},act:()=>levelEvents++,onSave:()=>saves++,isActive:()=>active,storage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},recorder,doc,env:{URL:{createObjectURL:()=> 'blob:basic-clip',revokeObjectURL(){}},addEventListener(){}},delay:0};
lab=installBasics(opts);markup=lab.view();
const click=a=>events.click[0]({target:{closest:()=>({dataset:{basic:a}})}});
const cat=c=>click('cat:'+BASIC_CATEGORIES.indexOf(c));
assert.match(markup,/Shared essentials/);assert.match(markup,/Où sont les toilettes/);assert.equal(lab.stats().ready,1);assert.equal(lab.stats().again,1);
for(const c of BASIC_CATEGORIES){cat(c);assert.match(markup,/Play all/);assert.match(markup,/Record my voice/);}
cat('Alphabet & sounds');click('play');assert.equal(spoken.at(-1).fr,'lettre A');spoken.at(-1).end();
click('select:26');click('slow');assert.equal(spoken.at(-1).speed,.55);assert.equal(spoken.at(-1).fr,'e accent aigu');spoken.at(-1).end();
click('select:39');click('play');assert.equal(spoken.at(-1).fr,'roue');spoken.at(-1).end();
cat('Verbs');assert.match(markup,/être/);const before=lab.stats().heard;
click('slow');assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();assert.equal(lab.stats().heard,before);
click('example');assert.equal(spoken.at(-1).fr,'Je suis ici.');click('stop');spoken.at(-1).end();assert.equal(lab.stats().heard,before);
click('all-examples');assert.equal(spoken.at(-1).fr,'Je suis ici.');spoken.at(-1).end();await new Promise(r=>setTimeout(r,10));assert.equal(spoken.at(-1).fr,"J'ai un livre.");click('stop');const n=spoken.length;spoken.at(-1).end();await new Promise(r=>setTimeout(r,10));assert.equal(spoken.length,n);
click('all-examples-slow');assert.equal(spoken.at(-1).speed,.55);click('stop');
click('again');assert.equal(lab.stats().again,2);click('filter');click('ready');assert.equal(lab.stats().ready,1);assert.match(markup,/No entries marked/);click('filter');
click('record');assert.match(markup,/Stop recording/);click('record');assert.match(markup,/blob:basic-clip/);assert.equal(lab.stats().recordings,1);click('delete');assert.doesNotMatch(markup,/blob:basic-clip/);
click('listen');assert.doesNotMatch(markup,/être/);assert.match(markup,/unlock the choices/);const checked=lab.stats().checks;click('answer:basic-0-0');assert.equal(lab.stats().checks,checked);click('play');spoken.at(-1).end();assert.match(markup,/to be/);click('answer:basic-0-0');assert.equal(lab.stats().correct,2);
click('next');click('play');spoken.at(-1).end();const options=[...markup.matchAll(/data-basic="answer:([^"]+)"/g)].map(m=>m[1]);click('answer:'+options.find(id=>id!=='basic-0-1'));assert.equal(lab.exportData().items['basic-0-1'].lastCorrect,false);assert.equal(lab.stats().again,2);
click('filter');click('play');spoken.at(-1).end();click('answer:basic-0-1');assert.match(markup,/Correct!/);assert.equal(lab.stats().again,1);click('repeat');assert.match(markup,/No entries marked/);click('filter');
cat('Simple conversations');click('all');assert.match(spoken.at(-1).fr,/Bonjour ! Comment allez-vous/);spoken.at(-1).end();await new Promise(r=>setTimeout(r,10));assert.match(spoken.at(-1).fr,/Comment vous appelez-vous/);click('stop');
// Position is never reported as a completed entry. Check independent recall, due and batch settings.
assert.match(markup,/Browsing position: item 1 of 43/);
click('dialogue');assert.doesNotMatch(markup,/Très bien, merci/);
click('prompt');assert.match(spoken.at(-1).fr,/Bonjour ! Comment allez-vous/);assert.doesNotMatch(spoken.at(-1).fr,/Très bien, merci/);
click('ready');assert.equal(lab.exportData().items['basic-v171-dialogue-0'].confidence,'new');
click('reveal');assert.match(markup,/Très bien, merci/);click('play');assert.equal(spoken.at(-1).fr,'Très bien, merci.');
click('again');assert.equal(lab.exportData().items['basic-v171-dialogue-0'].recalls,1);click('ready');assert.equal(lab.exportData().items['basic-v171-dialogue-0'].confidence,'again');
cat('Verbs');click('recall');assert.doesNotMatch(markup,/lang="fr-CA">être/);click('reveal');assert.match(markup,/lang="fr-CA">être/);
click('ready');const rate=lab.exportData().items['basic-0-0'];assert.equal(rate.recalls,1);assert.ok(rate.dueAt>Date.now());click('ready');assert.equal(lab.exportData().items['basic-0-0'].recalls,1);
events.change[0]({target:{id:'basic-size',value:'20'}});assert.equal(lab.exportData().batchSize,20);
click('repeat');cat('Numbers, dates & time');events.change[0]({target:{id:'basic-topic',value:'0–100'}});assert.match(markup,/item 1 of 101/);click('next-batch');assert.match(markup,/item 21 of 101/);assert.match(markup,/lang="fr-CA">vingt/);
// Basics-only reference disclosure and per-style audio; no scoring side effects.
cat('Everyday questions');
const q=basicQuestions.find(x=>x.fr==='Vous parlez français ?');
click('select:'+basicQuestions.indexOf(q));
assert.match(markup,/3 question styles/);
assert.match(markup,/Est-ce que vous parlez français/);assert.match(markup,/Parlez-vous français/);
const heardBeforeStyles=lab.stats().heard;
for(const [key] of BASIC_QUESTION_STYLE_LABELS){click('qstyle:'+q.id+':'+key);assert.equal(spoken.at(-1).fr,BASIC_QUESTION_STYLES[q.id][key]);spoken.at(-1).end();click('qstyle-slow:'+q.id+':'+key);assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end()}
assert.equal(lab.stats().heard,heardBeforeStyles);
click('recall');assert.doesNotMatch(markup,/basic-question-styles|Parlez-vous français/);const beforeHidden=spoken.length;click('qstyle:'+q.id+':inversion');assert.equal(spoken.length,beforeHidden);
click('reveal');assert.match(markup,/3 question styles/);
click('listen');assert.doesNotMatch(markup,/basic-question-styles|Parlez-vous français/);click('qstyle:'+q.id+':inversion');assert.equal(spoken.length,beforeHidden);
click('play');spoken.at(-1).end();click('answer:'+q.id);assert.match(markup,/3 question styles/);
click('repeat');cat('Verbs');assert.doesNotMatch(markup,/basic-question-styles/);
console.log('PASS: 104 Basics questions × 3 distinct styles, '+styleTokens+' mapped tokens, all audio variants, hidden answers and no progress inflation.');
// All 77 replies, including references to other topics, share their original IDs and audio/recall.
cat('Common phrases');events.change[0]({target:{id:'basic-topic',value:'Everyday replies'}});
assert.match(markup,/item 1 of 77/);assert.match(markup,/Je vais bien/);assert.match(markup,/Sound hint/);assert.match(markup,/Usage:/);
click('play');assert.equal(spoken.at(-1).fr,'Je vais bien.');spoken.at(-1).end();
click('slow');assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();
click('select:2');assert.match(markup,/Ça va bien/);
click('ready');assert.equal(lab.exportData().items['basic-3-12'].confidence,'ready');
const replySaved=lab.exportData();assert.equal(replySaved.replyFocus,true);
assert.equal(normalizeBasicProgress(replySaved).index,2);
assert.equal(normalizeBasicProgress(replySaved).category,'Common phrases');
assert.equal(normalizeBasicProgress(replySaved).itemId,'basic-3-12');
click('recall');assert.doesNotMatch(markup,/Ça va bien|Sound hint|Usage:/);
click('reveal');assert.match(markup,/Ça va bien/);assert.match(markup,/Usage:/);
click('listen');assert.doesNotMatch(markup,/Ça va bien|Usage:/);click('play');spoken.at(-1).end();
click('answer:basic-3-12');assert.match(markup,/Correct!/);
click('repeat');searchText='no question';events.submit[0]({target:{matches:()=>true},preventDefault(){}});
assert.match(markup,/item 1 of 3/);assert.match(markup,/Je n'ai pas de questions/);assert.doesNotMatch(markup,/Pas question !/);
click('clear-search');cat('Greetings & introductions');assert.ok(!lab.exportData().replyFocus);
assert.equal(lab.exportData().items['basic-3-12'].confidence,'ready');
assert.ok(lab.importData(replySaved));markup=lab.view();assert.match(markup,/item 3 of 77/);
console.log('PASS: 77 replies, 45 missing entries, 32 reused IDs, search aliases, normal/slow audio, hidden answers, shared Basics progress and reply-focus resume.');
// Vocabulary and Basics share the same 34 curated groups, with exactly one
// Basics ID per expression and no duplicate listening or confidence record.
assert.equal(BASIC_EXPRESSION_GROUPS.length,34);
assert.equal(new Set(BASIC_EXPRESSION_GROUPS.flatMap(g=>g.items.map(x=>x.id))).size,120);
assert.equal(BASIC_ITEMS.filter(x=>x.id.startsWith('basic-expression-')).length,61);
const normalizePhrase=s=>s.normalize('NFC').replace(/’/g,"'").toLowerCase().trim().replace(/[.!?\s]+$/g,'').replace(/\s+/g,' ');
for(const [i,g] of BASIC_EXPRESSION_GROUPS.entries()){
 assert.equal(g.members,EXPRESSION_GROUPS[i].members);
 for(const [k,m] of g.members.entries()){
  assert.equal(normalizePhrase(g.items[k].fr),normalizePhrase(m.fr));
  assert.equal(BASIC_ITEMS.find(x=>x.id===g.items[k].id),g.items[k]);
 }
}
cat('Verbs');click('expressions');
assert.match(markup,/Similar expressions/);assert.match(markup,/item 1 of 6/);
assert.match(markup,/Compare expressions &amp; play group/);assert.match(markup,/À tout à l’heure/);
assert.match(markup,/Choose according to when/);assert.match(markup,/Neutral; no specific time/);
const farewell=BASIC_EXPRESSION_GROUPS[0];
click('all-slow');
for(const m of farewell.members){
 assert.equal(spoken.at(-1).fr,m.fr);assert.equal(spoken.at(-1).speed,.55);
 spoken.at(-1).end();await new Promise(r=>setTimeout(r,5));
}
click('stop');
for(const g of BASIC_EXPRESSION_GROUPS){
 events.change[0]({target:{id:'basic-expression-group',value:g.id}});
 assert.match(markup,new RegExp('item 1 of '+g.members.length));
 for(const [i,m] of g.members.entries()){
  assert.ok(markup.includes(m.fr),m.fr);assert.ok(markup.includes(m.en),m.en);
  click('item:'+i);assert.equal(spoken.at(-1).fr,m.fr);spoken.at(-1).end();
  click('item-slow:'+i);assert.equal(spoken.at(-1).fr,m.fr);assert.equal(spoken.at(-1).speed,.55);spoken.at(-1).end();
 }
}
events.change[0]({target:{id:'basic-expression-group',value:'farewell'}});
const reused=farewell.items.find(x=>!x.id.startsWith('basic-expression-'));
click('select:'+farewell.items.indexOf(reused));click('ready');
assert.equal(lab.exportData().items[reused.id].confidence,'ready');
const expressionSaved=lab.exportData();assert.equal(expressionSaved.expressionFocus,'farewell');
assert.equal(normalizeBasicProgress(expressionSaved).itemId,reused.id);
click('recall');assert.doesNotMatch(markup,/lang="fr-CA"|Compare expressions &amp; play group/);
click('record');click('record');assert.match(markup,/blob:basic-clip/);click('delete');
click('reveal');assert.ok(markup.includes(farewell.members[farewell.items.indexOf(reused)].fr));click('ready');
click('listen');assert.doesNotMatch(markup,/lang="fr-CA"|Compare expressions &amp; play group/);
click('play');spoken.at(-1).end();
const expressionAnswers=[...markup.matchAll(/data-basic="answer:([^"]+)"/g)].map(m=>m[1]);
assert.equal(expressionAnswers.length,3);
assert.equal(expressionAnswers.filter(id=>farewell.items.some(x=>x.id===id)).length,1);
click('answer:'+reused.id);assert.match(markup,/Correct!/);
click('repeat');click('english');assert.doesNotMatch(markup,/Neutral; no specific time/);click('english');
cat(reused.category);assert.equal(lab.exportData().items[reused.id].confidence,'ready');assert.ok(!lab.exportData().expressionFocus);
assert.ok(lab.importData(expressionSaved));markup=lab.view();assert.match(markup,/See you soon \/ later/);
console.log('PASS: 34 shared expression groups, 120 unique entries, 59 reused IDs and 61 additions. All normal/slow audio, group queue, recall, recording, listening distractors, English toggle, progress and resume.');
assert.equal(levelEvents,0);assert.ok(saves>0);assert.match(lab.progress(),/shared progress/);assert.ok(lab.hasProgress());
const backup=lab.exportData();lab.leave();const restored=installBasics(opts);assert.deepEqual(restored.stats(),lab.stats());assert.equal(restored.exportData().itemId,backup.itemId);assert.equal(restored.importData({bad:true}),false);assert.equal(restored.importData(old),true);assert.equal(restored.stats().ready,1);
console.log('PASS: 1422 shared basic entries, 128 original IDs, 14 categories, '+words+' mapped French token occurrences; letter/sample audio, normal/slow and example queues, stale cancellation, recording count, self-ratings, listening gate, review, migration, backup and level isolation.');

