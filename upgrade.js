// Upgrade module: detailed towers, wild car, better jet, explosions, nitro
const hard=[[60,-60,20,20,260],[-60,-60,21,21,80],[180,-60,15,15,190],[-456,60,14,14,230],[260,-700,8,8,57],[180,210,15,6,7]];
// towers: floor ledges, corner columns, roof gear, shopfronts
{const tone=['#b0604a','#e3dbc8','#a8bccb','#59616c'].map(c=>M(c,.45,.35)),trim=tone.map(()=>[]),gear=[],mast=[],lamp=[];
sets.forEach((s,k)=>s.l.forEach(([x,y,z,,w,h,d])=>{const top=y+h/2,t=trim[k/3|0];hard.push([x,z,w/2,d/2,top]);if(Math.abs(x)>500||Math.abs(z)>500)return;
 for(let v=Math.max(y-h/2,7)+4;v<top;v+=Math.max(5,h/16))t.push([x,v,z,0,w+.8,.28,d+.8]);
 for(const a of[-1,1])for(const b of[-1,1])t.push([x+a*w/2,y,z+b*d/2,0,.8,h,.8]);
 t.push([x,top+.35,z,0,w+1.1,.7,d+1.1]);gear.push([x+w*.28,top+1.2,z-d*.25,0,3,1.8,2.2],[x-w*.3,top+1,z+d*.3,0,2,1.4,3]);
 if(h>60){mast.push([x-w*.25,top+6,z,0,.25,12,.25]);lamp.push([x-w*.25,top+12.2,z,0,.7,.7,.7])}}));
trim.forEach((l,i)=>inst(unit,tone[i],l));inst(unit,M('#8b9096',.6,.5),gear);inst(unit,M('#666',.4,.8),mast);inst(unit,M('#f22',.5,0,{emissive:C('#ff1000')}),lamp);
const shop=M('#9ec4d8',.08,.85,{emissive:C('#ffc674'),emissiveIntensity:.4});glow.push(shop);
inst(unit,shop,podiums.map(p=>[p[0],2,p[2],0,p[4]+.3,3.2,p[6]+.3]));inst(unit,M('#2b2f36',.5,.4),podiums.map(p=>[p[0],3.9,p[2],0,p[4]+1.8,.25,p[6]+1.8]))}
const lightUp=(colour,o=1)=>new THREE.MeshBasicMaterial({color:colour,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:2});
// car: wing, splitter, stripes, neon, glowing rims, flames
const neon=new THREE.MeshBasicMaterial({color:0x00e5ff}),dark=M('#090a0c',.3,.6),white=M('#ffffff',.2,.4),flames=[];
B(2.35,.08,.55,dark,0,1.52,-2.12,ext);B(2.2,.05,.45,dark,0,.29,2.34,ext);B(1.7,.04,.05,neon,0,.3,2.58,ext);B(.12,.02,.8,white,-.2,1.475,-.25,ext);B(.12,.02,.8,white,.2,1.475,-.25,ext);
for(const s of[-1,1]){B(.08,.55,.16,dark,s*.65,1.25,-2.08,ext);B(.07,.34,.65,neon,s*1.19,1.54,-2.12,ext);B(.06,.05,2.2,neon,s*1.06,.27,0,ext);B(.4,.04,.28,dark,s*.92,.55,2.12,ext).rotation.z=s*-.3;
 B(.14,.02,1.45,white,s*.22,.785,1.67,ext).rotation.x=.282;
 const f=mesh(new THREE.ConeGeometry(.16,1.3,12),lightUp(0x49a6ff,.9),s*.25,.55,-3.15,ext);f.rotation.x=-Math.PI/2;f.visible=false;flames.push(f)}
