import {BASIC_ITEMS,BASIC_CATEGORIES,BASIC_LEGACY_ITEMS} from './basics-data.js';
import {createGuideRecorder} from './guided.js';

const BASIC_KEY='parlons-basic-v1';
const basicNumber=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const basicEmpty=()=>({version:2,items:{},category:BASIC_CATEGORIES[0],index:0,itemId:BASIC_ITEMS[0].id});
export function normalizeBasicProgress(s){
 if(!s||typeof s!=='object'||Array.isArray(s)||!s.items||typeof s.items!=='object'||Array.isArray(s.items)||(s.version!==undefined&&s.version!==2))return null;
 const db=basicEmpty();
 for(const x of BASIC_ITEMS){
  const r=s.items[x.id];if(!r||typeof r!=='object'||Array.isArray(r))continue;
  db.items[x.id]={heard:basicNumber(r.heard),confidence:['new','ready','again'].includes(r.confidence)?r.confidence:'new',checks:basicNumber(r.checks),correct:Math.min(basicNumber(r.correct),basicNumber(r.checks)),recordings:basicNumber(r.recordings),...(typeof r.lastCorrect==='boolean'&&r.checks>0?{lastCorrect:r.lastCorrect}:{})};
 }
 const oldItems=BASIC_LEGACY_ITEMS.filter(x=>x.category===s.category);
 const possibleId=s.version===2?s.itemId:oldItems[Math.min(basicNumber(s.index),Math.max(0,oldItems.length-1))]?.id;
 const item=BASIC_ITEMS.find(x=>x.id===possibleId);
 db.category=item?.category||(BASIC_CATEGORIES.includes(s.category)?s.category:db.category);
 const group=BASIC_ITEMS.filter(x=>x.category===db.category);
 db.index=item?group.indexOf(item):Math.min(basicNumber(s.index),group.length-1);
 db.itemId=group[db.index]?.id||group[0]?.id;
 return db;
}
export function installBasics({esc,say,stopAudio=()=>{},render,toast,isActive,micIsOn=()=>false,storage,onSave=()=>{},recorder=createGuideRecorder(),doc=globalThis.document,env=globalThis,delay=1800}){
 const cats=BASIC_CATEGORIES;
 let state=basicEmpty();try{state=normalizeBasicProgress(JSON.parse(storage?.getItem(BASIC_KEY)||'null'))||state}catch{}
 let mode='repeat',filter='all',playing='',epoch=0,timer,clip='',recEpoch=0,notice='',heard=false,answer=null,choices=[],showEnglish=true,checkedId='';
 const needsReview=x=>state.items[x.id]?.confidence==='again'||state.items[x.id]?.lastCorrect===false;
 const pool=()=>BASIC_ITEMS.filter(x=>x.category===state.category&&(filter==='all'||needsReview(x)||answer!==null&&x.id===checkedId));
 const current=()=>pool()[Math.max(0,Math.min(state.index,pool().length-1))];
 const stats=(items=BASIC_ITEMS)=>({total:items.length,heard:items.filter(x=>state.items[x.id]?.heard).length,ready:items.filter(x=>state.items[x.id]?.confidence==='ready').length,again:items.filter(needsReview).length,checks:items.reduce((sum,x)=>sum+(state.items[x.id]?.checks||0),0),correct:items.reduce((sum,x)=>sum+(state.items[x.id]?.correct||0),0),recordings:items.reduce((sum,x)=>sum+(state.items[x.id]?.recordings||0),0)});
 const save=()=>{state.itemId=current()?.id||state.itemId;try{storage?.setItem(BASIC_KEY,JSON.stringify(state));onSave()}catch{toast('Basics progress could not be saved.')}};
 const refresh=()=>{if(isActive())render()};
 const entry=x=>state.items[x.id]??={heard:0,confidence:'new',checks:0,correct:0,recordings:0};
 function release(){doc.querySelector('#basic-own')?.pause?.();if(clip){env.URL.revokeObjectURL(clip);clip=''}}
 function stop(){epoch++;clearTimeout(timer);playing='';stopAudio()}
 function leave(){stop();recEpoch++;recorder.abort();release();notice='';heard=false;answer=null;checkedId='';choices=[]}
 function choose(){const x=current();if(!x)return;const options=[...new Map(BASIC_ITEMS.filter(y=>y.category===x.category&&y.en!==x.en).map(y=>[y.en,y])).values()];const offset=(state.index*3)%options.length;const out=[x,...options.slice(offset,offset+2)];for(const y of options)if(out.length<3&&!out.some(z=>z.en===y.en))out.push(y);choices=out.sort((a,b)=>a.id.localeCompare(b.id));}
 function select(idx){const wanted=pool()[idx]?.id;leave();const newIndex=pool().findIndex(x=>x.id===wanted);state.index=Math.max(0,Math.min(newIndex>=0?newIndex:idx,pool().length-1));choose();save();refresh()}
 function play(items,slow=false,examples=false){
  if(recorder.active())return toast('Stop recording first.');doc.querySelector('#basic-own')?.pause?.();stop();const token=epoch;let i=0;
  const next=()=>{if(!isActive()||epoch!==token)return;if(i>=items.length){playing='';refresh();return}const x=items[i];playing=x.id;refresh();const txt=examples&&x.example?x.example:(x.audio||x.fr);say(txt.replace(/\s*\/\s*/g,', '),slow?.55:undefined,()=>{if(epoch!==token||!isActive())return;entry(x).heard++;if(mode==='listen'&&x===current()&&!examples)heard=true;save();i++;if(i<items.length)timer=setTimeout(next,delay);else{playing='';refresh()}},()=>{if(epoch===token){playing='';notice='Audio could not play. Check the browser voice settings.';refresh()}})};next()
 }
 const btn=(a,label,attrs='')=>`<button data-basic="${a}" ${attrs}>${label}</button>`;
 const audio=(a,label,slow=false)=>btn(a,slow?'½':'',`class="audio-icon ${slow?'reading-slow':'audio-play'}" title="${esc(label)}" aria-label="${esc(label)}"`);
 function progress(){const t=stats();return `<section class="card"><h2>Basics · shared progress</h2><p>${t.heard}/${t.total} listened · ${t.ready} can say (self-rated) · ${t.again} to review</p><p class="mut">${t.correct}/${t.checks} correct listening checks · ${t.recordings} recorded practice attempts. Independent of your current study level.</p><progress value="${t.ready}" max="${t.total}"></progress> <button data-a="tab:basic">Open Basics</button></section>`}
 function view(){
  const x=current(),items=pool(),t=stats();if(!choices.length&&x)choose();
  return `<section class="basic-lab"><div class="reading-heading"><div><h1>Basics</h1><p class="mut">Listen, repeat and memorize · Shared essentials for absolute beginners and revision at any level.</p></div><div class="reading-totals"><b>${t.ready}/${t.total}</b> can say <progress max="${t.total}" value="${t.ready}"></progress></div></div><details class="basic-category-picker" data-ui-section="basic-categories"><summary>Topic: ${esc(state.category)}</summary><div class="basic-cats">${cats.map((c,i)=>{const cat=stats(BASIC_ITEMS.filter(x=>x.category===c));return btn('cat:'+i,`${esc(c)} <small>${cat.ready}/${cat.total}</small>`,`class="${state.category===c?'on':''}" aria-pressed="${state.category===c}" aria-label="${esc(c)}: ${cat.ready} of ${cat.total} can say"`)}).join('')}</div></details><p class="mut basic-counts">${t.heard} listened · ${t.correct}/${t.checks} listening checks correct · ${t.recordings} recordings practised · ${t.again} to review</p><div class="card basic-toolbar"><div class="tabs">${btn('repeat','Listen &amp; repeat',mode==='repeat'?'class="on"':'')}${btn('listen','Listening check',mode==='listen'?'class="on"':'')}</div><div class="row">${btn('filter',filter==='all'?'Review difficult ('+stats(BASIC_ITEMS.filter(x=>x.category===state.category)).again+')':'Show all entries','aria-pressed="'+(filter==='again')+'"')}${mode==='repeat'?btn('english',showEnglish?'Hide English':'Show English'):''}</div></div>
  ${!x?`<div class="card"><p>No entries marked for review in this category.</p>${btn('filter','Show all entries')}</div>`:`<section class="card basic-focus"><div class="basic-focus-top"><span class="mut">${esc(state.category)} · ${items.indexOf(x)+1}/${items.length} · Batch ${Math.floor(items.indexOf(x)/8)+1}/${Math.ceil(items.length/8)}</span><div class="row">${btn('prev','←','aria-label="Previous word" '+(items.indexOf(x)===0?'disabled':''))}${btn('next','→','aria-label="Next word" '+(items.indexOf(x)===items.length-1?'disabled':''))}</div></div>
  <div class="basic-focus-content">${mode==='repeat'?`<div><h2 lang="fr-CA">${esc(x.fr)}</h2>${showEnglish?`<p class="basic-meaning">${esc(x.en)}</p>`:''}${x.audio&&x.category==='Alphabet & sounds'?'<small class="mut">Audio: letter name, accent name or sample word for the sound.</small>':''}<div class="row">${btn('play','▶ Listen','class="pri"')}${btn('slow','▶ Slow')}${btn('stop','■ Stop',playing?'':'disabled')}</div><button data-basic="batch-play">Listen to this batch (${Math.min(8,items.length-Math.floor(items.indexOf(x)/8)*8)})</button></div>${x.example?`<div class="basic-example"><p lang="fr-CA">${esc(x.example)}</p>${showEnglish?`<p class="mut">${esc(x.exampleEn)}</p>`:''}<div class="row">${audio('example','Play example')}${audio('example-slow','Slow example',true)}</div></div>`:''}`:`<div><h2>Listen. What did you hear?</h2><div class="row">${btn('play','▶ Listen','class="pri"')}${btn('slow','▶ Slow')}${btn('stop','■ Stop',playing?'':'disabled')}</div></div>`}</div>
  <p role="status" class="mut">${playing?'Playing…':esc(notice)}</p>
  ${mode==='repeat'?`<div class="basic-speaking"><div class="row">${btn('record',recorder.active()?'■ Stop recording':'🎙 Record my voice','class="pri"')}${clip?btn('delete','Delete recording'):''}${btn('again','Repeat later','aria-pressed="'+(state.items[x.id]?.confidence==='again')+'"')}${btn('ready','I can say it ✓','aria-pressed="'+(state.items[x.id]?.confidence==='ready')+'"')}</div>${clip?`<audio id="basic-own" controls src="${esc(clip)}"></audio>${btn('own-slow','Play my voice slowly')}`:''}<small class="mut">Record, listen back and compare. Confidence is self-rated, not a pronunciation score.</small></div>`:`<div class="basic-check">${heard?choices.map(y=>btn('answer:'+y.id,esc(y.en),'class="opt" '+(answer!==null?'disabled':''))).join(''):'<p>Play the word first to unlock the choices.</p>'}</div>${answer!==null?`<p role="status"><strong>${answer?'Correct!':'Try again next time.'}</strong> <span lang="fr-CA">${esc(x.fr)}</span> — ${esc(x.en)}</p>`:''}`}</section>
  ${mode==='repeat'?`<details class="card basic-full-list" data-ui-section="basic-full-list"><summary>Browse all entries &amp; batch audio</summary><div class="basic-list-head"><h2>All ${esc(state.category.toLowerCase())}</h2><div class="row">${btn('all','▶ Play all')}${btn('all-slow','▶ Play all slowly')}${items.some(y=>y.example)?btn('all-examples','▶ Play all examples')+btn('all-examples-slow','▶ Examples slowly'):''}${btn('stop','■ Stop',playing?'':'disabled')}</div></div><div class="basic-grid">${items.map((y,i)=>`<div class="basic-word ${playing===y.id?'reading-active':''}"><button class="basic-word-title" data-basic="select:${i}" aria-pressed="${y===x}"><b lang="fr-CA">${esc(y.fr)}</b>${showEnglish?`<small>${esc(y.en)}</small>`:''}${needsReview(y)?'<small>Needs review</small>':state.items[y.id]?.confidence==='ready'?'<small>✓ Can say</small>':''}</button><div class="reading-line-audio">${audio('item:'+i,'Play '+y.fr)}${audio('item-slow:'+i,'Slow '+y.fr,true)}${y.example?audio('item-example:'+i,'Play example: '+y.example):''}</div></div>`).join('')}</div></details>`:''}`}</section>`
 }
 doc.addEventListener('click',e=>{const b=e.target.closest('[data-basic]');if(!b||!isActive())return;const [a,v]=b.dataset.basic.split(':');const x=current();
 if(a==='cat'){leave();state.category=cats[+v]||cats[0];state.index=0;filter='all';choose();save();refresh();return}
 if(a==='repeat'||a==='listen'){leave();mode=a;choose();refresh();return}
 if(a==='filter'){leave();filter=filter==='all'?'again':'all';state.index=0;choose();save();refresh();return}
 if(a==='english'){showEnglish=!showEnglish;refresh();return}
 if(a==='stop'){stop();refresh();return}
 if(!x)return;
 if(a==='prev'||a==='next'||a==='select'){select(a==='select'?+v:pool().indexOf(x)+(a==='next'?1:-1));return}
 if(a==='play'||a==='slow'||a==='example'||a==='example-slow'){play([x],a==='slow'||a==='example-slow',a.startsWith('example'));return}
 if(a==='batch-play'){const items=pool(),start=Math.floor(items.indexOf(x)/8)*8;play(items.slice(start,start+8),false,false);return}
 if(a==='all'||a==='all-slow'||a==='all-examples'||a==='all-examples-slow'){const examples=a.startsWith('all-examples');play(examples?pool().filter(y=>y.example):pool(),a.endsWith('slow'),examples);return}
 if(a==='item'||a==='item-slow'||a==='item-example'){const y=pool()[+v];if(y)play([y],a==='item-slow',a==='item-example');return}
 if(a==='answer'&&mode==='listen'&&heard&&answer===null&&choices.some(y=>y.id===v)){checkedId=x.id;answer=v===x.id;const r=entry(x);r.checks++;if(answer)r.correct++;r.lastCorrect=answer;save();refresh();return}
 if((a==='again'||a==='ready')&&mode==='repeat'){entry(x).confidence=a;if(filter==='again'&&a==='ready'&&!needsReview(x))select(0);else{save();refresh()}return}
 if(a==='record'&&mode==='repeat'){if(micIsOn())return toast('Stop the other active microphone first.');if(recorder.active()){recorder.stop();return}stop();release();const token=++recEpoch;recorder.start({state:m=>{if(token===recEpoch){notice=m;refresh()}},result:blob=>{if(token===recEpoch){clip=env.URL.createObjectURL(blob);notice='Recording ready. Compare with the model.';entry(x).recordings++;save();refresh()}},fail:m=>{if(token===recEpoch){notice=m;refresh()}}});return}
 if(a==='delete'){release();notice='';refresh();return}
 if(a==='own-slow'){stop();const audio=doc.querySelector('#basic-own');if(audio){audio.currentTime=0;audio.playbackRate=.75;audio.play().catch(()=>toast('Press play on the recording.'))}}
 });
 doc.addEventListener('play',e=>{if(isActive()&&e.target.id==='basic-own'&&playing)stop()},true);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&isActive()){leave();refresh()}});
 env.addEventListener?.('pagehide',leave);
 return {view,leave,stats,progress,hasProgress:()=>Object.values(state.items).some(x=>x.heard||x.confidence!=='new'||x.checks||x.recordings),exportData:()=>JSON.parse(JSON.stringify(state)),importData:data=>{const next=normalizeBasicProgress(data);if(!next)return false;leave();state=next;filter='all';mode='repeat';save();return true}};
}
