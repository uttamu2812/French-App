import {BASIC_QUESTION_STYLES,BASIC_QUESTION_STYLE_LABELS} from './basics-question-styles.js';
import {BASIC_ITEMS,BASIC_CATEGORIES,BASIC_LEGACY_ITEMS,BASIC_EVERYDAY_REPLIES,BASIC_EXPRESSION_GROUPS,basicTopic,basicNumberValue,basicExample} from './basics-data.js';
import {basicPresentForms,BASIC_SOUND_HINTS} from './basics-expansion.js';
import {COGNATE_ROWS} from './cognate-data.js';
import {createGuideRecorder} from './guided.js';

const BASIC_KEY='parlons-basic-v1';
const basicNumber=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const basicEmpty=()=>({version:2,items:{},category:BASIC_CATEGORIES[0],index:0,itemId:BASIC_ITEMS[0].id,batchSize:15});
const basicDay=86400000;
const basicBatchSizes=[5,8,10,15,20];
const basicFold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/’/g,"'");
const basicHintKey=s=>String(s||'').toLowerCase().replace(/’/g,"'").replace(/^(un|une|des|du|de la|le|la|les)\s+|^(?:de )?l'/,'').trim();
const basicCognateHints=new Map(COGNATE_ROWS.map(x=>[basicHintKey(x.fr),x.hint]));
const basicManualHints={"bonjour !":"bohn-zhoor (nasal on)","salut !":"sa-lü (silent t)","bonsoir !":"bohn-swahr","au revoir !":"oh ruh-vwahr","merci beaucoup !":"mehr-see boh-koo","s'il vous plaît.":"seel voo pleh","excusez-moi.":"ehks-kü-zay mwah","je suis ici.":"zhuh swee zee-see (liaison)","j'ai un livre.":"zhay un leevr","oui.":"wee","non.":"nohn (nasal)","ça va bien.":"sa va byan (nasal)","comment allez-vous ?":"koh-mahn ta-lay voo","je m'appelle alex.":"zhuh ma-pehl a-lehks","je ne sais pas.":"zhuh nuh seh pa","je ne comprends pas.":"zhuh nuh kohn-prahn pa","à bientôt !":"ah byan-toh","à demain !":"ah duh-man","pardon.":"par-dohn","de rien !":"duh ryan","merci":"mehr-see","être":"ehtr","avoir":"a-vwahr","aller":"a-lay","faire":"fehr","pouvoir":"poo-vwahr","vouloir":"voo-lwahr","vous":"voo","je":"zhuh","tu":"tü","nous":"noo","il":"eel","elle":"ehl","on":"ohn (nasal)","ils":"eel","elles":"ehl"};
// Convert available IPA only, keeping a clearly labelled approximate English reading aid.
// Never guess pronunciation from arbitrary spelling; connected phrases use model audio.
const basicLetters=['ah','bay','say','day','uh','ehf','zhay','ash','ee','zhee','ka','ehl','ehm','ehn','oh','pay','kü','ehr','ehs','tay','ü','vay','doo-bluh-vay','eeks','ee-grehk','zehd'];
const basicNumberHints=['zay-roh','un','duh','trwah','katr','sank','sees','seht','weet','nuf','dees','ohnz','dooz','trehz','ka-torz','kanz','sehz','dee-seht','deez-weet','deez-nuf','van'];
function basicNumberHint(n){
 if(!Number.isInteger(n)||n<0||n>100)return '';
 if(n<=20)return basicNumberHints[n];if(n===100)return 'sahn';
 if(n<70){const t=['','','van','trahnt','ka-rahnt','san-kahnt','swa-sahnt'][Math.floor(n/10)],u=n%10;return t+(u===0?'':u===1?(n===21?' tay-un':' ay-un'):'-'+basicNumberHints[u])}
 if(n<80)return 'swa-sahnt-'+(n===71?'ay-ohnz':basicNumberHints[n-60]);
 return 'katr-van'+(n===80?'':'-'+basicNumberHints[n-80]);
}
function basicIpaHint(ipa){
 if(!ipa||typeof ipa!=='string')return '';
 const map={'ɑ̃':'ahn','ɛ̃':'an','ɔ̃':'ohn','œ̃':'un','tʃ':'ch','dʒ':'j','ʃ':'sh','ʒ':'zh','ɲ':'ny','ʁ':'r','ʀ':'r','ɥ':'ü-y','j':'y','w':'w','ɡ':'g','i':'ee','y':'ü','u':'oo','e':'ay','ɛ':'eh','ə':'uh','ø':'uh','œ':'uh','o':'oh','ɔ':'o','ɑ':'ah','a':'a','ɐ':'a'};
 let s=ipa.replace(/[ˈˌ.\-\/\[\] ]/g,''),out='';
 for(let i=0;i<s.length;){const pair=s.slice(i,i+2),c=s[i];if(map[pair]){out+=map[pair];i+=2}else if(map[c]){out+=map[c];i++}else if(/[bcdfghklmnpqstvxz]/.test(c)){out+=c;i++}else return ''}
 return out;
}
export function basicPronHint(x,dictionary={}){
 if(x.hint)return x.hint;
 const fr=x.fr.toLowerCase().replace(/’/g,"'"), key=basicHintKey(fr);
 if(basicManualHints[fr])return basicManualHints[fr];
 if(x.category==='Alphabet & sounds')return /^[A-Z]$/.test(x.fr)?basicLetters[x.fr.charCodeAt(0)-65]:'';
 if(x.category==='Numbers, dates & time'&&basicTopic(x)==='0–100')return basicNumberHint(basicNumberValue(x));
 const lookup=k=>{const e=dictionary[k];return BASIC_SOUND_HINTS[k]||basicCognateHints.get(k)||e?.pron||basicIpaHint(e?.ipa)||''};
 if(fr.includes(' / ')){const parts=fr.split(' / ').map(k=>lookup(basicHintKey(k)));if(parts.every(Boolean))return parts.join(' / ')}
 return BASIC_SOUND_HINTS[fr]||lookup(key)||lookup(fr);
}
export function normalizeBasicProgress(s){
 if(!s||typeof s!=='object'||Array.isArray(s)||!s.items||typeof s.items!=='object'||Array.isArray(s.items)||(s.version!==undefined&&s.version!==2))return null;
 const db=basicEmpty();
 for(const x of BASIC_ITEMS){
  const r=s.items[x.id];if(!r||typeof r!=='object'||Array.isArray(r))continue;
  db.items[x.id]={heard:basicNumber(r.heard),confidence:['new','ready','again'].includes(r.confidence)?r.confidence:'new',checks:basicNumber(r.checks),correct:Math.min(basicNumber(r.correct),basicNumber(r.checks)),recordings:basicNumber(r.recordings),...(typeof r.lastCorrect==='boolean'&&r.checks>0?{lastCorrect:r.lastCorrect}:{}),...(r.dueAt!==undefined?{dueAt:basicNumber(r.dueAt),streak:basicNumber(r.streak),recalls:basicNumber(r.recalls)}:{})};
 }
 const oldItems=BASIC_LEGACY_ITEMS.filter(x=>x.category===s.category);
 const possibleId=s.version===2?s.itemId:oldItems[Math.min(basicNumber(s.index),Math.max(0,oldItems.length-1))]?.id;
 const item=BASIC_ITEMS.find(x=>x.id===possibleId);
 const expressionGroup=BASIC_EXPRESSION_GROUPS.find(g=>g.id===s.expressionFocus);
 if(s.version===2&&expressionGroup){db.category='Common phrases';db.expressionFocus=expressionGroup.id;db.index=Math.max(0,expressionGroup.items.indexOf(item));db.itemId=expressionGroup.items[db.index].id;db.batchSize=basicBatchSizes.includes(s.batchSize)?s.batchSize:15;return db;}
 if(s.version===2&&s.replyFocus===true&&item?.everydayReply){db.category='Common phrases';db.replyFocus=true;db.index=BASIC_EVERYDAY_REPLIES.indexOf(item);db.itemId=item.id;db.batchSize=basicBatchSizes.includes(s.batchSize)?s.batchSize:15;return db;}
 db.category=item?.category||(BASIC_CATEGORIES.includes(s.category)?s.category:db.category);
 const group=BASIC_ITEMS.filter(x=>x.category===db.category);
 db.index=item?group.indexOf(item):Math.min(basicNumber(s.index),group.length-1);
 db.itemId=group[db.index]?.id||group[0]?.id;
 db.batchSize=basicBatchSizes.includes(s.batchSize)?s.batchSize:15;
 return db;
}
export function installBasics({esc,say,stopAudio=()=>{},render,toast,isActive,micIsOn=()=>false,storage,onSave=()=>{},recorder=createGuideRecorder(),doc=globalThis.document,env=globalThis,delay=1800,dictionary={},now=()=>Date.now(),random=Math.random}){
 const cats=BASIC_CATEGORIES;
 let state=basicEmpty();try{state=normalizeBasicProgress(JSON.parse(storage?.getItem(BASIC_KEY)||'null'))||state}catch{}
 let mode='repeat',filter='all',playing='',epoch=0,timer,clip='',recEpoch=0,notice='',heard=false,answer=null,choices=[],showEnglish=true,checkedId='',revealed=false,rated=false,topic=state.expressionFocus?'Similar expressions':state.replyFocus?'Everyday replies':'',search='',expressionId=state.expressionFocus||BASIC_EXPRESSION_GROUPS[0].id;
 const needsReview=x=>state.items[x.id]?.confidence==='again'||state.items[x.id]?.lastCorrect===false;
 const due=x=>{const r=state.items[x.id];return !!r&&(needsReview(x)||r.confidence==='ready'&&(!r.dueAt||r.dueAt<=now()))};
 const catItems=()=>BASIC_ITEMS.filter(x=>x.category===state.category);
 const replyFocus=()=>state.category==='Common phrases'&&topic==='Everyday replies';
 const expressionFocus=()=>state.category==='Common phrases'&&topic==='Similar expressions';
 const expressionGroup=()=>BASIC_EXPRESSION_GROUPS.find(g=>g.id===expressionId)||BASIC_EXPRESSION_GROUPS[0];
 const expressionMember=x=>expressionFocus()?expressionGroup().members[expressionGroup().items.indexOf(x)]:null;
 const meaning=x=>expressionMember(x)?.en||x.en;
 const phrase=x=>expressionMember(x)?.fr||x.fr;
 const focusItems=()=>expressionFocus()?expressionGroup().items:replyFocus()?BASIC_EVERYDAY_REPLIES:catItems();
 const batchSize=()=>expressionFocus()?Math.max(1,pool().length):state.batchSize;
 const pool=()=>{let list=focusItems().filter(x=>(expressionFocus()||replyFocus()||!topic||basicTopic(x)===topic)&&(!search||basicFold(phrase(x)+' '+meaning(x)+' '+(expressionMember(x)?.usage||'')+' '+(x.replyMeaning||'')+' '+(x.replyAliases||'')).includes(basicFold(search)))&&(filter==='all'||(filter==='again'?needsReview(x):due(x))||answer!==null&&x.id===checkedId));if(topic==='0–100')list=list.sort((a,b)=>basicNumberValue(a)-basicNumberValue(b));return list};
 const current=()=>{const list=pool();return list[Math.max(0,Math.min(state.index,list.length-1))]};
 const stats=(items=BASIC_ITEMS)=>({total:items.length,heard:items.filter(x=>state.items[x.id]?.heard).length,ready:items.filter(x=>state.items[x.id]?.confidence==='ready').length,again:items.filter(needsReview).length,due:items.filter(due).length,checks:items.reduce((sum,x)=>sum+(state.items[x.id]?.checks||0),0),correct:items.reduce((sum,x)=>sum+(state.items[x.id]?.correct||0),0),recordings:items.reduce((sum,x)=>sum+(state.items[x.id]?.recordings||0),0),recalls:items.reduce((sum,x)=>sum+(state.items[x.id]?.recalls||0),0)});
 const save=()=>{state.itemId=current()?.id||state.itemId;if(replyFocus())state.replyFocus=true;else delete state.replyFocus;if(expressionFocus())state.expressionFocus=expressionGroup().id;else delete state.expressionFocus;try{storage?.setItem(BASIC_KEY,JSON.stringify(state));onSave()}catch{toast('Basics progress could not be saved.')}};
 const refresh=()=>{if(isActive())render()};
 const entry=x=>state.items[x.id]??={heard:0,confidence:'new',checks:0,correct:0,recordings:0};
 function release(){doc.querySelector('#basic-own')?.pause?.();if(clip){env.URL.revokeObjectURL(clip);clip=''}}
 function stop(){epoch++;clearTimeout(timer);playing='';stopAudio()}
 function leave(){stop();recEpoch++;recorder.abort();release();notice='';heard=false;answer=null;checkedId='';choices=[];revealed=false;rated=false}
 function choose(){const x=current();if(!x)return;const keys=y=>new Set([meaning(y),y.en,y.replyMeaning,y.replyAliases].filter(Boolean).flatMap(v=>v.split(/[;/]/)).map(v=>basicFold(v).replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,'').trim().replace(/\s+/g,' ')));
 const expected=keys(x);
 // Related expressions can have equivalent meanings; use unrelated intents as
 // listening distractors rather than marking a plausible synonym incorrect.
 const candidates=expressionFocus()?BASIC_EXPRESSION_GROUPS.filter(g=>g.id!==expressionGroup().id).flatMap(g=>g.items).filter(y=>!expressionGroup().items.includes(y)):focusItems();
 const options=[...new Map(candidates.filter(y=>meaning(y)!==meaning(x)&&(!(expressionFocus()||x.everydayReply)||![...keys(y)].some(k=>expected.has(k)))).map(y=>[meaning(y),y])).values()];const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};choices=shuffle([x,...shuffle(options).slice(0,2)]);}
 function select(idx){const wanted=pool()[idx]?.id;leave();const newIndex=pool().findIndex(x=>x.id===wanted);state.index=Math.max(0,Math.min(newIndex>=0?newIndex:idx,pool().length-1));choose();save();refresh()}
 function reset(){leave();state.index=0;choose();save();refresh()}
 const exampleOf=x=>basicExample(x);
 const spokenText=x=>expressionMember(x)?.fr||x.audio||(x.fr.endsWith("'")&&x.example?x.example:x.fr);
 function play(items,slow=false,examples=false,override=null,count=true){
  if(recorder.active())return toast('Stop recording first.');doc.querySelector('#basic-own')?.pause?.();stop();const token=epoch;let i=0;
  const next=()=>{if(!isActive()||epoch!==token)return;if(i>=items.length){playing='';refresh();return}const x=items[i];playing=x.id;refresh();const txt=override||(examples?exampleOf(x)?.fr:spokenText(x))||spokenText(x);say(txt.replace(/\s*\/\s*/g,', '),slow?.55:undefined,()=>{if(epoch!==token||!isActive())return;if(count){entry(x).heard++;if(mode==='listen'&&x===current()&&!examples)heard=true;save()}i++;if(i<items.length)timer=setTimeout(next,delay);else{playing='';refresh()}},()=>{if(epoch===token){playing='';notice='Audio could not play. Check the browser voice settings.';refresh()}})};next()
 }
 const btn=(a,label,attrs='')=>`<button data-basic="${a}" ${attrs}>${label}</button>`;
 const audio=(a,label,slow=false)=>btn(a,slow?'½':'',`class="audio-icon ${slow?'reading-slow':'audio-play'}" title="${esc(label)}" aria-label="${esc(label)}"`);
 // Native disclosure is a keyboard/touch-safe tooltip-style reference. Keep it
 // out of the DOM while a learner is answering a listening or speaking check.
 function questionStyles(x,placement='focus'){
  if(expressionFocus()||x?.category!=='Everyday questions')return '';
  const styles=BASIC_QUESTION_STYLES[x.id];if(!styles)return '';
  return `<details class="basic-question-styles" data-ui-section="basic-qstyles-${placement}-${x.id}"><summary title="Show three ways to ask this question"><span aria-hidden="true">ⓘ</span> 3 question styles</summary><div class="basic-question-style-panel">${placement==='list'&&showEnglish?`<p class="mut">${esc(meaning(x))}</p>`:''}${BASIC_QUESTION_STYLE_LABELS.map(([key,label])=>`<div class="basic-question-style"><div><small>${esc(label)}</small><b lang="fr-CA">${esc(styles[key])}</b></div><div class="row">${audio('qstyle:'+x.id+':'+key,'Play '+label+' — '+styles[key])}${audio('qstyle-slow:'+x.id+':'+key,'Slow '+label+' — '+styles[key],true)}</div></div>`).join('')}${styles.note?`<small class="mut basic-question-note">${esc(styles.note)}</small>`:''}</div></details>`;
 }
 const progressBar=(n,t)=>`<progress value="${n}" max="${Math.max(1,t)}"></progress>`;
 function progress(){const t=stats();return `<section class="card"><h2>Basics · shared progress</h2><p>${t.heard}/${t.total} listened · ${t.ready}/${t.total} can say (self-rated) · ${t.due} due for review</p><p class="mut">${t.correct}/${t.checks} correct listening checks · ${t.recordings} recorded practice attempts · ${t.recalls} rated recall attempts. Independent of your current study level.</p>${progressBar(t.ready,t.total)} <button data-a="tab:basic">Open Basics</button></section>`}
 function view(){
  const x=current(),items=pool(),t=stats(),ct=stats(focusItems()),size=batchSize(),idx=x?items.indexOf(x):0,start=Math.floor(idx/size)*size,batch=items.slice(start,start+size),bt=stats(batch);
  if(!choices.length&&x)choose();
  const topics=[...new Set([...(state.category==='Common phrases'?['Everyday replies','Similar expressions']:[]),...catItems().map(basicTopic)])],dialogue=mode==='dialogue',recall=mode==='recall',hidden=mode==='listen'||(recall||dialogue)&&!revealed,ex=x&&exampleOf(x),forms=x?.category==='Verbs'?basicPresentForms(x.fr):[],parts=x?.fr.split(/\s+—\s+/)||[],engParts=x?.en.split(/\s+—\s+/)||[],hint=x&&basicPronHint(x,dictionary);
  const metrics=(label,n,total)=>`<div><small>${label}</small><b>${n}/${total}</b>${progressBar(n,total)}</div>`;
  return `<section class="basic-lab"><div class="reading-heading"><div><h1>Basics</h1><p class="mut">Listen, repeat and memorize · Shared essentials for everyday French.</p></div>${btn('expressions','Similar expressions',expressionFocus()?'class="on" aria-pressed="true"':'aria-pressed="false"')}</div>
  <div class="basic-metrics card">${metrics('Listened (all Basics)',t.heard,t.total)}${metrics('Can say (self-rated)',t.ready,t.total)}<div><small>Due for review</small><b>${t.due}</b><small>${t.correct}/${t.checks} listening checks correct · ${t.recordings} recordings</small>${btn('review-all','Review due items')}</div></div>
  <details class="basic-category-picker" data-ui-section="basic-categories"><summary>Topic: ${esc(state.category)} · ${stats(catItems()).ready}/${stats(catItems()).total} can say</summary><div class="basic-cats">${cats.map((c,i)=>{const cat=stats(BASIC_ITEMS.filter(x=>x.category===c));return btn('cat:'+i,`${esc(c)} <small>${cat.ready}/${cat.total}</small>`,`class="${state.category===c?'on':''}" aria-pressed="${state.category===c}" aria-label="${esc(c)}: ${cat.ready} of ${cat.total} can say"`)}).join('')}</div></details>
  <div class="card basic-toolbar"><div class="tabs">${btn('repeat','Listen &amp; repeat',mode==='repeat'?'class="on"':'')}${btn('listen','Listening check',mode==='listen'?'class="on"':'')}${btn('recall','Speaking recall',recall?'class="on"':'')}${state.category==='Simple conversations'?btn('dialogue','Role-play',dialogue?'class="on"':''):''}</div>
  <div class="basic-controls"><label>Focus <select id="basic-topic" aria-label="Topic filter"><option value="">All topics</option>${topics.map(v=>`<option value="${esc(v)}" ${topic===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>${expressionFocus()?`<label>Expression group <select id="basic-expression-group">${BASIC_EXPRESSION_GROUPS.map(g=>`<option value="${esc(g.id)}" ${expressionId===g.id?'selected':''}>${esc(g.title)} (${g.members.length})</option>`).join('')}</select></label>`:`<label>Daily batch <select id="basic-size">${basicBatchSizes.map(v=>`<option value="${v}" ${size===v?'selected':''}>${v} entries</option>`).join('')}</select></label>` }<label>Review <select id="basic-review"><option value="all" ${filter==='all'?'selected':''}>All entries</option><option value="again" ${filter==='again'?'selected':''}>Difficult (${ct.again})</option><option value="due" ${filter==='due'?'selected':''}>Due (${ct.due})</option></select></label>${mode==='repeat'?btn('english',showEnglish?'Hide English':'Show English'):''}</div>
  <form class="basic-search" data-basic-search><input id="basic-search" aria-label="Search French or English" placeholder="${expressionFocus()?'Search this group':'Search French or English'}" value="${esc(search)}"><button type="submit">Search</button>${search?btn('clear-search','Clear','type="button"'):''}</form></div>
  ${!x?`<div class="card"><p>${search?'No matching entries.':'No entries marked for review in this category.'}</p>${btn('filter','Show all entries')}</div>`:`<section class="card basic-focus"><div class="basic-focus-top"><div><b>${esc(expressionFocus()?expressionGroup().title:replyFocus()?'Everyday replies':state.category)}</b><p class="mut">Browsing position: item ${idx+1} of ${items.length} ${expressionFocus()?' · Full group':' · Batch '+(Math.floor(idx/size)+1)+' of '+Math.ceil(items.length/size)}</p><p class="mut">${expressionFocus()?'This group':'This batch'}: ${bt.heard}/${bt.total} listened · ${bt.ready}/${bt.total} can say</p></div><div class="row">${expressionFocus()?'':btn('prev-batch','« Batch','aria-label="Previous batch" '+(start===0?'disabled':''))}${btn('prev','←','aria-label="Previous entry" '+(idx===0?'disabled':''))}${btn('next','→','aria-label="Next entry" '+(idx===items.length-1?'disabled':''))}${expressionFocus()?'':btn('next-batch','Batch »','aria-label="Next batch" '+(start+size>=items.length?'disabled':''))}</div></div>
  <div class="basic-focus-content">${mode==='repeat'? `<div><h2 lang="fr-CA">${esc(phrase(x))}</h2>${showEnglish?`<p class="basic-meaning">${esc(meaning(x))}</p>`:''}${hint?`<p class="basic-pron"><b>Sound hint (approx.):</b> ${esc(hint)} <small>· ü = rounded French u; nasal vowels are best learned by listening.</small></p>`:''}${x.audio&&x.category==='Alphabet & sounds'?'<small class="mut">Listen to the letter name, accent name or sample word.</small>':''}<div class="row">${btn('play','▶ Listen','class="pri"')}${btn('slow','▶ Slow')}${btn('stop','■ Stop',playing?'':'disabled')}</div>${btn('batch-play',(expressionFocus()?'Listen to the group (':'Listen to this batch (')+batch.length+')')}</div>${ex?`<div class="basic-example"><p lang="fr-CA">${esc(ex.fr)}</p>${showEnglish?`<p class="mut">${esc(ex.en)}</p>`:''}<div class="row">${audio('example','Play example')}${audio('example-slow','Slow example',true)}</div></div>`:''}`:
 mode==='listen'?`<div><h2>Listen. What did you hear?</h2><div class="row">${btn('play','▶ Listen','class="pri"')}${btn('slow','▶ Slow')}${btn('stop','■ Stop',playing?'':'disabled')}</div></div>`:
 `<div><small class="mut">${dialogue?'Camille asks — answer aloud':'Say this in French before revealing'}</small><h2 ${dialogue?'lang="fr-CA"':''}>${esc(dialogue?parts[0]:meaning(x))}</h2>${expressionFocus()&&!revealed?'<p class="mut">Say a suitable expression. More than one may be valid; compare with the model.</p>':''}${dialogue?`<p class="mut">${esc(engParts[0])}</p><div class="row">${btn('prompt','▶ Hear question','class="pri"')}${btn('prompt-slow','▶ Slow question')}</div>`:''}${revealed?`<div class="basic-example"><p lang="fr-CA">${esc(dialogue?parts[1]||x.fr:phrase(x))}</p>${dialogue?`<p class="mut">${esc(engParts[1]||x.en)}</p>`:hint?`<p class="basic-pron">${esc(hint)}</p>`:''}<div class="row">${btn('play','▶ Reference','class="pri"')}${btn('slow','▶ Slow')}</div></div>`:''}</div>`}</div>
  ${mode==='repeat'||mode==='recall'&&revealed||mode==='listen'&&answer!==null?questionStyles(x):''}
  ${expressionFocus()&&showEnglish&&mode==='repeat'?`<p class="mut"><b>Context:</b> ${esc(expressionGroup().note)}</p>`:''}
  ${expressionMember(x)&&showEnglish&&(mode==='repeat'||mode==='recall'&&revealed||mode==='listen'&&answer!==null)?`<p class="mut"><b>Usage:</b> ${esc(expressionMember(x).usage)}</p>`:''}
  ${!expressionFocus()&&x.replyNote&&showEnglish&&(mode==='repeat'||mode==='recall'&&revealed||mode==='listen'&&answer!==null)?`<p class="mut"><b>Usage:</b> ${esc(x.replyNote)}</p>`:''}
  ${mode==='repeat'&&forms.length?`<details class="basic-forms" data-ui-section="basic-forms"><summary>${x.fr==='falloir'?'Impersonal verb · il faut':'Present tense · compare pronouns'}</summary><div class="basic-form-grid">${forms.map((f,i)=>`<div lang="fr-CA"><b>${esc(f)}</b>${audio('form:'+i,'Play '+f)}${audio('form-slow:'+i,'Slow '+f,true)}</div>`).join('')}</div><p class="mut">For six-tense comparison and conjugation practice, open Foundations Mastery.</p><button data-a="tab:foundations">Open Foundations</button></details>`:''}
  <p role="status" class="mut">${playing?'Playing…':esc(notice)}</p>
  ${mode==='listen'?`<div class="basic-check">${heard?choices.map(y=>btn('answer:'+y.id,esc(meaning(y)),'class="opt" '+(answer!==null?'disabled':''))).join(''):'<p>Play the word first to unlock the choices.</p>'}</div>${answer!==null?`<p role="status"><strong>${answer?'Correct!':'Try again next time.'}</strong> <span lang="fr-CA">${esc(phrase(x))}</span> — ${esc(meaning(x))}</p>`:''}`:
  `<div class="basic-speaking"><div class="row">${btn('record',recorder.active()?'■ Stop recording':'🎙 Record my voice','class="pri"')}${clip?btn('delete','Delete recording'):''}${hidden?btn('reveal','Reveal French answer',' '+(recorder.active()?'disabled':'')):`${btn('again','Repeat later','aria-pressed="'+(state.items[x.id]?.confidence==='again')+'"'+(rated?' disabled':''))}${btn('ready','I can say it ✓','aria-pressed="'+(state.items[x.id]?.confidence==='ready')+'"'+(rated?' disabled':''))}${btn('next','Next entry →',idx===items.length-1?'disabled':'')}`}</div>${clip?`<audio id="basic-own" controls src="${esc(clip)}"></audio>${btn('own-slow','Play my voice slowly')}`:''}<small class="mut">${hidden?'Try speaking from memory, then reveal and compare.':'Record, listen back and compare. Rate your confidence; this is not acoustic pronunciation scoring. Next recall is scheduled after 1, 3, 7, 14 or 30 days of successful recall.'}</small></div>`}</section>
  ${mode==='repeat'?`<details class="card basic-full-list" data-ui-section="${expressionFocus()?'basic-expression-list':'basic-full-list'}" ${expressionFocus()?'open':''}><summary>${expressionFocus()?'Compare expressions &amp; play group':'Browse entries &amp; batch audio'} · ${items.length} matching</summary><div class="basic-list-head"><h2>Entries ${start+1}–${start+batch.length} of ${items.length}</h2><div class="row">${btn('all','▶ Play all')}${btn('all-slow','▶ Play all slowly')}${items.some(exampleOf)?btn('all-examples','▶ Play all examples')+btn('all-examples-slow','▶ Examples slowly'):''}${btn('stop','■ Stop',playing?'':'disabled')}</div></div><div class="basic-grid">${batch.map((y,i)=>`<div class="basic-word ${y.category==='Everyday questions'?'basic-question-row':''} ${playing===y.id?'reading-active':''}"><button class="basic-word-title" data-basic="select:${start+i}" aria-pressed="${y===x}"><b lang="fr-CA">${esc(phrase(y))}</b>${showEnglish?`<small>${esc(meaning(y))}</small>${expressionMember(y)?`<small class="mut">${esc(expressionMember(y).usage)}</small>`:''}`:''}${needsReview(y)?'<small>Needs review</small>':state.items[y.id]?.confidence==='ready'?'<small>✓ Can say</small>':''}</button><div class="reading-line-audio">${audio('item:'+(start+i),'Play '+y.fr)}${audio('item-slow:'+(start+i),'Slow '+y.fr,true)}${exampleOf(y)?audio('item-example:'+(start+i),'Play example: '+exampleOf(y).fr):''}</div>${questionStyles(y,'list')}</div>`).join('')}</div><div class="row">${expressionFocus()?'':btn('prev-batch','Previous batch',start===0?'disabled':'')+btn('next-batch','Next batch',start+size>=items.length?'disabled':'')}</div></details>`:''}`}</section>`
 }
 doc.addEventListener('change',e=>{if(!isActive())return;const {id,value}=e.target;if(id==='basic-topic'){topic=value;search='';reset()}if(id==='basic-expression-group'&&expressionFocus()&&BASIC_EXPRESSION_GROUPS.some(g=>g.id===value)){expressionId=value;search='';reset()}if(id==='basic-size'&&basicBatchSizes.includes(+value)){state.batchSize=+value;save();refresh()}if(id==='basic-review'){filter=['all','again','due'].includes(value)?value:'all';reset()}});
 doc.addEventListener('submit',e=>{if(!isActive()||!e.target.matches?.('[data-basic-search]'))return;e.preventDefault();search=doc.querySelector('#basic-search')?.value.trim()||'';reset()});
 doc.addEventListener('click',e=>{const b=e.target.closest('[data-basic]');if(!b||!isActive())return;const [a,v,key]=b.dataset.basic.split(':');const x=current();
 if(a==='expressions'){state.category='Common phrases';topic='Similar expressions';search='';filter='all';mode='repeat';reset();return}
 if(a==='cat'){state.category=cats[+v]||cats[0];topic='';search='';filter='all';if(mode==='dialogue'&&state.category!=='Simple conversations')mode='repeat';reset();return}
 if(['repeat','listen','recall','dialogue'].includes(a)){if(a==='dialogue'&&state.category!=='Simple conversations')return;leave();mode=a;choose();refresh();return}
 if(a==='review-all'){const c=cats.find(c=>BASIC_ITEMS.some(y=>y.category===c&&due(y)));if(c){state.category=c;topic='';search='';filter='due';mode='recall';reset()}else toast('No reviews due yet. Learn a new entry!');return}
 if(a==='filter'){filter=filter==='all'?'again':'all';if(!x){search='';if(!expressionFocus())topic='';filter='all'}reset();return}
 if(a==='clear-search'){search='';reset();return}
 if(a==='english'){showEnglish=!showEnglish;refresh();return}
 if(a==='stop'){stop();refresh();return}
 if(!x)return;
 const idx=pool().indexOf(x),size=batchSize(),start=Math.floor(idx/size)*size;
 if(['prev','next','select','prev-batch','next-batch'].includes(a)){select(a==='select'?+v:a==='prev-batch'?start-size:a==='next-batch'?start+size:idx+(a==='next'?1:-1));return}
 if(a==='reveal'&&['recall','dialogue'].includes(mode)&&!recorder.active()){revealed=true;refresh();return}
 if(a==='prompt'||a==='prompt-slow'){if(mode==='dialogue')play([x],a==='prompt-slow',false,x.fr.split(/\s+—\s+/)[0],false);return}
 if(a==='play'||a==='slow'||a==='example'||a==='example-slow'){if(['recall','dialogue'].includes(mode)&&!revealed)return;const response=mode==='dialogue'?x.fr.split(/\s+—\s+/)[1]:null;play([x],a==='slow'||a==='example-slow',a.startsWith('example'),response);return}
 if(a==='form'||a==='form-slow'){if(mode==='repeat'){const f=basicPresentForms(x.fr)[+v];if(f)play([x],a==='form-slow',false,f,false)}return}
 if(a==='qstyle'||a==='qstyle-slow'){
  const y=mode==='repeat'?pool().find(y=>y.id===v):x.id===v&&(mode==='recall'&&revealed||mode==='listen'&&answer!==null)?x:null;
  const f=y?.category==='Everyday questions'&&BASIC_QUESTION_STYLE_LABELS.some(([k])=>k===key)&&BASIC_QUESTION_STYLES[v]?.[key];
  if(f)play([y],a==='qstyle-slow',false,f,false);return;
 }
 if(a==='batch-play'&&mode==='repeat'){play(pool().slice(start,start+size));return}
 if(['all','all-slow','all-examples','all-examples-slow'].includes(a)&&mode==='repeat'){const examples=a.startsWith('all-examples');play(examples?pool().filter(exampleOf):pool(),a.endsWith('slow'),examples);return}
 if(['item','item-slow','item-example'].includes(a)&&mode==='repeat'){const y=pool()[+v];if(y)play([y],a==='item-slow',a==='item-example');return}
 if(a==='answer'&&mode==='listen'&&heard&&answer===null&&choices.some(y=>y.id===v)){checkedId=x.id;answer=v===x.id;const r=entry(x);r.checks++;if(answer)r.correct++;r.lastCorrect=answer;save();refresh();return}
 if((a==='again'||a==='ready')&&(mode==='repeat'||revealed&&['recall','dialogue'].includes(mode))){const r=entry(x);const previous=r.confidence;r.confidence=a;const isRecall=mode!=='repeat';if(isRecall&&rated){r.confidence=previous;return}const same=previous===a&&r.dueAt>now();if(isRecall){r.recalls=(r.recalls||0)+1;rated=true}r.streak=a==='ready'?(isRecall?(r.streak||0)+1:Math.max(1,r.streak||0)):0;if(isRecall||!same)r.dueAt=now()+(a==='ready'?[1,3,7,14,30][Math.min(4,r.streak-1)]*basicDay:0);if(filter!=='all'&&!pool().some(y=>y.id===x.id))select(0);else{save();refresh()}return}
 if(a==='record'&&mode!=='listen'){if(micIsOn())return toast('Stop the other active microphone first.');if(recorder.active()){recorder.stop();return}stop();release();const token=++recEpoch;recorder.start({state:m=>{if(token===recEpoch){notice=m;refresh()}},result:blob=>{if(token===recEpoch){clip=env.URL.createObjectURL(blob);notice='Recording ready. Compare with the model.';entry(x).recordings++;save();refresh()}},fail:m=>{if(token===recEpoch){notice=m;refresh()}}});return}
 if(a==='delete'){release();notice='';refresh();return}
 if(a==='own-slow'){stop();const audio=doc.querySelector('#basic-own');if(audio){audio.currentTime=0;audio.playbackRate=.75;audio.play().catch(()=>toast('Press play on the recording.'))}}
 });
 doc.addEventListener('play',e=>{if(isActive()&&e.target.id==='basic-own'&&playing)stop()},true);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&isActive()){leave();refresh()}});
 env.addEventListener?.('pagehide',leave);
 return {view,leave,stats,progress,hasProgress:()=>Object.values(state.items).some(x=>x.heard||x.confidence!=='new'||x.checks||x.recordings),exportData:()=>JSON.parse(JSON.stringify(state)),importData:data=>{const next=normalizeBasicProgress(data);if(!next)return false;leave();state=next;filter='all';topic=state.expressionFocus?'Similar expressions':state.replyFocus?'Everyday replies':'';expressionId=state.expressionFocus||BASIC_EXPRESSION_GROUPS[0].id;search='';mode='repeat';save();return true}};
}
