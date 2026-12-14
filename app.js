import {installWeak} from "./modules/weak.js";
import {installAdaptive} from "./modules/adaptive.js";

import { installStudio } from "./studio.js";
async function startApp(){
  const root=document.querySelector("#app");
  let CONTENT;
  try{
    const response=await fetch("data/content.json");
    if(!response.ok)throw new Error("Content request failed with status "+response.status);
    CONTENT=await response.json();
    if(CONTENT.schemaVersion!==1||!Array.isArray(CONTENT.lessons)||!Array.isArray(CONTENT.vocabulary)||!Array.isArray(CONTENT.dialogues))throw new Error("Unsupported or invalid content data");
  }catch(error){
    console.error("Unable to load Parlons content",error);
    root.innerHTML='<section class="card"><h1>Content could not be loaded</h1><p>Serve this app over HTTP or HTTPS, then reload. Check that data/content.json is available.</p></section>';
    return;
  }
  let EX={units:[]};
  try{
    const exerciseResponse=await fetch("data/a1plus_exercises.json");
    if(exerciseResponse.ok)EX=await exerciseResponse.json();
  }catch(error){console.warn("Unable to load A1+ exercises",error)}
try{const r=await fetch("data/dictionary.json");if(r.ok)CONTENT.dictionary=await r.json()}catch(e){console.warn("Dictionary unavailable",e)}
const LVN=CONTENT.levels;
const U=CONTENT.lessons.map(lesson=>({
  notes:lesson.studyNotes,id:lesson.id,n:lesson.title,d:lesson.description,lv:lesson.level,
  c:lesson.cards.map(card=>({id:card.id,f:card.fr,e:card.en,p:card.pronunciation||"",n:card.note||""})),
  b:lesson.sentenceExercises.map(item=>[item.fr,item.en]),
  g:lesson.grammarDrills.map(item=>[item.prompt,item.answer,...item.options])
}));
const vocabById=new Map(CONTENT.vocabulary.map(word=>[word.id,word]));
U.forEach((unit,index)=>CONTENT.lessons[index].vocabularyCards.forEach(link=>{
  const word=vocabById.get(link.vocabularyId);
  if(!word)throw new Error("Unknown vocabulary reference: "+link.vocabularyId);
  unit.c.push({id:link.id,f:word.fr,e:word.en,n:"From the vocabulary list"});
}));
const ALL=U.flatMap(unit=>unit.c);
const SC=[...new Set([...CONTENT.conversationScenarios.map(scenario=>scenario.title),"Everyday greetings","Workplace meeting","Job interview","Québec shopping","TEF information request","TCF expressing an opinion","Ask my tutor","Grammar and vocabulary lesson","Sentence correction","Listening practice","Assessment"])];
let K=new Set();try{K=new Set(JSON.parse(localStorage.getItem("parlons")||"[]"))}catch(e){}
const save=()=>{try{localStorage.setItem("parlons",JSON.stringify([...K]))}catch(e){}fsDirty()};
const S={sm:"repeat",cd:"fe",rate:.9,vw:"",lvl:"A0",learnLevel:"A0",tab:"learn",u:null,m:"cards",i:0,flip:false,q:null,sp:0,heard:"",score:null,fb:"",busy:false,sc:null,turns:[],msgs:[],draft:"",ms:{lv:"A0",mode:"write",i:0,answer:"",heard:"",score:null,p:null,feedback:"",options:null},qs:{unit:"u0",i:0,mode:"exercise",picked:null,answer:"",pickedWords:[],result:null,reading:null,readingIndex:0,readingAnswer:null,readingScore:0}};
const $=s=>document.querySelector(s),app=$("#app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast=t=>{const e=$("#toast");e.textContent=t;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",3500)};
function say(t,r){if(!("speechSynthesis" in window))return toast("Audio isn’t available in this browser.");speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="fr-CA";const v=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==="fr-ca")||speechSynthesis.getVoices().find(v=>v.lang.startsWith("fr"));if(v)u.voice=v;u.rate=r?Math.min(r,S.rate):S.rate;speechSynthesis.speak(u)}
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
function sim(a,b){a=norm(a);b=norm(b);const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return 1-d[m][n]/Math.max(m,n,1)}
const shuf=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);

const TY=CONTENT.vocabularyTypes;
const VOC=CONTENT.vocabulary.map((word,index)=>({i:index,id:word.id,fr:word.fr,en:word.en,lv:word.level,tp:word.topic,ty:word.type,p:word.pronunciation||""}));
const CM=new Map();ALL.forEach(card=>CM.set(card.id,card));VOC.forEach(word=>CM.set(word.id,{id:word.id,f:word.fr,e:word.en}));
let P={srs:{},log:{},tests:[],dlg:{}};try{Object.assign(P,JSON.parse(localStorage.getItem("parlons2")||"{}"))}catch(e){}
const savep=()=>{try{localStorage.setItem("parlons2",JSON.stringify(P))}catch(e){}fsDirty()};
const dn=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),G={learn:10,lis:10,spk:8},IV=[0,1,2,4,8,16];
function act(t,n=1){const k=dn(),l=P.log[k]||(P.log[k]={learn:0,lis:0,spk:0});l[t]+=n;savep()}
function sAdd(id){if(!P.srs[id]){P.srs[id]={b:1,d:dn()+1};savep()}}
function sMiss(id){const c=CM.get(id);if(c)weak.record({fr:c.f,skill:"Review",lesson:"Lesson or vocabulary",reason:"Missed or marked for review"});P.srs[id]={b:1,d:dn()};savep()}
function sGrade(id,ok){const c=CM.get(id);if(c)weak.record({fr:c.f,skill:"Review",ok,lesson:"Spaced revision"});const s=P.srs[id]||{b:1,d:dn()};if(ok){s.b=Math.min(5,s.b+1);s.d=dn()+IV[s.b]}else{s.b=1;s.d=dn()}P.srs[id]=s;savep()}
function dueIds(){const t=dn(),a=new Set(Object.keys(P.srs).filter(id=>P.srs[id].d<=t));K.forEach(id=>{if(!P.srs[id])a.add(id)});return[...a].filter(id=>CM.has(id))}
function streak(){let k=dn(),n=0;const h=d=>{const l=P.log[d];return l&&l.learn+l.lis+l.spk>0};if(!h(k))k--;while(h(k)){n++;k--}return n}
const goalMet=d=>{const l=P.log[d];return !!l&&l.learn>=G.learn&&l.lis>=G.lis&&l.spk>=G.spk};
const DLG=CONTENT.dialogues.map(dialogue=>({
  lv:dialogue.level,t:dialogue.title,
  l:dialogue.lines.map(line=>line.speaker?line.speaker+": "+line.text:line.text),
  q:dialogue.questions.map(question=>[question.prompt,...question.options])
}));
function playDlg(x,sl){if(!("speechSynthesis" in window))return toast("Audio isn’t available in this browser.");speechSynthesis.cancel();const v=speechSynthesis.getVoices().filter(v=>v.lang.startsWith("fr"));x.l.forEach((l,k)=>{const u=new SpeechSynthesisUtterance(l.replace(/^[^:]+:\s*/,""));u.lang="fr-FR";if(v.length)u.voice=v[k%2&&v[1]?1:0];u.pitch=k%2?1.3:.8;u.rate=sl?Math.min(.55,S.rate):S.rate;speechSynthesis.speak(u)})}
/* AI and mic */
let SM=null,D=null,micOn=false,buf="",cur=null,rec=null;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
async function connectClaude(){try{SM=await window.claude.use("sample")}catch(e){}try{if(!D){D=await window.claude.use("dictation");if(D){D.onFinal(e=>buf+=e.text);D.onState(e=>{setMic(e.state!=="idle");if(e.state==="idle")fin()})}}}catch(e){}if(S.tab==="chat")render();return !!SM;}
connectClaude();
const errMsg=c=>c==="none"?"The AI tutor works when this page is opened inside Claude.":c==="not_granted"?"AI access was declined. Reload the page to allow it.":c==="rate_limited"?"The AI is busy or your Claude usage limit was reached. Your message is saved. Wait a minute and press Send again.":"The tutor couldn’t answer. Try again.";
function setMic(on){micOn=on;document.querySelectorAll('[data-a^="mic"]').forEach(b=>{b.setAttribute("aria-label",on?"Stop microphone":"Speak");b.title=on?"Stop microphone":"Speak";if(!b.classList.contains("audio-icon"))b.textContent=on?"Stop":"Speak";b.classList.toggle("rec",on)})}
function fin(){setMic(false);const t=buf.trim();buf="";if(t&&cur)cur(t)}
function mic(cb){
  if(micOn){D&&D.active()?D.stop():rec&&rec.stop();return}
  cur=cb;buf="";
  const sr=()=>{rec=new SR();rec.lang="fr-CA";rec.onresult=e=>buf=e.results[0][0].transcript;rec.onerror=e=>toast(e.error==="not-allowed"?"Microphone is blocked. Type your answer instead.":"Couldn’t hear you. Try again or type.");rec.onend=fin;rec.start();setMic(true)};
  if(D)D.start({language:"fr"}).catch(e=>{if(e.code==="unavailable"&&SR)sr();else if(e.code!=="stopped")toast("Microphone unavailable. Type your answer instead.")});
  else if(SR)sr();else toast("Speech input isn’t available here. Type your answer instead.");
}

