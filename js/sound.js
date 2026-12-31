/* Звуки собираются на лету, аудиофайлов для них нет */
const Snd={on:false,ac:null,out:null,
 make(){if(this.ac)return;this.ac=new (window.AudioContext||window.webkitAudioContext)();this.out=this.ac.createGain();this.out.gain.value=.5;const c=this.ac.createDynamicsCompressor();this.out.connect(c);c.connect(this.ac.destination)},
 // айфон пускает звук только из касания, поэтому первое касание тихо готовит его заранее
 prime(){if(this.ac)return;this.make();const s=this.ac.createBufferSource();s.buffer=this.ac.createBuffer(1,1,22050);s.connect(this.ac.destination);s.start();this.ac.resume();setTimeout(()=>this.on||this.ac.suspend(),250)},
 set(v){this.on=v;try{if(navigator.audioSession)navigator.audioSession.type=v?'playback':'auto'}catch(e){}if(v){this.make();this.ac.resume()}else if(this.ac)this.ac.suspend()},
 // нота: частота, когда, сколько, форма волны, громкость, куда съезжает частота
 n(f,at=0,len=.12,type='square',v=.16,to){if(!this.on)return;const a=this.ac,t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g);g.connect(this.out);o.start(t);o.stop(t+len+.02)},
 noise(at=0,len=.2,v=.2,f=1200,q=.8,type='bandpass',to){if(!this.on)return;const a=this.ac,t=a.currentTime+at,b=a.createBuffer(1,Math.max(1,a.sampleRate*len|0),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type=type;fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+len);fl.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(fl);fl.connect(g);g.connect(this.out);s.start(t)},
 click(){this.n(1800,0,.03,'square',.08)},
 open(){this.n(520,0,.06,'square',.09);this.n(780,.05,.08,'square',.09)},
 close(){this.n(700,0,.05,'square',.08);this.n(430,.05,.08,'square',.08)},
 err(){[196,247,294,370].forEach(f=>this.n(f,0,.55,'triangle',.2));this.n(98,0,.4,'sawtooth',.08)},
 ding(){this.n(1175,0,.5,'sine',.25);this.n(1568,.08,.6,'sine',.18)},
 tada(){[[392,0],[523,.12],[659,.24],[784,.36],[1047,.5]].forEach(([f,t])=>{this.n(f,t,.5,'triangle',.22);this.n(f*2,t,.4,'sine',.07)})},
 hello(){[[311,0],[466,.18],[622,.36],[784,.54],[932,.9]].forEach(([f,t])=>{this.n(f,t,1.5,'sine',.2);this.n(f*1.5,t+.03,1.2,'triangle',.06)})},
 whoosh(){this.noise(0,.5,.22,400,.9,'bandpass',3200)},
 thud(){this.n(120,0,.35,'sine',.6,38);this.noise(0,.12,.3,300,.6,'lowpass')},
 splash(){this.noise(0,.4,.26,2400,.6,'bandpass',500)},
 pop(){this.n(300,0,.09,'sine',.3,900)},
 tick(){this.n(2400,0,.018,'square',.06)},
 sad(){[[392,0],[370,.32],[349,.64],[311,.96]].forEach(([f,t],i)=>this.n(f,t,i==3?1.1:.3,'sawtooth',.1,i==3?294:undefined))},
 gulp(){this.n(220,0,.16,'sine',.35,110);this.n(180,.2,.16,'sine',.35,90)},
 cam(){this.noise(0,.05,.35,5000,1,'highpass');this.noise(.11,.07,.25,2600,1)},
 modem(){this.n(425,0,.6,'sine',.12);'67672026'.split('').forEach((d,i)=>{this.n(697+d*28,.7+i*.13,.09,'sine',.12);this.n(1209+d*34,.7+i*.13,.09,'sine',.12)});this.n(2100,1.95,.5,'sine',.1);for(let i=0;i<9;i++)this.n(500+Math.random()*2200,2.5+i*.09,.09,i%2?'sawtooth':'square',.05);this.noise(3.3,1.1,.12,1800,.5)},
 busy(){for(let i=0;i<4;i++)this.n(425,i*.5,.25,'sine',.16)},
 // рифф сочинён для сайта: три аккорда и барабаны
 riff(){const q=.21,b=[[0,82],[2,82],[3,98],[4,82],[6,110],[7,98],[8,82],[10,82],[11,123],[12,110],[14,98],[15,87]];b.forEach(([s,f])=>[1,1.5,2].forEach((m,i)=>this.n(f*m,s*q,q*1.1,'sawtooth',[.13,.09,.06][i])));for(let s=0;s<16;s++){if(s%4==0||s==10)this.n(150,s*q,.16,'sine',.6,40);if(s%8==4)this.noise(s*q,.18,.35,1800,.7);if(s%2==0)this.noise(s*q,.04,.12,8000,1,'highpass')}return 16*q}
};

/* Фоновая музыка: кусок поднимается из тишины, уходит в ноль и начинается заново.
   Громкость ведёт WebAudio: у обычного плеера на айфоне её не поменять. o: up, down — секунды подъёма и спада, gap — пауза, v — громкость */
const Music={now:null,buf:{},
 async load(u){if(this.buf[u])return this.buf[u];try{const s=A(u);let d;if(s.startsWith('data:'))d=Uint8Array.from(atob(s.split(',')[1]),c=>c.charCodeAt(0)).buffer;else{const r=await fetch(s);if(!r.ok)return null;d=await r.arrayBuffer()}return this.buf[u]=await Snd.ac.decodeAudioData(d)}catch(e){return null}},
 async play(u,o={}){if(!Snd.ac)return;this.stop(0);const m=this.now={};const b=await this.load(u);if(!b||this.now!==m)return;const{up=3.2,down=3.6,gap=.8,v=1}=o,a=Snd.ac,D=b.duration,g=m.g=a.createGain(),N=64,rise=new Float32Array(N),fall=new Float32Array(N);for(let i=0;i<N;i++){const k=i/(N-1);rise[i]=v*k**1.7;fall[i]=v*(1-k)**1.7}g.gain.value=0;g.connect(Snd.out);
  const turn=()=>{if(this.now!==m)return;const s=m.s=a.createBufferSource();s.buffer=b;s.connect(g);const t=m.t=a.currentTime+.06,c=g.gain;c.cancelScheduledValues(0);c.setValueAtTime(0,t-.03);c.setValueCurveAtTime(rise,t,up);c.setValueAtTime(v,t+up+.001);c.setValueCurveAtTime(fall,t+D-down,down-.02);s.start(t);s.stop(t+D);s.onended=()=>setTimeout(turn,gap*1000)};turn()},
 time(){return this.now&&this.now.t!=null&&Snd.ac?Snd.ac.currentTime-this.now.t:-1},
 stop(f=.5){const m=this.now;this.now=null;if(!m||!m.g)return;const c=m.g.gain,t=Snd.ac.currentTime,x=c.value;c.cancelScheduledValues(0);c.setValueAtTime(x,t);c.linearRampToValueAtTime(0,t+f);if(m.s){m.s.onended=null;try{m.s.stop(t+f+.02)}catch(e){}}}};
['pointerdown','touchend','keydown'].forEach(n=>addEventListener(n,()=>{if(!Snd.ac)Snd.prime();else if(Snd.on&&Snd.ac.state!=='running')Snd.ac.resume()},true));
document.addEventListener('visibilitychange',()=>{if(Snd.on&&Snd.ac)document.hidden?Snd.ac.suspend():Snd.ac.resume()});
