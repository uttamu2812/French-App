// French input uses Latin script. This is a script guard, not language identification
// or pronunciation scoring; Latin-script French, English help and names are allowed.
export function hasUnexpectedSpeechScript(text){
 return /[\p{Script=Bengali}\p{Script=Devanagari}]/u.test(String(text??''))||[...String(text??'').normalize('NFC')].some(c=>/\p{L}/u.test(c)&&!/\p{Script=Latin}/u.test(c));
}
export function frenchRecognitionLocale(locale){return locale==='fr-FR'?'fr-FR':'fr-CA'}
export const FRENCH_SCRIPT_NOTICE='Speech was recognized in a non-French script. No answer was submitted or scored. Retry in French, choose another French recognition option, or type your reply.';

// Separate partner microphone lifecycle. No recording or network upload until user starts.
export function createPartnerVoice(env=globalThis){
 const Recognition=env.SpeechRecognition||env.webkitSpeechRecognition;
 let current=null;
 const clear=job=>{clearTimeout(job.timer);clearTimeout(job.limit);clearTimeout(job.watchdog)};
 const release=job=>{for(const t of job.stream?.getTracks()||[])t.stop();job.stream=null};
 function abort(){
  const j=current;if(!j)return;current=null;clear(j);
  try{j.rec?.abort()}catch{}try{if(j.media?.state==='recording')j.media.stop()}catch{}release(j)
 }
 function stop(){const j=current;if(!j)return;if(!j.rec){abort();j.fail('Microphone stopped before it was ready.');return}try{j.rec.stop();if(current===j&&!j.ending){clearTimeout(j.watchdog);j.watchdog=setTimeout(()=>{try{j.rec.abort()}catch{}j.finish()},1800)}}catch{j.finish()}}
 async function start({silence=2200,record=true,locale='fr-CA',allowPartial=false,result,fail,state=()=>{}}){
  abort();if(!Recognition){fail('Automatic speech recognition is unavailable here. Use manual Speak or type your reply.');return}
  const j={stream:null,rec:null,media:null,chunks:[],text:'',seen:false,ending:false,timer:null,limit:null,watchdog:null,fail};current=j;
  state('Preparing microphone…');
  if(record&&env.navigator?.mediaDevices?.getUserMedia&&env.MediaRecorder){
   try{
    const stream=await env.navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
    if(current!==j){stream.getTracks().forEach(t=>t.stop());return}
    j.stream=stream;j.media=new env.MediaRecorder(stream);
    j.media.ondataavailable=e=>{if(e.data?.size)j.chunks.push(e.data)};
   }catch(e){release(j);j.media=null;if(current!==j)return;state('Recording unavailable; speech transcript only.')}
  }
  if(current!==j)return;
  const finish=async()=>{
   if(current!==j||j.ending)return;j.ending=true;clear(j);
   const blob=await new Promise(resolve=>{
    if(!j.media||j.media.state!=='recording'){resolve(null);return}
    let done=false;const end=()=>{if(done)return;done=true;clearTimeout(timer);resolve(j.chunks.length?new Blob(j.chunks,{type:j.media.mimeType||j.chunks[0].type}):null)};
    const timer=setTimeout(end,1500);j.media.onstop=end;try{j.media.stop()}catch{end()}
   });
   release(j);if(current!==j)return;current=null;
   if(j.error||!j.text.trim()){
    const notice=j.error||'No speech detected. Resume when you are ready, or type your reply.';
    if(allowPartial&&blob){result({text:'',blob,source:'browser',locale:frenchRecognitionLocale(locale),notice});return}
    fail(notice);return
   }
   result({text:j.text.trim(),blob,source:'browser',locale:frenchRecognitionLocale(locale)})
  };j.finish=finish;
  const schedule=ms=>{clearTimeout(j.timer);j.timer=setTimeout(()=>{if(current===j)stop()},ms)};
  try{
   const rec=j.rec=new Recognition();rec.lang=frenchRecognitionLocale(locale);rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=1;
   rec.onstart=()=>{if(current!==j||j.ending)return;try{j.media?.start()}catch{j.media=null;release(j)}state('Listening · French '+(rec.lang==='fr-FR'?'(France)':'(Canada)')+'…');schedule(14000);j.limit=setTimeout(()=>{if(current===j)stop()},27000)};
   rec.onspeechstart=()=>{if(current!==j)return;j.seen=true;schedule(Math.max(5000,silence))};
   rec.onspeechend=()=>{if(current===j&&j.seen)schedule(silence)};
   rec.onresult=e=>{if(current!==j||j.ending)return;j.text=Array.from(e.results,r=>r[0]?.transcript||'').join(' ').trim();if(j.text)j.seen=true;schedule(silence)};
   rec.onerror=e=>{if(current!==j)return;if(e.error!=='aborted')j.error=e.error==='not-allowed'||e.error==='service-not-allowed'?'Microphone or speech recognition permission was blocked. Use manual Speak or type.':e.error==='no-speech'?'No speech detected. Resume or type.':e.error==='language-not-supported'?'French recognition language is not supported here. Choose the other French locale or type your reply.':'Speech recognition could not continue ('+e.error+'). Resume or type.';finish()};
   rec.onend=finish;
   // Permission or recognition startup can stall. Never restart silently forever.
   schedule(15000);rec.start()
  }catch(e){j.error='Could not start speech recognition. Use manual Speak or type.';finish()}
 }
 return {start,stop,abort,supported:()=>!!Recognition,active:()=>!!current}
}
// Convert actual audio to mono 16 kHz PCM WAV for the optional assessment service.
export async function partnerWav(blob,env=globalThis){
 const AC=env.AudioContext||env.webkitAudioContext;if(!AC)throw Error('Audio conversion is unavailable in this browser.');
 const ctx=new AC();let decoded;
 try{decoded=await ctx.decodeAudioData(await blob.arrayBuffer())}finally{await ctx.close().catch(()=>{})}
 if(decoded.duration>30||decoded.duration<0.15)throw Error('Use a recording between 0.15 and 30 seconds.');
 const n=Math.round(decoded.duration*16000),Off=env.OfflineAudioContext||env.webkitOfflineAudioContext;
 if(!Off)throw Error('Audio conversion is unavailable in this browser.');
 const offline=new Off(1,n,16000),source=offline.createBufferSource();source.buffer=decoded;source.connect(offline.destination);source.start();
 const audio=(await offline.startRendering()).getChannelData(0);
 const buf=new ArrayBuffer(44+audio.length*2),v=new DataView(buf);
 const tag=(i,s)=>[...s].forEach((c,k)=>v.setUint8(i+k,c.charCodeAt(0)));
 tag(0,'RIFF');v.setUint32(4,buf.byteLength-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,audio.length*2,true);
 for(let i=0;i<audio.length;i++){const s=Math.max(-1,Math.min(1,audio[i]));v.setInt16(44+i*2,s<0?s*32768:s*32767,true)}
 return new Blob([buf],{type:'audio/wav'})
}
export function parsePartnerAssessment(data){
 if(data?.recognitionStatus!=='Success')throw Error('The pronunciation service could not recognize this recording.');
 const score=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100?Math.round(v):null;
 const words=Array.isArray(data.words)?data.words.slice(0,100).map(w=>({word:String(w.word||'').slice(0,100),accuracy:score(w.accuracy),error:String(w.error||'').slice(0,40)})).filter(w=>w.word):[];
 const out={accuracy:score(data.accuracy),fluency:score(data.fluency),completeness:score(data.completeness),words};
 if(out.accuracy===null&&out.fluency===null&&!words.some(w=>w.accuracy!==null))throw Error('No pronunciation scores were returned.');
 return out
}
export async function assessPartnerRecording({url,token,blob,reference,signal,env=globalThis}){
 const endpoint=new URL(url);if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password)throw Error('Enter an HTTPS assessment Worker URL.');
 if(!token.trim()||!reference.trim())throw Error('A private access token and French reference sentence are required.');
 const wav=await partnerWav(blob,env);if(signal?.aborted)throw Error('Assessment canceled.');
 const res=await env.fetch(endpoint.href,{method:'POST',headers:{Authorization:'Bearer '+token.trim(),'Content-Type':'audio/wav','X-Parlons-Reference':encodeURIComponent(reference.trim())},body:wav,signal,cache:'no-store'});
 if(!res.ok){let message='Assessment failed (HTTP '+res.status+').';try{const j=await res.json();if(typeof j.error==='string')message=j.error.slice(0,200)}catch{}throw Error(message)}
 return parsePartnerAssessment(await res.json())
}

