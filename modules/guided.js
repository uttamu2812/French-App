// Conversation-first session. Existing lessons and progress remain canonical.
const GUIDE_KEY='parlons-guided-v16';
const GUIDE_LEVELS=['A0','A1','A2','B1'];
export const GUIDE_STAGES=[
 {id:'review',title:'Retrieve & revise',minutes:5,description:'Recall previous material and weak targets.'},
 {id:'patterns',title:'Learn sentence patterns',minutes:5,description:'Listen, understand and notice the structure.'},
 {id:'listen',title:'Listen & understand',minutes:7,description:'Choose the meaning without reading French.'},
 {id:'speak',title:'Recall, speak & compare',minutes:5,description:'Say the sentence, then compare with the model.'},
 {id:'conversation',title:'Conversation with Camille',minutes:8,description:'Apply today’s patterns in a new conversation.'}
];
const GUIDE_ORDER_A0=['a0-greetings','a0-sounds-and-spelling','a0-alphabet-and-spelling','a0-classroom-survival','a0-numbers','a0-family','a0-food-and-drink','a0-days-and-months','a0-colors','a0-v14-liaison'];
const GUIDE_STARTERS=[
 ['Je suis prêt.','I am ready.','être: je suis'],
 ['Je suis fatigué.','I am tired.','être: je suis'],
 ['J’ai une question.','I have a question.','avoir: j’ai'],
 ['J’ai besoin d’aide.','I need help.','avoir besoin de'],
 ['Je veux apprendre.','I want to learn.','vouloir + infinitive'],
 ['Je peux parler.','I can speak.','pouvoir + infinitive']
];
const guideDay=()=>new Date().toLocaleDateString('en-CA');
const guideNorm=t=>String(t??'').normalize('NFC').toLocaleLowerCase('fr-CA').replace(/[’‘]/g,"'").replace(/[.!?,;:]+$/g,'').replace(/\s+/g,' ').trim();
const guideUnique=rows=>{const m=new Map();for(const r of rows){const k=guideNorm(r.fr);if(r.fr&&r.en&&!m.has(k))m.set(k,r)}return [...m.values()]};
const guideShuffle=(a,rng)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export function guideUnitRows(u){
 const rows=u.b.map(([fr,en],i)=>({id:u.id+':Listening:'+i,fr,en,lesson:u.n,level:u.lv,pattern:'',adaptiveId:u.id+':Listening:'+i}));
 const cards=u.c.filter(c=>c.f&&c.e&&!/[«»]/.test(c.f)&&c.f.trim().split(/\s+/).length>1&&/[.!?]$/.test(c.f.trim())).map(c=>({id:'v:'+c.id,fr:c.f,en:c.e,lesson:u.n,level:u.lv,pattern:'',adaptiveId:'v:'+c.id}));
 const starters=u.id==='a0-greetings'?GUIDE_STARTERS.map(([fr,en,pattern],i)=>({id:'guided:a0-starter:'+i,fr,en,pattern,lesson:'A0 starter patterns',level:'A0'})):[];
 return guideUnique([...starters,...rows,...cards]).slice(0,8)
}
export function guideUnits(U,lv){
 const units=U.filter(u=>u.lv===lv);
 return lv==='A0'?[...units].sort((a,b)=>(GUIDE_ORDER_A0.indexOf(a.id)+1||999)-(GUIDE_ORDER_A0.indexOf(b.id)+1||999)):units;
}
export function guideEmpty(){return {version:1,levels:{}}}
function guideValidItem(r,lv){return r&&typeof r.id==='string'&&typeof r.fr==='string'&&r.fr.trim()&&typeof r.en==='string'&&r.en.trim()&&r.level===lv}
function guideEntry(db,lv){return db.levels[lv]??={completed:[],history:[],review:{},session:null}}
export function guidePlan({U,level,entry,due=[],weakAreas=[],day=guideDay(),now=Date.now(),rng=Math.random}){
 const units=guideUnits(U,level);if(!units.length)return null;
 const done=new Set(entry.completed),weekly=(entry.sessionCount||entry.history.length)>0&&((entry.sessionCount||entry.history.length)+1)%7===0;
 const unfinished=units.find(u=>!done.has(u.id));
 const u=weekly?(units.find(x=>x.id===entry.history.at(-1)?.lessonId)||units[0]):unfinished||units[entry.history.length%units.length];
 const rows=guideUnitRows(u),pool=guideUnique(units.flatMap(guideUnitRows));
 if(!rows.length)return null;
 const weakness=weakAreas.map(x=>guideNorm(x.fr)),known=Object.values(entry.review).filter(x=>guideValidItem(x.item,level));
 const reviewDue=known.filter(x=>x.due<=now).sort((a,b)=>a.due-b.due).map(x=>x.item);
 const dueItems=due.filter(r=>guideValidItem(r,level)).map(r=>({...r,adaptiveId:r.id}));
 const weakMatches=pool.filter(r=>weakness.includes(guideNorm(r.fr)));
 const previous=known.sort((a,b)=>a.due-b.due).map(x=>x.item);
 const reviewPool=guideUnique([...weakMatches,...reviewDue,...dueItems,...previous]).slice(0,5);
 // First day is an orientation, not an assessment of unseen material.
 const review=reviewPool.length?reviewPool:rows.slice(0,3);
 const focus=weekly?guideUnique([...reviewPool,...rows]).slice(0,8):rows;
 const optionsPool=guideUnique([...focus,...review,...pool]);
 const quiz=focus.map(r=>({...r,options:guideShuffle([r.en,...guideShuffle([...new Set(optionsPool.map(x=>x.en).filter(en=>guideNorm(en)!==guideNorm(r.en)))],rng).slice(0,3)],rng)}));
 return {day,level,lessonId:u.id,lesson:u.n,description:u.d||'',weekly,stage:0,index:0,items:focus,review,quiz,answers:[],feedback:null,steps:[],conversation:{voice:0,typed:0},done:false,started:false,reviewOrientation:!reviewPool.length}
}
export function guideValidBackup(x,U){
 if(x?.version!==1||!x.levels||typeof x.levels!=='object'||Array.isArray(x.levels))return false;
 return Object.entries(x.levels).every(([lv,e])=>{
  if(!GUIDE_LEVELS.includes(lv)||!e||!Array.isArray(e.completed)||!Array.isArray(e.history)||!e.review||typeof e.review!=='object'||e.history.length>180)return false;
  const ids=new Set(guideUnits(U,lv).map(u=>u.id));
  if(!e.completed.every(id=>ids.has(id))||!Object.values(e.review).every(r=>guideValidItem(r.item,lv)&&Number.isInteger(r.stage)&&r.stage>=0&&r.stage<=5&&Number.isFinite(r.due)&&Number.isInteger(r.attempts)&&r.attempts>0))return false;
  const s=e.session;if(!s)return true;
  return s.level===lv&&ids.has(s.lessonId)&&typeof s.day==='string'&&typeof s.lesson==='string'&&typeof s.started==='boolean'&&typeof s.done==='boolean'&&Number.isInteger(s.stage)&&s.stage>=0&&s.stage<=5&&s.done===(s.stage===5)&&Number.isInteger(s.index)&&s.index>=0&&['items','review','quiz'].every(k=>Array.isArray(s[k])&&s[k].length>0&&s[k].length<=8&&s[k].every(r=>guideValidItem(r,lv)))&&s.quiz.length===s.items.length&&s.quiz.every(r=>Array.isArray(r.options)&&r.options.every(a=>typeof a==='string')&&r.options.includes(r.en))&&Array.isArray(s.steps)&&s.steps.length===s.stage&&Array.isArray(s.answers)&&s.conversation&&['voice','typed'].every(k=>Number.isInteger(s.conversation[k])&&s.conversation[k]>=0)&&(s.stage>=4||s.index<(s.stage===0?s.review:s.items).length);
 })
}
export function guideSchedule(entry,item,ok,now=Date.now()){
 const r=entry.review[item.id]||{stage:0,attempts:0};r.attempts++;const d=new Date(now).toLocaleDateString('en-CA');if(!ok){r.stage=0;r.lastSuccessDay=null}else if(r.lastSuccessDay!==d){r.stage=Math.min(5,r.stage+1);r.lastSuccessDay=d}
 r.due=now+[600000,86400000,3*86400000,7*86400000,14*86400000,30*86400000][r.stage];r.item=item;entry.review[item.id]=r;
}
// Record-only path: no speech recognition or upload required. Short, ephemeral clips.
export function createGuideRecorder(env=globalThis){
 let job=null;
 const supported=()=>!!(env.navigator?.mediaDevices?.getUserMedia&&env.MediaRecorder);
 const release=j=>{clearTimeout(j.limit);clearTimeout(j.watchdog);for(const t of j.stream?.getTracks()||[])t.stop()};
 function abort(){const j=job;if(!j)return;job=null;try{if(j.rec?.state==='recording')j.rec.stop()}catch{}release(j)}
 function stop(){const j=job;if(!j)return;if(!j.rec){abort();j.fail('Recording cancelled.');return}try{if(j.rec.state==='recording'){j.rec.stop();if(job===j)j.watchdog=setTimeout(()=>{if(job===j){abort();j.fail('Recording did not finish. Try again.')}},2000)}}catch{abort();j.fail('Recording could not stop. Try again.')}}
 async function start({state,result,fail}){
  abort();if(!supported()){fail('Local recording is unavailable. Use Speak, or practise aloud and self-check.');return}
  const j={fail,stream:null,rec:null,chunks:[]};job=j;state('Waiting for microphone permission…');
  try{const stream=await env.navigator.mediaDevices.getUserMedia({audio:true});if(job!==j){stream.getTracks().forEach(t=>t.stop());return}j.stream=stream;j.rec=new env.MediaRecorder(stream);
   j.rec.ondataavailable=e=>{if(e.data?.size)j.chunks.push(e.data)};j.rec.onstop=()=>{release(j);if(job!==j)return;job=null;const blob=new Blob(j.chunks,{type:j.rec.mimeType||j.chunks[0]?.type||'audio/webm'});if(blob.size)result(blob);else fail('No audio captured. Try again.')};
   j.rec.onerror=()=>{abort();fail('Recording failed. Check microphone permission.')};j.rec.start();state('Recording…');j.limit=setTimeout(stop,30000)
  }catch(e){if(job!==j)return;abort();fail('Microphone unavailable. Check browser permissions, or use the other practice options.')}
 }
 return {supported,start,stop,abort,active:()=>!!job}
}
export function installGuided({U,esc,say,stopAudio=()=>{},render,toast,weak,adaptive,act=()=>{},getLevel,isToday,mic,micIsOn,cancelMic,openPartner,recorder=createGuideRecorder(),now=Date.now,today=guideDay}){
 let db=guideEmpty();try{const p=JSON.parse(localStorage.getItem(GUIDE_KEY)||'null');if(guideValidBackup(p,U))db=p}catch{}
 let url='',recNotice='',speechNotice='',micPending=false,epoch=0,conversationToken=null,playEpoch=0;
 const save=()=>{try{localStorage.setItem(GUIDE_KEY,JSON.stringify(db))}catch{toast('Guided progress could not be saved. Export your backup.')}};
 const entry=()=>guideEntry(db,getLevel());
 const session=()=>entry().session;
 function plan(){const e=entry(),s=e.session;if(s&&(!s.done||(s.finishedOn||s.day)===today()))return s;
  e.session=guidePlan({U,level:getLevel(),entry:e,day:today(),now:now(),due:adaptive.dueItems?.(getLevel())||[],weakAreas:weak.focus(getLevel())});save();return e.session}
 function releaseClip(){if(url){URL.revokeObjectURL(url);url=''}}
 function leave(){epoch++;playEpoch++;recorder.abort();if(micPending)cancelMic();micPending=false;releaseClip();recNotice='';speechNotice='';stopAudio();conversationToken=null}
 function audio(s,r,slow){if(recorder.active()||micPending){toast('Stop the microphone first.');return}const own=document.querySelector('#guided-recording');own?.pause?.();const token=++playEpoch;say(r.fr,slow?.55:undefined,()=>{if(token===playEpoch&&isToday()&&session()===s){act('lis')}if(token===playEpoch&&isToday()&&session()===s&&s.stage===2&&item(s)===r&&!s.feedback){s.played=r.id;refresh()}},()=>{})}
 const refresh=()=>{save();if(isToday())render()};
 function item(s){return (s.stage===0?s.review:s.stage===2?s.quiz:s.items)[s.index]}
 function advance(s,skipped=false){leave();s.steps.push({id:GUIDE_STAGES[s.stage].id,skipped});s.stage++;s.index=0;s.feedback=null;s.played=null;if(s.stage>=GUIDE_STAGES.length){s.done=true;s.finishedOn=today();const e=entry();e.sessionCount=(e.sessionCount||e.history.length)+1;if(!s.weekly&&s.answers.some(x=>x.skill==='Listening'&&x.kind==='checked')&&s.answers.some(x=>x.skill==='Speaking'&&['voice','self'].includes(x.kind))&&!e.completed.includes(s.lessonId))e.completed.push(s.lessonId);e.history.push({day:s.day,lessonId:s.lessonId,lesson:s.lesson,weekly:s.weekly,steps:s.steps,results:s.answers.map(x=>({skill:x.skill,ok:x.ok,kind:x.kind})),conversation:s.conversation});e.history=e.history.slice(-180)}refresh()}
 function next(s){if(recorder.active()||micPending)return toast('Stop the microphone first.');const n=(s.stage===0?s.review:s.items).length;if(s.stage===1||s.stage===0&&s.reviewOrientation)act('learn');leave();s.feedback=null;s.played=null;s.index++;if(s.index>=n)advance(s);else refresh()}
 function assess(s,r,answer,kind){
  if(s.feedback||!r)return;const skill=s.stage===2?'Listening':s.stage===3?'Speaking':'Vocabulary';
  if(kind==='skip'){s.answers.push({id:r.id,skill,ok:null,kind:'skip'});s.feedback={kind,ok:null,answer:''};refresh();return}
  const ok=kind==='self'?answer==='yes':guideNorm(answer)===guideNorm(s.stage===2?r.en:r.fr);
  // Only actual English comprehension choices or recognized speech are checked; self-checks are not mastery evidence.
  s.feedback={kind,ok,answer:kind==='self'?'':answer};s.answers.push({id:r.id,skill,ok,kind});
  guideSchedule(entry(),r,ok,now());if(kind==='voice')act('spk');else if(kind==='self'&&s.stage===3&&url)act('spk');else if(kind!=='self'&&s.stage!==2)act('learn');
  if(s.stage===0&&r.adaptiveId&&kind!=='self')adaptive.record({id:r.adaptiveId,level:s.level,skill:'Vocabulary',lesson:r.lesson,fr:r.fr,answer,ok,category:'Guided revision'});
  else weak.record({level:s.level,fr:r.fr,answer:kind==='self'?'':answer,skill,lesson:r.lesson,prompt:r.en,ok,reason:kind==='self'?'Guided self-rated practice':kind==='voice'?'Guided recognized transcript comparison':'Guided checked comprehension / recall',evidence:kind!=='self'});
  refresh()
 }
 function finishConversation(s,skip){if(!skip&&s.conversation.voice+s.conversation.typed===0)return toast('Complete one conversation turn, or explicitly skip.');advance(s,skip)}
 function launchConversation(s){const token={level:s.level,day:s.day,lessonId:s.lessonId};leave();conversationToken=token;openPartner({topic:s.lesson,phrases:s.items.slice(0,6).map(r=>({fr:r.fr,en:r.en})),weekly:s.weekly})}
 function partnerTurn(source){const s=session();if(!conversationToken||!s||s.done||s.stage!==4||s.level!==conversationToken.level||s.day!==conversationToken.day||s.lessonId!==conversationToken.lessonId)return;if(source==='voice')s.conversation.voice++;else s.conversation.typed++;save()}
 const btn=(a,label,extra='')=>'<button type="button" data-guided="'+a+'" '+extra+'>'+label+'</button>';
 const controls=(slow=true)=>'<div class="row">'+btn('audio','','class="audio-icon audio-play" title="Listen" aria-label="Listen to the French model"')+(slow?btn('slow','','class="audio-icon audio-slow" title="Listen slowly" aria-label="Listen slowly"'):'')+'</div>';
 function view(){
  const s=plan();if(!s)return '';
  const completed=s.steps.length,actual=s.answers.filter(x=>x.kind==='checked'||x.kind==='voice'),correct=actual.filter(x=>x.ok).length,g=GUIDE_STAGES[s.stage];
  const backup='<details class="guide-backup"><summary>Guided progress backup</summary>'+btn('export','Export guided progress JSON')+' <label>Restore <input type="file" id="guided-import" accept="application/json"></label></details>';
  const heading='<section class="card guide-shell"><div class="guide-heading"><div><div class="page-kicker">TODAY’S GUIDED SESSION · '+esc(s.level)+'</div><h2>'+esc(s.weekly?'Weekly review · '+s.lesson:s.lesson)+'</h2><p class="mut">'+esc(s.description||'Your conversation-first session')+'</p></div><span class="guide-pill">'+(completed)+'/5 activities</span></div><progress class="guide-progress" max="5" value="'+completed+'" aria-label="Activities completed"></progress><div class="guide-stages">'+GUIDE_STAGES.map((x,i)=>'<div class="guide-step '+(i===s.stage&&!s.done?'current':s.steps[i]?'finished':'')+'"><b>'+esc(x.title)+'</b><small>'+(s.steps[i]?(s.steps[i].skipped?'Skipped':'Completed'):x.minutes+' min')+'</small></div>').join('')+'</div>';
  if(s.done)return heading+'<div class="guide-body"><h3>Session finished</h3><p>'+completed+' activities ended · '+correct+'/'+actual.length+' checked model / meaning answers · '+s.conversation.voice+' spoken and '+s.conversation.typed+' typed conversation turns.</p><p class="mut">Time targets are suggestions; completion is not a proficiency rating. Missed items return for revision. Come back tomorrow for the next session, or continue independent practice.</p>'+'<button data-a="tab:prog">Level progress</button> <button data-a="tab:weak">Weak Areas</button></div>'+backup+'</section>';
  if(!s.started)return heading+'<div class="guide-body"><p>30-minute suggested sequence. Work at your own pace; your place is saved for this level.</p>'+btn('start','Start today’s learning','class="pri"')+' <button data-a="tab:learn">Independent lessons</button></div>'+backup+'</section>';
  let body='<div class="guide-body"><h3>'+esc(g.title)+'</h3><p class="mut">'+esc(g.description)+'</p>';
  if(s.stage===4){body+='<p>Camille will practise today’s topic and selected expressions with you. Claude requires its supported Artifact host. If unavailable, speak the examples aloud or use the independent recording tools, then skip the AI activity.</p><div class="guide-phrases">'+s.items.slice(0,6).map(r=>'<div><b lang="fr-CA">'+esc(r.fr)+'</b><small>'+esc(r.en)+'</small><button data-guided="phrase" data-guided-id="'+esc(r.id)+'" aria-label="Play phrase">▶</button></div>').join('')+'</div><p>'+s.conversation.voice+' spoken · '+s.conversation.typed+' typed conversation turns</p>'+btn('partner','Open lesson conversation','class="pri"')+' '+btn('finish','Finish session',s.conversation.voice+s.conversation.typed?'':'disabled')+' '+btn('skip-stage','Skip AI activity');}
  else{
   const r=item(s),f=s.feedback,study=s.stage===1||s.stage===0&&s.reviewOrientation,total=s.stage===0?s.review.length:s.items.length;
   body+='<div class="guide-count">'+(s.index+1)+' / '+total+'</div>';
   if(study){body+='<p class="guide-fr" lang="fr-CA">'+esc(r.fr)+'</p><p>'+esc(r.en)+'</p>'+(r.pattern?'<p class="mut">'+esc(r.pattern)+'</p>':'')+controls()+btn('next',s.index+1===total?'Continue to next activity':'Next phrase','class="pri"');}
   else if(s.stage===2){body+='<p>Listen before choosing the meaning. French is hidden until you answer.</p>'+controls();if(!f)body+='<div class="guide-choices">'+r.options.map((o,i)=>btn('choice',esc(o),'class="opt" data-guided-option="'+i+'" '+(s.played===r.id?'':'disabled'))).join('')+'</div>';}
   else if(s.stage===0){body+='<p>'+esc(r.en)+'</p><p class="mut">Say the French aloud, then reveal and self-check.</p>';if(!f)body+=btn('reveal','Reveal model');}
   else {body+='<p class="guide-cue">'+esc(r.en)+'</p><p class="mut">Recall the French without reading it. Record your own voice or use speech recognition. Recording is local and temporary.</p>';
    if(!f)body+='<div class="row">'+btn('record',recorder.active()?'Stop recording':'Record actual voice','class="pri" '+(micPending?'disabled':''))+' '+btn('mic',micPending?'Cancel / retry speech recognition':'Speak · recognize text',recorder.active()?'disabled':'')+' '+btn('reveal','Reveal & self-check',recorder.active()||micPending?'disabled':'')+'</div>';
    if(recNotice||speechNotice)body+='<p role="status">'+esc(recNotice||speechNotice)+'</p>';
    if(url)body+='<audio id="guided-recording" controls preload="metadata" src="'+esc(url)+'"></audio> '+btn('own-slow','Play my voice slowly')+' '+(f?btn('compare','Compare French → my voice'):'')+' '+btn('delete','Delete clip');
   }
   if(f){body+='<div class="guide-feedback" role="status"><strong>'+esc(f.kind==='reveal'?'Compare with the model':f.kind==='skip'?'Not graded':f.kind==='voice'?(f.ok?'Recognized text matches the model':'Recognized text differs; other valid replies may exist'):f.kind==='self'?(f.ok?'Self-rated: remembered':'Self-rated: needs review'):f.ok?'Correct meaning':'Review this meaning')+'</strong><p lang="fr-CA">'+esc(r.fr)+'</p><p>'+esc(r.en)+'</p>'+controls();if(f.kind==='voice')body+='<p>Recognized: '+esc(f.answer)+'</p><p class="mut">This is transcript matching, not a pronunciation score.</p>';if(f.kind==='reveal')body+=btn('self-yes','I remembered')+' '+btn('self-no','Needs practice');else body+=btn('next',s.index+1===total?'Continue to next activity':'Next','class="pri"');body+='</div>'}
   if(!study&&!f)body+=btn('skip-item','Skip · not graded',recorder.active()||micPending?'disabled':'');
   body+='<div class="guide-secondary">'+btn('skip-stage','Skip this activity')+'</div>';
  }
  return heading+body+'</div>'+backup+'</section>'
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-guided]');if(!b||!isToday())return;const s=session(),a=b.dataset.guided;if(!s)return;
  if(a==='export'){const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),link=document.createElement('a'),href=URL.createObjectURL(blob);link.href=href;link.download='parlons-guided-progress.json';link.click();setTimeout(()=>URL.revokeObjectURL(href),1000);return}
  if(s.done)return;if(a==='start'){s.started=true;refresh();return}if(!s.started)return;
  const r=item(s);
  if(a==='skip-stage'){advance(s,true);return}if(a==='next'){if(s.stage===1||s.stage===0&&s.reviewOrientation||s.feedback&&s.feedback.kind!=='reveal')next(s);return}
  if(a==='partner'&&s.stage===4){launchConversation(s);return}if(a==='finish'&&s.stage===4){finishConversation(s,false);return}
  if(a==='phrase'&&s.stage===4){const x=s.items.find(r=>r.id===b.dataset.guidedId);if(x)audio(s,x,false);return}
  if(!r)return;if(a==='audio'||a==='slow'){if(s.stage===1||s.stage===0&&s.reviewOrientation||s.stage===2||s.feedback)audio(s,r,a==='slow');return}
  if(a==='choice'&&s.stage===2&&!s.feedback&&s.played===r.id){const option=r.options[Number(b.dataset.guidedOption)];if(option)assess(s,r,option,'checked');return}
  if(a==='skip-item'&&!s.feedback){assess(s,r,'','skip');return}
  if(a==='reveal'&&!s.feedback&&(s.stage===0||s.stage===3)){s.feedback={kind:'reveal'};refresh();return}
  if((a==='self-yes'||a==='self-no')&&s.feedback?.kind==='reveal'){s.feedback=null;assess(s,r,a==='self-yes'?'yes':'no','self');return}
  if(s.stage!==3)return;
  if(a==='delete'){releaseClip();recNotice='';refresh();return}
  if(a==='compare'&&s.feedback&&url){const el=document.querySelector('#guided-recording');el?.pause?.();const token=++playEpoch;say(r.fr,undefined,()=>{if(token===playEpoch&&url&&isToday()){const own=document.querySelector('#guided-recording');if(own){own.currentTime=0;own.playbackRate=1;own.play().catch(()=>toast('Press play on your recording.'))}}});return}
  if(a==='own-slow'){stopAudio();const el=document.querySelector('#guided-recording');if(el){el.playbackRate=.75;el.currentTime=0;el.play().catch(()=>toast('Press play on your recording.'))}return}
  if(s.feedback)return;
  if(a==='record'){if(recorder.active()){recorder.stop();return}if(micPending)return;stopAudio();releaseClip();speechNotice='';const token=++epoch;recorder.start({state:m=>{if(token===epoch){recNotice=m;refresh()}},result:blob=>{if(token===epoch){url=URL.createObjectURL(blob);recNotice='Recorded. Replay, then reveal the model.';refresh()}},fail:m=>{if(token===epoch){recNotice=m;refresh()}}});return}
  if(a==='mic'){if(micPending){epoch++;cancelMic();micPending=false;speechNotice='Speech recognition cancelled.';refresh();return}if(recorder.active()||micIsOn())return;stopAudio();releaseClip();recNotice='';micPending=true;speechNotice='Speak now. If blocked, cancel / retry or use record-only.';const token=++epoch;refresh();mic(t=>{if(token!==epoch||!isToday())return;micPending=false;assess(s,r,String(t),'voice')});return}
 });
 document.addEventListener('change',async e=>{if(e.target.id!=='guided-import')return;try{const x=JSON.parse(await e.target.files[0].text());if(!guideValidBackup(x,U))throw Error();leave();db=x;refresh();toast('Guided progress restored. Other module progress is unchanged.')}catch{toast('Invalid guided progress backup. No changes made.')}});
 globalThis.addEventListener?.('pagehide',leave);document.addEventListener('visibilitychange',()=>{if(document.hidden&&isToday()){leave();render()}});
 return {view,leave,partnerTurn,returnFromPartner:()=>{conversationToken=null},hasConversation:()=>!!conversationToken,exportData:()=>JSON.parse(JSON.stringify(db))};
}