/* views */
function home(){
  if(S.pt)return ptV();
  if(S.sn)return sndV();
  const tot=ALL.length,kn=ALL.filter(c=>K.has(c.id)).length;
  const placement=`<section class="placement" aria-label="Placement check"><div><h2>Find your starting point</h2><p class="mut">A 14-question check can recommend the right first lesson.</p></div><button class="pri" data-a="pt">Start check</button></section>`;
  const levelTabs=["A0","A1","A2","B1"].map(lv=>`<button class="${S.learnLevel===lv?"on":""}" aria-pressed="${S.learnLevel===lv}" data-a="learnlv:${lv}">${lv}</button>`).join("");
  const lessons=U.map((u,i)=>u.lv===S.learnLevel?{u,i}:null).filter(Boolean);
  const cards=lessons.map(({u,i})=>{
    const k=u.c.filter(c=>K.has(c.id)).length;
    return `<button class="unit" data-a="open:${i}" aria-label="Lesson ${i+1}: ${esc(u.n)}"><h2><span class="mut" style="font-size:12px;text-transform:uppercase;letter-spacing:.06em">Lesson ${i+1}</span><br>${u.n}</h2><span class="mut">${u.d}</span><div class="bar" aria-label="${k} of ${u.c.length} phrases learned"><i style="width:${k/u.c.length*100}%"></i></div></button>`;
  }).join("");
  return `<section class="hero"><h1>Bonjour.</h1><p>Hear each phrase, practise it, and get a helpful correction.</p><p class="mut">${kn} of ${tot} phrases learned</p></section><div class="tabs" role="group" aria-label="Lesson level">${levelTabs}</div>${placement}<section class="level-section"><div class="level-heading"><h2>${LVN[S.learnLevel]}</h2><span class="mut">${lessons.length} lessons</span></div>${S.learnLevel==="A0"?sndEntry():""}<div class="lesson-grid">${cards}</div></section>`;
}
function unitV(){
  const u=U[S.u],tabs=[...(u.notes?["notes"]:[]),"cards","listen","quiz","speak",...(u.b.length?["build"]:[]),...(u.g.length?["drill"]:[])].map(m=>`<button class="${S.m===m?"on":""}" data-a="mode:${m}">${{notes:"Study notes",cards:"Cards",listen:"Listen",quiz:"Quiz",speak:"Speak",build:"Build",drill:"Drill"}[m]}</button>`).join("");
  return `<div class="lesson-header"><div><button class="back-button" data-a="back" aria-label="Back to lessons">← Lessons</button><h1 style="margin-top:14px">${u.n}</h1><p class="mut">${u.d}</p></div></div><p class="mut">${S.m==="notes"?"1 · Learn the rules":"2 · Practice"}</p><div class="tabs mode-tabs">${tabs}</div>`+(S[S.m+"V"]?S[S.m+"V"](u):"");
}
function msPool(lv){
  const pool=[],seen=new Set();
  U.filter(u=>u.lv===lv).forEach(u=>{
    u.b.forEach(b=>{
      const f=b[0],e=b[1];
      if(f&&e){const k=norm(f);if(!seen.has(k)){seen.add(k);pool.push({f,e,n:u.n})}}
    });
    u.c.forEach(c=>{
      if(c.f&&c.e&&c.f.trim().split(/\s+/).length>=2){
        const k=norm(c.f);
        if(!seen.has(k)){seen.add(k);pool.push({f:c.f,e:c.e,n:u.n})}
      }
    });
  });
  return pool;
}
function msV(){
  const s=S.ms,pool=msPool(s.lv),total=pool.length;
  if(!pool.length)return `<h1>Make sentences</h1><div class="tabs">${["A0","A1","A2","B1"].map(l=>`<button class="${s.lv===l?"on":""}" data-a="mslv:${l}">${l}</button>`).join("")}</div><div class="card"><p>No sentences are available for this level yet.</p></div>`;
  s.i%=total;
  const c=pool[s.i];
  const levels=`<div class="tabs">${["A0","A1","A2","B1"].map(l=>`<button class="${s.lv===l?"on":""}" data-a="mslv:${l}">${l}</button>`).join("")}</div>`;
  const modes=`<div class="tabs mode-tabs">${[["write","Write sentence"],["speak","Speak sentence"],["listen","Listen sentence"]].map(([m,t])=>`<button class="${s.mode===m?"on":""}" data-a="msmode:${m}">${t}</button>`).join("")}</div>`;
  let body="";
  if(s.mode==="write"){
    body=`<p class="mut">Sentence ${s.i+1} of ${total} · ${c.n}</p><div class="card"><p class="mut">Write this sentence in French</p><div class="fr" style="font-size:24px">${esc(c.e)}</div><textarea id="msanswer" rows="3" placeholder="Type the French sentence">${esc(s.answer)}</textarea><div class="row" style="margin-top:10px"><button class="pri" data-a="mscheck">Check sentence</button><button data-a="msnext">Next</button></div>${s.score!==null?`<div class="fb"><b>${Math.round(s.score*100)}% match.</b> ${esc(s.feedback)}</div><p><b>Model:</b> ${esc(c.f)}</p><div class="row"><button data-a="msay" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button data-a="msslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>`:""}</div>`;
  }else if(s.mode==="speak"){
    body=`<p class="mut">Sentence ${s.i+1} of ${total} · ${c.n}</p><div class="card"><p class="mut">Say this sentence in French</p><div class="fr" style="font-size:24px">${esc(c.e)}</div><div class="row"><button data-a="msay" class="audio-icon audio-play" title="Listen model" aria-label="Listen model"></button><button data-a="msslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button><button class="audio-icon audio-mic pri" data-a="msmic" title="Speak" aria-label="Speak"></button></div><p class="mut" style="margin-top:12px">Speech didn’t work? Type what you said:</p><div class="row"><textarea id="msheard" rows="2" class="grow" placeholder="Type in French">${esc(s.heard)}</textarea><button data-a="mscheck">Check</button></div>${s.score!==null?`<div class="fb"><b>${Math.round(s.score*100)}% match.</b> ${esc(s.feedback)}</div><p><b>Model:</b> ${esc(c.f)}</p><button class="pri" data-a="msnext">Next sentence</button>`:""}</div>`;
  }else{
    if(!s.options)s.options=shuf([c.e,...shuf(pool.filter(x=>x.e!==c.e)).slice(0,3).map(x=>x.e)]);
    body=`<p class="mut">Listen sentence ${s.i+1} of ${total} · ${c.n}</p><div class="card"><div class="row"><button class="audio-icon audio-play pri" data-a="msay" title="Play French sentence" aria-label="Play French sentence"></button><button data-a="msslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>${s.p!==null?`<div class="fr" style="font-size:22px">${esc(c.f)}</div>`:""}</div>${s.options.map((o,k)=>`<button class="opt ${s.p===null?"":o===c.e?"good":s.p===k?"bad":""}" data-a="msans:${k}">${esc(o)}</button>`).join("")}${s.p!==null?`<div class="row" style="margin-top:12px"><button class="pri" data-a="msnext">Next sentence</button></div>`:""}`;
  }
  return `<h1>Make sentences</h1><p class="mut">Practise real sentence content at every level.</p>${levels}${modes}${body}`;
}

S.notesV=u=>{const n=u.notes; if(!n)return "";return `<section class="card study"><h2>Lesson summary</h2><p>${esc(n.summary)}</p>${n.extra.map(t=>`<p class="study-extra">${esc(t)}</p>`).join("")}<h2>Examples from this lesson</h2>${u.c.slice(0,4).map(c=>`<div class="row study-example"><div class="grow"><b>${esc(c.f)}</b><br><span class="mut">${esc(c.e)}</span>${c.p?`<br>${esc(c.p)}`:""}</div><button data-a="noteaudio:${esc(encodeURIComponent(c.f))}" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button></div>`).join("")}<button class="pri" data-a="mode:cards">Start practice →</button></section><div class="study-kicker">Reference library</div><h2>Class notes & reference tables</h2><p class="mut">Search topics, open a reference, or hide answers to test your recall.</p><input class="srch ref-search" placeholder="Search notes and tables…" aria-label="Search references">${n.references.map(r=>`<details class="card study-ref"><summary>${esc(r.title==="Introduction"?r.source.replace(/\.docx$/i,"").replace(/[_-]/g," ").replace(/\(\d+\)/g,"").replace(/Bengali/gi,"").trim():r.title)}</summary><div class="ref-tools"><button type="button" class="ref-toggle" aria-pressed="false">Recall mode</button></div>${r.items.map(b=>b.kind==="table"?`<div class="study-table"><table>${b.rows.map((row,i)=>`<tr tabindex="0">${row.map((cell,j)=>`<${i?"td":"th"} class="${i&&j>0?"ref-answer":""}">${esc(cell).replace(/\n/g,"<br>")}${i&&j===0&&cell.trim()?`<button class="audio-icon audio-play ref-play" data-a="noteaudio:${esc(encodeURIComponent(cell))}" title="Read first column using French voice" aria-label="Listen"></button>`:""}</${i?"td":"th"}>`).join("")}</tr>`).join("")}</table></div>`:b.kind==="heading"?`<h3>${esc(b.text)}</h3>`:`<p>${esc(b.text)}</p>`).join("")}</details>`).join("")}<button class="pri" data-a="mode:cards">Continue to practice →</button>`};

S.cardsV=u=>{const c=u.c[S.i];return `<p class="mut">${S.i+1} of ${u.c.length}</p><div class="card" data-a="flip" tabindex="0" style="cursor:pointer">${S.cd==="ef"?`<div class="fr" style="font-size:24px">${c.e}</div>`:`<div class="fr">${c.f}</div>`}${S.flip?(S.cd==="ef"?`<div class="fr">${c.f}</div>`:"")+`<div class="pron">${c.p||""}</div>`+(S.cd==="ef"?"":`<p>${c.e}</p>`)+(c.n?`<p class="mut">${c.n}</p>`:""):`<p class="mut">Tap to reveal</p>`}</div><div class="row"><button data-a="say" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button data-a="slow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button><button data-a="cdir">${S.cd==="ef"?"English first":"French first"}</button><span class="grow"></span><button data-a="again">Again</button><button class="pri" data-a="know">Got it</button></div>`};
S.quizV=u=>{
  if(!S.q){S.q={L:mkQ(u,30,["fe","ef"]),i:0,s:0,p:null}}
  const q=S.q;if(q.i>=q.L.length)return `<div class="card"><div class="fr">${q.s} / ${q.L.length}</div><p>${q.s>=q.L.length*.8?"Excellent work.":"Good effort. Review the cards and try again."}</p></div><button class="pri" data-a="retry">New quiz</button>`;
  const it=q.L[q.i];return `<p class="mut">Question ${q.i+1} of ${q.L.length}</p><div class="card"><div class="fr">${it.d==="fe"?it.c.f:it.c.e}</div>${it.d==="fe"?'<button data-a="say" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button>':""}</div>`+it.o.map((o,k)=>`<button class="opt ${q.p===null?"":o===it.a?"good":q.p===k?"bad":""}" data-a="ans:${k}">${o}</button>`).join("")+(q.p!==null?`<button class="pri" data-a="nextq">Next</button>`:"");
};
S.speakV=u=>{const c=u.c[S.sp%u.c.length];
  return `<div class="card"><p class="mut">Phrase ${S.sp%u.c.length+1} of ${u.c.length}. ${S.sm==="recall"?"Say it in French from memory":"Say it out loud"}</p><div class="fr">${S.sm==="recall"&&S.score===null?c.e:c.f}</div>${S.sm==="recall"&&S.score===null?"":`<div class="pron">${c.p||""}</div><p class="mut">${c.e}</p>`}<div class="row" style="margin-bottom:8px"><button data-a="smode">${S.sm==="recall"?"Mode: recall from English":"Mode: repeat after me"}</button></div><div class="row"><button data-a="say" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button data-a="slow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button><button class="audio-icon audio-mic pri" data-a="mic1" title="Speak" aria-label="Speak"></button></div></div>
  <p class="mut">Speech didn’t work? Type what you said:</p><div class="row"><textarea id="typed" rows="1" class="grow" placeholder="Type in French">${esc(S.heard)}</textarea><button data-a="check">Check</button></div>
  ${S.score!==null?`<div class="fb"><b>${Math.round(S.score*100)}% match.</b> You said: ${esc(S.heard)}</div><div class="row" style="margin-top:12px"><button class="pri" data-a="ai" ${S.busy?"disabled":""}>Ask the AI tutor</button><button data-a="nextsp">Next phrase</button></div>`:""}
  ${S.fb?`<div class="fb" id="fb">${esc(S.fb)}</div>`:""}`};
S.listenV=u=>{if(!S.ls){S.ls={L:mkQ(u,30,["fe","ff"]),i:0,s:0,p:null}}
  const q=S.ls;if(q.i>=q.L.length)return `<div class="card"><div class="fr">${q.s} / ${q.L.length}</div><p>Listening score. Replay the cards and try again to improve.</p></div><button class="pri" data-a="lretry">Try again</button>`;
  const it=q.L[q.i];return `<p class="mut">Listen, then choose the ${it.d==="fe"?"meaning":"French you heard"} (${q.i+1} of ${q.L.length})</p><div class="card"><div class="row"><button class="audio-icon audio-play pri" data-a="lsay" title="Play" aria-label="Play"></button><button data-a="lslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>${q.p!==null?`<div class="fr">${it.c.f}</div>`:""}</div>`+it.o.map((o,k)=>`<button class="opt ${q.p===null?"":o===it.a?"good":q.p===k?"bad":""}" data-a="lans:${k}">${o}</button>`).join("")+(q.p!==null?`<button class="pri" data-a="lnext">Next</button>`:"")};
function mkQ(u,n,ds){const mk=(c,d)=>{const k=d==="fe"?"e":"f",a=c[k],P=[...shuf(u.c),...shuf(ALL)].map(x=>x[k]).filter((x,i,A)=>x&&x!==a&&A.indexOf(x)===i);return{c,d,a,o:shuf([a,...P.slice(0,3)])}};return shuf(u.c.flatMap(c=>ds.map(d=>mk(c,d)))).slice(0,n)}
function bInit(u,i){const ws=u.b[i][0].split(" ").map((w,k)=>({w,k}));let p=shuf(ws);if(ws.length>2&&p.every((x,k)=>x.k===k))p=ws.slice().reverse();S.bd={i,pool:p,pick:[],r:null}}
S.buildV=u=>{if(!S.bd)bInit(u,0);const d=S.bd,[f,e]=u.b[d.i];
  return `<p class="mut">Sentence ${d.i+1} of ${u.b.length}. Tap the words in the right order.</p><div class="card"><p>${e||""}</p><div class="row" style="min-height:48px">${d.pick.map(x=>`<button class="pri" data-a="bun:${x.k}">${x.w}</button>`).join("")}</div></div><div class="row">${d.pool.map(x=>`<button data-a="bpk:${x.k}">${x.w}</button>`).join("")}</div>`+(d.r===null?`<div class="row" style="margin-top:12px"><button class="pri" data-a="bchk" ${d.pool.length?"disabled":""}>Check</button><button data-a="brst">Reset</button></div>`:`<div class="fb"><b>${d.r?"Correct!":"Not quite. Model answer:"}</b> ${f}</div><div class="row" style="margin-top:12px"><button data-a="bsay" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button class="pri" data-a="bnext">Next sentence</button></div>`)};
