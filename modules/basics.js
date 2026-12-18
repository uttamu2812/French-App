import {BASIC_ITEMS} from './basics-data.js';
import {createGuideRecorder} from './guided.js';

const BASIC_KEY='parlons-basic-v1';
export function installBasics({esc,say,stopAudio=()=>{},render,toast,weak,act=()=>{},isActive,micIsOn=()=>false,storage,recorder=createGuideRecorder(),doc=globalThis.document,env=globalThis}){
 const cats=[...new Set(BASIC_ITEMS.map(i=>i.category))];
 let state={items:{},category:cats[0],index:0};try{const s=JSON.parse(storage?.getItem(BASIC_KEY)||'null');if(s&&s.items&&typeof s.items==='object'&&cats.includes(s.category)){state={items:s.items,category:s.category,index:Number.isInteger(s.index)?s.index:0}}}catch{}
 let mode='repeat',filter='all',playing='',epoch=0,timer,clip='',recEpoch=0,notice='',heard=false,answer=null,choices=[],showEnglish=true;
 const pool=()=>BASIC_ITEMS.filter(x=>x.category===state.category&&(filter==='all'||state.items[x.id]?.confidence==='again'));
 const current=()=>pool()[Math.max(0,Math.min(state.index,pool().length-1))];
 const stats=()=>({total:BASIC_ITEMS.length,heard:BASIC_ITEMS.filter(x=>state.items[x.id]?.heard).length,ready:BASIC_ITEMS.filter(x=>state.items[x.id]?.confidence==='ready').length,again:BASIC_ITEMS.filter(x=>state.items[x.id]?.confidence==='again').length});
 const save=()=>{try{storage?.setItem(BASIC_KEY,JSON.stringify(state))}catch{toast('Basics progress could not be saved.')}};
 const refresh=()=>{if(isActive())render()};
 const entry=x=>state.items[x.id]??={heard:0,confidence:'new',checks:0,correct:0};
 function release(){doc.querySelector('#basic-own')?.pause?.();if(clip){env.URL.revokeObjectURL(clip);clip=''}}
 function stop(){epoch++;clearTimeout(timer);playing='';stopAudio()}
 function leave(){stop();recEpoch++;recorder.abort();release();notice='';heard=false;answer=null;choices=[]}
 function choose(){const x=current();if(!x)return;const options=BASIC_ITEMS.filter(y=>y.category===x.category&&y.en!==x.en);const offset=(state.index*3)%options.length;const out=[x,...options.slice(offset,offset+2)];for(const y of options)if(out.length<3&&!out.some(z=>z.en===y.en))out.push(y);choices=out.sort((a,b)=>a.id.localeCompare(b.id));}
 function select(idx){leave();state.index=Math.max(0,Math.min(idx,pool().length-1));choose();save();refresh()}
 function play(items,slow=false,examples=false){
  if(recorder.active())return toast('Stop recording first.');doc.querySelector('#basic-own')?.pause?.();stop();const token=epoch;let i=0;
  const next=()=>{if(!isActive()||epoch!==token)return;if(i>=items.length){playing='';refresh();return}const x=items[i];playing=x.id;refresh();const txt=examples&&x.example?x.example:x.fr;say(txt.replace(/\s*\/\s*/g,', '),slow?.55:undefined,()=>{if(epoch!==token||!isActive())return;entry(x).heard++;if(mode==='listen'&&x===current())heard=true;act('lis');save();i++;if(i<items.length)timer=setTimeout(next,1800);else{playing='';refresh()}},()=>{if(epoch===token){playing='';notice='Audio could not play. Check the browser voice settings.';refresh()}})};next()
 }
 const btn=(a,label,attrs='')=>`<button data-basic="${a}" ${attrs}>${label}</button>`;
 const audio=(a,label,slow=false)=>btn(a,slow?'½':'',`class="audio-icon ${slow?'reading-slow':'audio-play'}" title="${esc(label)}" aria-label="${esc(label)}"`);
 function progress(){const t=stats();return `<section class="card"><h2>Basics · A0 starter</h2><p>${t.heard}/${t.total} listened · ${t.ready} can say (self-rated) · ${t.again} to repeat</p><progress value="${t.ready}" max="${t.total}"></progress> <button data-a="tab:basic">Open Basics</button></section>`}
 function view(){
  const x=current(),items=pool(),t=stats();if(!choices.length&&x)choose();
  return `<section class="basic-lab"><div class="reading-heading"><div><h1>Basics</h1><p class="mut">A0 starter · Listen and speak, no typing. Available at every study level.</p></div><div class="reading-totals"><b>${t.ready}/${t.total}</b> can say <progress max="${t.total}" value="${t.ready}"></progress></div></div><div class="basic-cats">${cats.map((c,i)=>btn('cat:'+i,`${esc(c)} <small>${BASIC_ITEMS.filter(x=>x.category===c).length}</small>`,`class="${state.category===c?'on':''}" aria-pressed="${state.category===c}"`)).join('')}</div><div class="card basic-toolbar"><div class="tabs">${btn('repeat','Listen &amp; repeat',mode==='repeat'?'class="on"':'')}${btn('listen','Listening check',mode==='listen'?'class="on"':'')}</div><div class="row">${btn('filter',filter==='all'?'Review repeat-later ('+t.again+')':'Show all words','aria-pressed="'+(filter==='again')+'"')}${mode==='repeat'?btn('english',showEnglish?'Hide English':'Show English'):''}</div></div>
  ${!x?`<div class="card"><p>No words marked for review in this category.</p>${btn('filter','Show all words')}</div>`:`<section class="card basic-focus"><div class="basic-focus-top"><span class="mut">${esc(state.category)} · ${items.indexOf(x)+1}/${items.length}</span><div class="row">${btn('prev','←','aria-label="Previous word" '+(items.indexOf(x)===0?'disabled':''))}${btn('next','→','aria-label="Next word" '+(items.indexOf(x)===items.length-1?'disabled':''))}</div></div>
  <div class="basic-focus-content">${mode==='repeat'?`<div><h2 lang="fr-CA">${esc(x.fr)}</h2>${showEnglish?`<p class="basic-meaning">${esc(x.en)}</p>`:''}<div class="row">${btn('play','▶ Listen','class="pri"')}${btn('slow','▶ Slow')}${btn('stop','■ Stop',playing?'':'disabled')}</div></div>${x.example?`<div class="basic-example"><p lang="fr-CA">${esc(x.example)}</p>${showEnglish?`<p class="mut">${esc(x.exampleEn)}</p>`:''}<div class="row">${audio('example','Play example')}${audio('example-slow','Slow example',true)}</div></div>`:''}`:`<div><h2>Listen. What did you hear?</h2><div class="row">${btn('play','▶ Listen','class="pri"')}${btn('slow','▶ Slow')}${btn('stop','■ Stop',playing?'':'disabled')}</div></div>`}</div>
  <p role="status" class="mut">${playing?'Playing…':esc(notice)}</p>
  ${mode==='repeat'?`<div class="basic-speaking"><div class="row">${btn('record',recorder.active()?'■ Stop recording':'🎙 Record my voice','class="pri"')}${clip?btn('delete','Delete recording'):''}${btn('again','Repeat later','aria-pressed="'+(entry(x).confidence==='again')+'"')}${btn('ready','I can say it ✓','aria-pressed="'+(entry(x).confidence==='ready')+'"')}</div>${clip?`<audio id="basic-own" controls src="${esc(clip)}"></audio>${btn('own-slow','Play my voice slowly')}`:''}<small class="mut">Record, listen back and compare. Confidence is self-rated, not a pronunciation score.</small></div>`:`<div class="basic-check">${heard?choices.map(y=>btn('answer:'+y.id,esc(y.en),'class="opt" '+(answer!==null?'disabled':''))).join(''):'<p>Play the word first to unlock the choices.</p>'}</div>${answer!==null?`<p role="status"><strong>${answer?'Correct!':'Try again next time.'}</strong> <span lang="fr-CA">${esc(x.fr)}</span> — ${esc(x.en)}</p>`:''}`}</section>
  ${mode==='repeat'?`<section class="card"><div class="basic-list-head"><h2>All ${esc(state.category.toLowerCase())}</h2><div class="row">${btn('all','▶ Play all')}${btn('all-slow','▶ Play all slowly')}${btn('stop','■ Stop',playing?'':'disabled')}</div></div><div class="basic-grid">${items.map((y,i)=>`<div class="basic-word ${playing===y.id?'reading-active':''}"><button class="basic-word-title" data-basic="select:${i}" aria-pressed="${y===x}"><b lang="fr-CA">${esc(y.fr)}</b>${showEnglish?`<small>${esc(y.en)}</small>`:''}${state.items[y.id]?.confidence==='ready'?'<small>✓ Can say</small>':state.items[y.id]?.confidence==='again'?'<small>Repeat later</small>':''}</button><div class="reading-line-audio">${audio('item:'+i,'Play '+y.fr)}${audio('item-slow:'+i,'Slow '+y.fr,true)}</div></div>`).join('')}</div></section>`:''}`}</section>`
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
 if(a==='all'||a==='all-slow'){play(pool(),a==='all-slow');return}
 if(a==='item'||a==='item-slow'){const y=pool()[+v];if(y)play([y],a==='item-slow');return}
 if(a==='answer'&&mode==='listen'&&heard&&answer===null&&choices.some(y=>y.id===v)){answer=v===x.id;const r=entry(x);r.checks++;if(answer)r.correct++;weak?.record({level:'A0',fr:x.fr,answer:choices.find(y=>y.id===v).en,skill:'Listening',lesson:'Basics',prompt:'basic:'+x.id,ok:answer,reason:'Audio meaning check',kind:'checked'});save();refresh();return}
 if((a==='again'||a==='ready')&&mode==='repeat'){entry(x).confidence=a;if(a==='again')weak?.record({level:'A0',fr:x.fr,answer:'Repeat later',skill:'Speaking',lesson:'Basics',prompt:'basic:'+x.id,ok:false,reason:'Learner self-rating',kind:'self',evidence:false});if(filter==='again'&&a==='ready')select(0);else{save();refresh()}return}
 if(a==='record'&&mode==='repeat'){if(micIsOn())return toast('Stop the other active microphone first.');if(recorder.active()){recorder.stop();return}stop();release();const token=++recEpoch;recorder.start({state:m=>{if(token===recEpoch){notice=m;refresh()}},result:blob=>{if(token===recEpoch){clip=env.URL.createObjectURL(blob);notice='Recording ready. Compare with the model.';act('spk');refresh()}},fail:m=>{if(token===recEpoch){notice=m;refresh()}}});return}
 if(a==='delete'){release();notice='';refresh();return}
 if(a==='own-slow'){stop();const audio=doc.querySelector('#basic-own');if(audio){audio.currentTime=0;audio.playbackRate=.75;audio.play().catch(()=>toast('Press play on the recording.'))}}
 });
 doc.addEventListener('play',e=>{if(isActive()&&e.target.id==='basic-own'&&playing)stop()},true);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&isActive()){leave();refresh()}});
 env.addEventListener?.('pagehide',leave);
 return {view,leave,stats,progress,exportData:()=>JSON.parse(JSON.stringify(state))};
}
