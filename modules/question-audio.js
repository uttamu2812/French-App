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
// Voice quality and provider are inferred from advertised names/URIs, not audio
// analysis. Keep the older question resolver unchanged so its voice stays familiar.
const qaVoiceMetadata=v=>{
 const name=(qaVoiceName(v)+' '+qaVoiceKey(v)).replace(/([a-z])([A-Z])/g,'$1 $2').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const female=/\b(?:amelie|julie|chantal|audrey|virginie|marie|celine|sylvie|louise|denise|emilie|eveline|lea|gabrielle|helene|brigitte|monique|female|feminine)\b/.test(name);
 const male=/\b(?:thomas|nicolas|daniel|antoine|paul|jean|henri|guillaume|remy|olivier|louis|laurent|gabriel|marc|pierre|luc|mathieu|romain|hugo|quentin|male|masculine)\b/.test(name);
 const quality=/\b(?:natural|neural|premium|enhanced|studio|hd)\b/.test(name)?2:/\b(?:compact|basic|legacy|espeak)\b/.test(name)?0:1;
 const provider=/microsoft|azure/.test(name)?'microsoft':/apple|osx/.test(name)?'apple':/google|android/.test(name)?'google':'';
 return {gender:male&&!female?'male':female&&!male?'female':'',quality,provider};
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
 const question=explicitQ||pick('male',explicitA);
 // The old answer preference is only used above to preserve the legacy
 // automatic question choice. Answers now have a single automatic voice.
 const qMeta=question?qaVoiceMetadata(question):{};
 const maleVoices=list.filter(v=>qaVoiceMetadata(v).gender==='male');
 const rank=v=>{
  const m=qaVoiceMetadata(v);
  return [m.quality,Number(v!==question),Number(canadian(v)),Number(!!m.provider&&m.provider===qMeta.provider),Number(!!question&&v.lang===question.lang)];
 };
 const compare=(a,b)=>{const aa=rank(a),bb=rank(b);for(let i=0;i<aa.length;i++)if(aa[i]!==bb[i])return bb[i]-aa[i];return 0};
 const answer=[...(maleVoices.length?maleVoices:list)].sort(compare)[0]||null;
 const answerMale=!!answer&&qaVoiceMetadata(answer).gender==='male';
 const answerEnhanced=!!answer&&qaVoiceMetadata(answer).quality===2;
 return {list,question,answer,key:qaVoiceKey,label:v=>v?qaVoiceName(v)+' · '+v.lang:'Browser French default',missingQuestion:!!(prefs.question&&prefs.question!=='auto'&&!explicitQ),answerMale,answerEnhanced};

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

// One logical line. Only confirmed French completion advances a queue or earns
// listening evidence; the English prefix is optional and replayed on resume.
export function speakQuestionLine({say,fr,en,slow=false,englishFirst=false,valid=()=>true,onEnd=()=>{},onError=()=>{},frOptions={}}){
 let stage='pending';
 const finish=()=>{if(stage!=='french'||!valid())return;stage='done';onEnd()};
 const fail=e=>{if(!valid()||stage==='done')return;stage='done';onError(e)};
 const french=()=>{if(!valid()||stage==='french'||stage==='done')return;stage='french';say(fr,slow?.55:undefined,finish,e=>{if(stage==='french')fail(e)},{...frOptions,questionPlayback:true})};
 if(englishFirst&&typeof en==='string'&&en.trim()){
  stage='english';
  say(en,undefined,()=>{if(stage==='english')french()},e=>{
   if(stage!=='english'||!valid())return;
   // An intentional cancellation must not start the French utterance.
   if(['canceled','interrupted'].includes(e?.error))fail(e);else french()
  },{lang:'en-CA',questionPlayback:true})
 }else french()
}