function dAns(u,t){const d=S.dr,[s,a,...w]=u.g[d.i%u.g.length];weak.record({fr:a,prompt:s,answer:t,skill:"Grammar",lesson:u.n,ok:norm(t)===norm(a)});d.pk=t;d.r=t.toLowerCase()===a.toLowerCase()?true:(!w.length&&norm(t)===norm(a)?"acc":false);act("learn");if(d.r){d.s++;say(s.replace("____",a).replace(/\(.*?\)/g,""))}}
S.drillV=u=>{const d=S.dr||(S.dr={i:0,s:0,r:null,o:null,pk:null}),[s,a,...w]=u.g[d.i%u.g.length];if(!d.o&&w.length)d.o=shuf([a,...w]);
  const st=d.r===null?s:s.replace("____",`<b>${a}</b>`);
  const body=w.length?d.o.map((o,k)=>`<button class="opt ${d.r===null?"":o===a?"good":d.pk===o?"bad":""}" data-a="dans:${k}">${o}</button>`).join(""):`<div class="row"><textarea id="dtyped" rows="1" class="grow" placeholder="Type the verb form">${d.r===null?"":esc(d.pk)}</textarea><button data-a="mic3" class="audio-icon audio-mic" title="Speak" aria-label="Speak"></button><button class="pri" data-a="dchk">Check</button></div>`;
  return `<p class="mut">Item ${d.i%u.g.length+1} of ${u.g.length}. Correct so far: ${d.s}</p><div class="card"><div class="fr" style="font-size:22px">${st}</div></div>`+body+(d.r===null?"":`<div class="fb"><b>${d.r===false?"Not quite. Answer: "+a:d.r==="acc"?"Correct. Mind the accents: "+a:"Correct!"}</b></div><div class="row" style="margin-top:12px"><button data-a="dsay" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button class="pri" data-a="dnext">Next</button></div>`)};
function ptV(){const p=S.pt;
  if(p.i>=p.L.length){const m=p.L.findIndex(x=>!x.ok),t=m<0?U.length-1:p.L[m].u;return `<div class="card"><div class="fr">${p.s} / ${p.L.length}</div><p>${m<0?"Great result. You can move on to the later lessons.":"Your first gap is Lesson "+(t+1)+": "+U[t].n+". Start there."}</p></div><div class="row"><button class="pri" data-a="open:${t}">Open Lesson ${t+1}</button><button data-a="ptx">Back to lessons</button></div>`}
  const it=p.L[p.i];return `<p class="mut">Placement check: ${p.i+1} of ${p.L.length}</p><div class="card"><div class="fr">${it.c.f}</div><button data-a="say" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button></div>`+it.o.map((o,k)=>`<button class="opt ${p.p===null?"":o===it.c.e?"good":p.p===k?"bad":""}" data-a="pta:${k}">${o}</button>`).join("")+(p.p!==null?`<button class="pri" data-a="ptn">Next</button>`:"")}
S.v={q:"",lv:"All",tp:"All",m:"list",i:0,flip:false,dir:"fe",qz:null,ex:null};
const speedBar=()=>`<div class="spd"><label for="spd">Voice speed</label><input id="spd" type="range" min=".4" max="1.2" step=".1" value="${S.rate}"><span id="spv">${S.rate.toFixed(1)}×</span></div>`;
function vf(){const v=S.v,q=norm(v.q);return VOC.filter(w=>(v.lv==="All"||w.lv===v.lv)&&(v.tp==="All"||(v.tp[0]==="t"?w.ty===v.tp.slice(2):w.tp===v.tp.slice(2)))&&(!q||norm(w.fr).includes(q)||norm(w.en).includes(q)))}
function vopts(){const th=[...new Set(VOC.filter(w=>w.ty==="N").map(w=>w.tp))],o=(v,t)=>`<option value="${v}" ${S.v.tp===v?"selected":""}>${t}</option>`;return o("All","All topics")+Object.entries(TY).map(([k,n])=>o("t:"+k,n)).join("")+th.map(t=>o("h:"+t,"Theme: "+t)).join("")}
function vq(L){const P=L.length>=4?L:VOC;return{L:shuf(L).slice(0,20).map(w=>({w,o:shuf([w,...shuf(P.filter(x=>x.i!==w.i&&x.en!==w.en&&x.fr!==w.fr)).slice(0,3)])})),i:0,s:0,p:null}}
function vres(){const v=S.v,L=vf(),h=`<p class="mut">${L.length} words match</p>`;if(!L.length)return h+`<p>No words found. Try another search or filter.</p>`;
  if(v.m==="list")return h+(v.ex?`<div class="fb"><b>${esc(VOC[v.ex.i].fr)}</b>\n${esc(v.ex.t)}</div>`:"")+L.slice(0,60).map(w=>`<div class="w"><div class="grow"><b>${w.fr}</b><div class="mut">${w.en} · ${w.lv} · ${TY[w.ty]}${w.p?" · "+esc(w.p):""}</div></div><button data-a="vsay:${w.i}" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button data-a="vask:${w.i}">Examples</button></div>`).join("")+(L.length>60?`<p class="mut">Showing 60 of ${L.length}. Search or filter to narrow it down.</p>`:"");
  const dl=v.dir==="fe"?"French to English":"English to French";
  if(v.m==="cards"){const w=L[v.i%L.length],[a,b]=v.dir==="fe"?[w.fr,w.en]:[w.en,w.fr];return h+`<p class="mut">Card ${v.i%L.length+1} of ${L.length}. Learned: ${L.filter(x=>K.has(x.id)).length}</p><div class="card" data-a="vflip" tabindex="0" style="cursor:pointer"><div class="fr">${a}</div>${v.flip?`<p class="pron">${b}</p><p class="mut">${w.lv} · ${TY[w.ty]}</p>`:`<p class="mut">Tap to flip</p>`}</div><div class="row"><button data-a="vsay:${w.i}" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button data-a="vdir">${dl}</button><span class="grow"></span><button data-a="vagain">Again</button><button class="pri" data-a="vknow">Got it</button></div>`}
  const q=v.qz||(v.qz=vq(L)),it=q.L[q.i];if(!it)return h+`<div class="card"><div class="fr">${q.s} / ${q.L.length}</div></div><button class="pri" data-a="vretry">New quiz</button>`;
  const[qa,ka]=v.dir==="fe"?["fr","en"]:["en","fr"];
  return h+`<button data-a="vdir">${dl}</button><p class="mut" style="margin-top:8px">Question ${q.i+1} of ${q.L.length}</p><div class="card"><div class="fr">${it.w[qa]}</div>${v.dir==="fe"||q.p!==null?`<button data-a="vsay:${it.w.i}" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button>`:""}</div>`+it.o.map((o,j)=>`<button class="opt ${q.p===null?"":o.i===it.w.i?"good":q.p===j?"bad":""}" data-a="vans:${j}">${o[ka]}</button>`).join("")+(q.p!==null?`<button class="pri" data-a="vnq">Next</button>`:"")}
function vocV(){const v=S.v;return `<h1>Vocabulary</h1><p class="mut">${VOC.length} words and forms from A0 to B1. Search in English or French.</p><input id="vq" class="srch" type="search" placeholder="Search English or French" value="${esc(v.q)}"><div class="tabs">${["All","A0","A1","A2","B1"].map(l=>`<button class="${v.lv===l?"on":""}" data-a="vlv:${l}">${l}</button>`).join("")}</div><select id="vtp" aria-label="Topic">${vopts()}</select><div class="tabs">${[["list","List"],["cards","Cards"],["quiz","Quiz"]].map(([m,t])=>`<button class="${v.m===m?"on":""}" data-a="vm:${m}">${t}</button>`).join("")}<button data-a="vtutor">Practise with tutor</button></div><div id="vres">${vres()}</div>`}
async function vAsk(i){const w=VOC[i];S.v.ex={i,t:"Thinking…"};render();try{const r=await SM(`Give 2 short French example sentences using "${w.fr}" (${w.en}) at CEFR level ${w.lv}, each followed by an English translation in parentheses. Then add one short usage tip. Plain text, at most 70 words, no markdown.`,{modelTier:"quick",cache:false});S.v.ex.t=r.text}catch(e){S.v.ex.t=errMsg(e.code||"none")}render()}
function tsPool(){let cs=[...K].filter(x=>CM.has(x)&&x[0]!=="v").map(x=>CM.get(x));if(cs.length<30)cs=cs.concat(U.slice(0,12).flatMap(u=>u.c));return [...new Map(cs.map(c=>[c.id,c])).values()]}
function tsOpts(c){return shuf([c.e,...shuf(ALL.filter(x=>x.e!==c.e)).slice(0,3).map(x=>x.e)])}
function tsStart(){const p=shuf(tsPool());S.ts={L:[...p.slice(0,5).map(c=>({t:"learn",c,o:tsOpts(c)})),...p.slice(5,10).map(c=>({t:"lis",c,o:tsOpts(c)})),...p.slice(10,15).map(c=>({t:"spk",c}))],i:0,p:null,sc:{learn:0,lis:0,spk:0},h:"",r:null,res:null}}
function tRec(s){const r={d:dn(),learn:s.sc.learn*20,lis:s.sc.lis*20,spk:s.sc.spk*20};P.tests.push(r);savep();s.res=r}
function tGrade(t){const s=S.ts,it=s.L[s.i];s.h=t;s.r=sim(t,it.c.f);const ok=s.r>=.75;s.p=ok;if(ok)s.sc.spk++;else sMiss(it.c.id);act("spk")}
function rGrade(t){const r=S.rv,c=CM.get(r.L[r.i].id);r.h=t;r.sc=sim(t,c.f);const ok=r.sc>=.8;r.p=ok;if(ok)r.s++;sGrade(c.id,ok);act("spk")}
function startReview(){let ids=dueIds(),ex=false;if(!ids.length){ids=[...K].filter(x=>CM.has(x));ex=ids.length>0}S.rv={L:shuf(ids).slice(0,20).map(id=>({id,t:Math.random()<.5?"lis":"spk"})),i:0,s:0,p:null,sc:null,h:"",ex}}
function histV(){const T=P.tests.slice(-5).reverse();return T.length?`<h2 style="margin-top:18px">Check history</h2>`+T.map(t=>`<div class="w"><div class="grow"><b>${new Date(t.d*864e5).toISOString().slice(0,10)}</b><div class="mut">Meaning ${t.learn}% · Listening ${t.lis}% · Speaking ${t.spk}%</div></div></div>`).join(""):""}
function progV(){const pg=S.pg||"home";if(pg==="review")return rvV();if(pg==="dict")return dcV();if(pg==="dlg")return dlV();if(pg==="test")return tsV();
  const t=P.log[dn()]||{learn:0,lis:0,spk:0},due=dueIds().length,st=streak(),wk=Array.from({length:7},(_,k)=>{const d=dn()-6+k;return{l:"SMTWTFS"[new Date(d*864e5).getUTCDay()],ok:goalMet(d)}}),n=wk.filter(d=>d.ok).length,lt=P.tests[P.tests.length-1];
  let adv="Take the weekly check to get your first baseline.";if(due>0)adv="Start with your review. "+due+" items are waiting.";else if(lt){const k=["learn","lis","spk"].sort((a,b)=>lt[a]-lt[b])[0];adv="Your weakest skill in the last check was "+{learn:"meaning",lis:"listening",spk:"speaking"}[k]+". Practise that one today."}
  return `<h1>Your progress</h1><p class="mut">Streak: <b>${st}</b> day${st===1?"":"s"}. Weekly milestone: <b>${n}</b> of 5 goal days${n>=5?" — reached!":"."}</p><div class="card">${[["learn","Learn"],["lis","Listen"],["spk","Speak"]].map(([k,nm])=>`<div style="margin-bottom:10px"><b>${nm}</b> ${t[k]} / ${G[k]}<div class="bar"><i style="width:${Math.min(100,t[k]/G[k]*100)}%"></i></div></div>`).join("")}<div class="row">${wk.map(d=>`<span class="dot ${d.ok?"on":""}">${d.l}</span>`).join("")}</div></div><div class="fb">${adv}</div><h2 style="margin-top:18px">Practise</h2>
  <button class="unit" data-a="pg:review"><h2>Daily review</h2><span class="mut">${due} due${due?"":" (extra practice available)"}. Hear it, then say it from memory.</span></button>
  <button class="unit" data-a="pg:dlg"><h2>Listening dialogues</h2><span class="mut">${DLG.length} short conversations with questions</span></button>
  <button class="unit" data-a="pg:dict"><h2>Dictation</h2><span class="mut">Type what you hear</span></button>
  <button class="unit" data-a="pg:test"><h2>Weekly check</h2><span class="mut">${lt?"Last check "+(dn()-lt.d)+" days ago":"15 questions on meaning, listening and speaking"}</span></button>${histV()}${fsV()}`}
