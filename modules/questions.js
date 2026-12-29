import {questionSpeakerVoices,createQuestionWakeLock,speakQuestionLine} from './question-audio.js';
import {QUESTION_INTENTS,QUESTION_LEVELS,QUESTION_STYLES} from './question-data.js';
import {QUESTION_ANSWERS,QUESTION_SCENARIOS,questionAnswerModels,questionFollowUp,questionDialogueGroups,questionDialogueReply,questionContinuousPairs,QUESTION_MISTAKES,QUESTION_TRANSFORMS} from './question-conversation-data.js';
import {createGuideRecorder} from './guided.js';
import {createPartnerVoice,hasUnexpectedSpeechScript,FRENCH_SCRIPT_NOTICE} from './partner-voice.js';
import {installQuestionFormation} from './question-formation.js';

const QUESTION_PROGRESS_KEY='parlons-conversation-questions-v1';
const questionNormalize=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[’‘ʼ]/g,"'").replace(/[‐‑–]/g,'-').trim().replace(/[?!.,;:]+$/,'').replace(/\s+/g,' ').trim();
const questionSearch=s=>questionNormalize(s).normalize('NFD').replace(/\p{M}/gu,'');
export function questionMatches(intent,answer){return [...Object.values(intent.forms),...Object.values(intent.styles||{}),...Object.values(intent.legacyForms||{}),...(intent.extraForms||[])].some(fr=>questionNormalize(fr)===questionNormalize(answer))}
export function installQuestions({esc,say,stopAudio=()=>{},render,toast,weak,act=()=>{},getLevel,isActive,mic,micIsOn=()=>false,cancelMic=()=>{},storage,ai,openPartner,getVoices=()=>[],subscribeVoices=()=>{},audioActive=()=>null,requestWakeLock,recorder=createGuideRecorder(),hostVoice=null,voiceCapture=null,doc=globalThis.document,env=globalThis}){
 const topics=[...new Set(QUESTION_INTENTS.map(x=>x.topic))];let db={version:1,levels:{}};
 try{let d=JSON.parse(storage?.getItem(QUESTION_PROGRESS_KEY)||'null');if(d?.version===1&&d.levels&&typeof d.levels==='object'&&!Array.isArray(d.levels))db=d}catch{}
 const level=()=>getLevel(),bucket=()=>db.levels[level()]??={},row=x=>bucket()[x.id]??={heard:0,listen:0,listenCorrect:0,recalls:0,confidence:''};
 const save=()=>{try{storage?.setItem(QUESTION_PROGRESS_KEY,JSON.stringify(db))}catch{toast('Question progress could not be saved.')}};
 let mode='daily',topic='All',query='',page=0,bankDisplay='styles',showEn=true,filter='all',index=0,ready=false,checked=false,feedback='',answer='',heardText='',aiBusy=false,choices=[],epoch=0,playing='',playingVersion='',timer,clip='',recEpoch=0,recNotice='';
 const combinedVoice=voiceCapture||createPartnerVoice(env);
 let captureBackend=null,captureChoice='auto',captureFallback=false;
 const captureActive=()=>!!captureBackend?.active()||recorder.active();
 const captureOptions=()=>[
  ...(combinedVoice.supported()?[['auto','Record + transcribe',combinedVoice]]:[]),
  ...(recorder.supported?.()!==false?[['record','Record voice only',recorder]]:[]),
  ...(hostVoice?.supported()?[['host','Claude dictation only',hostVoice]]:[])
 ];
 const captureSelection=()=>captureOptions().find(x=>x[0]===captureChoice)||captureOptions()[0];
 function cancelCapture(){recEpoch++;captureBackend?.abort();captureBackend=null;recorder.abort()}
 function captureSettings(){
  const options=captureOptions(),selected=captureSelection();
  return (captureFallback||!combinedVoice.supported())&&options.length>1?`<label class="cq-capture-fallback">Microphone fallback<select id="cq-capture-mode" ${captureActive()?'disabled':''}>${options.map(([key,label])=>`<option value="${key}" ${selected?.[0]===key?'selected':''}>${label}</option>`).join('')}</select></label>`:'';
 }
 function captureControls(){
  const selected=captureSelection(),label=selected?.[0]==='record'?'🎙 Record voice':selected?.[0]==='host'?'🎙 Dictate':'🎙 Speak';
  return b('record',captureActive()?'■ Stop speaking':label,`class="pri ${captureActive()?'rec':''}" aria-label="${captureActive()?'Stop speaking':'Speak and capture your reply'}"`)+(clip?b('delete','Delete recording',captureActive()?'disabled':''):'');
 }
 function startCapture(){
  if(captureActive()){captureBackend?.stop();return}
  if(micIsOn())return toast('Stop the other active microphone first.');
  const selected=captureSelection();
  if(!selected){recNotice='Microphone capture is unavailable. Type your French reply instead.';refresh();return}
  stop();release();answer=heardText='';feedback='';checked=false;
  const token=++recEpoch,id=current()?.id,lv=level(),m=mode,valid=()=>token===recEpoch&&isActive()&&level()===lv&&mode===m&&current()?.id===id;
  const [kind,,backend]=selected;captureBackend=backend;recNotice='Preparing microphone…';refresh();
  const state=message=>{if(valid()){recNotice=message;refresh()}};
  const fail=message=>{if(valid()){captureBackend=null;captureFallback=true;recNotice=message+' Choose another available capture mode or type your reply.';refresh()}};
  const result=({text='',blob=null,notice=''})=>{
   if(!valid())return;captureBackend=null;
   let messages=[];
   if(blob?.size){clip=env.URL.createObjectURL(blob);act('spk');messages.push('Your recording is ready to play back.')}
   else messages.push('No original recording available.');
   if(text&&!hasUnexpectedSpeechScript(text)){answer=heardText=String(text).trim();messages.push('Transcript ready — review it before checking.')}
   else if(text){captureFallback=true;messages.push(FRENCH_SCRIPT_NOTICE)}
   else {captureFallback=true;messages.push('No transcript. Type your reply or try again.')}
   if(notice)messages.push(notice);
   recNotice=messages.join(' ');refresh();
  };
  if(kind==='record')backend.start({state,fail,result:blob=>result({blob})});
  else backend.start({state,fail,result,record:true,allowPartial:true,locale:'fr-CA',silence:3500});
  refresh();
 }
 const audioLanguageKey='parlons-question-english-audio-v1';
 let englishFirst=false;try{englishFirst=storage?.getItem(audioLanguageKey)==='true'}catch{}
 const formation=installQuestionFormation({esc,say,stopAudio,render,toast,weak,act,getLevel,isActive:()=>isActive()&&mode==='formation',mic,micIsOn,cancelMic,storage,ai,openPartner,doc,env,englishFirst:()=>englishFirst,beforePlay:()=>{if(playing||qaRunning||bankRunning)stop()}});
 const todayKey=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
 let dailyScope='',playerStyle='all',playerRepeat=1,playerPause=1.5,playerScroll=false,playerSettingsOpen=false,listenType='meaning',transformIndex=0,transformStyle='inversion',transformInput='',transformResult='';
 // Question Bank sessions retain a stable cursor only after a confirmed line.
 const bankPlaybackKey='parlons-question-bank-playback-v1',bankDisplays=['styles','answers','level','levels','legacy'],bankStyles=['all','level','spoken','standard','inversion','qa'];
 const bankIds=new Set(QUESTION_INTENTS.map(x=>x.id));
 let bankAutoNext=true,bankRunning=false,bankStatus='',bankSaved={};
 const bankValidSession=(v,lv)=>!!v&&v.level===lv&&topics.concat('All').includes(v.topic)&&typeof v.query==='string'&&v.query.length<=500&&['all','again'].includes(v.filter)&&bankDisplays.includes(v.display)&&bankStyles.includes(v.style)&&[1,2,3].includes(v.repeat)&&[1.5,3,5,8].includes(v.pause)&&['scroll','autoNext','slow'].every(k=>typeof v[k]==='boolean')&&Array.isArray(v.ids)&&v.ids.length>0&&v.ids.length<=QUESTION_INTENTS.length&&new Set(v.ids).size===v.ids.length&&v.ids.every(id=>bankIds.has(id))&&v.cursor&&v.ids.includes(v.cursor.id)&&Number.isInteger(v.cursor.round)&&v.cursor.round>=0&&v.cursor.round<v.repeat&&Number.isInteger(v.cursor.slot)&&v.cursor.slot>=0&&v.cursor.slot<6&&Number.isInteger(v.cursor.page)&&v.cursor.page>=0&&v.cursor.page<Math.ceil(QUESTION_INTENTS.length/20);
 try{const d=JSON.parse(storage?.getItem(bankPlaybackKey)||'null');if(d?.version===1){if(typeof d.autoNext==='boolean')bankAutoNext=d.autoNext;for(const lv of QUESTION_LEVELS)if(bankValidSession(d.levels?.[lv],lv))bankSaved[lv]=d.levels[lv]}}catch{}
 const bankPersist=()=>{try{storage?.setItem(bankPlaybackKey,JSON.stringify({version:1,autoNext:bankAutoNext,levels:bankSaved}))}catch{}};
 const bankCheckpoint=()=>dailyScope?'':bankSaved[level()];
 const due=x=>{const v=bucket()[x.id];return v?.confidence==='again'||(v?.listen>0&&!v?.listenCorrect)};
 const daily=()=>{db.daily??={};let d=db.daily[level()];if(!d||d.date!==todayKey()){const ranked=[...QUESTION_INTENTS].sort((a,b)=>Number(due(b))-Number(due(a))||((bucket()[a.id]?.heard||0)+(bucket()[a.id]?.recalls||0))-((bucket()[b.id]?.heard||0)+(bucket()[b.id]?.recalls||0)));const weak=ranked.filter(due),rest=ranked.filter(x=>!due(x)),offset=(new Date().getDate()*7)%Math.max(1,rest.length);d={date:todayKey(),ids:[...weak,...rest.slice(offset),...rest.slice(0,offset)].slice(0,10).map(x=>x.id),done:[]};db.daily[level()]=d;save()}return d};
 const scenario=()=>QUESTION_SCENARIOS.find(s=>s.topic===topic)||QUESTION_SCENARIOS[0];
 const pool=()=>dailyScope&&mode!=='review'?daily().ids.map(id=>QUESTION_INTENTS.find(x=>x.id===id)).filter(Boolean):mode==='conversation'?scenario().ids.map(id=>QUESTION_INTENTS.find(x=>x.id===id)).filter(Boolean):topics.flatMap(t=>QUESTION_INTENTS.filter(x=>x.topic===t)).filter(x=>(mode==='review'?due(x):true)&&(topic==='All'||x.topic===topic)&&(filter==='all'||bucket()[x.id]?.confidence==='again')&&questionSearch([x.en,x.topic,...Object.values(x.forms),...Object.values(x.legacyForms||{})].join(' ')).includes(questionSearch(query)));
 const current=()=>pool()[Math.max(0,Math.min(index,pool().length-1))];
 const refresh=()=>{if(isActive()&&!doc.hidden)render()};
 function stats(l=level()){const b=db.levels[l]||{};return {total:QUESTION_INTENTS.length,heard:QUESTION_INTENTS.filter(x=>b[x.id]?.heard>0).length,checked:QUESTION_INTENTS.filter(x=>b[x.id]?.listen>0).length,correct:QUESTION_INTENTS.filter(x=>b[x.id]?.listenCorrect>0).length,recalled:QUESTION_INTENTS.filter(x=>b[x.id]?.recalls>0).length,again:QUESTION_INTENTS.filter(x=>b[x.id]?.confidence==='again').length,replied:QUESTION_INTENTS.filter(x=>b[x.id]?.replyMatched>0).length,replyPractised:QUESTION_INTENTS.filter(x=>b[x.id]?.replyAttempts>0||b[x.id]?.replySelf>0).length}}
 function release(){doc.querySelector('#cq-recording')?.pause?.();if(clip){env.URL.revokeObjectURL(clip);clip=''}}
 const schedule=env.setTimeout?.bind(env)||globalThis.setTimeout,unschedule=env.clearTimeout?.bind(env)||globalThis.clearTimeout;
 function stop(){epoch++;unschedule(timer);timer=undefined;playing=playingVersion='';if(qaRunning)qaStatus='Paused';qaRunning=false;qaSpeaking=false;if(bankRunning){bankStatus='Paused — position saved';bankRunning=false;bankPersist()}bankSpeaking=false;qaWake.setWanted(false);qaPersist();stopAudio()}
 function leave(){if(mode==='formation')formation.leave();cancelCapture();if(micIsOn())cancelMic();stop();release();ready=checked=false;answer=heardText=feedback=recNotice='';choices=[];aiBusy=false}
 function reset(){leave();const x=current();if(x){const same=QUESTION_INTENTS.filter(y=>y.topic===x.topic&&y.id!==x.id);const distract=same.slice(index%same.length).concat(same).filter((y,i,a)=>a.findIndex(v=>v.id===y.id)===i).slice(0,3);choices=[x,...distract];const k=(index+QUESTION_LEVELS.indexOf(level()))%choices.length;choices=choices.slice(k).concat(choices.slice(0,k));}}
 function select(i){index=Math.max(0,Math.min(i,pool().length-1));reset();refresh()}
 function playQueue(list,versions,repeat){
  // Row-major: each selected style and reply, then the requested repetitions.
  return list.flatMap(x=>Array.from({length:repeat},(_,round)=>versions.map((key,slot)=>{
   const answer=key.startsWith('alternative-')||key==='negative'||key.startsWith('answer-');
   const model=key.startsWith('alternative-')?QUESTION_ANSWERS[x.id]?.alternatives?.[Number(key.slice(12))]:key==='negative'?QUESTION_ANSWERS[x.id]?.negative:key.startsWith('answer-')?(mode==='bank'&&bankDisplay==='answers'?questionDialogueReply(x,key.slice(7)):questionAnswerModels(x,key.slice(7))):{fr:x.forms[key]||x.styles[key]||x.legacyForms?.[key.replace('old-','')],en:x.en};
   return {x,key,round,slot,fr:model?.fr,en:model?.en,role:answer?'answer':'question'}
  })).flat()).filter(item=>item.fr)
 }
 function play(list,slow=false,{allowGate=false,version=level(),versions=[version],repeat=1,pause=1.5,scroll=false,session=null}={}){
  if(captureActive()||micIsOn())return toast('Stop the microphone first.');doc.querySelector('#cq-recording')?.pause?.();if(mode==='formation')formation.pauseForExternalAudio();stop();const token=epoch,lv=level();
  const queue=playQueue(list,versions,repeat),positions=session?new Map(bankItems().map((x,i)=>[x.id,i])):null;
  let at=session?.cursor?queue.findIndex(item=>item.x.id===session.cursor.id&&item.round===session.cursor.round&&item.slot===session.cursor.slot):0;
  if(!queue.length||at<0){if(session){bankStatus='Saved playback no longer matches. Start a new session.';refresh()}return}
  const isHeard=({x,key})=>key===lv||x.styles[key]===x.forms[lv];
  // Restore completed-line evidence so resuming the next style or repetition
  // within an intent does not increment that intent's heard count a second time.
  const heardIds=new Set(queue.slice(0,at).filter(isHeard).map(({x})=>x.id));
  const saveCursor=()=>{if(!session||at>=queue.length)return;const item=queue[at];session.cursor={id:item.x.id,round:item.round,slot:item.slot,page:Math.floor(positions.get(item.x.id)/20)};bankSaved[lv]=session;bankPersist()};
  bankRunning=!!session;if(session){bankStatus='Playing';saveCursor()}qaWake.setWanted(mode==='bank'&&qaKeepAwake);
  const valid=()=>isActive()&&token===epoch&&lv===level();
  const finish=(failed=false)=>{playing=playingVersion='';timer=undefined;bankSpeaking=false;if(session){bankRunning=false;bankStatus=failed?'Audio unavailable — resume when ready':'Finished — all selected questions played';if(!failed){delete bankSaved[lv];bankPersist()}}qaWake.setWanted(false);refresh()};
  const next=()=>{if(!valid())return;if(at>=queue.length){finish();return}const {x,key,fr,en,role}=queue[at],step=at;let completed=false;
   if(session){page=Math.floor(positions.get(x.id)/20);bankStatus='Playing'}
   playing=x.id;playingVersion=key;bankSpeaking=true;refresh();if(scroll&&!doc.hidden)doc.querySelector('[data-cq-playing="true"]')?.scrollIntoView?.({block:'nearest',behavior:'smooth'});
   speakQuestionLine({say,fr,en,slow,englishFirst:englishFirst&&mode!=='listen',valid:()=>valid()&&!completed&&step===at,onEnd:()=>{if(!valid()||completed||step!==at)return;completed=true;bankSpeaking=false;
    if(!heardIds.has(x.id)&&isHeard({x,key})){heardIds.add(x.id);row(x).heard++;save();act('lis')}
    if(allowGate&&x===current())ready=true;
    at++;if(at<queue.length){if(session){saveCursor();bankStatus='Waiting for next line';playing=playingVersion='';refresh()}timer=schedule(next,pause*1000)}else finish();
   },onError:()=>{if(!valid()||completed||step!==at)return;completed=true;feedback='Audio could not play. Check the browser’s French voice.';finish(true);if(mode==='bank')toast(feedback)},frOptions:qaVoiceOptions(role)})};
  next()
 }
 // Continuous listening: Q → A → repeat the same pair, then advance.
 let qaTopic='All',qaRepeat=2,qaStyle='spoken',qaSlow=false,qaEnglish=true,qaGap=1.5,qaIndex=0,qaRound=0,qaPart=0,qaRunning=false,qaStatus='Ready',qaSnapshot=[];
 // Playback preferences and checkpoint are device-local, separate from mastery.
 const qaSettingsKey='parlons-qa-player-v1';
 let qaPrefs={question:'auto',answer:'auto'},qaBackground=true,qaKeepAwake=false,qaSpeaking=false,bankSpeaking=false,qaCursorLevel=level(),qaStored=null;
 try{qaStored=JSON.parse(storage?.getItem(qaSettingsKey)||'null')}catch{}
 if(qaStored&&typeof qaStored==='object'){
  for(const role of ['question','answer'])if(typeof qaStored[role]==='string'&&qaStored[role].length<=500)qaPrefs[role]=qaStored[role];
  if(typeof qaStored.background==='boolean')qaBackground=qaStored.background;
  if(typeof qaStored.keepAwake==='boolean')qaKeepAwake=qaStored.keepAwake;
 }
 const qaWake=createQuestionWakeLock({request:requestWakeLock,visible:()=>!doc.hidden,onState:()=>refresh()});
 const qaSpeakers=()=>questionSpeakerVoices(getVoices(),qaPrefs);
 const qaVoiceOptions=role=>({voice:qaSpeakers()[role],questionPlayback:true});
 function qaPersist(){
  try{storage?.setItem(qaSettingsKey,JSON.stringify({...qaPrefs,background:qaBackground,keepAwake:qaKeepAwake,topic:qaTopic,repeat:qaRepeat,style:qaStyle,slow:qaSlow,english:qaEnglish,gap:qaGap,pair:qaActive()?.id,round:qaRound,part:qaPart,level:qaCursorLevel,finished:qaStatus==='Finished',coverage:2}))}catch{}
 }
 function qaSpeakerSettings(){
  const speakers=qaSpeakers(),control=(role,title)=>`<div class="qa-speaker-control qa-role-${role}"><div class="qa-speaker-name"><strong>${title}</strong><span>${esc(speakers.label(speakers[role]))}</span></div>${audio('qa-preview:'+role,'Preview '+title)}</div>`;
  const note=!speakers.list.length?'No French voice listed yet; browser French default will be tried.':!speakers.answerMale?'No male French voice could be identified. Using the best available French voice instead.':speakers.answer===speakers.question?'The same male voice is used for both roles because it is the best available match.':speakers.answerEnhanced?'Natural-quality male answer voice selected from your device.':'Male answer voice selected from your device. Install an enhanced French voice for more natural speech if needed.';
  return `<div class="qa-speakers"><div class="qa-speaker-grid">${control('question','Question voice')}${control('answer','Answer voice')}</div><p class="mut qa-voice-note">${esc(note)}${speakers.missingQuestion?' Saved question voice unavailable — fallback.':''} Voice quality and accent depend on your device; Canadian French is preferred when comparable.</p><div class="qa-background-controls"><label><input type="checkbox" id="qa-background" ${qaBackground?'checked':''}> Continue when switching browser tabs</label><label><input type="checkbox" id="qa-keep-awake" ${qaKeepAwake?'checked':''}> Keep screen awake during playback</label>${qaKeepAwake?`<small role="status" class="mut">${esc(qaWake.state())}</small>`:''}</div><p class="mut qa-voice-note">Background playback is best effort: browsers may suspend speech when a phone locks. Keep screen awake works only when supported and visible. Continuous Q&A and Question Bank save your position; Resume replays the interrupted line if needed.</p></div>`
 }
 const qaCache=new Map();
 const qaPairs=()=>{const lv=level();if(!qaCache.has(lv))qaCache.set(lv,questionContinuousPairs(lv));return qaCache.get(lv)};
 const qaTopics=topics;
 const qaPool=()=>qaPairs().filter(q=>qaTopic==='All'||q.topic===qaTopic);
 const qaActive=()=>qaPool()[Math.min(qaIndex,qaPool().length-1)];
 if(qaStored&&typeof qaStored==='object'){
  if(qaTopics.includes(qaStored.topic)||qaStored.topic==='All')qaTopic=qaStored.topic;
  if([1,2,3].includes(qaStored.repeat))qaRepeat=qaStored.repeat;
  if(QUESTION_STYLES.some(([k])=>k===qaStored.style))qaStyle=qaStored.style;
  if(typeof qaStored.slow==='boolean')qaSlow=qaStored.slow;
  if(typeof qaStored.english==='boolean')qaEnglish=qaStored.english;
  if([.5,1.5,3,5].includes(qaStored.gap))qaGap=qaStored.gap;
  const i=qaPool().findIndex(x=>x.id===qaStored.pair);
  if(i>=0){
   qaIndex=i;qaRound=Number.isInteger(qaStored.round)&&qaStored.round>=0&&qaStored.round<qaRepeat?qaStored.round:0;qaPart=qaStored.part===1?1:0;
   qaCursorLevel=QUESTION_LEVELS.includes(qaStored.level)?qaStored.level:level();
   qaStatus=qaStored.finished?'Finished':'Paused — saved position';
   if(qaStored.finished&&qaStored.coverage!==2){const firstNew=qaPool().findIndex(q=>q.id.startsWith('bank-'));if(firstNew>=0){qaIndex=firstNew;qaPart=qaRound=0;qaStatus='Paused — new questions available'}}
  }
 }

  function qaMove(delta){stop();qaIndex=Math.max(0,Math.min(qaPool().length-1,qaIndex+delta));qaPart=qaRound=0;qaStatus='Ready';qaPersist();refresh()}
 function qaPlay(restart=false){
  if(captureActive()||micIsOn())return toast('Stop the microphone first.');
  stop();qaSnapshot=qaPool();if(!qaSnapshot.length)return;
  if(restart||qaIndex>=qaSnapshot.length){qaIndex=qaRound=qaPart=0}
  if(qaCursorLevel!==level()){qaRound=qaPart=0;qaCursorLevel=level()}
  qaRunning=true;qaStatus='Playing';qaWake.setWanted(qaKeepAwake);qaPersist();const token=epoch,lv=level(),valid=()=>isActive()&&mode==='continuous'&&qaRunning&&token===epoch&&lv===level();
  const next=()=>{
   if(!valid())return;
   if(qaIndex>=qaSnapshot.length){qaRunning=false;qaSpeaking=false;qaStatus='Finished';qaIndex=qaSnapshot.length-1;qaRound=qaPart=0;qaWake.setWanted(false);qaPersist();refresh();return}
   const pair=qaSnapshot[qaIndex],part=qaPart,round=qaRound,index0=qaIndex;let ended=false;
   qaStatus=part?'Answer':'Question';qaSpeaking=true;refresh();
   speakQuestionLine({say,fr:part?pair.answer:pair.styles[qaStyle],en:part?pair.answerEn:pair.en,slow:qaSlow,englishFirst,valid:()=>valid()&&!ended&&part===qaPart&&round===qaRound&&index0===qaIndex,onEnd:()=>{
    if(ended||!valid()||part!==qaPart||round!==qaRound||index0!==qaIndex)return;ended=true;qaSpeaking=false;
    if(qaPart===0){qaPart=1}else{qaPart=0;qaRound++;if(qaRound>=qaRepeat){
     qaRound=0;const q=QUESTION_INTENTS.find(x=>x.id===pair.intent);if(q){row(q).heard++;save();act('lis')}qaIndex++;
    }}
    if(qaIndex>=qaSnapshot.length){next();return}qaStatus='Waiting for next line';qaPersist();refresh();timer=schedule(next,qaGap*1000);
   },onError:()=>{if(!ended&&valid()){ended=true;stop();qaStatus='Audio unavailable — resume when ready';refresh()}},frOptions:qaVoiceOptions(part?'answer':'question')});
  };next()
 }
 function qaLine(role,fr,en,active){
  const label=role==='question'?'Question':'Answer';return `<div class="qa-role-${role} qa-line${active?' qa-active':''}"${active?' aria-current="true"':''}><div class="qa-line-heading"><span class="qa-role-label">${label}</span>${active?'<span class="qa-now-playing">Playing</span>':''}</div><strong lang="fr-CA">${esc(fr)}</strong>${qaEnglish?`<small class="qa-translation">${esc(en)}</small>`:''}</div>`
 }
 function qaToolbar(){
  const list=qaPool();
  return `<div class="cq-toolbar-fields"><label>Topic<select id="qa-topic"><option value="All">All topics (${qaPairs().length})</option>${qaTopics.map(t=>`<option value="${esc(t)}" ${qaTopic===t?'selected':''}>${esc(t)} (${qaPairs().filter(q=>q.topic===t).length})</option>`).join('')}</select></label><label>Go to pair<input type="number" id="qa-position" min="1" max="${list.length}" value="${qaIndex+1}" inputmode="numeric"></label>${b('qa-english',qaEnglish?'Hide English':'Show English','aria-pressed="'+qaEnglish+'"')}</div>
   <div class="row qa-controls">${b('qa-play','▶ Play all','class="pri"')}${b('qa-pause','Pause',qaRunning?'':'disabled')}${b('qa-resume','Resume',qaRunning?'disabled':'')}${b('qa-stop','Stop')}${b('qa-prev','Previous')}${b('qa-next','Next')}</div><details class="cq-player" data-ui-section="questions-continuous-settings"><summary>Playback settings · ${qaRepeat}× · ${qaSlow?'Slow':'Global speed'}</summary><div class="cq-settings-grid">
   <label>Repeat each pair<select id="qa-repeat">${[1,2,3].map(n=>`<option value="${n}" ${n===qaRepeat?'selected':''}>${n}×</option>`).join('')}</select></label><label>Question style<select id="qa-style">${QUESTION_STYLES.map(([k,t])=>`<option value="${k}" ${k===qaStyle?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
   <label>Speed<select id="qa-speed"><option value="normal" ${!qaSlow?'selected':''}>Global speed</option><option value="slow" ${qaSlow?'selected':''}>Slow</option></select></label><label>Pause between lines<select id="qa-gap">${[0.5,1.5,3,5].map(n=>`<option value="${n}" ${n===qaGap?'selected':''}>${n} sec</option>`).join('')}</select></label></div>${qaSpeakerSettings()}</details>`;
 }
 function qaPlayerView(){
  const list=qaPool(),x=qaActive();
  return `<section class="card qa-player"><div class="reading-heading"><div><h2>Continuous Q&A listening</h2><p class="mut">${list.length} pairs · ${new Set(list.map(q=>q.intent)).size} question intents · listen and repeat</p></div><span role="status" class="mut">${esc(qaStatus)}</span></div>
   ${x?`<div class="qa-current"><div class="row"><b>Pair ${qaIndex+1}/${list.length} · Repeat ${qaRound+1}/${qaRepeat}</b><progress max="${list.length}" value="${qaStatus==='Finished'?list.length:qaIndex}"></progress></div><div class="qa-exchange">${qaLine('question',x.styles[qaStyle],x.en,qaRunning&&qaSpeaking&&qaPart===0)}${qaLine('answer',x.answer,x.answerEn,qaRunning&&qaSpeaking&&qaPart===1)}</div></div>`:''}
   <p class="mut">All 500 bank questions are covered. The original caption-based examples include seven additional exchanges; missing bank questions use the sample reply for your study level. Use pause to practise out loud. Listening is not a mastery score.</p><details><summary>Upcoming pairs</summary>${list.slice(qaIndex,qaIndex+10).map((q,i)=>`<div class="qa-row"><div class="qa-role-question qa-upcoming-line"><small class="qa-role-label">Q</small><span lang="fr-CA">${esc(q.styles[qaStyle])}</span></div><div class="qa-role-answer qa-upcoming-line"><small class="qa-role-label">A</small><span lang="fr-CA">${esc(q.answer)}</span></div>${b('qa-jump:'+(qaIndex+i),'Play from here')}</div>`).join('')}</details></section>`
 }
 const b=(a,t,attrs='')=>`<button data-cq="${esc(a)}" ${attrs}>${t}</button>`;
 const audio=(a,label,slow=false)=>b(a,'',`class="audio-icon ${slow?'audio-slow':'audio-play'}" aria-label="${esc(label)}" title="${esc(label)}"`);
 function progress(){const st=stats(),f=formation.stats();return `<section class="card"><h2>Conversation questions · ${level()}</h2><p>${st.heard}/${st.total} heard · ${st.checked} listening checked · ${st.recalled} matched questions · ${st.again} for review</p><progress max="${st.total}" value="${st.checked}"></progress> <p>Formation lab: ${f.matched} matched · ${f.spoken} spoken matches · ${f.listened} listening checked · ${f.again} for review</p><button data-a="tab:questions">Open Questions</button></section>`}
 const levelNote={A0:'Short everyday questions',A1:'Natural everyday word order and est-ce que',A2:'Inversion, polite and more precise wording',B1:'Nuanced and indirect questions'};
 const bankAudio=(x,version,fr)=>`<div class="reading-line-audio">${audio('play:'+x.id+':'+version,'Listen to '+fr)}${audio('slow:'+x.id+':'+version,'Listen slowly: '+fr,true)}</div>`;
 const bankActions=x=>`<div class="cq-row-actions">${b('practice:'+x.id,'Practise','aria-label="Practise this question"')}${b('review:'+x.id,row(x).confidence==='again'?'✓ Review':'Repeat later','aria-pressed="'+(row(x).confidence==='again')+'"')}</div>`;
 function bankRow(x,position=0){
  const active=playing===x.id?'reading-active':'',marker=playing===x.id?' data-cq-playing="true"':'';
  if(bankDisplay==='answers'){const lv=level();return `<article class="cq-dialogue-turn ${active}" data-cq-turn="${esc(x.id)}"${marker}>
   <div class="cq-dialogue-heading qa-role-question"><div><strong class="qa-role-label">${position?'Next question':'Question'}</strong>${showEn?`<span class="cq-turn-meaning mut">${esc(x.en)}</span>`:''}</div><div class="cq-turn-actions">${audio('exchange:'+x.id,'Play question and reply')}${audio('exchange-slow:'+x.id,'Play question and reply slowly',true)}${bankActions(x)}${b('practice-reply:'+x.id,'Answer aloud')}</div></div>
   <div class="cq-style-grid cq-dialogue-questions qa-role-question">${QUESTION_STYLES.map(([key,label])=>{const speaking=playing===x.id&&(playingVersion===key||x.forms[playingVersion]===x.styles[key]);return `<div class="cq-style-cell${speaking?' cq-speaking':''}"${speaking?' aria-current="true"':''}><small>${esc(key==='inversion'&&['home-cook','tech-broken'].includes(x.id)?'Natural direct question':label)}</small><span lang="fr-CA">${esc(x.styles[key])}</span>${bankAudio(x,key,x.styles[key])}</div>`}).join('')}</div>
   ${lv==='B1'?`<div class="cq-b1-wording qa-role-question cq-style-cell${playing===x.id&&playingVersion==='B1'?' cq-speaking':''}"><small>B1 · ${x.everydayQA?'Reference wording':'Polite wording'}</small><span lang="fr-CA">${esc(x.forms.B1)}</span>${bankAudio(x,'B1',x.forms.B1)}</div>`:''}
   <div class="cq-dialogue-reply qa-role-answer"><strong class="qa-role-label">Answer · works with all three styles</strong><div class="cq-answer-grid cq-dialogue-models">${answerCards(x,true,true)}</div>${qaAlternateReplies(x)}</div>
  </article>`}

  if(bankDisplay==='styles')return `<article class="cq-style-row qa-role-question ${active}"${marker}><div class="cq-style-intent">${showEn?`<p class="cq-meaning">${esc(x.en)}</p>`:''}${bankActions(x)}</div><div class="cq-style-grid">${QUESTION_STYLES.map(([key,label])=>`<div class="cq-style-cell${playing===x.id&&playingVersion===key?' cq-speaking':''}"${playing===x.id&&playingVersion===key?' aria-current="true"':''}><small>${esc(key==='inversion'&&['home-cook','tech-broken'].includes(x.id)?'Natural direct question':label)}</small><span lang="fr-CA">${esc(x.styles[key])}</span>${bankAudio(x,key,x.styles[key])}</div>`).join('')}</div></article>`;
  const old=bankDisplay==='legacy',versions=old?QUESTION_LEVELS.map(l=>[l,'old-'+l,x.legacyForms?.[l]]):QUESTION_LEVELS.map(l=>[l,l,x.forms[l]]);
  const variants=versions.filter(([l,,fr])=>fr&&(old||l!==level()));
  return `<article class="cq-row qa-role-question ${active}"${marker}>${showEn?`<p class="cq-meaning">${esc(x.en)}</p>`:''}<div class="cq-french">${old&&x.legacyForms?'':`<div class="cq-model"><span lang="fr-CA">${esc(x.forms[level()])}</span>${bankAudio(x,level(),x.forms[level()])}</div>`}${bankDisplay==='levels'||old?`<div class="cq-variants">${old&&!x.legacyForms?'<div class="mut">New question — no earlier wording.</div>':variants.map(([l,key,fr])=>`<div><small>${l}</small><span lang="fr-CA">${esc(fr)}</span>${bankAudio(x,key,fr)}</div>`).join('')}</div>`:''}</div>${bankActions(x)}</article>`;
 }
 function qaAlternateReplies(x){const items=QUESTION_ANSWERS[x.id]?.alternatives||[];return items.length?`<details><summary>More sample replies (${items.length})</summary><div class="cq-answer-grid">${items.map((m,i)=>`<div class="cq-style-cell qa-role-answer${playing===x.id&&playingVersion==='alternative-'+i?' cq-speaking':''}"${playing===x.id&&playingVersion==='alternative-'+i?' aria-current="true"':''}><span lang="fr-CA">${esc(m.fr)}</span>${showEn?`<small>${esc(m.en)}</small>`:''}${bankAudio(x,'alternative-'+i,m.fr)}</div>`).join('')}</div></details>`:''}
 function answerCards(x,all=false,markLevel=false){const a=QUESTION_ANSWERS[x.id],levels=all?['A0','A1','A2']: [level()];if(!a)return '';return levels.map(l=>{const m=markLevel?questionDialogueReply(x,l):a.models[l],key='answer-'+(l==='A2'&&level()==='B1'?'B1':l);return `<div class="cq-style-cell ${playing===x.id&&playingVersion===key?'cq-speaking':''} qa-role-answer${markLevel&&(l===level()||(l==='A2'&&level()==='B1'))?' cq-current-reply':''}"><small>${({A0:'A0 · Short',A1:'A1 · Full',A2:'A2/B1 · Expanded',B1:'B1 · Expanded'})[l]}${markLevel&&(l===level()||(l==='A2'&&level()==='B1'))?' · Your level':''}</small><span lang="fr-CA">${esc(m.fr)}</span>${showEn?`<span class="mut">${esc(m.en)}</span>`:''}${bankAudio(x,key,m.fr)}</div>`}).join('')+(a.negative?`<div class="cq-style-cell ${playing===x.id&&playingVersion==='negative'?'cq-speaking':''} qa-role-answer"><small>Negative answer</small><span lang="fr-CA">${esc(a.negative.fr)}</span>${showEn?`<span class="mut">${esc(a.negative.en)}</span>`:''}${bankAudio(x,'negative',a.negative.fr)}</div>`:'')}
 const bankItems=()=>bankDisplay==='answers'?questionDialogueGroups(pool()).flatMap(g=>g.questions):pool();
 const bankPage=()=>bankItems().slice(page*20,page*20+20);
 // All-style Q&A interleaves the same level-appropriate reply after each equivalent
 // question. Single-style/current-level playback makes the scene flow without repetition.
 const playerVersions=()=>{
  if(bankDisplay==='answers'){
   const keys=playerStyle==='all'?QUESTION_STYLES.map(([k])=>k):[playerStyle==='qa'||playerStyle==='level'?level():playerStyle];
   return keys.flatMap(k=>[k,'answer-'+level()]);
  }
  return playerStyle==='qa'?[level(),'answer-'+level()]:playerStyle==='all'?(bankDisplay==='styles'?QUESTION_STYLES.map(([k])=>k):[level()]):[playerStyle==='level'?level():playerStyle];
 };
 function bankPlay(slow=false){
  const all=bankItems(),list=all.slice(page*20,bankAutoNext?undefined:page*20+20);
  if(!list.length)return;
  const opts={versions:playerVersions(),repeat:playerRepeat,pause:playerPause,scroll:playerScroll};
  // Daily shadowing is a separate, short workout, not the standalone bank playlist.
  if(dailyScope){play(list,slow,opts);return}
  const session={level:level(),topic,query:query.slice(0,500),filter,display:bankDisplay,style:playerStyle,repeat:playerRepeat,pause:playerPause,scroll:playerScroll,autoNext:bankAutoNext,slow,ids:list.map(x=>x.id),cursor:null};
  play(list,slow,{...opts,session});
 }
 function bankResume(){
  const session=bankCheckpoint();if(!session||bankRunning)return;
  if(captureActive()||micIsOn())return toast('Stop the microphone first.');
  stop();({topic,query,filter,display:bankDisplay,style:playerStyle,repeat:playerRepeat,pause:playerPause,scroll:playerScroll,autoNext:bankAutoNext}=session);
  const all=bankItems(),available=new Map(all.map(x=>[x.id,x]));
  // Preserve the original selected IDs and their order; if a review filter has
  // removed an item while away, refuse a mismatched playlist instead of skipping it.
  if(session.ids.slice(session.ids.indexOf(session.cursor.id)).some(id=>!available.has(id))){bankStatus='Saved selection changed — start a new session';page=Math.min(session.cursor.page,Math.max(0,Math.ceil(all.length/20)-1));refresh();return}
  page=Math.floor(all.findIndex(x=>x.id===session.cursor.id)/20);
  play(session.ids.map(id=>available.get(id)||QUESTION_INTENTS.find(x=>x.id===id)),session.slow,{versions:playerVersions(),repeat:session.repeat,pause:session.pause,scroll:session.scroll,session});
 }
 function bankStateView(){
  const saved=bankCheckpoint();if(dailyScope||!saved&&!bankStatus)return '';
  const pos=saved?.cursor,kind=pos&&(saved.display==='answers'||saved.style==='qa')?(pos.slot%2?'Answer':'Question'):'Question';
  return `<div class="cq-bank-player-status" role="status"><strong>${esc(bankStatus||(saved?'Saved listening position':''))}</strong>${saved?`<span>Page ${pos.page+1} · ${esc(saved.topic==='All'?'All topics':saved.topic)} · Question ${saved.ids.indexOf(pos.id)+1}/${saved.ids.length} · Repeat ${pos.round+1}/${saved.repeat} · ${kind}${saved.slow?' · Slow':''}</span><progress max="${saved.ids.length}" value="${saved.ids.indexOf(pos.id)}" aria-label="Completed questions in this listening session"></progress>`:''}</div>`;
 }
 const option=(v,label,selected)=>`<option value="${esc(v)}" ${String(v)===String(selected)?'selected':''}>${label}</option>`;
 function playerSettings(){
  const modes=bankDisplay==='answers'?[['all','All 3 styles, each with reply'],['level','Current level + reply'],['spoken','Everyday speech + reply'],['standard','Est-ce que + reply'],['inversion','Inversion / direct + reply'],['qa','Continuous dialogue (current level)']]:[['all','All displayed question styles'],['level','Current level'],['spoken','Everyday speech'],['standard','Est-ce que'],['inversion','Inversion / direct'],['qa','Question → pause → answer']];
  return `<details class="cq-player" data-ui-section="questions-bank-settings" ${playerSettingsOpen?'open':''}><summary>Playback settings · ${playerRepeat}× · ${bankAutoNext?'All pages':'One page'}</summary>${bankDisplay==='answers'?`<div class="row cq-dialogue-play">${b('dialogue-play:qa','▶ Continuous conversation','aria-pressed="'+(playerStyle==='qa')+'"')}${b('dialogue-play:all','▶ All 3 styles + replies','aria-pressed="'+(playerStyle==='all')+'"')}</div>`:''}<div class="cq-settings-grid"><label>Play<select id="cq-player-style">${modes.map(([v,l])=>option(v,l,playerStyle)).join('')}</select></label><label>Repeat<select id="cq-player-repeat">${[1,2,3].map(n=>option(n,n+'×',playerRepeat)).join('')}</select></label><label>Pause<select id="cq-player-pause">${[1.5,3,5,8].map(n=>option(n,n+' seconds',playerPause)).join('')}</select></label><label><input type="checkbox" id="cq-player-scroll" ${playerScroll?'checked':''}> Follow playing row</label><label><input type="checkbox" id="cq-player-auto-next" ${bankAutoNext?'checked':''}> Continue to next page</label></div>${qaSpeakerSettings()}</details>`
 }
 function bankToolbar(){const all=bankItems(),answers=bankDisplay==='answers',three=playerStyle==='all'&&(bankDisplay==='styles'||answers),qa=answers||playerStyle==='qa';
 return `<div class="row cq-display">${[['styles','Same meaning, different question styles (3)'],['answers','Questions & answers'],['level','Current wording'],['levels','Compare A0–B1 wording'],['legacy','Earlier examples']].map(([key,label])=>b('display:'+key,label,`class="${key===bankDisplay?'on':''}" aria-pressed="${key===bankDisplay}"`)).join('')}</div><div class="cq-listhead"><h2>${all.length} question intents · ${esc(level())}</h2><div class="row">${b('english',showEn?'Hide English':'Show English','aria-pressed="'+showEn+'"')}${b('all',bankAutoNext?(three?(answers?'▶ Play all from here (3 styles + replies)':'▶ Play all from here (3 styles)'):'▶ Play all from here'):three?(answers?'▶ Play page (3 styles + replies)':'▶ Play page (3 styles)'):qa?'▶ Play Q & A':'▶ Play page',all.length?'':'disabled')}${b('all-slow',three?'▶ Slowly (3 styles)':'▶ Slowly',all.length?'':'disabled')}${b('bank-pause','Pause',bankRunning?'':'disabled')}${b('bank-resume','▶ Resume',!bankRunning&&bankCheckpoint()?'':'disabled')}${b('stop','■ Stop',playing||bankRunning?'':'disabled')}</div></div>${bankStateView()}${playerSettings()}<div class="row cq-pages">${b('prev-page','← Previous',page?'':'disabled')}<span>Page ${page+1} / ${Math.max(1,Math.ceil(all.length/20))}</span>${b('next-page','Next →',page*20+20<all.length?'':'disabled')}</div>`}
 function bankView(){const slice=bankPage(),groups=[...new Set(slice.map(x=>x.topic))],answers=bankDisplay==='answers';
 const content=answers?questionDialogueGroups(slice).map((g,i)=>`<section class="cq-dialogue-group"><h3><span class="cq-scene-title">${esc(g.topic)} <span>· ${esc(g.name)}</span></span><span class="cq-scene-audio">${audio('scene:'+i,'Play conversation: '+g.name)}${audio('scene-slow:'+i,'Play conversation slowly: '+g.name,true)}</span></h3>${g.questions.map(bankRow).join('')}</section>`).join(''):groups.map(t=>`<div class="cq-group"><h3>${esc(t)}</h3>${slice.filter(x=>x.topic===t).map(bankRow).join('')}</div>`).join('');
 return `<section class="card cq-bank reference-surface">${answers?`<div class="cq-dialogue-toolbar"><p class="mut">Three ways to ask, shared model replies. Read down each situation like a conversation. Playback uses the reply at your study level. Sample replies are fictional; adjust them to your own situation.${query||filter!=='all'?' Only matching questions are shown.':''}</p></div>`:bankDisplay==='styles'?'<p class="mut">Compare everyday speech, est-ce que and inversion. We prefer vous for polite and professional conversations; questions about yourself or other people retain natural pronouns. Playback reads everyday speech, est-ce que and inversion for each question in order. For subject questions, the third style may be a natural direct question instead of inversion. Equivalent wording may be paraphrased. Your study level still controls practice.</p>':bankDisplay==='legacy'?'<p class="mut">Earlier examples, including informal tu, remain available and are accepted in practice. New questions have no earlier examples.</p>':bankDisplay==='levels'?'<p class="mut">Comparison is reference only. The top study level controls practice and progress.</p>':''}${content||'<p>No matching questions. Change topic or search.</p>'}<div class="cq-back-controls"><a href="#cq-controls">↑ Back to question controls</a></div></section>`}
 function practiceToolbar(){const x=current(),items=pool(),dictation=listenType==='dictation';
 return `${x?`<div class="cq-listhead"><span class="mut">${mode==='conversation'?esc(scenario().name)+' · Guided offline conversation':esc(x.topic)} · ${index+1}/${items.length}</span><div class="row">${b('prev','← Previous',index?'':'disabled')}${b('next','Next →',index<items.length-1?'':'disabled')}</div></div>`:''}${mode==='listen'?`<div class="row">${b('listen-type:meaning','Meaning','aria-pressed="'+(!dictation)+'"')}${b('listen-type:dictation','Dictation','aria-pressed="'+dictation+'"')}</div>`:captureSettings()}${dailyScope&&mode==='reply'?b('english',showEn?'Hide English':'Show English'):''}`;
 }
 function practiceView(){const x=current(),items=pool();if(!x)return '<section class="card">No matching questions. Change the topic or search.</section>';if(!choices.length)reset();const lv=level(),listen=mode==='listen',ask=mode==='ask',reply=mode==='reply'||mode==='conversation',dictation=listen&&listenType==='dictation',follow=questionFollowUp(x,QUESTION_INTENTS);return `<section class="card cq-practice">
 ${listen?`<h2>What did you hear?</h2><p>${dictation?'Listen first, then write the exact question in French.':'Listen, then choose the meaning in English.'}</p>`:ask?`<h2>${esc(x.en)}</h2><p>Ask this question in French before revealing the model.</p>`:`<h2 lang="fr-CA">${esc(x.forms[lv])}</h2>${showEn?`<p>${esc(x.en)}</p>`:''}<p>Answer this question aloud in your own words.</p>`}
 ${listen||reply?`<div class="row">${b('hear','▶ Listen','class="pri"')}${b('hear-slow','▶ Slow')}${b('stop','■ Stop',playing?'':'disabled')}</div>`:''}
 ${listen?`<div class="cq-choices">${ready?(dictation?`<label>French question<textarea id="cq-answer" rows="2" ${checked?'disabled':''}>${esc(answer)}</textarea></label>${b('dictation-check','Check dictation','class="pri" '+(checked?'disabled':''))}`:choices.map(y=>b('choice:'+y.id,esc(y.en),'class="opt" '+(checked?'disabled':''))).join('')):'<p>Finish playing the question to unlock the '+(dictation?'writing prompt.':'choices.')+'</p>'}</div>`:`<div class="row cq-record">${captureControls()}${b('reveal',ask?'Show model':'Show sample replies',checked?'disabled':'')}${b('again','Repeat later')}${b('confident','I can '+(ask?'ask':'answer')+' it ✓')}</div>${clip?`<audio id="cq-recording" controls src="${esc(clip)}"></audio>`:''}<p class="mut" role="status">${esc(recNotice)}</p><label>${ask?'French question (optional transcript or typing)':'Your French reply (optional transcript or typing)'}<textarea id="cq-answer" rows="2" placeholder="Speak to capture a transcript, or type French" ${captureActive()?'disabled':''}>${esc(answer)}</textarea></label><div class="row">${b(ask?'check':'check-reply',ask?'Check against model':'Compare with sample replies','class="pri" '+(checked?'disabled':''))}${b('ai','Claude feedback',aiBusy?'disabled':'')}${mode==='conversation'&&openPartner?b('partner','Continue with Camille'):''}</div>`}
 ${checked?(reply?`<div class="cq-reveal qa-role-answer"><h3 class="qa-role-label">Sample replies</h3><div class="cq-answer-grid">${answerCards(x,true)}</div>${follow?`<p class="qa-role-question"><b class="qa-role-label">Related follow-up:</b> <span lang="fr-CA">${esc(follow.forms[lv])}</span> ${bankAudio(follow,lv,follow.forms[lv])}${showEn?' '+esc(follow.en):''}</p>`:''}</div>`:`<div class="cq-reveal qa-role-question"><p lang="fr-CA">${esc(x.forms[lv])}</p><div class="row">${audio('hear','Model audio')}${audio('hear-slow','Slow model audio',true)}</div>${listen?`<p>${esc(x.en)}</p>`:''}</div>`):''}<p role="status" class="cq-feedback">${esc(feedback)}</p>${!listen?'<small class="mut">Speak records your voice and transcribes French together when supported. The browser may process speech online; your playback clip stays in this session. Review the transcript before checking. Confidence is self-rated, not an acoustic score. Natural replies may differ from the examples; Claude feedback is optional.</small>':''}</section>`}
 const dailyStages=[['listen','Listen & understand','3 min'],['shadow','Repeat aloud with Q & A audio','3 min'],['ask','Ask from English','3 min'],['reply','Answer aloud','4 min'],['review','Review weak questions','2 min']];
 function dailyView(){const d=daily();return `<section class="card"><h2>Daily question workout · 15 minutes</h2><p class="mut">10 questions for ${level()}; weak questions are prioritized. Mark each stage when finished. Completion is self-reported.</p><progress value="${d.done.length}" max="5"></progress><p>${d.done.length}/5 stages completed</p><div class="cq-daily-grid">${dailyStages.map(([k,t,min])=>`<div class="cq-stage"><small>${min}</small><strong>${t}</strong>${b('daily-start:'+k,d.done.includes(k)?'Practise again':'Start','class="pri"')}${b('daily-done:'+k,d.done.includes(k)?'✓ Done':'Mark done','aria-pressed="'+d.done.includes(k)+'"')}</div>`).join('')}</div></section>`}
 function reviewView(){const all=pool(),st=stats();return `<section class="card"><h2>Review · ${level()}</h2><div class="cq-daily-grid">${[['Heard',st.heard],['Listening checked',st.checked],['Listening correct',st.correct],['Questions matched',st.recalled],['Replies practised',st.replyPractised],['Replies matched',st.replied]].map(([t,n])=>`<div class="cq-stage"><small>${t}</small><strong>${n}/${st.total}</strong><progress max="${st.total}" value="${n}"></progress></div>`).join('')}</div><h3>Repeat later & missed listening</h3>${all.length?all.map(x=>`<div class="cq-review-row"><span lang="fr-CA">${esc(x.forms[level()])}</span><span class="mut">${esc(x.en)}</span>${bankAudio(x,level(),x.forms[level()])}${b('practice:'+x.id,'Ask')}${b('practice-reply:'+x.id,'Answer')}</div>`).join(''):'<p>No questions marked for review yet. Practise and flag difficult questions.</p>'}</section>`}
 function formationReference(){const t=QUESTION_TRANSFORMS[transformIndex],x=QUESTION_INTENTS.find(y=>y.id===t.id);return `<section class="card"><h2>Transform a statement into a question</h2><p>Ask: ${esc(x.en)}</p><p lang="fr-CA"><strong>${esc(t.statement)}</strong></p><label>Question style<select id="cq-transform-style">${[...QUESTION_STYLES].reverse().map(([v,l])=>option(v,l,transformStyle)).join('')}</select></label><label>Your question<textarea id="cq-transform-input" rows="2">${esc(transformInput)}</textarea></label><div class="row">${b('transform-check','Check','class="pri"')}${b('transform-reveal','Show model')}${b('transform-next','Next statement')}</div>${transformResult?`<p role="status">${esc(transformResult)}</p><p lang="fr-CA">${esc(x.styles[transformStyle])}</p>${bankAudio(x,transformStyle,x.styles[transformStyle])}`:''}<small class="mut">Matches the selected saved style; other valid formulations may differ.</small></section><details class="card"><summary>Common question mistakes (8)</summary>${QUESTION_MISTAKES.map(m=>`<div class="cq-mistake"><p><s lang="fr-CA">${esc(m.wrong)}</s> → <b lang="fr-CA">${esc(m.correct)}</b></p><p class="mut">${esc(m.tip)}</p></div>`).join('')}</details>`}
 function toolbar(st){
  const scoped=['bank','listen','ask','reply','conversation'].includes(mode);
  return `<section class="card cq-top-controls" id="cq-controls" tabindex="-1" aria-label="Question controls">
  <div class="tabs cq-modes" role="group" aria-label="Question workspace">${[['Daily practice',['daily','listen','ask','reply','review']],['Question bank',['bank']],['Formation lab',['formation']],['Conversation',['conversation']],['Continuous Q&A',['continuous']]].map(([label,ms])=>b('mode:'+ms[0],label,`class="${ms.includes(mode)?'on':''}" aria-pressed="${ms.includes(mode)}"`)).join('')}</div>${['daily','listen','ask','reply','review'].includes(mode)?`<div class="tabs cq-practice-modes" role="group" aria-label="Question practice modes">${[['daily','Daily workout'],['listen','Listen &amp; understand'],['ask','Ask aloud'],['reply','Answer aloud'],['review','Review']].map(([m,t])=>b('mode:'+m,t,`class="${mode===m?'on':''}" aria-pressed="${mode===m}"`)).join('')}</div>`:''}
  <div class="cq-toolbar-common"><div class="cq-audio-language"><label><input type="checkbox" id="cq-english-audio" ${englishFirst?'checked':''}> Play English first</label><small class="mut">${mode==='listen'?'Listening checks stay French-only.':englishFirst?'English → French for each question and reply.':'French-only audio (default).'}</small></div><button data-a="camille:questions">Practise with Camille AI</button></div>
  ${dailyScope?`<div class="row cq-daily-controls"><b>Daily workout · ${level()}</b>${b('daily-back','Return to plan')}${b('daily-done:'+dailyScope,'Mark stage done')}</div>`:''}
  ${scoped&&!dailyScope?`<div class="cq-toolbar-fields"><label>Topic<select id="cq-topic">${mode==='conversation'?'':`<option value="All" ${topic==='All'?'selected':''}>All topics (${QUESTION_INTENTS.length})</option>`}${topics.map(t=>`<option value="${esc(t)}" ${(mode==='conversation'?scenario().topic===t:topic===t)?'selected':''}>${esc(t)} (${QUESTION_INTENTS.filter(x=>x.topic===t).length})</option>`).join('')}</select></label>${mode==='bank'?`<label>Search<input type="search" id="cq-search" maxlength="500" value="${esc(query)}" placeholder="French or English question"></label>`:''}<div class="row cq-filter-actions">${mode==='conversation'?'':b('filter',filter==='again'?'Show all questions':'Repeat later ('+st.again+')','aria-pressed="'+(filter==='again')+'"')}${(mode==='reply'||mode==='conversation')?b('english',showEn?'Hide English':'Show English'):''}</div></div>`:''}
  ${mode==='continuous'?qaToolbar():mode==='bank'?bankToolbar():mode==='formation'?formation.controls():['listen','ask','reply','conversation'].includes(mode)?practiceToolbar():''}
  </section>`;
 }
 function view(){const st=stats(),p=pool();return `<section class="cq-lab"><div class="reading-heading"><div><h1>Questions</h1><p class="mut">${level()} · ${levelNote[level()]} · ${QUESTION_INTENTS.length} everyday intents, ${QUESTION_INTENTS.length*3} question style examples</p></div><div class="reading-totals"><b>${st.checked}/${st.total}</b> listening checked<progress max="${st.total}" value="${st.checked}"></progress></div></div>${toolbar(st)}<div class="cq-content">${mode==='continuous'?qaPlayerView():mode==='formation'?formation.view({withControls:false})+formationReference():mode==='daily'?dailyView():mode==='review'?reviewView():`${mode==='bank'?bankView():!p.length?'<p class="card">No matching questions. Change topic, search or review filter.</p>':practiceView()}<details class="card"><summary>Question patterns · quick reference</summary><p>Qui = who · Quoi / que = what · Où = where · Quand = when · Pourquoi = why · Comment = how · Combien = how much / many · Quel = which.</p><p>Everyday intonation (Vous parlez français ?) · neutral est-ce que (Est-ce que vous parlez français ?) · inversion (Parlez-vous français ?) · polite indirect question (Pourriez-vous me dire si vous parlez français ?).</p><p class="mut">These are register and complexity examples, not fixed CEFR exam classifications. Québec usage includes courriel, autobus, déjeuner and fin de semaine.</p></details><p class="mut">${st.heard} heard · ${st.recalled} matched questions · ${st.again} marked for review at ${level()}.</p>`}</div></section>`}
 function recordAttempt(x,skill,ok,given,reason,evidence=true){weak?.record({level:level(),fr:x.forms[level()],answer:given,skill,lesson:'Conversation questions · '+x.topic,prompt:'cq:'+level()+':'+x.id+':'+skill,ok,reason,kind:evidence?'checked':'self',evidence})}
 doc.addEventListener('click',async e=>{const button=e.target.closest('[data-cq]');if(!button||!isActive())return;const [a,v,w]=button.dataset.cq.split(':'),x=current();if(aiBusy)return;
  if(a==='mode'){if(formation.busy())return toast('Wait for Camille to finish.');if(mode==='formation')formation.leave();leave();dailyScope='';mode=v;bankStatus='';query='';filter='all';index=0;page=0;reset();refresh();return}
  if(['continuous','bank'].includes(mode)&&a==='qa-preview'&&['question','answer'].includes(v)){
   if(captureActive()||micIsOn())return toast('Stop the microphone first.');
   stop();say(v==='question'?'Comment allez-vous ?':'Je vais très bien, merci.',undefined,undefined,undefined,qaVoiceOptions(v));playerSettingsOpen=true;refresh();return;
  }
  if(a.startsWith('qa-')&&mode==='continuous'){
   if(a==='qa-play')qaPlay(true);else if(a==='qa-resume')qaPlay(qaStatus==='Finished');
   else if(a==='qa-pause'||a==='qa-stop'){stop();qaStatus=a==='qa-pause'?'Paused':'Stopped';qaPersist();refresh()}
   else if(a==='qa-prev'||a==='qa-next'){const running=qaRunning;qaMove(a==='qa-next'?1:-1);if(running)qaPlay()}
   else if(a==='qa-jump'){stop();qaIndex=Math.max(0,Math.min(qaPool().length-1,Number(v)||0));qaRound=qaPart=0;qaPlay()}
   else if(a==='qa-english'){qaEnglish=!qaEnglish;qaPersist();refresh()}
   return;
  }
  if(a==='english'){showEn=!showEn;refresh();return}if(a==='display'&&['styles','answers','level','levels','legacy'].includes(v)){stop();bankDisplay=v;refresh();return}
  if(a==='filter'){filter=filter==='all'?'again':'all';page=index=0;reset();refresh();return}
  if(a==='prev-page'||a==='next-page'){stop();page=Math.max(0,page+(a==='next-page'?1:-1));refresh();return}
  if(a==='bank-resume'&&mode==='bank'){bankResume();return}
  if(a==='bank-pause'&&mode==='bank'){if(bankRunning){stop();bankStatus='Paused — position saved';refresh()}return}
  if(a==='stop'){const wasBank=bankRunning;stop();if(wasBank)bankStatus='Stopped — position saved';refresh();return}
  if(a==='daily-back'||a==='daily-start'||a==='daily-done'){if(a==='daily-done'){const d=daily();if(!d.done.includes(v))d.done.push(v);save();refresh();return}leave();dailyScope=a==='daily-start'?v:'';mode=a==='daily-back'?'daily':v==='shadow'?'bank':v;topic='All';query='';filter='all';page=index=0;if(v==='shadow'){bankDisplay='answers';playerStyle='qa'}reset();refresh();return}
  if(a==='listen-type'){listenType=v;reset();refresh();return}
  if(a.startsWith('transform-')){if(a==='transform-next'){transformIndex=(transformIndex+1)%QUESTION_TRANSFORMS.length;transformInput=transformResult='';stop()}else{const y=QUESTION_INTENTS.find(q=>q.id===QUESTION_TRANSFORMS[transformIndex].id);if(a==='transform-check'&&!transformInput.trim())return toast('Enter a question first.');transformResult=a==='transform-reveal'?'Model revealed; no score.':questionNormalize(transformInput)===questionNormalize(y.styles[transformStyle])?'Matches the selected style.':'Compare with the model. Other valid wording may differ.'}refresh();return}
  if(a==='play'||a==='slow'){const y=QUESTION_INTENTS.find(z=>z.id===v);if(y&&(QUESTION_LEVELS.includes(w)||w==='negative'||(w?.startsWith('alternative-')&&QUESTION_ANSWERS[y.id]?.alternatives?.[Number(w.slice(12))])||(w?.startsWith('answer-')&&QUESTION_LEVELS.includes(w.slice(7)))||Object.hasOwn(y.styles,w)||Object.hasOwn(y.legacyForms||{},w?.replace('old-',''))))play([y],a==='slow',{version:w});return}
  if((a==='exchange'||a==='exchange-slow')&&bankDisplay==='answers'){const y=QUESTION_INTENTS.find(z=>z.id===v);if(y)play([y],a==='exchange-slow',{versions:[level(),'answer-'+level()],pause:playerPause,scroll:playerScroll});return}
  if((a==='scene'||a==='scene-slow')&&bankDisplay==='answers'){const g=questionDialogueGroups(bankPage())[Number(v)];if(g)play(g.questions,a==='scene-slow',{versions:[level(),'answer-'+level()],repeat:playerRepeat,pause:playerPause,scroll:playerScroll});return}
  if(a==='dialogue-play'&&bankDisplay==='answers'&&['qa','all'].includes(v)){playerStyle=v;bankPlay(false);return}
  if(mode==='bank'&&(a==='all'||a==='all-slow')){bankPlay(a==='all-slow');return}
  if(a==='review'){if(bankRunning&&filter==='again')stop();const y=QUESTION_INTENTS.find(z=>z.id===v);if(y){row(y).confidence=row(y).confidence==='again'?'':'again';save();page=Math.min(page,Math.max(0,Math.ceil(pool().length/20)-1));refresh()}return}
  if(a==='practice'||a==='practice-reply'){const y=QUESTION_INTENTS.find(q=>q.id===v);if(!y)return;leave();dailyScope='';mode=a==='practice'?'ask':'reply';topic=y.topic;filter='all';query='';index=Math.max(0,pool().findIndex(y=>y.id===v));reset();refresh();return}
  if(!x)return;if(captureActive()&&['check','check-reply','reveal','ai','again','confident'].includes(a))return toast('Stop speaking before checking your reply.');if(a==='prev'||a==='next'){select(index+(a==='next'?1:-1));return}
  if(a==='hear'||a==='hear-slow'){if(mode==='ask'&&!checked)return;play([x],a==='hear-slow',{allowGate:mode==='listen'});return}
  if(a==='choice'&&mode==='listen'&&ready&&!checked){const y=choices.find(z=>z.id===v);if(!y)return;checked=true;const ok=y.id===x.id;row(x).listen++;row(x).listenCorrect+=+ok;feedback=ok?'Correct!':'Review the correct meaning.';if(!ok)row(x).confidence='again';recordAttempt(x,'Listening',ok,y.en,'Audio meaning check');save();refresh();return}
  if(a==='reveal'){checked=true;feedback='Model revealed; no score recorded.';refresh();return}
  if(a==='dictation-check'&&mode==='listen'&&listenType==='dictation'&&ready&&!checked){if(!answer.trim())return toast('Enter the question first.');checked=true;const ok=questionNormalize(answer)===questionNormalize(x.forms[level()]);row(x).listen++;row(x).listenCorrect+=+ok;if(!ok)row(x).confidence='again';feedback=ok?'Correct dictation!':'Compare your dictation with the exact audio model.';recordAttempt(x,'Listening',ok,answer,'Exact question dictation');save();refresh();return}
  if(a==='check-reply'&&(mode==='reply'||mode==='conversation')&&!checked){if(!answer.trim())return toast('Speak or type a reply first, or reveal the sample.');checked=true;const data=QUESTION_ANSWERS[x.id],models=[...Object.values(data.models),data.negative,...(data.alternatives||[])].filter(Boolean);const ok=models.some(m=>questionNormalize(m.fr)===questionNormalize(answer));const r=row(x);r.replyAttempts=(r.replyAttempts||0)+1;if(ok){r.replyMatched=(r.replyMatched||0)+1;recordAttempt(x,heardText===answer?'Speaking':'Questions',true,answer,'Matched a curated sample reply; not acoustic scoring');act(heardText===answer?'spk':'learn')}feedback=ok?'Matches a sample reply.':'Your wording differs from the sample. It may be valid; compare or ask Claude.';save();refresh();return}
  if(a==='partner'&&mode==='conversation'&&openPartner){leave();openPartner({topic:scenario().name,questionPractice:true,phrases:scenario().ids.map(id=>QUESTION_INTENTS.find(q=>q.id===id)).filter(Boolean).map(q=>({fr:q.forms[level()],en:q.en}))});return}
  if(a==='again'||a==='confident'){if(a==='confident'&&(mode==='reply'||mode==='conversation'))row(x).replySelf=(row(x).replySelf||0)+1;row(x).confidence=a==='again'?'again':'ready';if(a==='again')recordAttempt(x,'Speaking',false,'Repeat later','Learner self-rating',false);save();feedback=a==='again'?'Saved for later review.':'Self-rated confidence saved.';if(filter==='again'&&a==='confident'){index=0;reset()}refresh();return}
  if(a==='check'&&mode==='ask'&&!checked){if(!answer.trim())return toast('Speak or enter the question first.');checked=true;const ok=questionMatches(x,answer);feedback=ok?'Matches an accepted question form.':'Different from the saved models. Another French question may be valid; use Claude feedback or review the model.';if(ok){row(x).recalls++;recordAttempt(x,heardText===answer?'Speaking':'Questions',true,answer,heardText===answer?'Matched a curated question via recognized transcript; no acoustic score':'Matched a curated question via typed text');act(heardText===answer?'spk':'learn')}else row(x).confidence='again';save();refresh();return}
  if(a==='record'&&['ask','reply','conversation'].includes(mode)){startCapture();return}
  if(a==='delete'){if(captureActive())return;release();recNotice='';refresh();return}
  if(a==='ai'&&answer.trim()){aiBusy=true;feedback='Camille is reviewing…';const token=epoch;refresh();try{const text=await ai('Assess the learner’s '+(mode==='ask'?'French question for this intent: '+x.en:'French reply to this question: '+x.forms[level()])+'. The learner said: '+answer+'. Accept natural alternatives, explain briefly in English, suggest a corrected French model using vous for direct address unless informal tu is explicitly appropriate; do not assign pronunciation or CEFR scores.');if(token===epoch&&isActive())feedback=text}catch{if(token===epoch&&isActive())feedback='Claude is unavailable. You can continue practising offline.'}finally{if(token===epoch){aiBusy=false;refresh()}}}
 });
 doc.addEventListener('input',e=>{if(!isActive())return;if(e.target.id==='cq-transform-input'){transformInput=e.target.value;transformResult=''}if(e.target.id==='cq-answer'){answer=e.target.value;if(answer!==heardText)heardText=''}if(e.target.id==='cq-search'){query=e.target.value.slice(0,500);page=index=0;const pos=e.target.selectionStart;stop();refresh();const el=doc.querySelector('#cq-search');el?.focus();try{el?.setSelectionRange(pos,pos)}catch{}}});
 doc.addEventListener('change',e=>{if(!isActive())return;const {id,value,checked:flag}=e.target;if(id==='cq-english-audio'){if(mode==='formation')formation.pauseForExternalAudio();stop();englishFirst=!!flag;try{storage?.setItem(audioLanguageKey,String(englishFirst))}catch{}refresh();return}if(['continuous','bank'].includes(mode)&&['qa-background','qa-keep-awake'].includes(id)){
  if(id==='qa-background')qaBackground=!!flag;
  else if(id==='qa-keep-awake'){qaKeepAwake=!!flag;qaWake.setWanted(qaKeepAwake&&(qaRunning||mode==='bank'&&(bankRunning||!!playing)))}
  qaPersist();playerSettingsOpen=true;refresh();
 }else if(id==='cq-capture-mode'&&!captureActive()){if(captureOptions().some(([k])=>k===value))captureChoice=value;refresh()}else if(id?.startsWith('qa-')&&mode==='continuous'){stop();qaStatus='Paused';if(id==='qa-topic'){qaTopic=value==='All'||qaTopics.includes(value)?value:'All';qaIndex=0}if(id==='qa-repeat')qaRepeat=[1,2,3].includes(Number(value))?Number(value):2;if(id==='qa-style'&&QUESTION_STYLES.some(([k])=>k===value))qaStyle=value;if(id==='qa-speed')qaSlow=value==='slow';if(id==='qa-gap'&&[.5,1.5,3,5].includes(Number(value)))qaGap=Number(value);if(id==='qa-position')qaIndex=Math.max(0,Math.min(qaPool().length-1,Math.floor(Number(value)||1)-1));qaRound=qaPart=0;qaPersist();refresh()}else if(id==='cq-topic'){dailyScope='';topic=value;page=index=0;reset();refresh()}else if(id==='cq-transform-style'){transformStyle=value;transformResult='';refresh()}else if(id?.startsWith('cq-player-')){stop();playerSettingsOpen=true;if(id==='cq-player-style'&&bankStyles.includes(value))playerStyle=value;if(id==='cq-player-repeat'&&[1,2,3].includes(Number(value)))playerRepeat=Number(value);if(id==='cq-player-pause'&&[1.5,3,5,8].includes(Number(value)))playerPause=Number(value);if(id==='cq-player-scroll')playerScroll=flag;if(id==='cq-player-auto-next'){bankAutoNext=!!flag;bankPersist()}refresh()}});
 doc.addEventListener('play',e=>{if(isActive()&&e.target.id==='cq-recording'&&(playing||qaRunning||bankRunning))stop()},true);
 subscribeVoices(()=>{if(isActive()&&['continuous','bank'].includes(mode))refresh()});
 doc.addEventListener('visibilitychange',()=>{
  if(!isActive())return;
  const listening=qaRunning||mode==='bank'&&(bankRunning||!!playing);
  qaWake.visibility();
  if(doc.hidden){if(!qaBackground||!listening||micIsOn()||captureActive())leave();else qaPersist();return}
  if(listening&&(qaSpeaking||bankSpeaking)&&audioActive()===false){const wasBank=bankRunning;stop();if(wasBank)bankStatus='Playback interrupted — resume when ready';else qaStatus='Playback interrupted — resume when ready';}
  refresh();
 });env.addEventListener?.('pagehide',leave);
 function openFormationPractice(){if(mode==='formation')formation.leave();leave();mode='formation';dailyScope='';bankStatus='';query='';filter='all';index=page=0;formation.openPractice()}
 return {view,leave,openFormationPractice,pauseForExternalAudio:()=>{if(mode==='formation')formation.pauseForExternalAudio();if(captureActive()){cancelCapture();recNotice='Microphone stopped for other audio.';refresh()}if(qaRunning||playing||bankRunning){stop();refresh()}},stats,progress,busy:()=>aiBusy||formation.busy(),setLevel:()=>{leave();bankStatus='';formation.setLevel();dailyScope='';page=index=0;topic='All';query='';filter='all';choices=[];transformInput=transformResult=''},exportData:()=>JSON.parse(JSON.stringify(db))};
}
