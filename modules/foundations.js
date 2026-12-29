import {FOUNDATION_VERBS,FOUNDATION_CATEGORIES} from './foundations-data.js';
export const FD_TENSES=[
 ['present','Présent','Present','Now, habits or general facts.'],
 ['past','Passé composé','Completed past','Completed events: auxiliary + past participle.'],
 ['imperfect','Imparfait','Imperfect','Past habits, descriptions or ongoing background.'],
 ['near','Futur proche','Near future','Present of aller + infinitive: plans or intentions.'],
 ['future','Futur simple','Simple future','Future stem + endings: future events or predictions.'],
 ['conditional','Conditionnel','Conditional','Future stem + imperfect endings: would, politeness or hypothetical situations.']
];
export const FD_SUBJECTS=[
 ['je','I',0],['tu','you',1],['il','he',2],['elle','she',2],['on','we (on)',2],['nous','we',3],['vous','you (formal/plural)',4],['ils','they (m./mixed)',5],['elles','they (f.)',5]
];
const fdAvoir=['ai','as','a','avons','avez','ont'],fdEtre=['suis','es','est','sommes','êtes','sont'],fdAller=['vais','vas','va','allons','allez','vont'],fdRefl=['me','te','se','nous','vous','se'];
const fdIm=['ais','ais','ait','ions','iez','aient'],fdFut=['ai','as','a','ons','ez','ont'];
const fdVowel=s=>/^[aeiouyàâäéèêëîïôöùûüœh]/i.test(s);
const fdJoin=(a,b)=>a==='je'&&fdVowel(b)?"j’"+b:['me','te','se'].includes(a)&&fdVowel(b)?a[0]+'’'+b:a+' '+b;
export function fdConjugate(v,subject,tense,gender='m',vousPlural=false){
 const [s,,i]=FD_SUBJECTS.find(x=>x[0]===subject)||FD_SUBJECTS[0];
 const refl=v.reflexive?fdRefl[i]:'';
 const feminine=s==='elle'||s==='elles'||(['je','tu','nous','vous','on'].includes(s)&&gender==='f');
 const plural=i===3||i===5||(s==='vous'&&vousPlural);
 const pp=v.pp+(v.aux==='être'?(feminine?'e':'')+(plural?'s':''):'');
 let form;
 if(tense==='present')form=v.present[i];
 else if(tense==='past')form=(v.aux==='être'?fdEtre:fdAvoir)[i]+' '+pp;
 else if(tense==='imperfect'){
  let stem=v.imperfect;
  if(v.fr==='manger'&&[3,4].includes(i))stem='mang';
  if(v.fr==='commencer'&&[3,4].includes(i))stem='commenc';
  form=stem+fdIm[i];
 }else if(tense==='near')return fdJoin(s,fdAller[i]+' '+(refl?fdJoin(refl,v.inf):v.inf));
 else form=v.future+(tense==='future'?fdFut:fdIm)[i];
 return fdJoin(s,refl?fdJoin(refl,form):form);
}
function fdThird(en){const [a,...rest]=en.split(' ');return (a==='have'?'has':a==='do'?'does':a==='go'?'goes':a==='be'?'is':/[^aeiou]y$/.test(a)?a.slice(0,-1)+'ies':/(s|x|z|ch|sh)$/.test(a)?a+'es':a+'s')+(rest.length?' '+rest.join(' '):'')}
export function fdEnglish(v,s,tense){
 let sub={je:'I',tu:'you',il:'he',elle:'she',on:'we',nous:'we',vous:'you',ils:'they',elles:'they'}[s],third=['il','elle'].includes(s),be=sub==='I'?'am':third?'is':'are',was=sub==='I'||third?'was':'were';
 let base=v.en,past=v.past;
 if(v.fr==='se laver'){const self={I:'myself',you:'yourself',he:'himself',she:'herself',we:'ourselves',they:'themselves'}[sub];base='wash '+self;past='washed '+self}
 let verb;
 if(tense==='present')verb=base.startsWith('be ')?be+base.slice(2):base==='be'?be:third?fdThird(base):base;
 if(tense==='past')verb=past.startsWith('was')?was+past.slice(3):past;
 if(tense==='imperfect')verb='used to '+base;
 if(tense==='near')verb=be+' going to '+base;
 if(tense==='future')verb='will '+base;
 if(tense==='conditional')verb='would '+base;
 return (sub+' '+verb).replace(/^./,x=>x.toUpperCase());
}
const fdNorm=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?…,:;]+$/g,'').trim().replace(/\s+/g,' ');
const fdBare=s=>fdNorm(s).normalize('NFD').replace(/\p{M}/gu,'');
const fdDay=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const fdIntervals=[0,1,3,7,14,30];
const fdKey='parlons-foundations-v15';
export function foundationMinLevel(category,i,r){
 if(['A0','A1','A2','B1'].includes(r?.level))return r.level;
 const lv=['A0','A1','A2','B1'];
 if(category==='pronouns')return i<9?'A0':i<17?'A1':'A2';
 if(category==='articles')return i<7?'A0':i<14?'A1':'A2';
 if(category==='prepositions')return [0,1,2,4,5,6,10,11,12].includes(i)?'A0':i<13?'A1':i<17?'A2':'B1';
 if(category==='adjectives')return [0,1,2,9,11,12,13].includes(i)?'A0':'A1';
 if(category==='adverbs')return [6,7,8,9,12,13,14].includes(i)?'A0':i<12?'A1':'A2';
 if(category==='connectors')return i<3?'A0':i<7||i===10||i===11?'A1':i===9?'B1':'A2';
 if(category==='questions')return i<8?'A0':'A1';
 if(category==='phrases')return i<7||[13,14,16,17,18,19,20,21,23,24].includes(i)?'A0':r?.topic==='Feelings & opinions'?'B1':r?.topic==='Work & study'||r?.topic==='Appointments & services'||r?.topic==='Québec & Canadian French'?'A2':'A1';
 return lv[1]
}
export function foundationVerbLevel(v,t){
 const core=['être','avoir','aller','faire','manger','boire','parler','habiter','aimer','s’appeler','travailler','écouter','lire','regarder','jouer'];
 const a2=['connaître','croire','sentir','conduire','recevoir','se souvenir','se lever','se laver','vivre','préférer'];
 const verb=core.includes(v.fr)?0:a2.includes(v.fr)?2:1;
 const tense=({present:0,near:1,past:2,imperfect:2,future:2,conditional:3})[t]??1;
 return ['A0','A1','A2','B1'][Math.max(verb,tense)]
}
export function installFoundations({esc,say,stopAudio=()=>{},render,toast,weak,act,ai,isActive}){
 let pathLv=null,pathScope='cumulative';const pathRank=l=>['A0','A1','A2','B1'].indexOf(l);const pathAllows=l=>!pathLv||pathScope==='all'||(pathScope==='new'?l===pathLv:pathRank(l)<=pathRank(pathLv));let storage={items:{},days:{}};try{const x=JSON.parse(localStorage.getItem(fdKey)||'null');if(x?.items&&x?.days)storage=x}catch{}
 let batchEpoch=0,slowAudio=false,showRules=false,phraseTopic='all',phraseSearch='',cat='verbs',verb=FOUNDATION_VERBS.find(v=>v.fr==='être'),view='practice',focus='all',gender='m',vousPlural=false,hidden=false,enShow=false,revealed=new Set(),mode='fill',scope='selected',tenseFilter='present',person='all',question=null,answer='',result=null,hint=false,selectedReview=false,aiText='',aiBusy=false,stream=null,recorder=null,recUrl='',recStatus='',recordEpoch=0,lastId='';
 const save=()=>{try{localStorage.setItem(fdKey,JSON.stringify(storage))}catch{toast('Foundations progress could not be saved.')}};
 const categoryList=[['verbs','Verbs'],...Object.entries(FOUNDATION_CATEGORIES).map(([k,v])=>[k,v.title]),['mixed','Mixed practice']];
 const stats=()=>{const vals=Object.entries(storage.items).filter(([id,r])=>!pathLv||pathScope==='all'||(r.studyLevel&&pathAllows(r.studyLevel))).map(x=>x[1]);return {today:!pathLv||pathScope==='all'?(storage.days[fdDay()]||0):Object.entries(storage.levelDays?.[fdDay()]||{}).filter(([l])=>pathAllows(l)).reduce((n,[,v])=>n+v,0),mastered:vals.filter(r=>r.level>=4).length,due:vals.filter(r=>r.due<=Date.now()).length,seen:vals.length}};
 const toggle=(a,t,on)=>`<button type="button" class="${on?'fd-on':''}" aria-pressed="${on}" data-fd="${a}">${esc(t)}</button>`;
 const play=(t,slow=false,label='')=>`<button type="button" class="audio-icon ${slow?'audio-slow':'audio-play'}" data-fd="${slow?'slow':'audio'}" data-fd-text="${esc(t)}" aria-label="${esc(label||(slow?'Play slowly: ':'Listen: ')+t)}" title="${esc(label||(slow?'Slow audio: ':'Listen: ')+t)}"></button>`;
 const playBatch=(texts,label,caption="")=>`<button type="button" class="audio-icon audio-play fd-batch-play ${caption?"fd-batch-labeled":""}" data-fd="audio-batch" data-fd-text="${esc(JSON.stringify(texts))}" aria-label="${esc(label)}" title="${esc(label)}">${esc(caption)}</button>`;
 const stopPlayback=()=>{batchEpoch++;stopAudio()};
 const formsOf=text=>{const parts=text.split(/\s+\/\s+/);return parts.map((form,i)=>i&&parts[0].includes(' ')&&!form.includes(' ')?parts[0].slice(0,parts[0].lastIndexOf(' ')+1)+form:form)};
 const formsAudio=text=>text.split(/\s+\/\s+/).map((form,i)=>`<span class="fd-word" lang="fr-CA">${i?'<span class="fd-sep">/</span>':''}<strong>${esc(form)}</strong>${play(formsOf(text)[i].replace(/…$/,''))}</span>`).join('');
 const phraseTopics=[['all','All topics'],...[...new Set(FOUNDATION_CATEGORIES.phrases.items.map(r=>r.topic))].map(t=>[t,t])];
 const matchesPhrase=r=>(phraseTopic==='all'||r.topic===phraseTopic)&&(!phraseSearch||fdBare([r.fr,r.en,r.translation,r.topic].join(' ')).includes(fdBare(phraseSearch)));
 const phraseControls=()=>`<div class="fd-phrase-controls">${select('fd-phrase-topic','Phrase topic',phraseTopics,phraseTopic)}<label class="fd-field"><span>Search French or English</span><input id="fd-phrase-search" value="${esc(phraseSearch)}" placeholder="e.g. work, coffee, rendez-vous"></label><button data-fd="clear-phrase-filter">Clear</button><span class="mut">${FOUNDATION_CATEGORIES.phrases.items.filter(matchesPhrase).length} of ${FOUNDATION_CATEGORIES.phrases.items.length} phrases</span></div>`;
 const sentenceOf=r=>r.prompt.replace('___',r.answer).replace(/\s+([.!?])/g,'$1').replace(/([’'])\s+/g,'$1');
 const audioTools=()=>`<div class="fd-audio-tools" aria-label="French audio controls">${toggle('audio-rate',slowAudio?'Slow audio on':'Slow audio',slowAudio)}<button data-fd="audio-stop" aria-label="Stop audio">Stop audio</button></div>`;
 const select=(id,label,items,val)=>`<label class="fd-field"><span>${esc(label)}</span><select id="${id}">${items.map(([k,t])=>`<option value="${esc(k)}" ${k===val?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
 const verbOpts=FOUNDATION_VERBS.slice().sort((a,b)=>a.fr.localeCompare(b.fr,'fr')).map(v=>[v.fr,v.fr+' — '+v.en]);
 const tenseOpts=[['all','All six tenses'],...FD_TENSES.map(t=>[t[0],t[1]])];
 function cleanupAudio(){
  stopPlayback();recordEpoch++;const old=recorder;recorder=null;if(old&&old.state!=='inactive')try{old.stop()}catch{}
  stream?.getTracks().forEach(t=>t.stop());stream=null;
  if(recUrl)URL.revokeObjectURL(recUrl);recUrl='';recStatus='';
 }
 function resetQuestion(){cleanupAudio();question=null;answer='';result=null;hint=false;aiText='';aiBusy=false}
 function installQuestion(){
  const pool=[];
  const verbPool=scope==='all'||cat==='mixed'||selectedReview?FOUNDATION_VERBS:[verb];
  const tenses=FD_TENSES.filter(t=>tenseFilter==='all'||t[0]===tenseFilter);
  const subjects=FD_SUBJECTS.filter(s=>person==='all'||s[0]===person);
  if(cat==='verbs'||cat==='mixed'||selectedReview)for(const v of verbPool)for(const t of tenses)for(const [s] of subjects){
   const agreement=v.aux==='être'&&t[0]==='past'&&['je','tu','on','nous','vous'].includes(s);
   const variants=selectedReview&&agreement?['m','f']:[gender],pluralOptions=selectedReview&&agreement&&s==='vous'?[false,true]:[vousPlural];
   for(const g of variants)for(const vp of pluralOptions){
   const studyLevel=foundationVerbLevel(v,t[0]);if(!pathAllows(studyLevel))continue;const fr=fdConjugate(v,s,t[0],g,vp),en=fdEnglish(v,s,t[0]);
   pool.push({id:'v:'+v.fr+':'+s+':'+t[0]+':'+(agreement?g+(s==='vous'&&vp?'p':'s'):'') ,kind:'verb',studyLevel,fr,en,title:v.fr+' — '+v.en,desc:t[1]+' · '+t[2]+(agreement?' · '+(g==='f'?'feminine':'masculine/mixed')+(s==='vous'?(vp?' plural':' singular'):''):''),v,s,t,g,vp,rule:t[3]+' '+v.note});
   }
  }
  if((cat!=='verbs'||selectedReview)&&!(['transform','person-transform'].includes(mode)&&(cat==='mixed'||selectedReview)))for(const [k,c] of Object.entries(FOUNDATION_CATEGORIES))if(k===cat||cat==='mixed'||selectedReview)for(let i=0;i<c.items.length;i++){
   const r=c.items[i],studyLevel=foundationMinLevel(k,i,r);if(!pathAllows(studyLevel))continue;if(cat==='phrases'&&!selectedReview&&!matchesPhrase(r))continue;const fr=r.prompt.replace('___',r.answer).replace(/\s+([.!?])/g,'$1').replace(/([’'])\s+/g,'$1');
   pool.push({id:'g:'+k+':'+i,kind:'grammar',studyLevel,fr,en:r.translation,title:c.title,desc:r.en,r,rule:r.rule,category:k});
  }
  let candidates=pool.filter(q=>q.id!==lastId);
  if(selectedReview){candidates=candidates.filter(q=>storage.items[q.id]&&storage.items[q.id].due<=Date.now());if(!candidates.length)candidates=pool.filter(q=>storage.items[q.id]&&storage.items[q.id].due<=Date.now());if(!candidates.length){question=null;return}}
  else {let due=candidates.filter(q=>storage.items[q.id]?.due<=Date.now());if(due.length&&Math.random()<.65)candidates=due;}
  question=candidates[Math.floor(Math.random()*candidates.length)]||pool[0];lastId=question?.id||'';
  if(!question)return;
  if(mode==='person-transform'&&question.kind==='verb'){const from=FD_SUBJECTS.find(x=>x[0]!==question.s&&x[2]!==FD_SUBJECTS.find(z=>z[0]===question.s)[2]);question.from=fdConjugate(question.v,from[0],question.t[0],question.g,question.vp);question.fromT=from[0];}
  if(mode==='transform'&&question.kind==='verb'){const other=FD_TENSES.find(t=>t[0]!==question.t[0]&&t[0]==='present')||FD_TENSES[1];question.from=fdConjugate(question.v,question.s,other[0],question.g,question.vp);question.fromT=other[1]}
  if(mode==='choice'){
   let correct=question.kind==='verb'?question.fr:question.r.answer;
   let choices=question.kind==='verb'?FD_TENSES.map(t=>fdConjugate(question.v,question.s,t[0],question.g,question.vp)):FOUNDATION_CATEGORIES[question.category].items.map(r=>r.answer);
   choices=[...new Set(choices.filter(x=>fdNorm(x)!==fdNorm(correct)))].sort(()=>Math.random()-.5).slice(0,3);
   question.choices=[correct,...choices].sort(()=>Math.random()-.5);
  }
 }
 function compare(){
  const ts=FD_TENSES.filter(t=>focus==='all'||t[0]===focus),form=(s,t)=>fdConjugate(verb,s,t[0],gender,vousPlural);
  return `<section class="card fd-compare"><div class="fd-heading"><div><h2>Compare verb tenses</h2><p class="mut"><strong lang="fr-CA">${esc(verb.fr)}</strong> · ${esc(verb.en)} ${play(verb.fr)}</p></div><button class="pri" data-fd="practice">Practise this verb</button></div>
  <div class="fd-controls">${select('fd-verb','Verb',verbOpts,verb.fr)}${select('fd-focus','Tenses',tenseOpts,focus)}${select('fd-gender','Agreement',[['m','Masculine / mixed'],['f','Feminine']],gender)}${select('fd-vous','Vous',[['s','Singular'],['p','Plural']],vousPlural?'p':'s')}</div>
  <div class="fd-actions fd-compare-actions">${toggle('hide',hidden?'Reveal all':'Hide forms',hidden)}${toggle('english',enShow?'Hide English':'Show English',enShow)}${!hidden?`<span class="fd-batch">${playBatch(FD_SUBJECTS.flatMap(([s])=>ts.map(t=>form(s,t))),'Listen to all displayed forms','All forms')}</span>`:''}${audioTools()}</div>
  <p class="mut fd-scroll-hint">On a phone, swipe the comparison table sideways or choose a single tense above.</p><div class="fd-table-scroll" tabindex="0" role="region" aria-label="Conjugation table; scroll horizontally on narrow screens"><table class="fd-table ${focus==='all'?'fd-multi':'fd-single'}"><colgroup><col class="fd-pron-col">${ts.map(()=>'<col>').join('')}</colgroup><thead><tr><th scope="col">Pronoun</th>${ts.map(t=>`<th scope="col"><div class="fd-col-label"><span>${esc(t[1])}</span>${!hidden?playBatch(FD_SUBJECTS.map(([s])=>form(s,t)),'Listen to '+t[1]+' column'):''}</div><small>${esc(t[2])}</small></th>`).join('')}</tr></thead><tbody>${FD_SUBJECTS.map(([s,en])=>`<tr><th scope="row"><div class="fd-row-label"><span lang="fr-CA">${esc(s)}</span>${!hidden?playBatch(ts.map(t=>form(s,t)),'Listen to '+s+' row'):''}</div><small>${esc(en)}</small></th>${ts.map(t=>{const k=s+':'+t[0],fr=form(s,t);return !hidden||revealed.has(k)?`<td><div class="fd-form"><span lang="fr-CA">${esc(fr)}</span>${play(fr)}</div>${enShow?`<small>${esc(fdEnglish(verb,s,t[0]))}</small>`:''}</td>`:`<td><button class="fd-reveal" data-fd="reveal" data-fd-text="${k}" aria-label="Reveal ${s} ${t[1]}">Reveal</button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="fd-rule"><strong>${esc(verb.fr)} — ${esc(verb.en)}</strong><p>${esc(verb.note)}</p><details><summary>Agreement and English gloss notes</summary><p class="mut">For on meaning we, singular verb forms are used; participle agreement can vary with the intended people. The table uses singular on. English is a general gloss, not the only translation.</p></details></div>
  <details ${focus!=='all'?'open':''}><summary>When to use each tense</summary><div class="fd-tense-guide">${ts.map(t=>`<section><b>${esc(t[1])}</b><p>${esc(t[3])}</p>${!hidden?`<div lang="fr-CA">${esc(form('je',t))} ${play(form('je',t))}</div><small class="mut">${esc(fdEnglish(verb,'je',t[0]))}</small>`:''}</section>`).join('')}</div></details></section>`;
 }
 function reference(){
  const c=FOUNDATION_CATEGORIES[cat],rows=c.items.map((r,i)=>({r,i})).filter(({r})=>cat!=='phrases'||matchesPhrase(r));
  const visible=({i})=>!hidden||revealed.has('r'+i);
  const examples=rows.filter(visible).map(({r})=>sentenceOf(r));
  const entriesAndExamples=rows.flatMap(({r,i})=>[...formsOf(r.fr),...((!hidden||revealed.has('r'+i))?[sentenceOf(r)]:[])]);
  return `<section class="card fd-reference"><div class="fd-heading"><div><h2>${esc(c.title)}</h2><p class="mut">${esc(c.description)}</p></div><button class="pri" data-fd="practice">Practise</button></div>
  ${cat==='phrases'?phraseControls():''}<div class="fd-actions">${toggle('hide',hidden?'Reveal meanings':'Hide meanings',hidden)}${toggle('rules',showRules?'Hide rules':'Show rules',showRules)}${rows.length?`<span class="fd-batch">${playBatch(entriesAndExamples,'Listen to each entry and its visible example','All entries + examples')}</span>`:''}${examples.length?`<span class="fd-batch">${playBatch(examples,'Listen to examples only','Examples only')}</span>`:''}${audioTools()}</div>
  <div class="fd-reference-grid ${showRules?'fd-with-rules':''} ${hidden?'fd-hidden-meanings':''}" aria-label="${esc(c.title)} reference">
  <div class="fd-ref-header"><span>French</span><span>English</span><span>Example · listen & meaning</span>${showRules?'<span>Rule</span>':''}</div>
  ${rows.map(({r,i})=>{const visible=!hidden||revealed.has('r'+i),sentence=sentenceOf(r);return `<article class="fd-ref-row"><div class="fd-entry">${formsAudio(r.fr)}${pathLv?'<small class="fd-topic-tag">'+foundationMinLevel(cat,i,r)+'</small>':''}${cat==='phrases'&&phraseTopic==='all'?`<small class="fd-topic-tag">${esc(r.topic)}</small>`: ''}</div>${visible?`<div class="fd-meaning">${esc(r.en)}</div><div class="fd-example-cell"><div class="fd-example" lang="fr-CA"><span>${esc(sentence)}</span>${play(sentence)}</div><small class="mut">${esc(r.translation)}</small></div>${showRules?`<div class="fd-ref-rule">${esc(r.rule)}</div>`:''}`:`<div class="fd-hidden-cell"><button data-fd="reveal" data-fd-text="r${i}">Reveal meaning</button></div>`}</article>`}).join('')}</div></section>`;
 }
 function practice(){
  if(!question)installQuestion();
  const q=question;
  const qPrompt=!q?'':mode==='listen'?'Listen, then write the complete French sentence or form.':mode==='speak'?'Say the French aloud from the English cue.':mode==='person-transform'&&q.from?'Change '+q.fromT+' to '+q.s+'. Keep '+q.t[1]+'.':mode==='transform'&&q.from?'Change '+q.fromT+' to '+q.t[1]+'.':q.kind==='grammar'?'Complete the sentence.':`Conjugate ${q.s} · ${q.t[1]}.`;
  const expected=q&&(mode==='listen'||mode==='speak'||q.kind==='verb'?q.fr:q.r.answer);
  const feedback=result?`<div class="fd-feedback ${result.ok?'fd-good':'fd-bad'}" role="status"><strong>${result.pending?'Check your recall':result.ok?'Correct!':result.skip?'Review this form':result.accent?'Almost — check the accents':'Not quite yet'}</strong><div lang="fr-CA" class="fd-result">${esc(expected)} ${play(expected)} ${play(expected,true)}${expected!==q.fr?`<div class="fd-complete" lang="fr-CA">${esc(q.fr)} ${play(q.fr)} ${play(q.fr,true)}</div>`: ''}</div><p>${esc(q.en)}</p><p>${esc(q.rule)}</p>${mode==='speak'?'<small>Self-rated recall; not a pronunciation score.</small>':''}</div>`:'';
  return `<section class="card fd-practice"><div class="fd-heading"><div><h2>${selectedReview?'Due revision':'Active recall'}</h2><p class="mut">Try before revealing the answer. Mistakes are saved for revision.</p></div>${selectedReview?'<button data-fd="leave-review">End revision</button>':''}</div><div class="fd-controls">${select('fd-mode','Practice mode',[['fill','Type the answer'],['choice','Multiple choice'],['listen','Listen & type'],['speak','Speak & record'],...((cat==='verbs'||cat==='mixed'||selectedReview)?[['transform','Tense transformation'],['person-transform','Pronoun transformation']]:[])],mode)}${cat==='verbs'||cat==='mixed'||selectedReview?(cat==='verbs'&&!selectedReview?select('fd-scope','Verb range',[['selected','Selected verb'],['all','All '+FOUNDATION_VERBS.length+' verbs']],scope):'')+select('fd-tense','Tense to practise',tenseOpts,tenseFilter)+select('fd-person','Pronoun',[['all','All pronouns'],...FD_SUBJECTS.map(s=>[s[0],s[0]])],person):''}</div>${cat==='verbs'?select('fd-verb','Selected verb',verbOpts,verb.fr):cat==='phrases'?phraseControls():''}${audioTools()}${!q?'<p>No matching items for these filters. Change the filters or return to practice.</p>':`<div class="fd-question"><div class="fd-q-meta">${mode==='listen'?'Dictation':esc(q.title)} ${mode==='listen'?'':' · '+esc(q.kind==='verb'?q.desc:q.category)}</div><h3>${esc(qPrompt)}</h3>${mode==='listen'?`<div class="fd-actions">${play(q.fr)} <button data-fd="slow" data-fd-text="${esc(q.fr)}">Slow audio</button></div>`:mode==='speak'?`<p class="fd-cue">${esc(q.en)}</p>`:['transform','person-transform'].includes(mode)&&q.from?`<p class="fd-cue" lang="fr-CA">${esc(q.from)} ${play(q.from)}</p>`:q.kind==='grammar'?`<p class="fd-cue" lang="fr-CA">${esc(q.r.prompt)} ${play(q.r.prompt.replace(/___+/g,"…"),false,"Listen to the sentence with a blank")}</p><p class="mut">${esc(q.en)}</p>`:`<p class="fd-cue">${esc(q.en)}</p>`}${mode==='speak'?`<div class="fd-record"><div class="fd-actions"><button class="audio-icon audio-mic" data-fd="record" aria-label="Record your voice" ${recStatus==='Recording…'||recStatus==='Waiting for microphone…'?'disabled':''}></button><button data-fd="stop" ${recStatus==='Recording…'?'':'disabled'}>Stop</button><button data-fd="clear-record" ${recUrl?'':'disabled'}>Delete recording</button><span role="status">${esc(recStatus||'Optional local microphone recording')}</span></div>${recUrl?`<audio controls src="${esc(recUrl)}" aria-label="Your original voice"></audio>`:''}<p class="mut">Recordings stay in memory until retry or navigation. Listen back, reveal the French, then rate your recall.</p></div>${result?'':`<button class="pri" data-fd="speak-reveal">Reveal reference</button>`}${result?.pending?`<div class="fd-actions"><button class="pri" data-fd="self-good">I recalled it</button><button data-fd="self-miss">Need practice</button></div>`:''}`:mode==='choice'?`<div class="fd-choices">${(q.choices||[]).map((x,i)=>`<div class="fd-choice-row"><button class="opt" data-fd="choice" data-fd-text="${i}" ${result?'disabled':''}>${esc(x)}</button>${play(x)}</div>`).join('')}</div>`:`<form id="fd-answer-form"><label for="fd-answer">Your French answer</label><div class="fd-answer"><input autocomplete="off" autocapitalize="off" spellcheck="false" id="fd-answer" value="${esc(answer)}" ${result?'disabled':''} placeholder="Type in French"><button class="pri" type="submit" ${result?'disabled':''}>Check</button></div></form>`}${!result&&mode!=='speak'?'<div class="fd-actions"><button data-fd="hint">Hint</button><button data-fd="skip">Show answer</button></div>':''}${hint&&!result?`<p class="fd-rule">${esc(q.kind==='verb'?q.t[3]:q.r.rule)} First letter: ${esc(expected.slice(0,1).toUpperCase())}</p>`:''}${feedback}${result&&!result.pending?`<div class="fd-actions"><button class="pri" data-fd="next">Next question</button><button data-fd="retry">Retry</button><button data-fd="ai" ${aiBusy?'disabled':''}>${aiBusy?'Asking Camille…':'Ask Camille to explain'}</button></div>`:''}${aiText?`<p class="fd-rule" role="status">${esc(aiText)}</p>`:''}</div>`}</section>`;
 }
 function markup(){
  const st=stats();
  return `<div class="fd-lab"><header class="fd-head"><div><h1>Foundations Mastery</h1><p class="mut">Practise the core structures of everyday French.${pathLv?' · '+pathLv+' study path':''}</p></div><button data-fd="review" class="pri">Review due (${st.due})</button></header>
  ${pathLv?`<details class="fd-range" data-ui-section="foundation-range"><summary>Practice range</summary><div class="fd-controls path-foundation-scope">${select('fd-path-scope','Practice range',[['cumulative','Current + earlier levels'],['new','New '+pathLv+' targets'],['all','All content / earlier progress']],pathScope)}<p class="mut">The complete reference and six-tense comparison stay available at every level. Practice is filtered by your range.</p></div></details>`:''}<div class="fd-stats"><div><b>${st.today}</b><small>Today</small></div><div><b>${st.seen}</b><small>Practised</small></div><div><b>${st.mastered}</b><small>Mastered</small></div><div><b>${st.due}</b><small>Due</small></div></div>
  <div role="navigation" class="fd-categories" aria-label="Foundation topics">${categoryList.map(([k,t])=>toggle('cat:'+k,t,cat===k&&!selectedReview)).join('')}</div><div class="fd-actions fd-mode-bar">${toggle('practice','Active recall',view==='practice')}${cat!=='mixed'&&!selectedReview?toggle('learn',cat==='verbs'?'Compare six tenses':'Reference',view==='compare'):''}</div>
  ${view==='compare'&&cat==='verbs'?compare():view==='compare'&&cat!=='mixed'?reference():practice()}
  <details class="fd-backup"><summary>Foundations progress backup</summary><div class="fd-actions"><button data-fd="export">Export progress JSON</button><label>Restore Foundations progress (replaces this lab only) <input type="file" id="fd-import" accept="application/json"></label></div></details></div>`;

 }
 function grade(ok,skip=false,accent=false){
  if(!question||result&&!result.pending)return;
  const q=question,r=storage.items[q.id]||{level:0,attempts:0};r.studyLevel=q.studyLevel;r.attempts++;r.skills??={};const sr=r.skills[mode]??={attempts:0,correct:0};sr.attempts++;if(ok)sr.correct++;r.level=ok?Math.min(5,r.level+1):0;r.due=Date.now()+fdIntervals[r.level]*86400000;storage.items[q.id]=r;storage.days[fdDay()]=(storage.days[fdDay()]||0)+1;storage.levelDays??={};const ld=storage.levelDays[fdDay()]??={};ld[q.studyLevel]=(ld[q.studyLevel]||0)+1;save();
  const skill=mode==='speak'?'Speaking':mode==='listen'?'Listening':'Foundations';
  weak.record({level:q.studyLevel,fr:q.fr,prompt:q.id,answer:mode==='speak'?(ok?'Self-rated recalled':'Self-rated needs practice'):answer,skill,lesson:'Foundations Mastery',ok,reason:skip?'Answer revealed':mode==='speak'?'Self-rated recall':accent?'Accent/spelling mismatch':ok?'Correct recall':'Incorrect recall'});
  act(mode==='listen'?'lis':mode==='speak'?'spk':'learn');result={ok,skip,accent};render();
 }
 function check(){
  if(!question||result)return;const target=question.kind==='verb'||mode==='listen'?question.fr:question.r.answer;
  if(!answer.trim()){toast('Enter your answer first.');return}
  const isMatch=fdNorm(answer)===fdNorm(target);
  // Accepted alternate spelling of payer/essayer and préférer future forms.
  let alternate=false;
  if(question.kind==='verb'){
   const v=question.v.fr;let alt=target;
   if(v==='payer')alt=target.replace(/pai(e)/g,'pay$1');
   if(v==='essayer')alt=target.replace(/essai(e)/g,'essay$1');
   if(v==='préférer'&&['future','conditional'].includes(question.t[0]))alt=target.replace('préférer','préfèrer');
   alternate=alt!==target&&fdNorm(answer)===fdNorm(alt);
  }
  grade(isMatch||alternate,false,!isMatch&&!alternate&&fdBare(answer)===fdBare(target));
 }
 async function recordVoice(){
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){toast('Recording requires HTTPS and a supported browser.');return}
  cleanupAudio();const epoch=recordEpoch;recStatus='Waiting for microphone…';render();
  try{let s=await navigator.mediaDevices.getUserMedia({audio:true});if(epoch!==recordEpoch||!isActive()){s.getTracks().forEach(t=>t.stop());return}
   stream=s;const r=new MediaRecorder(s),chunks=[];recorder=r;
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   r.onstop=()=>{s.getTracks().forEach(t=>t.stop());if(epoch!==recordEpoch)return;stream=null;recorder=null;const blob=new Blob(chunks,{type:r.mimeType||chunks[0]?.type||'audio/webm'});if(blob.size){recUrl=URL.createObjectURL(blob);recStatus='Recording ready'}else recStatus='No audio captured';if(isActive())render()};
   r.onerror=()=>{if(epoch===recordEpoch){cleanupAudio();recStatus='Recording failed';if(isActive())render()}};
   r.start();recStatus='Recording…';render();
  }catch(e){if(epoch===recordEpoch){cleanupAudio();recStatus='Microphone unavailable or permission denied';if(isActive())render()}}
 }
 document.addEventListener('input',e=>{if(e.target.id==='fd-answer')answer=e.target.value;
   if(e.target.id==='fd-phrase-search'){const pos=e.target.selectionStart;phraseSearch=e.target.value;revealed.clear();resetQuestion();render();const el=document.getElementById('fd-phrase-search');el?.focus();el?.setSelectionRange(pos,pos)}
 });
 document.addEventListener('submit',e=>{if(e.target.id==='fd-answer-form'){e.preventDefault();check()}});
 document.addEventListener('change',async e=>{
  const x=e.target.id,val=e.target.value;if(!x.startsWith('fd-'))return;
  if(x==='fd-import'){
   if(!e.target.files?.[0])return;
   try{const z=JSON.parse(await e.target.files[0].text()),validObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
    if(!validObj(z.items)||!validObj(z.days)||!Object.entries(z.items).every(([k,r])=>/^[vg]:/.test(k)&&validObj(r)&&Number.isInteger(r.level)&&r.level>=0&&r.level<=5&&Number.isInteger(r.attempts)&&r.attempts>=0&&Number.isFinite(r.due)&&(!r.skills||validObj(r.skills)&&Object.values(r.skills).every(x=>validObj(x)&&Number.isInteger(x.attempts)&&Number.isInteger(x.correct)&&x.correct>=0&&x.attempts>=x.correct)))||!Object.values(z.days).every(n=>Number.isInteger(n)&&n>=0))throw Error();
    storage=z;save();resetQuestion();render();toast('Foundations progress restored.');
   }catch{toast('Invalid Foundations progress file. Existing progress was not changed.')}return
  }
  if(x==='fd-path-scope')pathScope=val;else if(x==='fd-verb')verb=FOUNDATION_VERBS.find(v=>v.fr===val)||verb;
  else if(x==='fd-focus')focus=val;else if(x==='fd-gender')gender=val;else if(x==='fd-vous')vousPlural=val==='p';
  else if(x==='fd-phrase-topic')phraseTopic=val;else if(x==='fd-mode')mode=val;else if(x==='fd-scope')scope=val;else if(x==='fd-tense')tenseFilter=val;else if(x==='fd-person')person=val;else return;
  revealed.clear();resetQuestion();render();
 });
 document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-fd]');if(!b)return;
  const a=b.dataset.fd,t=b.dataset.fdText;
  if(['audio','slow','audio-batch'].includes(a)){
   if(recorder?.state==='recording'||recStatus==='Finishing…'||recStatus==='Waiting for microphone…'){toast('Stop recording before playing audio.');return}
   stopPlayback();const rate=a==='slow'||slowAudio?0.55:undefined;
   if(a==='audio-batch'){const list=JSON.parse(t),epoch=batchEpoch;let i=0;const next=()=>{if(epoch===batchEpoch&&isActive()&&i<list.length)say(list[i++],rate,next)};next()}else say(t,rate);return}
  if(a==='audio-stop'){stopPlayback();return}
  if(a==='audio-rate'){stopPlayback();slowAudio=!slowAudio;render();return}
  if(a==='clear-phrase-filter'){phraseTopic='all';phraseSearch='';revealed.clear();resetQuestion();render();return}
  if(a==='rules'){showRules=!showRules;render();return}
  if(a==='export'){const u=URL.createObjectURL(new Blob([JSON.stringify(storage,null,2)],{type:'application/json'}));const l=document.createElement('a');l.href=u;l.download='parlons-foundations-progress.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
  if(a==='record'){recordVoice();return}if(a==='stop'){if(recorder?.state==='recording'){recStatus='Finishing…';recorder.stop();render()}return}
  if(a==='clear-record'){cleanupAudio();render();return}
  if(a.startsWith('cat:')){cat=a.slice(4);view=cat==='mixed'?'practice':view;selectedReview=false;hidden=false;revealed.clear();if(cat!=='verbs'&&cat!=='mixed'&&['transform','person-transform'].includes(mode))mode='fill';resetQuestion()}
  else if(a==='learn'){view='compare';selectedReview=false;resetQuestion()}
  else if(a==='practice'){if(view==='compare'&&cat==='verbs'){scope='selected';tenseFilter=focus;}view='practice';selectedReview=false;resetQuestion()}
  else if(a==='hide'){stopPlayback();hidden=!hidden;revealed.clear()}
  else if(a==='english')enShow=!enShow;
  else if(a==='reveal')revealed.add(t);
  else if(a==='review'){selectedReview=true;cat='mixed';view='practice';scope='all';tenseFilter=person='all';mode='fill';resetQuestion()}
  else if(a==='leave-review'){selectedReview=false;resetQuestion()}
  else if(a==='next'){resetQuestion()}
  else if(a==='retry'){const q=question;resetQuestion();question=q}
  else if(a==='hint')hint=true;
  else if(a==='choice'){if(result)return;answer=question.choices[Number(t)];check();return}
  else if(a==='skip'){grade(false,true);return}
  else if(a==='speak-reveal'){if(recorder?.state==='recording'||recStatus==='Waiting for microphone…'){toast('Stop recording before revealing the reference.');return}result={ok:false,skip:true,pending:true}}
  else if(a==='self-good'||a==='self-miss'){if(!result?.pending)return;grade(a==='self-good');return}
  else if(a==='ai'){
   if(aiBusy||!question||!result||result.pending)return;const q=question;aiBusy=true;render();
   try{const msg=await ai('Teach a beginner Canadian French. Explain this target briefly in English, including the grammar and whether the typed answer is an acceptable alternative. Do not claim to assess pronunciation. Target: '+JSON.stringify(q.fr)+'; English: '+JSON.stringify(q.en)+'; learner answer: '+JSON.stringify(answer));if(question===q)aiText=msg}
   catch{if(question===q)aiText='Camille requires a compatible Claude Artifact with AI enabled. Offline explanations remain available.'}
   finally{if(question===q){aiBusy=false;if(isActive())render()}}return
  }else return;
  render();
 });
 function openPracticeCategory(category){
  if(!categoryList.some(([id])=>id===category)||category==='mixed')return false;
  cat=category;view='practice';pathScope='cumulative';selectedReview=false;hidden=false;revealed.clear();
  mode='fill';scope='all';tenseFilter='all';person='all';focus='all';resetQuestion();return true;
 }
 return {view:markup,stats,openPracticeCategory,busy:()=>aiBusy,setLevel:l=>{pathLv=l;pathScope='cumulative';focus='all';tenseFilter=['A0','A1'].includes(l)?'present':'all';person='all';scope='selected';selectedReview=false;resetQuestion()},leave:cleanupAudio,openVerbs:()=>{cat='verbs';view='compare';selectedReview=false;hidden=false;revealed.clear();resetQuestion()}};
}
