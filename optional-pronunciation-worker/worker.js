// Optional Cloudflare Worker. Set secrets; never put the Azure resource key in the web app.
// Only explicit, short, scripted fr-CA assessment requests are supported.
export default {
 async fetch(request,env){
  const origin=request.headers.get('Origin')||'';
  const allowed=(env.ALLOWED_ORIGINS||'').split(',').map(v=>v.trim()).filter(Boolean);
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
  if(allowed.includes(origin))Object.assign(headers,{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type, X-Parlons-Reference','Access-Control-Max-Age':'600'});
  const out=(status,data)=>new Response(JSON.stringify(data),{status,headers});
  if(!allowed.includes(origin))return out(403,{error:'Origin not allowed. Configure ALLOWED_ORIGINS for the actual app origin.'});
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(request.method!=='POST')return out(405,{error:'Use POST for assessment.'});
  if(!env.ACCESS_TOKEN||!env.AZURE_SPEECH_KEY||!/^[-a-z0-9]+$/.test(env.AZURE_SPEECH_REGION||''))return out(503,{error:'Worker is not configured.'});
  const token=request.headers.get('Authorization')||'';
  // Compare hashed fixed-length values so token length and prefix are not compared directly.
  const enc=new TextEncoder(),hash=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)));
  const a=await hash(token),b=await hash('Bearer '+env.ACCESS_TOKEN);let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];
  if(diff)return out(401,{error:'Private access token was rejected.'});
  let reference;try{reference=decodeURIComponent(request.headers.get('X-Parlons-Reference')||'').trim()}catch{return out(400,{error:'Invalid reference sentence.'})}
  if(!reference||reference.length>500)return out(400,{error:'Provide a French reference of at most 500 characters.'});
  if(!/^audio\/wav(?:;|$)/i.test(request.headers.get('Content-Type')||''))return out(415,{error:'Expected 16 kHz PCM WAV.'});
  // Bounded streaming read, maximum 30 seconds mono PCM16 WAV.
  const limit=960044;let size=0,chunks=[];const reader=request.body?.getReader();
  if(!reader)return out(400,{error:'No audio received.'});
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();return out(413,{error:'Audio must be no longer than 30 seconds.'})}chunks.push(value)}}catch{return out(400,{error:'Malformed audio request.'})}
  if(size<4844)return out(400,{error:'Recording is too short.'});
  const audio=new Uint8Array(size);let offset=0;for(const c of chunks){audio.set(c,offset);offset+=c.byteLength}
  const v=new DataView(audio.buffer),tag=(i,s)=>[...s].every((c,k)=>audio[i+k]===c.charCodeAt(0));
  if(!tag(0,'RIFF')||!tag(8,'WAVE')||!tag(12,'fmt ')||!tag(36,'data')||v.getUint32(16,true)!==16||v.getUint16(20,true)!==1||v.getUint16(22,true)!==1||v.getUint32(24,true)!==16000||v.getUint16(34,true)!==16||v.getUint32(40,true)!==size-44)return out(400,{error:'Invalid mono 16 kHz PCM16 WAV.'});
  const settings={ReferenceText:reference,GradingSystem:'HundredMark',Granularity:'Word',Dimension:'Comprehensive',EnableMiscue:true,EnableProsodyAssessment:false};
  const bytes=enc.encode(JSON.stringify(settings));const encoded=btoa(String.fromCharCode(...bytes));
  try{
   const upstream=await fetch('https://'+env.AZURE_SPEECH_REGION+'.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=fr-CA&format=detailed',{method:'POST',headers:{'Ocp-Apim-Subscription-Key':env.AZURE_SPEECH_KEY,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000','Pronunciation-Assessment':encoded,'Accept':'application/json'},body:audio,signal:AbortSignal.timeout(25000)});
   if(!upstream.ok)return out(upstream.status===429?429:502,{error:upstream.status===429?'Azure quota or rate limit reached.':'Azure Speech returned HTTP '+upstream.status+'. Check your Speech resource, region and quota.'});
   const d=await upstream.json(),n=d.NBest?.[0]||{},p=n.PronunciationAssessment||n;
   return out(200,{recognitionStatus:d.RecognitionStatus,accuracy:p.AccuracyScore??null,fluency:p.FluencyScore??null,completeness:p.CompletenessScore??null,words:(n.Words||[]).slice(0,100).map(w=>({word:w.Word,accuracy:(w.PronunciationAssessment||w).AccuracyScore??null,error:(w.PronunciationAssessment||w).ErrorType||'None'}))});
  }catch{return out(502,{error:'Azure Speech did not respond. Try again later.'})}
 }
};
