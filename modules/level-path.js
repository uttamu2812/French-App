// One learning journey; selected level is a study preference, not certified proficiency.
export const PATH_LEVELS=['A0','A1','A2','B1'];
export const PATH_SKILLS=['Vocabulary','Grammar','Reading','Listening','Writing','Speaking'];
export const PATH_INFO={
 A0:{name:'Starting French',goal:'Introduce yourself, recognise everyday words and use short present-tense sentences.',focus:'Sounds, greetings, numbers, articles and core verbs'},
 A1:{name:'Everyday beginner',goal:'Ask and answer familiar questions and handle everyday situations.',focus:'Present tense, questions, negation and daily routines'},
 A2:{name:'Elementary independence',goal:'Describe past events, future plans and everyday needs.',focus:'Past and future, comparisons, pronouns and connected sentences'},
 B1:{name:'Independent French',goal:'Express opinions, explain experiences and communicate in familiar work situations.',focus:'Imperfect, conditional, relative clauses and connected speech'}
};
const pathKey='parlons-level-path-v1';
const pathDay=()=>new Date().toLocaleDateString('en-CA');
export function pathNorm(t){return String(t??'').normalize('NFC').toLocaleLowerCase('fr-CA').replace(/[’‘]/g,"'").replace(/[.!?,;:]+$/g,'').replace(/\s+/g,' ').trim()}
export function pathSkill(s){
 s=String(s).toLowerCase();
 if(/listen|dictat/.test(s))return 'Listening';
 if(/speak|speech|pronunciation/.test(s))return 'Speaking';
 if(/read/.test(s))return 'Reading';
 if(/gramm|foundation|question|conjugat|article|transform/.test(s))return 'Grammar';
 if(/writ|sentence|build|recall/.test(s))return 'Writing';
 if(/vocab|spelling|meaning|word|recognition/.test(s))return 'Vocabulary';
 return null;
}
export function pathTenses(lv){return ({A0:['present'],A1:['present','near'],A2:['present','near','past','future','imperfect'],B1:['present','near','past','future','imperfect','conditional']})[lv]||['present','near','past','future','imperfect','conditional']}
export function pathSummary(db,level){
 const rows=Object.values(db.levels?.[level]?.targets||{});
 return PATH_SKILLS.map(skill=>{const a=rows.filter(r=>r.skill===skill&&r.kind==='checked');return {skill,seen:a.length,correct:a.filter(x=>x.ok).length,attempts:a.reduce((n,r)=>n+r.attempts,0),accuracy:a.length?Math.round(100*a.filter(r=>r.ok).length/a.length):null}})
}
const grammar={
 A0:[['I am ready: Je ___ prêt.','suis',['es','est'],'être: je suis'],['You (informal) have a book: Tu ___ un livre.','as',['a','ai'],'avoir: tu as'],['Choose the singular indefinite article: ___ pomme.','une',['un','des'],'une pomme'],['We speak: Nous ___ français.','parlons',['parlez','parlent'],'regular -er: nous parlons']],
 A1:[['Negative: Je ne parle ___ anglais.','pas',['plusieurs','des'],'ne…pas'],['We are going to the station: Nous ___ à la gare.','allons',['allez','vont'],'aller: nous allons'],['Complete: Est-ce ___ tu travailles ?','que',['qui','quoi'],'est-ce que'],['Near future: Elle va ___ demain.','travailler',['travailles','travaillé'],'aller + infinitive']],
 A2:[['Yesterday I ate: Hier, j’ai ___ une pomme.','mangé',['mange','manger'],'avoir + past participle'],['She arrived: Elle est ___ hier.','arrivée',['arrivé','arriver'],'être + feminine agreement'],['Tomorrow we will leave: Demain, nous ___.','partirons',['partions','partiront'],'futur simple'],['He is taller than me: Il est plus grand ___ moi.','que',['qui','de'],'plus…que']],
 B1:[['When I was young: Quand j’étais jeune, je ___ beaucoup.','lisais',['lirai','lis'],'imparfait'],['If I had time, I would travel: Si j’avais le temps, je ___.','voyagerais',['voyagerai','voyage'],'si + imparfait, conditionnel'],['The book that I am reading: Le livre ___ je lis.','que',['qui','où'],'relative object que'],['It is necessary that you come: Il faut que tu ___.','viennes',['viens','venir'],'subjunctive after il faut que']]
};
const readings={
 A0:{text:'Bonjour ! Je m’appelle Léa. J’habite à Montréal. J’ai un chat. Le lundi, je travaille.',qs:[['What is her name?','Léa','Marie','Camille'],['Where does she live?','Montréal','Toronto','Québec'],['Which pet does she have?','A cat','A dog','A bird'],['When does she work?','Monday','Saturday','Sunday']]},
 A1:{text:'Samedi, Nadia va au marché avec son frère. Elle veut acheter des pommes et du pain. Après le marché, ils prennent un café. Ils rentrent à la maison vers midi.',qs:[['When do they go to the market?','Saturday','Friday','Monday'],['Who goes with Nadia?','Her brother','Her sister','Her colleague'],['What does she want to buy?','Apples and bread','Milk and rice','Coffee and tea'],['When do they return home?','Around noon','In the evening','Before nine']]},
 A2:{text:'Hier, Paul voulait prendre le bus, mais il était en retard. Il a donc pris le métro. Quand il est arrivé au bureau, ses collègues préparaient une réunion. Demain, il partira une demi-heure plus tôt.',qs:[['Why did Paul take the metro?','He was late','The metro was free','He wanted a walk'],['What were his colleagues doing?','Preparing a meeting','Having lunch','Leaving the office'],['When will he leave tomorrow?','Half an hour earlier','At the same time','Half an hour later'],['What happened first?','He was late','He arrived at work','The meeting ended']]},
 B1:{text:'L’équipe envisage de travailler à distance deux jours par semaine. Certains employés pensent que cela réduirait les déplacements et améliorerait leur concentration. D’autres craignent que la communication devienne plus difficile. La responsable propose un essai d’un mois, suivi d’un bilan collectif, avant de prendre une décision définitive.',qs:[['What change is being considered?','Remote work twice a week','A shorter workday','A new office'],['What benefit is mentioned?','Less travel and better focus','Higher salaries','Fewer meetings only'],['What concern do some employees have?','Communication may be harder','The office will close','They will lose their jobs'],['What does the manager propose?','A trial followed by a group review','Immediate permanent adoption','Cancel the proposal']]}
};
const shuffle=(a,rng)=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export function makePathAssessment(U,level,rng=Math.random,listeningMode="comprehension"){
 const units=U.filter(u=>u.lv===level);const cards=[...new Map(units.flatMap(u=>u.c).filter(c=>c.f&&c.e).map(c=>[pathNorm(c.f),c])).values()];
 const sentences=[...new Map(units.flatMap(u=>u.b.map((b,i)=>({id:u.id+':'+i,fr:b[0],en:b[1],lesson:u.n}))).filter(c=>c.fr&&c.en).map(c=>[pathNorm(c.fr),c])).values()];
 const qs=[], add=(skill,id,prompt,answer,extra={})=>qs.push({skill,id,prompt,answer,...extra});
 for(const c of shuffle(cards,rng).slice(0,4)){
  const distract=[...new Set(shuffle(cards,rng).map(x=>x.e).filter(x=>pathNorm(x)!==pathNorm(c.e)))].slice(0,3);
  add('Vocabulary','v:'+c.id,'Choose the English meaning.',c.e,{display:c.f,options:shuffle([c.e,...distract],rng),fr:c.f});
 }
 for(const [i,g] of grammar[level].entries())add('Grammar','g:'+i,g[0],g[1],{options:shuffle([g[1],...g[2]],rng),fr:g[0].split(': ').at(-1).replace('___',g[1]),explanation:g[3]});
 const passage=readings[level];for(const [i,q] of passage.qs.entries())add('Reading','r:'+i,q[0],q[1],{display:passage.text,options:shuffle(q.slice(1),rng)});
 const sample=shuffle(sentences,rng);
 for(const [n,skill] of ['Listening','Writing','Speaking'].entries())for(const c of sample.slice(n*4,n*4+4)){
  const comprehension=skill==='Listening'&&listeningMode==='comprehension';
  const options=comprehension?shuffle([c.en,...new Set(shuffle(sentences,rng).map(x=>x.en).filter(en=>pathNorm(en)!==pathNorm(c.en)))].slice(0,4),rng):undefined;
  add(skill,skill+':'+c.id,comprehension?'Listen and choose the English meaning.':skill==='Listening'?'Listen and write exactly what you hear.':skill==='Writing'?'Recall the French lesson model.':'Say the French lesson model aloud.',comprehension?c.en:c.fr,{display:skill==='Listening'?'':c.en,audio:skill==='Listening'?c.fr:null,fr:c.fr,lesson:c.lesson,options});
 }
 // Interleave skills for retrieval variety, rather than doing six identical blocks.
 return Array.from({length:4},(_,i)=>PATH_SKILLS.map(s=>qs.filter(q=>q.skill===s)[i]).filter(Boolean)).flat()
}
export function installLevelPath({U,esc,say,render,toast,mic,micIsOn=()=>true,cancelMic=()=>{},weak,getKnown,go,setLevel,getLevel,onSave=()=>{}}){
 let db={selected:'A0',levels:{}};try{const d=JSON.parse(localStorage.getItem(pathKey)||'null');if(d?.levels&&PATH_LEVELS.includes(d.selected))db=d}catch{}
 const save=()=>{try{localStorage.setItem(pathKey,JSON.stringify(db));onSave()}catch{toast('Level progress could not be saved.')}};
 const entry=l=>db.levels[l]??={targets:{},activity:{},assessments:[]};
 function select(l){if(!PATH_LEVELS.includes(l))return;db.selected=l;entry(l);save()}
 function record(r){
  if(!PATH_LEVELS.includes(r.level)||typeof r.ok!=='boolean')return;
  const skill=pathSkill(r.skill);if(!skill||!r.fr)return;
  // No acoustic score, no ungraded self-rating, no AI-only verdict in checked evidence.
  const reason=String(r.reason||'');
  const kind=r.kind||(/self-rated|self-check|typed transcript|manually|answer revealed|marked for review|acoustic assessment/i.test(reason)?'self':/Claude|AI transcript|AI correction/i.test(reason)?'coach':'checked');
  const level=r.level,id=JSON.stringify([skill,pathNorm(r.fr),pathNorm(r.prompt||''),kind]),e=entry(level),prior=e.targets[id]||{attempts:0,skill,kind};
  e.targets[id]={...prior,ok:r.ok,attempts:prior.attempts+1,time:Date.now()};save()
 }
 function activity(t,n=1,l=getLevel()){if(!PATH_LEVELS.includes(l))return;const e=entry(l),d=e.activity[pathDay()]??={learn:0,lis:0,spk:0};if(t in d)d[t]+=n;save()}
 const summary=l=>pathSummary(db,l);
 const nextSkill=l=>[...summary(l)].sort((a,b)=>(a.seen<4?0:1)-(b.seen<4?0:1)||(a.accuracy??-1)-(b.accuracy??-1)||a.seen-b.seen)[0].skill;
 const weakRoute={Vocabulary:'vocab',Grammar:'foundations',Reading:'readiness',Listening:'sentences',Writing:'sentences',Speaking:'partner'};
 const lessonStats=l=>{const cards=U.filter(u=>u.lv===l).flatMap(u=>u.c);return {lessons:U.filter(u=>u.lv===l).length,known:cards.filter(c=>getKnown().has(c.id)).length,total:cards.length}}
 function readiness(l){const last=entry(l).assessments.at(-1);return last?.ready?'Readiness check passed':last?'Review recommended':'Not assessed'}
 const currentRecommendation=()=>{const a=PATH_LEVELS.filter(l=>entry(l).assessments.at(-1)?.ready);return PATH_LEVELS.find(l=>!a.includes(l))||'B1'};
 const bar=(n)=>'<div class="path-bar"><i style="width:'+Math.max(0,Math.min(100,n))+'%"></i></div>';
 const levelButtons=()=>'<div class="path-switch" role="group" aria-label="Learning level">'+PATH_LEVELS.map(l=>'<button data-a="pathlevel:'+l+'" aria-pressed="'+(getLevel()===l)+'" class="'+(getLevel()===l?'on':'')+'">'+l+'</button>').join('')+'</div>';
 function dashboard(){
  const lv=getLevel(),info=PATH_INFO[lv],stats=lessonStats(lv),d=entry(lv).activity[pathDay()]||{},weakest=nextSkill(lv),q=summary(lv);
  return '<section class="path-hero"><div><div class="page-kicker">CURRENT STUDY LEVEL · '+lv+'</div><h2>'+esc(info.name)+'</h2><p>'+esc(info.goal)+'</p><p class="mut">'+stats.lessons+' lessons · '+stats.known+'/'+stats.total+' lesson cards marked known · '+esc(readiness(lv))+'</p></div>'+levelButtons()+'</section><section class="card path-plan"><h2>Your next 30 minutes</h2><p class="mut">Recall first, learn next, then apply in a conversation.</p><div class="path-plan-grid">'+[['adaptive','Retrieve due material',5],['learn','Learn one lesson',10],[weakRoute[weakest],'Focus on '+weakest.toLowerCase(),5],['sentences','Build and recall sentences',5],['partner','Speak with Camille',5]].map(([id,name,min])=>'<button class="plan-row" data-a="tab:'+id+'"><span>'+esc(name)+'</span><small>'+min+' min</small></button>').join('')+'</div><p class="mut">Today: '+(d.learn||0)+' learning · '+(d.lis||0)+' listening · '+(d.spk||0)+' speaking actions. Actions are not time or proficiency scores.</p><div class="row"><button class="pri" data-a="tab:readiness">Check '+lv+' readiness</button><button data-a="tab:prog">View all levels</button></div></section>'
 }
 function progress(){
  const lv=getLevel(),suggested=currentRecommendation(),rows=summary(lv),e=entry(lv);
  return '<section class="path-progress"><h1>Level mastery</h1><p class="mut">Study level is your choice. Recommended starting point: '+suggested+' (based only on completed local readiness checks).</p><div class="path-level-grid">'+PATH_LEVELS.map(l=>{const s=lessonStats(l),p=summary(l),attempted=p.reduce((a,x)=>a+x.seen,0);return '<button class="path-level-card '+(l===lv?'selected':'')+'" data-a="pathlevel:'+l+'"><b>'+l+' · '+esc(PATH_INFO[l].name)+'</b><small>'+s.lessons+' lessons · '+s.known+'/'+s.total+' marked known</small>'+bar(s.total?Math.round(s.known/s.total*100):0)+'<span>'+attempted+' checked targets · '+esc(readiness(l))+'</span></button>'}).join('')+'</div><div class="card"><h2>'+lv+' · Checked practice by skill</h2><p class="mut">Latest result per distinct target. Repeating one answer cannot inflate target coverage. Self-ratings, ungraded audio and AI feedback are excluded. Speaking checks use recognized text, not phoneme scoring.</p>'+rows.map(r=>'<div class="path-skill"><b>'+r.skill+'</b><span>'+ (r.accuracy===null?'Not assessed':r.accuracy+'% · '+r.correct+'/'+r.seen+' targets ('+r.attempts+' attempts)')+'</span>'+bar(r.accuracy||0)+'</div>').join('')+'<p>Suggested focus: <strong>'+nextSkill(lv)+'</strong></p><button data-a="tab:'+weakRoute[nextSkill(lv)]+'">Practise suggested skill</button> <button class="pri" data-a="tab:readiness">Start readiness check</button></div><div class="card"><h2>'+lv+' assessment history</h2>'+e.assessments.slice().reverse().slice(0,8).map(a=>'<p>'+esc(a.date)+(a.listeningMode?' · '+esc(a.listeningMode):'')+' · '+a.correct+'/'+a.total+' · '+(a.ready?'Practice readiness passed':'Review / incomplete evidence')+'</p>').join('')+(e.assessments.length?'':'<p>No completed checks yet.</p>')+'<p class="mut">Older unlabelled progress remains in legacy views; it is not guessed into a level.</p><button data-path="export">Export level progress JSON</button><label>Restore level progress JSON <input type="file" id="path-import" accept="application/json"></label></div></section>'
 }
 let session=null,feedback=null,typed='',busyMic=false,epoch=0;
 function leave(){epoch++;if(busyMic)cancelMic();busyMic=false;session=null;feedback=null;typed=''}
 function begin(mode="comprehension"){session={level:getLevel(),listeningMode:mode,items:makePathAssessment(U,getLevel(),Math.random,mode),i:0,results:[],done:false};feedback=null;typed='';render()}
 function grade(answer,source='typed',skip=false){if(!session||session.done||feedback)return;const q=session.items[session.i];if(!q)return;if(!skip&&!String(answer).trim())return toast('Give an answer or skip.');
  if(busyMic){epoch++;cancelMic();busyMic=false;}
  const eligible=!skip&&(q.skill!=='Speaking'||source==='voice'),ok=eligible&&pathNorm(answer)===pathNorm(q.answer);
  const result={id:q.id,skill:q.skill,ok,eligible};session.results.push(result);feedback={q,answer,ok,eligible};busyMic=false;
  if(eligible){record({level:session.level,fr:q.fr||q.answer,prompt:q.id,skill:q.skill,ok,kind:'checked'});if(!ok&&q.fr)weak.record({level:session.level,fr:q.fr,prompt:q.prompt,skill:q.skill,ok:false,reason:'Level readiness model mismatch',answer,evidence:false});}
  render()
 }
 function next(){if(!session||!feedback)return;session.i++;feedback=null;typed='';if(session.i>=session.items.length){session.done=true;const skills=PATH_SKILLS.map(skill=>{const a=session.results.filter(x=>x.skill===skill);return {skill,total:a.length,correct:a.filter(x=>x.ok).length,eligible:a.filter(x=>x.eligible).length}});const ready=skills.every(x=>x.total===4&&x.eligible===4&&x.correct>=3);const result={date:pathDay(),listeningMode:session.listeningMode,correct:session.results.filter(x=>x.ok).length,total:session.items.length,ready,skills};session.result=result;entry(session.level).assessments.push(result);entry(session.level).assessments=entry(session.level).assessments.slice(-40);save()}render()}
 function assessment(){
  const lv=getLevel();
  if(!session||session.level!==lv)return '<h1>'+lv+' readiness check</h1><div class="card"><h2>24 short tasks · six skills</h2><p>Four tasks per skill. Answer before seeing the model. A recommendation to advance requires at least 3/4 in every skill with all tasks assessed; speech checks are transcript-based. Exact model recall may reject valid alternative wording. This is a learning check, not an official exam.</p><button data-path="begin" class="pri">Start check · listening comprehension</button><button data-path="begin-dictation">Alternative · listening dictation</button><button data-a="tab:prog">Progress</button></div>';
  if(session.done){const r=session.result;return '<h1>'+lv+' check result</h1><div class="card"><h2>'+r.correct+'/'+r.total+' · '+(r.ready?'Ready to try the next level':'Keep practising')+'</h2>'+r.skills.map(x=>'<div class="path-skill"><b>'+x.skill+'</b><span>'+x.correct+'/'+x.total+' · '+x.eligible+' graded</span>'+bar(x.total?Math.round(100*x.correct/x.total):0)+'</div>').join('')+'<p class="mut">No official proficiency or pronunciation certification. Review missed model sentences in Weak Areas.</p>'+(r.ready&&lv!=='B1'?'<button class="pri" data-a="pathlevel:'+PATH_LEVELS[PATH_LEVELS.indexOf(lv)+1]+'">Study next level</button>':'')+'<button data-a="tab:prog">View progress</button><button data-path="begin">Retake</button></div>'}
  const q=session.items[session.i],f=feedback;
  return '<div class="path-assessment"><h1>'+lv+' readiness · '+q.skill+'</h1><p>'+ (session.i+1)+' / '+session.items.length+'</p><progress max="'+session.items.length+'" value="'+(session.i+(f?1:0))+'"></progress><div class="card"><h2>'+esc(q.prompt)+'</h2>'+(q.display?'<p class="path-cue">'+esc(q.display)+'</p>':'')+(q.audio?'<button data-path="audio" aria-label="Listen to the target">▶ Listen</button><button data-path="slow">Slow ▶</button>':'')+(f?'':q.options?q.options.map(o=>'<button class="opt" data-path="option" data-path-value="'+esc(o)+'">'+esc(o)+'</button>').join(''):q.skill==='Speaking'?'<button class="pri" data-path="mic">'+(busyMic?'Stop microphone':'Speak your answer')+'</button><p class="mut">If microphone is not available, skip this task; typing cannot establish speaking evidence.</p>':'<label>Your French answer<textarea id="path-answer" rows="2">'+esc(typed)+'</textarea></label><button data-path="check" class="pri">Check answer</button>')+(f?'<div class="path-feedback" role="status"><strong>'+(f.eligible?(f.ok?'Correct model match':'Review this model'):'Not graded')+'</strong><p>'+esc(q.answer)+'</p>'+(q.fr?'<button data-path="model">▶ French model</button>':'')+(q.explanation?'<p>'+esc(q.explanation)+'</p>':'')+(f.answer?'<p class="mut">Your answer: '+esc(f.answer)+'</p>':'')+'</div><button class="pri" data-path="next">Next</button>':'<button data-path="skip">Skip · not graded</button>')+'</div><button data-path="end">End without saving assessment result</button></div>'
 }
 document.addEventListener('input',e=>{if(e.target.id==='path-answer')typed=e.target.value});
 document.addEventListener('change',async e=>{if(e.target.id!=='path-import')return;try{const x=JSON.parse(await e.target.files[0].text());if(!PATH_LEVELS.includes(x.selected)||!x.levels||!PATH_LEVELS.every(l=>!x.levels[l]||(x.levels[l].targets&&x.levels[l].activity&&Array.isArray(x.levels[l].assessments)&&Object.values(x.levels[l].targets).every(r=>PATH_SKILLS.includes(r.skill)&&typeof r.ok==='boolean'&&Number.isInteger(r.attempts)&&r.attempts>0))))throw Error();db=x;select(getLevel());render()}catch{toast('Invalid level progress backup. No changes made.')}});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(!b)return;const a=b.dataset.path,q=session?.items[session.i];if(a==='begin')begin();else if(a==='begin-dictation')begin('dictation');else if(a==='end'){leave();render()}else if(a==='next')next();else if(a==='skip')grade('', 'skip',true);else if(a==='option')grade(b.dataset.pathValue);else if(a==='check')grade(typed);else if(a==='audio'||a==='slow')say(q.audio,a==='slow'?.55:undefined);else if(a==='model')say(q.fr);else if(a==='mic'){if(!q||feedback)return;if(busyMic){busyMic=false;if(micIsOn())mic(()=>{});else{epoch++;cancelMic()}render();return}const id=++epoch,cur=session;busyMic=true;render();mic(t=>{if(id===epoch&&session===cur&&q===session.items[session.i]){busyMic=false;grade(t,'voice')}})}else if(a==='export'){const u=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));const l=document.createElement('a');l.href=u;l.download='parlons-level-progress.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}});
 return {select,selected:()=>db.selected,record,activity,summary,readiness,dashboard,progress,assessment,leave,levelButtons,nextSkill,currentRecommendation};
}
