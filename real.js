// Collapsing buildings, facade depth, sharper reflections, better wheels and face
const falls=[],mat4=new THREE.Matrix4(),fpos=new V(),fquat=new THREE.Quaternion(),fscl=new V();
function topple(p){const hit=hard.find(([x,z,w,d,top])=>!(x==0&&w==20)&&Math.abs(p.x-x)<w+5&&Math.abs(p.z-z)<d+5&&p.y<top+4);if(!hit)return;const[x,z]=hit;let w=0,d=0;
 for(let k=hard.length-1;k>=0;k--){const b=hard[k];if(Math.abs(b[0]-x)<1&&Math.abs(b[1]-z)<1){w=Math.max(w,b[2]);d=Math.max(d,b[3]);hard.splice(k,1)}}
 const inside=v=>Math.abs(v.x-x)<w+3&&Math.abs(v.z-z)<d+3&&v.y>.3,parts=[];
 scene.children.forEach(o=>{if(o.isInstancedMesh){for(let n=0;n<o.count;n++){o.getMatrixAt(n,mat4);mat4.decompose(fpos,fquat,fscl);if(inside(fpos)&&fscl.x<90&&fscl.z<90)parts.push({o,n,p:fpos.clone(),q:fquat.clone(),s:fscl.clone()})}}
  else if(o.isMesh&&o!==sky&&!o.material.transparent&&o.geometry.type!='PlaneGeometry'&&inside(o.position))parts.push({o,n:-1,p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()})});
 falls.push({x,z,w,d,parts,t:0})}
function fall(dt){falls.forEach(f=>{if(f.t>=1)return;f.t=Math.min(1,f.t+dt/3.2);const k=1-f.t*f.t*.95,moved=new Set();
 f.parts.forEach(a=>{const shake=f.t<1?(R()-.5)*.9:0;fpos.set(a.p.x+shake,a.p.y*k,a.p.z+shake);fscl.set(a.s.x,a.s.y*k,a.s.z);
  if(a.n<0){a.o.position.copy(fpos);a.o.scale.copy(fscl)}else{mat4.compose(fpos,a.q,fscl);a.o.setMatrixAt(a.n,mat4);moved.add(a.o)}});
 moved.forEach(o=>o.instanceMatrix.needsUpdate=true);
 for(let i=0;i<2;i++)puff(tmp.set(f.x+(R()-.5)*f.w*3,R()*7,f.z+(R()-.5)*f.d*3),'#9a948a',5+R()*7,(R()-.5)*10,2+R()*5,(R()-.5)*10,2.6,false);
 if(f.t>=1){const bits2=[];for(let i=0;i<70;i++)bits2.push([f.x+(R()-.5)*f.w*2.4,R()*3.5,f.z+(R()-.5)*f.d*2.4,R()*6,1+R()*5,.5+R()*2,1+R()*4]);inst(unit,M('#8b857c',.95),bits2,1)}})}
const explode0=explode;explode=p=>{explode0(p);topple(p)};
// facades: pillars between windows, fire escapes, doors, porches and shop signs
{const tones=['#b0604a','#e3dbc8','#a8bccb','#59616c'].map(c=>M(c,.6,.2)),pillars=tones.map(()=>[]),iron=[],doors=[],porch=[];
sets.forEach((s,k)=>s.l.forEach(([x,y,z,,w,t,d])=>{if(Math.abs(x)>480||Math.abs(z)>480)return;const low=y-t/2,top=y+t/2,style=k/3|0;
 for(const f of[-.25,0,.25])for(const a of[-1,1])pillars[style].push([x+f*w,y,z+a*(d/2+.16),0,.34,t,.32],[x+a*(w/2+.16),y,z+f*d,0,.32,t,.34]);
 if(style==0&&Math.abs(x)>45){const side=-Math.sign(x),fx=x+side*(w/2+.7);for(let v=Math.max(low,7)+3;v<Math.min(top-2,40);v+=3.6)iron.push([fx,v,z,0,1.2,.12,4.6],[fx+side*.56,v+1,z,0,.06,.07,4.6],[fx+side*.56,v+.5,z-2.25,0,.06,1,.06],[fx+side*.56,v+.5,z+2.25,0,.06,1,.06],[fx,v+1.8,z+((v/3.6|0)%2?1.5:-1.5),0,.08,3.6,.45])}
 if(MAP=='rich'&&t<20)for(const a of[-1,1]){doors.push([x,1.2,z+a*(d/2+.2),0,1.3,2.4,.12]);porch.push([x,2.75,z+a*(d/2+.8),0,3.2,.2,1.5],[x,.16,z+a*(d/2+.7),0,2.6,.32,1.2],[x-1.4,1.4,z+a*(d/2+1.4),0,.14,2.6,.14],[x+1.4,1.4,z+a*(d/2+1.4),0,.14,2.6,.14])}}));
pillars.forEach((l,i)=>inst(unit,tones[i],l));inst(unit,M('#1d1f22',.5,.7),iron);inst(unit,M('#4a2c1c',.6),doors);inst(unit,M('#eee8da',.7),porch);
const names=[['CAFE','#7a2e1d'],['PIZZA','#146b3a'],['MARKET','#1b3f7a'],['HOTEL','#3a1d4f']],signs=names.map(()=>[]);
podiums.forEach((p,i)=>{for(const a of[-1,1])signs[(i+(a>0?2:0))%4].push([p[0]+a*(p[4]/2+.35),4.7,p[2],a*Math.PI/2,8,1.3,1])});
signs.forEach((l,i)=>inst(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex(512,80,g=>{g.fillStyle=names[i][1];g.fillRect(0,0,512,80);g.fillStyle='#fff4d8';g.font='900 52px Georgia,serif';g.textAlign='center';g.fillText(names[i][0],256,58)})}),l))}
// richer reflections: skyline, lit windows and studio strips mirrored in paint and glass
const SKIES={Day:['#2f74c9','#bcd8ee'],Sunset:['#23466e','#ff8c3a'],Night:['#070c1e','#2c3c66']},setTime13=setTime;
setTime=t=>{setTime13(t);if(!scene.environment)return;const[top,hor]=SKIES[t];const c=tex(512,256,g=>{const q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,top);q.addColorStop(.48,hor);q.addColorStop(.53,'#57524c');q.addColorStop(1,'#1c1b1a');g.fillStyle=q;g.fillRect(0,0,512,256);
 for(let x=0;x<512;x+=14+R()*12){const tall=14+R()*58;g.fillStyle='#1b222d';g.fillRect(x,132-tall,11,tall);g.fillStyle=t=='Day'?'#cfe0ee':'#ffd28a';for(let k=0;k<tall/4;k++)if(R()<.5)g.fillRect(x+2+R()*7,132-tall+k*4,2,2)}
 g.fillStyle='#fff';g.fillRect(40,22,130,9);g.fillRect(300,36,100,7)});if(env)env.dispose();env=pm.fromEquirectangular(c);scene.environment=env.texture;c.dispose()};