function rvV(){const r=S.rv,back=`<button data-a="pgx">Back to progress</button>`;
  if(!r.L.length)return `<h1>Review</h1><div class="card"><p>Nothing is due and no cards are marked “Got it” yet. Mark cards in the lessons and they will appear here.</p></div>`+back;
  if(r.i>=r.L.length)return `<h1>Review done</h1><div class="card"><div class="fr">${r.s} / ${r.L.length}</div><p>Missed items come back in your next review.</p></div>`+back;
  const it=r.L[r.i],c=CM.get(it.id),hd=`<p class="mut">Review ${r.i+1} of ${r.L.length} · ${it.t==="lis"?"listening":"speaking"}${r.ex?" · extra practice":""}</p>`;
  if(it.t==="lis"){if(!it.o)it.o=tsOpts(c);return hd+`<div class="card"><div class="row"><button class="audio-icon audio-play pri" data-a="rsay" title="Play" aria-label="Play"></button><button data-a="rslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>${r.p!==null?`<div class="fr">${c.f}</div>`:""}</div>`+it.o.map((o,k)=>`<button class="opt ${r.p===null?"":o===c.e?"good":r.p===k?"bad":""}" data-a="rans:${k}">${o}</button>`).join("")+(r.p!==null?`<button class="pri" data-a="rnext">Next</button>`:"")}
  return hd+`<div class="card"><p class="mut">Say this in French</p><div class="fr" style="font-size:24px">${c.e}</div>${r.p!==null?`<div class="fr">${c.f}</div><p class="${r.p?"":"cor"}">${r.sc!==null?Math.round(r.sc*100)+"% match. You said: "+esc(r.h):"Answer shown"}</p>`:""}</div>`+(r.p===null?`<div class="row"><button class="audio-icon audio-mic pri" data-a="mic4" title="Speak" aria-label="Speak"></button><button data-a="rshow">Show answer</button></div><div class="row" style="margin-top:8px"><textarea id="rtyped" rows="1" class="grow" placeholder="Or type it"></textarea><button data-a="rchk">Check</button></div>`:`<div class="row"><button data-a="rsay" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button><button class="pri" data-a="rnext">Next</button></div>`)}
function dcV(){const d=S.dc||(S.dc={c:shuf(tsPool())[0],r:null,n:0,ok:0});
  return `<button data-a="pgx">Back to progress</button><h2 style="margin-top:14px">Dictation</h2><p class="mut">Listen and type what you hear. Correct: ${d.ok} of ${d.n}</p><div class="card"><div class="row"><button class="audio-icon audio-play pri" data-a="dsay2" title="Play" aria-label="Play"></button><button data-a="dslow2" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>${d.r!==null?`<div class="fr">${d.c.f}</div><p class="mut">${d.c.e}</p>`:""}</div><textarea id="dctyped" rows="2" placeholder="Type the French you hear" ${d.r!==null?"disabled":""}></textarea>`+(d.r===null?`<div class="row" style="margin-top:8px"><button class="pri" data-a="dcchk">Check</button><button data-a="dcshow">Show answer</button></div>`:`<div class="fb"><b>${d.r==="ok"?"Perfect!":d.r==="acc"?"Correct. Mind the accents or punctuation.":"Not quite."}</b></div><button class="pri" data-a="dcnext" style="margin-top:12px">Next</button>`)}
function dlV(){const d=S.dl;if(!d)return `<button data-a="pgx">Back to progress</button><h2 style="margin-top:14px">Listening dialogues</h2><p class="mut">Listen first and answer the questions. The transcript appears when you finish.</p>`+DLG.map((x,i)=>`<button class="unit" data-a="gopen:${i}"><h2>${x.t}</h2><span class="mut">${x.lv} · ${x.q.length} questions${P.dlg[x.t]!=null?" · best "+P.dlg[x.t]+"%":""}</span></button>`).join("");
  const x=DLG[d.i];if(d.q>=x.q.length)return `<button data-a="gback">Back to dialogues</button><div class="card"><div class="fr">${d.s} / ${x.q.length}</div><p><b>Transcript</b></p>${x.l.map(l=>`<p>${esc(l)}</p>`).join("")}</div><div class="row"><button data-a="gplay" class="audio-icon audio-play" title="Play again" aria-label="Play again"></button><button data-a="gslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>`;
  const q=x.q[d.q],o=d.o||(d.o=shuf(q.slice(1)));
  return `<button data-a="gback">Back to dialogues</button><h2 style="margin-top:14px">${x.t}</h2><div class="row"><button class="audio-icon audio-play pri" data-a="gplay" title="Play dialogue" aria-label="Play dialogue"></button><button data-a="gslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div><p class="mut" style="margin-top:12px">Question ${d.q+1} of ${x.q.length}</p><div class="card"><p>${q[0]}</p></div>`+o.map((t,k)=>`<button class="opt ${d.p===null?"":t===q[1]?"good":d.p===k?"bad":""}" data-a="gans:${k}">${t}</button>`).join("")+(d.p!==null?`<button class="pri" data-a="gnext">Next</button>`:"")}