wheels.forEach(o=>mesh(new THREE.TorusGeometry(.27,.025,8,28),neon,Math.sign(o.piv.position.x||1)*.2,0,0,o.w).rotation.y=Math.PI/2);
const under=mesh(new THREE.PlaneGeometry(3.6,6),lightUp(0x00e5ff,.5),0,.07,0,ext);under.rotation.x=-Math.PI/2;
under.material.map=tex(64,64,g=>{const q=g.createRadialGradient(32,32,4,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,64,64)});
// jet: swept wings, tail fin, windows, spinning fans, navigation lights
const fans=[];
{jet.children.filter(c=>{const p=c.geometry&&c.geometry.parameters;return p&&(p.width>=5||p.width==.16&&p.height==2.4||p.width==.5&&p.depth==2)}).forEach(c=>jet.remove(c));
const skin=M('#f4f6f8',.18,.6),red=M('#d4232f',.25,.5),glassy=M('#0c1a2c',.05,.9);
const plate=(pts,m,y,side)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const g=new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false});if(side)g.rotateY(-Math.PI/2);else g.rotateX(Math.PI/2);mesh(g,m,0,y,0,jet).castShadow=true};
plate([[0,2.2],[7.6,-1.6],[7.6,-2.8],[0,-1.4],[-7.6,-2.8],[-7.6,-1.6]],skin,1.66);
plate([[0,-5.4],[3.2,-7.4],[3.2,-8],[0,-7],[-3.2,-8],[-3.2,-7.4]],skin,2.2);
plate([[-5,2.5],[-7.6,5.2],[-8.4,5.2],[-7.6,2.5]],red,0,true);
for(const s of[-1,1]){for(let z=-4;z<2.5;z+=.8)B(.05,.3,.36,glassy,s*.89,2.05,z,jet);B(.04,.14,8.6,red,s*.9,1.62,0,jet);
 B(.25,.25,.5,lightUp(s>0?0xff2020:0x20ff50),s*7.6,1.66,-2,jet);
 const fan=new THREE.Group();fan.position.set(s*3,1.15,1.43);jet.add(fan);for(let i=0;i<6;i++)B(.78,.1,.03,dark,0,0,0,fan).rotation.z=i*.524;fans.push(fan)}}
// particles, explosion and its sound
const puffGeo=new THREE.SphereGeometry(1,8,6),bits=[],tmp=new V();
function puff(p,colour,size,vx0,vy0,vz0,life,fire,fall=0){let q=bits.find(o=>o.t<=0);if(!q){if(bits.length>=170)return;q={m:mesh(puffGeo,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}))};bits.push(q)}
 q.m.material.color.set(colour);q.m.material.blending=fire?THREE.AdditiveBlending:THREE.NormalBlending;q.m.position.copy(p);q.m.scale.setScalar(size*.5);q.m.visible=true;Object.assign(q,{size,vx:vx0,vy:vy0,vz:vz0,fall,t:life,life})}
const blast=new THREE.PointLight(0xff8a2a,0,180);scene.add(blast);
const banner=document.createElement('div');banner.style.cssText='position:fixed;inset:0;display:flex;align-items:center;justify-content:center;font:900 64px system-ui;color:#fff;text-shadow:0 0 24px #f50;background:radial-gradient(#ffa02088,#0000);pointer-events:none;opacity:0';document.body.appendChild(banner);
const spread=n=>(R()-.5)*n;
function explode(p){blast.position.copy(p);blast.intensity=9;
 for(let i=0;i<55;i++)puff(p,['#fff1a8','#ff9a1f','#ff3d00'][i%3],2+R()*4,spread(45),spread(35)+8,spread(45),.6+R(),true);
 for(let i=0;i<30;i++)puff(p,'#262626',3+R()*5,spread(16),3+R()*12,spread(16),2+R()*2,false);
 for(let i=0;i<35;i++)puff(p,'#555a60',.3+R()*.6,spread(60),R()*35,spread(60),1.5+R(),false,30);
 if(!snd||!cfg.snd)return;const t=ac.currentTime,n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=snd.buf;f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(70,t+1.6);g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+1.9);n.connect(f);f.connect(g);g.connect(ac.destination);n.start(t);n.stop(t+1.95)}
