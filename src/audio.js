var AudioFX={ctx:null,muted:false,steamGain:null,
unlock:function(){if(this.ctx){if(this.ctx.state==="suspended")this.ctx.resume();return}
var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=.9;this.master.connect(this.ctx.destination);
this.musicGain=this.ctx.createGain();this.musicGain.gain.value=0;
var warm=this.ctx.createBiquadFilter();warm.type="lowpass";warm.frequency.value=2300;
this.musicGain.connect(warm);warm.connect(this.master);
this.musicGain.gain.linearRampToValueAtTime(this.muted?0:1,this.ctx.currentTime+2.2);this.startMusic();
var len=this.ctx.sampleRate*1.2,buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=buf.getChannelData(0);
for(var i=0;i<len;i++)d[i]=Math.random()*2-1;this.noiseBuf=buf;},
env:function(g,t,a,peak,dec){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)},
click:function(){if(!this.ctx||this.muted)return;var t=this.ctx.currentTime;
var o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type="triangle";
o.frequency.setValueAtTime(1900,t);o.frequency.exponentialRampToValueAtTime(820,t+.055);
this.env(g,t,.004,.20,.07);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+.1);
this.noise(.05,5200,.10,"highpass")},
pop:function(){if(!this.ctx||this.muted)return;var t=this.ctx.currentTime;
var o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type="sine";
o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(940,t+.11);
this.env(g,t,.008,.22,.14);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+.2)},
noise:function(dur,freq,peak,type,sweepTo){if(!this.ctx||this.muted)return;var t=this.ctx.currentTime;
var s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;s.loop=true;
var f=this.ctx.createBiquadFilter();f.type=type||"bandpass";f.frequency.setValueAtTime(freq,t);f.Q.value=.9;
if(sweepTo)f.frequency.exponentialRampToValueAtTime(sweepTo,t+dur);
var g=this.ctx.createGain();this.env(g,t,.015,peak,dur);
s.connect(f);f.connect(g);g.connect(this.master);s.start(t);s.stop(t+dur+.1)},
tear:function(){this.noise(.5,3400,.20,"bandpass",700)},
note:function(freq,delay,peak){if(!this.ctx||this.muted)return;var t=this.ctx.currentTime+(delay||0);
var o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type="sine";o.frequency.value=freq;
var o2=this.ctx.createOscillator(),g2=this.ctx.createGain();o2.type="sine";o2.frequency.value=freq*3;
this.env(g,t,.006,peak||.16,.55);this.env(g2,t,.004,.035,.22);
o.connect(g);g.connect(this.master);o2.connect(g2);g2.connect(this.master);
o.start(t);o.stop(t+.7);o2.start(t);o2.stop(t+.3)},
arpeggio:function(){var s=this;[523.25,659.25,783.99,1046.5].forEach(function(f,i){s.note(f,i*.09,.15)})},
startMusic:function(){if(this.musicTimer||!this.ctx)return;var s=this,step=0;
var melody=[659.25,0,783.99,1046.5,0,783.99,880,0,659.25,587.33,0,523.25,587.33,0,659.25,0,
659.25,0,783.99,1046.5,1174.66,0,1046.5,880,783.99,0,659.25,587.33,523.25,0,0,0];
function tick(){if(s.muted)return;var f=melody[step%melody.length];step++;
if(!f)return;var t=s.ctx.currentTime;
[1,2,3].forEach(function(mul,i){var o=s.ctx.createOscillator(),g=s.ctx.createGain();
o.type="sine";o.frequency.value=f*mul;
var peak=[.038,.013,.005][i];
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.008);
g.gain.exponentialRampToValueAtTime(.0001,t+1.5);
o.connect(g);g.connect(s.musicGain);o.start(t);o.stop(t+1.6)});
var ho=s.ctx.createOscillator(),hg=s.ctx.createGain();
ho.type="sine";ho.frequency.value=f*.75;
hg.gain.setValueAtTime(0,t);hg.gain.linearRampToValueAtTime(.011,t+.03);
hg.gain.exponentialRampToValueAtTime(.0001,t+1.9);
ho.connect(hg);hg.connect(s.musicGain);ho.start(t);ho.stop(t+2);
if(step%8===0){var bass=[261.63,220,174.61,196][Math.floor(step/8)%4];
var o2=s.ctx.createOscillator(),g2=s.ctx.createGain();o2.type="sine";o2.frequency.value=bass;
g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.022,t+.02);
g2.gain.exponentialRampToValueAtTime(.0001,t+2.4);
o2.connect(g2);g2.connect(s.musicGain);o2.start(t);o2.stop(t+2.5)}}
tick();this.musicTimer=setInterval(tick,520)},
crackle:function(){if(!this.ctx||this.muted)return;
this.noise(.03+Math.random()*.04,4200+Math.random()*2600,.028,"highpass")},
steam:function(on){if(!this.ctx)return;
if(on&&!this.steamGain&&!this.muted){var s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;s.loop=true;
var f=this.ctx.createBiquadFilter();f.type="bandpass";f.frequency.value=6400;f.Q.value=.55;
var g=this.ctx.createGain();g.gain.value=0;g.gain.linearRampToValueAtTime(.045,this.ctx.currentTime+.12);
s.connect(f);f.connect(g);g.connect(this.master);s.start();this.steamGain=g;this.steamSrc=s;
var self=this;this.crackleTimer=setInterval(function(){if(Math.random()<.75)self.crackle()},150)}
else if(!on&&this.steamGain){var g2=this.steamGain,src=this.steamSrc;this.steamGain=null;
clearInterval(this.crackleTimer);
g2.gain.linearRampToValueAtTime(0,this.ctx.currentTime+.15);
setTimeout(function(){try{src.stop()}catch(e){}},220)}}
};
