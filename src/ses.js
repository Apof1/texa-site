// All sounds are synthesised, no audio files. Nothing plays until the visitor asks for it.
let A,ana,rz,rzF,osc=[],mot,motF,cir,acik=false,ger;
const hedef=(p,v,s=.12)=>p.setTargetAtTime(v,A.currentTime,s);
function kur(){
 A=new AudioContext();ana=A.createGain();ana.gain.value=0;const k=A.createDynamicsCompressor();ana.connect(k).connect(A.destination);
 ger=A.createBuffer(1,A.sampleRate*3,A.sampleRate);const d=ger.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 rz=A.createGain();rz.gain.value=0;rzF=A.createBiquadFilter();rzF.type='bandpass';rzF.Q.value=.6;gurultu(true).connect(rzF).connect(rz).connect(ana);
 mot=A.createGain();mot.gain.value=0;motF=A.createBiquadFilter();motF.type='lowpass';motF.frequency.value=900;motF.connect(mot).connect(ana);
 // four rotors, slightly detuned: that beating is what makes a quad sound like a quad
 osc=[1,1.013,.987,1.021].map(o=>{const s=A.createOscillator();s.type='sawtooth';s.o=o;const g=A.createGain();g.gain.value=.22;s.connect(g).connect(motF);s.start();return s});
 cir=A.createGain();cir.gain.value=0;cir.connect(ana);const s=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain(),y=A.createOscillator(),yg=A.createGain(),g2=A.createGain();
 s.frequency.value=4300;g.gain.value=.5;l.type='square';l.frequency.value=27;lg.gain.value=.5;l.connect(lg).connect(g.gain);y.frequency.value=.8;yg.gain.value=.5;g2.gain.value=.5;y.connect(yg).connect(g2.gain);s.connect(g).connect(g2).connect(cir);[s,l,y].forEach(o=>o.start())}
function gurultu(dongu){const s=A.createBufferSource();s.buffer=ger;s.loop=dongu;s.start(0,dongu?0:Math.random()*2);return s}
function bip(f,t=0,s=.12,v=.12,tip='sine',f2=f){const o=A.createOscillator(),g=A.createGain(),z=A.currentTime+t;o.type=tip;o.frequency.setValueAtTime(f,z);o.frequency.exponentialRampToValueAtTime(f2,z+s);g.gain.setValueAtTime(0,z);g.gain.linearRampToValueAtTime(v,z+.008);g.gain.exponentialRampToValueAtTime(.0001,z+s);o.connect(g).connect(ana);o.start(z);o.stop(z+s+.02)}
function hisir(t,s,v,f,f2=f){const n=gurultu(true),g=A.createGain(),q=A.createBiquadFilter(),z=A.currentTime+t;q.type='lowpass';q.frequency.setValueAtTime(f,z);q.frequency.exponentialRampToValueAtTime(f2,z+s);g.gain.setValueAtTime(.0001,z);g.gain.linearRampToValueAtTime(v,z+Math.min(.12,s*.2));g.gain.exponentialRampToValueAtTime(.0001,z+s);n.connect(q).connect(g).connect(ana);n.stop(z+s+.05)}
const D={
 quadplane:()=>hisir(0,1.6,.16,500,1700),
 teknofest:()=>{bip(700,0,.12);bip(700,.4,.12);hisir(.55,5.5,.95,900,120)},
 hedef:()=>{for(let i=0;i<3;i++)bip(980,i*.16,.07,.08,'square');bip(1480,.5,.25,.08,'square')},
 ipcam:()=>{bip(1200,.1,.09);bip(1600,.24,.16)},
 passa:()=>{bip(1900,1.1,.1);bip(2500,1.23,.18);hisir(1.5,.09,.5,2200,500);hisir(1.6,1.1,.09,420,260)},
 keychains:()=>{for(let i=0;i<5;i++)bip(2300+Math.random()*1900,i*.09,.3,.045,'triangle')},
 gunugelince:()=>[523,659,784,1047].forEach((f,i)=>bip(f,i*.13,1.5,.07)),
 panom:()=>{bip(430,.1,.16,.13,'triangle',760);bip(740,.27,.3,.11,'triangle',400)},
 companion:()=>{for(let i=0;i<4;i++){hisir(.2+i*.6,.09,.42,2600,500);bip(240,.2+i*.6,.07,.13,'square',130)}},
 burdayim:()=>bip(2050,.1,.14,.1,'square'),
 iletisim:()=>{hisir(0,1.2,.2,700,200);bip(120,.6,.18,.28,'sine',60)}};
export const durak=id=>{if(acik&&A.state==='running')D[id]?.()};
export function kare(hiz,gaz,gece){if(!acik)return;const h=Math.min(1,hiz/24);osc.forEach(o=>hedef(o.frequency,(gaz?92:34)*o.o*(1+h*.55)));hedef(motF.frequency,520+h*1100);hedef(mot.gain,gaz?.085+h*.07:.02);hedef(rz.gain,.05+h*.3,.25);hedef(rzF.frequency,320+h*900,.25);hedef(cir.gain,gece*.02,.6)}
export async function ayarla(a){if(a&&!A)kur();if(!A)return;acik=a;if(a)await A.resume();hedef(ana.gain,a?.85:0,.08);if(!a)setTimeout(()=>acik||A.suspend(),400)}
export const durum=()=>({acik,ctx:A?.state,guc:ana?.gain.value});
document.addEventListener('visibilitychange',()=>{if(A&&acik)document.hidden?A.suspend():A.resume()});
