let myName='',job=0;
const V=[];const addV=(m,x,z,r,max,fly)=>V.push({m,x,y:0,z,r,v:0,max,fly});
[0xffb703,0x0353a4,0x222228,0x9d0208,0xeeeeee,0x2dc653,0x7b2cbf].forEach((c,i)=>addV(car(i,c),i<4?-4:4,10+i%4*8,0,CARS[i][2]));
[[0xf1faee,60],[0xffb703,45],[0x667788,80],[0x3a86ff,50]].forEach(([c,m],i)=>addV(plane(c,i),[0,60,-60,120][i],-30,P,m,1));
const rt=new T.WebGLCubeRenderTarget(128),cc=new T.CubeCamera(1,500,rt);cc.position.set(0,3,0);cc.update(ren,S);paints.forEach(m=>m.envMap=rt.texture);

const traffic=[...Array(10)].map((_,i)=>({m:car(i%7,[0xff595e,0x1982c4,0xffca3a,0x8ac926][i%4]),line:[-180,-120,-60,60,120,180][i%6],p:rnd()*480-240,ax:i%2}));
const npc=[...Array(18)].map((_,i)=>({m:human(i%12,1),line:(i%7-3)*60+(i%2?10:-10),p:rnd()*400-200,ax:i%3>0,d:i%4<2?1:-1,down:0}));
const cash=[...Array(16)].map(()=>box(.9,.5,.2,0x2dff7a,(rnd()*9-4|0)*60,1,rnd()*440-220,S,{emissive:0x0a6630}));

const me={x:0,y:0,z:4,r:0,veh:-1,seat:0,k:0};me.m=null;
let money=500,owned=1,gi=0;try{const s=JSON.parse(localStorage.lr);money=+s[0]||0;owned=+s[1]||1}catch(e){}
const save=()=>{try{localStorage.lr=JSON.stringify([money,owned])}catch(e){}};
const dress=()=>{if(me.m)S.remove(me.m);me.k=+$('skin').value;me.m=human(me.k)};$('skin').onchange=dress;dress();

// multiplayer: the host relays messages, 4 players max
let peer,conns=[],others={},room='';const id=Math.random().toString(36).slice(2,8);
function recv(d){if(d.fx)return onfx(d);let o=others[d.id];if(!o)o=others[d.id]={m:human(d.k)};Object.assign(o,d,{at:Date.now()});if(d.p&&V[d.veh]){const v=V[d.veh];[v.x,v.y,v.z,v.r]=d.p}}
function wire(c,isHost){c.on('open',()=>{conns.push(c);if(isHost)c.send({w:V.map(v=>[v.x,v.y,v.z,v.r])});else $('menu').style.display='none'});
c.on('data',d=>{if(d.w){d.w.forEach((a,i)=>[V[i].x,V[i].y,V[i].z,V[i].r]=a);return}if(isHost)conns.forEach(o=>o!==c&&o.open&&o.send(d));recv(d)});
c.on('close',()=>conns=conns.filter(a=>a!==c))}
function start(mode){me.k=+$('skin').value;if(!me.m)me.m=human(me.k);
if(!mode){$('menu').style.display='none';return}
room=$('code').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(!room){$('msg').textContent='Type a room code first';return}
if(!window.Peer){$('msg').textContent='Multiplayer did not load. Check your internet and reload.';return}
if(peer)peer.destroy();$('msg').textContent='Connecting…';const h=mode=='host';
peer=h?new Peer('libertyrush-'+room):new Peer();
peer.on('open',()=>{if(h)$('menu').style.display='none';else wire(peer.connect('libertyrush-'+room),false)});
peer.on('connection',c=>{if(conns.length>=3)c.on('open',()=>c.close());else wire(c,true)});
peer.on('error',e=>$('msg').textContent='Could not connect: '+e.type)}
$('host').onclick=()=>start('host');$('join').onclick=()=>start('join');$('solo').onclick=()=>start();

