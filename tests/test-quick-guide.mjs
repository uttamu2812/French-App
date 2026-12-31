import assert from 'node:assert/strict';
import fs from 'node:fs';
import {QUICK_GUIDE,renderQuickGuide} from '../modules/quick-guide.js';
import {makeDictionaryResolver} from '../modules/dictionary.js';
const resolve=makeDictionaryResolver(JSON.parse(fs.readFileSync(new URL('../data/dictionary.json',import.meta.url))));
const lessons=JSON.parse(fs.readFileSync(new URL('../data/content.json',import.meta.url))).lessons;
const practiceTargets=new Set(['verbs','articles','pronouns','prepositions','questions','question-words','adjectives','sentences','connectors','adverbs']);
let tokens=0,audio=0,linkCount=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
assert.equal(QUICK_GUIDE.length,9);
for(const topic of QUICK_GUIDE){
 const html=renderQuickGuide(topic.id,esc);
 assert.match(html,/<h1>Quick Guide<\/h1>/);
 assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);
 assert.equal((html.match(/<table class="qg-table"/g)||[]).length,topic.tables.length);
 assert.doesNotMatch(html,/data-a="pathlevel:/);
 assert.match(html,/<div class="qg-topics" role="navigation"/);
 assert.doesNotMatch(html,/<nav class="qg-topics"/);
 assert.ok(topic.links.some(([route])=>route.startsWith('qglesson:')));
 assert.ok(topic.links.some(([route])=>route.startsWith('qgpractice:')));
 for(const [route,label] of topic.links){
  const [kind,id]=route.split(':');
  assert.ok(kind==='qglesson'?lessons.some(l=>l.id===id):kind==='qgpractice'&&practiceTargets.has(id),route);
  assert.ok(html.includes('data-a="'+route+'">'+esc(label)+'</button>'));
  linkCount++;
 }
 assert.doesNotMatch(html,/data-a="tab:(?:learn|foundations|questions|sentences)"|>Open lessons</);
 for(const t of topic.tables)for(const row of t.rows){
  assert.equal(row.length,t.headers.length,t.title);
  for(const c of row)if(typeof c==='object'){
   for(const token of c.fr.match(/[\p{L}\p{M}]+(?:[’'\-][\p{L}\p{M}]+)*/gu)||[]){
    const hit=resolve(token);
    assert.ok(hit&&hit.kind!=='english','Missing French mapping: '+token);
    tokens++;
   }
   if(c.audio){assert.ok(html.includes('data-a="noteaudio:'+esc(encodeURIComponent(c.fr))+'"'));audio++;}
  }
 }
}
const regular=QUICK_GUIDE[0].tables[0].rows;
assert.deepEqual(regular[3].slice(1).map(x=>x.fr),['nous parlons','nous finissons','nous attendons']);
assert.deepEqual(regular[5].slice(1).map(x=>x.fr),['ils parlent','ils finissent','ils attendent']);
const tenses=QUICK_GUIDE[0].tables[2].rows;
assert.deepEqual(tenses[1].slice(2,5).map(x=>x.fr),['j’ai parlé','j’ai fini','j’ai attendu']);
assert.deepEqual(tenses[4].slice(2,5).map(x=>x.fr),['je parlerai','je finirai','j’attendrai']);
assert.deepEqual(tenses[5].slice(2,5).map(x=>x.fr),['je parlerais','je finirais','j’attendrais']);
const matrices=QUICK_GUIDE[0].tables.filter(t=>t.matrix);
assert.deepEqual(matrices.map(t=>t.matrix),['parler','finir','attendre']);
const expectedSubjects=['je','tu','il','elle','on','nous','vous','ils','elles'];
const expectedForms={
 parler:['tu parles','tu as parlé','tu parlais','tu vas parler','tu parleras','tu parlerais'],
 finir:['nous finissons','nous avons fini','nous finissions','nous allons finir','nous finirons','nous finirions'],
 attendre:['elles attendent','elles ont attendu','elles attendaient','elles vont attendre','elles attendront','elles attendraient']
};
const exampleIndices=[1,5,8];
for(const [i,matrix] of matrices.entries()){
 assert.equal(matrix.headers.length,7);
 assert.deepEqual(matrix.rows.map(r=>r[0].fr),expectedSubjects);
 assert.deepEqual(matrix.rows[exampleIndices[i]].slice(1).map(c=>c.fr),expectedForms[matrix.matrix]);
 assert.ok(matrix.rows.every(r=>r.slice(1).every(c=>c.audio)));
 assert.equal(matrix.rows.flatMap(r=>r.slice(1)).length,54);
}
const matrixHTML=renderQuickGuide('verbs',esc);
assert.match(matrixHTML,/All pronouns · all six tenses/);
assert.match(matrixHTML,/data-qg-matrix="parler" data-ui-section="qg-matrix-parler" open/);
assert.match(matrixHTML,/data-qg-matrix="finir" data-ui-section="qg-matrix-finir">/);
assert.match(matrixHTML,/data-qg-matrix="attendre" data-ui-section="qg-matrix-attendre">/);
// Dedicated selection guide: all four definite-article combinations plus quantity;
 // separate contracted forms from the uncontracted article and object-pronoun cases.
const choice=QUICK_GUIDE.find(t=>t.id==='preposition-choice');
assert.equal(choice.tables.length,8);
const patterns=choice.tables[1].rows.map(r=>r.map(c=>c.fr));
assert.deepEqual(patterns,[
 ['le marché','au marché','du marché','du pain'],
 ['la gare','à la gare','de la gare','de la soupe'],
 ['l’école','à l’école','de l’école','de l’eau'],
 ['les magasins','aux magasins','des magasins','des pommes']
]);
const contrast=choice.tables[2].rows;
assert.deepEqual(contrast[0].map(c=>c.fr),['Je vais au café.','Je viens du café.','Je bois du café.']);
assert.deepEqual(contrast[3].map(c=>c.fr),['Je parle aux enfants.','Je parle des enfants.','J’ai des enfants.']);
const choiceFrench=new Set(choice.tables.flatMap(t=>t.rows.flatMap(r=>r.filter(c=>typeof c==='object').map(c=>c.fr))));
for(const example of ['Un verre d’eau.','Je n’ai pas d’argent.','Je veux de l’eau.','Je rentre de l’école.','Ce n’est pas du café.','au Canada','en Inde','à Québec','au Québec','Je vais en train.','Je vais à pied.','Je termine en dix minutes.','Je pars dans dix minutes.','Je parle en français.','Je voyage au printemps.','J’ai besoin de le voir.','J’apprends à le faire.','J’en ai trois.','J’y vais.','Je lui parle.'])assert.ok(choiceFrench.has(example),example);
assert.ok(choice.tables[4].rows.some(r=>r[1].fr==='chez le médecin'));
assert.ok(choice.tables.every(t=>t.rows.every(r=>r.filter(c=>typeof c==='object').every(c=>c.en&&c.audio))));
assert.equal(linkCount,44);
console.log('Direct Quick Guide shortcuts:',linkCount);
console.log('Quick Guide:',QUICK_GUIDE.length,'topics,',QUICK_GUIDE.reduce((n,t)=>n+t.tables.length,0),'tables,',tokens,'mapped French token instances,',audio,'playable cells.');