function tsV(){const s=S.ts;
  if(!s)return `<button data-a="pgx">Back to progress</button><h2 style="margin-top:14px">Weekly check</h2><div class="card"><p>15 questions: 5 on meaning, 5 on listening and 5 on speaking. It uses phrases from your lessons. Take it once a week and compare your scores.</p></div><button class="pri" data-a="tstart">Start the check</button>`+histV();
  if(s.i>=15){const r=s.res,pv=P.tests[P.tests.length-2],avg=Math.round((r.learn+r.lis+r.spk)/3),low=["learn","lis","spk"].sort((a,b)=>r[a]-r[b])[0],row=(k,n)=>`<div style="margin-bottom:10px"><b>${n}</b> ${r[k]}%${pv?` (${r[k]-pv[k]>=0?"+":""}${r[k]-pv[k]} since last check)`:""}<div class="bar"><i style="width:${r[k]}%"></i></div></div>`;
    return `<h2>Weekly check results</h2><div class="card"><div class="fr">${avg}%</div>${row("learn","Meaning")}${row("lis","Listening")}${row("spk","Speaking")}</div><div class="fb">${avg>=80?"Strong result. Move on to the next lessons.":avg>=55?"Solid. Keep reviewing daily.":"Review the earlier lessons before moving on."} Your weakest area is ${{learn:"meaning",lis:"listening",spk:"speaking"}[low]}. ${low==="lis"?"Try a listening dialogue and dictation.":low==="spk"?"Use Speak mode in recall style and the daily review.":"Do the daily review and the lesson quizzes."}</div><button class="pri" data-a="pgx" style="margin-top:12px">Back to progress</button>`}
  const it=s.L[s.i],c=it.c,hd=`<p class="mut">Question ${s.i+1} of 15 · ${{learn:"meaning",lis:"listening",spk:"speaking"}[it.t]}</p>`;
  if(it.t==="spk")return hd+`<div class="card"><p class="mut">Say this in French</p><div class="fr" style="font-size:24px">${c.e}</div>${s.p!==null?`<div class="fr">${c.f}</div><p class="${s.p?"":"cor"}">${s.r!==null?Math.round(s.r*100)+"% match. You said: "+esc(s.h):"Answer shown"}</p>`:""}</div>`+(s.p===null?`<div class="row"><button class="audio-icon audio-mic pri" data-a="mic5" title="Speak" aria-label="Speak"></button><button data-a="tshow">Show answer</button></div><div class="row" style="margin-top:8px"><textarea id="ttyped" rows="1" class="grow" placeholder="Or type it"></textarea><button data-a="tchk">Check</button></div>`:`<button class="pri" data-a="tnext">Next</button>`);
  return hd+`<div class="card">${it.t==="lis"?`<div class="row"><button class="audio-icon audio-play pri" data-a="tsay" title="Play" aria-label="Play"></button><button data-a="tslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>${s.p!==null?`<div class="fr">${c.f}</div>`:""}`:`<div class="fr">${c.f}</div><button data-a="tsay" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button>`}</div>`+it.o.map((o,k)=>`<button class="opt ${s.p===null?"":o===c.e?"good":s.p===k?"bad":""}" data-a="tans:${k}">${o}</button>`).join("")+(s.p!==null?`<button class="pri" data-a="tnext">Next</button>`:"")}
function qsUnit(){return EX.units.find(unit=>unit.id===S.qs.unit)||EX.units[0]}
function qsAcceptedOk(question,text){
  const accepted=question.accepted||[question.answer];
  return accepted.some(answer=>norm(String(answer))===norm(String(text)));
}
function qsExerciseV(){
  const unit=qsUnit();
  if(!unit)return `<h1>Questions</h1><p class="mut">No A1+ exercises are available.</p>`;
  const unitTabs=EX.units.map(u=>`<button class="${S.qs.unit===u.id?"on":""}" data-a="qsunit:${u.id}">${u.number}</button>`).join("");
  const modeTabs=`<div class="tabs"><button class="${S.qs.mode==="exercise"?"on":""}" data-a="qsmode:exercise">Exercises</button><button class="${S.qs.mode==="reading"?"on":""}" data-a="qsmode:reading">Reading</button></div>`;
  if(S.qs.mode==="reading")return qsReadingV(unit,unitTabs,modeTabs);
  if(!unit.exercises.length)return `<h1>Questions</h1>${unitTabs}${modeTabs}<p>No exercises yet.</p>`;
  S.qs.i%=unit.exercises.length;
  const q=unit.exercises[S.qs.i];
  let body="";
  if(q.type==="mcq"){
    body=q.options.map((option,k)=>`<button class="opt ${S.qs.result===null?"":option===q.answer?"good":S.qs.picked===k?"bad":""}" data-a="qsans:${k}">${esc(option)}</button>`).join("");
  }else if(q.type==="true_false"){
    body=[true,false].map(value=>`<button class="opt ${S.qs.result===null?"":value===q.answer?"good":S.qs.picked===value?"bad":""}" data-a="qstf:${value}">${value?"True":"False"}</button>`).join("");
  }else if(q.type==="order"){
    const picked=S.qs.pickedWords||[];
    body=`<div class="card"><p class="mut">Tap the words in the right order.</p><div class="row">${picked.map((word,k)=>`<button class="pri" data-a="qsunpick:${k}">${esc(word)}</button>`).join("")}</div></div><div class="row">${q.words.map((word,k)=>picked.includes(word)&&q.words.slice(0,k).filter(w=>w===word).length>=picked.filter(w=>w===word).length?"":`<button data-a="qspick:${k}">${esc(word)}</button>`).join("")}</div><div class="row" style="margin-top:12px"><button data-a="qsreset">Reset</button><button class="pri" data-a="qscheckorder" ${picked.length!==q.words.length?"disabled":""}>Check</button></div>`;
  }else if(q.type==="match"){
    body=q.pairs.map((pair,k)=>`<div class="row" style="margin-bottom:8px"><b class="grow">${esc(pair.left)}</b><select data-match="${k}" aria-label="Match ${esc(pair.left)}">${["Choose…",...q.pairs.map(p=>p.right)].map(right=>`<option ${S.qs.match?.[k]===right?"selected":""}>${esc(right)}</option>`).join("")}</select></div>`).join("")+`<button class="pri" data-a="qscheckmatch">Check matches</button>`;
  }else{
    body=`${q.type==="listen"?`<div class="row"><button class="audio-icon audio-play pri" data-a="qslisten" title="Play French" aria-label="Play French"></button><button data-a="qsslows" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div>`:""}<textarea id="qsanswer" rows="2" placeholder="${q.type==="listen"?"Type what you hear":q.type==="translate"?"Type the French translation":"Type the answer"}">${esc(S.qs.answer||"")}</textarea><button class="pri" data-a="qscheck" style="margin-top:8px">Check</button>`;
  }
  let result="";
  if(S.qs.result!==null)result=`<div class="fb"><b>${S.qs.result?"Correct!":"Not quite."}</b> ${S.qs.result?"":`Answer: ${esc(q.answer)}`}</div><p class="mut">${esc(q.explanation||"")}</p><button class="pri" data-a="qsnext">Next question</button>`;
  return `<h1>Questions</h1><p class="mut">A1+ · Unit 0–9</p><div class="tabs">${unitTabs}</div>${modeTabs}<h2 style="margin-top:14px">${unit.number}. ${esc(unit.title)}</h2><p class="mut">${esc(unit.topics.join(" · "))}</p><p class="mut">Question ${S.qs.i+1} of ${unit.exercises.length}</p><div class="card"><p>${esc(q.prompt)}</p>${body}</div>${result}`;
}
function qsReadingV(unit,unitTabs,modeTabs){
  const reading=unit.readings?.[S.qs.readingIndex||0];
  if(!reading)return `<h1>Questions</h1><div class="tabs">${unitTabs}</div>${modeTabs}<p>No reading is available for this unit.</p>`;
  if(S.qs.readingResult===undefined)S.qs.readingResult=null;
  S.qs.readingAnswer=S.qs.readingAnswer||0;
  const question=reading.questions[S.qs.readingAnswer];
  let body="";
  if(question.type==="mcq"){
    body=question.options.map((option,k)=>`<button class="opt ${S.qs.readingResult===null?"":option===question.answer?"good":S.qs.readingPicked===k?"bad":""}" data-a="qsrans:${k}">${esc(option)}</button>`).join("");
  }else if(question.type==="true_false"){
    body=[true,false].map(value=>`<button class="opt ${S.qs.readingResult===null?"":value===question.answer?"good":S.qs.readingPicked===value?"bad":""}" data-a="qsrtof:${value}">${value?"True":"False"}</button>`).join("");
  }else{
    body=`<textarea id="qsreadinganswer" rows="2" placeholder="Answer from the text">${esc(S.qs.readingText||"")}</textarea><button class="pri" data-a="qsrcheck" style="margin-top:8px">Check</button>`;
  }
  let result="";
  if(S.qs.readingResult!==null)result=`<div class="fb"><b>${S.qs.readingResult?"Correct!":"Not quite."}</b> ${S.qs.readingResult?"":`Answer: ${esc(question.answer)}`}</div><button class="pri" data-a="qsrnext">Next reading question</button>`;
  return `<h1>Questions</h1><p class="mut">A1+ · Reading comprehension</p><div class="tabs">${unitTabs}</div>${modeTabs}<h2>${esc(reading.title)}</h2><div class="card"><p>${esc(reading.text)}</p></div><p class="mut">Question ${S.qs.readingAnswer+1} of ${reading.questions.length}</p><div class="card"><p>${esc(question.prompt)}</p>${body}</div>${result}`;
}
function qsReset(){
  S.qs.picked=null;S.qs.answer="";S.qs.pickedWords=[];S.qs.result=null;S.qs.match=null;
}
function chatV(){
  if(!S.sc)return `<h1>AI Tutor · Camille</h1><p class="mut">Claude only · Teaching, text and voice practice. Open inside a Claude AI-enabled Artifact and grant AI access. Microphone transcripts are not pronunciation scores.</p><p role="status">${SM?"Claude AI available":"Claude AI not connected — local lessons remain available"}</p><button data-a="aiconnect">Connect Claude AI</button><div class="tabs">${["A0","A1","A2","B1","B2"].map(l=>`<button class="${S.lvl===l?"on":""}" data-a="lvl:${l}">${l}</button>`).join("")}</div>`+SC.map(s=>`<button class="unit" data-a="sc:${esc(s)}"><h2>${s}</h2></button>`).join("");
  return `<div class="row"><button data-a="leave" ${S.busy?"disabled":""}>Change situation</button><span class="mut">${esc(S.sc)}</span></div><label><input type="checkbox" id="tutor-auto" ${S.autoSpeak!==false?"checked":""}> Read French replies aloud</label><p class="mut">Review microphone text before sending.</p><div id="log"></div><textarea id="inp" rows="2" placeholder="Reply in French, or in English if you are stuck">${esc(S.draft)}</textarea><div class="row" style="margin-top:8px"><button data-a="mic2" ${S.busy?"disabled":""} class="audio-icon audio-mic" title="Speak" aria-label="Speak"></button><span class="grow"></span><button class="pri" data-a="send" ${S.busy?"disabled":""}>Send</button></div>`;
}
function log(){const l=$("#log");if(!l)return;l.innerHTML=S.msgs.map((m,i)=>m.h?"":`<div class="msg ${m.r}">${m.t.split("\n").filter(x=>x.trim()).map(x=>`<p class="${/^correction/i.test(x)?"cor":/^\(/.test(x)?"tr":""}">${esc(x)}</p>`).join("")}${m.r==="a"?`<button data-a="sayi:${i}" class="audio-icon audio-play" title="Listen" aria-label="Listen"></button>`:""}</div>`).join("")+(S.busy&&!S.msgs.at(-1)?.t?'<p class="mut">Thinking…</p>':"")}
document.addEventListener('input',e=>{if(!e.target.matches('.ref-search'))return;const q=e.target.value.toLowerCase().trim();document.querySelectorAll('.study-ref').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(q);if(q&&!d.hidden)d.open=true;d.querySelectorAll('tr').forEach((r,i)=>r.hidden=!!q&&i>0&&!r.textContent.toLowerCase().includes(q)&&!d.querySelector('summary').textContent.toLowerCase().includes(q));});});
document.addEventListener('click',e=>{const b=e.target.closest('.ref-toggle,.ref-expand');if(!b)return;const hidden=b.closest('.study-ref').classList.toggle('ref-hidden');b.setAttribute('aria-pressed',String(hidden));b.textContent=hidden?'Study mode':'Recall mode';});
const practiceFrame=document.createElement('iframe');practiceFrame.className='practice-frame';practiceFrame.title='Saison 1 interactive exercises';practiceFrame.src="saison-practice.html";
function render(){
  app.innerHTML=speedBar()+(S.tab==="weak"?weak.view():S.tab==="adaptive"?adaptive.view():S.tab==="studio"?studio.view():(S.tab==="chat"?chatV():S.tab==="vocab"?vocV():S.tab==="sentences"?msV():S.tab==="questions"?`<div id="practice-slot"></div>`:S.tab==="prog"?progV():S.u===null?home():unitV()));
  $("#t-learn").className=S.tab==="learn"?"on":"";$("#t-chat").className=S.tab==="chat"?"on":"";$("#t-vocab").className=S.tab==="vocab"?"on":"";$("#t-sentences").className=S.tab==="sentences"?"on":"";$("#t-questions").className=S.tab==="questions"?"on":"";$("#t-prog").className=S.tab==="prog"?"on":"";
  $("#t-weak").className=S.tab==="weak"?"on":"";$("#t-adaptive").className=S.tab==="adaptive"?"on":"";$("#t-studio").className=S.tab==="studio"?"on":"";if(S.tab==="questions")document.querySelector("#practice-slot").append(practiceFrame);if(S.tab==="chat")log();setMic(micOn);
}

/* AI actions */
async function aiFeedback(){
  const c=U[S.u].c[S.sp%U[S.u].c.length];S.busy=true;S.fb="Thinking…";render();
  try{const r=await SM(`You are a kind French tutor for an absolute beginner who speaks English. Target phrase: "${c.f}" (meaning: ${c.e}). The learner said or typed: "${S.heard}". In at most 60 words: say whether it is correct, give the corrected French if needed, explain any mistake simply, and add one pronunciation tip using English-style respelling. Plain text, no markdown.`,{modelTier:"quick",cache:false});S.fb=r.text}catch(e){S.fb=errMsg(e.code||"none")}
  S.busy=false;render();
}
const OPEN={"Order at a café":["Bonjour ! Qu’est-ce que vous voulez boire ?","(Hello! What would you like to drink?)"],"Meet someone new":["Salut ! Je m’appelle Camille. Et toi, comment tu t’appelles ?","(Hi! My name is Camille. And you, what’s your name?)"],"Ask for directions":["Bonjour ! Vous êtes perdu ? Où voulez-vous aller ?","(Hello! Are you lost? Where do you want to go?)"],"Shop at a market":["Bonjour ! Qu’est-ce que je vous sers aujourd’hui ?","(Hello! What can I get you today?)"],"Talk about your family":["Parle-moi de ta famille. Tu as des frères ou des sœurs ?","(Tell me about your family. Do you have brothers or sisters?)"],"Plan a trip":["Où est-ce que tu veux voyager cette année ?","(Where do you want to travel this year?)"],"At the airport":["Bonjour ! Vous avez votre passeport et votre carte d'embarquement ?","(Hello! Do you have your passport and boarding pass?)"],"Describe how you feel":["Comment vous sentez-vous aujourd'hui ?","(How do you feel today?)"],"Describe your weekend (past tense)":["Qu’est-ce que tu as fait ce week-end ?","(What did you do this weekend?)"],"Give your opinion on a topic":["Je pense que les réseaux sociaux sont utiles. Et toi, qu’en penses-tu ?","(I think social media is useful. And you, what do you think?)"]};
function openChat(o){S.turns=[{role:"user",content:"Start the scene."}];S.msgs=[{r:"u",t:"",h:1}];if(o){const t=o.join("\n");S.turns.push({role:"assistant",content:t});S.msgs.push({r:"a",t});render();say(o[0])}else{render();send()}}
async function send(text){
  if(S.busy)return;
  if(!SM)return toast(errMsg("none"));
  if(text){S.turns.push({role:"user",content:text});S.msgs.push({r:"u",t:text})}
  const RULES=`You are Camille, a friendly Canadian French tutor. For Ask my tutor, grammar lessons, sentence correction, listening or assessment, teach the requested topic instead of role-playing; give one small exercise at a time. At A0 use extremely simple French and English explanations; B2 may use complex structures. Never claim to score pronunciation from text. For a genuine learner error use Correction: corrected French | short English reason. For teaching modes give additional concise English explanation after the first French line and its translation. Scenario: "${S.sc}".${S.vw?` Vocabulary to practise: ${S.vw}. Work these words into the conversation, ask the learner to use them, and explain any word they miss.`:""} The learner's CEFR level is ${S.lvl} and they speak English. Use only vocabulary and grammar that fit that level (A1: present tense only; A2: add past and future; B1: add imperfect, conditional and opinions). Reply in exactly this format, plain text, no markdown, at most 8 lines. Line 1: your reply in French at the learner's level (one or two short sentences) that keeps the scene going with a question. Line 2: the English translation in parentheses. If the learner's last message had mistakes, line 3 starts with "Correction:" and gives the corrected French plus a short English reason. If it was perfect, line 3 is "Bravo!". If the learner wrote in English, line 3 gives how to say it in French.`;
  const m={r:"a",t:""};S.msgs.push(m);S.busy=true;render();
  try{const r=await SM([{role:"user",content:RULES},...S.turns.slice(-12)],{cache:false,modelTier:"quick",onText:({text})=>{m.t=text;log()}});m.t=r.text;S.turns.push({role:"assistant",content:r.text});if(S.autoSpeak!==false)say(r.text.split("\n")[0]);if(text){act(S.voiceDraft?"spk":"learn");const correction=r.text.split("\n").find(x=>/^Correction:/i.test(x));if(correction){const fr=correction.replace(/^Correction:\s*/i,"").split("|")[0].trim();if(fr)adaptive.record({id:"claude:"+Date.now(),skill:S.voiceDraft?"Speaking":"Writing",lesson:S.sc,fr,answer:text,ok:false,category:"Claude tutor correction"})}S.voiceDraft=false}}
  catch(e){S.msgs.pop();toast(errMsg(e.code||"none"));if(text){S.turns.pop();S.msgs.pop();S.draft=text}}
  S.busy=false;render();
}
function check(t){const cc=U[S.u].c[S.sp%U[S.u].c.length];S.heard=t;S.score=sim(t,cc.f);weak.record({fr:cc.f,answer:t,skill:"Speaking",lesson:U[S.u].n,ok:S.score>=.8,reason:"Transcript comparison"});S.fb="";act("spk");if(S.score<.8)sMiss(cc.id);render()}
function msCheck(t){
  const c=msPool(S.ms.lv)[S.ms.i%msPool(S.ms.lv).length];
  if(!c)return;
  S.ms.answer=t;
  S.ms.heard=t;
  S.ms.score=sim(t,c.f);weak.record({fr:c.f,answer:t,skill:S.ms.mode==="write"?"Writing":"Speaking",ok:S.ms.score>=.8,lesson:"Sentences"});
  S.ms.feedback=S.ms.score>=.8?"Great sentence.":"Review the word order and accents, then try again.";
  act(S.ms.mode==="listen"?"lis":"learn");
  render();
}
function msNext(){
  const pool=msPool(S.ms.lv);
  if(pool.length)S.ms.i=(S.ms.i+1)%pool.length;
  S.ms.answer="";
  S.ms.heard="";
  S.ms.score=null;
  S.ms.feedback="";
  S.ms.p=null;
  S.ms.options=null;
}

