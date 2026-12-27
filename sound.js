/* All sound is made in the browser: babble voices, effects and three short tunes. */
const Snd=(()=>{
let ac,out,mus,mode='',timer,step=0,next=0,muted=false; try{muted=localStorage.getItem('ld-mute')==='1'}catch(e){}
const now=()=>ac.currentTime, hz=n=>440*2**((n-69)/12);
function tone(type,f,t,d,v,to,f2){ const o=ac.createOscillator(),g=ac.createGain(); o.type=type;o.frequency.setValueAtTime(f,t); if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d); g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g);g.connect(to||out);o.start(t);o.stop(t+d+.03); }
let nb; function noise(t,d,v,f,q=1,to,type='bandpass'){ if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1} const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(to||out);s.start(t,Math.random()*.5);s.stop(t+d+.05); }
// tunes: bass and melody, one entry per eighth note (0 = rest)
const T={
 look:{bpm:104,b:[45,0,52,0,48,0,52,0,41,0,48,0,45,0,48,0,43,0,50,0,47,0,50,0,40,0,47,0,44,0,47,0],m:[0,0,69,72,0,71,69,0,0,65,69,0,72,0,71,0,0,0,67,71,0,69,67,0,64,0,68,0,71,0,0,0],w:'triangle',hat:1},
 tense:{bpm:138,b:[38,38,0,38,41,0,38,0,38,38,0,38,43,0,41,0,34,34,0,34,38,0,34,0,33,33,0,33,37,0,40,0],m:[62,0,65,0,69,0,68,69,0,0,70,69,65,0,62,0,58,0,62,0,65,0,64,65,0,0,64,0,61,0,57,0],w:'square',hat:2},
 night:{bpm:88,b:[38,0,0,45,0,0,41,0,36,0,0,43,0,0,40,0,34,0,0,41,0,0,38,0,33,0,0,40,0,0,37,0],m:[0,0,62,0,65,0,0,64,0,0,60,0,64,0,0,62,0,0,58,0,62,0,0,60,0,0,57,0,61,0,64,0],w:'triangle',hat:0},
 final:{bpm:152,b:[45,45,0,45,48,0,45,0,43,43,0,43,47,0,43,0,41,41,0,41,45,0,41,0,40,40,0,40,44,0,47,0],m:[69,0,72,0,76,0,74,72,71,0,74,0,79,0,76,74,72,0,69,0,77,0,76,72,71,0,68,0,76,0,80,0],w:'square',hat:2},
 happy:{bpm:120,b:[48,0,55,0,52,0,55,0,53,0,57,0,55,0,59,0,48,0,55,0,57,0,52,0,53,0,55,0,48,0,55,0],m:[72,0,76,79,0,76,72,0,77,0,76,74,0,71,74,0,72,0,76,79,0,84,81,0,77,79,76,74,72,0,0,0],w:'triangle',hat:1}};
function tick(){ if(!ac||!mode)return; const q=T[mode],L=60/q.bpm/2; while(next<now()+.25){ const i=step%32,b=q.b[i],m=q.m[i]; if(b)tone('triangle',hz(b),next,L*1.7,.5,mus); if(m){tone(q.w,hz(m),next,L*1.9,q.w=='square'?.09:.26,mus);} if(q.hat==2||i%2)noise(next,.04,.07,7000,1,mus); if(q.hat==2&&i%4==0)tone('sine',120,next,.12,.6,mus,45); step++; next+=L; } }
const S={get muted(){return muted},
 start(){ if(!ac){try{ac=new(window.AudioContext||webkitAudioContext)()}catch(e){return} out=ac.createGain();out.gain.value=muted?0:.8;const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination);mus=ac.createGain();mus.gain.value=.22;mus.connect(out);next=now()+.1;timer=setInterval(tick,90);} if(ac.state==='suspended')ac.resume(); },
 toggle(){ muted=!muted; try{localStorage.setItem('ld-mute',muted?'1':'0')}catch(e){} if(out)out.gain.setTargetAtTime(muted?0:.8,now(),.03); return muted },
 tune(m){ if(m===mode)return; mode=m; step=0; if(ac)next=now()+.15; }};
const V={hana:420,riku:300,mori:350,goto:150,ban:170,umi:360,oka:175,leo:205,ana:320,ben:195,sumi:270,phantom:235,phantom2:250,akari:330,kai:250,mei:390,ken:215,sora:285,kagi:560};
const fx={
 snap(){const t=now(); noise(t,.045,.4,3200); noise(t+.09,.07,.25,1700); tone('triangle',1200,t+.14,.085,.09)},
 babble(w){ const f=(V[w]||300)*(.88+Math.random()*.3); tone(w==='kagi'?'triangle':'square',f,now(),.055,w==='kagi'?.09:.045,0,f*(.9+Math.random()*.25)); },
 tap(){tone('triangle',560,now(),.07,.16,0,760)}, page(){noise(now(),.14,.25,2600,.7);noise(now()+.08,.1,.15,3800,.8)},
 clue(){[659,880,1109,1319].forEach((f,i)=>tone('triangle',f,now()+i*.08,.35,.17))}, stamp(){tone('sine',160,now(),.2,.9,0,50);noise(now(),.06,.4,1500)},
 no(){tone('triangle',330,now(),.15,.2,0,262);tone('triangle',247,now()+.14,.25,.2,0,196)}, silly(){tone('sine',300,now(),.4,.2,0,900);tone('sine',500,now()+.2,.3,.12,0,200)},
 hurt(){tone('sawtooth',220,now(),.35,.18,0,70);noise(now(),.2,.35,700)}, uhoh(){tone('square',392,now(),.16,.08);tone('square',277,now()+.2,.4,.08,0,247)},
 slam(){const t=now();tone('sine',140,t,.5,1,0,34);noise(t,.35,.8,1200,.5);tone('sawtooth',98,t,.7,.2,0,92);[392,466,587,784].forEach(f=>tone('sawtooth',f,t+.03,.6,.055))},
 note(k){const f={C:523,D:587,E:659,F:698,G:784,A:880}[k];tone('triangle',f,now(),.7,.4);tone('sine',f*2,now(),.4,.08)}, lift(){tone('triangle',420,now(),.07,.14,0,620)}, step(){noise(now(),.07,.25,700);noise(now()+.16,.07,.2,600)}, pip(){tone('square',900,now(),.12,.07,0,1300);tone('square',1000,now()+.16,.14,.07,0,1500)},
 win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone('triangle',f,now()+[0,.12,.24,.36,.54,.66][i],.4,.2))}, star(i){tone('triangle',[784,988,1319][i],now(),.4,.2);tone('sine',[1568,1976,2637][i],now(),.3,.06)} };
for(const k in fx) S[k]=(...a)=>{ if(ac) fx[k](...a) };
return S; })();
