// Plane module: a jet to fly, gold rings to collect, and their sounds
const jet=new THREE.Group();jet.rotation.order='YXZ';
{const w=M('#f4f6f8',.22,.55),r=M('#d4232f',.3,.4),k=M('#101828',.08,.85);
const tube=(a,b,l,m,x,y,z)=>Cy(a,b,l,20,m,x,y,z,jet).rotation.x=Math.PI/2;
tube(.9,.9,9,w,0,1.8,0);tube(.05,.9,2.4,w,0,1.8,5.7);tube(.9,.3,3,w,0,1.8,-6);
B(13,.16,2,w,0,1.6,0,jet);B(5,.14,1.2,w,0,2,-6.6,jet);B(.16,2.4,1.6,r,0,3.2,-6.6,jet);B(1.1,.5,1.8,k,0,2.55,3.2,jet);
for(const s of[-1,1]){tube(.45,.4,2,r,s*3,1.15,.4);B(.5,.16,2,r,s*6.3,1.6,0,jet)}
for(const[x,z]of[[-1.2,-.5],[1.2,-.5],[0,4]]){Cy(.35,.35,.25,14,leather,x,.35,z,jet).rotation.z=Math.PI/2;B(.1,.9,.1,k,x,.8,z,jet)}
jet.traverse(o=>o.castShadow=true)}
jet.position.set(-8,0,158);scene.add(jet);
let flying=false,jv=0,jy=Math.PI,jp=0,score=0,friendScore=null;jet.rotation.y=jy;
function fly(dt){const q=jet.position,ox=q.x,oz=q.z,turn=(K.L?1:0)-(K.R?1:0);
 jv=Math.max(0,Math.min(120,jv+((K.G?22:0)-(K.B?28:0)-jv*.04)*dt));
 if(jv>3)jy+=turn*dt*.9;
 jp=Math.max(-.6,Math.min(.6,(jp+(jv>32?((K.U?1:0)-(K.D?1:0))*dt*.9:0))*(1-dt*.5)));
 q.y=Math.max(0,Math.min(350,q.y+(jv>32?Math.sin(jp)*jv:q.y>0?jv-32:0)*dt));if(q.y<=0&&jp<0)jp=0;
 q.x=Math.max(-900,Math.min(900,q.x+Math.sin(jy)*Math.cos(jp)*jv*dt));q.z=Math.max(-900,Math.min(900,q.z+Math.cos(jy)*Math.cos(jp)*jv*dt));
 if(q.y<18&&solid.some(([x,z,w,d])=>Math.abs(q.x-x)<w+1&&Math.abs(q.z-z)<d+1)){q.x=ox;q.z=oz;thud(jv);jv=0}
 jet.rotation.set(-jp,jy,-turn*(q.y>1?.55:0))}
const gold=M('#ffc23a',.3,.8,{emissive:C('#ff8c00')}),rings=[];
function place(o){if(o.sky)o.m.position.set(R()*700-350,30+R()*170,R()*800-500);else o.m.position.set((R()*7-3|0)*120,2.6,(R()*7-3|0)*120+40)}
for(let i=0;i<24;i++){const sky=i<12,o={sky,r:sky?9:4,m:mesh(new THREE.TorusGeometry(sky?7:2.4,sky?.7:.25,10,28),gold)};place(o);rings.push(o)}
rings[0].m.position.set(0,35,30);rings[12].m.position.set(5,2.6,120);
function ding(){if(!ac||!cfg.snd)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(880,t);o.frequency.setValueAtTime(1320,t+.1);g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.4)}
const board=document.createElement('div');$('hud').appendChild(board);
const lift=['U','D'].map(k=>{const b=document.createElement('button');b.textContent=k=='U'?'▲':'▼';b.style.display='none';const set=v=>e=>{e.preventDefault();K[k]=v};b.onpointerdown=set(1);b.onpointerup=b.onpointercancel=b.onpointerleave=set(0);$('l').appendChild(b);return b});
keys.KeyW='U';keys.KeyS='D';
function captions(g,b,hb){const q=k=>document.querySelector(`[data-k=${k}]`);q('G').textContent=g;q('B').textContent=b;q('H').textContent=hb;q('H').style.visibility=hb?'':'hidden';lift.forEach(x=>x.style.display=flying?'':'none')}
const nearJet=()=>Math.hypot(px-jet.position.x,pz-jet.position.z)<9;
const physics1=physics,camera1=camera,act1=act,sfx1=sfx;
physics=dt=>{if(!flying)return physics1(dt);fly(dt);return jv};
act=()=>{if(paused)return;
 if(flying){if(jet.position.y<.5&&jv<4){flying=false;jv=0;px=jet.position.x+Math.cos(jy)*8;pz=jet.position.z-Math.sin(jy)*8;pa=jy;man.visible=true;captions('Walk','Back','Run')}return}
 if(foot&&nearJet()){flying=true;man.visible=false;captions('Thrust','Slow','');return}act1()};
use.onclick=()=>act();
camera=dt=>{const q=jet.position;
 if(flying&&!paused){cam.position.lerp(want.set(q.x-Math.sin(jy)*19,q.y+6-Math.sin(jp)*9,q.z-Math.cos(jy)*19),1-Math.exp(-6*dt));cam.lookAt(look.set(q.x,q.y+2,q.z));ext.visible=true;cab.visible=false;
  const t=q.y<.5&&jv<4?'Get out':'';use.textContent=t;use.style.visibility=t?'':'hidden'}
 else{camera1(dt);if(foot&&!flying&&nearJet()){use.textContent='Fly';use.style.visibility=''}}
 const at=flying?q:foot?man.position:car.position;
 for(const o of rings){o.m.rotation.y+=dt*1.5;const p=o.m.position;if(!paused&&Math.hypot(p.x-at.x,p.y-at.y-2,p.z-at.z)<o.r){score++;ding();place(o)}}
 board.textContent='Rings '+score+(friendScore==null?'':' · Friend '+friendScore)};
sfx=(k,f)=>{sfx1(k,f);if(flying&&snd){const hz=60+jv*1.4;snd.e.src.frequency.value=hz;snd.e2.src.frequency.value=hz*1.5;snd.e.f.frequency.value=900;snd.e.g.gain.value=.07;snd.e2.g.gain.value=.03;snd.wind.g.gain.value=.05+jv/400;snd.skid.g.gain.value=0}};
function focusAt(){return flying?jet.position:foot?man.position:car.position}