// Claude dictation is a transcript-only alternative. No raw voice blob is exposed.
// Final text or an idle event drives turn-taking; if host emits final text only on
// stop, it falls back to bounded collection and a manual stop button.
export function createPartnerHostVoice({getHost,setMic=()=>{},onNotice=()=>{}}){
 let job=null;
 const clear=j=>{clearTimeout(j.timer);clearTimeout(j.max);clearTimeout(j.wait)};
 function finish(j,error=''){
  if(job!==j)return;job=null;clear(j);setMic(false);
  const text=j.text.trim();if(error)j.fail(error);else if(text)j.result({text,blob:null,source:'host'});else j.fail('Claude host mic returned no transcript. Resume, stop after speaking, or type your reply.')
 }
 function stop(){const j=job;if(!j)return;clear(j);try{Promise.resolve(j.host.stop()).catch(()=>finish(j,'Claude host microphone could not stop.'))}catch{finish(j,'Claude host microphone could not stop.');return}if(job===j)j.wait=setTimeout(()=>finish(j),2500)}
 async function start(opts){
  abort();const host=getHost();if(!host){opts.fail('Claude host microphone is unavailable.');return}
  const j=job={...opts,host,text:'',timer:null,max:null,wait:null};opts.state?.('Preparing Claude host microphone…');onNotice('Using Claude host dictation; actual voice recording is unavailable in this mode.');
  j.max=setTimeout(()=>{if(job===j)stop()},27000);
  try{await host.start({language:'fr'});if(job!==j){if(!job)try{Promise.resolve(host.stop()).catch(()=>{})}catch{};return}setMic(true);opts.state?.('Listening · Claude host mic…');if(!j.text)j.timer=setTimeout(()=>{if(job===j)stop()},14000)}
  catch(e){if(job===j)finish(j,'Claude host microphone could not start. Click Host mic or type.')}
 }
 function abort(){const j=job;if(!j)return;job=null;clear(j);try{Promise.resolve(j.host.stop()).catch(()=>{})}catch{}setMic(false)}
 function final(text){const j=job;if(!j)return false;j.text+=(j.text?' ':'')+String(text||'');clearTimeout(j.timer);j.timer=setTimeout(()=>{if(job===j)stop()},j.silence||3500);return true}
 function state(s){const j=job;if(!j)return false;if(s==='idle')finish(j);else{setMic(true);j.state?.('Listening · Claude host mic…')}return true}
 return {start,stop,abort,final,state,supported:()=>!!getHost(),active:()=>!!job}
}
export function createCompatiblePartnerVoice(primary,host){
 let backend=null,preferHost=false;
 function abort(){primary.abort();host.abort();backend=null}
 function start(opts){
  abort();const beginHost=()=>{backend=host;preferHost=true;host.start(opts)};
  if(opts.browserOnly&&!primary.supported()){opts.fail('Browser French recognition is unavailable. Choose automatic microphone or type your reply.');return}
  if(!opts.browserOnly&&(preferHost||!primary.supported())&&host.supported()){beginHost();return}
  backend=primary;
  primary.start({...opts,fail:msg=>{if(backend!==primary)return;if(!opts.browserOnly&&host.supported()&&/permission|unavailable|could not start|service-not-allowed|blocked/i.test(msg)){opts.state?.('Browser microphone blocked · trying Claude host mic');beginHost()}else opts.fail(msg)}});
 }
 return {start,stop:()=>backend?.stop(),abort,supported:({browserOnly=false}={})=>primary.supported()||(!browserOnly&&host.supported()),active:()=>!!backend?.active(),backend:()=>backend===host?'host':'browser',preferBrowser:()=>{preferHost=false}}
}
