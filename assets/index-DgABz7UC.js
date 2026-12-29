(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={},t=t=>typeof t==`string`&&e[t]||t,n=e=>e&&typeof e==`object`?Object.fromEntries(Object.entries(e).map(([e,n])=>[t(e),n])):e;function r(e){return{...e,amp:t(e.amp),pedals:Array.isArray(e.pedals)?e.pedals.map(e=>e&&{...e,id:t(e.id)}):e.pedals,fx:n(e.fx)}}function i(e){return{...e,amp:t(e.amp),ampKnobs:n(e.ampKnobs),board:Array.isArray(e.board)?e.board.map(e=>e&&{...e,id:t(e.id)}):e.board,pedalKnobs:n(e.pedalKnobs),fx:n(e.fx)}}function a(e,t,n){try{let r=localStorage.getItem(t)??localStorage.getItem(e);if(r===null)return;localStorage.setItem(t,JSON.stringify(n(JSON.parse(r))))}catch{}}async function o(e,t,n,r){if(!(`indexedDB`in globalThis)||!indexedDB.databases)return;let i=(await indexedDB.databases()).map(e=>e.name);if(!i.includes(e)||i.includes(t))return;let a=e=>new Promise((t,i)=>{let a=indexedDB.open(e,1);a.onupgradeneeded=()=>{a.result.objectStoreNames.contains(n)||a.result.createObjectStore(n,{keyPath:r})},a.onsuccess=()=>t(a.result),a.onerror=()=>i(a.error)}),o=await a(e),s=await new Promise((e,t)=>{let r=o.transaction(n,`readonly`).objectStore(n).getAll();r.onsuccess=()=>e(r.result),r.onerror=()=>t(r.error)});o.close();let c=await a(t);await new Promise((e,t)=>{let r=c.transaction(n,`readwrite`);for(let e of s)r.objectStore(n).put(e);r.oncomplete=()=>e(),r.onerror=()=>t(r.error)}),c.close()}async function s(){a(`phreakrig.settings.v1`,`phreakguitar.settings.v1`,e=>i(e)),a(`phreakrig.presets.v1`,`phreakguitar.presets.v1`,e=>Array.isArray(e)?e.map(r):e),a(`phreakrig.pedals.v1`,`phreakguitar.pedals.v1`,e=>Array.isArray(e)?e.map(e=>({...e,parent:t(e.parent)})):e),a(`phreakrig.tabs.v1`,`phreakguitar.tabs.v1`,e=>e);try{await o(`phreakrig`,`phreakguitar`,`irs`,`name`),await o(`phreakrig-tabs`,`phreakguitar-tabs`,`files`,`name`)}catch{}}var c=s(),l=`modulepreload`,u=function(e){return`/`+e},d={},f=function(e){return e.pathname.endsWith(`.css`)},p=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},m=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=u(t,n);let r=s(t),i=f(r);return p(d,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:l,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},h=`phc_yqi4FYzwPr44C260DHnrRMuNmRzBNtTplqv1R5leQ83`,g=[`phreakguitar.com`,`www.phreakguitar.com`,`phreakguitar.pages.dev`].includes(location.hostname)&&!new URLSearchParams(location.search).has(`notrack`),_=null,v=[];g&&m(async()=>{let{default:e}=await import(`./module-CoYB0Um1.js`);return{default:e}},[]).then(({default:e})=>{e.init(h,{api_host:`https://us.i.posthog.com`,defaults:`2025-05-24`,persistence:`localStorage`,autocapture:!1,disable_session_recording:!0,respect_dnt:!0,person_profiles:`identified_only`}),_=e;for(let[t,n]of v.splice(0))e.capture(t,n)}).catch(()=>{});function y(e,t,n=!1){g&&(_?_.capture(e,t,n?{transport:`sendBeacon`}:void 0):v.length<100&&v.push([e,t]))}var b=e=>e.split(`:`)[0],x={inputDb:0,drive:1,outputDb:2,gateOn:3,gateDb:4},ee=[`off`,`empty`,`recording`,`playing`,`overdubbing`,`stopped`];function te(e,t){let n=0;for(let r=0;r<16;r++){let i=200*(2500/200)**(r/15),a=2*Math.PI*i/t;for(let t of e){let e=0,r=0;for(let n=0;n<t.length;n++)e+=t[n]*Math.cos(a*n),r-=t[n]*Math.sin(a*n);n+=e*e+r*r}}return n/=16*Math.max(1,e.length),n>1e-12?Math.min(100,Math.max(.01,1/Math.sqrt(n))):1}var ne=`/assets/amp-processor-DuUYFEM7.js`,S=`/assets/loopback-processor-Dbhytz70.js`,C={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},re=class e{ctx;onMeters=()=>{};onLooper=()=>{};onPedalActivity=()=>{};onProbe=()=>{};onProbeSet=()=>{};onAmpActivity=()=>{};pedalDevices=Array.from({length:4},()=>[]);ampDevices=[];ampReply=null;stream=null;source=null;splitter=null;tuner=null;sample=null;pre;post;cab;cabOn=!1;inputChannel=1;engineLatencyFrames=0;inputDeviceId;inputRequest=0;lastPre={inputPeak:0,pedalFaults:0,pedalNewtonFailures:0};pedalReplies=Array.from({length:4},()=>[]);captureReplies={};glitches=oe();glitchTimer=0;lagHistory=[];constructor(e,t,n,r){this.ctx=e,this.pre=t,this.post=n,this.engineLatencyFrames=r,this.cab=new ConvolverNode(e,{disableNormalization:!0,channelCount:1,channelCountMode:`explicit`}),this.pre.port.onmessage=e=>{let t=e.data;t.type===`meters`?(this.lastPre=t,t.pedalActivity.forEach((e,t)=>{let n=this.pedalDevices[t];n.length===e.length&&e.length>0&&this.onPedalActivity(t,{devices:n,values:e})}),t.probe&&this.onProbe(t.probe.slot,t.probe.node,t.probe.samples),this.ampDevices.length===t.ampActivity.length&&t.ampActivity.length>0&&this.onAmpActivity({devices:this.ampDevices,values:t.ampActivity,power:t.ampPower,supply:t.ampSupply})):t.type===`amp-loaded`?(this.engineLatencyFrames=t.latency,this.ampDevices=t.devices,this.ampReply?.(t),this.ampReply=null):t.type===`capture`?this.captureReplies.pre?.(t):t.type===`pedal-loaded`?(this.engineLatencyFrames=t.latency,t.error||(this.pedalDevices[t.slot]=t.devices),this.pedalReplies[t.slot].shift()?.(t)):t.type===`latency`?this.engineLatencyFrames=t.latency:t.type===`probe-set`&&this.onProbeSet(t.slot,t.node,t.ok)},this.post.port.onmessage=e=>{e.data.type===`capture`?this.captureReplies.post?.(e.data):e.data.type===`meters`&&(e.data.looper&&this.onLooper(e.data.looper),this.onMeters({inputPeak:this.lastPre.inputPeak,outputPeak:e.data.outputPeak,limiterGain:e.data.limiterGain,pedalFaults:this.lastPre.pedalFaults,pedalNewtonFailures:this.lastPre.pedalNewtonFailures}))},this.cab.connect(this.post),this.post.connect(e.destination),this.setCab(null),this.glitchTimer=window.setInterval(()=>this.checkGlitches(),250)}checkGlitches(){if(this.ctx.state!==`running`){this.glitches.window=[];return}let e=this.ctx.getOutputTimestamp();if(e.contextTime===void 0||e.performanceTime===void 0||e.contextTime<=0)return;let t=e.performanceTime/1e3-e.contextTime;if(this.lagHistory.push(t),this.lagHistory.length>2400&&this.lagHistory.splice(0,1200),performance.now()-this.glitches.startedAt<2e3)return;let n=this.glitches;if(n.window.push(t),n.window.length>ie&&n.window.shift(),n.window.length<ie)return;let r=Math.min(...n.window);!Number.isNaN(n.baseline)&&r-n.baseline>ae&&n.dropouts++,n.baseline=r}glitchStats(){return{dropouts:this.glitches.dropouts,runningSeconds:(performance.now()-this.glitches.startedAt)/1e3}}resetGlitchStats(){this.glitches=oe()}static async start(t){let n=t.noInput?void 0:await se(t.inputDeviceId),r=new AudioContext({latencyHint:t.buffer===`low`?0:`interactive`,sampleRate:n});t.onContext?.(r);let i=await fetch(`/engine.wasm`).then(e=>{if(!e.ok)throw Error(`engine.wasm: HTTP ${e.status} (run npm run wasm)`);return e.arrayBuffer()});await r.audioWorklet.addModule(ne),await r.audioWorklet.addModule(S);let a=async(e,t)=>{let n=new AudioWorkletNode(r,`phreak-amp`,{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[t],channelCount:t,channelCountMode:`explicit`,channelInterpretation:`speakers`,processorOptions:{wasmBytes:i.slice(0),stage:e,channels:t}}),a=await new Promise(e=>{n.port.onmessage=t=>e(t.data)});return{node:n,latency:a.type===`ready`?a.latency:0}},o=await a(`pre`,1),s=await a(`post`,2),c=new e(r,o.node,s.node,o.latency);return t.outputDeviceId&&await c.setOutputDevice(t.outputDeviceId),t.noInput||await c.setInput(t.inputDeviceId,t.inputChannel),await r.resume(),c}async setInput(e,t){let n=++this.inputRequest;this.inputDeviceId=e,this.source?.disconnect(),this.splitter?.disconnect(),this.stream?.getTracks().forEach(e=>e.stop());let r=await navigator.mediaDevices.getUserMedia({audio:{...C,deviceId:e?{exact:e}:void 0,channelCount:{ideal:2},latency:{ideal:0}}});n===this.inputRequest?(this.stream=r,this.source=new MediaStreamAudioSourceNode(this.ctx,{mediaStream:this.stream}),this.splitter=new ChannelSplitterNode(this.ctx,{numberOfOutputs:Math.max(2,this.inputChannelCount())}),this.source.connect(this.splitter),this.inputChannel=Math.min(t,this.inputChannelCount()-1),this.sample||this.feed(this.pre),this.tuner&&!this.sample&&this.feed(this.tuner)):r.getTracks().forEach(e=>e.stop())}get hasInput(){return this.stream!==null}feed(e){this.sample?this.sample.connect(e):this.splitter?.connect(e,this.inputChannel)}unfeed(e){try{this.sample?this.sample.disconnect(e):this.splitter?.disconnect(e)}catch{}}playSample(e){if(this.unfeed(this.pre),this.tuner&&this.unfeed(this.tuner),this.sample&&=(this.sample.stop(),null),e){let t=new AudioBuffer({numberOfChannels:1,length:e.length,sampleRate:this.ctx.sampleRate});t.getChannelData(0).set(e),this.sample=new AudioBufferSourceNode(this.ctx,{buffer:t,loop:!0}),this.sample.start()}this.feed(this.pre),this.tuner&&this.feed(this.tuner)}startTuner(){return this.tuner||(this.tuner=new AnalyserNode(this.ctx,{fftSize:4096}),this.feed(this.tuner)),this.tuner}stopTuner(){this.tuner&&this.unfeed(this.tuner),this.tuner=null}inputChannelCount(){return this.stream?.getAudioTracks()[0]?.getSettings().channelCount??1}inputLabel(){return this.stream?.getAudioTracks()[0]?.label??``}async setOutputDevice(e){if(!this.ctx.setSinkId)throw Error(`This browser cannot choose an output device (needs Chrome/Edge).`);await this.ctx.setSinkId(e),this.stream&&await this.setInput(this.inputDeviceId,this.inputChannel)}setParam(e,t){(e===x.outputDb?this.post:this.pre).port.postMessage({type:`param`,id:e,value:t})}setTone(e,t,n){this.pre.port.postMessage({type:`tone`,treble:e,mid:t,bass:n})}loadPedal(e,t,n){return new Promise(r=>{this.pedalReplies[e].push(e=>r(e.error));let i=new TextEncoder().encode(t);this.pre.port.postMessage({type:`pedal-load`,slot:e,netlist:i,knobs:n})})}loadAmp(e,t){return new Promise(n=>{this.ampReply=e=>n(e.error),this.pre.port.postMessage({type:`amp-load`,netlist:new TextEncoder().encode(e),knobs:t})})}unloadAmp(){this.ampDevices=[],this.pre.port.postMessage({type:`amp-unload`})}setFxEnabled(e,t,n=`post`){this.node(n).port.postMessage({type:`fx-enable`,fx:e,on:t})}setFxControl(e,t,n,r=`post`){this.node(r).port.postMessage({type:`fx-control`,fx:e,index:t,value:n})}node(e){return e===`pre`?this.pre:this.post}setAmpControl(e,t){this.pre.port.postMessage({type:`amp-control`,index:e,value:t})}unloadPedal(e){this.pedalDevices[e]=[],this.pre.port.postMessage({type:`pedal-unload`,slot:e})}setPedalEnabled(e,t){this.pre.port.postMessage({type:`pedal-enable`,slot:e,on:t})}looperEnable(e){this.post.port.postMessage({type:`looper-enable`,on:e})}looperCommand(e){this.post.port.postMessage({type:`looper-cmd`,cmd:e})}looperGain(e){this.post.port.postMessage({type:`looper-gain`,gain:e})}setProbe(e,t){this.pre.port.postMessage({type:`pedal-probe`,slot:e,node:t??``})}setPedalControl(e,t,n){this.pre.port.postMessage({type:`pedal-control`,slot:e,index:t,value:n})}movePedal(e,t){let[n]=this.pedalDevices.splice(e,1);this.pedalDevices.splice(t,0,n),this.pre.port.postMessage({type:`pedal-move`,from:e,to:t})}async capture(){let e=(e,t)=>new Promise(n=>{this.captureReplies[e]=n,t.port.postMessage({type:`capture`})}),[t,n]=await Promise.all([e(`pre`,this.pre),e(`post`,this.post)]),r=Math.min(t.endFrame,n.endFrame),i=e=>e.samples.subarray(0,e.samples.length-(e.endFrame-r)),a=i(t),o=i(n),s=Math.min(a.length,o.length);return{dry:a.subarray(a.length-s),wet:o.subarray(o.length-s),sampleRate:this.ctx.sampleRate,endTime:r/this.ctx.sampleRate}}setCab(e){this.pre.disconnect(),e?(this.cab.buffer=ce(this.ctx,e),this.pre.connect(this.cab)):this.pre.connect(this.post),this.cabOn=e!==null}get cabEnabled(){return this.cabOn}latency(){let e=(this.stream?.getAudioTracks()[0])?.getSettings()?.latency;return{baseMs:this.ctx.baseLatency*1e3,outputMs:(this.ctx.outputLatency??0)*1e3,inputMs:typeof e==`number`?e*1e3:null,engineMs:this.engineLatencyFrames/this.ctx.sampleRate*1e3}}async measureLoopback(){if(!this.splitter)throw Error(`no input`);let e=new AudioWorkletNode(this.ctx,`phreak-loopback`,{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:1,channelCountMode:`explicit`});this.post.disconnect(),this.splitter.connect(e,this.inputChannel),e.connect(this.ctx.destination);try{let t=await new Promise(t=>{e.port.onmessage=e=>t(e.data)});if(t.type===`failed`)throw Error(t.reason);let n=[...t.delays].sort((e,t)=>e-t);return n[Math.floor(n.length/2)]/this.ctx.sampleRate*1e3}finally{e.disconnect(),this.splitter.disconnect(e),this.post.connect(this.ctx.destination)}}async stop(){window.clearInterval(this.glitchTimer),this.stream?.getTracks().forEach(e=>e.stop()),await this.ctx.close()}},ie=48,ae=.002;function oe(){return{dropouts:0,startedAt:performance.now(),window:[],baseline:NaN}}async function se(e){let t=Number(new URLSearchParams(location.search).get(`rate`));if(t>=22050&&t<=192e3)return t;let n=await navigator.mediaDevices.getUserMedia({audio:{...C,deviceId:e?{exact:e}:void 0}}),r=n.getAudioTracks()[0]?.getSettings().sampleRate;return n.getTracks().forEach(e=>e.stop()),r&&r>=22050&&r<=192e3?r:void 0}function ce(e,t){let n=1e-4,r=Array.from({length:Math.min(2,t.numberOfChannels)},(e,n)=>t.getChannelData(n)),i=t.length,a=0;for(let e of r){let t=e.findIndex(e=>Math.abs(e)>=n);if(t<0)continue;let r=e.length-1;for(;r>t&&Math.abs(e[r])<n;)r--;i=Math.min(i,t),a=Math.max(a,r+1)}a<=i&&(i=0,a=t.length);let o=te(r,t.sampleRate),s=new AudioBuffer({numberOfChannels:r.length,length:a-i,sampleRate:e.sampleRate});return r.forEach((e,t)=>{let n=s.getChannelData(t);for(let t=i;t<a;t++)n[t-i]=e[t]*o}),s}var le=window.__JUCE__?.backend,w=le!==void 0,ue=new Map,de=0;le?.addEventListener(`__juce__complete`,({promiseId:e,result:t})=>{ue.get(e)?.(t),ue.delete(e)});async function fe(e){let t=await new Promise(t=>{ue.set(++de,t),le.emitEvent(`__juce__invoke`,{name:`phreak`,params:[e],resultId:de})}),n=t?.failed;if(n)throw Error(n);return t}var pe=()=>fe({type:`devices`}),me=(e,t)=>fe({type:`save-file`,name:e,text:t});async function he(e,t){let n=await fe({type:`open-file`,title:e,extensions:t});return n?new File([Uint8Array.from(atob(n.data),e=>e.charCodeAt(0))],n.name):null}var ge={devicesChanged:()=>{},restart:()=>{},stopped:e=>{}},_e=null;le?.addEventListener(`phreak`,e=>{e.type===`meters`?_e?.report(e):e.type===`devices`?ge.devicesChanged():e.type===`restart`?ge.restart():ge.stopped(e.why)});function ve(e){let t=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}function ye(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return new Float32Array(n.buffer)}var be=class e{ctx;onMeters=()=>{};onLooper=()=>{};onPedalActivity=()=>{};onProbe=()=>{};onProbeSet=()=>{};onAmpActivity=()=>{};status;pedalDevices=Array.from({length:4},()=>[]);ampDevices=[];engineLatencyFrames=0;cabOn=!1;dry=new Float32Array(4096);tuning=!1;startedAt=performance.now();dropoutsBefore=0;statusTimer;constructor(e){this.status=e;let t=e.sampleRate,n=new OfflineAudioContext(1,1,t),r=performance.now(),i=()=>this.latency();this.ctx={sampleRate:t,get currentTime(){return(performance.now()-r)/1e3},get baseLatency(){return i().baseMs/1e3},get outputLatency(){return i().outputMs/1e3},decodeAudioData:e=>n.decodeAudioData(e)},this.dropoutsBefore=e.dropouts,this.statusTimer=window.setInterval(()=>{fe({type:`status`}).then(e=>{this.status=e},()=>{})},500)}static async start(t){let n=await fe({type:`start`,input:t.inputDeviceId??``,output:t.outputDeviceId??``,channel:t.inputChannel,buffer:t.bufferFrames??64,noInput:t.noInput??!1});return _e=new e(n),_e}async stop(){clearInterval(this.statusTimer),_e===this&&(_e=null),await fe({type:`stop`})}report(e){e.pedalActivity.forEach((e,t)=>{let n=this.pedalDevices[t];e.length>0&&n.length===e.length&&this.onPedalActivity(t,{devices:n,values:Float32Array.from(e)})}),e.ampActivity.length>0&&this.ampDevices.length===e.ampActivity.length&&this.onAmpActivity({devices:this.ampDevices,values:Float32Array.from(e.ampActivity),power:e.ampPower,supply:e.ampSupply}),e.probe&&this.onProbe(e.probe.slot,e.probe.node,ye(e.probe.samples)),e.dry&&(this.dry=ye(e.dry)),this.onLooper({...e.looper,state:ee[e.looper.state]??`off`}),this.onMeters(e)}send(e){return fe(e).catch(()=>null)}sendForLatency(e){this.send(e).then(e=>{e&&(this.engineLatencyFrames=e.latency)})}load(e){return fe(e).catch(e=>({error:e.message,latency:this.engineLatencyFrames,devices:[]}))}get hasInput(){return this.status.input!==``}inputChannelCount(){return this.status.inputChannels}inputLabel(){return this.status.input}async setInput(e,t){await this.send({type:`channel`,channel:t})}setOutputDevice(){return Promise.reject(Error(`start the rig again for another output`))}playSample(e){this.send({type:`sample`,data:e?ve(e):``})}startTuner(){return this.tuning||(this.tuning=!0,this.dry=new Float32Array(4096),this.send({type:`tuner`,on:!0})),{getFloatTimeDomainData:e=>e.set(this.dry.subarray(0,e.length))}}stopTuner(){this.tuning=!1,this.send({type:`tuner`,on:!1})}setParam(e,t){this.send({type:`param`,id:e,value:t})}setTone(e,t,n){this.send({type:`tone`,treble:e,mid:t,bass:n})}async loadPedal(e,t,n){let r=await this.load({type:`pedal-load`,slot:e,netlist:t,knobs:n});return this.engineLatencyFrames=r.latency,r.error||(this.pedalDevices[e]=r.devices),r.error??null}unloadPedal(e){this.pedalDevices[e]=[],this.sendForLatency({type:`pedal-unload`,slot:e})}setPedalEnabled(e,t){this.sendForLatency({type:`pedal-enable`,slot:e,on:t})}setPedalControl(e,t,n){this.send({type:`pedal-control`,slot:e,index:t,value:n})}movePedal(e,t){let[n]=this.pedalDevices.splice(e,1);this.pedalDevices.splice(t,0,n),this.sendForLatency({type:`pedal-move`,from:e,to:t})}setProbe(e,t){this.send({type:`pedal-probe`,slot:e,node:t??``}).then(n=>this.onProbeSet(e,t??``,n?.ok??!1))}async loadAmp(e,t){let n=await this.load({type:`amp-load`,netlist:e,knobs:t});return this.engineLatencyFrames=n.latency,n.error||(this.ampDevices=n.devices),n.error??null}unloadAmp(){this.ampDevices=[],this.send({type:`amp-unload`})}setAmpControl(e,t){this.send({type:`amp-control`,index:e,value:t})}setFxEnabled(e,t){this.send({type:`fx-enable`,fx:e,on:t})}setFxControl(e,t,n){this.send({type:`fx-control`,fx:e,index:t,value:n})}looperEnable(e){this.send({type:`looper-enable`,on:e})}looperCommand(e){this.send({type:`looper-cmd`,cmd:e})}looperGain(e){this.send({type:`looper-gain`,gain:e})}setCab(e){this.cabOn=e!==null;let t=e?Array.from({length:Math.min(2,e.numberOfChannels)},(t,n)=>ve(e.getChannelData(n))):null;this.send({type:`cab`,channels:t,sampleRate:e?.sampleRate??0})}get cabEnabled(){return this.cabOn}latency(){let e=e=>e/this.status.sampleRate*1e3;return{baseMs:e(this.status.buffer),outputMs:e(this.status.outputLatency),inputMs:this.hasInput?e(this.status.inputLatency):null,engineMs:e(this.engineLatencyFrames)}}async measureLoopback(){let{samples:e}=await fe({type:`loopback`});return e/this.status.sampleRate*1e3}glitchStats(){return{dropouts:Math.max(0,this.status.dropouts-this.dropoutsBefore),runningSeconds:(performance.now()-this.startedAt)/1e3}}resetGlitchStats(){this.dropoutsBefore=this.status.dropouts,this.startedAt=performance.now()}capture(){return Promise.reject(Error(`captures are for the dev server`))}},xe=270,Se=-135,Ce={disc:{still:`<circle class="knob-body" r="30" />`,turns:`<line class="knob-pointer" x1="0" y1="-12" x2="0" y2="-27" />`,shadow:30},goldcap:{still:`<circle class="knob-skirt" r="31" /><circle class="knob-gold" r="20" />`,turns:`<line class="knob-gold-line" x1="0" y1="-6" x2="0" y2="-19" /><line class="knob-skirt-line" x1="0" y1="-22" x2="0" y2="-30" />`,shadow:31},chicken:{still:``,turns:`<path class="knob-chicken" d="M0 -34 C 8 -24 15 -10 16 4 A 16 16 0 1 1 -16 4 C -15 -10 -8 -24 0 -34 Z" />
            <line class="knob-chicken-line" x1="0" y1="-30" x2="0" y2="-12" />`,shadow:17},skirted:{still:`<circle class="knob-skirt" r="34" /><circle class="knob-knurl" r="19" /><circle class="knob-top" r="13" />`,turns:`<line class="knob-skirt-line" x1="0" y1="-7" x2="0" y2="-17" />`,shadow:34}};function we(){if(document.getElementById(`knob-defs`))return;let e=e=>e.map((t,n)=>`<stop offset="${n/(e.length-1)}" stop-color="${t}" />`).join(``),t=(t,n)=>`<radialGradient id="${t}" cx="0.36" cy="0.28" r="0.85">${e(n)}</radialGradient>`,n=(t,n)=>`<linearGradient id="${t}" x1="0.2" y1="0" x2="0.8" y2="1">${e(n)}</linearGradient>`;document.body.insertAdjacentHTML(`beforeend`,`<svg id="knob-defs" width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
    ${t(`knob-black`,[`#5a5a5a`,`#222`,`#0a0a0a`,`#000`])}
    ${t(`knob-cream`,[`#fffaf0`,`#efe3c4`,`#bfae86`])}
    ${t(`knob-oxblood`,[`#b0525a`,`#6a1c26`,`#3a0c12`,`#22060a`])}
    ${t(`knob-teal`,[`#8fe0e4`,`#2f9aa3`,`#17646c`,`#0c4047`])}
    ${n(`knob-gold`,[`#fbeeb8`,`#d9b45a`,`#f1d98c`,`#a37c26`,`#d6b25c`])}
    ${n(`knob-silver`,[`#ffffff`,`#b9bdc3`,`#eef0f2`,`#7d8187`,`#c9ccd1`])}
  </defs></svg>`)}function Te([e,t],n,r){let i=``;for(let a=e;a<=t;a++){let o=Se+(a-e)/(t-e)*xe;if(r)i+=`<text transform="rotate(${-o}) translate(0 ${-n})">${a}</text>`;else{let e=(o-90)*Math.PI/180;i+=`<text x="${(n*Math.cos(e)).toFixed(1)}" y="${(n*Math.sin(e)).toFixed(1)}">${a}</text>`}}return i}var Ee=class{el;onChange=()=>{};v;spec;cap;arc;readout;constructor(e){this.spec=e,this.v=e.value,this.el=document.createElement(`div`),this.el.className=`knob knob-${e.cap??`disc`}`;let t=Ce[e.cap??`disc`],n=e.cap===`skirted`;e.dial&&this.el.classList.add(`knob-dialled`),we(),this.el.innerHTML=`
      <svg viewBox="-50 -50 100 100" aria-hidden="true">
        <path class="knob-track" d="${De(Se,135)}" />
        <path class="knob-arc" />
        ${e.dial&&!n?`<g class="knob-dial">${Te(e.dial,43,!1)}</g>`:``}
        ${e.dial&&n?`<line class="knob-index" x1="0" y1="-37" x2="0" y2="-46" />`:``}
        <circle class="knob-shadow" r="${t.shadow}" cy="4" />
        ${t.still}
        <g class="knob-cap">${t.turns}${e.dial&&n?`<g class="knob-dial">${Te(e.dial,27.5,!0)}</g>`:``}</g>
      </svg>
      <div class="knob-label"></div>
      <div class="knob-value"></div>`,this.el.querySelector(`.knob-label`).textContent=e.label,this.el.tabIndex=0,this.el.setAttribute(`role`,`slider`),this.el.setAttribute(`aria-label`,e.label),this.el.setAttribute(`aria-valuemin`,String(e.min)),this.el.setAttribute(`aria-valuemax`,String(e.max)),this.cap=this.el.querySelector(`.knob-cap`),this.arc=this.el.querySelector(`.knob-arc`),this.readout=this.el.querySelector(`.knob-value`),this.bind(),this.render()}get value(){return this.v}set(e,t=!0){let n=this.spec.step??0,r=Math.min(this.spec.max,Math.max(this.spec.min,e));n>0&&(r=Math.round(r/n)*n),r!==this.v&&(this.v=r,this.render(),t&&this.onChange(this.v))}get range(){return this.spec.max-this.spec.min}bind(){let e=0;this.el.addEventListener(`pointerdown`,t=>{this.el.setPointerCapture(t.pointerId),e=t.clientY,this.el.focus()}),this.el.addEventListener(`pointermove`,t=>{if(!this.el.hasPointerCapture(t.pointerId))return;let n=t.shiftKey?800:200;this.set(this.v+(e-t.clientY)/n*this.range),e=t.clientY}),this.el.addEventListener(`dblclick`,()=>this.set(this.spec.defaultValue)),this.el.addEventListener(`wheel`,e=>{e.preventDefault(),this.set(this.v-Math.sign(e.deltaY)*this.range*(e.shiftKey?.005:.02))},{passive:!1}),this.el.addEventListener(`keydown`,e=>{let t=e.shiftKey?.01:.05;if(e.key===`ArrowUp`||e.key===`ArrowRight`)this.set(this.v+this.range*t);else if(e.key===`ArrowDown`||e.key===`ArrowLeft`)this.set(this.v-this.range*t);else if(e.key===`Home`)this.set(this.spec.min);else if(e.key===`End`)this.set(this.spec.max);else return;e.preventDefault()})}render(){let e=(this.v-this.spec.min)/this.range,t=Se+e*xe;this.cap.setAttribute(`transform`,`rotate(${t})`),this.arc.setAttribute(`d`,e>.001?De(Se,t):``);let n=this.spec.format?this.spec.format(this.v):this.v.toFixed(1);this.readout.textContent=n,this.el.setAttribute(`aria-valuenow`,String(this.v)),this.el.setAttribute(`aria-valuetext`,n)}};function De(e,t){let n=e=>{let t=(e-90)*Math.PI/180;return`${(40*Math.cos(t)).toFixed(2)} ${(40*Math.sin(t)).toFixed(2)}`},r=+(t-e>180);return`M ${n(e)} A 40 40 0 ${r} 1 ${n(t)}`}var Oe=`* Round fuzz: the classic two-transistor silicon (NPN) fuzz, negative ground.
* Classic topology: Q1 common-emitter into Q2, 100k DC feedback from Q2's
* emitter to Q1's base, Fuzz pot sets how much of Q2's emitter resistance
* the 20u cap bypasses. Values follow the common BC108-era build.
*
*@pedal name="Fuzz Face (silicon)" based="Dallas Arbiter Fuzz Face (silicon)" oversample=4
*@control fuzz label="Fuzz" taper=lin default=1.0
*@control volume label="Volume" taper=audio default=0.6
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal (a round fuzz
* is famously sensitive to what drives it).
Vin src 0 0
Rpickup src in 6k

Vcc vcc 0 DC 9

C1 in b1 2.2u
Q1 c1 b1 0 SI70
R1 vcc c1 33k

Q2 c2 c1 e2 SI120
R2 c2 j 470
R3 j vcc 8.2k
R4 e2 b1 100k

* Fuzz: wiper at the top (pos=1) bypasses all of Q2's emitter resistor.
XFUZZ e2 fw 0 POT R=1k pos={fuzz}
C3 fw 0 20u

C2 j va 10n
XVOL va out 0 POT R=500k pos={volume}
* Amp input impedance.
Rload out 0 1meg

* Silicon small-signal NPNs (BC108-ish) with the classic hFE pairing.
.model SI70  NPN(IS=1.8e-14 BF=70  BR=5)
.model SI120 NPN(IS=1.8e-14 BF=120 BR=5)

* Schematic drawing for the viewer.
*@sch flag 0 352 IN
*@sch sym res 96 336 R90 Rpickup
*@sch wire 80 352 128 352
*@sch sym cap 192 336 R90 C1
*@sch wire 192 352 256 352
*@sch sym npn 256 304 R0 Q1
*@sch wire 320 400 320 432
*@sch flag 320 432 0
*@sch sym res 304 144 R0 R1
*@sch wire 320 128 320 160
*@sch flag 320 128 9V
*@sch wire 320 240 320 304
*@sch wire 320 304 448 304
*@sch sym npn 448 256 R0 Q2
*@sch sym res 496 160 R0 R2
*@sch sym res 496 64 R0 R3
*@sch wire 512 48 512 80
*@sch flag 512 48 9V
*@sch wire 512 160 512 176
*@sch wire 512 176 688 176
*@sch sym cap 752 160 R90 C2
*@sch wire 752 176 816 176
*@sch sym pot 800 160 R0 XVOL
*@sch wire 816 256 816 288
*@sch flag 816 288 0
*@sch wire 864 224 1088 224
*@sch flag 1088 224 OUT
*@sch sym res 960 208 R0 Rload
*@sch wire 976 304 976 336
*@sch flag 976 336 0
*@sch wire 512 352 512 416
*@sch sym pot 496 400 R0 XFUZZ
*@sch wire 512 496 512 528
*@sch flag 512 528 0
*@sch wire 560 464 624 464
*@sch sym cap 608 464 R0 C3
*@sch wire 624 528 624 560
*@sch flag 624 560 0
*@sch wire 224 352 224 624
*@sch wire 224 624 304 624
*@sch sym res 400 608 R90 R4
*@sch wire 384 624 448 624
*@sch wire 448 624 448 384
*@sch wire 448 384 512 384

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param fuzz=1.0
.param volume=0.165
.end
`,ke=`* Round fuzz, germanium (the 1966-68 originals: AC128 / NKT275): the same
* two-transistor circuit as the silicon one, but PNP germanium on a
* positive ground - the battery's + is ground and the collectors sit at
* -9 V. Germanium's ~0.2 V junctions and softer knee give the warmer,
* rounder fuzz of late-60s and early-70s rock. Q1 common-emitter into Q2,
* 100k DC feedback from Q2's emitter to Q1's base, Fuzz sets how much of
* Q2's emitter resistance the 20u cap bypasses. hFE ~70 / ~120.
* Germanium leakage (which real units are biased around) isn't modelled.
*
*@pedal name="Fuzz Face (germanium)" based="Dallas Arbiter Fuzz Face (germanium)" oversample=4
*@control fuzz label="Fuzz" taper=lin default=1.0
*@control volume label="Volume" taper=audio default=0.6
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal (a round fuzz
* is famously sensitive to what drives it).
Vin src 0 0
Rpickup src in 6k

* Positive ground: the supply sits 9 V below ground.
Vcc vcc 0 DC -9

C1 in b1 2.2u
Q1 c1 b1 0 GE70
R1 vcc c1 33k

Q2 c2 c1 e2 GE120
R2 c2 j 470
R3 j vcc 8.2k
R4 e2 b1 100k

* Fuzz: wiper at the top (pos=1) bypasses all of Q2's emitter resistor.
XFUZZ e2 fw 0 POT R=1k pos={fuzz}
C3 fw 0 20u

C2 j va 10n
XVOL va out 0 POT R=500k pos={volume}
* Amp input impedance.
Rload out 0 1meg

* Germanium PNPs (AC128-ish): Is set for ~0.2 V Vbe at 1 mA, classic
* hFE pairing.
.model GE70  PNP(IS=4e-7 BF=70  BR=4)
.model GE120 PNP(IS=4e-7 BF=120 BR=4)

* Schematic drawing for the viewer.
*@sch flag 0 352 IN
*@sch sym res 96 336 R90 Rpickup
*@sch wire 80 352 128 352
*@sch sym cap 192 336 R90 C1
*@sch wire 192 352 256 352
*@sch sym pnp 256 304 R0 Q1
*@sch wire 320 400 320 432
*@sch flag 320 432 0
*@sch sym res 304 144 R0 R1
*@sch wire 320 128 320 160
*@sch flag 320 128 -9V
*@sch wire 320 240 320 304
*@sch wire 320 304 448 304
*@sch sym pnp 448 256 R0 Q2
*@sch sym res 496 160 R0 R2
*@sch sym res 496 64 R0 R3
*@sch wire 512 48 512 80
*@sch flag 512 48 -9V
*@sch wire 512 160 512 176
*@sch wire 512 176 688 176
*@sch sym cap 752 160 R90 C2
*@sch wire 752 176 816 176
*@sch sym pot 800 160 R0 XVOL
*@sch wire 816 256 816 288
*@sch flag 816 288 0
*@sch wire 864 224 1088 224
*@sch flag 1088 224 OUT
*@sch sym res 960 208 R0 Rload
*@sch wire 976 304 976 336
*@sch flag 976 336 0
*@sch wire 512 352 512 416
*@sch sym pot 496 400 R0 XFUZZ
*@sch wire 512 496 512 528
*@sch flag 512 528 0
*@sch wire 560 464 624 464
*@sch sym cap 608 464 R0 C3
*@sch wire 624 528 624 560
*@sch flag 624 560 0
*@sch wire 224 352 224 624
*@sch wire 224 624 304 624
*@sch sym res 400 608 R90 R4
*@sch wire 384 624 448 624
*@sch wire 448 624 448 384
*@sch wire 448 384 512 384

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param fuzz=1.0
.param volume=0.165
.end
`,Ae=`* The classic green overdrive (the '808 circuit): emitter-follower input buffer, op-amp
* clipping amplifier with anti-parallel silicon diodes in its feedback loop,
* 1k/0.22u low-pass, active tone stage, Level pot, emitter-follower output.
* Topology and values follow the original as analysed by ElectroSmash and
* drawn in Barbarach's LTspice model; op-amps are a single-pole macromodel
* (100 dB open-loop gain, ~3 MHz gain-bandwidth, outputs clamp ~1 V from the
* rails), standing in for the JRC4558.
*
*@pedal name="Ibanez TS808 Tube Screamer" based="Ibanez TS808 Tube Screamer" oversample=4
*@control drive label="Overdrive" taper=audio default=0.3
*@control tone label="Tone" taper=lin default=0.5
*@control level label="Level" taper=audio default=0.8
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

* Supply and the 4.5 V reference.
Vcc vcc 0 DC 9
R16 vcc vref 10k
R17 vref 0 10k
C9 vref 0 47u

* Input buffer (emitter follower).
R1 in n2 1k
C1 n2 b1 20n
R2 b1 vref 510k
Q1 vcc b1 e1 Q2SC1815
R3 e1 0 10k

* Clipping amplifier: gain 1 + (51k + Drive) / 4.7k, diodes in the loop.
C2 e1 p1 1u
R4 p1 vref 10k
XU1 p1 m1 o1 vcc 0 OPAMP
R6 m1 g1 4.7k
C3 g1 0 47n
C11 o1 m1 51p
D1 m1 o1 D1N4148
D3 o1 m1 D1N4148
R5 m1 dr 51k
* Drive pot wired as a variable resistor (wiper tied to one end).
XDRIVE dr dr o1 POT R=500k pos={drive}

* Tone: 1k/0.22u low-pass into IC1b; the Tone pot runs from IC1b's (-)
* input (pos=1, treble) to its (+) input (pos=0, bass), wiper to 220R + 0.22u.
R7 o1 p2 1k
C6 p2 0 220n
R18 p2 vref 10k
XU2 p2 m2 o2 vcc 0 OPAMP
R8 o2 m2 1k
XTONE m2 tw p2 POT R=20k pos={tone}
C10 tw t2 220n
R9 t2 0 220

* Level and output buffer.
C5 o2 c5 1u
R10 c5 lv 1k
XLEVEL lv lw 0 POT R=100k pos={level}
C7 lw b2 100n
R12 b2 vref 1meg
Q2 vcc b2 e2 Q2SC1815
R13 e2 0 10k
R14 e2 ob 100
C8 ob out 10u
R15 out 0 10k
* Amp input impedance.
Rload out 0 1meg

.model D1N4148 D(IS=2.52n N=1.752 RS=0.568)
.model Q2SC1815 NPN(IS=1e-14 BF=250 BR=3)
.model DCLAMP D(IS=1e-14 N=1)

* Op-amp macromodel: gain stage with a dominant pole at ~30 Hz
* (100k x 30 Hz = 3 MHz GBW), unity buffer, 75R output, rail clamps.
.subckt OPAMP inp inn out vcc vee
E1 g1 0 inp inn 100k
R1 g1 g2 1k
C1 g2 0 5.3u
E2 o1 0 g2 0 1
Rout o1 out 75
Vhi rhi vcc DC -1.5
Vlo rlo vee DC 1.5
Dhi out rhi DCLAMP
Dlo rlo out DCLAMP
.ends

* Schematic drawing for the viewer (laid out for this file; check with tools/check_sch.py).
*@sch flag 0 0 IN
*@sch sym res 96 -16 R90 RPICKUP
*@sch sym res 176 -16 R90 R1
*@sch sym cap 224 -16 R90 C1
*@sch wire 224 0 288 0
*@sch sym res 240 -16 R0 R2
*@sch flag 256 80 Vref
*@sch sym npn 288 -48 R0 Q1
*@sch flag 352 -48 9V
*@sch sym res 336 32 R0 R3
*@sch flag 352 128 0
*@sch wire 352 48 496 48
*@sch sym polcap 560 32 R90 C2
*@sch wire 560 48 640 48
*@sch sym res 576 32 R0 R4
*@sch flag 592 128 Vref
*@sch sym opamp 672 -32 R0 XU1
*@sch wire 672 0 672 -16
*@sch flag 672 -16 9V
*@sch wire 672 64 672 96
*@sch flag 672 96 0
*@sch sym res 656 -64 R90 R6
*@sch sym cap 560 -64 R90 C3
*@sch flag 496 -48 0
*@sch wire 640 16 640 -288
*@sch wire 704 32 880 32
*@sch wire 832 32 832 -288
*@sch sym cap 704 -112 R90 C11
*@sch wire 704 -96 832 -96
*@sch sym diode 656 -144 R270 D1
*@sch wire 640 -160 656 -160
*@sch wire 720 -160 832 -160
*@sch sym diode 720 -240 R90 D3
*@sch wire 640 -224 656 -224
*@sch wire 720 -224 832 -224
*@sch sym res 736 -304 R90 R5
*@sch wire 720 -288 736 -288
*@sch sym pot 720 -272 R270 XDRIVE
*@sch wire 816 -288 832 -288
*@sch wire 784 -336 736 -336
*@sch wire 736 -336 736 -288
*@sch sym res 976 16 R90 R7
*@sch wire 960 32 1216 32
*@sch sym cap 992 32 R0 C6
*@sch flag 1008 96 0
*@sch sym res 1072 16 R0 R18
*@sch flag 1088 112 Vref
*@sch wire 960 32 960 240
*@sch sym opamp 1248 112 M180 XU2
*@sch wire 1248 16 1248 -16
*@sch flag 1248 -16 0
*@sch wire 1248 80 1248 112
*@sch flag 1248 112 9V
*@sch wire 1216 64 1216 240
*@sch sym res 1312 144 R90 R8
*@sch wire 1296 160 1328 160
*@sch wire 1328 48 1328 160
*@sch sym pot 1056 224 R90 XTONE
*@sch wire 1040 240 1216 240
*@sch sym cap 976 288 R0 C10
*@sch sym res 976 336 R0 R9
*@sch flag 992 432 0
*@sch wire 1280 48 1360 48
*@sch sym polcap 1424 32 R90 C5
*@sch sym res 1520 32 R90 R10
*@sch wire 1504 48 1520 48
*@sch sym pot 1504 32 R0 XLEVEL
*@sch flag 1520 128 0
*@sch sym cap 1632 80 R90 C7
*@sch wire 1632 96 1664 96
*@sch sym res 1632 80 R0 R12
*@sch flag 1648 176 Vref
*@sch sym npn 1664 48 R0 Q2
*@sch flag 1728 48 9V
*@sch sym res 1712 128 R0 R13
*@sch flag 1728 224 0
*@sch sym res 1824 128 R90 R14
*@sch sym polcap 1872 128 R90 C8
*@sch wire 1872 144 1904 144
*@sch sym res 1872 128 R0 R15
*@sch flag 1888 224 0
*@sch flag 1904 144 OUT
*@sch sym res 80 224 R0 R16
*@sch flag 96 240 9V
*@sch flag 96 320 Vref
*@sch sym res 80 304 R0 R17
*@sch flag 96 400 0
*@sch wire 96 320 160 320
*@sch sym polcap 144 320 R0 C9
*@sch flag 160 384 0

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param drive=0.0612
.param tone=0.5
.param level=0.4896
.end
`,je=`* The famous gold 'horse' transparent overdrive. Values from the original circuit as published in
* Tiburonboy's symbolic MNA analysis (which splits it into paths for
* superposition; joined back into one circuit here, its AC grounds tied
* to the 4.5 V reference) and ElectroSmash's analysis.
*
* Input buffer -> gain stage whose gain pot is one gang of a dual 100k;
* the other gang pans a clean path into the summing amp, less of it as
* gain rises. Gain-stage output -> 1k -> 1N34A germanium diodes to Vref ->
* summing amp (with two clean paths) -> active treble shelf -> the
* Output pot. TL072s on the charge pump's +18 V / -9 V rails, biased
* at 4.5 V: about +-13 V of swing, the famous clean headroom.
*
*@pedal name="Klon Centaur" based="Klon Centaur" oversample=4
*@control gain label="Gain" taper=lin default=0.3
*@control treble label="Treble" taper=lin default=0.5
*@control output label="Output" taper=lin default=0.5
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Supplies: 9 V battery, the charge pump's +18 V and -9 V, 4.5 V reference.
Vpos vpos 0 DC 18
Vneg vneg 0 DC -9
Vref vref 0 DC 4.5

* Input buffer.
R1 in n3 10k
C1 n3 ib 100n
R2 ib vref 1meg
XU1A ib bo bo vpos vneg OPAMP

* Gain stage (non-inverting). Gain gang A: ends at the + input's
* shunt (g4) and the feedback leg (g5), wiper on Vref.
C3 bo e3 100n
R6 e3 g4 10k
C5 e3 g4 68n
XGAINA g5 vref g4 POT R=100k pos={gain}
R10 g6 g5 2k
R11 gm g6 15k
C7 gm g6 82n
R12 go gm 422k
C8 go gm 390p
XU1B g4 gm go vpos vneg OPAMP

* Clean path 1 through gain gang B: as gain rises the wiper moves to Vref.
R5 e3 c14 5.1k
C4 e3 c14 68n
R8 c14 vref 1.5k
C6 c14 c15 390n
R9 c15 vref 1k
XGAINB vref c16 c14 POT R=100k pos={gain}

* Clipping: germanium diodes to Vref.
C9 go d9 1u
R13 d9 dclip 1k
D2 dclip vref D1N34A
D3 vref dclip D1N34A
C10 dclip d11 1u

* Summing amplifier (inverting) mixing the clipped path and both clean paths.
R16 d11 sum 47k
C11 d11 d17 2.2n
R15 d17 c16 22k
R17 sum c16 27k
R18 c16 d18 12k
C12 sum d18 27n
R7 e3 c13 1.5k
C16 c13 vref 1u
R24 sum c13 15k
R20 so sum 392k
C13 so sum 820p
XU2A vref sum so vpos vneg OPAMP

* Treble: active high shelf (inverting).
R21 so t4 1.8k
XTREBLE t4 tw t6 POT R=10k pos={treble}
C14 tm tw 3.9n
R22 tm so 100k
R241 to tm 100k
R23 to t6 4.7k
XU2B vref tm to vpos vneg OPAMP

* Output: the treble stage drives the Output pot; 560R and the output cap.
* (The analysis's 68k/100k belong to the bypass path's leakage, not here.)
XOUTPUT to vw vref POT R=10k pos={output}
R25 vw v8 560
C15 v8 out 4.7u
* Amp input impedance.
Rload out 0 1meg

* 1N34A germanium point-contact diode.
.model D1N34A D(IS=2.6u N=1.6 RS=1)
.model DCLAMP D(IS=1e-14 N=1)

* Op-amp macromodel (TL072-ish): 100 dB, ~3 MHz GBW, outputs clamp ~1 V
* from the rails.
.subckt OPAMP inp inn out vcc vee
E1 g1 0 inp inn 100k
R1 g1 g2 1k
C1 g2 0 5.3u
E2 o1 0 g2 0 1
Rout o1 out 75
Vhi rhi vcc DC -1.5
Vlo rlo vee DC 1.5
Dhi out rhi DCLAMP
Dlo rlo out DCLAMP
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param gain=0.3
.param treble=0.5
.param output=0.5
.end
`,Me=`* The classic US four-stage fuzz, 1976-77 'version 3', from
* ElectroSmash's analysis and its parts list: four common-emitter stages
* (2N5088/BC239-class NPNs), two of them clipping through 1N914 pairs,
* and the passive tone stack with its 1 kHz scoop.
* Placement of the last 100k/10k (output-stage base divider) is inferred
* from the parts list: every other part is accounted for.
*
*@pedal name="Big Muff Pi" based="Electro-Harmonix Big Muff Pi" oversample=4
*@control sustain label="Sustain" taper=lin default=0.6
*@control tone label="Tone" taper=lin default=0.5
*@control volume label="Volume" taper=lin default=0.4
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vcc vcc 0 DC 9

* Input booster (Q1): 39k input, shunt feedback, Miller cap.
C1 in i1 1u
R2 i1 b1 39k
R14 b1 0 47k
Q1 c1 b1 e1 NPN5088
R22 e1 0 100
R13 vcc c1 10k
R9 c1 b1 470k
C10 c1 b1 470p

* Sustain: how hard the clipping stages are hit (1k keeps a floor).
C5 c1 s1 100n
XSUSTAIN s1 sw s2 POT R=100k pos={sustain}
R23 s2 0 1k

* First clipping stage (Q2).
C13 sw i2 100n
R11 i2 b2 10k
R20 b2 0 100k
Q2 c2 b2 e2 NPN5088
R21 e2 0 150
R19 vcc c2 10k
R17 c2 b2 470k
C11 c2 b2 470p
C6 c2 dc2 1u
D1 dc2 b2 D1N914
D2 b2 dc2 D1N914

* Second clipping stage (Q3).
C3 c2 i3 100n
R12 i3 b3 10k
R16 b3 0 100k
Q3 c3 b3 e3 NPN5088
R10 e3 0 150
R6b vcc c3 15k
R15 c3 b3 470k
C12 c3 b3 470p
C7 c3 dc3 1u
D3 dc3 b3 D1N914
D4 b3 dc3 D1N914

* Tone: low-pass (39k/10n) and high-pass (4n/22k) blended by the pot.
R8 c3 lp 39k
C8 lp 0 10n
C9 c3 hp 4n
R5 hp 0 22k
XTONE hp tw lp POT R=100k pos={tone}

* Output stage (Q4): plain common emitter, ~13 dB.
C2 tw b4 100n
R3 vcc b4 100k
R18 b4 0 10k
Q4 c4 b4 e4 NPN5088
R4 e4 0 3.3k
R6 vcc c4 15k
C4 c4 v1 1u
XVOLUME v1 out 0 POT R=100k pos={volume}
* Amp input impedance.
Rload out 0 1meg

.model D1N914 D(IS=2.52n N=1.752 RS=0.568)
.model NPN5088 NPN(IS=1e-14 BF=500 BR=5)

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param sustain=0.6
.param tone=0.5
.param volume=0.4
.end
`,Ne=`* The classic one-transistor linear power booster: one NPN in common emitter,
* the classic clean boost (gain ~ Rc/Re = 10k/390R, about +28 dB flat out).
* Values per ElectroSmash's analysis of the original: 430k/43k base divider, 10k
* collector, 390R emitter, 100n in and out, 100k Volume. 2N5088 stands in
* for the original 2N5133 (both high-gain small-signal NPNs).
*
*@pedal name="EHX LPB-1" based="Electro-Harmonix LPB-1" oversample=4
*@control volume label="Volume" taper=audio default=0.5
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

Vcc vcc 0 DC 9

C1 in b 100n
R1 vcc b 430k
R2 b 0 43k
Q1 c b e Q2N5088
R3 vcc c 10k
R4 e 0 390

* Volume: the boost's output level into the amp.
C2 c v 100n
XVOLUME v out 0 POT R=100k pos={volume}
* Amp input impedance.
Ramp out 0 1meg

.model Q2N5088 NPN(IS=5.9e-15 BF=600 BR=4)

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param volume=0.1545
.end
`,Pe=`* The 1960s British treble booster: one OC44 germanium PNP in
* common emitter on a positive ground. The tiny 5n input cap passes mostly
* treble and upper mids, so it boosts the top and pushes a British head or class-A combo
* into a fat, cutting lead: Brian May, Tony Iommi, Rory Gallagher, and the
* British blues of the '60s. Values per the original: 5n input, 470k/68k
* base divider, 10k collector, 3.9k emitter with 47u bypass, 10n out,
* Boost 10k at the output.
*
*@pedal name="Dallas Rangemaster" based="Dallas Rangemaster" oversample=4
*@control boost label="Boost" taper=audio default=0.7
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

* Positive ground: the supply sits 9 V below ground.
Vcc vcc 0 DC -9

C1 in b 5n
R1 b vcc 470k
R2 b 0 68k
Q1 c b e OC44
R3 c vcc 10k
R4 e 0 3.9k
C2 e 0 47u

* Boost: the output level.
C3 c v 10n
XBOOST v out 0 POT R=10k pos={boost}
* Amp input impedance.
Ramp out 0 1meg

* Germanium PNP (OC44-ish): ~0.2 V Vbe at 1 mA, hFE ~90.
.model OC44 PNP(IS=4e-7 BF=90 BR=4)

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param boost=0.3385
.end
`,Fe=`* The classic wah (the late-60s V846 circuit), wired as R.G.
* Keen describes it in "The Technology of Wah Pedals". Q1 is a common-
* emitter stage (22k collector, 390R emitter: gain ~36) that biases itself
* from its own collector through 470k / 82k, the current reaching its base
* through the inductor (|| 33k, which sets the Q) and 1.5k; a 4.7u grounds
* the inductor's far end for audio. The rocker pot is a volume divider on
* Q1's collector; Q2, an emitter follower, buffers its wiper and drives a
* 0.01u into the inductor / 1.5k junction: a capacitor whose apparent size
* the pot sets (Miller effect), tuning the inductor's resonance. Output
* from Q1's collector. Later versions' input buffer is left out (the 68k input
* is the classic, slightly tone-sucking original front end).
*
*@pedal name="Vox V846 Wah" based="Vox V846 wah" oversample=4
*@control wah label="Wah" taper=revaudio default=0.5
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

Vcc vcc 0 DC 9

* Input: 0.01u and 68k into Q1's base.
C1 in i1 10n
R1 i1 b1 68k

* Q1: common emitter, biased from its own collector.
Q1 c1 b1 e1 QWAH
R3 vcc c1 22k
R4 e1 0 390
R6 c1 t2 470k
R8 t2 0 82k
C3 t2 0 4.7u

* The tank: 1.5k from Q1's base to the junction, then the inductor (with
* ~60R of winding) || 33k down to the bypassed bias node.
R2 b1 t1 1.5k
L1 t1 tl 500m
RL tl t2 60
R7 t1 t2 33k

* The rocker: a volume divider on Q1's collector; Q2 buffers the wiper.
* Lug a is the ground end, so toe down (pos 1) takes the least signal: the
* smallest capacitor, the highest note. The rocker only turns the pot
* through part of its travel; the two fixed resistors stand in for those
* end stops (about 450 Hz heel down, 1.6 kHz toe down).
C4 c1 ptop 220n
RTOP ptop pt 30k
XWAH pb pw pt POT R=100k pos={wah}
RBOT pb 0 3.3k
C6 pw b2 220n
R5 c1 b2 470k
Q2 q2c b2 e2 QWAH
R9 vcc q2c 1k
R10 e2 0 10k
* ... and drives the 0.01u into the tank: the variable capacitor.
C2 e2 t1 10n

* Out from Q1's collector.
C5 c1 out 220n
* Amp input impedance.
Ramp out 0 1meg

* High-gain small-signal NPNs (MPSA18 / BC109 class).
.model QWAH NPN(IS=1e-14 BF=500 BR=4)

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param wah=0.8455
.end
`,Ie=`* The 1968 photocell vibe: a four-stage phaser built from
* transistor phase splitters, each tuned by a light-dependent resistor
* around one lamp driven by a slow oscillator: the throb of late-60s and
* 70s psychedelic and blues-rock records.
* A DSP model (engine/fx/PhotoVibe.cpp) after the DAFx-19 grey-box paper,
* not a solved circuit: the lamp, LDRs and their housing are measured
* behaviour there too. Chorus mixes the dry signal back in; Vibrato is
* the pure pitch wobble.
*
*@pedal name="Uni-Vibe" based="Shin-ei Uni-Vibe" dsp=photovibe
*@control speed label="Speed" taper=lin default=0.35
*@control intensity label="Intensity" taper=lin default=0.6
*@control volume label="Volume" taper=lin default=0.5
*@control mode label="Mode" taper=lin default=0 positions="Chorus,Vibrato"
`,Le=`* The classic orange four-stage phaser, 1974 'script' circuit (no R28 feedback resistor), as
* ElectroSmash analyses it. An op-amp input buffer; four all-pass stages,
* each an inverting op-amp with a 47n / 24k high-pass on its + input,
* and a 2N5952 JFET across the 24k as a voltage-controlled resistor (the
* closer its gate gets to pinch-off, the higher the resistance and the
* lower the stage's 90-degree point); a PNP mixer summing the dry signal
* and the four-times-shifted one 50/50, so two notches sweep the band.
*
* The LFO is in the circuit too: U1b is a Schmitt trigger (R19 / R21
* hysteresis) whose square output charges C10 (15u) through the Speed pot
* (470k as a variable resistor); the triangle on C10 comes back to the
* trigger through R24 (C7 smooths the switching). R22 (3M9) couples the
* triangle onto the gates' bias, set by the trimmer through R20 (1M):
* only about a fifth of it reaches the gates, which is all the 2N5952
* needs near pinch-off.
*
* Kept out: the reverse-polarity diode, and the zener (a 5.1 V source
* here: it sits behind 15u, so audio never sees its impedance). The
* trimmer is set for the 2N5952 model below (VTO -2.02 V; LTspice's
* standard.jft); real units are trimmed to their FETs the same way.
* Op-amps: the single-pole macromodel used by the other pedals, on 9 V.
*
*@pedal name="MXR Phase 90" based="MXR Phase 90 (script)" oversample=2
*@control speed label="Speed" taper=revaudio default=0.35
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

* Supply: 9 V for the op-amps, 5.1 V reference (the zener) as their
* virtual ground; the bias trimmer (250k) through R20 to the gates.
Vcc vcc 0 DC 9
Vref vref 0 DC 5.1
RT1 vref tw 112k
RT2 tw 0 138k
R20 tw vbias 1meg
C4 vbias vref 47n

* Input buffer (U1a): R3, C5 (DC block), R14 biasing to Vref.
R3 in i1 10k
C5 i1 ip 10n
R14 ip vref 470k
XU1A ip b0 b0 vcc 0 OPAMP

* Phase stages: out = -in + 2 V(+), V(+) = in through C, to Vref via R || JFET.
R1 b0 m1 10k
R5 m1 s1 10k
C1 b0 p1 47n
R6 p1 vref 24k
J2 p1 vbias vref J2N5952
XU2A p1 m1 s1 vcc 0 OPAMP

R11 s1 m2 10k
R10 m2 s2 10k
C3 s1 p2 47n
R25 p2 vref 24k
J3 p2 vbias vref J2N5952
XU2D p2 m2 s2 vcc 0 OPAMP

R12 s2 m3 10k
R13 m3 s3 10k
C6 s2 p3 47n
R26 p3 vref 24k
J4 p3 vbias vref J2N5952
XU2C p3 m3 s3 vcc 0 OPAMP

R17 s3 m4 10k
R18 m4 s4 10k
C9 s3 p4 47n
R23 p4 vref 24k
J5 p4 vbias vref J2N5952
XU2B p4 m4 s4 vcc 0 OPAMP

* LFO (U1b).
R19 vref lp 150k
R21 lo lp 470k
R24 tri lm 150k
C7 lm lo 10n
XU1B lp lm lo vcc 0 OPAMP
* (R36s: the knob's top end stop. With no resistance left the trigger
* runs at ~40 Hz; this keeps full speed near 15 Hz.)
XSPEED tri spd spd POT R=470k pos={speed}
R36s spd lo 4.7k
C10 tri 0 15u
R22 tri vbias 3.9meg

* Output mixer: PNP common-emitter, R7 collector-base feedback; dry (R16)
* and shifted (R8) summed at the base. C2 / R2 to the output.
R16 b0 qb 150k
R8 s4 qb 150k
R7 qb qc 150k
Q1 qc qb vref Q2N4125
R4 qc 0 56k
C2 qc out 47n
R2 out 0 150k
* Amp input impedance.
Rload out 0 1meg

.model J2N5952 NJF(VTO=-2.021 BETA=1.314m LAMBDA=4m)
.model Q2N4125 PNP(IS=1e-14 BF=200 BR=4)
.model DCLAMP D(IS=1e-14 N=1)

* Op-amp macromodel: gain stage with a dominant pole at ~30 Hz
* (100k x 30 Hz = 3 MHz GBW), unity buffer, 75R output, rail clamps.
.subckt OPAMP inp inn out vcc vee
E1 g1 0 inp inn 100k
R1 g1 g2 1k
C1 g2 0 5.3u
E2 o1 0 g2 0 1
Rout o1 out 75
Vhi rhi vcc DC -1.5
Vlo rlo vee DC 1.5
Dhi out rhi DCLAMP
Dlo rlo out DCLAMP
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param speed=0.35
`,Re=`* The first octave-up fuzz (a 1967 design, as traced and sold by a US
* maker in 1973), drawn after Aion FX's Octagon build documentation of
* that circuit. Q1 (PNP) is a high-gain stage: its emitter goes to
* AC ground through 1k, 100u and the Drive pot (1kC as a variable
* resistor: less resistance, more gain), and to DC feedback from Q3's
* collector through 47k. Q2 follows Q1's collector and drives Q3, a
* common-emitter stage (1k2 collector) that drives the transformer's
* 600 ohm winding through 33u. The 1.5k winding is centre-tapped to
* ground, so its two ends swing in opposite directions; a germanium diode
* from each end into the Volume pot lets through only the positive halves
* of both: full-wave rectification, which doubles the frequency (the
* octave up) on top of the fuzz.
*
* The transformer: a 42TM022-type 1.5k CT : 600 ohm part (what nearly every clone uses now),
* from its datasheet: 1.5k CT winding 570 mH / 65 ohm, 600 ohm winding
* 195 mH / 45 ohm, here as three coupled inductors (each half of the
* centre-tapped side a quarter of its inductance) at k = 0.99.
*
* The Octave switch is Aion's mod: Octave (both diodes), Fuzz (one diode,
* the original's crossover-distorted non-octave sound), Fuzz without the
* diode (bypassed by a jumper).
*
*@pedal name="Tycobrahe Octavia" based="Tycobrahe Octavia" oversample=4
*@control drive label="Drive" taper=revaudio default=0.7
*@control volume label="Volume" taper=audio default=0.6
*@control octave label="Octave" taper=lin default=0 positions="Octave,Fuzz,Clean fuzz"
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

* Supply: 9 V less the reverse-polarity Schottky, then R11 / C8.
Vcc vs 0 DC 8.7
R11 vs va 100
C8 va 0 100u

* Input: pulldown, coupling cap, RF cap; Q1's base biased from a
* filtered divider (R2 / C3, then R1 820k and R3 680k).
RPD in 0 2.2meg
C1 in b1 100n
C2 b1 0 150p
R2 va bt 180k
C3 bt 0 33u
R1 bt b1 820k
R3 b1 0 680k

* Q1 (PNP gain stage), R5 / C4 high-cut on its collector.
Q1 c1 b1 e1 Q2N3906
R4 c1 0 220k
R5 c1 c4 220
C4 c4 0 1n
R8 e1 ef 1k
C6 ef dr 100u
XDRIVE dr 0 0 POT R=1k pos={drive}
R9 ef c3 47k

* Q2 (follower) into Q3 (common emitter, emitter bypassed).
Q2 va c1 e2 Q2N3904
R6 e2 0 22k
Q3 c3 e2 e3 Q2N3904
R7 e3 0 470
C5 e3 0 220u
R10 va c3 1.2k

* The transformer, 600 ohm side driven, 1.5k CT side rectified.
C7 c3 t6 33u
RS t6 t6i 45
LS t6i 0 195m
RPA p1 p1i 32.5
LPA p1i 0 142.5m
LPB 0 p3i 142.5m
RPB p3i p3 32.5
K1 LS LPA 0.99
K2 LS LPB 0.99
K3 LPA LPB 0.99

* The rectifier and the Octave switch.
D2 p1 o D1N34A
D3 p3 d3 D1N34A
XOCT d3 o SW pos={octave} k=0 n=3
XNOD p1 o SW pos={octave} k=2 n=3

* Volume (500kA) and the amp's input.
XVOL o out 0 POT R=500k pos={volume}
Rload out 0 1meg

.model Q2N3906 PNP(IS=1.41f BF=180.7 BR=4.977)
.model Q2N3904 NPN(IS=6.734f BF=416.4 BR=0.7371)
.model D1N34A D(IS=2.6u N=1.6 RS=1)

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.subckt SW a b pos=0 k=0 n=2
R1 a b {abs(pos*(n-1)-k) < 0.5 ? 1 : 1e9}
.ends

.param drive=0.8
.param volume=0.17
.param octave=0
`,ze=`* The classic black-box distortion: a non-inverting LM308 stage with up to ~67 dB of gain, hard
* silicon clipping to ground after it, a passive low-pass Filter and an
* output buffer. Values per ElectroSmash's analysis of the original: 22n/1M input,
* 1k/1n RF filter, Distortion 100k (log) || 100p in the feedback loop over
* two RC legs to ground (560R + 4.7u, 47R + 2.2u), 4.7u + 1k into a pair of
* 1N914s, Filter 1.5k + 100k (lin) into 3.3n, Volume 100k (log).
* The LM308 is a single-pole macromodel with ~1 MHz gain-bandwidth (its
* 30 pF compensation): at high Distortion the gain eats the bandwidth, the
* the original's darkening. Its slew-rate limit isn't modelled. The JFET output
* buffer is an ideal unity follower.
*
*@pedal name="ProCo RAT" based="ProCo RAT" oversample=4
*@control distortion label="Distortion" taper=audio default=0.5
*@control filter label="Filter" taper=lin default=0.4
*@control volume label="Volume" taper=audio default=0.5
*@input Vin
*@output out

* The guitar: pickup DC resistance in series with the signal.
Vin src 0 0
Rpickup src in 6k

* Supply and the 4.5 V reference.
Vcc vcc 0 DC 9
RA vcc vref 100k
RB vref 0 100k
CR vref 0 47u

* Input: coupling and bias, then an RF filter at the op-amp's input.
C1 in a 22n
R1 a vref 1meg
R2 a p1 1k
C2 p1 0 1n

* Gain stage: 1 + Distortion / (the two RC legs), Distortion || 100p.
XU1 p1 m1 o1 vcc 0 LM308
XDIST m1 m1 o1 POT R=100k pos={distortion}
C3 m1 o1 100p
R3 m1 l1 560
C4 l1 0 4.7u
R4 m1 l2 47
C5 l2 0 2.2u

* Hard clipping to ground.
C6 o1 k 4.7u
R5 k cl 1k
D1 cl 0 D1N914
D2 0 cl D1N914

* Filter: more knob, more resistance, darker.
R6 cl f1 1.5k
XFILTER f1 f1 f2 POT R=100k pos={filter}
C7 f2 0 3.3n

* Output buffer (the JFET source follower, as an ideal follower).
C8 f2 g 22n
R7 g vref 1meg
E1 bo 0 g 0 1
C9 bo vo 1u
XVOLUME vo out 0 POT R=100k pos={volume}
* Amp input impedance.
Ramp out 0 1meg

.model D1N914 D(IS=2.52n N=1.752 RS=0.568)
.model DCLAMP D(IS=1e-14 N=1)

* LM308 macromodel: 100 dB open-loop gain, dominant pole at 10 Hz (1k x
* 15.9u: 1 MHz gain-bandwidth), 75R output, outputs clamp ~1.5 V from the
* rails.
.subckt LM308 inp inn out vcc vee
E1 g1 0 inp inn 100k
R1 g1 g2 1k
C1 g2 0 15.9u
E2 o1 0 g2 0 1
Rout o1 out 75
Vhi rhi vcc DC -1.5
Vlo rlo vee DC 1.5
Dhi out rhi DCLAMP
Dlo rlo out DCLAMP
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param distortion=0.1545
.param filter=0.4
.param volume=0.1545
.end
`,Be=`phreakguitar.names.v1`,Ve=new URLSearchParams(location.search).has(`rename`);function He(){try{let e=JSON.parse(localStorage.getItem(Be)??`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}function Ue(e){let t=He();for(let n of e)typeof t[n.id]==`string`&&t[n.id].trim()&&(n.name=t[n.id]);return e}function We(e,t){let n=prompt(`Name (blank for the built-in one):`,t);if(n===null)return;let r=He();n.trim()?r[e]=n.trim():delete r[e];try{localStorage.setItem(Be,JSON.stringify(r))}catch{return}location.reload()}function T(e,t){return{id:e,name:/^\*@pedal\b.*?name="([^"]+)"/im.exec(t)?.[1]??e,basedOn:/^\*@pedal\b.*?based="([^"]+)"/im.exec(t)?.[1],netlist:t,controls:[...t.matchAll(/^\*@control\s+(\S+)(.*)$/gim)].map(([,e,t])=>({name:e.toLowerCase(),label:/label="([^"]+)"/i.exec(t)?.[1]??e,defaultValue:Number(/default=([\d.]+)/i.exec(t)?.[1]??.5),positions:/positions="([^"]+)"/i.exec(t)?.[1].split(`,`)}))}}var Ge=Ue([T(`classic-wah`,Fe),T(`clean-boost`,Ne),T(`treble-boost`,Pe),T(`round-fuzz`,Oe),T(`round-fuzz-ge`,ke),T(`octave-fuzz`,Re),T(`green-drive`,Ae),T(`gold-horse`,je),T(`rodent`,ze),T(`orange-phaser`,Le),T(`photo-vibe`,Ie),T(`ram-fuzz`,Me)]),Ke=`phreakguitar.pedals.v1`;function qe(){try{let e=JSON.parse(localStorage.getItem(Ke)??`[]`);return Array.isArray(e)?e.filter(e=>typeof e?.id==`string`&&typeof e?.netlist==`string`):[]}catch{return[]}}function Je(e){try{localStorage.setItem(Ke,JSON.stringify(e))}catch{}}var Ye=e=>({...T(e.id,e.netlist),parent:e.parent});function Xe(e,t){let n=e.id,r=e.parent;for(let e=0;r&&e<16;e++)n=r,r=t.find(e=>e.id===r)?.parent;return n}var Ze={res:`M16 16V28L4 34L28 42L4 50L28 58L4 66L28 74L16 80V96`,cap:`M16 0V26M0 26H32M0 38H32M16 38V64`,polcap:`M16 0V26M0 26H32M0 42Q16 32 32 42M16 37V64`,diode:`M16 0V20M0 20H32L16 44ZM0 44H32M16 44V64`,npn:`M0 48H16M16 16V80M16 36L64 6V0M16 60L64 90V96`,pnp:`M0 48H16M16 16V80M16 36L64 6V0M16 60L64 90V96`,opamp:`M-32 32L32 64L-32 96ZM0 32V48M0 80V96`,pot:`M16 16V28L4 34L28 42L4 50L28 58L4 66L28 74L16 80V96M64 64H30`,ind:`M16 16V28A10 10 0 0 1 16 48A10 10 0 0 1 16 68A10 10 0 0 1 16 88V96`,njf:`M0 48H16M16 16V80M16 28H64V0M16 68H64V96`,voltage:`M0 16V32M0 80V96`},Qe={res:[[16,16],[16,96]],cap:[[16,0],[16,64]],polcap:[[16,0],[16,64]],diode:[[16,0],[16,64]],npn:[[64,0],[0,48],[64,96]],pnp:[[64,0],[0,48],[64,96]],opamp:[[-32,80],[-32,48],[0,32],[0,96],[32,64]],pot:[[16,16],[64,64],[16,96]],voltage:[[0,16],[0,96]],ind:[[16,16],[16,96]],njf:[[64,0],[0,48],[64,96]]},$e={npn:`M64 90L48 88L56 76Z`,pnp:`M22 64L36 62L30 74Z`,pot:`M30 64L42 58V70Z`,njf:`M16 48L6 42V54Z`};function et(e){let t=Number(e.slice(1));return`${e.startsWith(`M`)?`scale(-1 1) `:``}rotate(${t})`}function tt(e,t){let[n,r]=e;for(let e=0;e<Number(t.rot.slice(1))/90;e++)[n,r]=[-r,n];return t.rot.startsWith(`M`)&&(n=-n),[t.x+n,t.y+r]}function nt(e,t){let n=new Map,r=new Map,i=!1;for(let a of e.split(`
`)){let e=a.trim().split(/\s+/),o=e[0]?.toLowerCase()??``;if(o===`.subckt`?i=!0:o===`.ends`?i=!1:o===`.model`&&r.set(e[1].toLowerCase(),e[1]),i||!o||o.startsWith(`*`)||o.startsWith(`.`))continue;let s=e[0].toUpperCase(),c=(e,t)=>e.toLowerCase().replace(/meg$/,`M`).replace(/u$/,`µ`).replace(/k$/,`k`)+t;switch(o[0]){case`r`:n.set(s,c(e[3],`Ω`));break;case`c`:n.set(s,c(e[3],`F`));break;case`l`:n.set(s,c(e[3],`H`));break;case`j`:n.set(s,e[4].replace(/^J(?=\d)/i,``));break;case`d`:n.set(s,e[3].replace(/^D(?=\d)/i,``));break;case`q`:n.set(s,e[4].replace(/^Q(?=\d)/i,``));break;case`x`:if(e[4]?.toUpperCase()===`POT`){let e=/R=(\S+)/i.exec(a)?.[1]??``,r=/pos=\{(\w+)\}/i.exec(a)?.[1]?.toLowerCase(),i=t.controls.find(e=>e.name===r)?.label??`Pot`;n.set(s,`${i} ${c(e,`Ω`)}`)}else n.set(s,`op-amp`)}}return n}var rt={diode:[0,1],npn:[0,1,2],pnp:[0,1,2],njf:[0,1,2],pot:[null,1,null],voltage:[0,1],opamp:[0,1,3,4,2]};function it(e,t,n,r,i){let a=new Map,o=e=>{let t=e;for(;a.has(t)&&a.get(t)!==t;)t=a.get(t);return a.set(e,t),t},s=(e,t)=>{let n=o(e),r=o(t);n!==r&&a.set(n,r)},c=e=>`${e[0]},${e[1]}`,l=[];for(let[e,t,r,i]of n)s(c([e,t]),c([r,i])),l.push([e,t],[r,i]);let u=new Map;for(let e of t){let t=(Qe[e.type]??[]).map(t=>tt(t,e));u.set(e,t),l.push(...t)}for(let e of r)l.push([e.x,e.y]);let d=new Map;i.forEach(e=>{let[t,r,i,a]=n[e];for(let e of[c([t,r]),c([i,a])])d.set(e,(d.get(e)??0)+1)});let f=new Set(t.filter(e=>e.added).flatMap(e=>u.get(e).map(c))),p=e=>{let t=d.get(c(e));return t!==void 0&&(t>1||f.has(c(e)))};for(let[e,[t,r,a,o]]of n.entries())if(!i.has(e))for(let[e,n]of l)p([e,n])||(t===a&&e===t&&n>=Math.min(r,o)&&n<=Math.max(r,o)||r===o&&n===r&&e>=Math.min(t,a)&&e<=Math.max(t,a))&&s(c([e,n]),c([t,r]));let m=new Map(pt(e.netlist).map(e=>[e.name.toUpperCase(),e])),h=new Set([...m.values()].flatMap(e=>e.nodes.map(e=>e.toLowerCase()))),g=/^\*@output\s+(\S+)/im.exec(e.netlist)?.[1].toLowerCase(),_=/^\*@input\s+(\S+)/im.exec(e.netlist)?.[1].toUpperCase(),v=_?m.get(_)?.nodes[0]?.toLowerCase():void 0,y=new Map,b=(e,t)=>{t&&!y.has(o(c(e)))&&y.set(o(c(e)),t.toLowerCase())};for(let e of r){let t=e.label.toLowerCase();if(t===`0`)b([e.x,e.y],`0`);else if(t===`out`)b([e.x,e.y],g);else if(t===`in`)b([e.x,e.y],v);else if(h.has(t))b([e.x,e.y],t);else{let n=parseFloat(t),r=[...m.values()].find(e=>e.letter===`v`&&parseFloat(e.value)===n);b([e.x,e.y],r?.nodes[0])}}for(let e of t){let t=rt[e.type],n=m.get(e.name);t&&n&&u.get(e).forEach((e,r)=>{let i=t[r];i!==null&&b(e,n.nodes[i])})}for(let e=!0;e;){e=!1;for(let n of t){let t=m.get(n.name),r=u.get(n),i=n.type===`pot`?[r[0],r[2]]:r,a=n.type===`pot`?[t?.nodes[0],t?.nodes[2]]:t?.nodes;if(!t||!a||i.length!==2||a.length!==2||a.some(e=>!e))continue;let[s,l]=i.map(e=>y.get(o(c(e)))),[d,f]=a.map(e=>e.toLowerCase()),p=e=>e===d?f:e===f?d:void 0;s&&!l&&p(s)?(b(i[1],p(s)),e=!0):l&&!s&&p(l)&&(b(i[0],p(l)),e=!0)}}return e=>y.get(o(c(e)))}function at(e){return/^\*@sch /m.test(e.netlist)}function ot(e,t={}){let n=[],r=[],i=[],a=new Set;for(let t of e.netlist.split(`
`)){let e=t.trim().split(/\s+/);e[0]===`*@sch`&&(e[1]===`sym`?n.push({type:e[2],x:+e[3],y:+e[4],rot:e[5],name:e[6].toUpperCase(),added:e[7]===`new`}):e[1]===`wire`?(r.push([+e[2],+e[3],+e[4],+e[5]]),e[6]===`new`&&a.add(r.length-1)):e[1]===`flag`&&i.push({x:+e[2],y:+e[3],label:e[4]}))}let o=nt(e.netlist,e),s=new Map,c=e=>s.set(e.join(`,`),(s.get(e.join(`,`))??0)+1);for(let[e,t,n,i]of r)c([e,t]),c([n,i]);for(let e of n)for(let t of Qe[e.type]??[])c(tt(t,e));for(let e of i)c([e.x,e.y]);for(let[e,t,n,i]of r)for(let r of s.keys()){let[a,o]=r.split(`,`).map(Number);(e===n&&a===e&&o>Math.min(t,i)&&o<Math.max(t,i)||t===i&&o===t&&a>Math.min(e,n)&&a<Math.max(e,n))&&s.set(r,(s.get(r)??0)+2)}let l=[],u=[];for(let[e,t,n,i]of r)l.push(e,n),u.push(t,i);for(let e of n)for(let t of Qe[e.type]??[]){let n=tt(t,e);l.push(n[0]),u.push(n[1])}for(let e of i)l.push(e.x),u.push(e.y);let d=Math.min(...l)-200,f=Math.min(...u)-200,p=Math.max(...l)-d+200,m=Math.max(...u)-f+200,h=(e,t)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n},g=h(`svg`,{viewBox:`${d} ${f} ${p} ${m}`,class:`schematic`,role:`img`,"aria-label":`${e.name} schematic`}),_=h(`defs`,{});for(let[e,t]of[[`halo-diode`,`#ff5a36`],[`halo-bjt`,`#ffb347`]]){let n=h(`radialGradient`,{id:e});n.append(h(`stop`,{offset:`0%`,"stop-color":t,"stop-opacity":.9}),h(`stop`,{offset:`45%`,"stop-color":t,"stop-opacity":.35}),h(`stop`,{offset:`100%`,"stop-color":t,"stop-opacity":0})),_.append(n)}g.append(_);let v=h(`g`,{class:`sch-halos`});g.append(v);let y=`min(100%, ${Math.round(p*.4)}px)`,b=`${Math.round(p*.4)}px`;g.style.width=y,g.addEventListener(`click`,e=>{if(e.target.classList.contains(`sch-hit`))return;let t=g.classList.toggle(`zoomed`);g.style.width=t?b:y,g.style.maxWidth=t?`none`:``});let x=h(`g`,{class:`sch-wires`}),ee=it(e,n,r,i,a);r.forEach(([e,t,n,r],i)=>{let o=ee([e,t])??``;x.append(h(`line`,{x1:e,y1:t,x2:n,y2:r,"data-node":o,...a.has(i)?{class:`sch-new`}:{}}))});for(let[e,t]of s){if(t<3)continue;let[n,r]=e.split(`,`).map(Number);x.append(h(`circle`,{cx:n,cy:r,r:7,class:`sch-dot`}))}if(g.append(x),t.onNode){let e=h(`g`,{class:`sch-hits`});for(let[n,i,a,o]of r){let r=ee([n,i]);if(!r||r===`0`)continue;let s=h(`line`,{x1:n,y1:i,x2:a,y2:o,class:`sch-hit`,"data-node":r}),c=h(`title`,{});c.textContent=`Probe ${r}`,s.append(c),s.addEventListener(`click`,e=>{let s=g.getScreenCTM()?.inverse(),c=s?new DOMPoint(e.clientX,e.clientY).matrixTransform(s):new DOMPoint(n,i),l=(e,t,n)=>Math.min(Math.max(Math.round(e/16)*16,Math.min(t,n)),Math.max(t,n));t.onNode(r,n===a?[n,l(c.y,i,o)]:[l(c.x,n,a),i])}),e.append(s)}g.append(e)}let te=new Set(pt(e.netlist).map(e=>e.name.toUpperCase()));for(let e of n){let t=te.has(e.name)?e.added?` sch-new`:``:` sch-removed`,n=h(`g`,{class:`sch-part sch-${e.type}${t}`,"data-name":e.name}),r=h(`title`,{});r.textContent=`${e.name}${o.has(e.name)?` · ${o.get(e.name)}`:``}`,n.append(r);let i=h(`g`,{transform:`translate(${e.x} ${e.y}) ${et(e.rot)}`});i.append(h(`path`,{d:Ze[e.type]??``,class:`sch-body`})),$e[e.type]&&i.append(h(`path`,{d:$e[e.type],class:`sch-fill`})),n.append(i);let a=(Qe[e.type]??[]).map(t=>tt(t,e)),s=a.reduce((e,t)=>e+t[0],0)/a.length,c=a.reduce((e,t)=>e+t[1],0)/a.length,l=Number(e.rot.slice(1))%180==90&&e.type!==`opamp`,[u,d,f]=e.type===`pot`?[a[1][0]+12,a[1][1]-18,`start`]:l?[s,c-30,`middle`]:[s+34,c+11,`start`];if(e.type===`diode`||e.type===`npn`||e.type===`pnp`){let t=h(`circle`,{cx:s,cy:c,r:e.type===`diode`?90:110,class:`sch-halo`,fill:`url(#halo-${e.type===`diode`?`diode`:`bjt`})`,opacity:0,"data-for":e.name});v.append(t)}let p=h(`text`,{x:u,y:d,"text-anchor":f,class:`sch-value`});p.textContent=e.type===`opamp`?e.name.replace(/^X/,``):o.get(e.name)??e.name,n.append(p),g.append(n)}for(let e of i){let t=h(`g`,{class:`sch-flag`});if(e.label===`0`)t.append(h(`path`,{d:`M${e.x-24} ${e.y}H${e.x+24}M${e.x-15} ${e.y+10}H${e.x+15}M${e.x-6} ${e.y+20}H${e.x+6}`,class:`sch-body`}));else{let n=/^(IN|OUT)$/i.test(e.label),r=e.label.toUpperCase()===`IN`,i=n?h(`text`,{x:e.x+(r?-22:22),y:e.y+15,"text-anchor":r?`end`:`start`,class:`sch-io`}):h(`text`,{x:e.x,y:e.y-14,"text-anchor":`middle`,class:`sch-rail`});i.textContent=n?e.label.toUpperCase()===`IN`?`Guitar in`:`To amp`:e.label,t.append(h(`circle`,{cx:e.x,cy:e.y,r:6,class:`sch-dot`}),i)}g.append(t)}return g}function st(e,t,n){let r=e.querySelector(`.sch-halo[data-for="${t}"]`),i=e.querySelector(`.sch-part[data-name="${t}"]`);r&&i&&(r.setAttribute(`opacity`,n.toFixed(3)),i.style.setProperty(`--g`,n.toFixed(3)))}function ct(e,t){return e===`diode`?Math.min(1,Math.max(0,(Math.log10(Math.max(t,1e-12))+7)/2)):Math.min(1,Math.max(0,t))**.6}function lt(e){let t=new Map;return e.querySelectorAll(`.sch-part`).forEach(e=>{let n=e.classList.contains(`sch-diode`)?`diode`:e.classList.contains(`sch-npn`)||e.classList.contains(`sch-pnp`)?`bjt`:null;n&&e.dataset.name&&t.set(e.dataset.name,n)}),t}function ut(e,t){e.querySelectorAll(`.sch-wires line`).forEach(e=>e.classList.toggle(`probed`,!!t&&e.dataset.node===t))}function dt(e,t,n,r){let i=[];for(let t of e.split(`
`)){let e=t.trim().split(/\s+/);e[0]===`*@sch`&&e[1]===`sym`&&i.push([+e[3],+e[4]])}let a=Qe[t]??Qe.res,o=r.reduce((e,t)=>e+t[0],0)/r.length,s=r.reduce((e,t)=>e+t[1],0)/r.length,c=[];for(let e of[128,192,256])for(let[t,n]of[[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]])c.push([o+t*e,s+n*e]);let l=e=>Math.min(...i.map(t=>Math.hypot(t[0]-e[0],t[1]-e[1])),1e9),u=c.reduce((e,t)=>l(t)>l(e)+1?t:e),d=e=>Math.round(e/16)*16,f=d(u[0]-16),p=d(u[1]-48),m=[`*@sch sym ${t} ${f} ${p} R0 ${n} new`];return a.forEach(([e,t],n)=>{let i=[f+e,p+t],a=r[n]??r[r.length-1],o=[i[0],a[1]];i[1]!==o[1]&&m.push(`*@sch wire ${i[0]} ${i[1]} ${o[0]} ${o[1]} new`),o[0]!==a[0]&&m.push(`*@sch wire ${o[0]} ${o[1]} ${a[0]} ${a[1]} new`)}),m}var ft={r:2,c:2,l:2,d:2,q:3,j:3,v:2,e:4};function pt(e){let t=[],n=!1;return e.split(`
`).forEach((e,r)=>{let i=e.trim().split(/\s+/),a=(i[0]??``).toLowerCase();if(a===`.subckt`?n=!0:a===`.ends`&&(n=!1),n||!a||a.startsWith(`*`)||a.startsWith(`.`)||a.startsWith(`+`))return;let o=a[0];if(o===`x`){let e=i.filter((e,t)=>t>0&&e.includes(`=`)),n=i.slice(1).filter(e=>!e.includes(`=`));t.push({line:r,name:i[0],letter:o,nodes:n.slice(0,-1),value:n[n.length-1]??``,params:e})}else if(o===`k`)t.push({line:r,name:i[0],letter:o,nodes:i.slice(1,3),value:i[3]??``,params:[]});else{let e=ft[o]??2,n=o===`v`?i.slice(e+1).filter(e=>e.toLowerCase()!==`dc`).join(` `):i[e+1]??``;t.push({line:r,name:i[0],letter:o,nodes:i.slice(1,e+1),value:n,params:[]})}}),t}function mt(e){return e.letter===`x`?[e.name,...e.nodes,e.value,...e.params].join(` `):e.letter===`v`?[e.name,...e.nodes,`DC`,e.value].join(` `):[e.name,...e.nodes,e.value].join(` `)}var ht=[`.model D1N914 D(IS=2.52n N=1.752 RS=0.568)`,`.model DBAT46 D(IS=0.14u N=1.04 RS=1)`,`.model DLEDRED D(IS=1e-19 N=1.7 RS=5)`,`.model D1N4001 D(IS=14.11n N=1.984 RS=33.89m)`,`.model Q2N3904 NPN(IS=6.734f BF=416.4 BR=0.7371)`,`.model Q2N3906 PNP(IS=1.41f BF=180.7 BR=4.977)`,`.model Q2N5088 NPN(IS=5.9f BF=900 BR=2)`,`.model J2N5457 NJF(VTO=-1.372 BETA=1.125m LAMBDA=2.3m)`],gt={D1N4148:`silicon`,D1N914:`silicon`,D1N34A:`germanium`,DBAT46:`Schottky`,DLEDRED:`red LED`,D1N4001:`silicon rectifier`,DCLAMP:`op-amp rail clamp`};function _t(){let e=new Map,t=[...ht,...Ge.flatMap(e=>e.netlist.split(`
`))];for(let n of t){let t=/^\.model\s+(\S+)\s+(\w+)\s*\(/i.exec(n.trim());if(!t)continue;let r=t[1].toUpperCase(),i=t[2].toLowerCase();[`d`,`npn`,`pnp`,`njf`,`pjf`].includes(i)&&!e.has(r)&&r!==`DCLAMP`&&e.set(r,{name:r,kind:i,line:n.trim(),label:gt[r]??``})}return[...e.values()]}var vt=_t();function yt(e){let t=new Map;for(let n of e.split(`
`)){let e=/^\.model\s+(\S+)\s+(\w+)/i.exec(n.trim());e&&t.set(e[1].toUpperCase(),e[2].toLowerCase())}return t}function bt(e,t){if(yt(e.join(`
`)).has(t.toUpperCase()))return;let n=vt.find(e=>e.name===t.toUpperCase());if(!n)return;let r=e.findIndex(e=>/^\.(model|subckt|param)\b/i.test(e.trim()));e.splice(r<0?e.length:r,0,n.line)}function xt(e){let t=new Set;for(let n of e)n.letter!==`k`&&n.nodes.forEach(e=>t.add(e));return[...t].sort((e,t)=>e.localeCompare(t,void 0,{numeric:!0}))}var St=e=>/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?(meg|[tgkmunpf])?[a-z]*$/i.test(e),Ct=[{key:`r`,label:`Resistor`,prefix:`R`,value:`10k`},{key:`c`,label:`Capacitor`,prefix:`C`,value:`100n`},{key:`l`,label:`Inductor`,prefix:`L`,value:`100m`},{key:`d`,label:`Diode`,prefix:`D`,model:`d`},{key:`npn`,label:`NPN transistor`,prefix:`Q`,model:`npn`},{key:`pnp`,label:`PNP transistor`,prefix:`Q`,model:`pnp`},{key:`njf`,label:`N-JFET`,prefix:`J`,model:`njf`}],wt=(e,t)=>{switch(e.letter){case`r`:return`Resistor`;case`c`:return`Capacitor`;case`l`:return`Inductor`;case`d`:return`Diode`;case`q`:return t.get(e.value.toUpperCase())===`pnp`?`PNP`:`NPN`;case`j`:return`JFET`;case`v`:return`Supply`;case`e`:return`Controlled source`;case`k`:return`Coupling`;default:{let t=e.value.toLowerCase();return t===`pot`?`Pot`:t===`sw`?`Switch`:t===`triode`?`Triode`:e.value}}},E=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function Tt(e,t){let n=document.createElement(`div`);n.className=`designer`;let r=e.netlist,i=[],a=null,o=-1,s=!1,c=null;async function l(e,n=!0){if(e===r)return;n&&(i.push(r),i.length>100&&i.shift()),r=e,d(),a=t?await t.apply(r):null;let s=a&&/line (\d+)/.exec(a);o=s?Number(s[1])-1:-1,d()}function u(e){let t=r.split(`
`);e(t),l(t.join(`
`))}function d(){let f=pt(r),p=yt(r),m=xt(f),h=!!t,g=`nodes-${e.id}`,_=new Map;for(let e of f)if(e.letter!==`k`)for(let t of e.nodes)_.set(t.toLowerCase(),(_.get(t.toLowerCase())??0)+1);let v=/^\*@output\s+(\S+)/im.exec(r)?.[1].toLowerCase(),y=e=>e!==`0`&&e.toLowerCase()!==v&&(_.get(e.toLowerCase())??0)<2,b=f.flatMap(e=>e.letter===`k`?[]:e.nodes.filter(y).map(t=>`${e.name}: pin "${t}" connects to nothing else`)),x=/^\*@input\s+(\S+)/im.exec(r)?.[1].toUpperCase(),ee=f.map((e,t)=>{let n=E(e.value),r=e.name.toUpperCase()===x;if(r)n=`guitar in`;else if(h){if(`rclk`.includes(e.letter)||e.letter===`v`)n=`<input class="d-value" data-i="${t}" value="${E(e.value)}" size="7" aria-label="${E(e.name)} value">`;else if(`dqj`.includes(e.letter)){let r=e.letter===`d`?`d`:p.get(e.value.toUpperCase())??(e.letter===`j`?`njf`:`npn`),i=vt.filter(e=>e.kind===r);i.some(t=>t.name===e.value.toUpperCase())||i.unshift({name:e.value.toUpperCase(),kind:r,line:``,label:``}),n=`<select class="d-model" data-i="${t}" aria-label="${E(e.name)} model">${i.map(t=>`<option value="${t.name}" ${t.name===e.value.toUpperCase()?`selected`:``}>${t.name}${t.label?` (${t.label})`:``}</option>`).join(``)}</select>`}else if(e.value.toLowerCase()===`pot`){let r=e.params.find(e=>/^r=/i.test(e))?.slice(2)??``,i=e.params.find(e=>/^pos=/i.test(e))?.replace(/^pos=\{?|\}$/gi,``)??``;n=`<input class="d-pot" data-i="${t}" value="${E(r)}" size="6" aria-label="${E(e.name)} resistance"> <small>knob: ${E(i)}</small>`}}else e.value.toLowerCase()===`pot`&&(n=E(e.params.find(e=>/^r=/i.test(e))?.slice(2)??``));let i=e.nodes.map((n,i)=>h&&!r&&e.letter!==`k`?`<input class="d-node" data-i="${t}" data-k="${i}" value="${E(n)}" size="7" list="${g}" aria-label="${E(e.name)} pin ${i+1}">`:E(n)).join(` `),a=h&&!r?`<button class="link d-del" data-i="${t}" aria-label="Remove ${E(e.name)}">remove</button>`:``,s=e.letter!==`k`&&e.nodes.some(y);return`<tr class="${e.line===o?`d-error`:s?`d-warn`:``}" data-part="${E(e.name.toUpperCase())}">
        <td>${E(e.name)}</td><td>${wt(e,p)}</td><td class="d-nodes">${i}</td><td>${n}</td><td>${a}</td></tr>`}).join(``),te=e.name,ne=h?`
      <div class="d-add">
        <select class="d-add-kind" aria-label="New part type">${Ct.map(e=>`<option value="${e.key}">${e.label}</option>`).join(``)}</select>
        between <input class="d-add-a" size="5" list="${g}" placeholder="node" aria-label="First pin">
        and <input class="d-add-b" size="5" list="${g}" placeholder="node" aria-label="Second pin">
        <span class="d-add-c-wrap" hidden>and <input class="d-add-c" size="5" list="${g}" placeholder="node" aria-label="Third pin"></span>
        <span class="d-add-value-wrap"><input class="d-add-value" size="6" aria-label="Value"></span>
        <select class="d-add-model" aria-label="Model" hidden></select>
        ${t?.pick&&/^\*@sch /m.test(r)?`<button class="link d-add-pick">Pick on drawing</button>`:``}
        <button class="d-add-go">Add part</button>
        <p class="hint">Pins: C B E for transistors, D G S for JFETs, anode then cathode for diodes. 0 is ground; a new name makes a new node.</p>
      </div>`:``;n.innerHTML=`
      ${h?`<div class="d-head">
        <label>Name <input class="d-name" value="${E(te)}" size="24" maxlength="40"></label>
        <button class="d-undo" ${i.length?``:`disabled`}>Undo</button>
        <button class="link d-raw">${s?`Hide`:`Edit`} netlist</button>
        <button class="link d-export">Export .cir</button>
        <button class="link d-csv">Parts list (CSV)</button>
        <button class="link d-delete">Delete this pedal</button>
      </div>`:`<div class="d-head"><button class="link d-export">Export .cir</button><button class="link d-csv">Parts list (CSV)</button></div>`}
      ${a?`<p class="d-error-text">${E(a)}</p>`:``}
      ${h&&b.length?`<p class="d-warn-text">${b.map(E).join(`<br>`)}</p>`:``}
      ${s?`<div class="d-rawbox"><textarea class="d-rawtext" spellcheck="false" rows="18">${E(r)}</textarea>
        <button class="d-raw-apply">Apply</button></div>`:``}
      <datalist id="${g}">${m.map(e=>`<option value="${E(e)}">`).join(``)}</datalist>
      <div class="d-parts-wrap"><table class="d-parts"><thead><tr><th>Part</th><th>Type</th><th>Pins</th><th>Value</th><th></th></tr></thead><tbody>${ee}</tbody></table></div>
      ${ne}`;let S=e=>f[Number(e.dataset.i)];n.querySelectorAll(`.d-value`).forEach(e=>e.addEventListener(`change`,()=>{let t=S(e),n=e.value.trim();St(n)?u(e=>{e[t.line]=mt({...t,value:n})}):e.classList.add(`bad`)})),n.querySelectorAll(`.d-pot`).forEach(e=>e.addEventListener(`change`,()=>{let t=S(e),n=e.value.trim();St(n)?u(e=>{e[t.line]=mt({...t,params:t.params.map(e=>/^r=/i.test(e)?`R=${n}`:e)})}):e.classList.add(`bad`)})),n.querySelectorAll(`.d-model`).forEach(e=>e.addEventListener(`change`,()=>{let t=S(e);u(n=>{n[t.line]=mt({...t,value:e.value}),bt(n,e.value)})})),n.querySelectorAll(`.d-node`).forEach(e=>e.addEventListener(`change`,()=>{let t=S(e),n=e.value.trim();if(!/^[\w.]+$/.test(n)){e.classList.add(`bad`);return}let r=[...t.nodes];r[Number(e.dataset.k)]=n,u(e=>{e[t.line]=mt({...t,nodes:r})})})),n.querySelectorAll(`.d-del`).forEach(e=>e.addEventListener(`click`,()=>{let t=S(e);u(e=>{e[t.line]=`* removed: ${e[t.line]}`})})),n.querySelector(`.d-undo`)?.addEventListener(`click`,()=>{let e=i.pop();e!==void 0&&l(e,!1)}),n.querySelector(`.d-raw`)?.addEventListener(`click`,()=>{s=!s,d()}),n.querySelector(`.d-raw-apply`)?.addEventListener(`click`,()=>void l(n.querySelector(`.d-rawtext`).value)),n.querySelector(`.d-name`)?.addEventListener(`change`,e=>{let n=e.target.value.trim().replace(/"/g,`'`);n&&(u(e=>{let t=e.findIndex(e=>/^\*@pedal\b/i.test(e));t>=0&&(e[t]=/name="[^"]*"/i.test(e[t])?e[t].replace(/name="[^"]*"/i,`name="${n}"`):`${e[t]} name="${n}"`)}),t?.rename(n))}),n.querySelector(`.d-delete`)?.addEventListener(`click`,e=>{let n=e.target;n.dataset.armed?t?.remove():(n.dataset.armed=`1`,n.textContent=`Click again to delete it for good`)}),n.querySelector(`.d-export`)?.addEventListener(`click`,()=>Ot(`${Et(e.name)}.cir`,r,`text/plain`)),n.querySelector(`.d-csv`)?.addEventListener(`click`,()=>Ot(`${Et(e.name)}-parts.csv`,Dt(pt(r),yt(r)),`text/csv`));let C=n.querySelector(`.d-add-kind`);if(C){let e=n.querySelector(`.d-add-model`),i=n.querySelector(`.d-add-value-wrap`),a=n.querySelector(`.d-add-value`),o=n.querySelector(`.d-add-c-wrap`),s=()=>{let t=Ct.find(e=>e.key===C.value),n=`model`in t?t.model:null;e.hidden=!n,i.hidden=!!n,o.hidden=!(n&&n!==`d`),n?e.innerHTML=vt.filter(e=>e.kind===n).map(e=>`<option value="${e.name}">${e.name}${e.label?` (${e.label})`:``}</option>`).join(``):a.value=`value`in t?t.value:``};C.addEventListener(`change`,()=>{c=null,s()}),s();let l=n.querySelector(`.d-add-pick`);l?.addEventListener(`click`,async()=>{let e=Ct.find(e=>e.key===C.value),r=`model`in e&&e.model!==`d`?3:2,i=r===3?e.key===`njf`?`drain, gate, source`:`collector, base, emitter`:e.key===`d`?`anode, then cathode`:`one end, then the other`;l.textContent=`Click ${r} wires on the drawing: ${i} (Esc cancels)`;let a=await t.pick(r);l.textContent=`Pick on drawing`,a&&([`.d-add-a`,`.d-add-b`,`.d-add-c`].forEach((e,t)=>{a[t]&&(n.querySelector(e).value=a[t].node)}),c=a.map(e=>e.at))}),n.querySelector(`.d-add-go`).addEventListener(`click`,()=>{let t=Ct.find(e=>e.key===C.value),i=[`.d-add-a`,`.d-add-b`,`.d-add-c`].map(e=>n.querySelector(e).value.trim()),o=`model`in t?t.model:null,s=o&&o!==`d`?3:2;if(i.slice(0,s).some(e=>!/^[\w.]+$/.test(e)))return;let l=o?e.value:a.value.trim();if(!o&&!St(l)){a.classList.add(`bad`);return}let d=new Set(f.map(e=>e.name.toUpperCase())),p=1;for(;d.has(`${t.prefix}${100+p}`);)p++;let m=`${t.prefix}${100+p}`,h={r:`res`,c:`cap`,l:`ind`,d:`diode`,npn:`npn`,pnp:`pnp`,njf:`njf`}[t.key],g=c&&c.length>=s?dt(r,h,m,c):[];c=null,u(e=>{let t=e.findIndex(e=>/^\.(model|subckt|param)\b/i.test(e.trim()));e.splice(t<0?e.length:t,0,`${m} ${i.slice(0,s).join(` `)} ${l}`,``),o&&bt(e,l),g.length&&e.push(...g)})})}}return d(),n}var Et=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`pedal`;function Dt(e,t){let n=e=>`"${e.replace(/"/g,`""`)}"`;return[`Part,Type,Value`,...e.filter(e=>![`v`,`e`,`k`].includes(e.letter)&&![`opamp`].includes(e.value.toLowerCase())).map(e=>{let r=e.value.toLowerCase()===`pot`?e.params.find(e=>/^r=/i.test(e))?.slice(2)??``:e.value;return[e.name,wt(e,t),r].map(n).join(`,`)})].join(`
`)+`
`}function Ot(e,t,n){if(w)return void me(e,t);let r=URL.createObjectURL(new Blob([t],{type:n}));Object.assign(document.createElement(`a`),{href:r,download:e}).click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function kt(e,t){let n=e.netlist.split(`
`),r=n.findIndex(e=>/^\*@pedal\b/i.test(e));return r>=0&&(n[r]=n[r].replace(/name="[^"]*"/i,`name="${t.replace(/"/g,`'`)}"`)),[`* ${t}: forked from ${e.name} in the PhreakGuitar pedal designer.`,...n].join(`
`)}var At=`phreakguitar.tabs.v1`;function jt(){let e={speed:1,playMyPart:!0,metronome:!1,countIn:!0,volume:.6,open:!1};try{return{...e,...JSON.parse(localStorage.getItem(At)??`{}`)}}catch{return e}}var D=jt(),Mt=()=>{try{localStorage.setItem(At,JSON.stringify(D))}catch{}},Nt=`phreakguitar-tabs`;async function Pt(){return await c,new Promise((e,t)=>{let n=indexedDB.open(Nt,1);n.onupgradeneeded=()=>n.result.createObjectStore(`files`,{keyPath:`name`}),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Ft(e,t){let n=await Pt();try{return await new Promise((r,i)=>{let a=t(n.transaction(`files`,e).objectStore(`files`));a.onsuccess=()=>r(a.result),a.onerror=()=>i(a.error)})}finally{n.close()}}var It=async()=>{try{return(await Ft(`readonly`,e=>e.getAll())).sort((e,t)=>t.added-e.added)}catch{return[]}},Lt=async(e,t)=>{try{await Ft(`readwrite`,n=>n.put({name:e,bytes:t,added:Date.now()}))}catch{}},Rt=async e=>{try{await Ft(`readwrite`,t=>t.delete(e))}catch{}};async function zt(){try{let e=await fetch(`/__tabs`);return e.ok?await e.json():[]}catch{return[]}}var Bt=/\.(gp|gp3|gp4|gp5|gpx|gp7|musicxml|mxl|xml)$/i,Vt=e=>e.replace(Bt,``).replace(/[_]+/g,` `).replace(/\s*\(\d+\)$/,``).trim();function Ht(e){let t=document.createElement(`section`);t.className=`card tabs`,t.setAttribute(`aria-label`,`Tabs`),t.hidden=!D.open,t.innerHTML=`
    <div class="tabs-head">
      <h2>Tabs</h2>
      <select class="tabs-file" aria-label="Tab file"><option value="">Pick a tab…</option></select>
      <button class="tabs-open">Open file…</button>
      <input class="tabs-input" type="file" accept=".gp,.gp3,.gp4,.gp5,.gpx,.gp7,.musicxml,.mxl,.xml" hidden>
      <span class="tabs-find">
        <input class="tabs-q" type="search" placeholder="Song or artist" aria-label="Search Ultimate Guitar for">
        <button class="link tabs-ug">Find on Ultimate Guitar</button>
      </span>
      <button class="link tabs-forget" hidden>Remove from this browser</button>
    </div>
    <div class="tabs-transport" hidden>
      <button class="tabs-play" aria-label="Play">▶ Play</button>
      <button class="tabs-stop" aria-label="Stop">■</button>
      <label>Track <select class="tabs-track"></select></label>
      <label class="tabs-speed">Speed <input type="range" min="25" max="150" step="5"> <output></output></label>
      <label class="switch"><input type="checkbox" class="tabs-mypart"> <span>Play my part (mute this track)</span></label>
      <label>Backing <input type="range" class="tabs-vol" min="0" max="100"></label>
      <label class="switch"><input type="checkbox" class="tabs-loop"> <span>Loop</span></label>
      <label class="switch"><input type="checkbox" class="tabs-click"> <span>Metronome</span></label>
      <label class="switch"><input type="checkbox" class="tabs-countin"> <span>Count-in</span></label>
      <span class="tabs-pos hint"></span>
    </div>
    <div class="tabs-view"><div class="tabs-score"></div></div>
    <p class="hint tabs-hint">Guitar Pro (.gp, .gp5, .gpx…) or MusicXML. Files you open or drop here are kept in this browser.
      Drag across bars to pick a section, then Loop. Space plays and pauses.</p>`;let n=e=>t.querySelector(e),r=n(`.tabs-file`),i=n(`.tabs-transport`),a=n(`.tabs-view`),o=n(`.tabs-score`),s=n(`.tabs-play`),c=n(`.tabs-track`),l=n(`.tabs-speed input`),u=n(`.tabs-speed output`),d=n(`.tabs-pos`),f=null,p=null,h=null;async function g(){return p||(f=await m(()=>import(`./alphaTab-Dz43L4Is.js`),[]),p=new f.AlphaTabApi(o,{core:{fontDirectory:`/font/`},display:{staveProfile:f.StaveProfile.Default,scale:.95},player:{playerMode:f.PlayerMode.EnabledSynthesizer,soundFont:`/soundfont/sonivox.sf2`,enableCursor:!0,enableAnimatedBeatCursor:!0,enableUserInteraction:!0,scrollElement:a}}),p.scoreLoaded.on(e=>{h=e,c.replaceChildren(...e.tracks.map((e,t)=>new Option(e.name||`Track ${t+1}`,String(t))));let t=e.tracks.findIndex(e=>/guit|gtr|lead|rhythm/i.test(e.name)),r=D.track!==void 0&&D.track<e.tracks.length?D.track:Math.max(0,t);c.value=String(r),_(r),i.hidden=!1;let a=n(`.tabs-q`);a.value||=[e.title,e.artist].filter(Boolean).join(` `)}),p.playerReady.on(async()=>{v();let t=e.outputDeviceId();if(t)try{let e=(await p.enumerateOutputDevices()).find(e=>e.deviceId===t);e&&await p.setOutputDevice(e)}catch{}}),p.playerStateChanged.on(e=>{s.textContent=e.state===f.synth.PlayerState.Playing?`❚❚ Pause`:`▶ Play`}),p.playerPositionChanged.on(e=>{let t=e=>`${Math.floor(e/6e4)}:${String(Math.floor(e/1e3)%60).padStart(2,`0`)}`;d.textContent=`${t(e.currentTime)} / ${t(e.endTime)}`}),p)}function _(e){p&&h&&(D.track=e,Mt(),p.renderTracks([h.tracks[e]]),v())}function v(){if(!p||!h)return;p.playbackSpeed=D.speed,p.masterVolume=D.volume,p.metronomeVolume=+!!D.metronome,p.countInVolume=+!!D.countIn,p.changeTrackMute(h.tracks,!1);let e=h.tracks[D.track??0];D.playMyPart&&e&&p.changeTrackMute([e],!0)}async function b(e){(await g()).load(new Uint8Array(e)),y(`tab_loaded`,{format:D.file?.name.split(`.`).pop()?.toLowerCase()??`unknown`})}async function x(e){let[t,i]=await Promise.all([zt(),It()]),a=(e,t)=>{if(!t.length)return[];let n=Object.assign(document.createElement(`optgroup`),{label:e});return n.append(...t),[n]},o=(e,t)=>new Option(t,e);r.replaceChildren(new Option(`Pick a tab…`,``),...a(`Downloads`,t.filter(e=>e.folder===`downloads`).map(e=>o(`folder:${e.folder}/${e.name}`,Vt(e.name)))),...a(`Tabs folder`,t.filter(e=>e.folder===`tabs`).map(e=>o(`folder:${e.folder}/${e.name}`,Vt(e.name)))),...a(`In this browser`,i.map(e=>o(`browser:${e.name}`,Vt(e.name)))));let s=e??(D.file?D.file.source===`folder`?`folder:${D.file.folder}/${D.file.name}`:`browser:${D.file.name}`:``);r.value=[...r.options].some(e=>e.value===s)?s:``,n(`.tabs-forget`).hidden=!r.value.startsWith(`browser:`)}async function ee(){let e=r.value;if(n(`.tabs-forget`).hidden=!e.startsWith(`browser:`),e)try{if(e.startsWith(`folder:`)){let[t,...n]=e.slice(7).split(`/`),r=n.join(`/`),i=await fetch(`/__tabs/${encodeURIComponent(t)}/${encodeURIComponent(r)}`);if(!i.ok)throw Error(`not found`);D.file={source:`folder`,folder:t,name:r},await b(await i.arrayBuffer())}else{let t=e.slice(8),n=(await It()).find(e=>e.name===t);if(!n)throw Error(`not found`);D.file={source:`browser`,name:t},await b(n.bytes)}D.track=void 0,Mt()}catch{d.textContent=`Couldn't open that file.`}}async function te(e){if(!Bt.test(e.name))return;let t=await e.arrayBuffer();await Lt(e.name,t.slice(0)),D.file={source:`browser`,name:e.name},D.track=void 0,Mt(),await x(`browser:${e.name}`),await b(t)}r.addEventListener(`change`,()=>void ee()),n(`.tabs-open`).addEventListener(`click`,async()=>{let e=n(`.tabs-input`);if(!w)return e.click();let t=await he(`Open a tab`,e.accept).catch(()=>null);t&&te(t)}),n(`.tabs-input`).addEventListener(`change`,e=>{let t=e.target.files?.[0];t&&te(t)}),t.addEventListener(`dragover`,e=>{e.preventDefault(),t.classList.add(`drop`)}),t.addEventListener(`dragleave`,()=>t.classList.remove(`drop`)),t.addEventListener(`drop`,e=>{e.preventDefault(),t.classList.remove(`drop`);let n=e.dataTransfer?.files[0];n&&te(n)}),n(`.tabs-forget`).addEventListener(`click`,async()=>{let e=r.value;e.startsWith(`browser:`)&&(await Rt(e.slice(8)),D.file=void 0,Mt(),await x(``))}),n(`.tabs-ug`).addEventListener(`click`,()=>{let e=n(`.tabs-q`).value.trim(),t=e?`https://www.ultimate-guitar.com/search.php?search_type=title&value=${encodeURIComponent(e)}`:`https://www.ultimate-guitar.com/`;window.open(t,`_blank`,`noopener`)}),s.addEventListener(`click`,()=>p?.playPause()),n(`.tabs-stop`).addEventListener(`click`,()=>p?.stop()),c.addEventListener(`change`,()=>_(Number(c.value))),l.value=String(Math.round(D.speed*100)),u.textContent=`${l.value}%`,l.addEventListener(`input`,()=>{D.speed=Number(l.value)/100,u.textContent=`${l.value}%`,Mt(),p&&(p.playbackSpeed=D.speed)});let ne=n(`.tabs-vol`);ne.value=String(Math.round(D.volume*100)),ne.addEventListener(`input`,()=>{D.volume=Number(ne.value)/100,Mt(),p&&(p.masterVolume=D.volume)});let S=(e,t,r)=>{let i=n(e);i.checked=t(),i.addEventListener(`change`,()=>{r(i.checked),Mt(),v()})};S(`.tabs-mypart`,()=>D.playMyPart,e=>{D.playMyPart=e}),S(`.tabs-click`,()=>D.metronome,e=>{D.metronome=e}),S(`.tabs-countin`,()=>D.countIn,e=>{D.countIn=e});let C=n(`.tabs-loop`);C.addEventListener(`change`,()=>{p&&(p.isLooping=C.checked)}),document.addEventListener(`keydown`,e=>{e.code===`Space`&&!t.hidden&&p&&(e.target.closest(`input, select, textarea, button`)||(e.preventDefault(),p.playPause()))});let re=!1;async function ie(){re?await x(r.value):(re=!0,await x(),r.value&&await ee())}return D.open&&ie(),{el:t,isOpen:()=>!t.hidden,toggle(){return t.hidden=!t.hidden,D.open=!t.hidden,Mt(),t.hidden?p?.pause():ie(),!t.hidden}}}var Ut=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function Wt(e,t){let n=document.createElement(`div`);n.className=`stage-view stage-${t}`,n.innerHTML=`
    ${t===`full`?`<div class="stage-top">
      <button class="link stage-tuner">Tuner (T)</button>
      <button class="link stage-close">Exit stage view (Esc)</button>
    </div>`:``}
    <div class="stage-preset">
      <button class="nav stage-prev" aria-label="Previous preset">◀</button>
      <div class="stage-name"><b></b><span class="preset-edited" hidden>edited</span></div>
      <button class="nav stage-next" aria-label="Next preset">▶</button>
    </div>
    ${t===`full`?`<p class="stage-notes"></p>`:``}
    <div class="stage-switches"></div>
    <div class="stage-bottom">
      <div class="stage-master"></div>
      <div class="stage-meter"><div class="meter-bar"><div class="meter-fill"></div></div><small>Out</small></div>
      ${t===`mini`?`<button class="link stage-tuner">Tuner (T)</button>`:``}
    </div>`;let r=e=>n.querySelector(e);r(`.stage-prev`).addEventListener(`click`,()=>e.prev()),r(`.stage-next`).addEventListener(`click`,()=>e.next()),n.querySelector(`.stage-close`)?.addEventListener(`click`,()=>e.close?.()),n.querySelector(`.stage-tuner`)?.addEventListener(`click`,()=>e.tuner());let i=new Ee({...e.master.spec,value:e.master.get()});i.onChange=t=>e.master.set(t),r(`.stage-master`).append(i.el);let a=r(`.stage-switches`);function o(){let t=e.preset();r(`.stage-name b`).textContent=t.name,r(`.stage-name .preset-edited`).hidden=!t.edited;let o=n.querySelector(`.stage-notes`);o&&(o.textContent=t.notes??``),a.innerHTML=e.items().map(e=>`
      <button class="stage-fs" data-id="${Ut(e.id)}" aria-pressed="${e.on}">
        <span class="led" aria-hidden="true"></span>
        <span class="stage-fs-name">${Ut(e.label)}</span>
        <kbd>${Ut(e.key)}</kbd>
      </button>`).join(``),a.querySelectorAll(`.stage-fs`).forEach(t=>t.addEventListener(`click`,()=>e.toggle(t.dataset.id))),Math.abs(i.value-e.master.get())>1e-9&&i.set(e.master.get(),!1)}let s=r(`.stage-meter .meter-fill`);return o(),{el:n,refresh:o,level(e,t){s.style.transform=`scaleX(${e})`,n.classList.toggle(`hot`,t)}}}var Gt={off:`Turn on`,empty:`Record`,recording:`Play`,playing:`Overdub`,overdubbing:`Play`,stopped:`Play`},Kt={off:`Off`,empty:`Empty`,recording:`Recording`,playing:`Playing`,overdubbing:`Overdubbing`,stopped:`Stopped`},qt=(e,t)=>{let n=Math.floor(e/t);return`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`};function Jt(e){let t=document.createElement(`div`);t.className=`fxbox looper-box`;let n=null,r=0,i=new Ee({label:`Level`,min:-24,max:6,value:e.level.get(),defaultValue:0,step:.5,format:e=>`${e>0?`+`:``}${e.toFixed(1)} dB`});i.onChange=t=>e.level.set(t);function a(){if(!e.enabled()){t.innerHTML=`<div class="fx-brand"><b>Looper</b><small>60 s · stereo</small></div>
        <p class="looper-off">Record a part, loop it, play over it, then layer more on top. Switching presets doesn't change the loop.</p>
        <button class="looper-on">Turn the looper on</button>
        <p class="hint">Keys: L record / play / overdub · K stop · U undo</p>`,t.querySelector(`.looper-on`).addEventListener(`click`,()=>{e.setEnabled(!0),a()});return}t.innerHTML=`<div class="fx-brand"><b>Looper</b><small>60 s · stereo</small></div>
      <div class="looper-ring" aria-hidden="true">
        <svg viewBox="0 0 100 100"><circle class="lr-track" cx="50" cy="50" r="42"/><circle class="lr-arc" cx="50" cy="50" r="42" pathLength="100"/></svg>
        <div class="lr-read"><b class="lr-state">Empty</b><span class="lr-time">0:00</span></div>
      </div>
      <button class="looper-main" title="Record, close the loop and play it, overdub on top (L)">Record</button>
      <div class="looper-row">
        <button class="looper-stop" title="Stop; again to play from the top (K)">Stop</button>
        <button class="looper-undo" title="Undo the last overdub; again to bring it back (U)">Undo</button>
        <button class="looper-clear" title="Erase the loop (two clicks)">Clear</button>
      </div>
      <div class="looper-level"></div>
      <button class="link looper-off-btn" title="Turn the looper off (frees its memory)">Turn off</button>`,t.querySelector(`.looper-level`).append(i.el),t.querySelector(`.looper-main`).addEventListener(`click`,()=>e.command(0)),t.querySelector(`.looper-stop`).addEventListener(`click`,()=>e.command(1)),t.querySelector(`.looper-undo`).addEventListener(`click`,()=>e.command(2));let n=t.querySelector(`.looper-clear`);n.addEventListener(`click`,()=>{r?(clearTimeout(r),r=0,n.textContent=`Clear`,e.command(3)):(n.textContent=`Sure?`,r=window.setTimeout(()=>{r=0,n.textContent=`Clear`},2500))}),t.querySelector(`.looper-off-btn`).addEventListener(`click`,()=>{e.setEnabled(!1),a()}),o()}function o(){let r=n,i=e.powered()?r?.state??`empty`:`off`;t.dataset.state=i;let a=e=>t.querySelector(e),o=a(`.looper-main`);if(!o)return;o.textContent=e.powered()?Gt[i===`off`?`empty`:i]:`Power on first`,o.disabled=!e.powered(),a(`.lr-state`).textContent=e.powered()?Kt[i]:`Standby`;let c=s;a(`.lr-time`).textContent=!r||r.length===0?`0:00`:r.state===`recording`?qt(r.length,c):`${qt(r.position,c)} / ${qt(r.length,c)}`;let l=!r||r.length===0||r.state===`recording`?+(r?.state===`recording`):r.position/r.length,u=a(`.lr-arc`);u.style.strokeDasharray=`${(l*100).toFixed(2)} 100`,u.style.opacity=l>0?`1`:`0`;let d=a(`.looper-undo`);d.textContent=r?.canRedo?`Redo`:`Undo`,d.disabled=!r||!r.canUndo&&!r.canRedo,a(`.looper-stop`).textContent=r?.state===`stopped`?`Start`:`Stop`,a(`.looper-stop`).disabled=!r||r.state===`empty`,a(`.looper-clear`).disabled=!r||r.state===`empty`}let s=48e3;return a(),{el:t,render:a,update(e,t){n=e,s=t,o()}}}var Yt=`* The '59 tweed bass amp (5F6-A circuit): the preamp, solved as a circuit; the 6L6
* power section (presence in the feedback loop, GZ34 rectifier sag) is
* the *@power model.
* V1 is a 12AY7 (lower gain than a 12AX7: part of why the tweed bass stays
* clean longer), both halves on one 820R/250u cathode, channels jumpered;
* Bright volume with its bright cap, 270k mixers into V2a, DC-coupled into
* the V2b cathode follower and the tweed tone stack.
*
*@amp name="Fender '59 Bassman" based="Fender 5F6-A Bassman" face=tweed oversample=4
*@control presence label="Presence" taper=lin default=0.5
*@control middle label="Middle" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.5
*@control treble label="Treble" taper=lin default=0.6
*@control bright label="Bright" taper=audio default=0.5
*@control normal label="Normal" taper=audio default=0.4
*@control response label="Response" taper=lin default=0.5
*@power tubes=6L6 nfb=0.3 presence=presence headroom=32 count=2 pi=12AX7 rectifier=GZ34 bplus=430 cap=40 idle=90 full=240 rsource=60 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vb1 b1 0 DC 330
Vb2 b2 0 DC 300

* V1: 12AY7, both halves on a shared bypassed cathode.
Rg1 in g1 68k
XV1A p1 g1 k1 TRIODE MU=41.78 EX=1.183 KG1=1283.7 KP=328.8 KVB=2847.7
DG1 g1 k1 DGRID
Rg2 in g2 68k
XV1B p2 g2 k1 TRIODE MU=41.78 EX=1.183 KG1=1283.7 KP=328.8 KVB=2847.7
DG2 g2 k1 DGRID
Rk1 k1 0 820
Ck1 k1 0 250u
Rp1 b2 p1 100k
Rp2 b2 p2 100k

* Normal and Bright volumes, mixed.
C1 p1 n1 20n
XNORMAL n1 nw 0 POT R=1meg pos={normal}
Rm1 nw mix 270k
C2 p2 br1 20n
XBRIGHT br1 bw 0 POT R=1meg pos={bright}
Cbr br1 bw 100p
Rm2 bw mix 270k

* V2a gain stage DC-coupled into the V2b cathode follower.
XV2A p3 mix k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 mix k3 DGRID
Rk3 k3 0 820
Rp3 b2 p3 100k
XV2B b1 p3 k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 p3 k4 DGRID
Rk4 k4 0 100k

* Tweed tone stack (5F6-A values), from the follower's cathode.
C3 k4 t1 250p
XTREBLE t1 tw tb POT R=250k pos={treble}
Rslope k4 sl 56k
C4 sl tb 20n
C5 sl mt 20n
XBASS tb tb mt POT R=1meg pos={bass}
XMIDDLE mt mt 0 POT R=25k pos={middle}

* Into the phase inverter's grid.
Cpi tw out 20n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param presence=0.5
.param middle=0.5
.param bass=0.154
.param treble=0.6
.param bright=0.154
.param normal=0.0816
.param response=0.5
.end`,Xt=`* The 22 W black-panel reverb amp (AB763 circuit), Vibrato channel: the same
* preamp as the Twin's, except there is no Middle control - a fixed 6.8k
* where the Twin's 10k Middle pot sits. Spring reverb and optical Vibrato
* after it, then two 6V6s on a GZ34 tube rectifier: about 22 W, so it
* breaks up early and sags - the most recorded amp there is.
* V2A 100k/1.5k/25u, blackface stack from the plate: Treble 250k, Bass
* 250k, 6.8k mid, 100k slope, 250p/0.1u/0.047u; Volume; second stage.
*
*@amp name="Fender Deluxe Reverb" based="Fender Deluxe Reverb (AB763)" face=blackpanel oversample=4
*@control volume label="Volume" taper=audio default=0.4
*@control treble label="Treble" taper=audio default=0.6
*@control bass label="Bass" taper=audio default=0.4
*@control reverb label="Reverb" taper=lin default=0.3
*@control speed label="Speed" taper=lin default=0.5
*@control intensity label="Intensity" taper=lin default=0.0
*@control response label="Response" taper=lin default=0.5
*@power tubes=6V6 nfb=0.4 headroom=22 count=2 pi=12AT7 rectifier=GZ34 bplus=420 cap=16 idle=70 full=150 rsource=120 response=response
*@reverb control=reverb
*@tremolo speed=speed intensity=intensity
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vb2 b2 0 DC 270

* V2A: first stage.
Rleak in 0 1meg
Rg1 in g1 68k
XV2A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 1.5k
Ck1 k1 0 25u
Rp1 b2 p1 100k

* Blackface tone stack, plate-driven.
C1 p1 t1 250p
XTREBLE t1 tw tb POT R=250k pos={treble}
Rslope p1 sl 100k
C2 sl tb 100n
C3 sl mt 47n
XBASS tb tb mt POT R=250k pos={bass}
* No Middle control on a Deluxe: a fixed resistor.
RMID mt 0 6.8k

* Volume, then V2B: second stage.
XVOLUME tw vw 0 POT R=1meg pos={volume}
XV2B p2 vw k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 vw k2 DGRID
Rk2 k2 0 1.5k
Ck2 k2 0 22u
Rp2 b2 p2 100k

* On to the reverb mix and the phase inverter.
Cout p2 out 20n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param volume=0.0816
.param treble=0.2329
.param bass=0.0816
.param reverb=0.3
.param speed=0.5
.param intensity=0
.param response=0.5
.end`,Zt=`* The 4x10 black-panel reverb amp (AB763 circuit), Vibrato channel: the same
* preamp as the Twin's (same tone stack, Middle and all). Spring reverb
* and optical Vibrato after it, then two 6L6s on a GZ34 tube rectifier
* (~45 W: more give than the Twin's solid-state 85 W) into four 10"s.
* V2A 100k/1.5k/25u, blackface stack from the plate: Treble 250k, Bass
* 250k, Middle 10k, 100k slope, 250p/0.1u/0.047u; Volume; second stage.
*
*@amp name="Fender Super Reverb" based="Fender Super Reverb (AB763)" face=blackpanel oversample=4
*@control volume label="Volume" taper=audio default=0.4
*@control treble label="Treble" taper=audio default=0.6
*@control middle label="Middle" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.4
*@control reverb label="Reverb" taper=lin default=0.3
*@control speed label="Speed" taper=lin default=0.5
*@control intensity label="Intensity" taper=lin default=0.0
*@control response label="Response" taper=lin default=0.5
*@power tubes=6L6 nfb=0.45 headroom=36 count=2 pi=12AT7 rectifier=GZ34 bplus=460 cap=20 idle=90 full=240 rsource=70 response=response
*@reverb control=reverb
*@tremolo speed=speed intensity=intensity
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vb2 b2 0 DC 270

* V2A: first stage.
Rleak in 0 1meg
Rg1 in g1 68k
XV2A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 1.5k
Ck1 k1 0 25u
Rp1 b2 p1 100k

* Blackface tone stack, plate-driven.
C1 p1 t1 250p
XTREBLE t1 tw tb POT R=250k pos={treble}
Rslope p1 sl 100k
C2 sl tb 100n
C3 sl mt 47n
XBASS tb tb mt POT R=250k pos={bass}
XMIDDLE mt mt 0 POT R=10k pos={middle}

* Volume, then V2B: second stage.
XVOLUME tw vw 0 POT R=1meg pos={volume}
XV2B p2 vw k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 vw k2 DGRID
Rk2 k2 0 1.5k
Ck2 k2 0 22u
Rp2 b2 p2 100k

* On to the reverb mix and the phase inverter.
Cout p2 out 20n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param volume=0.0816
.param treble=0.2329
.param middle=0.5
.param bass=0.0816
.param reverb=0.3
.param speed=0.5
.param intensity=0
.param response=0.5
.end`,Qt=`* The 100 W black-panel reverb amp (AB763 circuit), Vibrato channel: the preamp,
* solved as a circuit; the built-in spring reverb and the optical "Vibrato"
* (a tremolo) run after it, then the 4x6L6 power section (heavy feedback,
* solid-state rectifier: almost no sag, the famous clean headroom).
* V2A 100k/1.5k/25u, the blackface tone stack driven straight from the
* plate (no cathode follower): Treble 250k, Bass 250k, Middle 10k, 100k
* slope, 250p/0.1u/0.047u; Volume; second gain stage.
*
*@amp name="Fender Twin Reverb" based="Fender Twin Reverb (AB763)" face=blackpanel oversample=4
*@control volume label="Volume" taper=audio default=0.4
*@control treble label="Treble" taper=audio default=0.6
*@control middle label="Middle" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.4
*@control reverb label="Reverb" taper=lin default=0.3
*@control speed label="Speed" taper=lin default=0.5
*@control intensity label="Intensity" taper=lin default=0.0
*@control response label="Response" taper=lin default=0.5
*@power tubes=6L6 nfb=0.5 headroom=45 count=4 pi=12AT7 rectifier=silicon bplus=460 cap=100 idle=150 full=460 rsource=20 response=response
*@reverb control=reverb
*@tremolo speed=speed intensity=intensity
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vb2 b2 0 DC 270

* V2A: first stage.
Rleak in 0 1meg
Rg1 in g1 68k
XV2A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 1.5k
Ck1 k1 0 25u
Rp1 b2 p1 100k

* Blackface tone stack, plate-driven.
C1 p1 t1 250p
XTREBLE t1 tw tb POT R=250k pos={treble}
Rslope p1 sl 100k
C2 sl tb 100n
C3 sl mt 47n
XBASS tb tb mt POT R=250k pos={bass}
XMIDDLE mt mt 0 POT R=10k pos={middle}

* Volume, then V2B: second stage.
XVOLUME tw vw 0 POT R=1meg pos={volume}
XV2B p2 vw k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 vw k2 DGRID
Rk2 k2 0 1.5k
Ck2 k2 0 22u
Rp2 b2 p2 100k

* On to the reverb mix and the phase inverter.
Cout p2 out 20n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param volume=0.0816
.param treble=0.2329
.param middle=0.5
.param bass=0.0816
.param reverb=0.3
.param speed=0.5
.param intensity=0
.param response=0.5
.end`,$t=`* The first British 45 W head (1965 circuit, also in the 1962 combo): a British
* copy of the '59 tweed bass amp. The preamp is the 5F6-A's - both V1 halves on
* one 820R/250u cathode, 270k mixers, V2a DC-coupled into the V2b cathode
* follower, the 56k-slope stack - with a 12AX7 in V1 where the tweed bass has
* a 12AY7 (more gain: why it breaks up sooner), a 500p bright cap on the
* High Treble channel and 22n stack caps. Two KT66s on a GZ34 rectifier.
* The amp of the mid-60s British blues-rock records.
*
*@amp name="Marshall JTM45" based="Marshall JTM45" face=plexi oversample=4
*@control presence label="Presence" taper=lin default=0.5
*@control middle label="Middle" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.5
*@control treble label="Treble" taper=lin default=0.6
*@control loud1 label="Loudness I" taper=audio default=0.5
*@control loud2 label="Loudness II" taper=audio default=0.3
*@control response label="Response" taper=lin default=0.5
*@power tubes=KT66 nfb=0.3 presence=presence headroom=30 count=2 pi=12AX7 rectifier=GZ34 bplus=430 cap=32 idle=90 full=230 rsource=70 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vb1 b1 0 DC 330
Vb2 b2 0 DC 300

* V1: 12AX7 (ECC83), both halves on a shared bypassed cathode.
Rg1 in g1 68k
XV1A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rg2 in g2 68k
XV1B p2 g2 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 g2 k1 DGRID
Rk1 k1 0 820
Ck1 k1 0 250u
Rp1 b2 p1 100k
Rp2 b2 p2 100k

* Loudness II (Normal) and Loudness I (High Treble), mixed.
C1 p1 n1 20n
XLOUD2 n1 nw 0 POT R=1meg pos={loud2}
Rm1 nw mix 270k
C2 p2 br1 20n
XLOUD1 br1 bw 0 POT R=1meg pos={loud1}
Cbr br1 bw 500p
Rm2 bw mix 270k

* V2a gain stage DC-coupled into the V2b cathode follower.
XV2A p3 mix k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 mix k3 DGRID
Rk3 k3 0 820
Rp3 b2 p3 100k
XV2B b1 p3 k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 p3 k4 DGRID
Rk4 k4 0 100k

* The tone stack (5F6-A layout, 22n caps), from the follower's cathode.
C3 k4 t1 250p
XTREBLE t1 tw tb POT R=250k pos={treble}
Rslope k4 sl 56k
C4 sl tb 22n
C5 sl mt 22n
XBASS tb tb mt POT R=1meg pos={bass}
XMIDDLE mt mt 0 POT R=25k pos={middle}

* Into the phase inverter's grid.
Cpi tw out 20n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param presence=0.5
.param middle=0.5
.param bass=0.154
.param treble=0.6
.param loud1=0.1545
.param loud2=0.0612
.param response=0.5
.end`,en=`* The late-'60s British 100 W "plexi" head (1959 circuit): the preamp,
* solved as a circuit; the EL34 power section is the *@power model.
* Both channels jumpered, the way it's usually played: the guitar feeds
* V1a (High Treble, Loudness I, 5000p bright cap) and V1b (Normal,
* Loudness II); 470k mixers into V2a, DC-coupled to the V2b cathode
* follower that drives the British tone stack.
*
*@amp name="Marshall 1959 Super Lead" based="Marshall 1959 Super Lead (plexi)" face=plexi oversample=4
*@control presence label="Presence" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.5
*@control middle label="Middle" taper=lin default=0.5
*@control treble label="Treble" taper=lin default=0.6
*@control loud1 label="Loudness I" taper=audio default=0.6
*@control loud2 label="Loudness II" taper=audio default=0.4
*@control response label="Response" taper=lin default=0.5
*@power tubes=EL34 nfb=0.35 presence=presence headroom=34 count=4 pi=12AX7 rectifier=silicon bplus=470 cap=50 idle=140 full=450 rsource=25 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Supplies (B+ after the preamp dropping resistors).
Vb1 b1 0 DC 330
Vb2 b2 0 DC 300

* V1a: High Treble channel.
Rg1 in g1 68k
XV1A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 820
Ck1 k1 0 0.68u
Rp1 b2 p1 100k
C1 p1 v1t 22n
XLOUD1 v1t vw1 0 POT R=1meg pos={loud1}
Cbr v1t vw1 5n
Rm1 vw1 mix 470k

* V1b: Normal channel.
Rg2 in g2 68k
XV1B p2 g2 k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 g2 k2 DGRID
Rk2 k2 0 820
Ck2 k2 0 250u
Rp2 b2 p2 100k
C2 p2 v2t 22n
XLOUD2 v2t vw2 0 POT R=1meg pos={loud2}
Rm2 vw2 mix 470k

* V2a gain stage, DC-coupled into the V2b cathode follower.
XV2A p3 mix k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 mix k3 DGRID
Rk3 k3 0 820
Rp3 b2 p3 100k
XV2B b1 p3 k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 p3 k4 DGRID
Rk4 k4 0 100k

* British tone stack, driven from the follower's cathode.
C3 k4 t1 470p
XTREBLE t1 tw tb POT R=220k pos={treble}
Rslope k4 sl 33k
C4 sl tb 22n
C5 sl mt 22n
XBASS tb tb mt POT R=1meg pos={bass}
XMIDDLE mt mt 0 POT R=25k pos={middle}

* Into the phase inverter's grid.
Cpi tw out 22n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param bass=0.154
.param middle=0.5
.param treble=0.6
.param loud1=0.2329
.param loud2=0.0816
.param presence=0.5
.param response=0.5
.end`,tn=`* The early-80s British 100 W master-volume head (2203 circuit): the preamp, solved as a
* circuit; the EL34 power section is the *@power model.
* First stage 100k / 2.7k with a small 0.68u bypass (bass kept out of the
* distortion), 470k || 470p into the Pre-amp volume, the 10k "cold
* clipper" second stage that gives the 800 its tight crunch, an 820R third
* stage DC-coupled into the cathode follower, the British tone stack, and
* the Master volume ahead of the phase inverter.
*
*@amp name="Marshall JCM800 2203" based="Marshall JCM800 2203" face=brit800 oversample=4
*@control presence label="Presence" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.5
*@control middle label="Middle" taper=lin default=0.6
*@control treble label="Treble" taper=lin default=0.6
*@control master label="Master" taper=audio default=0.6
*@control preamp label="Pre-amp" taper=audio default=0.6
*@control response label="Response" taper=lin default=0.5
*@power tubes=EL34 nfb=0.35 presence=presence headroom=30 count=4 pi=12AX7 rectifier=silicon bplus=470 cap=50 idle=140 full=450 rsource=25 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

Vb1 b1 0 DC 330
Vb2 b2 0 DC 300

* First stage.
Rg1 in g1 68k
XV1B p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 2.7k
Ck1 k1 0 0.68u
Rp1 b2 p1 100k

* 470k || 470p into the Pre-amp volume.
C1 p1 a1 22n
Ra a1 pt 470k
Cpk a1 pt 470p
XPREAMP pt pw 0 POT R=1meg pos={preamp}

* Second stage: the cold clipper (10k unbypassed cathode).
XV1A p2 pw k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 pw k2 DGRID
Rk2 k2 0 10k
Rp2 b2 p2 100k

* Third stage, DC-coupled into the cathode follower.
C2 p2 g3 22n
Rgl3 g3 0 470k
XV2A p3 g3 k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 g3 k3 DGRID
Rk3 k3 0 820
Ck3 k3 0 0.68u
Rp3 b2 p3 100k
XV2B b1 p3 k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 p3 k4 DGRID
Rk4 k4 0 100k

* British tone stack.
C3 k4 t1 470p
XTREBLE t1 tw tb POT R=220k pos={treble}
Rslope k4 sl 33k
C4 sl tb 22n
C5 sl mt 22n
XBASS tb tb mt POT R=1meg pos={bass}
XMIDDLE mt mt 0 POT R=25k pos={middle}

* Master volume, then the phase inverter's grid.
Cm tw mtop 22n
XMASTER mtop mw 0 POT R=1meg pos={master}
Cpi mw out 22n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param presence=0.5
.param bass=0.154
.param middle=0.6
.param treble=0.6
.param master=0.2329
.param preamp=0.2329
.param response=0.5
.end`,nn=`* The 1970s British 100 W high-headroom head (DR103 circuit): the preamp, solved as a
* circuit, per the component list at circuitcodex.com/amps/dr103. Normal
* and Brilliant channels jumpered: V1 (two 12AX7 halves, 220k plates, one
* 1.5k/100u cathode), the Brilliant channel coupled through only 1n (its
* brightness), 470k volumes and 470k mixers into V2B (220k, unbypassed
* 2.2k), DC into the V2A cathode follower (120k) that drives the tone stack
* (100p / 220k Treble, 470k Bass, 22k Middle, 47n / 47n, 100k slope); the
* Treble wiper through 220k to the 470k Master; V3B driver (100k, 2.2k
* with 47n: a treble lift), then the V3A cathode follower (grid fed from
* V3B's plate through 1.8M) into the 12AT7 phase inverter. Four EL34s on
* a silicon bridge and 2x220u at 480 V: loud, clean and stiff.
*
*@amp name="Hiwatt DR103" based="Hiwatt DR103" face=britclean oversample=4
*@control normal label="Normal" taper=audio default=0.5
*@control brilliant label="Brilliant" taper=audio default=0.3
*@control bass label="Bass" taper=audio default=0.5
*@control treble label="Treble" taper=lin default=0.5
*@control middle label="Middle" taper=lin default=0.5
*@control presence label="Presence" taper=lin default=0.4
*@control master label="Master" taper=audio default=0.5
*@control response label="Response" taper=lin default=0.5
*@power tubes=EL34 nfb=0.45 presence=presence headroom=40 count=4 pi=12AT7 rectifier=silicon bplus=480 cap=110 idle=150 full=460 rsource=20 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Preamp supplies (after the droppers).
Vb5 b5 0 DC 320
Vb3 b3 0 DC 400

* V1: both channels, one shared bypassed cathode.
R1s in g1 68k
Rg1 g1 0 1meg
R3s in g2 68k
Rg2 g2 0 1meg
XV1A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
XV1B p2 g2 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 g2 k1 DGRID
Rk1 k1 0 1.5k
Ck1 k1 0 100u
Rl1 b5 p1 220k
Rl2 b5 p2 220k

* Brilliant (1n coupling) and Normal (10n) volumes, mixed.
C2 p1 v1t 1n
XBRILLIANT v1t vw1 0 POT R=470k pos={brilliant}
C3 p2 v2t 10n
XNORMAL v2t vw2 0 POT R=470k pos={normal}
Rm1 vw1 mix 470k
Rm2 vw2 mix 470k

* V2B gain stage, DC into the V2A cathode follower.
XV2B p3 mix k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 mix k3 DGRID
Rk2 k3 0 2.2k
Rl3 b3 p3 220k
XV2A b3 p3 k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 p3 k4 DGRID
Rkcf k4 0 120k

* The tone stack, from the follower's cathode.
C4 k4 t1 100p
XTREBLE t1 tw tb POT R=220k pos={treble}
Rslope k4 sl 100k
C5 sl tb 47n
C6 sl mt 47n
XBASS tb tb mt POT R=470k pos={bass}
XMIDDLE mt mt 0 POT R=22k pos={middle}

* Treble wiper through 220k to the Master.
Rtm tw mv 220k
XMASTER mv mw 0 POT R=470k pos={master}

* V3B driver, partly bypassed cathode.
XV3B p5 mw k5 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG5 mw k5 DGRID
Rk3 k5 0 2.2k
Ck3 k5 0 47n
Rl4 b3 p5 100k

* V3A cathode follower: grid from V3B's plate (22n || 1.8M), 1M down.
C8 p5 g6 22n
R18 p5 g6 1.8meg
Rg3 g6 0 1meg
XV3A b3 g6 k6 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG6 g6 k6 DGRID
Rkcf2 k6 0 220k

* Into the phase inverter's grid.
Cpi k6 out 100n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param normal=0.1545
.param brilliant=0.0612
.param bass=0.1545
.param treble=0.5
.param middle=0.5
.param presence=0.4
.param master=0.1545
.param response=0.5
.end
`,rn=`* The early-70s British "graphic-panel" 120 W head (Mk II circuit), the preamp solved as a
* circuit from the 1972 schematics as redrawn by B. Hickmott (el34world).
* V1A (220k / 2.2k / 50u) into its own tone stack: a Baxandall-like
* sum of a Bass network (100k into a 1M pot with 2.2n top-to-wiper, 22n
* wiper-to-bottom, 22k to ground; wiper through 100k) and a Treble network
* (1.5n into a 1M pot over 10n). The 1M Gain pot (330p bright cap) feeds
* V1B (220k / 2.2k / 50u), then the six-way voicing switch: a chain of 4.7n, 4.7n, 2.2n,
* 1n and 330p that a six-way switch taps - each click adds a cap in
* series and takes more low end away. Then V2A (100k, 1n across the plate
* load) whose 1.5k cathode carries the HF "Boost": a 1k pot feeding a 2 mH
* choke and 0.47u to ground, a series resonance near 5 kHz that bypasses
* the cathode there. Into the cathodyne; four EL34s on a silicon bridge.
*
*@amp name="Orange OR120" based="Orange Graphic 120 Mk II" face=graphic oversample=4
*@control gain label="Gain" taper=audio default=0.5
*@control bass label="Bass" taper=audio default=0.5
*@control treble label="Treble" taper=audio default=0.5
*@control fac label="F.A.C." taper=lin default=0 positions="1,2,3,4,5,6"
*@control boost label="HF Drive" taper=lin default=0.3
*@control response label="Response" taper=lin default=0.5
*@power tubes=EL34 nfb=0.25 headroom=36 count=4 pi=12AX7 rectifier=silicon bplus=480 cap=50 idle=150 full=460 rsource=25 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Preamp supplies (C+ and D+, after the 33k droppers).
Vc vc 0 DC 330
Vd vd 0 DC 300

* V1A.
R68 in g1 68k
Rg1 g1 0 1meg
XV1A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 2.2k
Ck1 k1 0 50u
Rp1 vd p1 220k
C1 p1 t 68n

* The tone stack: Bass network ...
Rb1 t bt 100k
XBASS bt bw bb POT R=1meg pos={bass}
Cb1 bt bw 2.2n
Cb2 bw bb 22n
Rb2 bb 0 22k
Rb3 bw o 100k
* ... and Treble network, summed at the Treble wiper.
Ct1 t tt 1.5n
XTREBLE tt o tb POT R=1meg pos={treble}
Ct2 tb 0 10n

* Gain, with its bright cap, into V1B.
XGAIN o gw 0 POT R=1meg pos={gain}
Cg o gw 330p
XV1B p2 gw k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 gw k2 DGRID
Rk2 k2 0 2.2k
Ck2 k2 0 50u
Rp2 vd p2 220k
C2 p2 f0 68n

* Voicing: the switch taps a chain of series caps.
Cf1 f0 f1 4.7n
Cf2 f1 f2 4.7n
Cf3 f2 f3 2.2n
Cf4 f3 f4 1n
Cf5 f4 f5 330p
XFAC1 f0 fo SW pos={fac} k=0 n=6
XFAC2 f1 fo SW pos={fac} k=1 n=6
XFAC3 f2 fo SW pos={fac} k=2 n=6
XFAC4 f3 fo SW pos={fac} k=3 n=6
XFAC5 f4 fo SW pos={fac} k=4 n=6
XFAC6 f5 fo SW pos={fac} k=5 n=6

* V2A (through the 100k of the reverb loop), 1n across its plate load,
* the HF Drive network on its cathode.
Rin2 fo g3 100k
Rg3 g3 0 200k
XV2A p3 g3 k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 g3 k3 DGRID
Rp3 vc p3 100k
Cp3 vc p3 1n
Rk3 k3 0 1.5k
XBOOST k3 bw2 0 POT R=1k pos={boost}
Lb bw2 bl 2m
Cbst bl 0 0.47u

* Into the cathodyne phase inverter's grid.
C3 p3 out 68n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

* A switch throw: closed (1 ohm) at position k of n, open (1 Gohm) otherwise.
.subckt SW a b pos=0 k=0 n=2
R1 a b {abs(pos*(n-1)-k) < 0.5 ? 1 : 1e9}
.ends

.param gain=0.1545
.param bass=0.1545
.param treble=0.1545
.param fac=0
.param boost=0.3
.param response=0.5
.end
`,an=`* The late-80s hot-rod 100 W super-lead head (1987 circuit), the preamp solved as a
* circuit from the revised schematic (Mar 1996 drawing with corrections,
* el34world), including the builders' correction that the clean channel
* is fed from before the lead channel's 2n || 470k network, and the 1n
* across the Overdrive Preamp pot that real units have. Input V1b (220k /
* 1.8k / 1u). Lead: 2n || 470k, Overdrive Preamp (500k), 470k into V2a
* (100k / 1.8k / 1u), 470k into V2b - the cold stage: 39k unbypassed
* cathode, 1n across its 100k plate load - whose clipping is its grind.
* Clean: 470k into the Normal Volume and V1a (100k, 2.2k unbypassed) through
* 2.2M || 120p. Both meet at 330k, then V3b (220k / 1.8k / 1u) with its
* cathode follower, and the FX return stage (V4b 220k / 2.2k, V4a follower)
* into the British-type stack (470p / 250k Treble, 47k slope, 20n / 20n,
* 1M Bass, 25k Middle) and the two Masters. Optocouplers switch channels:
* VR1 + VR4 on in Clean, VR2 + VR3 in Overdrive (here SW throws). Four 6L6s
* on ~497 V silicon. Eight triodes: the heaviest amp here.
*
*@amp name="Soldano SLO-100" based="Soldano SLO-100" face=hotrod oversample=4
*@control normalvol label="Normal" taper=audio default=0.5
*@control preamp label="Preamp" taper=audio default=0.6
*@control bass label="Bass" taper=audio default=0.5
*@control middle label="Middle" taper=lin default=0.5
*@control treble label="Treble" taper=lin default=0.5
*@control normmaster label="Norm Master" taper=audio default=0.5
*@control odmaster label="OD Master" taper=audio default=0.4
*@control mode label="Mode" taper=lin default=1 positions="Clean,Overdrive"
*@control presence label="Presence" taper=lin default=0.4
*@control response label="Response" taper=lin default=0.5
*@power tubes=6L6 nfb=0.35 presence=presence headroom=36 count=4 pi=12AX7 rectifier=silicon bplus=497 cap=200 idle=160 full=480 rsource=20 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Preamp supplies (B2, B3, B4 on the schematic).
Vb2 b2 0 DC 378
Vb3 b3 0 DC 350
Vb4 b4 0 DC 359

* V1b: input stage.
R2 in g1 68k
R1 g1 0 1meg
XV1B p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
R3 k1 0 1.8k
C1 k1 0 1u
R4 b4 p1 220k
C2 p1 a 20n

* Lead channel: 2n || 470k, Overdrive Preamp (1n across it), 470k to V2a.
C3 a b 2n
R5 a b 470k
XPREAMP b pw 0 POT R=500k pos={preamp}
C100 b pw 1n
R8 pw g2 470k
XV2A p2 g2 k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 g2 k2 DGRID
R9 k2 0 1.8k
C4 k2 0 1u
R11 b3 p2 100k
C6 p2 c6 20n
R12 c6 c 470k
R13 c 0 1meg
* VR1 (clean mode) shunts the lead path.
XVR1 c 0 SW pos={mode} k=0 n=2

* V2b: the cold stage.
XV2B p3 c k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 c k3 DGRID
R14 k3 0 39k
R19 b3 p3 100k
C9 b3 p3 1n
C10 p3 d 20n
R20 d 0 2.2meg

* Clean channel (fed from before the 2n || 470k): 470k, Normal Volume, V1a.
R10 a n1 470k
XNORMAL n1 nw 0 POT R=500k pos={normalvol}
XV1A p4 nw k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 nw k4 DGRID
R16 k4 0 2.2k
R15 b4 p4 100k
C7 p4 e 20n
R17 e x 2.2meg
C8 e x 120p
R18 x 0 330k
* VR2 (overdrive mode) brings the lead channel in.
XVR2 d x SW pos={mode} k=1 n=2

* V3b gain stage, DC into the V3a cathode follower.
R21 x g5 220k
XV3B p5 g5 k5 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG5 g5 k5 DGRID
R23 k5 0 1.8k
C11 k5 0 1u
R22 b2 p5 220k
XV3A b2 p5 k6 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG6 p5 k6 DGRID
R25 k6 0 100k

* The FX loop (send normalled to return) into the return stage.
C12 k6 r 1u
R26 r 0 1meg
XV4B p7 r k7 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG7 r k7 DGRID
R27 k7 0 2.2k
R28 b2 p7 220k
XV4A b2 p7 k8 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG8 p7 k8 DGRID
R29 k8 0 100k

* The tone stack, from V4a's cathode.
C14 k8 t1 470p
XTREBLE t1 tw tb POT R=250k pos={treble}
R30 k8 sl 47k
C15 sl tb 20n
C16 sl mt 20n
XBASS tb tb mt POT R=1meg pos={bass}
XMIDDLE mt mt 0 POT R=25k pos={middle}

* The two Masters; VR3 (overdrive) / VR4 (clean) pick one.
XODMV tw ow 0 POT R=1meg pos={odmaster}
XNORMMV tw nmw 0 POT R=1meg pos={normmaster}
XVR3 ow y SW pos={mode} k=1 n=2
XVR4 nmw y SW pos={mode} k=0 n=2
Ry y 0 10meg

* Into the phase inverter's grid.
C17 y out 20n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

* A switch throw: closed (1 ohm) at position k of n, open (1 Gohm) otherwise.
.subckt SW a b pos=0 k=0 n=2
R1 a b {abs(pos*(n-1)-k) < 0.5 ? 1 : 1e9}
.ends

.param normalvol=0.1545
.param preamp=0.2310
.param bass=0.1545
.param middle=0.5
.param treble=0.5
.param normmaster=0.1545
.param odmaster=0.0990
.param mode=1
.param presence=0.4
.param response=0.5
.end
`,on=`* Boutique overdrive-special style. The originals were potted in epoxy, so
* this follows the original ODS design as traced by builders (the "Dumb
* Bell" notes at schematicheaven.net, ElectroSmash-era forum analyses):
* a black-panel-derived clean channel - V1A (100k / 1.5k / 25u) into a plate-
* driven tone stack (500p treble cap, 20n mid, 100n bass, 100k slope;
* Treble 250k, Bass 250k, Middle 25k), the 1M Volume, then 220k bypassed by
* 500p into V1B (100k / 1.5k) - and, with Overdrive switched in, two more
* cascaded stages (10n couplings, 100k / 1.5k with partly bypassed
* cathodes, the Drive pot between them) into the Level control (47p bright
* cap). The switch picks clean or overdrive into the pre-PI Master. Four
* 6L6s on a ~465 V silicon supply with a choke; presence in the feedback.
* With overdrive in, the clean Volume becomes a gain control too: the
* cascade the amp is famous for.
*
*@amp name="Dumble Overdrive Special" based="Dumble Overdrive Special" face=boutique oversample=4
*@control volume label="Volume" taper=audio default=0.45
*@control treble label="Treble" taper=lin default=0.5
*@control middle label="Middle" taper=lin default=0.5
*@control bass label="Bass" taper=audio default=0.4
*@control drive label="Drive" taper=lin default=0.5
*@control level label="Level" taper=audio default=0.35
*@control mode label="Mode" taper=lin default=0 positions="Clean,Overdrive"
*@control master label="Master" taper=audio default=0.6
*@control presence label="Presence" taper=lin default=0.4
*@control response label="Response" taper=lin default=0.5
*@power tubes=6L6 nfb=0.4 presence=presence headroom=40 count=4 pi=12AX7 rectifier=silicon bplus=465 cap=100 idle=150 full=460 rsource=20 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Preamp supplies (the last two filter stages: ~323 V and ~361 V).
Vb1 b1 0 DC 323
Vb2 b2 0 DC 361

* V1A: input stage.
Rin in g1 68k
Rgl g1 0 1meg
XV1A p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rk1 k1 0 1.5k
Ck1 k1 0 25u
Rp1 b1 p1 100k

* The tone stack, plate-driven.
Ct p1 t1 500p
XTREBLE t1 tw tb POT R=250k pos={treble}
Rslope p1 sl 100k
Cb sl tb 100n
Cm sl mt 20n
XBASS tb tb mt POT R=250k pos={bass}
XMIDDLE mt mt 0 POT R=25k pos={middle}

* Volume, then 220k || 500p into V1B.
XVOLUME tw vw 0 POT R=1meg pos={volume}
Rv vw g2 220k
Cv vw g2 500p
XV1B p2 g2 k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 g2 k2 DGRID
Rk2 k2 0 1.5k
Ck2 k2 0 25u
Rp2 b1 p2 100k

* Clean path out of V1B.
Ccl p2 clean 22n
Rcl clean 0 1meg

* Overdrive: two cascaded stages, Drive between them.
Co1 p2 g3 10n
Rg3 g3 0 1meg
XV2A p3 g3 k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 g3 k3 DGRID
Rk3 k3 0 1.5k
Ck3 k3 0 1u
Rp3 b2 p3 100k
Co2 p3 d1 10n
Rd d1 dtop 100k
XDRIVE dtop g4 0 POT R=100k pos={drive}
XV2B p4 g4 k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 g4 k4 DGRID
Rk4 k4 0 1.5k
Ck4 k4 0 1u
Rp4 b2 p4 100k
Co3 p4 lv 22n
XLEVEL lv od 0 POT R=1meg pos={level}
Clv lv od 47p

* The Clean / Overdrive switch, then the pre-PI Master.
XSWC clean pre SW pos={mode} k=0 n=2
XSWO od pre SW pos={mode} k=1 n=2
Rpre pre 0 1meg
XMASTER pre mw 0 POT R=1meg pos={master}

* Into the phase inverter's grid.
Cpi mw out 100n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

* A switch throw: closed (1 ohm) at position k of n, open (1 Gohm) otherwise.
.subckt SW a b pos=0 k=0 n=2
R1 a b {abs(pos*(n-1)-k) < 0.5 ? 1 : 1e9}
.ends

.param volume=0.1063
.param treble=0.5
.param middle=0.5
.param bass=0.0816
.param drive=0.5
.param level=0.079
.param mode=0
.param master=0.2329
.param presence=0.4
.param response=0.5
.end
`,sn=`* The 30 W class-A combo's top-boost circuit, Brilliant channel: the preamp, solved as a circuit;
* the EL84 power section (cathode-biased, no negative feedback, Cut
* control) is the *@power model.
* V1's two halves share a 1.5k/25u cathode, so the idle Normal half is
* modelled too (it sets the bias). Brilliant volume with its 100p cap,
* top-boost gain stage and cathode follower into the Treble/Bass stack
* (the tweed bass topology with a fixed 10k for the missing Middle), 470k
* mixer into V3, then on to the phase inverter.
*
*@amp name="Vox AC30 Top Boost" based="Vox AC30 Top Boost" face=classa oversample=4
*@control volume label="Volume" taper=audio default=0.55
*@control treble label="Treble" taper=audio default=0.6
*@control bass label="Bass" taper=audio default=0.5
*@control cut label="Cut" taper=lin default=0.3
*@control response label="Response" taper=lin default=0.5
*@power tubes=EL84 nfb=0 cut=cut headroom=30 count=4 pi=12AX7 rectifier=GZ34 bplus=335 cap=32 idle=200 full=270 rsource=40 response=response
*@input Vin
*@output out

* The guitar.
Vin src 0 0
Rpickup src in 6k

* Supplies.
Vb1 b1 0 DC 250
Vb2 b2 0 DC 260
Vb3 b3 0 DC 270

* V1: Brilliant half (V1B) driven, Normal half (V1A) idle; shared cathode.
Rleak in 0 1meg
Rg1 in g1 68k
XV1B p1 g1 k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG1 g1 k1 DGRID
Rga ga 0 1meg
XV1A pa ga k1 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
Rpa b1 pa 220k
Rk1 k1 0 1.5k
Ck1 k1 0 25u
Rp1 b1 p1 220k

* Brilliant volume with its brilliance cap.
C1 p1 v1t 47n
XVOLUME v1t vw 0 POT R=1meg pos={volume}
Cbr v1t vw 100p
Rs2 vw g2 100k

* top-boost gain stage, DC-coupled into the cathode follower.
XV2A p2 g2 k2 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG2 g2 k2 DGRID
Rk2 k2 0 1.8k
Ck2 k2 0 25u
Rp2 b2 p2 220k
XV2B b2 p2 k3 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG3 p2 k3 DGRID
Rk3 k3 0 56k

* Top-boost tone stack.
Ct k3 t1 50p
XTREBLE t1 tw tb POT R=1meg pos={treble}
Rslope k3 sl 100k
Cb sl tb 22n
Cm sl mt 22n
XBASS tb tb mt POT R=1meg pos={bass}
Rmid mt 0 10k

* 470k mixer (the Normal channel's mixer to ground) into V3.
Rmix tw mix 470k
Rmix2 mix 0 470k
XV3 p4 mix k4 TRIODE MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
DG4 mix k4 DGRID
Rk4 k4 0 1.5k
Rp4 b3 p4 220k

* Into the phase inverter's grid.
Cpi p4 out 22n
Rpi out 0 1meg

.model DGRID D(IS=1n N=1.5 RS=1k)

.subckt TRIODE p g k MU=100 EX=1.4 KG1=1060 KP=600 KVB=300
B1 p k I = { pwr(max(V(p,k)/KP*ln(1+exp(KP*(1/MU+V(g,k)/sqrt(KVB+V(p,k)*V(p,k))))), 0), EX) / KG1 }
.ends

.subckt POT a w b R=10k pos=0.5
Ra a w {R*(1-pos)+1}
Rb w b {R*pos+1}
.ends

.param volume=0.2
.param treble=0.2329
.param bass=0.154
.param cut=0.3
.param response=0.5
.end`;function O(e,t,n,r){return{id:e,name:/^\*@amp\b.*?name="([^"]+)"/im.exec(t)?.[1]??e,basedOn:/^\*@amp\b.*?based="([^"]+)"/im.exec(t)?.[1],model:n,face:/^\*@amp\b.*?face=(\w+)/im.exec(t)?.[1]??`tweed`,netlist:t,controls:[...t.matchAll(/^\*@control\s+(\S+)(.*)$/gim)].map(([,e,t])=>({name:e.toLowerCase(),label:/label="([^"]+)"/i.exec(t)?.[1]??e,defaultValue:Number(/default=([\d.]+)/i.exec(t)?.[1]??.5),positions:/positions="([^"]+)"/i.exec(t)?.[1].split(`,`)})),cab:r}}var cn=[`Marshall1960.wav`,`Marshall 1960 4x12 G12T-75.wav`],ln=[`Fender Bassman 4x10 Jensen P10Q.wav`],un=[`Fender Deluxe Reverb 1x12 Jensen P12R.wav`],dn=[`Hiwatt SE212F 2x12 Fane.wav`,...cn],fn=[`Orange 2x12 Voice of the World.wav`,...cn],pn=[`voxCustomBrightM930OnAxis1.wav`,`Vox AC30 2x12 Alnico Blue.wav`],k=Ue([O(`tweed-bass`,Yt,`Tweed 4x10 · '59 bass circuit`,{real:ln,builtin:0}),O(`blackpanel-22`,Xt,`Black panel · 22 W · '60s reverb circuit`,{real:un,builtin:2}),O(`blackpanel-410`,Zt,`Black panel · 4x10 · '60s reverb circuit`,{real:ln,builtin:0}),O(`blackpanel-100`,Qt,`Black panel · 100 W · '60s reverb circuit`,{real:un,builtin:2}),O(`brit-45`,$t,`Brit · 45 W · '62 KT66 circuit`,{real:cn,builtin:1}),O(`brit-plexi`,en,`Brit · 100 W · '68 plexi circuit`,{real:cn,builtin:1}),O(`brit-800`,tn,`Brit · 100 W · '81 master-volume circuit`,{real:cn,builtin:1}),O(`brit-clean-100`,nn,`Brit · 100 W · '70s high-headroom circuit`,{real:dn,builtin:1}),O(`graphic-120`,rn,`Brit · 120 W · '70s graphic-panel circuit`,{real:fn,builtin:1}),{...O(`hotrod-100`,an,`Hot rod · 100 W · '87 super-lead circuit`,{real:cn,builtin:1}),experimental:!0},O(`boutique-ods`,on,`Boutique · 100 W · overdrive-special circuit`,{real:un,builtin:2}),O(`classa-30`,sn,`Class A · 30 W · '60s top-boost circuit`,{real:pn,builtin:2})]),A=(e,t=``)=>{let n=document.createElement(`div`);return n.className=e,n.innerHTML=t,n},mn=`<span class="jewel" aria-hidden="true"></span>`,hn=`<span class="jack"></span>`,gn=`<span class="toggle"></span>`,_n=`<span class="rocker"></span>`,vn=`<span class="screw"></span>`,yn=(e,t=1)=>`<div class="face-jacks" style="--cols:${e.length}">${hn.repeat(e.length*t)}${e.map(e=>`<small>${e}</small>`).join(``)}</div>`,bn=(e,t=gn)=>`<div class="face-switches" style="--cols:${e.length}">${t.repeat(e.length)}${e.map(e=>`<small>${e}</small>`).join(``)}</div>`,xn=(e=``)=>`<div class="face-lamp">${mn}${e?`<small>${e}</small>`:``}</div>`,Sn={"tweed-bass":`Bassman`,"blackpanel-22":`Deluxe Reverb-Amp`,"blackpanel-410":`Super Reverb-Amp`,"blackpanel-100":`Twin Reverb-Amp`,"brit-45":`JTM 45`,"brit-plexi":`Super Lead`,"brit-800":`JCM 800`,"brit-clean-100":`Custom Hiwatt 100`,"graphic-120":`Graphic 120`,"hotrod-100":`Super Lead Overdrive`,"boutique-ods":`Overdrive Special`,"classa-30":`AC30`};function Cn(e,t){let n=A(`face face-${e.face}`);n.dataset.amp=e.id;let r=A(`face-knobs`);r.append(...t);let i=Sn[e.id]??e.name,a=(e,t,n)=>{let i=A(`face-panel ${e}`,t);return i.append(r),i.insertAdjacentHTML(`beforeend`,n),i};switch(e.face){case`plexi`:{let t=e.id===`brit-45`;n.append(A(`mar-front`,`<div class="mar-logo">Marshall</div>`),a(`mar-panel`,`${bn([`POWER`,`STANDBY`])}${xn()}
           <div class="mar-plate">${t?`<b>JTM 45</b><small>MK II</small>`:`<b>JMP</b><small>SUPER LEAD<br>100W</small>`}</div>`,yn([`I`,`II`],2)));break}case`brit800`:n.append(A(`mar-front`,`<div class="mar-logo">Marshall</div>`),a(`mar-panel`,`${bn([`POWER`,`STANDBY`],_n)}`,`${yn([`HIGH`,`LOW`])}
           <div class="jcm-plate"><b>JCM 800</b><small>LEAD SERIES</small><i>MODEL 2203 · MASTER VOLUME</i></div>`));break;case`classa`:n.append(a(`vox-panel`,`<div class="vox-plate"><b>VOX</b><small>AC30 · TOP BOOST</small></div>${yn([`BRILLIANT`,`NORMAL`],2)}`,`${bn([`STANDBY`,`MAINS`])}${xn()}`),A(`vox-band`,``),A(`vox-grille`,`<div class="vox-logo">VOX</div>`));break;case`britclean`:n.append(A(`hw-front`,`<div class="hw-logo">HIWATT</div>`),a(`hw-panel`,yn([`NORMAL`,`BRILL`],2),`<div class="face-stack"><div class="hw-plate"><b>CUSTOM HIWATT 100</b><small>HYLIGHT ELECTRONICS · ENGLAND</small></div>
           <div class="face-side">${bn([`STANDBY`,`MAINS`])}${xn()}</div></div>`));break;case`graphic`:{let e=a(`or-panel`,yn([`HI`,`LO`]),`${bn([`STANDBY`,`POWER`])}${xn()}`);e.insertAdjacentHTML(`afterbegin`,`<div class="or-head"><span class="or-logo">Orange</span><small>GRAPHIC 120</small></div>`),n.append(e);break}case`hotrod`:n.append(A(`so-front`,`<div class="so-logo">soldano</div>`),a(`so-panel`,`${yn([`INPUT`])}`,`<div class="face-stack"><div class="so-plate"><b>SLO-100</b><small>SUPER LEAD OVERDRIVE</small></div>${xn()}</div>`));break;case`boutique`:n.append(A(`du-front`,`<div class="du-logo">Dumble</div><div class="du-plate">Overdrive Special</div>`),a(`du-panel`,`${yn([`INPUT`])}`,xn()));break;case`blackpanel`:n.append(a(`bf-panel`,`${yn([`1`,`2`])}`,`${xn()}<div class="bf-plate"><b>${i}</b><small>FENDER ELECT. INST. CO.</small></div>`),A(`bf-grille`,`<div class="bf-logo">Fender</div>`)),n.querySelector(`.face-jacks`).insertAdjacentHTML(`afterbegin`,`<em>VIBRATO</em>`);break;default:n.append(a(`tw-panel`,`${bn([`POWER`,`STANDBY`])}${xn()}`,`${yn([`BRIGHT`,`NORMAL`],2)}
           <div class="tw-plate"><b>${i}</b><small>FENDER ELECTRIC<br>INSTRUMENT CO.</small></div>`),A(`tw-grille`,`<div class="tw-logo"><span>Fender</span></div>`))}return n.querySelectorAll(`.face-panel`).forEach(e=>e.insertAdjacentHTML(`beforeend`,vn.repeat(4))),n}var wn=0;function Tn(e){switch(e){case`green-drive`:return{art:`<div class="ts-frame"></div><div class="ts-name"><b>TUBE SCREAMER</b><small>Overdrive Pro<i>TS808</i></small></div>`,foot:`<span class="ts-maker">Ibanez</span>`};case`gold-horse`:return{art:``,foot:`<span class="klon-name"><b>KLON</b><b>CENTAUR</b></span>`};case`rodent`:return{art:`<div class="rat-logo"><i>Pro<br>Co</i><b>RAT</b></div>`,foot:``};case`orange-phaser`:return{art:`<div class="mxr-script">MXR</div>`,foot:`<span class="mxr-model">Phase 90</span>`};case`clean-boost`:return{art:`<div class="lpb-label"><b>LPB-1</b><small>LINEAR POWER BOOSTER</small></div>`,foot:`<span class="ehx-maker">electro-harmonix</span>`};case`treble-boost`:return{art:`<div class="rm-name"><i>Dallas</i><b>RANGEMASTER</b><small>TREBLE BOOSTER</small></div>`,foot:``};case`round-fuzz`:case`round-fuzz-ge`:{let e=`ff-arc-${wn++}`;return{art:`<div class="ff-smile"></div>
              <svg class="ff-name" viewBox="0 0 200 200" aria-hidden="true"><path id="${e}" d="M50 110 Q100 76 150 110" fill="none" />
                <text><textPath href="#${e}" startOffset="50%">FUZZ FACE</textPath></text>
                <path id="${e}b" d="M52 150 Q100 178 148 150" fill="none" /><path class="ff-badge" d="M50 143 Q100 171 150 143 L152 153 Q100 183 48 153 Z" />
                <text class="ff-maker"><textPath href="#${e}b" startOffset="50%">DALLAS · ARBITER · ENGLAND</textPath></text></svg>`,foot:``}}case`octave-fuzz`:return{art:`<div class="oct-name"><b>OCTAVIA</b><small>TYCOBRAHE SOUND COMPANY</small></div>`,foot:``};case`photo-vibe`:return{art:`<div class="uv-name">Uni-Vibe</div>`,foot:``};case`ram-fuzz`:return{art:`<div class="bm-logo"><b>BIG MUFF</b><i>π</i></div><div class="bm-black"></div>`,foot:`<span class="ehx-maker">electro-harmonix</span>`};case`classic-wah`:return{art:`<div class="wah-tread"><span>VOX</span></div>`,foot:`<span class="wah-model">WAH-WAH · V846</span>`};default:return{art:``,foot:``}}}var En=`http://www.w3.org/2000/svg`,Dn=9;function On(e,t,n,r){let i=document.createElementNS(En,`svg`);i.setAttribute(`class`,`wires`),i.setAttribute(`aria-hidden`,`true`),e.append(i);let a=matchMedia(`(max-width: 760px)`),o=()=>{let o=e.getBoundingClientRect(),s=e=>{if(!(e instanceof HTMLElement)||!e.offsetParent)return null;let t=e.getBoundingClientRect();return{left:t.left-o.left,right:t.right-o.left,top:t.top-o.top,mid:t.top-o.top+t.height/2,height:t.height}},c=s(t.lastElementChild),l=s(n.querySelector(`.face`)),u=s(r.firstElementChild),d=!!e.querySelector(`.practice.side`)||document.body.classList.contains(`staging`);if(!c||!l||!u||a.matches||d||u.top<l.top){i.replaceChildren();return}let f=l.right+Dn,p=l.left-Dn,m=l.top+Math.min(l.height/2,110),h=c.mid,g=u.mid,_=Math.min(c.right-2,f-Dn),v=f-_,y=m-h,b=g-m,x=y<0?-1:1,ee=`M ${_} ${h} C ${_+v*.55} ${h+Math.min(34,v*.12+8)}, ${f+5} ${h+x*4}, ${f+3} ${h+y*.42} S ${f+7} ${m-x*3}, ${l.right+6} ${m}`,te=Math.max(u.left+2,p+Dn),ne=`M ${l.left-6} ${m} C ${p-7} ${m+3}, ${p-1} ${m+b*.3}, ${p-3} ${m+b*.6} S ${p-5} ${g+9}, ${te} ${g}`,S=e=>`<path class="wire" d="${e}" /><path class="wire-shine" d="${e}" />`,C=e=>`<rect class="wire-plug" x="${e}" y="${m-8}" width="11" height="16" rx="2" />`;i.innerHTML=`<defs><linearGradient id="wire-chrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f6f6f6" /><stop offset="0.42" stop-color="#a2a5a9" /><stop offset="0.56" stop-color="#6d7074" /><stop offset="1" stop-color="#dcdde0" />
      </linearGradient></defs>
      ${S(ee)}${S(ne)}${C(l.right-4)}${C(l.left-7)}`},s=!1,c=()=>{s||(s=!0,requestAnimationFrame(()=>{s=!1,o()}))},l=new ResizeObserver(c);for(let i of[e,t,n,r])l.observe(i);let u=new MutationObserver(c);for(let e of[t,n,r])u.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`hidden`,`class`]});u.observe(document.body,{attributes:!0,attributeFilter:[`class`]}),addEventListener(`resize`,c),a.addEventListener(`change`,c),document.fonts?.ready.then(c),c()}var kn=`http://www.w3.org/2000/svg`;function An(e){if(!e.netlist)return[];let t=new Map;for(let[,n,r,i]of e.netlist.matchAll(/^(XV(\d+)[AB]?)\s.*?\bTRIODE\b(.*)$/gim)){let e=Number(/MU=([\d.]+)/i.exec(i)?.[1]??100),a=t.get(r)??{label:`V${r}`,type:e<60?`12AY7`:`12AX7`,kind:`pre`,devices:[]};a.devices.push(n.toUpperCase()),t.set(r,a)}let n=/^\*@power\b(.*)$/im.exec(e.netlist)?.[1]??``,r=e=>RegExp(`\\b${e}=(\\S+)`).exec(n)?.[1],i=[...t.values()].sort((e,t)=>e.label.localeCompare(t.label,`en`,{numeric:!0}));i.push({label:`PI`,type:r(`pi`)??`12AX7`,kind:`power`,devices:[]});let a=r(`tubes`)??`EL34`;for(let e=0;e<Number(r(`count`)??2);e++)i.push({label:``,type:a,kind:`power`,devices:[]});let o=r(`rectifier`);return o&&o!==`silicon`&&i.push({label:`RECT`,type:o,kind:`rect`,devices:[]}),i}function jn(e){let t=e.kind!==`pre`&&e.label!==`PI`&&e.type!==`EL84`,n=t?46:32,r=t?112:80,i=document.createElementNS(kn,`svg`);i.setAttribute(`viewBox`,`${-n/2-8} ${-r-10} ${n+16} ${r+22}`),i.setAttribute(`width`,String(n+16)),i.setAttribute(`height`,String(r+22)),i.classList.add(`tube`,`tube-${e.kind}`);let a=n/2,o=-r+a,s=t?`M${-a+4} 0 L${-a+4} ${-r*.25} C${-a-1} ${-r*.45} ${-a} ${-r*.6} ${-a} ${o} A${a} ${a} 0 0 1 ${a} ${o}
       C${a} ${-r*.6} ${a+1} ${-r*.45} ${a-4} ${-r*.25} L${a-4} 0 Z`:`M${-a} 0 L${-a} ${o} A${a} ${a} 0 0 1 ${a} ${o} L${a} 0 Z`,c=r*.42,l=n*.62,u=-r*.2-c;return i.innerHTML=`
    <ellipse class="tube-halo" cx="0" cy="${-r*.32}" rx="${n*.9}" ry="${r*.42}" />
    <path class="tube-glass" d="${s}" />
    <rect class="tube-plate" x="${-l/2}" y="${u}" width="${l}" height="${c}" rx="2" />
    <rect class="tube-heater" x="${-l*.18}" y="${u+4}" width="${l*.36}" height="${c-8}" rx="3" />
    <rect class="tube-hot" x="${-l*.18}" y="${u+4}" width="${l*.36}" height="${c-8}" rx="3" />
    ${e.kind===`power`&&t?`<ellipse class="tube-blue" cx="0" cy="${u+c/2}" rx="${a-3}" ry="${c*.75}" />`:``}
    <ellipse class="tube-getter" cx="0" cy="${o-a*.55}" rx="${a*.62}" ry="${a*.32}" />
    <path class="tube-shine" d="M${-a*.55} ${-r*.12} L${-a*.55} ${o}" />
    <rect class="tube-base" x="${-a-+!t}" y="0" width="${n+(t?0:2)}" height="${t?10:6}" rx="2" />`,i}function Mn(e,t){let n=An(e);if(n.length===0)return null;let r=document.createElement(`div`);r.className=`tubes`,r.setAttribute(`aria-label`,`Tubes`);let i=/^\*@power\b(.*)$/im.exec(e.netlist??``)?.[1]??``,a=Number(/\bbplus=([\d.]+)/.exec(i)?.[1]??0),o=/\brectifier=(\S+)/.exec(i)?.[1]??`silicon`,s=[{title:`Preamp`,items:n.filter(e=>e.kind===`pre`)},{title:`Power`,items:n.filter(e=>e.kind!==`pre`)}],c=[];for(let e of s){let t=document.createElement(`div`);t.className=`tube-group`,t.innerHTML=`<small class="tube-group-title">${e.title}</small>`;let n=document.createElement(`div`);n.className=`tube-shelf`;for(let t of e.items){let e=document.createElement(`figure`);e.className=`tube-cell`;let r=jn(t),i=document.createElement(`figcaption`);i.innerHTML=t.label?`${t.label}<br><span>${t.type}</span>`:`<br><span>${t.type}</span>`,e.append(r,i),e.title=t.devices.length?`${t.label} (${t.type}): ${t.devices.join(` + `)}`:`${t.label||`Output`} (${t.type})`,n.append(e),c.push({b:t,svg:r,glow:0})}t.append(n),r.append(t)}let l=document.createElement(`div`);l.className=`tube-group supply`,l.innerHTML=`<small class="tube-group-title">Power supply</small>
    <div class="supply-read" title="B+: the voltage the output tubes run on. It dips when you dig in and recovers between notes.">
      <b class="bplus">—</b><span class="sag"></span>
      <small>B+ · ${o===`silicon`?`silicon rectifier`:`${o} rectifier`}</small>
    </div>`,t&&l.append(t),a>0&&r.append(l);let u=l.querySelector(`.bplus`),d=l.querySelector(`.sag`),f=0;return{el:r,update(e){let t=new Map(e.devices.map((e,t)=>[e.toUpperCase(),t])),n=Math.min(1,Math.max(0,(e.power-.03)/.8))**.7;for(let r of c){let i;if(r.b.kind===`pre`){let n=Math.max(0,...r.b.devices.map(n=>e.values[t.get(n)??-1]??0));i=Math.min(1,n)**.6}else i=r.b.kind===`rect`?n*.6:n;r.glow=Math.max(i,r.glow*.78),r.svg.style.setProperty(`--g`,r.glow.toFixed(3))}if(e.supply>0&&a>0){f=f===0||e.supply<f?e.supply:f+(e.supply-f)*.25,u.textContent=`${Math.round(f)} V`;let t=(1-f/a)*100;d.textContent=t>=.5?`−${t.toFixed(+(t<10))}%`:``,l.style.setProperty(`--sag`,String(Math.min(1,Math.max(0,t/15))))}},reset(){f=0,u.textContent=`—`,d.textContent=``;for(let e of c)e.glow=0,e.svg.style.setProperty(`--g`,`0`)}}}var Nn=1400;function Pn(e,t,n=.8){let r=Math.min(Math.floor(t/55),Math.floor(e.length/2)),i=Math.max(2,Math.floor(t/Nn)),a=e.length-r,o=e.subarray(e.length-a-r),s=0;for(let e=0;e<a;e++)s+=o[e]*o[e];if(s/a<1e-8)return null;let c=new Float32Array(r+1),l=0;for(let e=0;e<a;e++)l+=2*o[e]*o[e];for(let e=0;e<=r;e++){e>0&&(l+=o[a+e-1]*o[a+e-1]-o[e-1]*o[e-1]);let t=0;for(let n=0;n<a;n++)t+=o[n]*o[n+e];c[e]=l>0?2*t/l:0}let u=[],d=0;for(;d<r&&c[d]>0;)d++;for(;d<r;){for(;d<r&&c[d]<=0;)d++;let e=d;for(;d<r&&c[d]>0;)c[d]>c[e]&&(e=d),d++;e<r&&e>=i&&c[e]>0&&u.push(e)}if(u.length===0)return null;let f=Math.max(...u.map(e=>c[e])),p=u.find(e=>c[e]>=.9*f);if(c[p]<n)return null;let m=c[p-1],h=c[p],g=c[p+1]??h,_=m-2*h+g;return{hz:t/(p+(_===0?0:.5*(m-g)/_)),clarity:h}}var Fn=[`C`,`C♯`,`D`,`D♯`,`E`,`F`,`F♯`,`G`,`G♯`,`A`,`A♯`,`B`];function In(e,t=440){let n=69+12*Math.log2(e/t),r=Math.round(n);return{name:Fn[(r%12+12)%12],octave:Math.floor(r/12)-1,cents:(n-r)*100,midi:r}}var Ln=3,Rn=1500,zn=class{el;timer=0;buf=new Float32Array(4096);shown=null;candidate={midi:-1,count:0};lastHeard=0;muted=!1;opts;constructor(e){this.opts=e,this.el=document.createElement(`section`),this.el.className=`tuner`,this.el.hidden=!0,this.el.setAttribute(`aria-label`,`Tuner`),this.el.innerHTML=`
      <div class="tuner-note" aria-live="polite"><b>–</b><sub></sub></div>
      <div class="tuner-meter" aria-hidden="true">
        <div class="tuner-zone"></div>
        <div class="tuner-ticks"><span>−50</span><span>−25</span><span>0</span><span>+25</span><span>+50</span></div>
        <div class="tuner-needle"></div>
      </div>
      <div class="tuner-read">Play a single string</div>
      <label class="tuner-mute"><input type="checkbox" checked /> Mute while tuning</label>
      <button class="tuner-done">Done</button>`,this.el.querySelector(`.tuner-done`).addEventListener(`click`,()=>this.close()),this.el.querySelector(`.tuner-mute input`).addEventListener(`change`,e=>{this.setMuted(e.target.checked)})}get isOpen(){return!this.el.hidden}open(){this.isOpen||(this.el.hidden=!1,this.shown=null,this.render(),this.setMuted(this.el.querySelector(`.tuner-mute input`).checked),this.timer=window.setInterval(()=>this.tick(),1e3/15))}close(){this.isOpen&&(this.el.hidden=!0,clearInterval(this.timer),this.setMuted(!1),this.el.dispatchEvent(new Event(`close`)))}setMuted(e){e!==this.muted&&(this.muted=e,this.opts.mute(e))}tick(){let e=this.opts.input();if(!e)return;e.getFloatTimeDomainData(this.buf);let t=Pn(this.buf,this.opts.sampleRate()),n=performance.now();if(t){let e=In(t.hz);this.lastHeard=n,this.shown&&e.midi===this.shown.midi?(this.shown.cents+=(e.cents-this.shown.cents)*.4,this.shown.hz=t.hz):(this.candidate=e.midi===this.candidate.midi?{midi:e.midi,count:this.candidate.count+1}:{midi:e.midi,count:1},(!this.shown||this.candidate.count>=2)&&(this.shown={midi:e.midi,cents:e.cents,hz:t.hz}))}this.el.classList.toggle(`stale`,!!this.shown&&n-this.lastHeard>Rn),this.render()}render(){let e=this.shown,t=this.el.querySelector(`.tuner-note`),n=this.el.querySelector(`.tuner-needle`);if(!e){t.innerHTML=`<b>–</b><sub></sub>`,n.style.setProperty(`--pos`,`0`),this.el.classList.remove(`in-tune`,`flat`,`sharp`);return}let r=In(e.hz);t.innerHTML=`<b>${r.name}</b><sub>${r.octave}</sub>`;let i=Math.max(-50,Math.min(50,e.cents));n.style.setProperty(`--pos`,String(i/50));let a=Math.abs(e.cents)<=Ln;this.el.classList.toggle(`in-tune`,a),this.el.classList.toggle(`flat`,!a&&e.cents<0),this.el.classList.toggle(`sharp`,!a&&e.cents>0);let o=Math.round(e.cents);this.el.querySelector(`.tuner-read`).textContent=`${e.hz.toFixed(1)} Hz · ${a?`in tune`:`${o>0?`+`:``}${o} cents ${o>0?`(sharp)`:`(flat)`}`}`}},Bn={rhythm:`Rhythm`,lead:`Lead`},Vn={rhythm:.4,lead:.28},Hn=e=>[e,e+7,e+12],Un=40,Wn=43,Gn=45,Kn=48,qn=50;function Jn(e,t){let n=(n,r)=>({t:e+n,dur:r,midi:Hn(t),vel:1}),r=n=>({t:e+n,dur:.45,midi:[t],vel:.8,pm:!0});return[n(0,1),r(1),r(1.5),n(2,.5),r(2.5),n(3,.5),r(3.5)]}function Yn(e,t){let n=(n,r,i=.9)=>({t:e+n,dur:r,midi:t,vel:i}),r=n=>({t:e+n,dur:.5,midi:t.slice(-4).reverse(),vel:.55});return[n(0,1),n(1,.5,.75),r(1.5),n(2,.5),r(2.5),n(3,.5,.75),r(3.5)]}var Xn=[40,47,52,55,59,64],Zn=[43,47,50,55,59,67],Qn=[50,57,62,66],$n=[45,52,57,59,64],er={bpm:104,beats:32,notes:[...Jn(0,Un),...Jn(4,Wn),...Jn(8,Gn),{t:12,dur:1.5,midi:Hn(Kn),vel:1},{t:13.5,dur:.45,midi:[Kn],vel:.8,pm:!0},{t:14,dur:1.5,midi:Hn(qn),vel:1},{t:15.5,dur:.45,midi:[qn],vel:.8,pm:!0},...Yn(16,Xn),...Yn(20,Zn),...Yn(24,Qn),...Yn(28,$n)]},j=(e,t,n,r={})=>({t:e,dur:t,midi:[n],...r}),tr={rhythm:er,lead:{bpm:92,beats:32,notes:[j(0,1.5,71,{bend:-2,vib:!0}),j(1.5,.5,69),j(2,.5,67),j(2.5,.5,64),j(3,.25,67),j(3.25,.75,69,{legato:!0}),j(4,3,64,{vib:!0}),j(8,.5,76),j(8.5,.5,74),j(9,.5,71),j(9.5,1.5,76,{bend:-2,vib:!0}),j(11,.5,74),j(11.5,.5,71),j(12,.5,69),j(12.5,.5,67),j(13,2,71,{bend:-2,vib:!0}),j(16,.5,64,{vel:.8}),j(16.5,.5,67,{vel:.8}),j(17,.5,69,{vel:.85}),j(17.5,.5,71,{vel:.9}),j(18,.5,74),j(18.5,.5,76),j(19,1,79,{bend:-1,vib:!0}),j(20,.5,76),j(20.5,.5,74),j(21,1,71,{vib:!0}),j(22,.5,69),j(22.5,.5,67),j(23,1,64),j(24,.5,62),j(24.5,.5,64),j(25,1,67,{vib:!0}),j(26,1,71,{bend:-2}),j(27,.5,69,{legato:!0}),j(27.5,.5,67),j(28,3.5,64,{vib:!0})]}},nr=e=>440*2**((e-69)/12);function rr(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/2147483648-1}}var ir=class{buf;mask;w=0;last=0;sampleRate;rand;constructor(e,t){this.sampleRate=e,this.rand=rr(t);let n=1024;for(;n<e/60;)n*=2;this.buf=new Float32Array(n),this.mask=n-1}pluck(e,t,n){let r=Math.round(this.sampleRate/e),i=new Float32Array(r),a=n?.8:.62-.3*t,o=0;for(let e=0;e<r;e++)o+=(1-a)*(this.rand()-o),i[e]=o;let s=Math.max(1,Math.round(r*.13)),c=new Float32Array(r),l=1e-9;for(let e=0;e<r;e++)c[e]=i[e]-i[(e-s+r)%r],l=Math.max(l,Math.abs(c[e]));for(let e=0;e<r;e++)this.buf[this.w-r+e&this.mask]=c[e]/l*t;this.last=0}tick(e,t,n){let r=this.sampleRate/e-n,i=Math.floor(r),a=r-i,o=this.buf[this.w-i&this.mask],s=o+a*(this.buf[this.w-i-1&this.mask]-o),c=10**(-3/(e*t))*((1-n)*s+n*this.last);return this.last=s,this.buf[this.w]=c,this.w=this.w+1&this.mask,c}},ar=5,or=.3,sr=.05,cr=.011;function lr(e,t){let n=tr[e],r=60/n.bpm*t,i=Math.round(n.beats*r),a=new Float32Array(i);return e===`lead`?dr(n,r,t,a):ur(n,r,t,a),fr(a,t,Vn[e]),a}function ur(e,t,n,r){let i=Math.max(...e.notes.map(e=>e.midi.length));for(let a=0;a<i;a++){let i=new ir(n,1e3+a),o=e.notes.filter(e=>e.midi[a]!==void 0).map(e=>({at:Math.round(e.t*t+a*cr*n),end:Math.round((e.t+e.dur)*t),freq:nr(e.midi[a]),vel:e.vel??.9,pm:!!e.pm})),s=0,c=null;for(let e=0;e<r.length;e++){if(s<o.length&&e>=o[s].at&&(c=o[s++],i.pluck(c.freq,c.vel,c.pm)),!c)continue;let t=e<c.end;r[e]+=i.tick(c.freq,t?c.pm?or:ar:sr,c.pm?.5:.12)}}}function dr(e,t,n,r){let i=new ir(n,7),a=.16*n,o=.3*n,s=2*Math.PI*5.4/n,c=0,l=null,u=0,d=0;for(let f=0;f<r.length;f++){if(c<e.notes.length&&f>=Math.round(e.notes[c].t*t)){l=e.notes[c++],u=f,d=Math.round((l.t+l.dur)*t);let n=l.midi[0]+(l.bend??0);l.legato||i.pluck(nr(n),l.vel??1,!1)}if(!l)continue;let p=f-u,m=l.midi[0];if(l.bend){let e=Math.min(1,p/a);m+=l.bend*(1-e*e*(3-2*e))}if(l.vib&&p>o){let e=.28*Math.min(1,(p-o)/(.25*n));m+=e*Math.sin(s*(p-o))}r[f]=i.tick(nr(m),f<d?ar:sr,.1)}}function fr(e,t,n){let r=2*Math.PI*4e3/t,i=Math.sin(r)/2.6,a=Math.cos(r),o=1+i,s=(1-a)/2/o,c=(1-a)/o,l=-2*a/o,u=(1-i)/o,d=1-2*Math.PI*30/t,f=0,p=0,m=0,h=0,g=0,_=0,v=1e-9;for(let t=0;t<e.length;t++){let n=s*e[t]+c*f+s*p-l*m-u*h;p=f,f=e[t],h=m,m=n,_=n-g+d*_,g=n,e[t]=_,v=Math.max(v,Math.abs(_))}let y=Math.round(.01*t),b=n/v;for(let t=0;t<e.length;t++)e[t]*=b*Math.min(1,(e.length-1-t)/y)}var pr=`phreakguitar`,mr=`irs`;async function hr(){return await c,new Promise((e,t)=>{let n=indexedDB.open(pr,1);n.onupgradeneeded=()=>n.result.createObjectStore(mr,{keyPath:`name`}),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function gr(e,t){let n=await hr();try{return await new Promise((r,i)=>{let a=t(n.transaction(mr,e).objectStore(mr));a.onsuccess=()=>r(a.result),a.onerror=()=>i(a.error)})}finally{n.close()}}async function _r(){try{return(await gr(`readonly`,e=>e.getAll())).sort((e,t)=>e.added-t.added).map(e=>e.name)}catch{return[]}}async function vr(e){try{return(await gr(`readonly`,t=>t.get(e)))?.bytes??null}catch{return null}}async function yr(e,t){try{return await gr(`readwrite`,n=>n.put({name:e,bytes:t,added:Date.now()})),!0}catch{return!1}}async function br(e){try{await gr(`readwrite`,t=>t.delete(e))}catch{}}var xr=(e,t)=>({name:e,label:t,defaultValue:.5,slider:!0}),Sr=[{index:0,stage:`post`,id:`eq7`,name:`GE-7`,maker:`BOSS`,print:`Equalizer`,controls:[xr(`b100`,`100`),xr(`b200`,`200`),xr(`b400`,`400`),xr(`b800`,`800`),xr(`b1k6`,`1.6k`),xr(`b3k2`,`3.2k`),xr(`b6k4`,`6.4k`),xr(`level`,`Level`)]},{index:1,stage:`post`,id:`delay`,name:`DD-3`,maker:`BOSS`,print:`Digital Delay`,controls:[{name:`level`,label:`E.Level`,defaultValue:.45},{name:`feedback`,label:`F.Back`,defaultValue:.35},{name:`time`,label:`D.Time`,defaultValue:.55},{name:`mode`,label:`Mode`,defaultValue:1,positions:[`S`,`M`,`L`]}]},{index:2,stage:`post`,id:`reverb`,name:`Holy Grail`,maker:`electro-harmonix`,print:`Holy Grail`,controls:[{name:`reverb`,label:`Reverb`,defaultValue:.35},{name:`mode`,label:`Mode`,defaultValue:0,positions:[`Spring`,`Hall`,`Flerb`]}]}],Cr={index:3,stage:`pre`,id:`red-comp`,name:`Dyna Comp`,maker:`MXR`,print:`dyna comp`,controls:[{name:`output`,label:`Output`,defaultValue:.5},{name:`sensitivity`,label:`Sensitivity`,defaultValue:.5}]},wr=[Cr,...Sr],M=(e,t,n=!0)=>({id:e,on:n,knobs:t}),Tr=e=>({delay:{on:!0,values:e}}),N={},P={on:!1,db:-65},Er=[{name:`Twin Reverb clean`,level:8.5,amp:`blackpanel-100`,ampKnobs:{volume:.35,treble:.6,middle:.5,bass:.4,reverb:.3},pedals:[],cab:`amp`,fx:N,gate:P},{name:`Country/funk clean: compressor + EQ`,level:3.5,amp:`blackpanel-100`,ampKnobs:{volume:.4,treble:.65,middle:.45,bass:.4,reverb:.2},pedals:[],cab:`amp`,fx:{"red-comp":{on:!0,values:{output:.5,sensitivity:.6}},eq7:{on:!0,values:{b100:.45,b400:.45,b800:.45,b3k2:.62,b6k4:.58}}},gate:P},{name:`Surf: dripping spring`,level:5,amp:`blackpanel-100`,ampKnobs:{volume:.45,treble:.75,middle:.4,bass:.35,reverb:.75},pedals:[],cab:`amp`,fx:N,gate:P},{name:`Twin Reverb + Klon Centaur: edge of breakup`,level:-5.5,amp:`blackpanel-100`,ampKnobs:{volume:.5,treble:.55,middle:.55,bass:.4,reverb:.25},pedals:[M(`gold-horse`,{gain:.35,treble:.55,output:.6})],cab:`amp`,fx:N,gate:P},{name:`Tweed Bassman blues`,level:4,amp:`tweed-bass`,ampKnobs:{bright:.55,normal:0,treble:.65,middle:.5,bass:.35,presence:.6},pedals:[],cab:`amp`,fx:N,gate:P},{name:`Plexi crunch`,level:-14,amp:`brit-plexi`,ampKnobs:{loud1:.7,loud2:0,treble:.6,middle:.6,bass:.4,presence:.5},pedals:[],cab:`amp`,fx:N,gate:P},{name:`Plexi lead: Tube Screamer boost + delay`,level:-17.5,amp:`brit-plexi`,ampKnobs:{loud1:.75,loud2:0,treble:.6,middle:.65,bass:.4,presence:.5},pedals:[M(`green-drive`,{drive:.25,tone:.55,level:.75})],cab:`amp`,fx:Tr({level:.3,feedback:.3,time:.3,mode:1}),gate:P},{name:`JCM800 rock rhythm`,level:-4,amp:`brit-800`,ampKnobs:{preamp:.65,master:.5,treble:.6,middle:.55,bass:.5,presence:.5},pedals:[],cab:`amp`,fx:N,gate:{on:!0,db:-62}},{name:`'80s lead: Tube Screamer into a JCM800`,level:-6.5,amp:`brit-800`,ampKnobs:{preamp:.8,master:.5,treble:.6,middle:.6,bass:.45,presence:.55},pedals:[M(`green-drive`,{drive:.1,tone:.6,level:.85})],cab:`amp`,fx:Tr({level:.25,feedback:.3,time:.45,mode:1}),gate:{on:!0,db:-60}},{name:`AC30 chime`,level:-21,amp:`classa-30`,ampKnobs:{volume:.4,treble:.65,bass:.45,cut:.3},pedals:[],cab:`amp`,fx:N,gate:P},{name:`Deluxe Reverb: edge of breakup`,level:-2,amp:`blackpanel-22`,ampKnobs:{volume:.55,treble:.6,bass:.45,reverb:.3},pedals:[],cab:`amp`,fx:N,gate:P,notes:`Two 6V6s on a tube rectifier: clean when you play softly, gritty when you dig in. Ride your guitar volume and pick attack instead of pedals.`},{name:`'60s British blues: Rangemaster into a JTM45`,level:-18.5,realCabDb:5,amp:`brit-45`,ampKnobs:{loud1:.65,loud2:0,treble:.5,middle:.65,bass:.5,presence:.45},pedals:[M(`treble-boost`,{boost:.8})],cab:`amp`,fx:N,gate:P,notes:`A Rangemaster into a JTM45 that is already cooking: the upper mids jump out and the notes sustain. Neck pickup for fat leads, bridge for bite: the mid-60s British blues-rock sound.`},{name:`'70s British crunch (Orange OR120)`,level:-24.5,amp:`graphic-120`,ampKnobs:{gain:.7,bass:.55,treble:.55,fac:0,boost:.3},pedals:[],cab:`amp`,fx:N,gate:{on:!0,db:-62},notes:`A '70s British graphic-panel head cranked: thick, woolly, chewy crunch (early-70s hard rock, later stoner rock). Click through the F.A.C. switch: each step takes away more low end, from huge (1) to thin and cutting (6).`},{name:`Dumble ODS: cascade overdrive`,level:3.5,amp:`boutique-ods`,ampKnobs:{volume:.5,treble:.55,middle:.55,bass:.4,drive:.5,level:.35,mode:1,master:.55,presence:.4},pedals:[],cab:`amp`,fx:Tr({level:.2,feedback:.25,time:.4,mode:1}),gate:{on:!0,db:-62},notes:`The famous boutique overdrive-special sound: the clean channel cascading into two more gain stages - smooth, singing, vocal sustain (jazz-blues and fusion players love it). Turn the clean Volume to set how hard it drives the overdrive; Level balances it against the clean channel.`},{name:`Soldano SLO-100: high-gain lead`,level:-3,amp:`hotrod-100`,ampKnobs:{mode:1,preamp:.6,odmaster:.4,bass:.45,middle:.6,treble:.55,presence:.45},pedals:[],cab:`amp`,fx:Tr({level:.2,feedback:.3,time:.45,mode:1}),gate:{on:!0,db:-60},notes:`Experimental: heavy on the CPU for now (use the Standard buffer in Settings and close other big apps, or it can crackle). Five gain stages in a row, tight and smooth: the late-80s template for modern high gain. Preamp sets the gain, OD Master the volume; flip to Clean for a bright, glassy clean with its own Normal and Norm Master.`},{name:`'60s fuzz: Fuzz Face into an AC30`,level:-23.5,amp:`classa-30`,ampKnobs:{volume:.35,treble:.6,bass:.5,cut:.4},pedals:[M(`round-fuzz`,{fuzz:.85,volume:.25})],cab:`amp`,fx:N,gate:P},{name:`Brown sound: phaser into a cranked plexi`,level:-16,amp:`brit-plexi`,ampKnobs:{loud1:.85,loud2:0,treble:.65,middle:.5,bass:.45,presence:.5},pedals:[M(`orange-phaser`,{speed:.25})],cab:`amp`,fx:{delay:{on:!0,values:{level:.2,feedback:.2,time:.35,mode:1}},reverb:{on:!0,values:{reverb:.3,mode:.5}}},gate:{on:!0,db:-60},notes:`The late-70s 'brown sound' (think 'Eruption'): a four-stage phaser at a slow sweep in front of a cranked 100 W plexi, a short echo and some room. Bridge humbucker. The phaser goes before the amp, so the distortion makes the sweep sound vocal rather than watery; try Speed up near 3 o'clock for a faster throb.`},{name:`'90s grunge: RAT into a clean Twin`,level:7.5,amp:`blackpanel-100`,ampKnobs:{volume:.35,treble:.55,middle:.5,bass:.45,reverb:.15},pedals:[M(`rodent`,{distortion:.65,filter:.35,volume:.45})],cab:`amp`,fx:N,gate:{on:!0,db:-60}},{name:`Big Muff lead: delay + hall`,level:8,amp:`blackpanel-100`,ampKnobs:{volume:.35,treble:.55,middle:.55,bass:.4,reverb:0},pedals:[M(`ram-fuzz`,{sustain:.65,tone:.55,volume:.45})],cab:`amp`,fx:{delay:{on:!0,values:{level:.35,feedback:.35,time:.6,mode:1}},reverb:{on:!0,values:{reverb:.35,mode:.5}}},gate:{on:!0,db:-60}},{group:`Song tones`,artist:`John Mayer`,name:`Gravity – clean verses`,level:7.5,amp:`boutique-ods`,ampKnobs:{volume:.4,treble:.55,middle:.5,bass:.45,mode:0,master:.55,presence:.4},pedals:[],cab:`amp`,fx:{"red-comp":{on:!0,values:{output:.5,sensitivity:.35}}},gate:P,notes:`Position 4 or 5 (neck), guitar tone around 7. The platform is a loud, stiff boutique clean (the Dumble ODS's clean channel) with a touch of compression: play with your thumb and fingers, dig in on the low strings, and let the amp stay clean under you. 'Gravity' verses, 'Slow Dancing in a Burning Room'.`},{group:`Song tones`,artist:`John Mayer`,name:`Gravity – lead`,level:1.5,amp:`boutique-ods`,ampKnobs:{volume:.5,treble:.55,middle:.5,bass:.45,mode:0,master:.55,presence:.4},pedals:[M(`green-drive`,{drive:.3,tone:.5,level:.7}),M(`gold-horse`,{gain:.25,treble:.5,output:.55})],cab:`amp`,fx:Tr({level:.22,feedback:.25,time:.55,mode:1}),gate:{on:!0,db:-62},notes:`Neck pickup (5), volume full. The lead stack is a Tube Screamer into a Klon Centaur, both gentle, into the boutique clean channel on the edge: the drive comes from stacking, not from one pedal flat out. Wide, slow bends, and leave space between phrases.`},{group:`Song tones`,artist:`Eric Clapton`,name:`All Your Love – '66 British blues`,level:-11,amp:`brit-45`,ampKnobs:{loud1:.9,loud2:0,treble:.55,middle:.7,bass:.5,presence:.45},pedals:[],cab:`amp`,fx:N,gate:P,notes:`The '66 British blues-rock sound: an early 45 W British combo (the JTM45) turned all the way up, its GZ34 rectifier sagging under the notes, with a humbucker guitar straight in. Some accounts add a treble booster: try one in slot 1. On single-coils, position 1 or 2, volume full, pick hard: 'All Your Love', 'Hideaway'.`},{group:`Song tones`,artist:`Eric Clapton`,name:`Sunshine of Your Love – 'woman tone'`,level:-16.5,amp:`brit-plexi`,ampKnobs:{loud1:.9,loud2:0,treble:.35,middle:.7,bass:.55,presence:.3},pedals:[],cab:`amp`,fx:{eq7:{on:!0,values:{b100:.45,b400:.6,b800:.62,b1k6:.55,b3k2:.3,b6k4:.2}}},gate:P,notes:`The trick is the guitar: neck pickup (5) with its tone knob all the way down into a cranked plexi. Roll your tone to 0 (or close); the EQ takes off the rest of the top. Slow, wide vibrato and lots of sustain: the 'Sunshine of Your Love' solo.`},{group:`Song tones`,artist:`Eric Clapton`,name:`Old Love – single-coils into tweed`,level:1,amp:`tweed-bass`,ampKnobs:{bright:.6,normal:.2,treble:.6,middle:.55,bass:.4,presence:.55},pedals:[],cab:`amp`,fx:{reverb:{on:!0,values:{reverb:.2,mode:0}}},gate:P,notes:`A single-coil guitar (ideally with an active mid boost) into a tweed. Position 4 for rhythm, 5 for lead; light touch for clean, dig in for the tweed growl: 'Old Love', 'Wonderful Tonight' (lighter).`},{group:`Song tones`,artist:`Mark Knopfler`,name:`Sultans of Swing`,level:1.5,amp:`blackpanel-410`,ampKnobs:{volume:.38,treble:.72,middle:.35,bass:.45,reverb:.2},pedals:[],cab:`amp`,fx:{"red-comp":{on:!0,values:{output:.5,sensitivity:.45}},eq7:{on:!0,values:{b400:.45,b800:.42,b3k2:.58}}},gate:P,notes:`Position 4 (neck + middle: the quack), and fingers - no pick. That is most of the tone: thumb on the bass strings, snapping the treble strings with index and middle. The original was an early-60s single-coil guitar into a small black-panel combo; the Super Reverb is its bigger sibling (6L6s, tube rectifier, 10" speakers), bright and clean with a little squash.`},{group:`Song tones`,artist:`Mark Knopfler`,name:`Money for Nothing`,level:-4,amp:`brit-800`,ampKnobs:{preamp:.6,master:.5,treble:.55,middle:.7,bass:.45,presence:.5},pedals:[M(`classic-wah`,{wah:.58})],cab:`amp`,fx:N,gate:{on:!0,db:-60},notes:`The original: a humbucker guitar through a wah parked about half-way, into a British stack. Here the wah parked near 1 kHz into a JCM800. Leave the Wah knob where it is: the parked wah IS the tone. Bridge pickup (1), palm-muted riff, pick with your fingers if you can.`},{group:`Song tones`,artist:`Mark Knopfler`,name:`Brothers in Arms`,level:-4.5,amp:`brit-800`,ampKnobs:{preamp:.55,master:.5,treble:.4,middle:.65,bass:.5,presence:.4},pedals:[M(`green-drive`,{drive:.4,tone:.4,level:.6})],cab:`amp`,fx:{delay:{on:!0,values:{level:.3,feedback:.4,time:.55,mode:1}},reverb:{on:!0,values:{reverb:.4,mode:.5}}},gate:{on:!0,db:-62},notes:`Neck pickup (5), guitar tone rolled back to about 5, fingers. A smooth, singing lead with long sustain; the original was a humbucker guitar into a high-gain hot-rod head (here a JCM800 with a Tube Screamer for the sustain). Let each note ring into the delay and reverb.`},{group:`Song tones`,artist:`Jimi Hendrix`,name:`Purple Haze`,level:-22,amp:`brit-plexi`,ampKnobs:{loud1:.8,loud2:0,treble:.6,middle:.6,bass:.5,presence:.55},pedals:[M(`round-fuzz-ge`,{fuzz:.9,volume:.6})],cab:`amp`,fx:N,gate:P,notes:`A germanium round fuzz into a cranked 100 W plexi, the 1967 recipe. Bridge (1) for the riff, neck (5) for leads. Rolling your guitar volume back cleans the fuzz up a little; a real one does it more, because it reacts to the guitar's volume pot, which an audio interface hides. For the solo's octave-up, pick 'Purple Haze – solo (octave up)'.`},{group:`Song tones`,artist:`Jimi Hendrix`,name:`Purple Haze – solo (octave up)`,level:-22,amp:`brit-plexi`,ampKnobs:{loud1:.8,loud2:0,treble:.6,middle:.6,bass:.5,presence:.55},pedals:[M(`octave-fuzz`,{drive:.75,volume:.6,octave:0})],cab:`amp`,fx:N,gate:P,notes:`The first octave-up fuzz, built in early 1967 and first heard on this solo, into the cranked plexi. Neck pickup (5), up past the 12th fret: that's where the octave jumps out (on low notes it's mostly a ragged fuzz). Pick lightly and let notes bloom; the octave is clearest on single notes, not chords.`},{group:`Song tones`,artist:`Jimi Hendrix`,name:`Little Wing`,level:-10,amp:`brit-plexi`,ampKnobs:{loud1:.5,loud2:0,treble:.55,middle:.55,bass:.5,presence:.45},pedals:[M(`photo-vibe`,{speed:.25,intensity:.55,volume:.5,mode:0})],cab:`amp`,fx:{reverb:{on:!0,values:{reverb:.25,mode:0}}},gate:P,notes:`A plexi just breaking up, neck pickup (5), chord-melody style: thumb over the neck for the bass notes, hammer-ons and slides in the chord shapes. The record's swirl was a rotating speaker; live it was a photocell vibe, as here, slow. Play softly for clean, dig in for grit.`},{group:`Song tones`,artist:`David Gilmour`,name:`Comfortably Numb – solo`,level:0,amp:`brit-clean-100`,ampKnobs:{normal:.45,brilliant:0,bass:.5,treble:.55,middle:.5,presence:.4,master:.45},pedals:[M(`ram-fuzz`,{sustain:.7,tone:.5,volume:.5})],cab:`amp`,fx:{delay:{on:!0,values:{level:.35,feedback:.3,time:.62,mode:1}},reverb:{on:!0,values:{reverb:.35,mode:.5}}},gate:{on:!0,db:-60},notes:`A Big Muff into a very clean, loud British 100 W head (the Hiwatt DR103) with long delay and hall. Bridge pickup (1) on single-coils; big, slow bends to pitch and long sustain. Let the delay fill the gaps.`},{group:`Song tones`,artist:`David Gilmour`,name:`Time – solo`,level:-13.5,amp:`brit-clean-100`,ampKnobs:{normal:.5,brilliant:0,bass:.5,treble:.6,middle:.5,presence:.4,master:.45},pedals:[M(`round-fuzz`,{fuzz:.65,volume:.45})],cab:`amp`,fx:{delay:{on:!0,values:{level:.28,feedback:.25,time:.45,mode:1}},reverb:{on:!0,values:{reverb:.25,mode:.5}}},gate:{on:!0,db:-60},notes:`Mid-70s progressive rock: a round fuzz into a clean Hiwatt DR103, with delay. Bridge or bridge + middle; aggressive, vocal bends and fast vibrato.`},{group:`Song tones`,artist:`David Gilmour`,name:`Breathe – clean`,level:1,amp:`brit-clean-100`,ampKnobs:{normal:.4,brilliant:0,bass:.5,treble:.6,middle:.5,presence:.4,master:.45},pedals:[M(`photo-vibe`,{speed:.3,intensity:.55,volume:.5,mode:0})],cab:`amp`,fx:{"red-comp":{on:!0,values:{output:.5,sensitivity:.55}},delay:{on:!0,values:{level:.3,feedback:.35,time:.6,mode:1}},reverb:{on:!0,values:{reverb:.4,mode:.5}}},gate:P,notes:`Spacious clean: a compressor, a photocell vibe (the 'Breathe' shimmer), delay and plenty of room into the Hiwatt DR103. Neck + middle (4) or neck (5), gentle pick; let chords ring into the delay. Switch the vibe off for a plainer clean.`},{group:`Song tones`,artist:`Stevie Ray Vaughan`,name:`Pride and Joy`,level:-4,amp:`blackpanel-410`,ampKnobs:{volume:.6,treble:.6,middle:.5,bass:.5,reverb:.25},pedals:[M(`green-drive`,{drive:.2,tone:.6,level:.85})],cab:`amp`,fx:N,gate:P,notes:`A Tube Screamer with low drive and the level up, into a loud Super Reverb. Most of it is the hands: heavy strings (13s, tuned down a half step, are the classic choice), neck or middle pickup, and hit hard - downstrokes on the shuffle, raking into the bends.`},{group:`Song tones`,artist:`Stevie Ray Vaughan`,name:`Texas Flood`,level:-5.5,amp:`blackpanel-410`,ampKnobs:{volume:.72,treble:.55,middle:.55,bass:.45,reverb:.2},pedals:[M(`green-drive`,{drive:.3,tone:.55,level:.75})],cab:`amp`,fx:N,gate:P,notes:`Slow blues: the Tube Screamer pushing a Super Reverb that's already on the edge, its tube rectifier giving under the big notes. Neck pickup (5), heavy attack, big bends with wide vibrato; back off for the quiet parts and the amp cleans up. For 'Lenny' and 'Cold Shot', try that preset.`},{group:`Song tones`,artist:`Jimi Hendrix`,name:`Voodoo Child`,level:-21.5,amp:`brit-plexi`,ampKnobs:{loud1:.8,loud2:0,treble:.6,middle:.6,bass:.5,presence:.55},pedals:[M(`classic-wah`,{wah:.4}),M(`round-fuzz-ge`,{fuzz:.85,volume:.6})],cab:`amp`,fx:N,gate:{on:!0,db:-62},notes:`A wah into a germanium round fuzz into a cranked plexi. Rock the Wah knob in time with the intro's muted scratches (heel down at 0, toe at 10); then park it for the riff. Neck pickup for the intro, bridge for the riff.`},{group:`Song tones`,artist:`Eric Clapton`,name:`White Room`,level:-14,amp:`brit-plexi`,ampKnobs:{loud1:.85,loud2:0,treble:.5,middle:.7,bass:.5,presence:.4},pedals:[M(`classic-wah`,{wah:.45})],cab:`amp`,fx:N,gate:P,notes:`A wah into a cranked plexi: on the record it's worked slowly, swelling into each phrase. Sweep the Wah knob gradually rather than in rhythm. Neck pickup (5), guitar tone a little rolled back.`},{group:`Song tones`,artist:`Jimi Hendrix`,name:`Machine Gun`,level:-21,amp:`brit-plexi`,ampKnobs:{loud1:.85,loud2:0,treble:.55,middle:.6,bass:.55,presence:.5},pedals:[M(`round-fuzz-ge`,{fuzz:.8,volume:.55}),M(`photo-vibe`,{speed:.4,intensity:.75,volume:.5,mode:0})],cab:`amp`,fx:N,gate:{on:!0,db:-62},notes:`A round fuzz into a photocell vibe into cranked plexis: the 1969-70 live sound. The vibe's throb turns sustained fuzz notes into the 'machine gun' pulse. Neck pickup, long sustained bends, let the vibe pulse do the rhythm.`},{group:`Song tones`,artist:`Stevie Ray Vaughan`,name:`Lenny / Cold Shot`,level:5.5,amp:`blackpanel-410`,ampKnobs:{volume:.5,treble:.6,middle:.5,bass:.5,reverb:.25},pedals:[M(`photo-vibe`,{speed:.3,intensity:.6,volume:.5,mode:0})],cab:`amp`,fx:N,gate:P,notes:`A photocell vibe into a Super Reverb at the edge of breakup. 'Lenny': neck pickup (5), soft chord-melody playing, slow vibe. 'Cold Shot': middle pickup, a touch faster Speed, and dig in for the grit.`}],Dr=`phreakguitar.presets.v1`;function Or(){try{let e=localStorage.getItem(Dr),t=e?JSON.parse(e):[];return Array.isArray(t)?t.filter(Ar):[]}catch{return[]}}function kr(e){try{localStorage.setItem(Dr,JSON.stringify(e))}catch{}}function Ar(e){let t=e;return!!t&&typeof t.name==`string`&&typeof t.amp==`string`&&Array.isArray(t.pedals)&&typeof t.ampKnobs==`object`&&typeof t.fx==`object`&&typeof t.gate==`object`}var jr=`/assets/ir_tweed410-PDwmzSHi.wav`,Mr=`/assets/ir_brit412-BR38X0Tw.wav`,Nr=`/assets/ir_black112-DLR9dA5T.wav`,Pr=`phreakguitar.settings.v1`,Fr={knobs:{},gateOn:!1,cab:`builtin:0`,inputChannel:0,buffer:`standard`};function Ir(){try{let e=localStorage.getItem(Pr);return e?{...Fr,...JSON.parse(e)}:{...Fr}}catch{return{...Fr}}}var Lr=(()=>{try{return localStorage.getItem(Pr)===null}catch{return!1}})(),F=Ir();if(Lr&&(F.knobs.master=-12),!F.board){let e=F.pedal;F.board=[,,,,].fill(null),e&&e.id!==`none`&&(F.board[0]={id:e.id,on:e.on,knobs:{...e.knobs[e.id]}}),F.pedalKnobs={...e?.knobs},delete F.pedal,delete F.showCircuit}for(;F.board.length<4;)F.board.push(null);function I(){try{localStorage.setItem(Pr,JSON.stringify(F))}catch{}Rr()}var Rr=()=>{},zr=e=>`${e>0?`+`:``}${e.toFixed(1)} dB`,Br=e=>e.toFixed(1),Vr={input:{label:`Input`,min:-24,max:24,value:0,defaultValue:0,step:.1,format:zr},drive:{label:`Drive`,min:0,max:10,value:4,defaultValue:4,step:.01,format:Br},bass:{label:`Bass`,min:0,max:10,value:5,defaultValue:5,step:.01,format:Br},mid:{label:`Middle`,min:0,max:10,value:5,defaultValue:5,step:.01,format:Br},treble:{label:`Treble`,min:0,max:10,value:6,defaultValue:6,step:.01,format:Br},master:{label:`Master`,min:-24,max:24,value:0,defaultValue:0,step:.1,format:zr},gateDb:{label:`Threshold`,min:-90,max:-30,value:-65,defaultValue:-65,step:.5,format:e=>`${e.toFixed(1)} dB`},presetLevel:{label:`Level`,min:-30,max:30,value:0,defaultValue:0,step:.5,format:zr}},Hr=()=>{},L={};for(let[e,t]of Object.entries(Vr)){let n=e===`presetLevel`?F.presetLevel:F.knobs[e],r=new Ee({...t,value:n??t.value});r.onChange=()=>{e===`presetLevel`?(F.presetLevel=r.value,Hr()):F.knobs[e]=r.value,I(),fi(e),B(`amp.${e}`,r.value)},L[e]=r}var R=e=>document.querySelector(e);function Ur(e,t,n,r){let i=document.createElement(`div`);i.className=`fx-switch`,i.setAttribute(`role`,`radiogroup`),i.setAttribute(`aria-label`,e);let a=t.length,o=()=>i.querySelectorAll(`button`).forEach((e,t)=>e.setAttribute(`aria-checked`,String(t===Math.round(n()*(a-1)))));return t.forEach((e,t)=>{let n=document.createElement(`button`);n.textContent=e,n.setAttribute(`role`,`radio`),n.addEventListener(`click`,()=>{r(t/(a-1)),o()}),i.append(n)}),o(),i}R(`#level-knobs`).append(L.input.el),R(`#master-slot`).append(L.master.el),R(`#preset-level`).append(L.presetLevel.el);var Wr=R(`#power`),Gr=R(`#status`),Kr=R(`#input-device`),qr=R(`#input-channel`),Jr=R(`#output-device`),Yr=document.createElement(`div`);Yr.className=`fxbox cab-tile`,Yr.innerHTML=`<div class="fx-brand"><b>Cab</b><small>Speaker · IR</small></div>
  <div class="cab-grille" aria-hidden="true"><span></span></div>
  <select id="cab" aria-label="Cabinet impulse response"></select>
  <input id="ir-file" type="file" accept=".wav,audio/wav,audio/*" hidden />
  <button id="ir-forget" class="link" hidden>Remove this IR from the browser</button>`;var z=Yr.querySelector(`#cab`),Xr=Yr.querySelector(`#ir-file`),Zr=Yr.querySelector(`#ir-forget`),Qr=R(`#measure`),$r=R(`#buffer`);qr.value=String(F.inputChannel),w?($r.replaceChildren(new Option(`32 samples (fastest; big rigs may crackle)`,`32`),new Option(`64 samples (recommended)`,`64`),new Option(`128 samples (more margin)`,`128`),new Option(`256 samples (slow computers)`,`256`)),$r.value=String(F.bufferFrames??64)):$r.value=F.buffer;var ei=[{name:`Tweed 4x10`,url:jr},{name:`Brit 4x12`,url:Mr},{name:`Black 1x12`,url:Nr}],ti=w||!1;if(ti)for(let e of Er)e.level=(e.level??0)+(e.realCabDb??0);var ni=document.createElement(`optgroup`);ni.label=`Built-in`,ei.forEach((e,t)=>ni.append(new Option(e.name,`builtin:${t}`)));var ri=document.createElement(`optgroup`);ri.label=`Real cabs (Music/PhreakGuitar/IRs)`,ri.hidden=!0;var ii=document.createElement(`optgroup`);ii.label=w?`Loaded from files`:`Saved in this browser`,ii.hidden=!0,ti||z.append(ni),z.append(ri,ii),z.add(new Option(`Load IR file…`,`file`)),z.add(new Option(`Off (no cab)`,`off`)),F.cab===`file`&&(F.cab=`builtin:0`),z.value=F.cab;var ai=[];async function oi(){ai=await _r(),ii.replaceChildren(...ai.map(e=>new Option(e.replace(/\.wav$/i,``),`saved:${e}`))),ii.hidden=ai.length===0,F.cab.startsWith(`saved:`)&&(z.value=F.cab),si()}function si(){Zr.hidden=!z.value.startsWith(`saved:`)}oi();var ci=[],li=Promise.resolve();async function ui(){if(ti){try{ci=await fetch(`/__irs`).then(e=>e.json())}catch{ci=[]}ri.replaceChildren(...ci.map(e=>new Option(e.replace(/\.wav$/i,``),`user:${e}`))),ri.hidden=ci.length===0,F.cab===`off`||F.cab.startsWith(`saved:`)||F.cab.startsWith(`user:`)&&ci.includes(F.cab.slice(5))||(F.cab=qi(zi()),I()),z.value=F.cab}}var di=[];function B(e,t){e!==`preset`&&!_o&&$&&($=null,yo()),di.push({t:V?.ctx.currentTime??-1,what:e,value:t}),di.length>2e3&&di.splice(0,1e3)}var V=null;function fi(e){if(!V)return;let t=L[e].value;switch(e){case`input`:V.setParam(x.inputDb,t);break;case`drive`:V.setParam(x.drive,t/10);break;case`master`:case`presetLevel`:V.setParam(x.outputDb,Ya?-120:L.master.value+L.presetLevel.value),$i();break;case`gateDb`:V.setParam(x.gateDb,t);break;case`bass`:case`mid`:case`treble`:V.setTone(L.treble.value/10,L.mid.value/10,L.bass.value/10)}}function pi(){for(let e of Object.keys(L))fi(e);V?.setParam(x.gateOn,+!!F.gateOn)}var mi=new Map;async function hi(){if(!V)return;await li;let e=F.cab;if(e===`off`)return V?.setCab(null);if(e===``)return H(`No cab recordings found: put some .wav files in Music/PhreakGuitar/IRs, then reopen the app.`,`error`),V?.setCab(null);if(e.startsWith(`saved:`)){let t=mi.get(e);if(!t){let n=await vr(e.slice(6));if(!n)return V.setCab(null);t=await V.ctx.decodeAudioData(n),mi.set(e,t)}return V.setCab(t)}let t=e.startsWith(`user:`)?`/__irs/${encodeURIComponent(e.slice(5))}`:(ei[Number(e.split(`:`)[1])]??ei[0]).url,n=mi.get(t);if(!n){let r=await fetch(t);if(!r.ok)return H(`Couldn't open the cab ${e.slice(5)}. Pick another one.`,`error`),V?.setCab(null);n=await V.ctx.decodeAudioData(await r.arrayBuffer()),mi.set(t,n)}e===F.cab&&V?.setCab(n)}async function gi(){if(w)return _i();let e=await navigator.mediaDevices.enumerateDevices(),t=(t,n,r)=>{t.replaceChildren(new Option(`System default`,``));for(let r of e.filter(e=>e.kind===n&&e.deviceId!=="default"))t.add(new Option(r.label||`${n} ${t.options.length}`,r.deviceId));t.value=r&&[...t.options].some(e=>e.value===r)?r:``};t(Kr,`audioinput`,F.inputDeviceId),t(Jr,`audiooutput`,F.outputDeviceId),Jr.disabled=!(`setSinkId`in AudioContext.prototype),vi.hidden=yi(e)}async function _i(){let{inputs:e,outputs:t}=await pe(),n=(e,t,n,r=``)=>{e.replaceChildren(new Option(t,``),...n.map(e=>new Option(e,e))),r&&!n.includes(r)&&e.add(new Option(`${r} (not connected)`,r)),e.value=r};n(Kr,`System default`,e,F.inputDeviceId),n(Jr,`Same as the input (fastest)`,t,F.outputDeviceId),vi.hidden=!0}var vi=R(`#device-access`),yi=e=>e.some(e=>e.kind===`audioinput`&&e.label);async function bi(){if(!await wi()){let e=await Ti(`ask`);if(y(`mic_explained`,{choice:e?`continue`:`not now`,from:`devices`}),!e)return}try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(e=>e.stop())}catch(e){y(`devices_blocked`,{error:e instanceof Error?e.name:`unknown`}),e instanceof DOMException&&e.name===`NotAllowedError`&&Ti(`blocked`);return}await gi(),y(`devices_shown`)}R(`#device-allow`).addEventListener(`click`,()=>void bi());function xi(){let e=V?.hasInput?V.inputChannelCount():2;[...qr.options].forEach(t=>t.disabled=Number(t.value)>=e),Number(qr.value)>=e&&(qr.value=`0`)}function H(e,t=`idle`){Gr.textContent=e,Gr.dataset.kind=t}function Si(e){Wr.setAttribute(`aria-pressed`,String(e)),Wr.setAttribute(`aria-label`,e?`Power: on`:`Power: off`),Wr.title=e?`Power: on (click to switch off)`:`Power: off (click to switch on)`}var Ci=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<820;async function wi(){if(w)return!0;try{return(await navigator.permissions.query({name:`microphone`})).state===`granted`}catch{return!1}}function Ti(e){let t=document.createElement(`dialog`);t.className=`mic-dialog`;let n=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1?`tap <b>aA</b> in the address bar → <b>Website Settings</b> → <b>Microphone</b> → <b>Allow</b>, then reload`:Ci?`tap the icon at the left of the address bar → <b>Permissions</b> → <b>Microphone</b> → <b>Allow</b>`:`click the icon at the left of the address bar and allow the <b>Microphone</b>`;return t.innerHTML=e===`ask`?`<h2>Plug in, then allow the microphone</h2>
       <p>Your browser will now ask to use the <b>microphone</b>. Choose <b>Allow</b>: that's how your guitar
         gets in, through your audio interface's input.</p>
       <p class="mic-small">Everything is processed right here in this tab. Nothing is recorded, uploaded or sent anywhere.</p>
       <div class="welcome-actions"><button class="go">Continue</button><button class="link no">Not now</button></div>`:`<h2>The microphone is blocked</h2>
       <p>The rig can't hear your guitar without it. To allow it, ${n}, and try again.</p>
       <div class="welcome-actions"><button class="go">OK</button></div>`,document.body.append(t),new Promise(e=>{let n=n=>{t.close(),t.remove(),e(n)};t.querySelector(`.go`).addEventListener(`click`,()=>n(!0)),t.querySelector(`.no`)?.addEventListener(`click`,()=>n(!1)),t.addEventListener(`cancel`,e=>{e.preventDefault(),n(!1)}),t.showModal()})}function Ei(){V&&H(`Playing · ${Ha?`demo guitar (${Bn[Ha].toLowerCase()})`:V.inputLabel()||`default input`} · ${V.ctx.sampleRate/1e3} kHz`,`on`)}var Di=0;async function Oi(e=!1){if(!e&&!await wi()){let e=await Ti(`ask`);if(y(`mic_explained`,{choice:e?`continue`:`not now`}),!e){F.powered=!1,I();return}}Wr.disabled=!0,Wr.classList.add(`starting`),H(`Starting…`);try{V=await(w?be:re).start({inputDeviceId:F.inputDeviceId||void 0,inputChannel:F.inputChannel,outputDeviceId:F.outputDeviceId||void 0,buffer:F.buffer,bufferFrames:F.bufferFrames,noInput:e,onContext:e=>{if(e.state===`running`)return;H(`Click anywhere to start the sound (the browser needs one click after a reload)`);let t=()=>{e.resume(),removeEventListener(`pointerdown`,t,!0),removeEventListener(`keydown`,t,!0)};addEventListener(`pointerdown`,t,!0),addEventListener(`keydown`,t,!0)}}),V.onMeters=Ao,V.onPedalActivity=Fa,V.onProbe=Aa,V.onProbeSet=(e,t,n)=>{!n&&q?.slot===e&&q.node===t&&wa&&(wa.textContent=`${t}: waiting for the circuit (not in it, or not loaded yet)`)},q&&V.setProbe(q.slot,q.node),V.onAmpActivity=e=>U?.update(e),V.onLooper=na,F.looperOn&&V.looperEnable(!0),pi(),await Ki(),await hi(),await La(),ia(),await gi(),xi(),document.body.classList.add(`powered`),Si(!0),Qr.disabled=!1,Z.disabled=!1,Z.title=`Tuner`,R(`#send-capture`).disabled=!0,Ei(),ki=performance.now(),clearInterval(Di),Di=window.setInterval(()=>y(`still_playing`,{minutes_on:Ai()}),3e5),y(`power_on`,{sample_rate:V.ctx.sampleRate,latency_ms:Math.round((V.ctx.baseLatency+(V.ctx.outputLatency||0))*1e3),buffer:F.buffer,amp:F.amp,preset:F.preset??null,demo:e})}catch(e){await V?.stop(),V=null,H(Mi(e),`error`),y(`power_on_failed`,{error:e instanceof DOMException||e instanceof Error?e.name:`unknown`}),F.powered=!1,I(),e instanceof DOMException&&e.name===`NotAllowedError`&&Ti(`blocked`)}finally{Wr.disabled=!1,Wr.classList.remove(`starting`)}}var ki=0,Ai=()=>Math.round((performance.now()-ki)/6e3)/10;addEventListener(`pagehide`,()=>{V&&y(`power_off`,{minutes_on:Ai(),how:`closed`},!0)});async function ji(){V&&y(`power_off`,{minutes_on:Ai(),how:`switch`}),clearInterval(Di),Xa.close(),Z.disabled=!0,Z.title=`Tuner (power on first)`,await V?.stop(),V=null,Ha=null,Ka(),document.body.classList.remove(`powered`),Si(!1),Qr.disabled=!0,R(`#send-capture`).disabled=!0;for(let e of Object.keys(Do))delete Do[e];if(Y)for(let e of Pa.keys())st(Y,e,0);Pa.clear(),U?.reset(),Xi=null,ta.update(null,48e3),Ao({inputPeak:0,outputPeak:0,limiterGain:1,pedalFaults:0,pedalNewtonFailures:0}),H(`Standby`)}function Mi(e){return e instanceof DOMException&&e.name===`NotAllowedError`?`Microphone blocked: allow it in the address bar, then switch on again.`:e instanceof DOMException&&e.name===`OverconstrainedError`?`That input device is unavailable. Pick another one.`:e instanceof Error?e.message:String(e)}Wr.addEventListener(`click`,()=>(F.powered=!V,I(),V?ji():Oi())),Kr.addEventListener(`change`,async()=>{if(F.inputDeviceId=Kr.value||void 0,I(),w)return Ra();if(V)try{await V.setInput(F.inputDeviceId,F.inputChannel),xi(),Ei()}catch(e){H(Mi(e),`error`)}}),qr.addEventListener(`change`,async()=>{F.inputChannel=Number(qr.value),I(),V&&await V.setInput(F.inputDeviceId,F.inputChannel)}),Jr.addEventListener(`change`,async()=>{if(F.outputDeviceId=Jr.value||void 0,I(),w)return Ra();if(V)try{await V.setOutputDevice(Jr.value)}catch(e){H(Mi(e),`error`)}}),z.addEventListener(`change`,async()=>{z.value===`file`?(z.value=F.cab,w?await Pi(await he(`Load a cab IR`,`.wav,.aif,.aiff,.flac,.mp3,.m4a`).catch(Ni)):Xr.click()):(si(),F.cab=z.value,I(),B(`cab`,z.value),y(`cab_changed`,{cab:z.value.startsWith(`builtin:`)?z.value:b(z.value)}),await hi())}),Xr.addEventListener(`change`,()=>{let e=Xr.files?.[0];Xr.value=``,Pi(e)});function Ni(e){return H(Mi(e),`error`),null}async function Pi(e){if(e)try{let t=await e.arrayBuffer(),n=await(V?.ctx??new OfflineAudioContext(1,1,48e3)).decodeAudioData(t.slice(0)),r=`saved:${e.name}`;mi.set(r,n),await yr(e.name,t)||H(`${e.name} is loaded but this browser won't keep it after a reload.`,`error`),await oi(),[...z.options].some(e=>e.value===r)||ii.append(new Option(e.name.replace(/\.wav$/i,``),r)),ii.hidden=!1,z.value=r,F.cab=r,I(),si(),B(`cab`,r),await hi()}catch{H(`Couldn't read ${e.name} as audio.`,`error`),z.value=F.cab}}Zr.addEventListener(`click`,async()=>{let e=z.value;e.startsWith(`saved:`)&&(await br(e.slice(6)),mi.delete(e),F.cab=qi(zi()),I(),await oi(),z.value=F.cab,si(),await hi())});var Fi=R(`#amp-type`),Ii=R(`#amp-status`),Li=new URLSearchParams(location.search).has(`experimental`),Ri=e=>Li||w||!e.experimental||e.id===F.amp;for(let e of k)Ri(e)&&Fi.add(new Option(e.name,e.id));Fi.value=k.some(e=>e.id===F.amp)?F.amp:k[0].id;var zi=()=>k.find(e=>e.id===Fi.value)??k[0],Bi=(e,t)=>F.ampKnobs?.[e.id]?.[e.controls[t].name]??e.controls[t].defaultValue;function Vi(e){let t=e=>e.toLowerCase().replace(/[^a-z0-9]/g,``);return e.basedOn&&!t(e.basedOn).includes(t(e.name))&&!t(e.name).includes(t(e.basedOn))?`Circuit: ${e.basedOn}`:``}var Hi=Object.assign(document.createElement(`button`),{className:`link tubes-show`,textContent:`Show tubes`,hidden:!0});Hi.addEventListener(`click`,()=>Wi(!0)),R(`.amp-picker`).append(Hi);function Ui(){let e=zi();document.documentElement.dataset.amp=e.face,R(`#amp-based`).textContent=Vi(e);let t;if(!e.netlist)t=[`drive`,`bass`,`mid`,`treble`].map(e=>L[e].el);else{let n=e.face===`plexi`||e.face===`brit800`||e.face===`britclean`?`goldcap`:e.face===`classa`||e.face===`tweed`?`chicken`:e.face===`blackpanel`||e.face===`boutique`?`skirted`:`disc`,r=e.face===`tweed`?[1,12]:e.face===`hotrod`?[1,11]:e.face===`blackpanel`||e.face===`boutique`||e.face===`classa`?[1,10]:[0,10];Gi=void 0,t=e.controls.flatMap((t,i)=>{let a=n=>{((F.ampKnobs??={})[e.id]??={})[t.name]=n,I(),V?.setAmpControl(i,n),B(`amp.${t.name}`,n)};if(t.positions){let n=document.createElement(`div`);return n.className=`amp-switch`,n.append(Ur(t.label,t.positions,()=>Bi(e,i),a)),n.insertAdjacentHTML(`beforeend`,`<div class="knob-label">${t.label}</div>`),[n]}let o=new Ee({label:t.label,min:0,max:10,value:Bi(e,i)*10,defaultValue:t.defaultValue*10,step:.01,format:Br,cap:n,dial:r});return o.onChange=()=>a(o.value/10),t.name===`response`?(o.el.title=`How the power supply responds: left stiffer and faster, right spongier, centre as the amp was built`,Gi=o.el,[]):[o.el]})}if(U=Mn(e,Gi),U){let e=U.el;e.classList.toggle(`compact`,!F.tubesOpen);let t=document.createElement(`button`);t.className=`link tubes-toggle`;let n=()=>t.textContent=F.tubesOpen?`Smaller`:`Bigger`;t.addEventListener(`click`,()=>{F.tubesOpen=!F.tubesOpen,I(),e.classList.toggle(`compact`,!F.tubesOpen),n()}),n();let r=document.createElement(`button`);r.className=`link tubes-hide`,r.textContent=`Hide`,r.title=`Hide the tubes and power supply (bring them back with "Show tubes" by the amp menu)`,r.addEventListener(`click`,()=>Wi(!1)),e.append(t,r),e.hidden=!!F.tubesHidden}Hi.hidden=!U||!F.tubesHidden,R(`#amp-face`).replaceChildren(Cn(e,t),...U?[U.el]:[])}var U=null;function Wi(e){F.tubesHidden=!e,I(),U&&(U.el.hidden=!e),Hi.hidden=!U||e}var Gi;async function Ki(){if(!V)return;let e=zi();if(!e.netlist){V.unloadAmp(),Ii.textContent=``;return}Ii.textContent=`Warming up the tubes…`;let t=await V.loadAmp(e.netlist,e.controls.map((t,n)=>Bi(e,n)));Ii.textContent=t?`Couldn't load: ${t}`:``}R(`#amp-rename`).hidden=!Ve,R(`#amp-rename`).addEventListener(`click`,()=>We(zi().id,zi().name)),R(`#pedal-rename`).addEventListener(`click`,()=>{let e=F.circuitSlot==null?void 0:ua(F.circuitSlot);e&&We(e.id,e.name)}),Fi.addEventListener(`change`,async()=>{F.amp=Fi.value,F.cab=qi(zi()),z.value=F.cab,I(),B(`amp`,Fi.value),y(`amp_changed`,{amp:Fi.value}),Ui(),await Ki(),await hi()});function qi(e){if(!ti)return`builtin:${e.cab.builtin}`;let t=e.cab.real.find(e=>ci.includes(e))??ci[0];return t?`user:${t}`:``}Ui(),li=ui();var W=e=>(F.fx??={})[e.id]??={on:!1,values:{}},Ji=(e,t)=>W(e).values[e.controls[t].name]??e.controls[t].defaultValue;function Yi(){let e=[Yr,...Sr.map(ra)];R(`#fx-boards`).replaceChildren(ga(),...e.flatMap(e=>[e,ga()]))}var Xi=null,Zi=0;function Qi(){return Ya?0:10**(((F.looperDb??0)+L.master.value-Zi)/20)}function $i(){V?.looperGain(Qi())}function ea(e){V&&F.looperOn&&(e===0&&(!Xi||Xi.state===`empty`)&&(Zi=L.master.value,$i()),V.looperCommand(e),B(`looper`,[`press`,`stop`,`undo`,`clear`][e]),e===0&&(!Xi||Xi.state===`empty`)&&y(`looper_recorded`))}F.looperOn=!1;var ta=Jt({enabled:()=>!!F.looperOn,setEnabled:e=>{F.looperOn=e,I(),V?.looperEnable(e),e&&$i(),Xi=null,Xo()},powered:()=>!!V,command:ea,level:{get:()=>F.looperDb??0,set:e=>{F.looperDb=e,I(),$i()}}});function na(e){let t=e.state!==Xi?.state;Xi=e,ta.update(e,V?.ctx.sampleRate??48e3),t&&Xo()}function ra(e){{let t=document.createElement(`div`);t.className=`fxbox fx-${e.id}`,t.innerHTML=`<div class="fx-brand"><span class="fx-maker">${e.maker}</span><b>${e.print}</b><small>${e.name}</small></div>
      <div class="fx-controls"></div>
      <button class="footswitch" aria-pressed="false"><span class="led" aria-hidden="true"></span><span class="fs-label"></span></button>`;let n=t.querySelector(`.fx-controls`);e.controls.forEach((t,r)=>{let i=n=>{W(e).values[t.name]=n,I(),V?.setFxControl(e.index,r,n,e.stage),B(`fx.${e.id}.${t.name}`,n)};if(t.slider){let a=document.createElement(`label`);a.className=`eq-band`;let o=e=>{let t=(e-.5)*30;return`${t>0?`+`:``}${t.toFixed(+(Math.abs(t)<10))}`};a.innerHTML=`<span class="eq-db"></span><input type="range" min="0" max="1" step="0.005" aria-label="${t.label} Hz" /><span class="eq-label">${t.label}</span>`;let s=a.querySelector(`input`),c=a.querySelector(`.eq-db`);s.value=String(Ji(e,r)),c.textContent=o(Ji(e,r)),s.addEventListener(`input`,()=>{i(Number(s.value)),c.textContent=o(Number(s.value))}),s.addEventListener(`dblclick`,()=>{s.value=`0.5`,i(.5),c.textContent=o(.5)}),n.append(a)}else if(t.positions){let a=document.createElement(`div`);a.className=`fx-switch`,a.setAttribute(`role`,`radiogroup`),a.setAttribute(`aria-label`,t.label);let o=t.positions.length;t.positions.forEach((t,n)=>{let s=document.createElement(`button`);s.textContent=t,s.setAttribute(`role`,`radio`);let c=n/(o-1),l=()=>a.querySelectorAll(`button`).forEach((t,n)=>t.setAttribute(`aria-checked`,String(n===Math.round(Ji(e,r)*(o-1)))));s.addEventListener(`click`,()=>{i(c),l()}),a.append(s),queueMicrotask(l)}),n.append(a)}else{let a=new Ee({label:t.label,min:0,max:10,value:Ji(e,r)*10,defaultValue:t.defaultValue*10,step:.01,format:Br});a.onChange=()=>i(a.value/10),n.append(a.el)}});let r=t.querySelector(`.footswitch`),i=()=>{r.setAttribute(`aria-pressed`,String(W(e).on)),r.querySelector(`.fs-label`).textContent=W(e).on?`On`:`Off`};return r.addEventListener(`click`,()=>{W(e).on=!W(e).on,I(),i(),V?.setFxEnabled(e.index,W(e).on,e.stage),B(`fx.${e.id}.on`,W(e).on)}),i(),t}}function ia(){if(V)for(let e of wr)e.controls.forEach((t,n)=>V.setFxControl(e.index,n,Ji(e,n),e.stage)),V.setFxEnabled(e.index,W(e).on,e.stage)}Yi();var aa=R(`#board`),oa=R(`#board-status`),sa=e=>F.board[e],G=qe(),ca=()=>[...Ge,...G.map(Ye)],la=e=>ca().find(t=>t.id===e),ua=e=>la(sa(e)?.id),da=(e,t,n)=>sa(e)?.knobs[t.controls[n].name]??t.controls[n].defaultValue,fa=[,,,,].fill(``),pa=e=>!!ua(e);function ma(){let e=-1;for(let t=0;t<4;t++)pa(t)&&(e=t);for(let t=e+1;t<4;t++)if(!pa(t))return t;for(let e=0;e<4;e++)if(!pa(e))return e;return-1}function ha(e,t){for(let n=e+t;n>=0&&n<4;n+=t)if(pa(n))return n;return-1}function ga(){return Object.assign(document.createElement(`div`),{className:`cable`,ariaHidden:`true`})}function K(){let e=ra(Cr);e.classList.add(`stomp-comp`);let t=[ga(),_a(),ga(),e];for(let e=0;e<4;e++)ua(e)&&(t.push(ga()),t.push(va(e)));let n=ma();n>=0&&(t.push(ga()),t.push(va(n))),t.push(ga()),aa.replaceChildren(...t),Sa()}function _a(){let e=document.createElement(`div`);e.className=`fxbox gate-box`,e.innerHTML=`<div class="fx-brand"><b>Gate</b><small>Noise gate</small></div><div class="fx-controls"></div>
    <button class="footswitch" aria-pressed="false"><span class="led" aria-hidden="true"></span><span class="fs-label"></span></button>`,e.querySelector(`.fx-controls`).append(L.gateDb.el);let t=e.querySelector(`.footswitch`),n=()=>{t.setAttribute(`aria-pressed`,String(F.gateOn)),t.querySelector(`.fs-label`).textContent=F.gateOn?`On`:`Off`};return t.addEventListener(`click`,()=>{za(!F.gateOn),n()}),n(),e}function va(e){let t=ua(e),n=sa(e),r=document.createElement(`div`);r.className=`stomp${t?``:` empty`}`,r.dataset.pedal=t?Xe(t,ca()):``,r.dataset.slot=String(e);let i=Tn(r.dataset.pedal);r.innerHTML=`
    <div class="stomp-head">
      <button class="slot-move" data-dir="-1" aria-label="Move pedal ${e+1} earlier" title="Move earlier" ${!t||ha(e,-1)<0?`disabled`:``}>◀</button>
      <label class="stomp-name" title="${t?`${t.name.replace(/"/g,``)}${t.basedOn?` (based on the ${t.basedOn.replace(/"/g,``)})`:``}: change pedal`:`Add a pedal`}"><span>${t?t.name.replace(/[&<>"]/g,``):`+`}</span>${t?`<i aria-hidden="true">▾</i>`:``}
        <select aria-label="Pedal ${e+1}"></select></label>
      <button class="slot-move" data-dir="1" aria-label="Move pedal ${e+1} later" title="Move later" ${!t||ha(e,1)<0?`disabled`:``}>▶</button>
    </div>
    <div class="stomp-body">
      <div class="knob-row small"></div>
      <div class="stomp-art" aria-hidden="true">${i.art}</div>
      <button class="footswitch" aria-pressed="false"><span class="led" aria-hidden="true"></span><span class="fs-label"></span></button>
      <div class="stomp-foot" aria-hidden="true">${i.foot}</div>
    </div>
    <button class="link-light circuit-toggle" aria-controls="circuit-panel"></button>
    <div class="hint slot-status"></div>`;let a=r.querySelector(`select`);a.add(new Option(t?`No pedal (remove)`:`Add a pedal…`,`none`));for(let e of Ge)a.add(new Option(e.name,e.id));if(G.length){let e=Object.assign(document.createElement(`optgroup`),{label:`Yours`});for(let t of G)e.append(new Option(Ye(t).name,t.id));a.append(e)}if(a.value=t?.id??`none`,a.addEventListener(`change`,async()=>{F.board[e]=a.value===`none`?null:{id:a.value,on:!0,knobs:{...F.pedalKnobs?.[a.value]}},a.value===`none`&&F.circuitSlot===e&&(F.circuitSlot=null),I(),B(`pedal${e}.type`,a.value),y(`pedal_changed`,{slot:e,pedal:a.value.startsWith(`my-`)?`my-pedal`:a.value}),K(),await Ia(e);let n=a.value!==`none`&&!t?Math.max(...F.board.map((e,t)=>e?t:-1)):-1;n>e&&ba(e,n)}),r.querySelectorAll(`.slot-move`).forEach(t=>t.addEventListener(`click`,()=>ba(e,ha(e,Number(t.dataset.dir))))),t&&n){let i=(r,i,a)=>{n.knobs[r.name]=a,((F.pedalKnobs??={})[t.id]??={})[r.name]=a,I(),V?.setPedalControl(e,i,a),B(`pedal${e}.${r.name}`,a)},a=t.controls.map((n,r)=>{if(n.positions)return Ur(n.label,n.positions,()=>da(e,t,r),e=>i(n,r,e));let a=new Ee({label:n.label,min:0,max:10,value:da(e,t,r)*10,defaultValue:n.defaultValue*10,step:.01,format:Br});return a.onChange=()=>i(n,r,a.value/10),a.el});r.querySelector(`.knob-row`).replaceChildren(...a);let o=r.querySelector(`.footswitch`);o.setAttribute(`aria-pressed`,String(n.on)),o.querySelector(`.fs-label`).textContent=n.on?`On`:`Bypassed`,o.addEventListener(`click`,()=>{n.on=!n.on,I(),B(`pedal${e}.on`,n.on),o.setAttribute(`aria-pressed`,String(n.on)),o.querySelector(`.fs-label`).textContent=n.on?`On`:`Bypassed`,V?.setPedalEnabled(e,n.on)});let s=r.querySelector(`.circuit-toggle`),c=F.circuitSlot===e;s.textContent=c?`Hide circuit`:t.parent?`Edit circuit`:`Show circuit`,s.setAttribute(`aria-expanded`,String(c)),s.addEventListener(`click`,()=>{F.circuitSlot=F.circuitSlot===e?null:e,I(),K()})}return r.querySelector(`.slot-status`).textContent=fa[e],r}function ya(e,t){fa[e]=t;let n=aa.querySelector(`.stomp[data-slot="${e}"] .slot-status`);n&&(n.textContent=t)}function ba(e,t){if(t<0||t>=4||e===t)return;let n=F.board,[r]=n.splice(e,1);n.splice(t,0,r);let[i]=fa.splice(e,1);fa.splice(t,0,i);let a=F.circuitSlot;a!=null&&(a===e?F.circuitSlot=t:e<a&&a<=t?F.circuitSlot=a-1:t<=a&&a<e&&(F.circuitSlot=a+1)),I(),B(`pedal.move`,`${e}->${t}`),V?.movePedal(e,t),K()}var xa=null;function Sa(){let e=F.circuitSlot,t=e==null?void 0:ua(e);if(R(`#circuit-panel`).hidden=!t,!t){Y=null,xa=null,Oa();return}R(`#circuit-title`).textContent=`${t.name} (pedal ${e+1})`,R(`#circuit-based`).textContent=Vi(t),R(`#circuit-based`).hidden=!Vi(t),R(`#pedal-rename`).hidden=!Ve||t.id.startsWith(`my-`),q&&(q.slot!==e||q.pedal!==t.id)&&Oa(),Y=at(t)?ot(t,{onNode:(t,n)=>Ta(e,t,n)}):null,R(`#circuit-view`).replaceChildren(...Y?[Y]:[]),R(`#circuit-view`).hidden=!Y,R(`#circuit-hint`).hidden=!Y,Pa.clear(),xa?.id!==t.id&&(xa={id:t.id,el:Tt(t,t.parent?Na(t.id):void 0)});let n=document.createElement(`div`);n.className=`d-fork`,t.parent||(n.innerHTML=`<button>Fork this pedal</button> <span class="hint">Makes your own copy in this slot to change parts in, and hear each change as you play.</span>`,n.querySelector(`button`).addEventListener(`click`,()=>Ma(e))),R(`#circuit-design`).replaceChildren(n,xa.el),Y&&ja(Y),ka(t,e)}var q=null,Ca=null,wa=null,J=null;function Ta(e,t,n){if(!J)Da(e,t);else if(J.got.push({node:t,at:n}),Y&&ut(Y,t),J.got.length>=J.need){let{got:e,resolve:t}=J;J=null,Y?.classList.remove(`picking`),t(e)}}function Ea(){if(!J)return;let{resolve:e}=J;J=null,Y?.classList.remove(`picking`),e(null)}document.addEventListener(`keydown`,e=>{e.key===`Escape`&&Ea()});function Da(e,t){let n=ua(e);n&&(q={slot:e,pedal:n.id,node:t},V?.setProbe(e,t),Y&&ut(Y,t),ka(n,e))}function Oa(){q&&V?.setProbe(q.slot,null),q=null}function ka(e,t){let n=R(`#circuit-probe`);e.netlist.match(/^\*@pedal\b.*\bdsp=/im)?n.replaceChildren():(n.innerHTML=`
    <div class="probe-head">
      <label>Probe <select class="probe-node"><option value="">off</option>${[...new Set(pt(e.netlist).filter(e=>e.letter!==`k`).flatMap(e=>e.nodes))].filter(e=>e!==`0`).sort((e,t)=>e.localeCompare(t,void 0,{numeric:!0})).map(e=>`<option ${q?.node===e?`selected`:``}>${e}</option>`).join(``)}</select></label>
      <span class="probe-readout hint">${at(e)?`Click a wire on the drawing, or pick a point here.`:`Pick a point in the circuit.`}${V?``:` Power on to see it.`}</span>
    </div>
    <canvas class="probe-scope" width="900" height="180" ${q?``:`hidden`}></canvas>`,Ca=n.querySelector(`canvas`),wa=n.querySelector(`.probe-readout`),n.querySelector(`.probe-node`).addEventListener(`change`,n=>{let r=n.target.value;r?Da(t,r):(Oa(),Y&&ut(Y,null),ka(e,t))}))}function Aa(e,t,n){if(!q||q.slot!==e||q.node!==t||!Ca||n.length===0)return;let r=0,i=1/0,a=-1/0;for(let e of n)r+=e,i=Math.min(i,e),a=Math.max(a,e);let o=r/n.length,s=Math.floor(n.length/2),c=0;for(let e=1;e<n.length-s;e++)if(n[e-1]<o&&n[e]>=o){c=e;break}let l=Ca.getContext(`2d`),{width:u,height:d}=Ca,f=Math.max((a-i)*.1,.005),p=e=>d-(e-(i-f))/(a-i+2*f)*d;l.clearRect(0,0,u,d),l.strokeStyle=`rgba(232, 220, 192, 0.25)`,l.setLineDash([4,6]),l.beginPath(),l.moveTo(0,p(o)),l.lineTo(u,p(o)),l.stroke(),l.setLineDash([]),l.strokeStyle=`#7fe0a8`,l.lineWidth=2,l.beginPath();for(let e=0;e<s;e++){let t=e/(s-1)*u;e===0?l.moveTo(t,p(n[c+e])):l.lineTo(t,p(n[c+e]))}l.stroke();let m=s/(V?.ctx.sampleRate??48e3)*1e3,h=e=>Math.abs(e)>=1?`${e.toFixed(2)} V`:`${(e*1e3).toFixed(1)} mV`;wa&&(wa.textContent=`${t}: DC ${h(o)} · swing ${h(a-i)} peak to peak · ${m.toFixed(0)} ms across`)}function ja(e){let t=e=>xa?.el.querySelectorAll(`tr[data-part]`).forEach(t=>t.classList.toggle(`d-hot`,!!e&&t.dataset.part===e));e.addEventListener(`mouseover`,e=>{let n=e.target.closest(`.sch-part`);t(n?.dataset.name?.toUpperCase()??null)}),e.addEventListener(`mouseleave`,()=>t(null))}function Ma(e){let t=ua(e),n=sa(e);if(!t||!n)return;let r=`my-${Date.now().toString(36)}`;G.push({id:r,parent:t.id,netlist:kt(t,`My ${t.name}`)}),Je(G),F.board[e]={id:r,on:n.on,knobs:{...n.knobs}},(F.pedalKnobs??={})[r]={...n.knobs},F.circuitSlot=e,I(),B(`pedal${e}.fork`,t.id),y(`pedal_forked`,{pedal:t.id.startsWith(`my-`)?`my-pedal`:t.id}),K(),Ia(e)}function Na(e){return{async apply(t){let n=G.find(t=>t.id===e);if(!n)return null;n.netlist=t,Je(G),B(`designer.edit`,e);let r=Ye(n);if(Y&&at(r)&&(Y=ot(r,{onNode:(e,t)=>Ta(F.circuitSlot,e,t)}),R(`#circuit-view`).replaceChildren(Y),ja(Y),ut(Y,q?.node??null)),ka(r,F.circuitSlot),!V)return null;let i=null;for(let n=0;n<4;n++){if(sa(n)?.id!==e)continue;let a=await V.loadPedal(n,t,r.controls.map((e,t)=>da(n,r,t)));V.setPedalEnabled(n,sa(n)?.on??!0),ya(n,a?`Couldn't load: ${a}`:``),i??=a}return i},rename(){K()},pick(e){return Ea(),new Promise(t=>{J={need:e,got:[],resolve:t},Y?.classList.add(`picking`)})},remove(){G=G.filter(t=>t.id!==e),Je(G),F.board=F.board.map(t=>t?.id===e?null:t),F.circuitSlot=null,I(),K(),La()}}}var Y=null,Pa=new Map;function Fa(e,t){if(!Y||e!==F.circuitSlot)return;let n=lt(Y);t.devices.forEach((e,r)=>{let i=n.get(e);if(!i)return;let a=Math.max(ct(i,t.values[r]),(Pa.get(e)??0)*.72);Pa.set(e,a),st(Y,e,a)})}async function Ia(e){if(!V)return;let t=ua(e);if(!t){V.unloadPedal(e),ya(e,``);return}ya(e,`Solving the circuit…`);let n=await V.loadPedal(e,t.netlist,t.controls.map((n,r)=>da(e,t,r)));V.setPedalEnabled(e,sa(e)?.on??!0),ya(e,n?`Couldn't load: ${n}`:``)}async function La(){await Promise.all(Array.from({length:4},(e,t)=>Ia(t)))}K(),$r.addEventListener(`change`,async()=>{w?F.bufferFrames=Number($r.value):F.buffer=$r.value===`low`?`low`:`standard`,I(),await Ra()});async function Ra(){if(!V)return;let e=Ha,t=!V.hasInput;await ji(),await Oi(t),e&&await qa(e)}w&&(ge.devicesChanged=()=>void gi(),ge.restart=()=>void Ra(),ge.stopped=e=>void ji().then(()=>H(e,`error`)));function za(e){F.gateOn=e,I(),B(`gate.on`,e),V?.setParam(x.gateOn,+!!e)}var Ba=Ht({outputDeviceId:()=>F.outputDeviceId||void 0});R(`#tabs-slot`).replaceWith(Ba.el);var Va=R(`#tabs-btn`);Va.setAttribute(`aria-pressed`,String(Ba.isOpen())),Va.addEventListener(`click`,()=>{Va.setAttribute(`aria-pressed`,String(Ba.toggle())),B(`tabs.open`,Ba.isOpen()),Ba.isOpen()&&y(`tabs_opened`),Qo()});var Ha=null,Ua=new Map,Wa=R(`#demo-btn`),X=document.createElement(`section`);X.className=`demo`,X.hidden=!0,X.setAttribute(`aria-label`,`Demo guitar`),X.innerHTML=`
  <span class="demo-title">Demo guitar</span>
  <div class="demo-kinds">
    ${Object.keys(Bn).map(e=>`<button data-kind="${e}" aria-pressed="false">▶ ${Bn[e]}</button>`).join(``)}
    <button class="demo-stop" disabled>■ Stop</button>
  </div>
  <p class="hint">A dry guitar part, looped through the rig in place of your input: try the amps, pedals and
    presets with no guitar plugged in. It doesn't need the microphone.</p>`,R(`#demo-slot`).replaceWith(X);var Ga=X.querySelector(`.demo-stop`);function Ka(){X.querySelectorAll(`[data-kind]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.kind===Ha))),Ga.disabled=!Ha,Wa.setAttribute(`aria-pressed`,String(!X.hidden||Ha!==null))}async function qa(e){if(V||await Oi(!0),!V)return;let t=`${e}@${V.ctx.sampleRate}`;Ua.has(t)||Ua.set(t,lr(e,V.ctx.sampleRate)),V.playSample(Ua.get(t)),Ha=e,Ka(),Ei(),y(`demo_played`,{kind:e,with_input:V.hasInput})}async function Ja(){if(V&&Ha){if(!V.hasInput)return ji();V.playSample(null),Ha=null,Ka(),Ei()}}X.querySelectorAll(`[data-kind]`).forEach(e=>e.addEventListener(`click`,()=>void qa(e.dataset.kind))),Ga.addEventListener(`click`,()=>void Ja()),Wa.addEventListener(`click`,()=>{X.hidden=!X.hidden,Ka()});var Ya=!1,Z=R(`#tuner-btn`),Xa=new zn({input:()=>V?.startTuner()??null,sampleRate:()=>V?.ctx.sampleRate??48e3,mute:e=>{Ya=e,fi(`master`)}});R(`#tuner-slot`).append(Xa.el),Z.addEventListener(`click`,()=>{Xa.isOpen?Xa.close():(Xa.open(),y(`tuner_opened`)),Z.setAttribute(`aria-pressed`,String(Xa.isOpen))}),Xa.el.addEventListener(`close`,()=>{V?.stopTuner(),Z.setAttribute(`aria-pressed`,`false`)});var Za=R(`#preset`),Qa=R(`#preset-name`),$a=R(`#preset-save`),eo=R(`#preset-delete`),Q=Or(),to=e=>e?.startsWith(`factory:`)?Er[Number(e.slice(8))]:e?.startsWith(`user:`)?Q.find(t=>t.id===e.slice(5)):void 0,no=()=>{let e=to(F.preset);return e?F.preset.startsWith(`factory:`)?`factory:${e.name}`:F.preset:void 0},ro=()=>F.presetTrims?.[no()??``]??0;Hr=()=>{let e=no(),t=to(F.preset);if(!e||!t)return;let n=Math.round((L.presetLevel.value-(t.level??0))*10)/10;n?(F.presetTrims??={})[e]=n:delete F.presetTrims?.[e]};function io(e){let t=k.find(t=>t.id===e.amp)??k[0],n=e=>Math.round(e*1e3)/1e3,r=(e,t)=>Object.fromEntries(e.map(e=>[e.name,n(t[e.name]??e.defaultValue)])),i=Array.from({length:4},(t,n)=>{let i=e.pedals[n],a=i&&la(i.id);return i&&a?{id:i.id,on:i.on,knobs:r(a.controls,i.knobs)}:null}),a=Object.fromEntries(wr.map(t=>{let n=e.fx[t.id];return[t.id,{on:!!n?.on,values:r(t.controls,n?.values??{})}]})),o=e.cab===`amp`?qi(t):e.cab;return JSON.stringify({amp:t.id,ampKnobs:r(t.controls,e.ampKnobs),pedals:i,cab:o,fx:a,gate:{on:e.gate.on,db:n(e.gate.db)},level:n(e.level??0)})}function ao(e){let t=zi();return{name:e,amp:t.id,ampKnobs:Object.fromEntries(t.controls.map((e,n)=>[e.name,Bi(t,n)])),pedals:F.board.map(e=>e?{id:e.id,on:e.on,knobs:{...e.knobs}}:null),cab:F.cab,fx:structuredClone(F.fx??{}),gate:{on:F.gateOn,db:L.gateDb.value},level:L.presetLevel.value}}function oo(){let e=new Map;Er.forEach((t,n)=>{let r=k.find(e=>e.id===t.amp);if(r&&!Ri(r)&&F.preset!==`factory:${n}`)return;let i=w&&t.artist||(t.group??`Factory`);e.has(i)||e.set(i,Object.assign(document.createElement(`optgroup`),{label:i})),e.get(i).append(new Option(t.group?t.name.replace(`${t.group}: `,``):t.name,`factory:${n}`))});let t=document.createElement(`optgroup`);t.label=`Yours`;for(let e of Q)t.append(new Option(e.name,`user:${e.id}`));Za.replaceChildren(new Option(`— Pick a preset —`,``),...e.values(),...Q.length?[t]:[]),Za.value=to(F.preset)?F.preset:``;let n=to(F.preset);Qa.value=n?.name??``;let r=R(`#preset-notes`);r.textContent=n?.notes??``,r.hidden=!n?.notes;let i=!!F.preset?.startsWith(`user:`);$a.textContent=i?`Save`:`Save as mine`,$a.title=i?`Save your changes to this preset`:`Save the rig as one of your presets`,eo.hidden=!i,co()}function so(){let e=to(F.preset);return!!e&&io({...e,level:(e.level??0)+ro()})!==io(ao(e.name))}function co(){let e=so();R(`#preset-edited`).hidden=!e,R(`#preset-ab`).hidden=!e&&!$}async function lo(e){let t=k.find(t=>t.id===e.amp)??k[0];F.amp=t.id,Fi.value=t.id,(F.ampKnobs??={})[t.id]={...e.ampKnobs},F.board=Array.from({length:4},(t,n)=>{let r=e.pedals[n];return r&&la(r.id)?{id:r.id,on:r.on,knobs:{...r.knobs}}:null}),F.circuitSlot!==null&&F.circuitSlot!==void 0&&!F.board[F.circuitSlot]&&(F.circuitSlot=null);let n=e.cab===`amp`?qi(t):e.cab;F.cab=[...z.options].some(e=>e.value===n)?n:qi(t),z.value=F.cab,F.fx=structuredClone(e.fx),F.gateOn=e.gate.on,L.gateDb.set(e.gate.db,!1),F.knobs.gateDb=L.gateDb.value,L.presetLevel.set((e.level??0)+(e===to(F.preset)?ro():0),!1),F.presetLevel=L.presetLevel.value,I(),B(`preset`,e.name),Ui(),K(),Yi(),V&&(pi(),ia(),await Promise.all([Ki(),La(),hi()]))}Za.addEventListener(`change`,async()=>{$=null,yo(),ho(),F.preset=Za.value||void 0;let e=to(F.preset);oo(),e&&await lo(e),e&&y(`preset_selected`,{preset:F.preset.startsWith(`user:`)?`user`:e.name,group:e.group??null}),co()});var uo=e=>e.group?e.name.replace(`${e.group}: `,``):e.name,fo=R(`#preset-saving`),po=()=>F.preset?.startsWith(`user:`)?Q.find(e=>`user:${e.id}`===F.preset):void 0;function mo(e){let t=po();if(t)Object.assign(t,ao(e)),delete F.presetTrims?.[F.preset];else{let t=Date.now().toString(36);Q.push({...ao(e),id:t}),F.preset=`user:${t}`}$=null,y(`preset_saved`,{amp:F.amp}),kr(Q),I(),oo()}function ho(){fo.hidden=!0,$a.hidden=!1}$a.addEventListener(`click`,()=>{let e=po();if(e){mo(e.name);return}let t=to(F.preset);Qa.value=t?`My ${uo(t)}`:`My tone ${Q.length+1}`,fo.hidden=!1,$a.hidden=!0,Qa.focus(),Qa.select()}),R(`#preset-save-ok`).addEventListener(`click`,()=>{mo(Qa.value.trim()||`My tone ${Q.length+1}`),ho()}),R(`#preset-save-cancel`).addEventListener(`click`,ho),Qa.addEventListener(`keydown`,e=>{e.key===`Enter`?R(`#preset-save-ok`).click():e.key===`Escape`&&ho()});function go(e){let t=[...Za.options].filter(e=>e.value);if(!t.length)return;let n=t.findIndex(e=>e.value===Za.value);Za.value=t[n<0?e>0?0:t.length-1:(n+e+t.length)%t.length].value,Za.dispatchEvent(new Event(`change`))}R(`#preset-prev`).addEventListener(`click`,()=>go(-1)),R(`#preset-next`).addEventListener(`click`,()=>go(1));var $=null,_o=!1,vo=R(`#preset-ab`);function yo(){vo.textContent=$?$.showing===`A`?`Hearing A (saved)`:`Hearing B (your edit)`:`A / B`,vo.classList.toggle(`active`,!!$)}vo.addEventListener(`click`,async()=>{let e=to(F.preset);if(e){$||={edit:ao(e.name),showing:`B`},$.showing=$.showing===`A`?`B`:`A`,_o=!0;try{await lo($.showing===`A`?e:$.edit)}finally{_o=!1}yo(),co()}});var bo=0;eo.addEventListener(`click`,()=>{F.preset?.startsWith(`user:`)&&(bo?(clearTimeout(bo),bo=0,eo.textContent=`Delete`,Q=Q.filter(e=>`user:${e.id}`!==F.preset),F.preset=void 0,kr(Q),I(),oo()):(eo.textContent=`Really delete?`,bo=window.setTimeout(()=>{bo=0,eo.textContent=`Delete`},3e3)))}),R(`#preset-export`).addEventListener(`click`,()=>{Ot(`phreakguitar-presets.json`,JSON.stringify(Q,null,2),`application/json`)});var xo=R(`#preset-file`);R(`#preset-import`).addEventListener(`click`,async()=>{w?await So(await he(`Import presets`,`.json`).catch(Ni)):xo.click()}),xo.addEventListener(`change`,()=>{let e=xo.files?.[0];xo.value=``,So(e)});async function So(e){if(e)try{let t=JSON.parse(await e.text()),n=(Array.isArray(t)?t:[]).filter(Ar),r=new Set(Q.map(e=>e.id));for(let e of n)Q.push(r.has(e.id)?{...e,id:`${e.id}-${Date.now().toString(36)}`}:e);kr(Q),oo(),R(`#preset-note`).textContent=`Imported ${n.length} preset${n.length===1?``:`s`}.`}catch{R(`#preset-note`).textContent=`That file isn't a PhreakGuitar preset file.`}}Rr=()=>{co(),Xo()},oo();var Co=-60,wo=-90,To=24,Eo=e=>e>0?20*Math.log10(e):-1/0,Do={};function Oo(e,t){let n=performance.now(),r=Do[e]??{db:-1/0,at:n},i=r.db-(n-r.at)/1e3*To;return Do[e]={db:Math.max(t,i),at:n},Do[e].db}function ko(e,t){let n=Oo(e,Eo(t)),r=Math.max(0,Math.min(1,(n-Co)/60));R(`#${e} .meter-fill`).style.transform=`scaleX(${r})`,R(`#${e} .meter-readout`).textContent=n>wo?`${n.toFixed(1)} dB`:`–∞`,R(`#${e}`).classList.toggle(`hot`,n>-3)}function Ao(e){oa.textContent=e.pedalFaults>0||e.pedalNewtonFailures>0?`Solver: ${e.pedalNewtonFailures} slow samples, ${e.pedalFaults} resets`:``,ko(`meter-in`,e.inputPeak),ko(`meter-out`,e.outputPeak);let t=Math.max(0,Oo(`meter-limit-gr`,-Eo(e.limiterGain)));R(`#meter-limit .meter-fill`).style.transform=`scaleX(${Math.min(1,t/12)})`,R(`#meter-limit .meter-readout`).textContent=t>.05?`−${t.toFixed(1)} dB`:`0 dB`,R(`#meter-limit`).classList.toggle(`active`,t>.05),R(`#limit-led`).classList.toggle(`on`,t>.05);let n=Do[`meter-out`]?.db??-1/0,r=Math.max(0,Math.min(1,(n-Co)/60));for(let e of Jo)e.level(r,n>-3)}var jo=e=>`${e.toFixed(1)} ms`,Mo=25;function No(e){let t=R(`#output-slow`),n=e>Mo;if(n){let n=`This output adds ${Math.round(e)} ms of delay. Choose your audio interface itself here, not the system default, Bluetooth, or a virtual device such as an equaliser app.`;t.textContent!==n&&(t.textContent=n)}t.hidden=!n}function Po(){if(No(V?V.latency().outputMs:0),!V){R(`#lat-estimate`).textContent=`—`,R(`#lat-breakdown`).textContent=`Power on to see the signal path latency.`,R(`#dropouts`).textContent=`—`;return}let e=V.latency(),t=e.baseMs+e.outputMs+(e.inputMs??0)+e.engineMs;R(`#lat-estimate`).textContent=jo(t),R(`#lat-breakdown`).textContent=`buffer ${jo(e.baseMs)} + output ${jo(e.outputMs)} + input ${e.inputMs===null?`n/a`:jo(e.inputMs)} + amp ${jo(e.engineMs)}`;let n=V.glitchStats(),r=Math.floor(n.runningSeconds/60),i=Math.floor(n.runningSeconds%60);R(`#dropouts`).textContent=`${n.dropouts} in ${r}:${String(i).padStart(2,`0`)}`,R(`#dropouts`).dataset.bad=String(n.dropouts>0)}setInterval(Po,500),Po(),R(`#dropouts-reset`).addEventListener(`click`,()=>{V?.resetGlitchStats(),Po()}),Qr.addEventListener(`click`,async()=>{if(!V)return;Qr.disabled=!0;let e=R(`#lat-measured`);e.textContent=`Measuring…`;try{let t=await V.measureLoopback(),n=t+V.latency().engineMs;e.textContent=`${jo(n)} round trip`,e.dataset.ok=String(n<=12),R(`#lat-measured-note`).textContent=`device ${jo(t)} + amp ${jo(V.latency().engineMs)} · target ≤ 12 ms`}catch(t){e.textContent=`Failed`,delete e.dataset.ok,R(`#lat-measured-note`).textContent=Mi(t)}finally{Qr.disabled=!1}}),w||navigator.mediaDevices?.addEventListener(`devicechange`,()=>void gi()),gi();function Fo(e,t){let n=new DataView(new ArrayBuffer(44)),r=(e,t)=>[...t].forEach((t,r)=>n.setUint8(e+r,t.charCodeAt(0)));return r(0,`RIFF`),n.setUint32(4,36+e.byteLength,!0),r(8,`WAVE`),r(12,`fmt `),n.setUint32(16,16,!0),n.setUint16(20,3,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*4,!0),n.setUint16(32,4,!0),n.setUint16(34,32,!0),r(36,`data`),n.setUint32(40,e.byteLength,!0),new Blob([n,new Float32Array(e)])}async function Io(){if(!V)throw Error(`power on first`);let e=await V.capture(),t=new Date().toISOString().replace(/[:.]/g,`-`).slice(0,19),n={capturedAt:new Date().toISOString(),sampleRate:e.sampleRate,seconds:e.dry.length/e.sampleRate,events:di.filter(e=>e.t>=0).map(t=>({...t,t:+(t.t-e.endTime).toFixed(3)})).filter(t=>t.t>-e.dry.length/e.sampleRate),settings:F,pedals:F.board.map(e=>e?`${e.id}${e.on?``:` (bypassed)`}`:null),latency:V.latency(),dropouts:V.glitchStats(),pedalStatus:[...fa,oa.textContent]},r=(e,t)=>fetch(`/__capture?file=${e}`,{method:`POST`,body:t}).then(e=>{if(!e.ok)throw Error(`save failed (${e.status})`)});return await r(`${t}-dry.wav`,Fo(e.dry,e.sampleRate)),await r(`${t}-wet.wav`,Fo(e.wet,e.sampleRate)),await r(`${t}-meta.json`,new Blob([JSON.stringify(n,null,2)])),t}R(`#send-capture`).addEventListener(`click`,async()=>{let e=R(`#capture-status`);e.textContent=`Saving…`;try{e.textContent=`Saved as captures/${await Io()}-*. Tell Claude what you heard and roughly when.`}catch(t){e.textContent=Mi(t)}});var Lo=R(`#settings`),Ro=R(`#drawer-scrim`),zo=R(`#settings-btn`);function Bo(e){Lo.hidden=!e,Ro.hidden=!e,zo.setAttribute(`aria-expanded`,String(e))}zo.addEventListener(`click`,()=>Bo(!!Lo.hidden)),R(`#settings-close`).addEventListener(`click`,()=>Bo(!1)),Ro.addEventListener(`click`,()=>Bo(!1));var Vo={eq7:`E`,delay:`D`,reverb:`R`};function Ho(){let e=[{id:`gate`,label:`Gate`,on:F.gateOn,key:`G`},{id:`comp`,label:Cr.name,on:W(Cr).on,key:`C`}];for(let t=0;t<4;t++){let n=ua(t),r=sa(t);n&&r&&e.push({id:`slot${t}`,label:n.name,on:r.on,key:String(t+1)})}for(let t of Sr)e.push({id:t.id,label:t.name,on:W(t).on,key:Vo[t.id]??``});if(F.looperOn){let t=Xi?.state??`empty`;e.push({id:`looper`,label:`Looper · ${Kt[t]}`,on:t===`recording`||t===`playing`||t===`overdubbing`,key:`L`})}return e}function Uo(e){if(e===`looper`)ea(0);else if(e===`gate`)za(!F.gateOn),K();else if(e===`comp`||Sr.some(t=>t.id===e)){let t=e===`comp`?Cr:Sr.find(t=>t.id===e),n=W(t);n.on=!n.on,I(),V?.setFxEnabled(t.index,n.on,t.stage),B(`fx.${t.id}.on`,n.on),e===`comp`?K():Yi()}else if(e.startsWith(`slot`)){let t=Number(e.slice(4)),n=sa(t);if(!n)return;n.on=!n.on,I(),V?.setPedalEnabled(t,n.on),B(`pedal${t}.on`,n.on),K()}}var Wo=e=>({preset:()=>{let e=to(F.preset);return{name:e?uo(e):`No preset`,notes:e?.notes,edited:so()}},items:Ho,toggle:Uo,prev:()=>go(-1),next:()=>go(1),tuner:()=>{Z.disabled||Z.click()},master:{spec:Vr.master,get:()=>L.master.value,set:e=>L.master.set(e)},close:e}),Go=R(`#stage`),Ko=Wt(Wo(()=>Zo(!1)),`full`),qo=Wt(Wo(),`mini`);Go.append(Ko.el),R(`#mini-slot`).append(qo.el);var Jo=[Ko,qo],Yo=!1;function Xo(){Yo||(Yo=!0,requestAnimationFrame(()=>{Yo=!1,Go.hidden||Ko.refresh(),R(`#mini-slot`).hidden||qo.refresh()}))}function Zo(e){Go.hidden=!e,document.body.classList.toggle(`staging`,e),R(`#stage-btn`).setAttribute(`aria-pressed`,String(e)),e&&(Ko.refresh(),y(`stage_opened`))}R(`#stage-btn`).addEventListener(`click`,()=>Zo(!!Go.hidden));function Qo(){let e=Ba.isOpen()&&innerWidth>=1200;R(`#practice`).classList.toggle(`side`,e),R(`#mini-slot`).hidden=!e,e&&qo.refresh()}addEventListener(`resize`,Qo),Qo(),document.addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target;if(e.key===`Escape`){Go.hidden?Lo.hidden||Bo(!1):Zo(!1);return}if(t.closest(`input, select, textarea, [contenteditable="true"], .knob`))return;let n=e.key.toLowerCase();if(e.key===`ArrowLeft`||e.key===`ArrowRight`)e.preventDefault(),go(e.key===`ArrowLeft`?-1:1);else if(/^[1-4]$/.test(n))Uo(`slot${Number(n)-1}`);else if(n===`g`)Uo(`gate`);else if(n===`c`)Uo(`comp`);else if(n===`e`)Uo(`eq7`);else if(n===`d`)Uo(`delay`);else if(n===`r`)Uo(`reverb`);else if(n===`t`)Z.disabled||Z.click();else if(n===`s`)Zo(!!Go.hidden);else if(n===`l`)ea(0);else if(n===`k`)ea(1);else if(n===`u`)ea(2);else return;Xo()}),R(`#capture-sec`).hidden=!0;function $o(){let e=document.createElement(`section`);e.className=`card welcome`,e.setAttribute(`aria-label`,`Welcome`),e.innerHTML=`
    <h2>Welcome to PhreakGuitar</h2>
    <p>A guitar rig ${w?`on your computer`:`in your browser`}: amps and pedals simulated as real circuits.</p>
    <ul>
      <li><b>Use an audio interface, and headphones or speakers.</b> A laptop's built-in microphone
        with its speakers will howl with feedback.</li>
      <li>Press <b>Choose my interface</b> below (it's also in <b>⚙ Settings</b>): ${w?``:`allow the microphone so your browser
        can list your interface, `}pick its input, channel and output, then flip the <b>power switch</b> at the top right.</li>
      <li>Master starts at −12 dB. Turn it up slowly. Your audio stays on this computer.</li>
    </ul>
    <div class="welcome-actions">
      <button class="welcome-devices">Choose my interface</button>
      <button class="welcome-demo">No guitar handy? Hear a demo</button>
      <button class="link welcome-ok">Got it</button>
    </div>`,Ci&&e.querySelector(`ul`).insertAdjacentHTML(`afterbegin`,`<li class="welcome-phone"><b>On a phone?</b> Have a look around the amps, pedals and presets. To play, you'll want a
      computer (or a phone with an audio interface that plugs into it) and headphones.</li>`);let t=()=>{F.welcomed=!0,I(),e.remove()};e.querySelector(`.welcome-ok`).addEventListener(`click`,()=>{t(),y(`welcome_done`,{choice:`ok`})}),e.querySelector(`.welcome-devices`).addEventListener(`click`,()=>{t(),y(`welcome_done`,{choice:`devices`}),Bo(!0),vi.hidden||bi()}),e.querySelector(`.welcome-demo`).addEventListener(`click`,()=>{t(),y(`welcome_done`,{choice:`demo`}),X.hidden=!1,qa(`rhythm`)}),R(`main`).prepend(e)}!w&&(!(`AudioWorkletNode`in window)||!navigator.mediaDevices?.getUserMedia||typeof WebAssembly>`u`)?(H(`This browser can't run the rig (it needs AudioWorklet, WebAssembly and microphone access). Try Chrome or Edge.`,`error`),Wr.disabled=!0,y(`unsupported_browser`)):Lr&&!F.welcomed&&$o(),On(R(`main`),aa,R(`#amp-face`),R(`#fx-boards`)),F.powered&&!new URLSearchParams(location.search).has(`nopower`)&&Oi();