/* events */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;const[a,v]=b.dataset.a.split(/:(.*)/s),u=S.u!==null?U[S.u]:null,c=u&&u.c[(S.m==="speak"?S.sp:S.i)%u.c.length];
  if(a==="noteaudio"){say(decodeURIComponent(v));return}
  if(a==="tab"){S.tab=v;S.u=null;if(v==="prog")S.pg="home"}
  else if(a==="qsunit"){S.qs.unit=v;S.qs.i=0;S.qs.readingIndex=0;S.qs.readingAnswer=0;S.qs.readingResult=null;S.qs.readingText="";qsReset()}
  else if(a==="qsmode"){S.qs.mode=v;S.qs.readingAnswer=0;S.qs.readingResult=null;S.qs.readingText="";qsReset()}
  else if(a==="qsans"){const unit=qsUnit(),q=unit.exercises[S.qs.i];if(S.qs.result===null){S.qs.picked=+v;S.qs.result=q.options[+v]===q.answer}}
  else if(a==="qstf"){const unit=qsUnit(),q=unit.exercises[S.qs.i];if(S.qs.result===null){S.qs.picked=v==="true";S.qs.result=S.qs.picked===q.answer}}
  else if(a==="qspick"){const unit=qsUnit(),q=unit.exercises[S.qs.i],word=q.words[+v];S.qs.pickedWords.push(word)}
  else if(a==="qsunpick"){S.qs.pickedWords.splice(+v,1)}
  else if(a==="qsreset"){S.qs.pickedWords=[];S.qs.result=null}
  else if(a==="qscheckorder"){const unit=qsUnit(),q=unit.exercises[S.qs.i];S.qs.result=S.qs.pickedWords.join(" ")===q.answer}
  else if(a==="qscheckmatch"){const unit=qsUnit(),q=unit.exercises[S.qs.i];const values=[...document.querySelectorAll("[data-match]")].map(select=>select.value);S.qs.result=q.pairs.every((pair,k)=>values[k]===q.answer[pair.left])}
  else if(a==="qslisten"){const unit=qsUnit(),q=unit.exercises[S.qs.i];say(q.audio_text)}
  else if(a==="qsslows"){const unit=qsUnit(),q=unit.exercises[S.qs.i];say(q.audio_text,.55)}
  else if(a==="qscheck"){const unit=qsUnit(),q=unit.exercises[S.qs.i],text=($("#qsanswer")||{value:S.qs.answer||""}).value.trim();S.qs.answer=text;S.qs.result=q.type==="mcq"?false:qsAcceptedOk(q,text)}
  else if(a==="qsnext"){const unit=qsUnit();S.qs.i=(S.qs.i+1)%unit.exercises.length;qsReset()}
  else if(a==="qsrans"){const unit=qsUnit(),reading=unit.readings[S.qs.readingIndex||0],q=reading.questions[S.qs.readingAnswer];if(S.qs.readingResult===null){S.qs.readingPicked=+v;S.qs.readingResult=q.options[+v]===q.answer}}
  else if(a==="qsrtof"){const unit=qsUnit(),reading=unit.readings[S.qs.readingIndex||0],q=reading.questions[S.qs.readingAnswer],value=v==="true";if(S.qs.readingResult===null){S.qs.readingPicked=value;S.qs.readingResult=value===q.answer}}
  else if(a==="qsrcheck"){const unit=qsUnit(),reading=unit.readings[S.qs.readingIndex||0],q=reading.questions[S.qs.readingAnswer],text=($("#qsreadinganswer")||{value:S.qs.readingText||""}).value.trim();S.qs.readingText=text;S.qs.readingResult=qsAcceptedOk(q,text)}
  else if(a==="qsrnext"){const unit=qsUnit(),reading=unit.readings[S.qs.readingIndex||0];S.qs.readingAnswer=(S.qs.readingAnswer+1)%reading.questions.length;S.qs.readingResult=null;S.qs.readingPicked=null;S.qs.readingText=""}
  else if(a==="learnlv"){S.learnLevel=v;S.pt=null}
  else if(a==="mslv"){S.ms.lv=v;S.ms.i=0;S.ms.answer="";S.ms.heard="";S.ms.score=null;S.ms.p=null;S.ms.options=null}
  else if(a==="msmode"){S.ms.mode=v;S.ms.i=0;S.ms.answer="";S.ms.heard="";S.ms.score=null;S.ms.p=null;S.ms.options=null}
  else if(a==="msay"){const c=msPool(S.ms.lv)[S.ms.i%msPool(S.ms.lv).length];if(c)say(c.f)}
  else if(a==="msslow"){const c=msPool(S.ms.lv)[S.ms.i%msPool(S.ms.lv).length];if(c)say(c.f,.55)}
  else if(a==="mscheck"){const t=S.ms.mode==="write"?($("#msanswer")||{value:""}).value.trim():($("#msheard")||{value:""}).value.trim();if(t)msCheck(t)}
  else if(a==="msmic"){mic(t=>msCheck(t))}
  else if(a==="msans"){const s=S.ms,pool=msPool(s.lv),c=pool[s.i%pool.length];if(s.p===null){s.p=+v;if(s.options[+v]===c.e){act("lis");s.feedback="Correct meaning."}}}
  else if(a==="msnext"){msNext();render();if(S.ms.mode==="listen"){const c=msPool(S.ms.lv)[S.ms.i%msPool(S.ms.lv).length];if(c)say(c.f)}return}
  else if(a==="open"){S.pt=null;S.ls=S.bd=S.dr=null;S.u=+v;S.m=U[S.u].notes?"notes":"cards";S.i=0;S.flip=false;S.q=null;S.sp=0;S.score=null;S.fb=""}
  else if(a==="pt"){const ix=[...new Set(Array.from({length:14},(_,k)=>1+Math.round(k*(U.length-2)/13)))],L=ix.map(k=>{const c=shuf(U[k].c)[0];return{c,u:k,ok:false,o:shuf([c.e,...shuf(ALL.filter(x=>x.e!==c.e)).slice(0,3).map(x=>x.e)])}});S.pt={L,i:0,s:0,p:null}}
  else if(a==="pta"){const p=S.pt,it=p.L[p.i];if(p.p===null){p.p=+v;if(it.o[+v]===it.c.e){p.s++;it.ok=true}}}
  else if(a==="ptn"){S.pt.i++;S.pt.p=null}
  else if(a==="ptx")S.pt=null;
  else if(a==="lvl")S.lvl=v;
  else if(a==="pg"){S.pg=v;if(v==="review"){startReview();render();const f=S.rv.L[0];if(f&&f.t==="lis")say(CM.get(f.id).f);return}if(v==="dict"){S.dc=null;render();say(S.dc.c.f);return}if(v==="dlg")S.dl=null;if(v==="test")S.ts=null}
  else if(a==="pgx"){S.pg="home";S.rv=S.dc=S.dl=S.ts=null;speechSynthesis&&speechSynthesis.cancel()}
  else if(a==="rsay"){say(CM.get(S.rv.L[S.rv.i].id).f);return}
  else if(a==="rslow"){say(CM.get(S.rv.L[S.rv.i].id).f,.55);return}
  else if(a==="rans"){const r=S.rv,it=r.L[r.i],cc=CM.get(it.id);if(r.p===null){r.p=+v;const ok=it.o[+v]===cc.e;if(ok)r.s++;sGrade(cc.id,ok);act("lis")}}
  else if(a==="rchk"){const t=$("#rtyped").value.trim();if(!t||S.rv.p!==null)return;rGrade(t)}
  else if(a==="mic4"){mic(t=>{if(S.rv&&S.rv.p===null)rGrade(t);render()});return}
  else if(a==="rshow"){const r=S.rv;if(r.p===null){r.p=false;r.sc=null;sGrade(r.L[r.i].id,false)}}
  else if(a==="rnext"){const r=S.rv;r.i++;r.p=null;r.sc=null;r.h="";render();const n=r.L[r.i];if(n&&n.t==="lis")say(CM.get(n.id).f);return}
  else if(a==="dsay2"){say(S.dc.c.f);return}
  else if(a==="dslow2"){say(S.dc.c.f,.55);return}
  else if(a==="dcchk"){const d=S.dc,t=$("#dctyped").value.trim();if(!t||d.r!==null)return;const st=x=>x.toLowerCase().replace(/[.,!?«»“”"]/g,"").replace(/’/g,"'").replace(/\s+/g," ").trim();d.n++;d.r=st(t)===st(d.c.f)?"ok":norm(t)===norm(d.c.f)?"acc":"no";if(d.r==="no")sMiss(d.c.id);else d.ok++;act("lis")}
  else if(a==="dcshow"){const d=S.dc;if(d.r===null){d.r="no";d.n++;sMiss(d.c.id)}}
  else if(a==="dcnext"){const d=S.dc;d.c=shuf(tsPool())[0];d.r=null;render();say(d.c.f);return}
  else if(a==="gopen"){S.dl={i:+v,q:0,s:0,p:null,o:null};render();playDlg(DLG[+v]);return}
  else if(a==="gplay"){playDlg(DLG[S.dl.i]);return}
  else if(a==="gslow"){playDlg(DLG[S.dl.i],1);return}
  else if(a==="gans"){const d=S.dl,q=DLG[d.i].q[d.q];if(d.p===null){d.p=+v;if(d.o[+v]===q[1])d.s++;act("lis")}}
  else if(a==="gnext"){const d=S.dl,x=DLG[d.i];d.q++;d.p=null;d.o=null;if(d.q>=x.q.length){const pc=Math.round(d.s/x.q.length*100);P.dlg[x.t]=Math.max(P.dlg[x.t]||0,pc);savep()}}
  else if(a==="gback"){S.dl=null;speechSynthesis&&speechSynthesis.cancel()}
  else if(a==="tstart"){tsStart()}
  else if(a==="tans"){const s=S.ts,it=s.L[s.i];if(s.p===null){s.p=+v;const ok=it.o[+v]===it.c.e;if(ok)s.sc[it.t]++;else sMiss(it.c.id);act(it.t==="lis"?"lis":"learn")}}
  else if(a==="tsay"){say(S.ts.L[S.ts.i].c.f);return}
  else if(a==="tslow"){say(S.ts.L[S.ts.i].c.f,.55);return}
  else if(a==="mic5"){mic(t=>{if(S.ts&&S.ts.p===null)tGrade(t);render()});return}
  else if(a==="tchk"){const t=$("#ttyped").value.trim();if(!t||S.ts.p!==null)return;tGrade(t)}
  else if(a==="tshow"){const s=S.ts;if(s.p===null){s.p=false;s.r=null;sMiss(s.L[s.i].c.id)}}
  else if(a==="tnext"){const s=S.ts;s.i++;s.p=null;s.r=null;s.h="";if(s.i>=15)tRec(s);render();const n=s.L[s.i];if(n&&n.t==="lis")say(n.c.f);return}
  else if(a==="vlv"){S.v.lv=v;S.v.i=0;S.v.qz=null}
  else if(a==="vm"){S.v.m=v;S.v.i=0;S.v.flip=false;S.v.qz=null}
  else if(a==="vsay"){say(VOC[+v].fr);return}
  else if(a==="vask"){if(!SM)return toast(errMsg("none"));vAsk(+v);return}
  else if(a==="vflip")S.v.flip=!S.v.flip;
  else if(a==="vdir"){S.v.dir=S.v.dir==="fe"?"ef":"fe";S.v.qz=null}
  else if(a==="vknow"||a==="vagain"){const L=vf(),w=L[S.v.i%L.length];if(a==="vknow"){K.add(w.id);sAdd(w.id)}else{K.delete(w.id);sMiss(w.id)}act("learn");save();S.v.i++;S.v.flip=false}
  else if(a==="vans"){const q=S.v.qz;if(q.p===null){q.p=+v;weak.record({fr:q.L[q.i].w.fr,skill:"Vocabulary",lesson:"Vocabulary quiz",ok:q.L[q.i].o[+v].i===q.L[q.i].w.i});if(q.L[q.i].o[+v].i===q.L[q.i].w.i)q.s++;act("learn")}}
  else if(a==="vnq"){S.v.qz.i++;S.v.qz.p=null}
  else if(a==="vretry")S.v.qz=null;
  else if(a==="vtutor"){const L=vf();if(!L.length)return toast("No words to practise. Change the filters.");if(!SM)return toast(errMsg("none"));const W=shuf(L).slice(0,10);S.vw=W.map(w=>w.fr+" ("+w.en+")").join(", ");if(S.v.lv!=="All")S.lvl=S.v.lv;S.tab="chat";S.sc="Vocabulary practice";S.draft="";openChat(["Bonjour ! Faisons un exercice de vocabulaire. Utilise le mot « "+W[0].fr+" » dans une phrase.","(Hello! Let’s practise vocabulary. Use the word “"+W[0].fr+"” ("+W[0].en+") in a sentence.)"]);return}
  else if(a==="lsay"){say(S.ls.L[S.ls.i].c.f);return}
  else if(a==="lslow"){say(S.ls.L[S.ls.i].c.f,.55);return}
  else if(a==="lans"){const q=S.ls;if(q.p===null){q.p=+v;const it=q.L[q.i];if(it.o[+v]===it.a)q.s++;else sMiss(it.c.id);act("lis")}}
  else if(a==="lnext"){S.ls.i++;S.ls.p=null;render();if(S.ls.i<S.ls.L.length)say(S.ls.L[S.ls.i].c.f);return}
  else if(a==="lretry"){S.ls=null;render();say(S.ls.L[0].c.f);return}
  else if(a==="bpk"||a==="bun"){const d=S.bd;if(d.r===null){const[x,y]=a==="bpk"?[d.pool,d.pick]:[d.pick,d.pool],k=x.findIndex(z=>z.k===+v);y.push(...x.splice(k,1))}}
  else if(a==="bchk"){const d=S.bd,f=u.b[d.i][0];d.r=norm(d.pick.map(x=>x.w).join(" "))===norm(f);weak.record({fr:f,answer:d.pick.map(x=>x.w).join(" "),skill:"Sentence building",lesson:u.n,ok:d.r});act("learn");if(d.r)say(f)}
  else if(a==="brst")bInit(u,S.bd.i);
  else if(a==="bsay"){say(u.b[S.bd.i][0]);return}
  else if(a==="bnext")bInit(u,(S.bd.i+1)%u.b.length);
  else if(a==="dans"){const d=S.dr;if(d.r===null)dAns(u,d.o[+v])}
  else if(a==="dchk"){const t=$("#dtyped").value.trim();if(!t||S.dr.r!==null)return;dAns(u,t)}
  else if(a==="mic3"){mic(t=>{const i=$("#dtyped");if(i&&S.dr&&S.dr.r===null){dAns(U[S.u],t);render()}});return}
  else if(a==="dsay"){const[s,a2]=u.g[S.dr.i%u.g.length];say(s.replace("____",a2).replace(/\(.*?\)/g,""));return}
  else if(a==="dnext"){S.dr.i++;S.dr.r=null;S.dr.o=null;S.dr.pk=null}
  else if(a==="back")S.u=null;
  else if(a==="mode"){S.m=v;S.q=null;S.score=null;S.fb="";S.flip=false;S.ls=S.bd=S.dr=null;if(v==="listen"){render();say(S.ls.L[0].c.f);return}}
  else if(a==="flip")S.flip=!S.flip;
  else if(a==="cdir"){S.cd=S.cd==="ef"?"fe":"ef";S.flip=false}
  else if(a==="smode"){S.sm=S.sm==="recall"?"repeat":"recall";S.score=null;S.fb="";S.heard=""}
  else if(a==="say"){say(S.pt?S.pt.L[S.pt.i].c.f:S.m==="quiz"?S.q.L[S.q.i].c.f:c.f);return}
  else if(a==="slow"){say(c.f,.55);return}
  else if(a==="know"||a==="again"){if(a==="know"){K.add(c.id);sAdd(c.id)}else{K.delete(c.id);sMiss(c.id)}act("learn");save();S.i=(S.i+1)%u.c.length;S.flip=false}
  else if(a==="ans"){if(S.q.p===null){S.q.p=+v;const it=S.q.L[S.q.i];if(it.o[+v]===it.a)S.q.s++;else sMiss(it.c.id);act("learn")}}
  else if(a==="nextq"){S.q.i++;S.q.p=null}
  else if(a==="retry")S.q=null;
  else if(a==="mic1"){mic(t=>check(t));return}
  else if(a==="check"){const t=$("#typed").value.trim();if(t)check(t);return}
  else if(a==="ai"){if(!SM)return toast(errMsg("none"));aiFeedback();return}
  else if(a==="nextsp"){S.sp++;S.score=null;S.heard="";S.fb=""}
  else if(a==="aiconnect"){connectClaude().then(ok=>toast(ok?"Claude AI connected":"Claude AI bridge unavailable. Open an AI-enabled Artifact."));return}
  else if(a==="sc"){if(S.busy)return;S.vw="";S.sc=v;S.draft="";openChat(OPEN[v]);return}
  else if(a==="leave"){if(S.busy)return;S.sc=null;S.vw="";S.voiceDraft=false;window.speechSynthesis?.cancel()}
  else if(a==="mic2"){mic(t=>{const i=$("#inp");if(i){i.value=(i.value+" "+t).trim();S.draft=i.value;S.voiceDraft=true}});return}
  else if(a==="send"){const i=$("#inp"),t=i.value.trim();if(t&&!S.busy){S.draft="";send(t)}return}
  else if(a==="sayi"){say(S.msgs[+v].t.split("\n")[0]);return}
  render();
});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="tutor-auto")S.autoSpeak=t.checked;else if(t.id==="inp")S.draft=t.value;else if(t.id==="vq"){S.v.q=t.value;S.v.i=0;S.v.qz=null;$("#vres").innerHTML=vres()}else if(t.id==="spd"){S.rate=+t.value;$("#spv").textContent=S.rate.toFixed(1)+"×"}});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="vtp"){S.v.tp=t.value;S.v.i=0;S.v.qz=null;render()}else if(t.id==="spd")say("Bonjour, je m’appelle Camille.")});
document.addEventListener("keydown",e=>{if(e.target.id==="inp"&&e.key==="Enter"&&!e.shiftKey){e.preventDefault();$('[data-a="send"]').click()}if(/^v?flip$/.test(e.target.dataset?.a)&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.target.click()}});
/* ---- progress file: link a local file (Chrome/Edge) or download/restore a backup (all browsers) ---- */
var FS={h:null,name:"",st:"none",ts:"",pend:false,t:0,quiet:false};
const FSA="showSaveFilePicker" in window&&"showOpenFilePicker" in window;
const FSTYPES=[{description:"Parlons progress",accept:{"application/json":[".json"]}}];
const fsStamp=()=>{try{return localStorage.getItem("parlons_ts")||""}catch(e){return ""}};
const fsStampNow=()=>{try{localStorage.setItem("parlons_ts",new Date().toISOString())}catch(e){}};
const hasLocal=()=>K.size>0||Object.keys(P.srs).length>0||Object.keys(P.log).length>0||P.tests.length>0;
const fsData=()=>JSON.stringify({app:"parlons",version:1,saved:fsStamp()||new Date().toISOString(),known:[...K],progress:P},null,2);
const idbOpen=()=>new Promise((res,rej)=>{const r=indexedDB.open("parlons-fs",1);r.onupgradeneeded=()=>r.result.createObjectStore("h");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function idbDo(mode,fn){try{const d=await idbOpen();return await new Promise((res,rej)=>{const t=d.transaction("h",mode),r=fn(t.objectStore("h"));t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})}catch(e){return null}}
function fsDirty(){if(FS.quiet)return;fsStampNow();if(!FS.h||FS.st!=="ready")return;FS.pend=true;clearTimeout(FS.t);FS.t=setTimeout(fsWrite,1500)}
function fsUi(){if(S.tab==="prog"&&(S.pg||"home")==="home")render()}
function fsParse(txt){
  const d=JSON.parse(txt);
  if(!d||d.app!=="parlons"||!Array.isArray(d.known)||!d.progress||typeof d.progress!=="object")throw new Error("bad file");
  const o=Object.assign({srs:{},log:{},tests:[],dlg:{}},d.progress),isO=x=>x&&typeof x==="object"&&!Array.isArray(x);
  if(!isO(o.srs))o.srs={};if(!isO(o.log))o.log={};if(!isO(o.dlg))o.dlg={};if(!Array.isArray(o.tests))o.tests=[];
  return{saved:typeof d.saved==="string"?d.saved:"",K:new Set(d.known.filter(x=>typeof x==="string")),P:o};
}
function fsApply(d){
  FS.quiet=true;K=d.K;P=d.P;save();savep();FS.quiet=false;
  try{localStorage.setItem("parlons_ts",d.saved||new Date().toISOString())}catch(e){}
  render();
}
async function fsWrite(){
  if(!FS.h)return;FS.pend=false;
  try{const w=await FS.h.createWritable();await w.write(fsData());await w.close();FS.st="ready";FS.ts=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
  catch(e){FS.st="needs"}
  fsUi();
}
async function fsSync(h,explicit){
  let txt="";
  try{txt=await(await h.getFile()).text()}catch(e){FS.h=h;FS.name=h.name;FS.st="needs";fsUi();return}
  if(txt.trim()){
    let d;
    try{d=fsParse(txt)}catch(e){toast("That file isn’t a Parlons progress file.");if(!explicit){FS.h=h;FS.name=h.name;FS.st="bad";fsUi()}return}
    if(explicit){
      if(hasLocal()&&!confirm("Replace the progress in this browser with the progress in "+h.name+"?"))return;
      fsApply(d);toast("Loaded progress from "+h.name+".");
    }else if(d.saved>fsStamp()){fsApply(d);toast("Loaded newer progress from "+h.name+".")}
  }
  if(!fsStamp())fsStampNow();
  FS.h=h;FS.name=h.name;FS.st="ready";await idbDo("readwrite",s=>s.put(h,"file"));await fsWrite();
}
async function fsNew(){
  try{
    const h=await showSaveFilePicker({suggestedName:"parlons-progress.json",types:FSTYPES});
    if(!fsStamp())fsStampNow();
    FS.h=h;FS.name=h.name;FS.st="ready";await idbDo("readwrite",s=>s.put(h,"file"));await fsWrite();toast("Saving progress to "+h.name+".");
  }catch(e){if(e.name!=="AbortError")toast("Couldn’t create the file.")}
}
async function fsOpen(){
  try{const[h]=await showOpenFilePicker({types:FSTYPES});await fsSync(h,true)}
  catch(e){if(e.name!=="AbortError")toast("Couldn’t open the file.")}
}
async function fsRe(){
  try{if(await FS.h.requestPermission({mode:"readwrite"})==="granted")await fsSync(FS.h,false);else toast("Permission was not granted.")}
  catch(e){toast("Couldn’t reconnect to the file.")}
}
async function fsOff(){clearTimeout(FS.t);FS.h=null;FS.name="";FS.st="none";FS.pend=false;await idbDo("readwrite",s=>s.delete("file"));fsUi()}
function fsDownload(){
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([fsData()],{type:"application/json"}));
  a.download="parlons-progress-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("Backup downloaded.");
}
function fsImport(){
  const i=document.createElement("input");i.type="file";i.accept=".json,application/json";
  i.onchange=async()=>{
    const f=i.files[0];if(!f)return;
    try{const d=fsParse(await f.text());if(hasLocal()&&!confirm("Replace the progress in this browser with the progress in "+f.name+"?"))return;fsApply(d);toast("Progress restored.")}
    catch(e){toast("That file isn’t a Parlons progress file.")}
  };
  i.click();
}
async function fsInit(){
  if(!FSA)return;
  const h=await idbDo("readonly",s=>s.get("file"));if(!h)return;
  FS.h=h;FS.name=h.name;
  try{if(await h.queryPermission({mode:"readwrite"})==="granted")await fsSync(h,false);else{FS.st="needs";fsUi()}}
  catch(e){FS.st="needs";fsUi()}
}
function fsV(){
  const b=(a,t,c)=>`<button${c?` class="${c}"`:""} data-fs="${a}">${t}</button>`,m=t=>`<p class="mut" style="margin-top:10px">${t}</p>`;
  let h=`<h2 style="margin-top:22px">Backup and sync</h2><div class="card">`;
  if(!FSA)h+=`<p>Keep a copy of your progress in a file. Your browser can’t save to a file automatically, so download a backup now and then and restore it if you switch device or clear your browser data.</p><div class="row">${b("dl","Download backup","pri")}${b("up","Restore from file")}</div>`;
  else if(FS.st==="ready")h+=`<p>Saving automatically to <b>${esc(FS.name)}</b>${FS.ts?` (last saved ${FS.ts})`:""}. Your progress is read from this file when you open the app.</p><div class="row">${b("open","Open another file")}${b("off","Stop using this file")}</div>${m("Backup copy:")}<div class="row">${b("dl","Download backup")}${b("up","Restore from file")}</div>`;
  else if(FS.st==="needs")h+=`<p>Your progress file <b>${esc(FS.name)}</b> is linked, but the browser needs your permission to use it again.</p><div class="row">${b("re","Reconnect","pri")}${b("off","Stop using this file")}</div>`;
  else if(FS.st==="bad")h+=`<p><b>${esc(FS.name)}</b> isn’t a Parlons progress file, so it was left untouched.</p><div class="row">${b("open","Open another file","pri")}${b("off","Stop using this file")}</div>`;
  else h+=`<p>Keep your progress in a file on your computer. It saves automatically as you practise and is read back from the file when you open the app.</p><div class="row">${b("new","Create progress file","pri")}${b("open","Open existing file")}</div>${m("Or just keep a copy:")}<div class="row">${b("dl","Download backup")}${b("up","Restore from file")}</div>`;
  return h+`</div>`;
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-fs]");if(!b)return;const a=b.dataset.fs;
  if(a==="new")fsNew();else if(a==="open")fsOpen();else if(a==="re")fsRe();else if(a==="off")fsOff();else if(a==="dl")fsDownload();else if(a==="up")fsImport();
});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&FS.pend){clearTimeout(FS.t);fsWrite()}});
/* ---- Sound chart: letter sounds, accents, vowel pairs, nasals, consonant groups, silent letters ---- */
const SND=CONTENT.soundChart.categories;
const SNDINTRO=Object.fromEntries(SND.map(category=>[category.id,category.introduction]));
const TL=SND.flatMap(category=>category.entries.map(entry=>({k:category.id,g:entry.grapheme,a:entry.spelling,w:entry.word,e:entry.translation,s:entry.note})));
const SQG=CONTENT.soundChart.practiceGroups.map(group=>({k:group.id,a:group.spellings,w:group.example}));
function sndSay(t,slow){
  if(!("speechSynthesis" in window))return toast("Audio isn’t available in this browser.");
  speechSynthesis.cancel();
  const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith("fr")),r=slow?Math.min(.55,S.rate):S.rate;
  [t.a,t.w].filter(Boolean).forEach(x=>{const u=new SpeechSynthesisUtterance(x);u.lang="fr-FR";if(v)u.voice=v;u.rate=r;speechSynthesis.speak(u)});
}
function sndEntry(){return `<button class="unit" data-sn="open"><h2>Sound chart: A to Z and letter combinations</h2><span class="mut">Tap to hear letters, accents, ou, oi, au, eu, an, en, on, ch and more</span></button>`}
function sqPick(q){
  let g;do{g=SQG[Math.floor(Math.random()*SQG.length)]}while(q.cur&&g.k===q.cur.k);
  q.cur={k:g.k,w:g.w,a:g.a[Math.floor(Math.random()*g.a.length)],opts:shuf([g.k,...shuf(SQG.filter(x=>x!==g)).slice(0,3).map(x=>x.k)])};
  q.p=null;sndSay({w:q.cur.a},false);
}
function sndQV(){
  const q=S.sn.q;
  if(!q)return `<div class="card"><p>Hear a sound, then pick its spelling. Ten rounds on the sounds learners mix up most: ou, oi, au, eu, an, on and é.</p><button class="pri" data-sn="qstart">Start</button></div>`;
  if(q.i>=q.n)return `<div class="card"><div class="fr">${q.s} / ${q.n}</div><p>${q.s>=8?"Excellent ear.":"Good effort. Go back to the chart and listen again."}</p></div><div class="row"><button class="pri" data-sn="qstart">Play again</button></div>`;
  const c=q.cur;
  return `<p class="mut">Round ${q.i+1} of ${q.n} · ${q.s} correct</p><div class="card"><p>Which spelling do you hear?</p><div class="row"><button class="audio-icon audio-play pri" data-sn="qplay" title="Listen" aria-label="Listen"></button><button data-sn="qslow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div></div>`+
    c.opts.map((o,k)=>`<button class="opt ${q.p===null?"":o===c.k?"good":q.p===k?"bad":""}" data-sn="qans:${k}">${esc(o)}</button>`).join("")+
    (q.p===null?"":`<div class="fb"><b>${c.opts[q.p]===c.k?"Correct!":"Not quite. It was “"+esc(c.k)+"”."}</b> Example: ${esc(c.w)}.</div><div class="row" style="margin-top:12px"><button class="pri" data-sn="qnext">Next</button></div>`);
}
function sndV(){
  const n=S.sn,tabs=[...SND.map(({id,label})=>[id,label]),["practice","Practice"]].map(([k,l])=>`<button class="${n.sec===k?"on":""}" data-sn="sec:${k}">${l}</button>`).join("");
  let body;
  if(n.sec==="practice")body=sndQV();
  else{
    const t=n.sel!==null&&TL[n.sel]&&TL[n.sel].k===n.sec?TL[n.sel]:null;
    body=`<p class="mut">${SNDINTRO[n.sec]}</p>`+
      (t?`<div class="card"><div class="fr" style="font-size:44px">${esc(t.g)}</div><p><b>${esc(t.w)}</b> <span class="mut">(${esc(t.e)})</span></p><p>${esc(t.s)}</p>${t.a?`<p class="mut">Plays the sound on its own, then the word.</p>`:""}<div class="row"><button class="audio-icon audio-play pri" data-sn="play" title="Listen" aria-label="Listen"></button><button data-sn="slow" class="audio-icon audio-slow" title="Play slowly" aria-label="Play slowly"></button></div></div>`:`<p class="mut">Tap any tile to hear it.</p>`)+
      `<div class="snd-grid">`+TL.map((x,i)=>x.k===n.sec?`<button class="snd ${n.sel===i?"on":""}" data-sn="t:${i}" aria-label="${esc(x.g)}, as in ${esc(x.w)}"><b>${esc(x.g)}</b><small>${esc(x.w)}</small></button>`:"").join("")+`</div>`;
  }
  return `<button data-sn="back">Back to lessons</button><h2 style="margin-top:14px">Sounds of French</h2><div class="tabs">${tabs}</div>${body}`;
}
document.addEventListener("click",e=>{
  const n=S.sn;
  if(n&&e.target.closest('[data-a^="tab:"]')){S.sn=null;return}
  const b=e.target.closest("[data-sn]");if(!b)return;
  const[a,v]=b.dataset.sn.split(":");
  if(a==="open"){S.sn={sec:"letters",sel:null,q:null};render();scrollTo(0,0);return}
  if(!n)return;
  if(a==="back"){S.sn=null;speechSynthesis&&speechSynthesis.cancel()}
  else if(a==="sec"){n.sec=v;n.sel=null}
  else if(a==="t"){n.sel=+v;sndSay(TL[+v],false)}
  else if(a==="play"){if(n.sel!==null)sndSay(TL[n.sel],false);return}
  else if(a==="slow"){if(n.sel!==null)sndSay(TL[n.sel],true);return}
  else if(a==="qstart"){n.q={i:0,s:0,n:10,p:null,cur:null};sqPick(n.q)}
  else if(a==="qplay"){sndSay({w:n.q.cur.a},false);return}
  else if(a==="qslow"){sndSay({w:n.q.cur.a},true);return}
  else if(a==="qans"){const q=n.q;if(q.p!==null)return;q.p=+v;if(q.cur.opts[q.p]===q.cur.k)q.s++;if(typeof act==="function")act("lis")}
  else if(a==="qnext"){const q=n.q;q.i++;if(q.i<q.n)sqPick(q);else q.cur=null}
  render();
  if(a==="t"){const el=document.querySelector(`[data-sn="t:${v}"]`);if(el)el.focus()}
},true);
if("speechSynthesis" in window)speechSynthesis.getVoices();
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
const weak=installWeak({esc,say,render,toast});
window.addEventListener("message",e=>{if(e.origin===location.origin&&e.source===practiceFrame.contentWindow&&e.data?.type==="parlons-weak")weak.record(e.data.item)});
const adaptive=installAdaptive({U,S,esc,say,render,norm,P,CM,VOC,weak});
CONTENT.queueWord=adaptive.queueWord;

const studio=installStudio({S,U,VOC,CONTENT,esc,say,render,act,norm,practiceFrame,toast,weak});
render();
fsInit();
}
startApp().catch(error=>{
  console.error("Unable to start Parlons",error);
  const root=document.querySelector("#app");
  if(root)root.innerHTML='<section class="card"><h1>App could not start</h1><p>Reload the page. If the problem continues, check the browser console.</p></section>';
});