// controls
let jx=0,jy=0,jid=null,lid=null,lx=0,yaw=0,looked=0;const hold={},joy=$('joy'),el=ren.domElement;
function jm(e){if(e.pointerId!==jid)return;const r=joy.getBoundingClientRect(),x=(e.clientX-r.left-60)/50,y=(e.clientY-r.top-60)/50,l=Math.max(1,Math.hypot(x,y));jx=x/l;jy=-y/l;$('knob').style.transform=`translate(${jx*35}px,${-jy*35}px)`}
joy.onpointerdown=e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)};joy.onpointermove=jm;
joy.onpointerup=joy.onpointercancel=()=>{jid=null;jx=jy=0;$('knob').style.transform=''};
el.onpointerdown=e=>{lid=e.pointerId;lx=e.clientX;el.setPointerCapture(lid)};
el.onpointermove=e=>{if(e.pointerId===lid){yaw-=(e.clientX-lx)*.007;lx=e.clientX;looked=Date.now()}};
el.onpointerup=el.onpointercancel=()=>lid=null;
['fire','up','dn'].forEach(i=>{const b=$(i);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);hold[i]=1};b.onpointerup=b.onpointercancel=()=>hold[i]=0});
$('gun').onpointerdown=()=>gi=(gi+1)%owned;
const atShop=()=>me.veh<0&&Math.hypot(me.x-SHOP.x,me.z-SHOP.z)<7;
$('buy').onpointerdown=()=>{const g=G[owned];if(atShop()&&g&&money>=g[1]){money-=g[1];gi=owned++;save()}};
$('car').onpointerdown=()=>{if(me.veh>=0){const v=V[me.veh];if(v.y>1)return;me.x=v.x+3*Math.cos(v.r);me.z=v.z-3*Math.sin(v.r);if(hit(me.x,0,me.z,.4)){me.x=v.x;me.z=v.z}v.v=0;me.veh=-1;me.y=0;return}
const i=V.findIndex(v=>v.y<1&&Math.hypot(v.x-me.x,v.z-me.z)<6);if(i<0)return;
const used=Object.values(others).filter(o=>o.veh===i).map(o=>o.seat),s=[0,1,2,3].find(n=>!used.includes(n));if(s>=0){me.veh=i;me.seat=s;yaw=V[i].r}};
const hit=(x,y,z,r)=>B.some(b=>Math.abs(x-b[0])<b[2]+r&&Math.abs(z-b[1])<b[3]+r&&y<b[4]);

let last=0;
function shoot(now){const g=G[gi];if(now-last<g[2])return;last=now;
for(let n=0;n<g[3];n++){const a=yaw+(Math.random()-.5)*g[4]*2,dx=Math.sin(a),dz=Math.cos(a);let d=2;while(d<g[5]&&!hit(me.x+dx*d,1,me.z+dz*d,0))d+=1;
let target;for(const c of npc){const x=c.m.position.x-me.x,z=c.m.position.z-me.z,t=x*dx+z*dz;if(!c.down&&t>0&&t<d&&Math.abs(x*dz-z*dx)<1.2){d=t;target=c}}
if(target){target.down=6;money+=50;save()}
const l=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(me.x,1.4,me.z),new T.Vector3(me.x+dx*d,1.4,me.z+dz*d)]),new T.LineBasicMaterial({color:0xffee88}));S.add(l);setTimeout(()=>{S.remove(l);l.geometry.dispose();l.material.dispose()},60)}}

function quality(){const q=$('q').selectedIndex;ren.setPixelRatio(Math.min(devicePixelRatio,[.7,1.2,2][q]));ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
sun.castShadow=q>0;sun.shadow.mapSize.setScalar(q>1?2048:1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}S.fog.far=[220,400,700][q]}
$('q').onchange=onresize=quality;quality();

