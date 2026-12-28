/* Prisma of World Religion: an original score played live in the browser (Web Audio), no recording.
   It builds with the timeline: a quiet drone in 3500 BCE, then bass, a moving arpeggio, drums and a high
   melody join as the years approach today. Written for this site; free to use with it. */
window.PrismaMusic=(()=>{
  let ctx=null,master,verb,dry,pad=null,timer=null,next=0,step=0,inten=0,target=0,on=false,fall=false;
  const BPM=72,STEP=60/BPM/2; // eighth notes
  // D minor, heroic loop: Dm  Bb  F  C  (two bars each)
  const CH=[[50,57,62,65,69],[46,53,58,62,65],[53,60,65,69,72],[48,55,60,64,67]];
  const MEL=[[74,72,69,72],[70,69,65,70],[72,74,77,76],[76,74,72,67]];
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function impulse(sec,decay){const n=ctx.sampleRate*sec,b=ctx.createBuffer(2,n,ctx.sampleRate);
    for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay)}return b}
  function init(){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;comp.connect(master);
    verb=ctx.createConvolver();verb.buffer=impulse(4.5,2.6);const vg=ctx.createGain();vg.gain.value=.55;verb.connect(vg);vg.connect(comp);
    dry=ctx.createGain();dry.gain.value=.7;dry.connect(comp);
    // the pad: detuned saws through a slowly opening filter
    const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=500;f.Q.value=.6;
    const g=ctx.createGain();g.gain.value=.0;f.connect(g);g.connect(dry);g.connect(verb);
    const osc=[];for(let i=0;i<5;i++)for(const det of [-7,7]){const o=ctx.createOscillator();o.type='sawtooth';o.detune.value=det;const og=ctx.createGain();og.gain.value=.045;o.connect(og);og.connect(f);o.start();osc.push(o)}
    const lfo=ctx.createOscillator();lfo.frequency.value=.07;const lg=ctx.createGain();lg.gain.value=180;lfo.connect(lg);lg.connect(f.frequency);lfo.start();
    pad={f,g,osc};
  }
  function env(node,t,a,peak,d){node.gain.setValueAtTime(0,t);node.gain.linearRampToValueAtTime(peak,t+a);node.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
  function tone(m,t,dur,type,vol,wet=.5,cut=3000){const o=ctx.createOscillator();o.type=type;o.frequency.value=hz(m);
    const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;const g=ctx.createGain();o.connect(fl);fl.connect(g);
    const w=ctx.createGain();w.gain.value=wet;g.connect(w);w.connect(verb);g.connect(dry);
    env(g,t,Math.min(.04,dur/4),vol,dur);o.start(t);o.stop(t+dur+.1)}
  function drum(t,vol){const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.35);
    const g=ctx.createGain();o.connect(g);g.connect(dry);const w=ctx.createGain();w.gain.value=.4;g.connect(w);w.connect(verb);env(g,t,.005,vol,.9);o.start(t);o.stop(t+1.1)}
  function voice(m,t,dur,vol){ // a soft choir-like line with vibrato
    for(const det of [-5,5]){const o=ctx.createOscillator();o.type='triangle';o.frequency.value=hz(m);o.detune.value=det;
      const v=ctx.createOscillator();v.frequency.value=5.2;const vg=ctx.createGain();vg.gain.value=6;v.connect(vg);vg.connect(o.detune);
      const g=ctx.createGain();o.connect(g);const w=ctx.createGain();w.gain.value=.8;g.connect(w);w.connect(verb);g.connect(dry);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.linearRampToValueAtTime(0,t+dur);o.start(t);v.start(t);o.stop(t+dur+.1);v.stop(t+dur+.1)}}
  function schedule(){
    while(next<ctx.currentTime+.25){
      inten+=(target-inten)*.03;const I=inten,t=next,bar=Math.floor(step/8),ci=Math.floor(bar/2)%4,c=CH[ci],s=step%8;
      if(s===0&&bar%2===0){ // new chord: retune the pad
        pad.osc.forEach((o,i)=>o.frequency.setTargetAtTime(hz(c[Math.floor(i/2)]-(i<2?12:0)),t,.25));
        pad.g.gain.setTargetAtTime(.25+.25*I,t,1.5);pad.f.frequency.setTargetAtTime(350+2600*I*I,t,2);
      }
      if(I>.18&&(s===0||s===4))tone(c[0]-24,t,STEP*3.5,'triangle',.22*Math.min(1,(I-.18)*4),.2,600);
      if(I>.38){const arp=[0,2,1,3,2,4,3,1][s];tone(c[arp]+12,t,STEP*1.6,'triangle',.07*Math.min(1,(I-.38)*4),.6,4500)}
      if(I>.58&&(s===0||(I>.8&&s===6)))drum(t,.5*Math.min(1,(I-.58)*4));
      if(I>.72&&s===0)voice(MEL[ci][bar%2*2]+(I>.9?12:0),t,STEP*8,.05*Math.min(1,(I-.72)*4));
      next+=STEP;step++;
    }
  }
  return{
    start(){if(!ctx)init();ctx.resume();on=true;next=ctx.currentTime+.1;master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(1.9,ctx.currentTime,1.2);
      if(!timer)timer=setInterval(schedule,60)},
    stop(){if(!ctx)return;on=false;master.gain.setTargetAtTime(0,ctx.currentTime,.6);setTimeout(()=>{if(!on){clearInterval(timer);timer=null;ctx.suspend()}},2500)},
    setIntensity(x){x=Math.max(0,Math.min(1,x));
      // a big drop (the timeline looping back to the start): fade out, fall back to the soft opening, fade in again
      if(ctx&&on&&inten-x>.3&&!fall){fall=true;const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(0,t,.5);
        setTimeout(()=>{inten=x;target=x;fall=false;if(on){const u=ctx.currentTime;master.gain.cancelScheduledValues(u);master.gain.setTargetAtTime(1.9,u,1.5)}},1800)}
      target=x},
    get on(){return on}
  };
})();
