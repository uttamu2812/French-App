import assert from 'node:assert/strict';
import {installPartner} from '../modules/partner.js';
import {createPartnerVoice,parsePartnerAssessment} from '../modules/partner-voice.js';
const events={};globalThis.document={addEventListener:(n,f)=>(events[n]??=[]).push(f),querySelector:()=>null,hidden:false};
let markup='',connected=true,active=true,said=[],onEnd,onError,voiceJob,voiceStarts=0,voiceAborts=0,requestCount=0,weak=[],asked=[],assessed=0;
const voice={supported:()=>true,active:()=>!!voiceJob,abort(){voiceAborts++;voiceJob=null},stop(){},start(job){voiceStarts++;voiceJob=job;job.state('Listening…')}};
const open={reply:'Bonjour ! Comment allez-vous ?',translation:'Hello! How are you?',status:'opening',corrected:'',explanation:'',suggestions:[]};
const correction={reply:'Très bien ! Où habitez-vous ?',translation:'Very good! Where do you live?',status:'correction',corrected:'Je vais bien.',explanation:'Use vais with je.',suggestions:[]};
const correct={reply:'Excellent ! Quel temps fait-il ?',translation:'Excellent! What is the weather like?',status:'correct',corrected:'',explanation:'Your sentence works.',suggestions:[]};
let answers=[open,correction,correct];
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let lab;const render=()=>{markup=lab.view()};
lab=installPartner({voice,assessRecording:async args=>{assessed++;assert.equal(args.reference,'Je vais bien.');assert.ok(args.blob.size);return {accuracy:70,fluency:80,completeness:100,words:[{word:'vais',accuracy:50,error:'Mispronunciation'}]}},esc,render,toast:()=>{},say:(t,r,cb,err)=>{assert.equal(!!voiceJob,false,'TTS cannot overlap capture');said.push(t);onEnd=cb;onError=err},stopAudio:()=>{},weak:{record:r=>weak.push(r)},act:()=>{},ask:async p=>{requestCount++;asked.push(p);return JSON.stringify(answers.shift()||correct)},connect:async()=>true,connected:()=>connected,mic:()=>{},isActive:()=>active});
const click=async(a,t)=>events.click[0]({target:{closest:()=>({dataset:{vp:a,vpText:t}})}});const input=(id,value)=>events.input[0]({target:{id,value}});const change=(id,value,checked)=>events.change[0]({target:{id,value,checked}});const wait=()=>new Promise(r=>setTimeout(r,0));
const response=(text,blob=new Blob(['actual fake bytes'],{type:'audio/webm'}))=>{const j=voiceJob;voiceJob=null;j.result({text,blob})};
render();assert.match(markup,/Hands-free conversation/);assert.match(markup,/vp-handsfree" checked/);assert.match(markup,/vp-assessment"/);
await click('start');assert.equal(voiceStarts,0);assert.equal(said.at(-1),open.reply);onEnd();assert.equal(voiceStarts,1);assert.equal(voiceJob.silence,3500);assert.match(markup,/Listening/);
response('Je vas bien');await wait();assert.equal(requestCount,2);assert.equal(said.at(-1),correction.corrected);assert.match(markup,/Your last recording/);assert.match(markup,/actual recorded voice/);assert.equal(voiceStarts,1);onEnd();assert.equal(said.at(-1),correction.reply);onEnd();assert.equal(voiceStarts,2);assert.equal(weak.length,1);
const stale=voiceJob;await click('pause');assert.equal(voiceJob,null);assert.match(markup,/Paused/);stale.result({text:'stale',blob:null});await wait();assert.equal(requestCount,2);
change('vp-assessment','on',true);input('vp-endpoint','https://example.test');input('vp-token','secret');input('vp-reference','Je vais bien.');await click('assess');assert.equal(assessed,1);assert.match(markup,/70%/);assert.match(markup,/Mispronunciation/);assert.equal(weak.at(-1).fr,'vais');assert.equal(voiceJob,null);
await click('resume');assert.equal(voiceStarts,3);const job=voiceJob;voiceJob=null;job.fail('No speech detected.');assert.match(markup,/No speech detected/);assert.equal(voiceJob,null);assert.equal(requestCount,2);
change('vp-silence','5000');await click('resume');assert.equal(voiceJob.silence,5000);response('J’habite à Toronto.');await wait();assert.equal(requestCount,3);assert.equal(voiceJob,null);onError();assert.match(markup,/French reference audio could not play/);assert.equal(voiceJob,null);
await click('resume');assert.ok(voiceJob);document.hidden=true;events.visibilitychange[0]();assert.equal(voiceJob,null);document.hidden=false;
await click('resume');const late=voiceJob;lab.leave();active=false;late.result({text:'ignored',blob:null});await wait();assert.equal(requestCount,3);assert.equal(voiceJob,null);active=true;render();assert.doesNotMatch(markup,/Your last recording/);assert.ok(voiceAborts>0);
assert.equal(parsePartnerAssessment({recognitionStatus:'Success',accuracy:77.7,fluency:81,words:[{word:'bien',accuracy:56,error:'Mispronunciation'}]}).accuracy,78);
assert.throws(()=>parsePartnerAssessment({recognitionStatus:'NoMatch'}));assert.throws(()=>parsePartnerAssessment({recognitionStatus:'Success'}));
// Native recognition / recording control with injected browser doubles
let rec,media,stopped=0,got,failed,states=[];
class SR{constructor(){rec=this} start(){this.onstart()} stop(){this.onend()} abort(){this.onend()}}
class MR{constructor(){media=this;this.state='inactive';this.mimeType='audio/webm'}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable({data:new Blob(['recorded bytes'])});this.onstop?.()}}
const env={SpeechRecognition:SR,MediaRecorder:MR,navigator:{mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop:()=>stopped++}]})}}};
const native=createPartnerVoice(env);
await native.start({silence:5000,record:true,result:r=>got=r,fail:e=>failed=e,state:s=>states.push(s)});assert.equal(rec.lang,'fr-CA');assert.equal(rec.continuous,true);assert.equal(media.state,'recording');rec.onresult({results:[[{transcript:'Je vais bien.'}]]});native.stop();await wait();assert.equal(got.text,'Je vais bien.');assert.ok(got.blob.size);assert.equal(native.active(),false);assert.equal(stopped,1);
got=null;await native.start({result:r=>got=r,fail:e=>failed=e,record:true});native.abort();await wait();assert.equal(got,null);assert.equal(native.active(),false);assert.equal(stopped,2);
await native.start({result:r=>got=r,fail:e=>failed=e,record:false});rec.onerror({error:'not-allowed'});await wait();assert.match(failed,/permission/);
await native.start({result:r=>got=r,fail:e=>failed=e,record:false});rec.onend();await wait();assert.match(failed,/No speech/);
got=null;await native.start({silence:30,result:r=>got=r,fail:e=>failed=e,record:false});rec.onresult({results:[[{transcript:'Bonjour.'}]]});await new Promise(r=>setTimeout(r,70));assert.equal(got.text,'Bonjour.');assert.equal(native.active(),false);
// Question capture retains a real clip even if speech recognition fails.
got=null;failed=null;
await native.start({record:true,allowPartial:true,result:r=>got=r,fail:e=>failed=e});
rec.onerror({error:'no-speech'});await wait();assert.equal(got.text,'');assert.ok(got.blob.size);assert.match(got.notice,/No speech/);assert.equal(failed,null);assert.equal(native.active(),false);
// Default Camille behaviour still fails and does not deliver a silent transcript.
got=null;failed=null;
await native.start({record:true,result:r=>got=r,fail:e=>failed=e});
rec.onerror({error:'no-speech'});await wait();assert.equal(got,null);assert.match(failed,/No speech/);
let release,trackReleased=false;const pending=createPartnerVoice({...env,navigator:{mediaDevices:{getUserMedia:()=>new Promise(r=>release=r)}}});const pendingStart=pending.start({record:true,result:()=>assert.fail(),fail:()=>assert.fail()});pending.abort();release({getTracks:()=>[{stop:()=>trackReleased=true}]});await pendingStart;assert.ok(trackReleased);
console.log('PASS: hands-free automatic three-turn loop; TTS/mic ordering; configurable silence; recorded blob; pause, late callback, retry, no-speech and TTS errors; hidden-page and navigation cancellation; explicit assessment and weak words; native recognition/recorder mocks.');
