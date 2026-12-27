// Smooth car bodies, swipe camera, jump, police chases, street life
const lerpAt=(pts,z)=>{let i=1;while(i<pts.length-1&&z>pts[i][0])i++;const a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(z-a[0])/(b[0]-a[0])))};
// loft: sweep a mirrored cross-section along the car to get a rounded shell
function loft(z0,z1,ring){const S=44,pos=[],idx=[];let N;
 for(let i=0;i<=S;i++){const z=z0+(z1-z0)*i/S,half=ring(z),full=half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y]));N=full.length;full.forEach(([x,y])=>pos.push(x,y,z))}
 for(let i=0;i<S;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;idx.push(a,b,a+N,b,b+N,a+N)}
 for(const[i,front]of[[0,false],[S,true]]){const s=pos.length/3;let cy=0;for(let j=0;j<N;j++){const k=(i*N+j)*3;pos.push(pos[k],pos[k+1],pos[k+2]);cy+=pos[k+1]}pos.push(0,cy/N,front?z1:z0);
  for(let j=0;j<N;j++){const a=s+j,b=s+(j+1)%N;front?idx.push(s+N,a,b):idx.push(s+N,b,a)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
const bodyGeo=top=>loft(-2.36,2.48,z=>{const t=lerpAt(top,z),end=Math.min(1,(2.56-z)/.7,(z+2.46)/.35),w=(.95+.09*Math.exp(-(((Math.abs(z)-1.45)/.55)**2)))*(z>1.7?1-(z-1.7)*.22:1)*(.8+.2*end),dz=Math.abs(Math.abs(z)-1.45),arch=dz<.52?.42+Math.sqrt(Math.max(0,.27-dz*dz)):.3,b=Math.max(.3,arch),sh=Math.max(t-.07,arch+.09);
 return[[0,.27],[w*.76,.27],[w*.78,b],[w,b],[w*1.02,Math.max(b+.04,(b+sh)/2)],[w*.93,sh],[w*.56,Math.max(t,sh-.06)],[0,t+.03]]});
const glassGeo=top=>{const z0=top[0][0],z1=top[top.length-1][0];return loft(z0,z1,z=>{const hh=Math.max(.02,lerpAt(top,z)-.86),w=.77*Math.min(1,.55+(z-z0)*.9,.55+(z1-z)*.9);return[[0,.86],[w,.86],[w*.93,.86+hh*.45],[w*.66,.86+hh*.93],[0,.88+hh]]})};
const TOPS=[[[-2.36,1.03],[-.9,1.09],[.95,.97],[2.48,.52]],[[-2.36,.93],[-.7,1.07],[.8,.97],[1.7,.75],[2.48,.5]],[[-2.36,1.08],[-.6,1.11],[1,.99],[2.48,.56]],[[-2.36,1],[-.8,1.13],[1.1,.93],[2.48,.46]]];
const GLASS=[[[-1.5,1.02],[-.6,1.44],[.15,1.43],[1.05,.95]],[[-1.2,1],[-.6,1.37],[.1,1.37],[.95,.92]],[[-1.5,1.07],[-.55,1.43],[.2,1.42],[1.1,.96]],[[-1.6,1.05],[-.7,1.43],[.1,1.41],[1.2,.92]]];
const smoothCar=(g,n)=>{g.children[0].geometry=bodyGeo(TOPS[n]);g.children[1].geometry=glassGeo(GLASS[n]);return g};
smoothCar(ext,0);parked.filter(r=>r.kind).forEach(r=>smoothCar(r.parts[0],r.kind));
const make1=makeSuper;makeSuper=k=>smoothCar(make1(k),k+1);
// character: rounder body, face and hands
{const flesh=man.children[2].material,shirt=man.children[0].material,eye=M('#15100c',.3);
man.children[0].geometry=new THREE.CylinderGeometry(.25,.19,.62,14).scale(1,1,.62);man.children[1].geometry=new THREE.CylinderGeometry(.2,.21,.18,14).scale(1,1,.65);
for(const s of[-1,1]){mesh(new THREE.SphereGeometry(.095,12,8),shirt,s*.25,1.43,0,man).userData.r=0;mesh(new THREE.SphereGeometry(.022,8,6),eye,s*.052,1.75,.14,man)}
mesh(new THREE.SphereGeometry(.028,8,6),flesh,0,1.705,.15,man);limbs.slice(2).forEach(l=>mesh(new THREE.SphereGeometry(.06,10,8),flesh,0,-.66,0,l))}
// street furniture and varied building tints
{const hyd=[],bins=[],bench=[];for(let z=-420;z<=420;z+=38)for(const s of[-1,1]){if(Math.abs(z-Math.round(z/120)*120)<16)continue;hyd.push([s*18.2,.4,z]);bins.push([s*21,.55,z+13]);bench.push([s*22,.45,z-12,0,.6,.14,2.2],[s*22.3,.8,z-12,0,.12,.55,2.2])}
inst(new THREE.CylinderGeometry(.18,.22,.8,8),M('#c0261c',.35,.4),hyd,1);inst(new THREE.CylinderGeometry(.34,.28,1.1,10),M('#2f3b34',.6,.5),bins,1);inst(unit,M('#6b4527',.7),bench,1);
const tint=new THREE.Color();scene.children.filter(o=>o.isInstancedMesh&&sets.some(s=>s.m===o.material)).forEach(o=>{for(let i=0;i<o.count;i++)o.setColorAt(i,tint.setHSL(R(),.22,.72+R()*.28));o.material.needsUpdate=true})}
// police: they follow the route you actually drove
let stars=0,calm=0,caught=0,note2='',noteT=0,siren,known=traffic.length;const trail=[],cops=[];
for(let k=0;k<3;k++){const g=new THREE.Group(),white=M('#f2f4f7',.25,.6),blk=M('#0c0e12',.3,.6);B(2,.6,4.5,blk,0,.75,0,g);B(2.04,.5,1.7,white,0,.8,0,g);B(1.8,.55,2.2,glass,0,1.3,-.2,g);B(1.6,.08,1.3,white,0,1.62,-.2,g);
 const bar=[0xff1020,0x1040ff].map((c,i)=>B(.6,.18,.3,new THREE.MeshBasicMaterial({color:c}),i?.34:-.34,1.76,-.2,g));
 for(const x of[-1,1])for(const z of[-1.45,1.45])Cy(.42,.42,.3,16,leather,x,.42,z,g).rotation.z=Math.PI/2;
 g.visible=false;scene.add(g);cops.push({g,bar,s:0})}
const badge=document.createElement('div');badge.style.cssText='font:700 20px system-ui';$('hud').appendChild(badge);
function crime(){if(!stars){trail.length=0;cops.forEach(c=>c.s=0)}stars=Math.min(3,stars+1);calm=0}
function clear(text){stars=0;trail.length=0;note2=text;noteT=3}
const thud7=thud;thud=v=>{thud7(v);if(v>25&&!foot&&traffic.some(c=>Math.hypot(c.g.position.x-car.position.x,c.g.position.z-car.position.z)<7))crime()};
function police(dt){if(traffic.length<known)crime();known=traffic.length;
 if(stars){const p=foot?man.position:car.position,last=trail[trail.length-1],x=+p.x,z=+p.z;
  if(!last)trail.push([x,z]);else{const d=Math.hypot(x-last[0],z-last[1]);for(let i=1;i<=d;i++)trail.push([last[0]+(x-last[0])*i/d,last[1]+(z-last[1])*i/d])}
  while(trail.length>500){trail.shift();cops.forEach(c=>c.s=Math.max(0,c.s-1))}
  calm+=dt;const lead=trail.length-cops[0].s;caught=lead<16&&trail.length>14&&Math.hypot(vx,vz)<3?caught+dt:0;
  if(flying||lead>260||calm>60)clear('You got away');else if(caught>2.5)clear('BUSTED')}
 cops.forEach((c,k)=>{const on=k<stars&&trail.length>12;c.g.visible=on;if(!on)return;c.s=Math.min(Math.max(0,trail.length-8-k*6),c.s+(24+stars*7)*dt);
  const i=c.s|0,a=trail[i],b=trail[Math.min(i+1,trail.length-1)];c.g.position.set(a[0],0,a[1]);if(a!==b)c.g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);c.bar.forEach((m,n)=>m.visible=(time*6|0)%2==n)});
 if(snd&&!siren){const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0;o.connect(g);g.connect(snd.out);o.start();siren={o,g}}
 if(siren){siren.g.gain.value=stars&&!paused?.035:0;siren.o.frequency.value=(time*2|0)%2?920:660}
 noteT-=dt;badge.textContent=stars?'★'.repeat(stars):noteT>0?note2:''}
// swipe the screen to look around
let swing=0,tilt=0,drag=null,idle=9,hop=0,hopV=0;const camHome=new V().copy(cam.position),cv=ren.domElement;cv.style.touchAction='none';
cv.onpointerdown=e=>{drag=[e.pointerId,e.clientX,e.clientY]};
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag[0])return;swing-=(e.clientX-drag[1])*.008;tilt=Math.max(-.12,Math.min(1,tilt+(e.clientY-drag[2])*.004));drag=[e.pointerId,e.clientX,e.clientY];idle=0});
const release=e=>{if(drag&&e.pointerId===drag[0])drag=null};addEventListener('pointerup',release);addEventListener('pointercancel',release);
const jumpKey=document.querySelector('[data-k=V]'),camera7=camera;
camera=dt=>{const keep=mirror;mirror=()=>{};cam.position.copy(camHome);camera7(dt);camHome.copy(cam.position);mirror=keep;
 if(!paused){const walking=foot&&!flying&&!riding;
  if(walking){jumpKey.textContent='Jump';jumpKey.style.visibility='';if(K.V&&hop==0)hopV=5}else jumpKey.textContent='Rev';
  hopV-=15*dt;hop=Math.max(0,hop+hopV*dt);if(!hop)hopV=0;if(walking)man.position.y=hop;
  if(!drag&&(idle+=dt)>1.5){const k=Math.exp(-3*dt);swing*=k;tilt*=k}
  if(cfg.cam==1&&!foot)cam.rotateY(swing);
  else if(Math.abs(swing)+Math.abs(tilt)>.002){const f=focusAt(),dx=cam.position.x-f.x,dz=cam.position.z-f.z,c=Math.cos(swing),s=Math.sin(swing);cam.position.set(f.x+dx*c+dz*s,cam.position.y+tilt*Math.hypot(dx,dz),f.z-dx*s+dz*c);cam.lookAt(want.set(f.x,f.y+1.2,f.z))}
  police(dt)}
 mirror()};
