import {importantVocabulary,importantIds} from './important-vocabulary.js';
// Vocabulary practice uses canonical word IDs. Self-rated recall is deliberately
// independent of checked-answer mastery and does not certify pronunciation.
import {createGuideRecorder} from './guided.js';
const vocabNorm=s=>String(s??'').normalize('NFC').toLocaleLowerCase('fr-CA').replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
const vocabBase=s=>vocabNorm(s).replace(/^(?:le |la |les |un |une |des |du |de la |l')/,'');
const vocabSearch=s=>vocabNorm(s).normalize('NFD').replace(/\p{M}/gu,'');
const vocabDay=()=>Math.floor(Date.now()/86400000);
const curatedSkill=(w,k)=>w.important&&w.fr==='l’'&&['Listening','Speaking','Pronunciation'].includes(k)?'Recognition':k;
const curatedAudio=w=>w.important&&w.fr==='l’'?'l’école':w.fr;
const VOCAB_ESSENTIALS='bonjour|merci|s’il vous plaît|pardon|oui|non|être|avoir|aller|faire|pouvoir|vouloir|devoir|savoir|voir|dire|venir|prendre|mettre|donner|parler|comprendre|écouter|entendre|manger|boire|travailler|habiter|aimer|apprendre|acheter|chercher|trouver|partir|arriver|attendre|demander|répondre|penser|lire|écrire|ouvrir|fermer|finir|choisir|je|vous|nous|il|elle|ils|elles|on|qui|quoi|où|quand|comment|pourquoi|combien|et|ou|mais|avec|sans|pour|dans|sur|sous|chez|à|de|ici|là|maintenant|aujourd’hui|demain|hier|toujours|souvent|jamais|très|beaucoup|peu|bien|mal|grand|petit|bon|mauvais|nouveau|vieux|facile|difficile|chaud|froid|content|fatigué|maison|travail|école|famille|ami|enfant|temps|jour|heure|semaine|mois|année|eau|pain|café|repas|argent|prix|train|bus|voiture|rue|ville|magasin|médecin|question|réponse|problème|besoin|aide|nom|adresse|téléphone'.split('|').map(vocabBase);
// Curated links, not automatically guessed synonyms. Topic sets come from the
// existing library and are explicitly marked as topic associations.
const VOCAB_LINKS=[
 ['Work · word family','travail','travailler:Family|travailleur:Family|emploi:Related|bureau:Related|collègue:Related|employeur:Related'],
 ['Food & meals','repas','déjeuner:Meal|dîner:Meal|souper:Meal|pain:Food|eau:Drink|café:Drink'],
 ['Learning','apprendre','étudier:Related|étude:Family (étudier)|école:Related|professeur:Related|comprendre:Related'],
 ['Communication','parler','parole:Family|dire:Related|écouter:Related|entendre:Related|conversation:Related|question:Related|réponse:Related'],
 ['Travel','voyage','voyager:Family|voyageur:Family|train:Related|avion:Related|billet:Related|gare:Related'],
 ['Shopping','acheter','achat:Family|vendre:Related|vente:Related|prix:Related|payer:Related|magasin:Related'],
 ['Reading & writing','lire','lecture:Family|lecteur:Family|livre:Related|écrire:Related|écriture:Related'],
 ['Cooking','cuisine','cuisiner:Family|cuisinier:Family|recette:Related|préparer:Related|manger:Related'],
 ['Health','santé','malade:Related|maladie:Related|médecin:Related|hôpital:Related|soigner:Related'],
 ['Family','famille','parent:Related|enfant:Related|mère:Related|père:Related|frère:Related|sœur:Related'],
 ['Size','grand','petit:Opposite (size)|gros:Related|long:Related|court:Contrast with long (short sense)'],
 ['Temperature','chaud','froid:Opposite|chaleur:Family|chauffer:Family|été:Related|hiver:Related'],
 ['Speed','rapide','lent:Opposite|vite:Related|lentement:Contrast|rapidement:Family'],
 ['Difficulty','facile','difficile:Opposite|facilement:Family|difficulté:Related|simple:Near synonym (some contexts)'],
 ['Happiness','content','heureux:Near synonym|triste:Opposite feeling|joie:Related|sourire:Related'],
 ['Time & dates','heure','jour:Related|minute:Related|semaine:Related|mois:Related|année:Related'],
 ['Direction & location','aller','venir:Contrast|partir:Related|arriver:Contrast|entrer:Related|sortir:Contrast'],
 ['More / less','beaucoup','peu:Contrast|plus:Related|moins:Contrast|assez:Related|trop:Related'],
 ['Help & understanding','aide','aider:Family|comprendre:Related|expliquer:Related|répéter:Related|demander:Related'],
 ['Possession & need','avoir','avoir besoin de:Expression|avoir faim:Expression|avoir soif:Expression|avoir peur:Expression|avoir raison:Expression'],
 ['Movement','marcher','marche:Conjugated form|courir:Related|promenade:Related|se promener:Related'],
 ['Weather','pluie','pleuvoir:Family|neige:Related|neiger:Related|soleil:Related|vent:Related'],
 ['Open / closed','ouvrir','fermer:Opposite|ouvert:Family|fermé:Contrast|ouverture:Family'],
 ['New / old','nouveau','ancien:Contrast|vieux:Contrast'],
];
export function vocabEssentialWords(words){
 const rank=new Map(VOCAB_ESSENTIALS.map((s,i)=>[s,i]));
 return words.filter(w=>rank.has(vocabBase(w.fr))||importantIds.has(w.id)).sort((a,b)=>(rank.get(vocabBase(a.fr))??99999)-(rank.get(vocabBase(b.fr))??99999)||['A0','A1','A2','B1'].indexOf(a.lv)-['A0','A1','A2','B1'].indexOf(b.lv));
}
export function vocabUnique(words){
 const seen=new Set(),ids=new Set();return words.filter(w=>{const key=vocabNorm(w.fr)+'|'+vocabNorm(w.en);if(seen.has(key)||ids.has(w.id))return false;seen.add(key);ids.add(w.id);return true});
}
export function vocabPlan({words,stats,self={},fresh=15,review=10,skill='Mixed',today=vocabDay()}){
 const known=w=>!!stats[w.id]||!!self[w.id],due=w=>self[w.id]?.lastAt>(stats[w.id]?.lastAt||0)?self[w.id].due:(stats[w.id]?.due??self[w.id]?.due??Infinity);
 const unique=vocabUnique(words), old=unique.filter(w=>known(w)&&due(w)<=today).sort((a,b)=>due(a)-due(b)).slice(0,review);
 const priority=vocabEssentialWords(unique),rank=new Map(priority.map((w,i)=>[w.id,i]));
 const novel=unique.filter(w=>!known(w)).sort((a,b)=>(rank.get(a.id)??99999)-(rank.get(b.id)??99999)||['A0','A1','A2','B1'].indexOf(a.lv)-['A0','A1','A2','B1'].indexOf(b.lv)).slice(0,fresh);
 return [...old,...novel].map((w,i)=>({id:w.id,skill:curatedSkill(w,skill==='Mixed'?['Listening','Speaking','Recognition','Spelling'][i%4]:skill),study:!known(w),done:false}));
}
export function vocabLinkGroups(words){
 const byBase=new Map();for(const w of words){const k=vocabBase(w.fr);if(!byBase.has(k))byBase.set(k,[]);byBase.get(k).push(w)}
 const choose=fr=>{const options=byBase.get(vocabBase(fr))||[];if(['déjeuner','dîner','souper'].includes(fr))return options.find(w=>w.id.startsWith('qc'))||options[0];if(fr==='livre')return options.find(w=>w.ty==='N'&&/book/i.test(w.en))||options.find(w=>/book/i.test(w.en));return options[0]};
 const fixed=VOCAB_LINKS.map(([title,anchor,links],i)=>({id:'link-'+i,title,anchor,items:[[anchor,'Focus'],...links.split('|').map(x=>x.split(':'))].flatMap(([fr,relation])=>{const w=choose(fr);return w?[{w,relation}]:[]})})).filter(g=>g.items.length>=2);
 const topics=new Map();for(const w of vocabUnique(words)){if(!w.tp)continue;if(!topics.has(w.tp))topics.set(w.tp,[]);topics.get(w.tp).push({w,relation:'Topic'})}
 return [...fixed,...[...topics].sort(([a],[b])=>a.localeCompare(b)).map(([title,items])=>({id:'topic:'+title,title,anchor:title,items}))];
}
export function installVocabularyLab({all,db,save,esc,say,stopAudio,record,weak,act,render,pool,gender,example,isActive,openDaily,ai,recorder=createGuideRecorder()}){
 const e=esc, lab=db.vocabLab&&db.vocabLab.version===1?db.vocabLab:(db.vocabLab={version:1,self:{},session:null});lab.self??={};
 let source='All words',fresh=15,review=10,skill='Mixed',group='',search='',page=0,notice='',clip='',epoch=0,contextEpoch=0,playing=false,showModel=false,contextDraft='',contextFeedback='',contextBusy=false,listenReady=false;
 const buttons=(a,t,extra='')=>`<button type="button" data-vlab="${e(a)}" ${extra}>${e(t)}</button>`;
 const opt=(key,values,value)=>`<select data-vlab-field="${key}" aria-label="${key}">${values.map(v=>`<option ${String(v)===String(value)?'selected':''}>${e(v)}</option>`).join('')}</select>`;
 const modelAudio=(key,text)=>`<button type="button" class="audio-icon audio-play" data-vlab="${e(key)}" aria-label="${e(text)}"></button><button type="button" class="audio-icon audio-slow" data-vlab="${e(key+':slow')}" aria-label="${e(text+' slowly')}"></button>`;
 const words=()=>all(), lookup=id=>(lab.session?.title?.startsWith('Important vocabulary')?importantVocabulary(words()):words()).find(w=>w.id===id)||words().find(w=>w.id===id);
 const known=w=>!!db.words[w.id]||!!lab.self[w.id],due=w=>known(w)&&(lab.self[w.id]?.lastAt>(db.words[w.id]?.lastAt||0)?lab.self[w.id].due:(db.words[w.id]?.due??lab.self[w.id]?.due??Infinity))<=vocabDay();
 const needs=w=>known(w)&&(lab.self[w.id]?.lastAt>(db.words[w.id]?.lastAt||0)?lab.self[w.id].last===false:db.words[w.id]?.streak===0);
 const selected=()=>source==='Current filters'?pool():source==='Important vocabulary'?importantVocabulary(words()):source==='Essentials'?vocabEssentialWords(words()):source==='Favorites'?words().filter(w=>db.favorites.includes(w.id)):source==='Needs practice'?words().filter(needs):source==='Due for review'?words().filter(due):words();
 const safeRender=()=>{if(isActive())render()};
 function halt(){epoch++;playing=false;stopAudio?.();document.querySelector('.vl-task audio')?.pause?.()}
 function leave(){contextEpoch++;halt();recorder.abort();if(clip)URL.revokeObjectURL(clip);clip='';notice='';showModel=false;contextDraft='';contextFeedback='';contextBusy=false;listenReady=false}
 function setSession(items,title){leave();lab.session={date:vocabDay(),title,items};save()}
 function active(){const s=lab.session;if(!s||!Array.isArray(s.items))return null;return s.items.find(x=>!x.done&&lookup(x.id))||null}
 function plan(){setSession(vocabPlan({words:selected(),stats:db.words,self:lab.self,fresh,review,skill}),source)}
 function practiceGroup(ws,title){if(lab.session?.items.some(x=>!x.done)&&typeof confirm==='function'&&!confirm('Replace this unfinished batch? Completed results stay saved.'))return;setSession(vocabUnique(ws).map((w,i)=>({id:w.id,skill:curatedSkill(w,['Listening','Speaking','Recognition','Spelling'][i%4]),study:!known(w),done:false})),title);openDaily()}
 function feedback(t,w){return t.done===true?`${t.result==='skip'?'Skipped — no score.':t.result==='self-good'?'Self-rated recall: remembered.':t.result==='self-repeat'?'Self-rated recall: practise again.':t.result==='correct'?'Correct.':'Compare with the model.'} ${w.fr} — ${w.en}${t.skill==='Gender'?' · '+gender(w):''}`:''}
 function task(t,w){
  const ex=example(w),study=t.study&&!t.ready,pron=t.skill==='Pronunciation'||t.skill==='Speaking';
  let prompt=study?'Learn the word, listen and repeat before recalling it.':t.skill==='Listening'?'Listen, then type the French word or phrase.':t.skill==='Recognition'?'Type the English meaning.':t.skill==='Gender'?'Choose the noun’s gender.':t.skill==='Pronunciation'?'Listen, record and compare your voice.':t.skill==='Context'?'Say or write a sentence using this word; compare with an example if available.':t.skill==='Speaking'?'Say the French word from its English meaning.':'Write the French word from its English meaning.';
  let shown=study||t.skill==='Recognition'||t.skill==='Gender'||t.skill==='Context'||t.skill==='Pronunciation';
  return `<section class="card vl-task"><div class="row"><strong>${e(t.skill)}</strong><span class="mut">${study?'Learn first':t.study?'New word · recall':'Revision'}</span></div><p>${e(prompt)}</p>${!study&&t.skill==='Listening'&&!listenReady?'<p class="mut">Finish listening to enable Check.</p>':''}<div class="vl-target">${shown?`<strong lang="fr-CA">${e(t.skill==='Gender'?vocabBase(w.fr):w.fr)}</strong>`:''}${study||!shown&&t.skill!=='Listening'||t.skill==='Pronunciation'||t.skill==='Context'||showModel?`<span>${e(w.en)}</span>`:''}${showModel&&!shown?`<strong lang="fr-CA">${e(w.fr)}</strong>`:''}</div>${(study||t.skill==='Listening'||t.skill==='Pronunciation'||showModel||t.skill==='Context')?modelAudio('reference','Listen to French model'):''}
  ${study?`${ex?`<p>${e(ex[0])} — ${e(ex[1])}</p>`:''}${buttons('ready','Ready to recall','class="pri"')}`:pron?`<div class="row">${buttons(recorder.active()?'stop-record':'record',recorder.active()?'■ Stop recording':'🎙 Record my voice')}${buttons('reveal','Show model / compare')}${clip?buttons('delete-clip','Delete recording'):''}</div>${clip?`<audio controls src="${e(clip)}" preload="metadata"></audio>`:''}<p class="mut" role="status">${e(notice||'Recording stays in this browser session. Compare by ear; no acoustic score.')}</p>${showModel?`<div class="row">${buttons('self-good',t.skill==='Pronunciation'?'Sounds close':'I remembered','class="pri"')}${buttons('self-repeat','Practise again')}</div>`:''}`:t.skill==='Context'?`<textarea id="vl-context" aria-label="Your French sentence" placeholder="Your sentence">${e(contextDraft)}</textarea><div class="row">${buttons('reveal','Compare with model')}${ai?buttons('context-check',contextBusy?'Waiting for Camille…':'Check with Camille (optional)',contextBusy?'disabled':''):''}${showModel?`${buttons('self-good','My sentence works')}${buttons('self-repeat','Practise again')}`:''}</div>${showModel?(ex?`<p>${e(ex[0])} — ${e(ex[1])}</p>`:'<p class="mut">No verified sentence for this entry. Use the existing Sentence coach for Claude feedback.</p>'):''}${contextFeedback?`<p class="vl-feedback" role="status">${e(contextFeedback)}</p>`:''}`:t.skill==='Gender'?`<div class="row">${buttons('gender:masculine','Masculine')}${buttons('gender:feminine','Feminine')}</div>`:`<div class="row"><input id="vl-answer" placeholder="Your answer" aria-label="Your answer" autocomplete="off">${buttons('check','Check','class="pri"'+(t.skill==='Listening'&&!listenReady?' disabled':''))}</div>`}
  <div class="row">${buttons('skip','Skip / show answer')}</div></section>`
 }
 function daily(){
  const s=lab.session,t=active(),w=t&&lookup(t.id),last=s?.items?.filter(x=>x.done).at(-1),previous=last&&lookup(last.id),done=s?.items?.filter(x=>x.done).length||0;
  return `<section class="card vl-setup"><h2>Daily vocabulary practice</h2><p class="mut">Learn new words, then recall them without the answer. Review previously studied words when due. Choose any level through library filters.</p><div class="vl-config"><label>Collection${opt('source',['All words','Current filters','Important vocabulary','Essentials','Favorites','Due for review','Needs practice'],source)}</label><label>New words${opt('fresh',[0,5,10,15,20],fresh)}</label><label>Review words${opt('review',[0,5,10,15,20],review)}</label><label>Skill${opt('skill',['Mixed','Listening','Speaking','Pronunciation','Spelling','Recognition','Gender','Context'],skill)}</label></div><div class="row">${buttons('start',s?'Replace batch':'Start batch','class="pri"')}${buttons('essentials','Everyday essentials')}<button data-master="vm:Practice">Free practice (existing modes)</button></div></section>
  ${s?`<div class="vl-progress" aria-live="polite"><strong>${e(s.title)} · ${done}/${s.items.length}</strong><progress max="${Math.max(1,s.items.length)}" value="${done}"></progress></div>${previous?`<p class="vl-feedback" role="status">${e(feedback(last,previous))} ${modelAudio('last','Listen to previous answer')}</p>`:''}${w?task(t,w):`<section class="card"><h2>${s.items.length?'Batch complete':'No matching words for this batch'}</h2><p>${s.items.length?`${s.items.filter(x=>x.result==='correct').length} checked correct · ${s.items.filter(x=>x.result==='incorrect').length} checked incorrect · ${s.items.filter(x=>x.result?.startsWith('self-')).length} self-rated · ${s.items.filter(x=>x.result==='skip').length} skipped`:'Try another collection or add review words.'}</p><button data-master="vm:Revision">Review weak and due words</button></section>`}`:''}`
 }
 function revision(){const d=words().filter(due),n=words().filter(needs),checked=words().filter(w=>db.words[w.id]),self=words().filter(w=>lab.self[w.id]);const skills={};for(const w of checked)for(const [k,r] of Object.entries(db.words[w.id]?.skills||{})){const t=skills[k]??={ok:0,total:0};t.ok+=r.ok||0;t.total+=r.total||0}
 return `<section class="card"><h2>Smart revision</h2><div class="vm-metrics"><div>Due now <strong>${d.length}</strong></div><div>Needs practice <strong>${n.length}</strong></div><div>Checked words <strong>${checked.length}</strong></div><div>Self-rated words <strong>${self.length}</strong></div></div><div class="row">${buttons('revise','Practise due words','class="pri"')}${buttons('weak','Practise weak words')}</div><p class="mut">Checked answers and self-ratings are separate. Unseen words are not overdue.</p><div class="vl-skill-grid">${Object.entries(skills).map(([k,r])=>`<div><strong>${e(k)}</strong><span>${r.ok}/${r.total} correct</span><progress max="${Math.max(1,r.total)}" value="${r.ok}"></progress></div>`).join('')||'<p>No checked attempts yet.</p>'}</div><h3>Next to revise</h3>${d.slice(0,15).map(w=>`<div class="row vl-review-row"><strong>${e(w.fr)}</strong><span>${e(w.en)}</span><button data-master="audio:${e(w.fr)}" class="audio-icon audio-play" aria-label="Listen: ${e(w.fr)}"></button></div>`).join('')||'<p>Nothing due yet. Start a daily batch.</p>'}</section>`}
 const groups=()=>vocabLinkGroups(words());
 const collectionBatch=ws=>vocabUnique(ws).sort((a,b)=>Number(known(a))-Number(known(b))||Number(due(b))-Number(due(a))||(db.words[a.id]?.lastAt||lab.self[a.id]?.lastAt||0)-(db.words[b.id]?.lastAt||lab.self[b.id]?.lastAt||0)).slice(0,20);
 function groupState(){const gs=groups(),q=vocabSearch(search);const match=gs.filter(g=>!q||vocabSearch(g.title+' '+g.anchor).includes(q)||g.items.some(({w})=>vocabSearch(w.fr+' '+w.en).includes(q)));const g=match.find(x=>x.id===group)||match[0];const items=g?(q&&g.id.startsWith('topic:')&&!vocabSearch(g.title+' '+g.anchor).includes(q)?g.items.filter(({w})=>vocabSearch(w.fr+' '+w.en).includes(q)):g.items):[];return {gs:match,g,items,visible:items.slice(page*12,page*12+12)}}
 function connections(){const {gs,g,items,visible}=groupState();return `<section class="card"><h2>Word connections</h2><p class="mut">Explore curated word families, contrasts and related expressions, or browse words already grouped by topic. Related words are not always interchangeable.</p><div class="vl-config"><label>Search a word or topic<input type="search" data-vlab-field="search" value="${e(search)}" placeholder="e.g. travail or food"></label><label>Connection group<select data-vlab-field="group" aria-label="Connection group">${gs.map(x=>`<option value="${e(x.id)}" ${x===g?'selected':''}>${e(x.title)} (${x.items.length})</option>`).join('')}</select></label></div>${g?`<div class="row"><strong>${e(g.title)} · ${items.length} words</strong>${buttons('play-group',playing?'Restart audio':'▶ Play visible words')}${buttons('play-group:slow','▶ Slowly')}${buttons('stop-audio','■ Stop')}${buttons('practice-group','Practise visible words','class="pri"')}</div><div class="vl-connections">${visible.map(({w,relation})=>{const ex=example(w);return `<article class="vl-connection"><small>${e(relation)}</small><strong lang="fr-CA">${e(w.fr)}</strong><span>${e(w.en)}</span>${w.note?`<small>${e(w.note)}</small>`:''}<div class="row"><button data-master="audio:${e(w.fr)}" class="audio-icon audio-play" aria-label="Listen: ${e(w.fr)}"></button><button data-master="slow:${e(w.fr)}" class="audio-icon audio-slow" aria-label="Listen slowly: ${e(w.fr)}"></button><button data-master="fav:${e(w.id)}" aria-pressed="${db.favorites.includes(w.id)}">${db.favorites.includes(w.id)?'★':'☆'}</button><button data-master="detail:${e(w.id)}">Details</button></div>${ex?`<p>${e(ex[0])}<br><small>${e(ex[1])}</small></p>`:''}</article>`}).join('')}</div><div class="row">${buttons('prev','Previous')}${page+1}/${Math.max(1,Math.ceil(items.length/12))}${buttons('next','Next')}</div>`:'<p>No matching connections.</p>'}</section>`}
 function selectWord(w){leave();search='';page=0;group=groups().find(g=>g.id.startsWith('link-')&&g.items.some(x=>x.w.id===w.id))?.id||'topic:'+w.tp}
 function grade(t,w,result){if(!t||t.done)return;
  if(result==='self-good'||result==='self-repeat'){const ok=result==='self-good',old=lab.self[w.id]||{};const stage=ok?Math.min(3,(old.stage||0)+1):0;lab.self[w.id]={stage,last:ok,lastAt:Date.now(),due:vocabDay()+(ok?[0,1,3,7][stage]:0)};act(t.skill==='Context'?'learn':'spk',1,w.lv);weak.record({fr:w.sourceFrench||w.fr,level:w.lv,skill:t.skill==='Context'?'Vocabulary':'Speaking',lesson:'Daily vocabulary',ok,evidence:false,reason:'Self-rated recall, not acoustic assessment'})}
  else if(result==='correct'||result==='incorrect')record(w,t.skill,result==='correct',w.lv);
  t.done=true;t.result=result;leave();save();safeRender()
 }
 function playList(rows,slow){leave();const token=epoch;playing=true;safeRender();let i=0;const next=()=>{if(token!==epoch||!isActive())return;if(i>=rows.length){playing=false;safeRender();return}say(rows[i++].w.fr,slow?.65:undefined,next,()=>{if(token===epoch){playing=false;safeRender()}})};next()}
 document.addEventListener('change',ev=>{const k=ev.target.dataset.vlabField;if(!k||!isActive())return;const v=ev.target.value;if(k==='source')source=v;else if(k==='fresh')fresh=+v;else if(k==='review')review=+v;else if(k==='skill')skill=v;else if(k==='group'){halt();group=v;page=0}else if(k==='search'){halt();search=v;page=0;group=''}safeRender()});
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-vlab]');if(!b||!isActive())return;const [a,...parts]=b.dataset.vlab.split(':'),v=parts.join(':'),t=active(),w=t&&lookup(t.id);
 if(a==='start'){if(lab.session?.items.some(x=>!x.done)&&typeof confirm==='function'&&!confirm('Replace this unfinished batch? Completed results stay saved.'))return;if(skill==='Gender'){const eligible=selected().filter(w=>w.ty==='N'&&['masculine','feminine'].includes(gender(w)));setSession(vocabPlan({words:eligible,stats:db.words,self:lab.self,fresh,review,skill}),source)}else plan()}
 else if(a==='essentials'){source='Essentials'}
 else if(a==='favorites'){practiceGroup(collectionBatch(words().filter(w=>db.favorites.includes(w.id))),'Favorites');return}
 else if(a==='custom-words'){practiceGroup(collectionBatch(db.custom),'Custom words');return}
 else if(a==='collection'){const ids=db.collections[v]||[];practiceGroup(collectionBatch(words().filter(w=>ids.includes(w.id))),v);return}
 else if(a==='revise'||a==='weak'){const ws=words().filter(a==='revise'?due:needs).slice(0,20);practiceGroup(ws,a==='revise'?'Due for review':'Needs practice');return}
 else if(a==='play-group'){playList(groupState().visible,v==='slow');return}
 else if(a==='stop-audio')halt();
 else if(a==='practice-group'){const g=groupState();practiceGroup(g.visible.map(x=>x.w),g.g?.title||'Connections');return}
 else if(a==='prev'||a==='next'){halt();page=Math.max(0,Math.min(page+(a==='next'?1:-1),Math.ceil(groupState().items.length/12)-1))}
 else if(a==='last'){const p=lab.session?.items.filter(x=>x.done).at(-1),last=p&&lookup(p.id);if(last&&!recorder.active()){halt();say(curatedAudio(last),v==='slow'?.65:undefined)}return}
 else if(!t||!w)return;
 else if(a==='ready'){halt();listenReady=false;t.ready=true;save()}
 else if(a==='reference'){if(!recorder.active()){halt();const token=epoch;const test=t.skill==='Listening'&&(!t.study||t.ready);say(curatedAudio(w),v==='slow'?.65:undefined,()=>{if(test&&epoch===token&&active()===t&&isActive()){listenReady=true;const input=document.querySelector('#vl-answer')?.value;safeRender();const field=document.querySelector('#vl-answer');if(field&&input)field.value=input}})}return}
 else if(a==='reveal'){if(t.skill==='Context')contextDraft=document.querySelector('#vl-context')?.value||'';showModel=true}
 else if(a==='context-check'&&t.skill==='Context'&&ai&&!contextBusy){contextDraft=document.querySelector('#vl-context')?.value||'';if(!contextDraft.trim())return;const token=contextEpoch,draft=contextDraft;contextBusy=true;contextFeedback='';safeRender();Promise.resolve().then(()=>ai('Assess this French sentence using the vocabulary entry '+JSON.stringify(w.fr)+' ('+w.en+'): '+JSON.stringify(draft)+'. Correct grammar and usage, accept valid alternatives, explain briefly in English. Do not grade pronunciation from text.')).then(reply=>{if(token===contextEpoch&&active()===t&&isActive()){contextFeedback=String(reply||'No feedback returned.');contextBusy=false;showModel=true;safeRender()}},()=>{if(token===contextEpoch&&active()===t&&isActive()){contextFeedback='Claude is unavailable. Use the model or self-check.';contextBusy=false;safeRender()}});return}
 else if(a==='record'){halt();if(clip)URL.revokeObjectURL(clip);clip='';const token=epoch;recorder.start({state:s=>{if(token===epoch){notice=s;safeRender()}},result:blob=>{if(token===epoch){clip=URL.createObjectURL(blob);notice='Recording ready — use the player to hear your voice.';safeRender()}},fail:s=>{if(token===epoch){notice=s;safeRender()}}});return}
 else if(a==='stop-record'){recorder.stop();return}
 else if(a==='delete-clip'){if(clip)URL.revokeObjectURL(clip);clip='';notice='Recording deleted.'}
 else if(a==='skip'){grade(t,w,'skip');return}
 else if(a==='self-good'||a==='self-repeat'){if(showModel)grade(t,w,a);return}
 else if(a==='gender'){grade(t,w,v===gender(w)?'correct':'incorrect');return}
 else if(a==='check'){if(t.skill==='Listening'&&!listenReady)return;const value=document.querySelector('#vl-answer')?.value;if(!value?.trim())return;const meanings=[w.en,...w.en.split(/\s*[;/]\s*/),...(w.important?[w.sourceMeaning,...String(w.sourceMeaning||'').split(/\s*[;/]\s*/)]:[])].filter(Boolean);const expected=t.skill==='Recognition'?meanings.map(vocabNorm):[w.fr,...(w.important?[w.sourceFrench]:[])].filter(Boolean).map(vocabNorm);grade(t,w,expected.includes(vocabNorm(value))?'correct':'incorrect');return}
 safeRender()});
 document.addEventListener('keydown',ev=>{if(isActive()&&ev.key==='Enter'&&ev.target?.id==='vl-answer'){ev.preventDefault();document.querySelector('[data-vlab="check"]')?.click()}});
 return {daily,revision,connections,leave,selectWord,practiceImportant:(ws,type)=>{if(ws.length){source='Important vocabulary';practiceGroup(collectionBatch(ws),'Important vocabulary · '+type)}},essentials:()=>vocabEssentialWords(words()),self:()=>lab.self,restore:data=>{leave();lab.self=data?.self||{};lab.session=data?.session||null}};
}
