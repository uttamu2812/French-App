// Device-local voice selection and optional screen wake lock for reference audio.
// The Web Speech API does not expose a reliable gender field. Recognize some
// common French synthetic voice names only as a preference, not an assertion.
const qaVoiceKey=v=>String(v.voiceURI||v.name+'|'+v.lang);
const qaVoiceName=v=>String(v.name||'French voice');
const qaVoiceGender=v=>{
 const name=qaVoiceName(v).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 if(/\b(?:amelie|amélie|julie|chantal|audrey|virginie|marie|celine|sylvie|louise|denise|emilie|eveline|female|feminine)\b/.test(name))return 'female';
 if(/\b(?:thomas|nicolas|daniel|antoine|paul|jean|henri|guillaume|remy|male|masculine)\b/.test(name))return 'male';
 return '';
};
export function questionFrenchVoices(voices=[]){
 const found=new Set();
 return Array.from(voices||[]).filter(v=>v&&/^fr(?:[-_]|$)/i.test(v.lang||'')&&!found.has(qaVoiceKey(v))&&found.add(qaVoiceKey(v))).sort((a,b)=>Number(String(b.lang).toLowerCase().replace('_','-')==='fr-ca')-Number(String(a.lang).toLowerCase().replace('_','-')==='fr-ca'));
}
export function questionSpeakerVoices(voices=[],prefs={}){
 const list=questionFrenchVoices(voices),canadian=v=>String(v.lang).toLowerCase().replace('_','-')==='fr-ca';
 const preferred=(group,gender)=>group.find(v=>qaVoiceGender(v)===gender)||group[0]||null;
 const get=k=>k&&k!=='auto'?list.find(v=>qaVoiceKey(v)===k)||null:null;
 const explicitQ=get(prefs.question),explicitA=get(prefs.answer);
 const pick=(gender,exclude)=>{const alternatives=list.filter(v=>v!==exclude);const ca=alternatives.filter(canadian);return preferred(ca.length?ca:alternatives,gender)||exclude||null};
 let question=explicitQ||pick('male',explicitA);
 let answer=explicitA||pick('female',question);
 // Both explicitly set to one voice is an allowed user choice.
 return {list,question,answer,key:qaVoiceKey,label:v=>v?qaVoiceName(v)+' · '+v.lang:'Browser French default',missingQuestion:!!(prefs.question&&prefs.question!=='auto'&&!explicitQ),missingAnswer:!!(prefs.answer&&prefs.answer!=='auto'&&!explicitA)};
}
export function createQuestionWakeLock({request,visible=()=>true,onState=()=>{}}={}){
 let wanted=false,serial=0,lock=null,pending=false,state=request?'Off':'Not supported';
 const set=value=>{if(state!==value){state=value;onState(value)}};
 const release=()=>{serial++;pending=false;const previous=lock;lock=null;if(previous)Promise.resolve().then(()=>previous.release()).catch(()=>{})};
 const apply=async()=>{
  if(!request){set('Not supported');return}
  if(!wanted||!visible()){release();set(wanted?'Waiting for visible tab':'Off');return}
  if(lock&&!lock.released||pending)return;
  const token=++serial;pending=true;set('Requesting');
  try{
   const next=await request();
   if(token!==serial||!wanted||!visible()){await Promise.resolve(next.release()).catch(()=>{});return}
   pending=false;lock=next;set(next.released?'Released by device':'Screen awake');
   next.addEventListener?.('release',()=>{if(lock!==next)return;lock=null;set(wanted?(visible()?'Released by device':'Waiting for visible tab'):'Off')});
  }catch{if(token===serial){pending=false;lock=null;set('Unavailable on this device')}}
 };
 return {setWanted(value){wanted=!!value;if(wanted){void apply()}else{release();set(request?'Off':'Not supported')}},visibility(){if(wanted){void apply()}},state:()=>state};
}
