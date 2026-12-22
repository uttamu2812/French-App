import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ACADEMY_CURATED,ACADEMY_GROUPS,ACADEMY_LINKS,ACADEMY_TABLES} from '../modules/academy-data.js';
import {academyCourse,academyMaterial,academyQuestions,installAcademy} from '../modules/academy.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
const content=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url)));
const U=content.lessons.map(u=>({id:u.id,n:u.title,lv:u.level,d:u.description,c:u.cards.map(c=>({id:c.id,f:c.fr,e:c.en})),b:u.sentenceExercises.map(x=>[x.fr,x.en]),g:u.grammarDrills,guide:u.guide,notes:u.studyNotes}));
const levels=['A0','A1','A2','B1'],ids=levels.flatMap(l=>academyCourse(U,l).flatMap(g=>g.lessons.map(x=>x.u.id)));
assert.equal(ids.length,78);assert.equal(new Set(ids).size,78);assert.deepEqual(new Set(ids),new Set(U.map(u=>u.id)));
assert.equal(ids[0],'a0-alphabet-and-spelling');
for(const [id,links] of Object.entries(ACADEMY_LINKS)){assert.ok(U.some(u=>u.id===id));for(const link of links)assert.ok(link!==id&&U.some(u=>u.id===link))}
for(const u of U){const m=academyMaterial(u);assert.ok(m.goal&&m.rules.length&&m.examples.length,u.id);assert.ok(m.examples.every(e=>e[0]&&e[1]),u.id);assert.equal(m.expanded,!!ACADEMY_CURATED[u.id]);}
assert.ok(U.filter(u=>u.lv==='A0').every(u=>ACADEMY_CURATED[u.id]));
assert.equal(Object.keys(ACADEMY_CURATED).length,33);
assert.match(JSON.stringify(ACADEMY_TABLES['a1-articles']),/d’eau/);assert.match(JSON.stringify(ACADEMY_TABLES['a1-conjugation-er-verbs']),/nous commençons/);
const resolver=makeDictionaryResolver(JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))));let tokens=0;
for(const l of Object.values(ACADEMY_CURATED)){assert.ok(l.rules.length>=3&&l.exceptions.length>=1&&l.examples.length>=10&&l.checks.length>=3);for(const [f] of l.examples)for(const w of f.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){tokens++;const r=resolver(w);assert.ok(r?.item&&r.kind!=='variant','Unmapped model '+w)}}
for(const tables of Object.values(ACADEMY_TABLES))for(const t of tables)for(const r of t.rows)for(const i of t.audioColumns||[])for(const w of r[i].match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){tokens++;const d=resolver(w);assert.ok(d?.item&&d.kind!=='variant','Unmapped comparison '+w)}
// Every article form now has a bilingual, dictionary-mapped model in its own cell.
const articleTable=ACADEMY_TABLES['a1-articles'][0];
assert.equal(articleTable.rows.length,7);
assert.equal(articleTable.cellExamples.length,articleTable.rows.length);
const articleModels=[];
for(const [ri,r] of articleTable.cellExamples.entries()){
 assert.equal(r.length,articleTable.headers.length);
 assert.equal(r[0],null);
 for(const entries of r.slice(1)){
  assert.ok(entries.length,'Article cell has no example: row '+ri);
  for(const [fr,en] of entries){
   assert.ok(fr&&en);
   articleModels.push(fr);
   for(const w of fr.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){
    const d=resolver(w);assert.ok(d?.item&&d.kind!=='variant','Unmapped article model '+w);tokens++;
   }
  }
 }
}
assert.equal(articleModels.length,30);
for(const l of Object.values(ACADEMY_CURATED))for(const q of l.checks)if(!/^(?:No|Yes|Always|feminine|masculine|always plural)$/i.test(q.answer))for(const w of q.answer.match(/[\p{L}\p{M}]+(?:[’‘ʼ'‐‑–-][\p{L}\p{M}]+)*/gu)||[]){tokens++;const d=resolver(w);assert.ok(d?.item&&d.kind!=='variant','Unmapped correct rule form '+w)}
for(const u of U){const q=academyQuestions(u,true);for(const item of q){assert.ok(item.options.includes(item.answer));assert.equal(new Set(item.options).size,item.options.length);assert.ok(item.options.length>=2&&item.explanation)}}
let unit=U.find(u=>u.id==='a1-articles'),mode='lessonassessment',markup='',stored={},evidence=[],activity=0;
const opts={U,esc:String,getKnown:()=>new Set(),storage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},weak:{record:r=>evidence.push(r)},act:()=>activity++,toast(){},render:()=>markup=lab.checkView(unit,mode),getUnit:()=>unit,getMode:()=>mode,isActive:()=>true};
const lab=installAcademy(opts);
const cat=lab.catalog('A0','<details>Placement check</details>');assert.match(cat,/Alphabet and spelling/);assert.match(cat,/academy-roadmap-grid/);assert.match(cat,/Placement check/);assert.equal((cat.match(/data-a="open:/g)||[]).length,78);assert.equal((cat.match(/data-academy-level=/g)||[]).length,4);assert.match(cat,/data-a="resume143:all"/);assert.doesNotMatch(cat,/data-a="pathlevel:/);assert.doesNotMatch(cat,/academy-sidebar/);assert.match(lab.learn(unit),/Article comparison/);assert.match(lab.learn(unit),/d’eau/);assert.match(lab.examples(unit),/audio-slow/);
const articleMarkup=lab.learn(unit);
const articleRegion=articleMarkup.split('class="academy-table-scroll academy-article-table"')[1].split('</table>')[0];
assert.equal((articleRegion.match(/class="academy-article-example"/g)||[]).length,30);
assert.equal((articleRegion.match(/data-a="noteaudio:/g)||[]).length,30);
assert.equal((articleRegion.match(/data-a="pathslowaudio:/g)||[]).length,30);
for(const fr of articleModels){
 assert.ok(articleRegion.includes('noteaudio:'+encodeURIComponent(fr)),fr);
 assert.ok(articleRegion.includes('pathslowaudio:'+encodeURIComponent(fr)),fr);
}
assert.match(articleRegion,/Je vais au parc/);
assert.match(articleRegion,/Je viens du parc/);
assert.match(articleRegion,/Je ne bois pas d’eau/);
assert.match(articleRegion,/Un verre d’eau/);
assert.match(articleRegion,/I do not drink water/);
// Colour comparison: all gender forms and examples resolve and have real audio actions.
const colours=ACADEMY_TABLES['a0-colors'][0], colourUnit=U.find(u=>u.id==='a0-colors');
assert.equal(colours.rows.length,15);
assert.equal(colours.cellExamples.length,15);
const colourMarkup=lab.learn(colourUnit).split('class="academy-table-scroll academy-article-table"')[1].split('</table>')[0];
assert.equal((colourMarkup.match(/class="academy-article-example"/g)||[]).length,30);
assert.equal((colourMarkup.match(/data-a="noteaudio:/g)||[]).length,60);
assert.equal((colourMarkup.match(/data-a="pathslowaudio:/g)||[]).length,60);
for(const [i,row] of colours.rows.entries())for(const col of [1,2]){
 const form=row[col],[[fr,en]]=colours.cellExamples[i][col];assert.ok(en&&fr.endsWith(form));
 for(const f of [form,fr]){
  assert.ok(colourMarkup.includes('noteaudio:'+encodeURIComponent(f)),f);
  assert.ok(colourMarkup.includes('pathslowaudio:'+encodeURIComponent(f)),f);
  for(const w of f.match(/[\p{L}\p{M}]+/gu)||[]){const d=resolver(w);assert.ok(d?.item&&d.kind!=='variant','Unmapped colour model '+w);tokens++}
 }
}
for(const [en,m,f] of [['Blue','bleu','bleue'],['White','blanc','blanche'],['Purple','violet','violette'],['Orange','orange','orange'],['Brown (marron)','marron','marron']])assert.deepEqual(colours.rows.find(r=>r[0]===en),[en,m,f]);
assert.ok(academyQuestions(colourUnit).some(q=>q.answer==='des robes bleues'));
for(const u of U){
 const l=lab.learn(u),ex=lab.examples(u),m=academyMaterial(u);
 assert.equal((l.match(/class="academy-rule"/g)||[]).length,m.rules.length,u.id);
 assert.equal((l.match(/class="academy-exception"/g)||[]).length,m.exceptions.length,u.id);
 assert.equal((ex.match(/class="academy-example"/g)||[]).length,m.examples.length,u.id);
 assert.equal((ex.match(/data-a="noteaudio:/g)||[]).length,m.examples.length,u.id);
 assert.equal((ex.match(/data-a="pathslowaudio:/g)||[]).length,m.examples.length,u.id);
 const lesson=lab.view(u,'notes',l);
 assert.match(lesson,/<article class="academy-layout">/);
 assert.match(lesson,/<details class="academy-roadmap"><summary>Browse all lessons/);assert.equal((lesson.match(/data-academy-level=/g)||[]).length,4);
 assert.match(lesson,/role="navigation" aria-label="Lesson stages"/);
 assert.doesNotMatch(lesson,/<main|<aside|<nav\b/);
 assert.match(lesson,/aria-current="page"/);
 assert.match(lesson,/data-a="lessonTutor"/);
}

const questions=academyQuestions(unit,true);markup=lab.checkView(unit,mode);assert.doesNotMatch(markup,/role="status"/);
lab.handle('academynext');assert.match(lab.checkView(unit,mode),/Question 1\//);
for(let i=0;i<questions.length;i++){
 const q=questions[i];lab.handle('academyanswer',String(q.options.indexOf(q.answer)));assert.match(markup,/Correct!/);const n=activity;lab.handle('academyanswer','0');assert.equal(activity,n);lab.handle('academynext');
}
assert.match(markup,/Assessment complete/);assert.equal(lab.progress('A1'),1);assert.equal(lab.progress('A0'),0);assert.equal(lab.exportData().lessons[unit.id].best,1);assert.ok(evidence.length>0);
lab.view(unit,'examples','');assert.equal(lab.restore(unit),'examples');
const restored=installAcademy(opts);assert.equal(restored.restore(unit),'examples');assert.equal(restored.progress('A1'),1);
assert.equal(restored.importData({version:1,lessons:{[unit.id]:{stage:'lessonassessment',best:.5,attempts:2},fake:{best:1}}}),true);assert.equal(restored.exportData().lessons[unit.id].best,.5);assert.equal(restored.exportData().lessons.fake,undefined);
console.log('PASS: 78 stable IDs, course order, cross-links, 33 expanded guides, '+tokens+' mapped model token occurrences, comparison tables, hidden answers, single check evidence, level isolation, resume and backup restore.');