// cars: clearcoat on your paint, round tyres, brake discs and ten-spoke rims
const coat=new THREE.MeshPhysicalMaterial({roughness:.28,metalness:.75,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6});coat.color=paint.color;ext.traverse(o=>{if(o.material===paint)o.material=coat});glass.roughness=.02;glass.envMapIntensity=2;
const tyre=new THREE.TorusGeometry(.345,.092,12,32),disc=new THREE.CylinderGeometry(.23,.23,.04,28),lip=new THREE.TorusGeometry(.29,.015,8,32),rubber=M('#0c0c0d',.92),iron2=M('#80858c',.35,1),alloy=M('#c9ced6',.16,1),gun=M('#2a2d32',.2,1);
function dress(w,a,metal){w.children.forEach(c=>{const q=c.geometry&&c.geometry.parameters;if(q&&(q.height==.6||q.height==.54))c.visible=false});
 const t=mesh(tyre,rubber,0,0,0,w);t.rotation.y=Math.PI/2;t.scale.z=1.7;mesh(disc,iron2,a*.1,0,0,w).rotation.z=Math.PI/2;mesh(lip,metal,a*.19,0,0,w).rotation.y=Math.PI/2;
 for(let n=0;n<10;n++){const q=n*.6283;B(.022,.28,.028,metal,a*.2,Math.cos(q)*.145,Math.sin(q)*.145,w).rotation.x=q}Cy(.065,.065,.07,14,metal,a*.2,0,0,w).rotation.z=Math.PI/2}
const shoe=(g,k)=>{g.children.forEach(w=>{if(w.userData.wheel)dress(w,w.position.x<0?-1:1,k==2?alloy:gun)});return g};
wheels.forEach(o=>dress(o.w,o.piv.position.x<0?-1:1,alloy));parked.forEach(r=>{if(r.kind)shoe(r.parts[0],r.kind-1)});const make2=makeSuper;makeSuper=k=>shoe(make2(k),k);
// character: painted face, ears and a textured jacket
{const face=tex(512,256,g=>{g.fillStyle='#8a5b3e';g.fillRect(0,0,512,256);const X=128,dot=(c,x,y,a,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
 g.fillStyle='#17100c';g.fillRect(0,0,512,62);dot('#2a1a1088',X,180,48,28);for(const a of[-1,1]){const x=X+a*28;dot('#5e3b2866',x,114,17,11);dot('#e9e2da',x,114,11,5.5);dot('#2b180c',x,114,5,5.2);dot('#fff',x+2,112,1.4,1.4);
  g.strokeStyle='#150c07';g.lineWidth=5;g.beginPath();g.moveTo(x-15,103);g.quadraticCurveTo(x,95,x+15,102);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(x-12,110);g.quadraticCurveTo(x,104,x+12,110);g.stroke()}
 dot('#6f452d88',X-6,135,4,17);dot('#a8714f88',X+2,132,4,18);dot('#4a2c1c',X-7,148,4,2.5);dot('#4a2c1c',X+7,148,4,2.5);dot('#6e342c',X,165,20,6);dot('#8d4a3e',X,170,15,4);g.fillStyle='#2a1710';g.fillRect(X-19,164,38,1.6);
 for(let i=0;i<900;i++){g.fillStyle='#1a0f0a99';g.fillRect(X-52+R()*104,172+R()*38,1.5,1.5)}});
const skull=man.children[3];skull.material=M('#ffffff',.62,0,{map:face});skull.scale.set(.92,1.1,.95);man.children[4].scale.set(.96,1.05,1);
man.children.forEach(o=>{const r=o.geometry&&o.geometry.parameters&&o.geometry.parameters.radius;if(r==.022||r==.028)o.visible=false});
for(const a of[-1,1])mesh(new THREE.SphereGeometry(.034,8,8),man.children[2].material,a*.14,1.72,0,man).scale.set(.5,1,.8);
const jacket=man.children[0].material;jacket.normalMap=maps(2,3,3).normalMap;jacket.roughness=.42;jacket.needsUpdate=true}
const camera13=camera;camera=dt=>{camera13(dt);if(!paused)fall(dt)};
setTime(cfg.time);