let dead=0,crashes=0,roll=0;const wreck=new V();
function crash(){dead=3.2;crashes++;jv=0;wreck.copy(jet.position);jet.visible=false;explode(wreck);banner.textContent='BOOM!';banner.style.opacity=1}
fly=dt=>{const q=jet.position;
 if(dead>0){dead-=dt;if(dead<=0){q.set(-8,0,158);jy=Math.PI;jp=roll=0;jet.rotation.set(0,jy,0);jet.visible=true}return}
 const turn=(K.L?1:0)-(K.R?1:0),lift0=(K.U?1:0)-(K.D?1:0),air=jv>26,was=q.y;
 jv=Math.max(0,Math.min(K.N?180:130,jv+((K.G?28:0)+(K.N?45:0)-(K.B?35:0)-jv*.05)*dt));
 if(jv>2)jy+=turn*dt*(q.y<1?.8:1.15);
 jp=Math.max(-.75,Math.min(.75,(jp+(air?lift0*dt*1.1:0))*(1-dt*(lift0?.2:1.1))));
 const rise=air?Math.sin(jp)*jv:q.y>0?jv-26:0;q.y=Math.max(0,Math.min(400,q.y+rise*dt));
 q.x=Math.max(-900,Math.min(900,q.x+Math.sin(jy)*Math.cos(jp)*jv*dt));q.z=Math.max(-900,Math.min(900,q.z+Math.cos(jy)*Math.cos(jp)*jv*dt));
 const slam=was>.5&&q.y<=0&&rise<-14;if(q.y<=0&&jp<0)jp=0;
 roll+=((q.y>1?-turn*.8:0)-roll)*Math.min(1,dt*4);jet.rotation.set(-jp,jy,roll);
 if(slam||hard.some(([x,z,w,d,top])=>q.y<top&&Math.abs(q.x-x)<w+3&&Math.abs(q.z-z)<d+3))return crash();
 if(jv>45&&q.y>3){jet.updateMatrixWorld();for(const s of[-7.6,7.6])puff(jet.localToWorld(tmp.set(s,1.66,-2.4)),'#ffffff',.4,0,0,0,.7,false)}};
const nitro=document.createElement('button');nitro.textContent='Nitro';nitro.style.cssText='position:fixed;right:14px;bottom:128px;z-index:2;width:66px;height:66px;border-radius:50%;padding:0;background:#d4570acc';document.body.insertBefore(nitro,$('menu'));
{const set=v=>e=>{e.preventDefault();K.N=v};nitro.onpointerdown=set(1);nitro.onpointerup=nitro.onpointercancel=nitro.onpointerleave=set(0);keys.KeyN='N'}
const physics3=physics,camera3=camera,act3=act,thud0=thud,extra0=extra,seen0=seen;
physics=dt=>{const on=K.N&&!foot&&!flying;mine.top=on?125:90;if(on&&vx*Math.sin(h)+vz*Math.cos(h)<125){vx+=Math.sin(h)*35*dt;vz+=Math.cos(h)*35*dt}
 flames.forEach(f=>{f.visible=on&&ride===mine;f.scale.y=.7+R()*.7});return physics3(dt)};
act=()=>{if(dead<=0)act3()};
thud=v=>{thud0(v);if(v>16&&!flying)for(let i=0;i<14;i++)puff(tmp.copy(car.position).setY(.8),'#ffb53a',.18,spread(18),R()*9,spread(18),.5,true,25)};
extra=()=>({...extra0(),b:crashes});
seen=(f,d)=>{seen0(f,d);const e=d.e;if(!e)return;if(e.b>f.b&&[e.x,e.y,e.z].every(Number.isFinite))explode(new V(e.x,e.y,e.z));f.b=e.b};
camera=dt=>{camera3(dt);
 if(dead>0&&flying&&!paused){const k=dead*.5;cam.position.set(wreck.x+32+spread(k),wreck.y+14+spread(k),wreck.z+32+spread(k));cam.lookAt(wreck);use.style.visibility='hidden'}
 else if(K.N&&!foot&&!paused||K.N&&flying){cam.fov=84;cam.updateProjectionMatrix()}
 nitro.style.display=foot&&!flying?'none':'';banner.style.opacity=Math.max(0,dead-2);blast.intensity*=Math.max(0,1-dt*3);
 neon.color.setHSL(time*.08%1,1,.6);under.material.color.copy(neon.color);fans.forEach(f=>f.rotation.z+=dt*(4+jv*.4));
 for(const q of bits){if(q.t<=0)continue;q.t-=dt;q.vy-=q.fall*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;const a=Math.max(0,q.t/q.life);q.m.scale.setScalar(q.size*(1.4-a));q.m.material.opacity=a;q.m.visible=a>0}};
