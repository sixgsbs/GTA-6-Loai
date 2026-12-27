// Player module: walk, get in and out, take any car
const man=new THREE.Group(),limbs=[];
{const skin=M('#c68e6a',.7),shirt=M('#f2f0ea',.8),jean=M('#27415f',.85),shoe=M('#141414',.6),hair=M('#1d140f',.9);
B(.44,.6,.24,shirt,0,1.2,0,man);B(.4,.16,.23,jean,0,.85,0,man);Cy(.07,.07,.1,8,skin,0,1.55,0,man);
mesh(new THREE.SphereGeometry(.15,16,12),skin,0,1.72,0,man);mesh(new THREE.SphereGeometry(.162,16,8,0,6.29,0,1.25),hair,0,1.74,-.015,man);
for(const[x,y,r,n,m,end]of[[-.12,.82,.09,.74,jean,shoe],[.12,.82,.09,.74,jean,shoe],[-.29,1.45,.065,.6,shirt,skin],[.29,1.45,.065,.6,shirt,skin]]){const j=new THREE.Group();j.position.set(x,y,0);man.add(j);Cy(r,r*.75,n,10,m,0,-n/2,0,j);B(r*1.5,r,end===shoe?.26:.1,end,0,-n,end===shoe?.06:0,j);limbs.push(j)}
man.traverse(o=>o.castShadow=true);man.visible=false;scene.add(man)}
const mine={top:90,reach:1.2,parts:[ext,...wheels.map(w=>w.piv)]},parked=[];
let ride=mine,foot=false,px=0,pz=0,pa=0,stride=0;
function park(){const g=new THREE.Group();g.position.copy(car.position);g.rotation.y=h;ride.parts.forEach(p=>{p.visible=true;g.add(p)});scene.add(g);ride.g=g;parked.push(ride)}
function sit(g,next){const x=+g.position.x,z=+g.position.z,turn=+g.rotation.y;park();car.position.set(x,0,z);h=turn;ride=next;
 next.parts.forEach(p=>{if(p===g){p.position.set(0,0,0);p.rotation.y=0}car.add(p)})}
function nearest(){let best=null,bd=2.2;const see=(x,z,reach,o)=>{const d=Math.hypot(x-px,z-pz)-reach;if(d<bd){bd=d;best=o}};
 see(+car.position.x,+car.position.z,ride.reach,{own:1});parked.forEach(r=>see(+r.g.position.x,+r.g.position.z,r.reach,{r}));
 traffic.forEach(c=>c.g.visible&&see(+c.g.position.x,+c.g.position.z,c.len/2-.8,{c}));return best}
function act(){if(paused)return;
 if(!foot){if(Math.hypot(vx,vz)>2)return;foot=true;pa=h;px=car.position.x+Math.cos(h)*2.2;pz=car.position.z-Math.sin(h)*2.2}
 else{const n=nearest();if(!n)return;
  if(n.r){const g=n.r.g;sit(g,n.r);scene.remove(g);parked.splice(parked.indexOf(n.r),1)}
  if(n.c){traffic.splice(traffic.indexOf(n.c),1);sit(n.c.g,{top:[50,45,26][n.c.type],reach:n.c.len/2-.8,parts:[n.c.g]})}
  foot=false}
 vx=vz=steer=0;man.visible=foot;
 const q=k=>document.querySelector(`[data-k=${k}]`);q('G').textContent=foot?'Walk':'Gas';q('B').textContent=foot?'Back':'Brake';q('H').textContent=foot?'Run':'Drift';q('V').style.visibility=foot?'hidden':''}
function walk(dt){pa+=((K.L?1:0)-(K.R?1:0))*2.8*dt;const v=((K.G?1:0)-(K.B?1:0))*(K.H?6:2.4);px+=Math.sin(pa)*v*dt;pz+=Math.cos(pa)*v*dt;
 for(const[x,z,w,d]of solid){const dx=px-x,dz=pz-z,ox=w+.4-Math.abs(dx),oz=d+.4-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)px+=Math.sign(dx)*ox;else pz+=Math.sign(dz)*oz}}
 px=Math.max(-488,Math.min(488,px));pz=Math.max(-550,Math.min(488,pz));
 stride+=Math.abs(v)*dt*3.2;const s=v?Math.sin(stride)*.7:0;limbs.forEach((l,i)=>l.rotation.x=i==0||i==3?s:-s);man.position.set(px,0,pz);man.rotation.y=pa}
const use=document.createElement('button');use.style.cssText='width:auto;padding:0 14px';$('t').prepend(use);use.onclick=act;
addEventListener('keydown',e=>e.code=='KeyF'&&act());
const physics0=physics,camera0=camera,drive0=drive,sfx0=sfx;
physics=dt=>{if(foot){walk(dt);return 0}
 const spin=wheels.map(o=>o.w.rotation.x),f=physics0(dt);
 if(ride!==mine){ext.rotation.x=ext.rotation.z=0;wheels.forEach((o,i)=>{o.w.rotation.x=spin[i];o.piv.rotation.y=0})}
 const sp=Math.hypot(vx,vz);if(sp>ride.top){vx*=ride.top/sp;vz*=ride.top/sp}
 for(const r of parked){const dx=car.position.x-r.g.position.x,dz=car.position.z-r.g.position.z,q=Math.hypot(dx,dz);if(q>0&&q<2.8){car.position.x+=dx/q*(2.8-q);car.position.z+=dz/q*(2.8-q);vx*=.8;vz*=.8}}
 return f};
camera=dt=>{
 if(foot&&!paused){cam.position.lerp(want.set(px-Math.sin(pa)*5,2.8,pz-Math.cos(pa)*5),1-Math.exp(-7*dt));cam.lookAt(look.set(px,1.3,pz));if(cam.fov!=62){cam.fov=62;cam.updateProjectionMatrix()}ext.visible=true;cab.visible=false;ride.parts.forEach(p=>p.visible=true)}
 else{camera0(dt);if(ride!==mine){const inside=!ext.visible;ext.visible=true;cab.visible=false;ride.parts.forEach(p=>p.visible=!inside)}}
 const n=foot&&nearest(),label=foot?(n?(n.c?'Steal car':'Get in'):''):Math.hypot(vx,vz)<2?'Get out':'';
 use.textContent=label;use.style.visibility=label?'':'hidden'};
drive=(dt,t)=>{drive0(dt,t);const blocks=parked.map(r=>[+r.g.position.x,+r.g.position.z]);if(foot)blocks.push([px,pz]);
 for(const c of traffic)for(const[x,z]of blocks){const along=((c.ax?x:z)-c.p)*c.d,side=Math.abs((c.ax?z:x)-(c.ax?c.g.position.z:c.g.position.x));if(along>0&&along<c.len+4&&side<3)c.v=0}};
sfx=(k,f)=>{sfx0(k,f);if(foot&&snd)snd.e.g.gain.value=snd.e2.g.gain.value=0};

// Unstuck / Reset button (KeyX or Reset in pause menu)
function resetPos(){
  if(flying){jet.position.set(-8,0,158);jv=0;jy=Math.PI;jp=0;jet.rotation.set(0,jy,0)}
  else if(foot){px=0;pz=0;pa=Math.PI}
  else{car.position.set(0,0,12);h=Math.PI;vx=vz=steer=0}
  paused=false;$('menu').style.display='none';audio();
}
addEventListener('keydown',e=>e.code=='KeyX'&&resetPos());
const showReset0=show;
show=p=>{showReset0(p);if(!p)btn('pane','Reset to Avenue',resetPos)};