const clock=new T.Clock,map=$('map').getContext('2d');let sent=0;
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime,now=Date.now();
if(me.veh<0){const s=Math.sin(yaw),c=Math.cos(yaw),dx=(s*jy-c*jx)*9*dt,dz=(c*jy+s*jx)*9*dt;
if(!hit(me.x+dx,0,me.z,.5))me.x=clamp(me.x+dx,-340,340);if(!hit(me.x,0,me.z+dz,.5))me.z=clamp(me.z+dz,-340,340);
if(hold.fire){shoot(now);me.r=yaw}else if(jx||jy)me.r=Math.atan2(dx,dz)}
else{const v=V[me.veh];if(me.seat===0){v.v+=jy*v.max*.6*dt;v.v=clamp(v.v*(1-.5*dt),-12,v.max);v.r-=jx*1.8*dt*clamp(v.v/10,-1,1);
if(v.fly){if(hold.up&&v.v>20)v.y=Math.min(150,v.y+14*dt);if(hold.dn||v.v<18)v.y=Math.max(0,v.y-12*dt)}
const x=v.x+Math.sin(v.r)*v.v*dt,z=v.z+Math.cos(v.r)*v.v*dt;if(hit(x,v.y,z,1.5))v.v*=-.3;else{v.x=clamp(x,-340,340);v.z=clamp(z,-340,340)}}
const a=me.seat%2?-.5:.5,b=me.seat<2?.3:-.7;me.x=v.x+a*Math.cos(v.r)+b*Math.sin(v.r);me.z=v.z-a*Math.sin(v.r)+b*Math.cos(v.r);me.y=v.y;me.r=v.r;
if(now-looked>1500)yaw+=Math.atan2(Math.sin(v.r-yaw),Math.cos(v.r-yaw))*3*dt}
for(const v of V){v.m.position.set(v.x,v.y,v.z);v.m.rotation.y=v.r;if(v.m.prop)v.m.prop.rotation.z=t*(v.v+3)}
if(me.m){me.m.visible=me.veh<0;me.m.position.set(me.x,me.y,me.z);me.m.rotation.y=me.r;walk(me.m,t,jx||jy);if(me.m.gi!==gi)holdGun(me.m,gi);if(hold.fire){me.m.arms[1].rotation.x=-P/2;me.m.elbows[1].rotation.x=0}}
for(const k in others){const o=others[k];if(now-o.at>4000){S.remove(o.m);delete others[k];continue}o.m.visible=o.veh<0;o.m.position.set(o.x,o.y,o.z);o.m.rotation.y=o.r;walk(o.m,t,o.mv);if(o.m.gi!==(o.g|0))holdGun(o.m,o.g|0)}
for(const c of traffic){c.p+=14*dt;if(c.p>240)c.p=-240;c.m.position.set(c.ax?c.p:c.line+4,0,c.ax?c.line-4:c.p);c.m.rotation.y=c.ax?P/2:0}
for(const c of npc){if(c.down){c.down=Math.max(0,c.down-dt)}else{c.p+=c.d*2*dt;if(Math.abs(c.p)>220)c.d=-Math.sign(c.p)}
c.m.position.set(c.ax?c.p:c.line,c.down?.3:0,c.ax?c.line:c.p);c.m.rotation.set(c.down?-P/2:0,c.ax?c.d*P/2:c.d>0?0:P,0,'YXZ');walk(c.m,t*.5,!c.down);c.m.visible=Math.hypot(c.m.position.x-me.x,c.m.position.z-me.z)<110}
for(const c of cash){c.rotation.y=t*3;if(Math.hypot(c.position.x-me.x,c.position.z-me.z)<2&&me.y<3){money+=100;save();c.position.set((Math.random()*9-4|0)*60,1,Math.random()*440-220)}}
if(now-sent>80){sent=now;const v=V[me.veh];const d={id,g:gi,n:myName,j:job,k:me.k,x:me.x,y:me.y,z:me.z,r:me.r,mv:!!(jx||jy),veh:me.veh,seat:me.seat,p:v&&me.seat===0?[v.x,v.y,v.z,v.r]:null};conns.forEach(c=>c.open&&c.send(d))}
const dist=me.veh<0?7:V[me.veh].fly?18:11,s=Math.sin(yaw),c=Math.cos(yaw);
cam.position.set(me.x-s*dist,me.y+(me.veh<0?3.5:5),me.z-c*dist);cam.lookAt(me.x+s*8,me.y+1.8,me.z+c*8);
const menu=$('menu').style.display!='none';document.body.classList.toggle('m',menu);if(menu){cam.position.set(me.x+Math.sin(t*.6)*4,2.5,me.z+Math.cos(t*.6)*4);cam.lookAt(me.x,.5,me.z)}
sun.position.set(me.x+60,90,me.z+40);sun.target.position.set(me.x,0,me.z);
$('hud').textContent=`$${money}\n${G[gi][0]}${room?`\nRoom ${room} · ${Object.keys(others).length+1}/4`:''}${me.veh>=0?`\nSeat ${me.seat+1}/4${me.seat?'':' (driver)'}`:''}${atShop()&&G[owned]?`\nBUY ${G[owned][0]} $${G[owned][1]}`:''}`;
map.clearRect(0,0,100,100);const dot=(x,z,col)=>{map.fillStyle=col;map.fillRect(48-(x-me.x)*.3,48-(z-me.z)*.3,4,4)};
dot(SHOP.x,SHOP.z,'red');V.forEach(v=>dot(v.x,v.z,v.fly?'white':'orange'));Object.values(others).forEach(o=>dot(o.x,o.z,'cyan'));dot(me.x,me.z,'lime');
ren.render(S,cam)}
loop();
