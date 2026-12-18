import assert from 'node:assert/strict';
import {partnerWav,assessPartnerRecording} from '../modules/partner-voice.js';
class AC{async decodeAudioData(){return {duration:1,sampleRate:48000}}async close(){}}
class Off{constructor(ch,n,sr){assert.equal(ch,1);assert.equal(n,16000);assert.equal(sr,16000)}createBufferSource(){return {connect(){},start(){}}}async startRendering(){return {getChannelData:()=>Float32Array.from({length:16000},(_,i)=>Math.sin(i)*.5)}}}
let requests=0;
const env={AudioContext:AC,OfflineAudioContext:Off,fetch:async (url,init)=>{requests++;assert.equal(url,'https://worker.test/');assert.equal(init.method,'POST');assert.equal(init.headers.Authorization,'Bearer token');assert.equal(decodeURIComponent(init.headers['X-Parlons-Reference']),'Je vais à Montréal.');assert.equal(init.headers['Content-Type'],'audio/wav');assert.equal(init.body.size,32044);return Response.json({recognitionStatus:'Success',accuracy:90,fluency:80,words:[{word:'Montréal',accuracy:60,error:'Mispronunciation'}]})}};
const blob=new Blob(['fake recording']),wav=await partnerWav(blob,env),v=new DataView(await wav.arrayBuffer());assert.equal(v.getUint32(24,true),16000);assert.equal(v.getUint16(22,true),1);assert.equal(v.getUint16(34,true),16);assert.equal(v.getUint32(40,true),32000);assert.equal(v.getInt16(44,true),0);assert.equal(wav.size,32044);
const result=await assessPartnerRecording({url:'https://worker.test',token:'token',blob,reference:'Je vais à Montréal.',env});assert.equal(result.words[0].word,'Montréal');assert.equal(requests,1);
await assert.rejects(assessPartnerRecording({url:'http://worker.test',token:'token',blob,reference:'Bonjour',env}),/HTTPS/);await assert.rejects(assessPartnerRecording({url:'https://worker.test',token:'',blob,reference:'Bonjour',env}),/token/);assert.equal(requests,1);
console.log('PASS: actual WAV serialization from mocked decoded samples, client request format, Unicode reference, parsing scores, HTTPS and token validation.');
