import {createGuideRecorder} from './guided.js';

const READING_KEY='parlons-reading-v1';
const READING_INTRO_KEY='parlons-reading-intros-v1';
const READING_LEVELS=['A0','A1','A2','B1'];
const readingEmpty=()=>({version:1,levels:{}});
const readingClean=t=>String(t??'').normalize('NFC').toLowerCase().trim();
export function readingValidData(data){
 return data?.schemaVersion===1&&Array.isArray(data.passages)&&data.passages.length>0&&new Set(data.passages.map(p=>p.id)).size===data.passages.length&&data.passages.every(p=>READING_LEVELS.includes(p.level)&&typeof p.id==='string'&&typeof p.title==='string'&&typeof p.enTitle==='string'&&typeof p.topic==='string'&&Array.isArray(p.sentences)&&p.sentences.length&&p.sentences.every(s=>typeof s.fr==='string'&&s.fr.trim()&&typeof s.en==='string'&&s.en.trim())&&Array.isArray(p.questions)&&p.questions.length>=2&&p.questions.every(q=>typeof q.prompt==='string'&&Array.isArray(q.options)&&q.options.length>=3&&new Set(q.options).size===q.options.length&&q.options.every(x=>typeof x==='string'&&x.trim())&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&Number.isInteger(q.evidence)&&q.evidence>=0&&q.evidence<p.sentences.length));
}
export function readingValidProgress(db){
 return db?.version===1&&db.levels&&typeof db.levels==='object'&&Object.entries(db.levels).every(([lv,x])=>READING_LEVELS.includes(lv)&&x&&typeof x==='object'&&typeof x.last==='string'&&x.results&&typeof x.results==='object'&&!Array.isArray(x.results)&&Object.values(x.results).every(r=>r&&Number.isInteger(r.listens)&&r.listens>=0&&typeof r.practised==='boolean'&&r.checked&&['Reading','Listening'].every(k=>!r.checked[k]||Array.isArray(r.checked[k])&&r.checked[k].every(v=>typeof v==='boolean')))&&(!x.personal||typeof x.personal.title==='string'&&typeof x.personal.text==='string'&&x.personal.text.length<=10000));
}
export function readingValidIntroPack(x){
 return readingValidData(x)&&x.passages.length===4&&READING_LEVELS.every(l=>x.passages.some(p=>p.level===l&&p.id===l.toLowerCase()+'-my-intro'&&p.topic==='My introduction'))&&JSON.stringify(x).length<100000;
}
export function installReading({data,esc,say,stopAudio=()=>{},render,toast,weak,act=()=>{},getLevel,isActive,micIsOn=()=>false,recorder=createGuideRecorder(),storage,doc=globalThis.document,env=globalThis}){
 const original=readingValidData(data)?data.passages:[];
 let intro=null;try{const saved=JSON.parse(storage?.getItem(READING_INTRO_KEY)||'null');if(readingValidIntroPack(saved))intro=saved}catch{}
 const passages=()=>original.map(p=>intro?.passages.find(x=>x.id===p.id)||p);
 function saveIntro(){try{if(intro)storage?.setItem(READING_INTRO_KEY,JSON.stringify(intro));else storage?.removeItem(READING_INTRO_KEY)}catch{toast('Private introduction could not be saved on this device.')}}

 let db=readingEmpty();try{const stored=JSON.parse(storage?.getItem(READING_KEY)||'null');if(readingValidProgress(stored))db=stored}catch{}
 const entry=lv=>db.levels[lv]??={last:'',results:{}};
 const pool=()=>passages().filter(p=>p.level===getLevel());
 const save=()=>{try{storage?.setItem(READING_KEY,JSON.stringify(db))}catch{toast('Reading progress could not be saved. Export your backup.')}};
 let selected='',levelSeen='',search='',topic='All',mode='Reading',english=false,quiz=[],listeningReady=false,playEpoch=0,activeLine=-1,playing=false,playTimer=null,clip='',recEpoch=0,recNotice='',personalOpen=false,personalDraft=null,browse=false,continuous=false;
 const refresh=()=>{if(isActive())render()};
 function current(){const level=getLevel();if(levelSeen!==level){levelSeen=level;selected=entry(level).last;search='';topic='All';mode='Reading';english=false;quiz=[];listeningReady=false;personalOpen=false;personalDraft=null;browse=false}return pool().find(p=>p.id===selected)||pool()[0]}
 const resultKey=p=>intro?.passages.some(x=>x.id===p.id)?p.id+"-personal":p.id;
 // The revised Arjun comprehension questions use separate evidence keys.
 // Keep previous quiz results in backups and retain passage practice/listening counts.
 const quizResultKey=p=>resultKey(p)===p.id&&['a1-my-intro','a2-my-intro','b1-my-intro'].includes(p.id)?p.id+'-quiz-v17142':resultKey(p);
 function result(p,key=resultKey(p)){return entry(p.level).results[key]??={listens:0,practised:false,checked:{}}}
 function releaseClip(){doc.querySelector('#reading-own')?.pause?.();if(clip){env.URL.revokeObjectURL(clip);clip=''}}
 function playbackUI(){
  for(const [i,line] of [...(doc.querySelectorAll?.('.reading-line')||[])].entries())line.classList.toggle('reading-active',activeLine===i);
  const status=doc.querySelector('#reading-play-status');if(status)status.textContent=playing?(activeLine>=0?'Playing line '+(activeLine+1)+' / '+(current()?.sentences.length||0):'Playing personal text'):'Playback stopped';
  const button=doc.querySelector('#reading-stop');if(button)button.disabled=!playing;
 }
 function stop(){playEpoch++;clearTimeout(playTimer);playing=false;activeLine=-1;stopAudio();playbackUI()}
 function leave(){stop();recEpoch++;recorder.abort();releaseClip();recNotice=''}
 function resetQuiz(){quiz=[];listeningReady=false}
 function select(p){if(!p)return;leave();selected=p.id;entry(p.level).last=p.id;mode='Reading';english=false;resetQuiz();personalOpen=false;save();refresh()}
 function stats(l){const rows=passages().filter(p=>p.level===l),r=entry(l).results;const done=rows.filter(p=>r[resultKey(p)]?.practised).length,heard=rows.filter(p=>r[resultKey(p)]?.listens>0).length;const checks=rows.flatMap(p=>['Reading','Listening'].flatMap(m=>r[quizResultKey(p)]?.checked?.[m]||[]));return {total:rows.length,done,heard,correct:checks.filter(Boolean).length,checked:checks.length}}
 function progress(l){const s=stats(l);return `<div class="card"><h2>Reading &amp; Listening · ${esc(l)}</h2><p>${s.done}/${s.total} practised · ${s.heard}/${s.total} fully listened to · ${s.checked?s.correct+'/'+s.checked+' latest comprehension answers correct':'No comprehension answers yet'}</p><progress max="${Math.max(1,s.total)}" value="${s.done}"></progress><button data-a="tab:reading">Open reading lab</button></div>`}
 const btn=(a,label,attrs='')=>`<button data-reading="${a}" ${attrs}>${label}</button>`;
 const audio=(a,label)=>btn(a,'',`class="audio-icon audio-play" title="${esc(label)}" aria-label="${esc(label)}"`);
 // Play a passage as ordered phrase groups. The app's Canadian-French voice and global
 // speed are used for every group; browser cancellation never advances a stale queue.
 function play(lines,slow,{full=false,p=current(),own=false,start=0}={}){
  if(recorder.active())return toast('Stop recording first.');
  if(!lines.length)return;
  doc.querySelector('#reading-own')?.pause?.();stop();const token=playEpoch;let i=0;playing=true;refresh();
  const next=()=>{if(token!==playEpoch||!isActive())return;
   if(i>=lines.length){playing=false;activeLine=-1;if(!own&&full&&p){result(p).listens++;if(mode==='Listening')listeningReady=true;save()}act('lis');refresh();return}
   activeLine=own?-1:start+i;playbackUI();
   say(lines[i],slow?.55:undefined,()=>{if(token!==playEpoch||!isActive())return;i++;playTimer=setTimeout(next,90)},()=>{if(token===playEpoch){playing=false;activeLine=-1;refresh()}});
  };next()
 }
 function answer(p,qi,choice){
  if(!p||qi!==quiz.length||!p.questions[qi]||!Number.isInteger(choice)||choice<0||choice>=p.questions[qi].options.length||mode==='Listening'&&!listeningReady)return;
  const q=p.questions[qi],ok=choice===q.answer;quiz.push({choice,ok});
  const r=result(p,quizResultKey(p));r.checked[mode]??=[];r.checked[mode][qi]=ok;
  weak.record({level:p.level,fr:p.sentences[q.evidence].fr,answer:q.options[choice],skill:mode,lesson:'Reading & Listening · '+p.title,prompt:'reading:'+(quizResultKey(p).endsWith('-quiz-v17142')?quizResultKey(p):p.id)+':'+qi,ok,reason:'Passage comprehension',kind:'checked'});
  act('learn');save();refresh()
 }
 function customLines(){return (entry(getLevel()).personal?.text||'').split(/(?<=[.!?])\s+|\n+/).map(t=>t.trim()).filter(Boolean)}
 function personalView(p){const custom=personalDraft||entry(getLevel()).personal||{title:'',text:''};return `<details class="card reading-personal" ${personalOpen?'open':''}><summary>My own reading text · local only</summary><p class="mut">Paste your self-introduction or a text to read aloud. No AI request, public storage or generated quiz. Saved on this device only when you press Save.</p><label>Title<input id="reading-personal-title" maxlength="100" value="${esc(custom.title)}" placeholder="My introduction"></label><label>French text<textarea id="reading-personal-text" maxlength="10000" rows="5" placeholder="Je m’appelle…">${esc(custom.text)}</textarea></label><div class="row">${btn('personal-save','Save on this device','class="pri"')} ${entry(getLevel()).personal?.text?btn('personal-play','▶ Play my text')+' '+btn('personal-slow','▶ Slow')+' '+btn('personal-delete','Delete saved text'):''} ${playing?btn('stop','■ Stop'):''}</div></details>`}
 function view(){
  const p=current();if(!p)return '<h1>Reading &amp; Listening</h1><p class="card">Reading content could not be loaded. Check the reading data file and reload.</p>';
  const lv=p.level,s=stats(lv),r=result(p),all=pool(),topics=['All',...new Set(all.map(x=>x.topic))];const hits=all.filter(x=>(topic==='All'||topic===x.topic)&&readingClean([x.title,x.enTitle,x.topic].join(' ')).includes(readingClean(search)));
  const q=p.questions[quiz.length],last=quiz.length?quiz.at(-1):null,previous=last?p.questions[quiz.length-1]:null,showText=mode==='Reading';
  const rows=showText?p.sentences.map((line,i)=>`<div class="reading-line ${activeLine===i?'reading-active':''}"><div class="reading-line-copy"><p lang="fr-CA">${esc(line.fr)}</p>${english?`<p class="mut">${esc(line.en)}</p>`:''}</div><div class="reading-line-audio">${audio('line:'+i,'Play sentence '+(i+1))}${btn('line-slow:'+i,'½','class="audio-icon reading-slow" title="Slow sentence '+(i+1)+'" aria-label="Slow sentence '+(i+1)+'"')}</div></div>`).join(''):`<div class="reading-hidden"><strong>Listen first</strong><p>French and English text are hidden. Play the full passage, then answer the listening questions. Switch to Read &amp; listen to study the text.</p></div>`;
  const options=q&&((mode!=='Listening'||listeningReady)?`<h3>${esc(q.prompt)}</h3><div class="reading-options">${q.options.map((x,i)=>btn('answer:'+quiz.length+':'+i,esc(x),'class="opt"')).join('')}</div>`:'<p>Finish playing the full passage to unlock the questions.</p>');
  const feedback=last?`<div class="reading-feedback" role="status"><b>${last.ok?'Correct!':'Review the evidence'}</b><p>${esc(previous.options[previous.answer])}</p><p lang="fr-CA">${esc(p.sentences[previous.evidence].fr)}</p><small>${esc(p.sentences[previous.evidence].en)}</small></div>`:'';
  const player=`<div class="reading-playbar"><div class="row">${btn('play','▶ Play full text','class="pri"')} ${btn('slow','▶ Slow full text')} ${btn('stop','■ Stop','id="reading-stop" '+(playing?'':'disabled'))} </div><span id="reading-play-status" role="status" class="mut">${playing?'Playing '+(activeLine>=0?'line '+(activeLine+1)+' / '+p.sentences.length:'personal text'):r.listens?'Played in full '+r.listens+' time(s)':'Uses global voice speed · Canadian French preferred'}</span></div>`;
  return `<section class="reading-lab"><div class="reading-heading"><div><h1>Reading &amp; Listening</h1><p class="mut">${lv} · Listen, follow, repeat, then check understanding.</p></div><div class="reading-totals"><b>${s.done}/${s.total}</b> practised <progress max="${Math.max(1,s.total)}" value="${s.done}"></progress></div></div>
   <div class="reading-layout"><section class="card reading-library"><div class="reading-selector"><label>Choose a passage<select id="reading-select">${all.map(x=>`<option value="${esc(x.id)}" ${p.id===x.id?'selected':''}>${esc(x.title)} · ${esc(x.enTitle)}${entry(lv).results[resultKey(x)]?.practised?' ✓':''}</option>`).join('')}</select></label><div class="row reading-nav">${btn('prev','← Previous',all.indexOf(p)===0?'disabled':'')}${btn('next','Next →',all.indexOf(p)===all.length-1?'disabled':'')}${btn('intro','My introduction')}${btn('browse',browse?'Hide passage library':'Browse '+all.length+' passages','aria-expanded="'+browse+'"')}</div></div>${browse?`<div class="reading-filters"><label>Search<input id="reading-search" value="${esc(search)}" type="search" placeholder="French or English title"></label><label>Topic<select id="reading-topic">${topics.map(t=>`<option value="${esc(t)}" ${topic===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label></div><div class="reading-items">${hits.map(x=>`<button class="reading-item ${p.id===x.id?'on':''}" data-reading="open:${esc(x.id)}" ${p.id===x.id?'aria-current="true"':''}><b lang="fr-CA">${esc(x.title)}</b><small>${esc(x.enTitle)} · ${x.sentences.length} lines${entry(lv).results[resultKey(x)]?.practised?' · ✓':''}</small></button>`).join('')||'<p>No passages match.</p>'}</div>`:''}</section>
   <div class="reading-main"><article class="card reading-passage"><header class="reading-title"><div><small class="mut">${esc(p.topic)} · ${lv} · ${p.sentences.length} lines</small><h2 lang="fr-CA">${esc(p.title)}</h2><p class="mut">${esc(p.enTitle)}</p></div></header><div class="tabs">${btn('read','Read &amp; listen',mode==='Reading'?'class="on" aria-pressed="true"':'aria-pressed="false"')}${btn('listen','Listen first',mode==='Listening'?'class="on" aria-pressed="true"':'aria-pressed="false"')}</div>${player}${showText?`<div class="reading-display-controls">${btn('english',english?'Hide English':'Show English','aria-pressed="'+english+'"')}${btn('continuous',continuous?'Sentence view':'Continuous text','aria-pressed="'+continuous+'"')}</div>`:''}<div class="reading-text ${english?'reading-bilingual':''} ${continuous&&showText?'reading-continuous':''}">${rows}</div>${showText?'<p class="mut">Tap a word in Dictionary mode, or double-click on desktop. Play any line, then repeat it aloud.</p>':''}</article>
   <section class="card reading-quiz"><h2>${mode==='Listening'?'Listening':'Reading'} comprehension</h2><p class="mut">${quiz.length} of ${p.questions.length} answered</p><progress max="${p.questions.length}" value="${quiz.length}"></progress>${feedback}${q?options:`<p><strong>${quiz.filter(v=>v.ok).length}/${quiz.length} correct</strong> · Mistakes are available in Weak Areas.</p>${btn('retry','Try again')}`}</section>
   ${showText?`<section class="card"><h2>Read aloud &amp; retell</h2><p>Play a line, repeat it, then record a short reading or retell the passage in your own words. Up to 30 seconds; recording is local and not graded. Mark as practised is a self-check.</p><div class="row">${btn('record',recorder.active()?'■ Stop recording':'🎙 Record my voice','class="pri"')}${clip?btn('delete-clip','Delete recording'):''}${btn('practised',r.practised?'✓ Practised':'Mark as practised','aria-pressed="'+r.practised+'"')}</div><p class="mut" role="status">${esc(recNotice)}</p>${clip?`<audio id="reading-own" controls preload="metadata" src="${esc(clip)}"></audio>${btn('own-slow','Play my voice slowly')}`:' '}</section>`:''}${personalView(p)}<details class="card reading-intro-import"><summary>My introduction · A0–B1 · private on this device</summary><p>${intro?'Your four personal introductions are loaded. Select any level and choose My introduction.':'Four introductions are available with the fictional name Arjun. Import a personal A0–B1 introduction pack if you want to replace them locally.'}</p><label class="reading-import">Import introduction pack<input id="reading-intro-import" type="file" accept=".json,application/json"></label>${intro?btn('intro-delete','Remove personal introductions'):''}<p class="mut">This file is stored only in your browser, not published in the app or sent to Claude. Keep your own copy for another device.</p></details>
   <div class="row reading-bottom"><span class="grow"></span>${btn('export','Export progress & saved text')}<label class="reading-import">Import<input id="reading-import" type="file" accept=".json,application/json"></label></div></div></div></section>`
 }
 doc.addEventListener('click',e=>{
  const b=e.target.closest('[data-reading]');if(!b||!isActive())return;const p=current();if(!p)return;const [a,v,w]=b.dataset.reading.split(':');
  if(a==='browse'){browse=!browse;refresh();return}
  if(a==='intro'){select(pool().find(x=>x.id===p.level.toLowerCase()+'-my-intro'));return}
  if(a==='intro-delete'){leave();intro=null;saveIntro();resetQuiz();refresh();return}
  if(a==='continuous'){continuous=!continuous;refresh();return}
  if(a==='open'){select(pool().find(x=>x.id===v));return}
  if(a==='next'||a==='prev'){select(pool()[pool().indexOf(p)+(a==='next'?1:-1)]);return}
  if(a==='read'||a==='listen'){const next=a==='read'?'Reading':'Listening';if(next!==mode){leave();mode=next;english=false;resetQuiz();refresh()}return}
  if(a==='english'&&mode==='Reading'){english=!english;refresh();return}
  if(a==='play'||a==='slow'){play(p.sentences.map(x=>x.fr),a==='slow',{full:true,p});return}
  if((a==='line'||a==='line-slow')&&mode==='Reading'&&p.sentences[+v]){play([p.sentences[+v].fr],a==='line-slow',{p,start:+v});return}
  if(a==='stop'){stop();refresh();return}
  if(a==='answer'){answer(p,+v,+w);return}
  if(a==='retry'){stop();resetQuiz();refresh();return}
  if(a==='practised'){result(p).practised=true;save();refresh();return}
  if(a==='record'&&mode==='Reading'){if(micIsOn())return toast('Stop the other active microphone first.');if(recorder.active()){recorder.stop();return}stop();releaseClip();const token=++recEpoch;recorder.start({state:m=>{if(token===recEpoch){recNotice=m;refresh()}},result:blob=>{if(token===recEpoch){clip=env.URL.createObjectURL(blob);recNotice='Recording ready. Play it back and compare with the French model.';refresh()}},fail:m=>{if(token===recEpoch){recNotice=m;refresh()}}});return}
  if(a==='delete-clip'){releaseClip();recNotice='';refresh();return}
  if(a==='own-slow'){stop();const own=doc.querySelector('#reading-own');if(own){own.currentTime=0;own.playbackRate=.75;own.play().catch(()=>toast('Press play on your recording.'))}return}
  if(a==='personal-save'){const title=doc.querySelector('#reading-personal-title')?.value?.trim().slice(0,100)||'My text',text=doc.querySelector('#reading-personal-text')?.value?.trim().slice(0,10000)||'';if(!text)return toast('Enter a French text first.');entry(getLevel()).personal={title,text};personalDraft=null;personalOpen=true;save();refresh();return}
  if(a==='personal-delete'){stop();delete entry(getLevel()).personal;personalDraft=null;personalOpen=true;save();refresh();return}
  if(a==='personal-play'||a==='personal-slow'){personalOpen=true;play(customLines(),a==='personal-slow',{own:true});return}
  if(a==='export'){const url=env.URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'})),link=doc.createElement('a');link.href=url;link.download='parlons-reading-progress.json';link.click();setTimeout(()=>env.URL.revokeObjectURL(url),1000)}
 });
 doc.addEventListener('input',e=>{if(!isActive())return;if(['reading-personal-title','reading-personal-text'].includes(e.target.id)){personalDraft={title:doc.querySelector('#reading-personal-title')?.value||'',text:doc.querySelector('#reading-personal-text')?.value||''};personalOpen=true;return}if(e.target.id!=='reading-search')return;search=e.target.value;const pos=e.target.selectionStart;refresh();const el=doc.querySelector('#reading-search');el?.focus();try{el?.setSelectionRange(pos,pos)}catch{}});
 doc.addEventListener('change',async e=>{if(!isActive())return;if(e.target.id==='reading-select'){select(pool().find(x=>x.id===e.target.value));return}if(e.target.id==='reading-intro-import'){try{const x=JSON.parse(await e.target.files[0].text());if(!readingValidIntroPack(x))throw Error();if(!isActive())return;leave();intro=x;saveIntro();select(pool().find(p=>p.id===getLevel().toLowerCase()+'-my-intro'));toast('All four personal introductions imported on this device.')}catch{toast('Invalid introduction pack. No changes made.')}return}if(e.target.id==='reading-topic'){topic=e.target.value;refresh()}if(e.target.id==='reading-import'){try{const x=JSON.parse(await e.target.files[0].text());if(!readingValidProgress(x))throw Error();leave();db=x;levelSeen='';save();refresh();toast('Reading progress restored. Other learning progress is unchanged.')}catch{toast('Invalid reading backup. No changes made.')}}});
 doc.addEventListener('play',e=>{if(isActive()&&e.target.id==='reading-own'&&playing)stop()},true);
 env.addEventListener?.('pagehide',leave);doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&isActive()){leave();refresh()}});
 return {view,leave,progress,stats,exportData:()=>JSON.parse(JSON.stringify(db))};
}
