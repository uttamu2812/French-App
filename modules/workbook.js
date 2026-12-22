// Classic script shared by the hosted workbook and the self-contained Artifact.
const $ = id => document.getElementById(id);
const models = JSON.parse($('workbook-models').textContent);
const duplicates = new Set([41,42,43,44,45]);
const originalKey = 'saison-listening-v4', extraKey = 'saison-extra-v5';
function loadState(key) {
  try { const value = JSON.parse(localStorage.getItem(key)||'{}'); return value && typeof value==='object' && !Array.isArray(value) ? value : {}; } catch { return {}; }
}
let state=loadState(originalKey), extraState=loadState(extraKey);
let section='original', unit=0, moduleIndex=0, pageIndex=0, listening=false, legacy=false;
const pageSize=10;
function el(tag, txt, parent) {
  const x=document.createElement(tag);
  if(txt!==undefined && txt!=='') x.textContent=txt;
  if(parent) parent.append(x);
  return x;
}
function btn(label,parent,fn,cls='') {
  const b=el('button',label,parent); b.type='button'; b.onclick=fn;
  if(cls) b.className=cls;
  return b;
}
function speak(text,slow=false,lang='fr') {
  if(!window.speechSynthesis || !window.SpeechSynthesisUtterance) { $('workbook-notice').textContent='Audio is unavailable in this browser or embedded view.'; return; }
  if(!text) return;
  speechSynthesis.cancel();
  const s=new SpeechSynthesisUtterance(String(text));
  s.lang=lang==='en'?'en-CA':$('accent').value;
  let rate=Number($('local-speed')?.value)||.9;
  try { const slider=parent.document.getElementById('spd'); if(slider) rate=Number(slider.value)||.9; } catch {}
  s.rate=slow?Math.min(rate,.65):rate;
  const voices=speechSynthesis.getVoices();
  s.voice=voices.find(v=>v.lang.toLowerCase()===s.lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(lang))||null;
  if(!s.voice) s.lang=lang==='en'?'en-CA':$('accent').value;
  if(lang==='fr'&&$('accent').value==='fr-CA'&&s.voice&&s.voice.lang.toLowerCase()!=='fr-ca') $('workbook-notice').textContent='Canadian French voice unavailable; using another French voice.';
  s.onerror=event=>{if(!['canceled','interrupted'].includes(event.error)) $('workbook-notice').textContent='Audio could not play. Check your browser voice settings.';};
  speechSynthesis.speak(s);
}
function audioButtons(parent,text,label='Play French',lang='fr'){
  for(const slow of [false,true]){
    const name=label+(slow?' slowly':'');
    const b=btn('',parent,()=>speak(text,slow,lang),'audio-icon '+(slow?'audio-slow':'audio-play'));
    b.title=name; b.setAttribute('aria-label',name);
  }
}
function norm(val) {
  return String(val??'').normalize('NFC').toLocaleLowerCase('fr-CA').trim().replace(/[’‘ʼ]/g,"'").replace(/[‐‑–—]/g,'-').replace(/\s+/g,' ').replace(/\s+([?!.,;:])/g,'$1').replace(/[.!?]+$/,'').trim();
}
function equal(value, answer) {
  if(Array.isArray(answer)) return Array.isArray(value) && JSON.stringify(value.map(norm).sort())===JSON.stringify(answer.map(norm).sort());
  return norm(value)===norm(answer);
}
function answerText(a) { return Array.isArray(a)?a.join(', '):String(a??''); }
function nonempty(v){return Array.isArray(v)?v.length>0:!!String(v??'').trim();}
function persist() {
  try {localStorage.setItem(originalKey,JSON.stringify(state));localStorage.setItem(extraKey,JSON.stringify(extraState));}
  catch { $('workbook-notice').textContent='Browser storage is unavailable or full. Export progress before leaving.'; }
  stats();
}
function stats(){
  const isExtra=section==='extra', list=isExtra?extra:data, store=isExtra?extraState:state;
  let total=0, attempted=0, correct=0, reviewed=0, done=0;
  list.forEach((d,i)=>{
    if(isExtra&&duplicates.has(i))return;
    d.rows.forEach((r,j)=>{
      total++; const st=store[i+'-'+j]||{};
      if(nonempty(st.value)||st.revealed||st.correct!==undefined||st.self) attempted++;
      if(st.correct===true)correct++;
      if(st.self==='remembered')reviewed++;
      if(st.correct===true||st.self==='remembered')done++;
    });
  });
  $('stats').textContent=`${done}/${total} completed · ${correct} checked correct · ${reviewed} self-rated · ${attempted} attempted`;
  $('progress').max=total; $('progress').value=done;
}
function details(parent,title,body){
  if(!body)return;
  const d=el('details','',parent); el('summary',title,d); el('p',body,d);
}
function weak(item,st,kind,value,ok,reason,evidence=true){
  if(parent===window)return;
  const signature=JSON.stringify([kind,value,ok,reason]);
  if(st.lastEvidence===signature)return;
  st.lastEvidence=signature;
  let origin='*';try{if(parent.location.origin!=='null')origin=parent.location.origin;}catch{}
  parent.postMessage({type:'parlons-weak',item:{fr:answerText(item.answer)||item.prompt,prompt:item.prompt,answer:answerText(value),skill:item.skill,lesson:item.lesson,ok,reason,evidence}},origin);
}
const sectionHelp={
  0:'Arrange the words into a natural French sentence. Several word orders may work.',
  1:'Choose the present-tense form that agrees with the subject.',
  2:'Conjugate the verb in the present tense.',
  3:'Place the adjectives before or after the noun as appropriate; check gender and number.',
  4:'Select plus or moins to express the comparison.',
  5:'Build a sentence with plus / moins / aussi … que.',
  6:'Translate using le, la or les plus / moins, or meilleur where appropriate.',
  7:'Choose ce, cet, cette or ces.',
  8:'Translate using demonstrative adjectives. Use -ci or -là if the distinction is important.',
  9:'Use -ci for here and -là for there.',
  10:'Choose the adjective agreeing with the noun.',
  11:'Translate the full sentence; check adjective position and agreement.',
  12:'Translate using the correct comparative or superlative.',
  13:'Translate using demonstratives; add -ci / -là where helpful.',
  14:'Translate using passé composé with avoir. The model generally uses vous for “you”.',
  15:'Translate using passé composé with être. The model uses masculine or mixed groups; adapt gender, number and tu/vous as needed.',
  16:'Translate using imparfait, not passé composé. Adapt gender and tu/vous as needed.',
  17:'Translate using the present conditional. Use si + imparfait for hypothetical conditions.',
  18:'Translate using futur simple. The model generally uses vous for “you”.',
  46:'Translate to French, using a pronominal construction where appropriate. Other natural formulations are possible.',
  47:'Fill in the missing imparfait conjugation.',
  48:'Choose the correct imparfait form.',
  49:'Transform the verb to imparfait.',
  50:'Reorder the words to make an imparfait sentence.',
  51:'Translate using imparfait.',
  52:'Correct the sentence using the imparfait.',
  53:'Speak for 30–60 seconds. Use the sample only after trying; personalize it.',
  54:'Make each sentence negative using the appropriate expression (ne…jamais, ne…personne, ne…rien, ne…nulle part, ne…plus or ne…pas).',
  55:'Rewrite with ne…pas. Change indefinite or partitive articles to de/d’ when needed.',
  56:'Replace toujours with ne…jamais.',
  57:'Replace encore with ne…plus.',
  58:'Replace quelqu’un with ne…personne.',
  59:'Replace quelque chose with ne…rien.',
  60:'Replace quelque part with ne…nulle part.',
  61:'Fill in the verb in futur simple.',
  62:'Fill in the verb in conditionnel présent.',
  63:'Choose futur simple or conditionnel présent from the context; enter the verb form.',
  64:'Choose the best future or conditional form.',
  65:'Fill in the indicated tense (including auxiliary and participle).',
  66:'Choose passé composé or imparfait. For two blanks, separate forms with a slash.',
  67:'Choose the tense indicated by the situation.',
  68:'Choose the best verb form from the context.'
};
function extraItem(i,j){
  const r=extra[i].rows[j], m=models[i+'-'+j]||{};
  const opts=m.options||r.opts, answer=m.answer??r.a;
  const mode=m.mode||(opts?'exact':r.kind==='order'||i===46?'model':'exact');
  return {prompt:m.prompt||r.q,answer,options:opts,mode,legacyValue:m.legacyValue,kind:i===3?'order':r.kind,passage:r.passage,skill:listening?'Listening':'Extra practice',lesson:extra[i].title,english:[6,8,9,11,12,13,14,15,16,17,18,46,51].includes(i)};
}
function fullSentence(item){
  if(typeof item.answer!=='string'||item.english||item.mode==='open'||item.kind==='order')return '';
  const parts=item.answer.split(/\s*\/\s*/), gaps=item.prompt.match(/_{2,}|…+/g)||[];
  if(!gaps.length||gaps.length!==parts.length)return '';
  let i=0;
  return item.prompt.replace(/\*\*\[[^\]]+\]\*\*/g,'').replace(/^\*\([^)]*\)\*\s*/,'').replace(/\s*\([^)]*\)\s*/g,' ').replace(/_{2,}|…+/g,()=>parts[i++]).replace(/([’'])\s+/g,'$1').replace(/\s+([.!?,;:])/g,'$1').replace(/\s+/g,' ').trim();
}
function rowUI(parentNode,item,key,store,number) {
  const box=el('div','',parentNode); box.className='item workbook-row';box.dataset.workbookKey=key;
  let st=store[key]||{};
  const dict=item.dictation===true;
  el('small',`Question ${number}`,box);
  const prompt=el('p',dict?'Listen and write the French you hear.':item.prompt,box);prompt.className='workbook-prompt';
  if(dict)audioButtons(box,answerText(item.answer),'Play dictation');
  else if(!item.passage&&!item.audio)audioButtons(box,item.prompt,'Play prompt',item.english?'en':'fr');
  if(item.hint&&!dict)details(box,'Hint',item.hint);
  const control=el('div','',box); control.className='workbook-control';
  let get, set;
  if(item.options?.length){
    if(item.kind==='select'){
      const x=el('select','',control); x.setAttribute('aria-label',`Answer ${number}`);
      el('option','Choose an answer…',x).value='';
      for(const o of item.options)el('option',o,x).value=o;
      x.value=st.value||'';get=()=>x.value;set=v=>{x.value=v||'';};
    }else{
      const inputs=item.options.map(o=>{
        const l=el('label','',control),x=el('input','',l);x.type=item.kind==='check'?'checkbox':'radio';x.name='workbook-'+key;x.value=o;l.append(document.createTextNode(o));return x;
      });
      set=v=>inputs.forEach(x=>{x.checked=Array.isArray(v)?v.includes(x.value):v===x.value;});
      get=()=>item.kind==='check'?inputs.filter(x=>x.checked).map(x=>x.value):inputs.find(x=>x.checked)?.value||'';
      set(item.legacyValue?.[st.value]||st.value);
    }
  }else{
    const x=el(item.mode==='model'||item.mode==='open'?'textarea':'input','',control);
    if(x.tagName==='INPUT')x.type='text';else x.rows=2;
    x.value=st.value||'';x.placeholder=item.mode==='open'?'Optional notes or spoken answer…':'Your answer…';
    x.setAttribute('aria-label',`Answer ${number}`);x.autocomplete='off';x.spellcheck=false;x.setAttribute('autocorrect','off');x.setAttribute('autocapitalize','off');
    get=()=>x.value;set=v=>{x.value=v||'';};
    if(item.kind==='order'&&!dict){
      const words=el('div','',control);words.className='workbook-words';
      for(const part of item.prompt.replace(/[()]/g,'').split('/')){
        const word=part.trim();if(!word)continue;
        btn(word,words,()=>{x.value+=(x.value&&!/[’']$/.test(x.value)&&!/^\p{P}/u.test(word)?' ':'')+word;changed();},'dict-answer');
      }
      btn('Clear',words,()=>{x.value='';changed();});
    }
  }
  const actions=el('div','',box);actions.className='workbook-actions';
  const feedback=el('p','',box);feedback.className='feedback';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
  const solution=el('div','',box); solution.className='workbook-solution'; solution.id='solution-'+key; solution.hidden=true;
  const hasAnswer=nonempty(item.answer);
  const checkButton=btn(item.mode==='open'?'Save notes':'Check answer',actions,check,'workbook-check');
  const revealButton=btn(item.mode==='open'?'Example & guidance':'Solution',actions,reveal,'workbook-reveal');
  revealButton.setAttribute('aria-controls',solution.id);
  const retryButton=btn('Retry',actions,()=>{
    set(item.kind==='check'?[]:'');
    st={};store[key]=st;refresh();persist();
    control.querySelector('input,textarea,select')?.focus();
  });
  function changed(){
    const value=get();if(JSON.stringify(value)===JSON.stringify(st.value))return;
    // Preserve explicit revelation until Retry, so revealed answers cannot be scored as recall.
    st={...st,value,correct:undefined,self:undefined,checkedValue:undefined,feedback:undefined};
    store[key]=st;refresh();persist();
  }
  control.addEventListener('input',changed);control.addEventListener('change',changed);
  function check(){
    const value=get();
    if(!nonempty(value)){feedback.textContent='Enter an answer first.';return;}
    if(st.revealed){st.value=value;store[key]=st;persist();feedback.textContent='Solution already shown. Use Retry for a new scored attempt.';return;}
    if(st.checkedValue===JSON.stringify(value)||st.correct===true&&JSON.stringify(st.value)===JSON.stringify(value)){return;}
    st={...st,value,checkedValue:JSON.stringify(value)};
    if(item.mode==='open'||!hasAnswer){st.feedback='Saved for self-review. Compare with the example and rate yourself.';}
    else if(equal(value,item.answer)){
      st.correct=true;st.feedback='✓ Correct — matches the model.';weak(item,st,'check',value,true,'Checked answer');
    }else if(item.mode==='exact'){
      st.correct=false;st.feedback='Not correct yet. Try again or select Solution.';weak(item,st,'check',value,false,'Checked answer');
    }else{
      st.feedback='Different from the model. It may still be valid; compare and self-rate.';
    }
    store[key]=st;refresh();persist();
  }
  function reveal(){
    if(st.revealed||st.correct===true){solution.hidden=!solution.hidden;revealButton.setAttribute('aria-expanded',String(!solution.hidden));return;}
    st={...st,value:get(),revealed:true};
    if(!st.correct)weak(item,st,'reveal',st.value,false,'Solution revealed',false);
    store[key]=st;refresh();persist();
  }
  function rate(remembered){
    st.self=remembered?'remembered':'needs-review';
    if(!st.correct)weak(item,st,'self',st.value,remembered,remembered?'Self-rated remembered':'Self-rated for revision',false);
    store[key]=st;refresh();persist();
  }
  function refresh(){
    feedback.textContent=st.feedback||(st.correct===true?'✓ Correct — matches the model.':st.correct===false?'Not correct yet. Try again or select Solution.':'');
    feedback.className='feedback '+(st.correct===true?'ok':st.correct===false?'bad':'');
    solution.replaceChildren(); solution.hidden=!(st.revealed||st.correct===true);
    revealButton.setAttribute('aria-expanded',String(!solution.hidden));
    if(!solution.hidden){
      el('strong',item.mode==='open'?'Sample response':item.mode==='model'?'Model answer':'Expected answer',solution);
      if(hasAnswer){
        const a=el('p',answerText(item.answer),solution);a.className='workbook-answer';a.lang='fr';
        audioButtons(solution,answerText(item.answer),'Play solution');
        const completed=fullSentence(item);
        if(completed&&completed!==item.answer){
          el('p',completed,solution).className='workbook-completed';
          audioButtons(solution,completed,'Play completed sentence');
        }
      }else el('p','No reliable fixed answer is available for this prompt. Explain your answer in French and compare with the instructions.',solution);
      if(item.explanation)el('p',item.explanation,solution);
      if(item.mode!=='exact')el('p','Other correct phrasings, pronouns and gender forms may be possible.',solution).className='muted';
      if(item.mode!=='exact'||!hasAnswer){
        const rating=el('div','',solution);rating.className='workbook-actions';
        const good=btn('I remembered',rating,()=>rate(true));
        const bad=btn('Practise again',rating,()=>rate(false));
        good.setAttribute('aria-pressed',String(st.self==='remembered'));bad.setAttribute('aria-pressed',String(st.self==='needs-review'));
        if(st.self)el('small',st.self==='remembered'?'Self-rated as remembered.':'Marked for revision.',solution);
      }
      if(st.revealed&&!st.correct)el('small','Revealed answer — not counted as a correct recall.',solution);
    }
    retryButton.disabled=!nonempty(st.value)&&!st.revealed&&st.correct===undefined&&!st.self;
  }
  refresh();
  return check;
}
function navButton(label,selected,fn){
  const b=btn(label,$('nav'),fn,selected?'active':'');
  b.setAttribute('aria-pressed',String(selected));return b;
}
function render(){
  if(window.speechSynthesis)speechSynthesis.cancel();
  $('nav').replaceChildren();$('content').replaceChildren();
  navButton('Saison activities',section==='original',()=>{section='original';render();});
  navButton('Extra practice',section==='extra',()=>{section='extra';render();});
  const controls=el('div','',$('nav'));controls.className='workbook-nav-controls';
  if(section==='original'){
    const sel=el('select','',controls);sel.setAttribute('aria-label','Saison unit');
    units.forEach((u,i)=>{el('option',`Unité ${i} · ${u}`,sel).value=i;});
    sel.value=unit;sel.onchange=()=>{unit=+sel.value;render();};
    $('heading').textContent=units[unit];
    data.forEach((d,i)=>{
      if(d.u!==unit)return;
      const card=el('article','',$('content'));el('small',`Page ${d.p} · Activity ${d.n}`,card);
      el('h3',i===3?'Écoutez et écrivez les nombres en lettres.':d.title,card);
      if(d.bank)el('p',d.bank,card).className='word-bank';
      if(d.example)el('p','Exemple : '+d.example,card);
      details(card,'English instructions & hint',i===3?'Listen to each number and write it in French.': [d.english,d.hint,i===8?'Use first-person singular possessive adjectives (mon, ma, mes).':''].filter(Boolean).join(' '));
      if(d.audio)audioButtons(card,d.audio,'Play dialogue');
      const checks=d.rows.map((r,j)=>rowUI(card,{prompt:r.q,answer:r.a,options:r.opts,mode:i===4?'model':'exact',kind:d.kind,dictation:i===3,audio:d.audio,hint:r.hint,explanation:r.explanation,skill:i===3||d.audio?'Listening':'Workbook',lesson:`Page ${d.p} Activity ${d.n}`},i+'-'+j,state,j+1));
      btn('Check activity',card,()=>checks.forEach(f=>f()),'primary');
    });
  }else{
    const sel=el('select','',controls);sel.setAttribute('aria-label','Extra practice section');
    extra.forEach((d,i)=>{if(legacy||!duplicates.has(i))el('option',`${i+1}. ${d.title} (${d.rows.length})${duplicates.has(i)?' · Earlier duplicate':''}`,sel).value=i;});
    sel.value=moduleIndex; sel.onchange=()=>{moduleIndex=+sel.value;pageIndex=0;listening=false;render();};
    const legacyButton=btn(legacy?'Hide earlier duplicate sections':'Show earlier duplicate sections',controls,()=>{legacy=!legacy;if(!legacy&&duplicates.has(moduleIndex))moduleIndex-=5;pageIndex=0;render();});
    legacyButton.setAttribute('aria-pressed',String(legacy));
    const s=extra[moduleIndex];$('heading').textContent=s.title;
    const top=el('article','',$('content'));el('p',sectionHelp[moduleIndex]||'Read or listen to the passage, then answer the questions.',top);
    if(duplicates.has(moduleIndex))el('p','Earlier duplicate kept for your original progress. Excluded from the main total.',top).className='muted';
    const passage=s.rows[0].passage;
    // Listening-to-answer mode is useful only for full French translations and word ordering.
    const dictationEligible=s.rows.every((r,j)=>{const it=extraItem(moduleIndex,j);return it.mode==='model'&&!it.options&&!r.passage&&(it.english||r.kind==='order');});
    if(passage||dictationEligible)btn(listening?'Switch to reading / writing':'Switch to listening',top,()=>{listening=!listening;render();});
    if(passage){
      const p=el('article','',$('content'));el('h3',listening?'Listening passage':'Reading passage',p);audioButtons(p,passage,'Play passage');
      if(!listening)el('p',passage,p).className='workbook-passage';
    }
    const count=s.rows.length, first=pageIndex*pageSize, end=Math.min(count,first+pageSize);
    function pagination(p){
      const bar=el('div','',p);bar.className='workbook-pagination';
      btn('Previous',bar,()=>{pageIndex--;render();}).disabled=pageIndex===0;
      el('span',`${first+1}–${end} of ${count}`,bar);
      btn('Next',bar,()=>{pageIndex++;render();}).disabled=end>=count;
    }
    pagination(top);
    const card=el('article','',$('content'));
    for(let j=first;j<end;j++){
      const item=extraItem(moduleIndex,j);item.dictation=listening&&dictationEligible;
      rowUI(card,item,moduleIndex+'-'+j,extraState,j+1);
    }
    pagination(card);
  }
  stats();
}
function exportAnswers(){
  const a=el('a','');const url=URL.createObjectURL(new Blob([JSON.stringify({version:2,original:state,extra:extraState},null,2)],{type:'application/json'}));
  a.href=url;a.download='saison-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function importMap(source, list, dest) {
  if(!source||typeof source!=='object'||Array.isArray(source))throw Error('Invalid progress format.');
  const result={...dest};
  for(const [key,value] of Object.entries(source)){
    if(!/^\d+-\d+$/.test(key)||!value||typeof value!=='object')continue;
    const [i,j]=key.split('-').map(Number);if(!list[i]?.rows[j])continue;
    const v=value.value;
    if(v!==undefined&&typeof v!=='string'&&!(Array.isArray(v)&&v.every(x=>typeof x==='string')))continue;
    const st={value:v,correct:typeof value.correct==='boolean'?value.correct:undefined,revealed:value.revealed===true,self:['remembered','needs-review'].includes(value.self)?value.self:undefined,checkedValue:typeof value.checkedValue==='string'?value.checkedValue:undefined,lastEvidence:typeof value.lastEvidence==='string'?value.lastEvidence:undefined};
    result[key]=st;
  }
  return result;
}
$('workbook-stop').onclick=()=>window.speechSynthesis?.cancel();
$('workbook-export').onclick=exportAnswers;
$('workbook-import').onclick=()=>$('workbook-file').click();
$('workbook-file').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{
    const value=JSON.parse(await file.text());
    if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid progress file.');
    const nextOriginal=importMap(value.version===2?value.original:value,data,state);
    const nextExtra=value.version===2?importMap(value.extra,extra,extraState):extraState;
    state=nextOriginal;extraState=nextExtra;persist();render();$('workbook-notice').textContent='Progress imported; other saved answers were kept.';
  }catch{$('workbook-notice').textContent='Could not import this progress file.';}
  e.target.value='';
};
if(parent!==window && typeof MutationObserver!=='undefined'){
  try{
    const source=parent.document.documentElement;
    const sync=()=>{for(const name of ['theme','font']){if(source.dataset[name])document.documentElement.dataset[name]=source.dataset[name];else delete document.documentElement.dataset[name];}};
    sync();new MutationObserver(sync).observe(source,{attributes:true,attributeFilter:['data-theme','data-font']});
  }catch{/* Sandboxed hosts can use device appearance. */}
}
if(parent===window){
  const label=el('label','Voice speed ',document.querySelector('.toolbar'));
  const slider=el('input','',label);slider.type='range';slider.id='local-speed';slider.min='.4';slider.max='1.2';slider.step='.1';slider.value='.9';
}
render();
