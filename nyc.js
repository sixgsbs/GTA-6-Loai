// New York: landmarks, taxis, rides for friends, joystick
{const stone=M('#d8d0bd',.55,.25),steel=M('#dfe6ee',.2,.9),copper=M('#5fa893',.6,.3),cableM=M('#333942',.4,.8),grass=M('#4f7a35',1),gold=M('#ffd34d',.3,.6,{emissive:C('#ffa000')});
const block=(w,h,d,m,x,y,z)=>{const o=B(w,h,d,m,x,y+h/2,z);o.castShadow=true;return o};
// Empire State style tower
let y=0;const es=facade(1,3,5);for(const[s,t]of[[40,60],[30,80],[22,60],[14,28],[8,14]]){block(s,t,s,es,60,y,-60);y+=t}Cy(.3,2.2,44,8,steel,60,y+22,-60);
// Chrysler style crown
block(30,130,30,facade(2,3,8),180,0,-60);add(180,-60,36,36);for(let k=0;k<6;k++)Cy((14-k*2.2)*.6,14-k*2.2,11,8,steel,180,135+k*9,-60);Cy(.15,1.4,36,6,steel,180,200,-60);
// One World Trade style
Cy(10,19,190,4,facade(2,2,9),-456,95,60).rotation.y=Math.PI/4;Cy(.3,1.5,50,6,steel,-456,215,60);add(-456,60,28,28);
// Times Square billboards
block(40,80,40,facade(3,3,6),-60,0,-60);add(-60,-60,56,56);
const ads=[['BROADWAY','#d6213a'],['PIZZA 24/7','#f57c00'],['TIMES SQ','#1557d6'],['JAZZ CLUB','#7b1fa2'],['HOT DOGS','#0a8f4a'],['NEW YORK','#111111']].map(([t,c])=>new THREE.MeshBasicMaterial({map:tex(256,96,g=>{g.fillStyle=c;g.fillRect(0,0,256,96);g.fillStyle='#fff';g.font='900 40px system-ui';g.textAlign='center';g.fillText(t,128,62)})}));
for(let f=0;f<4;f++)for(let k=0;k<3;k++){const a=f*Math.PI/2;mesh(new THREE.PlaneGeometry(34,11),ads[(f*2+k)%6],-60+Math.sin(a)*20.3,9+k*15,-60+Math.cos(a)*20.3).rotation.y=a}
// Statue of Liberty
Cy(34,38,4,24,grass,260,1,-700);block(16,22,16,stone,260,3,-700);Cy(2.6,6.5,22,12,copper,260,36,-700);mesh(new THREE.SphereGeometry(2.6,16,12),copper,260,49,-700);
for(let k=-3;k<=3;k++)Cy(0,.45,3,6,copper,260+Math.sin(k*.4)*3.4,49+Math.cos(k*.4)*3.4,-700).rotation.z=-k*.4;
Cy(.8,1,13,8,copper,263.8,49,-700).rotation.z=-.45;mesh(new THREE.SphereGeometry(1.6,12,10),gold,267,56,-700);
// Brooklyn Bridge and the far shore
flat(30,330,road,0,.03,-650);const up=new V(0,1,0);
const cable=(a,b)=>{const v=b.clone().sub(a),o=Cy(.18,.18,v.length(),5,cableM,0,0,0);o.position.copy(a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(up,v.normalize())};
for(const z of[-590,-720]){for(const x of[-17,0,17])block(x?5:2,x?62:40,7,stone,x,x?0:22,z);block(39,9,8,stone,0,62,z);hard.push([0,z,20,4,71])}
for(const x of[-16,16]){const p=[[4,-520],[66,-590],[12,-655],[66,-720],[4,-790]].map(([h2,z])=>new V(x,h2,z));for(let i=0;i<4;i++)cable(p[i],p[i+1])}
for(let k=-3;k<=3;k++){const t=28+R()*50;block(26,t,20,facade(k&1,2,3),k*34,0,-850);hard.push([k*34,-850,13,10,t])}
// Central Park
const trunks=[],crowns=[];for(const z of[60,180]){flat(96,96,grass,-180,.08,z);for(let i=0;i<45;i++){const x=-225+R()*90,v=z-45+R()*90;trunks.push([x,2,v]);crowns.push([x,5.5,v,R()*6])}}
flat(34,24,water,-190,.12,55);inst(new THREE.CylinderGeometry(.3,.5,4,6),M('#5b4330',1),trunks,1);inst(new THREE.IcosahedronGeometry(3,1),M('#3f6b2f',.95,0,{flatShading:true}),crowns,1);
// rooftop water towers
const tank=[],cap=[],leg=[];sets.forEach(s=>s.l.forEach(([x,h0,z,,w,t],n)=>{if(t<70&&n%3==0&&Math.abs(x)<500&&Math.abs(z)<500){const r=h0+t/2,a=x-w*.2;leg.push([a,r+1,z,0,3,2,3]);tank.push([a,r+3.8,z]);cap.push([a,r+6.3,z])}}));
inst(unit,cableM,leg);inst(new THREE.CylinderGeometry(2.3,2.3,3.6,10),M('#7b5638',.9),tank);inst(new THREE.ConeGeometry(2.6,1.6,10),cableM,cap);
// taxi roof signs
traffic.forEach((c,i)=>{if(i%6<3&&c.type<2)B(.75,.28,.36,gold,0,c.type?2.12:1.73,-.2,c.g)})}
// Elevated NYC subway: steel viaduct, station sign and classic subway cars.
{
 const steel=M('#414b56',.42,.82),rail=M('#aeb7c0',.3,.9),subwayRed=M('#d52b32',.35,.35),subwaySilver=M('#c7cbd0',.3,.8),windowM=M('#172d40',.18,.7);
 for(let z=-420;z<=420;z+=60){
  B(.9,8,.9,steel,-120,4,z);
  B(9,.38,.7,steel,-120,7.8,z);
 }
 for(const x of[-122.1,-117.9]){
  B(.22,.22,920,rail,x,8.15,0);
  B(.12,.3,920,steel,x,8.38,0);
 }
 // Three connected cars are kept static to stay light on mobile devices.
 for(let n=0;n<3;n++){
  const z=-22+n*19,g=new THREE.Group();scene.add(g);
  B(3,2.65,17,subwaySilver,-120,10.1,z,g);
  B(2.75,.18,16.7,subwayRed,-120,8.9,z,g);
  B(2.9,.16,16.7,subwayRed,-120,11.42,z,g);
  for(const side of[-1,1]){
   for(let k=-3;k<=3;k++){
    B(.045,.86,1.45,windowM,-120+side*1.51,10.45,z+k*2.1,g);
    B(.055,.92,.09,rail,-120+side*1.54,10.45,z+k*2.1,g);
   }
   for(const k of[-7.2,7.2])B(.055,1.65,.12,steel,-120+side*1.53,10.15,z+k,g);
  }
  B(2.8,.12,.35,steel,-120,11.53,z-8.1,g);
  B(2.8,.12,.35,steel,-120,11.53,z+8.1,g);
  B(1.1,.35,.06,subwayRed,-120,10.05,z-8.54,g);
  g.traverse(o=>o.castShadow=true);
 }
 // MTA-style station marker above the sidewalk.
 const sign=M('#123d70',.35,.25),white=M('#f5f4ed',.45);
 B(.18,5,.18,steel,-108,2.5,0);
 B(1.7,1.15,.18,sign,-108,5.3,0);
 B(1.25,.08,.2,white,-108,5.3,.11);
 mesh(new THREE.CircleGeometry(.24,24),white,-108,5.3,.13);
}
// joystick: steer, walk and fly with one thumb
const pad=document.createElement('div'),knob=document.createElement('div');
pad.style.cssText='position:fixed;left:calc(18px + env(safe-area-inset-left,0px));bottom:16px;z-index:2;width:136px;height:136px;border-radius:50%;background:#0006;border:2px solid #fff6;touch-action:none';
knob.style.cssText='position:absolute;left:38px;top:38px;width:60px;height:60px;border-radius:50%;background:#fffd;pointer-events:none';pad.appendChild(knob);document.body.insertBefore(pad,$('menu'));$('l').style.display='none';
let finger=null,riding=null,seat=0;
function stick(x,y){knob.style.transform=`translate(${x*44}px,${y*44}px)`;K.x=Math.abs(x)<.08?0:x*Math.abs(x)**.4;K.L=x<-.3;K.R=x>.3;K.U=y<-.4;K.D=y>.4;if(foot&&!flying){K.G=K.U;K.B=K.D}}
function moveStick(e){if(e.pointerId!==finger)return;const r=pad.getBoundingClientRect(),x=(e.clientX-r.left-68)/50,y=(e.clientY-r.top-68)/50,m=Math.max(1,Math.hypot(x,y));stick(x/m,y/m)}
pad.onpointerdown=e=>{e.preventDefault();finger=e.pointerId;pad.setPointerCapture(finger);moveStick(e)};pad.onpointermove=moveStick;
pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===finger){finger=null;stick(0,0)}};
// rides: a driver plus three friends, in the car or on the plane
const SEATS={car:[[-.4,.35,-.15],[.46,.55,-1.25],[-.46,.55,-1.25]],jet:[[0,2.05,1.4],[0,2.05,-.2],[0,2.05,-1.8]]};
function vehicle(id){if(peer&&id===peer.id)return flying?[jet,'jet']:[car,'car'];const f=friends.get(id);return f?f.e&&f.e.m==2?[f.jet,'jet']:[f.g,'car']:null}
function sitIn(o,v,n){v[0].updateMatrixWorld();o.position.copy(v[0].localToWorld(tmp.set(...(SEATS[v[1]][n]||SEATS[v[1]][0]))));o.quaternion.copy(v[0].quaternion);o.scale.setScalar(.8);o.children.forEach(c=>{if(c.userData.limb<2)c.rotation.x=-1.5})}
function stand(o){o.scale.setScalar(1);o.rotation.set(0,0,0);o.children.forEach(c=>{if(c.userData.limb<2)c.rotation.x=0})}
const freeSeat=id=>{const used=[...friends.values()].filter(f=>f.e&&f.e.r===id).map(f=>f.e.q);return[0,1,2].find(n=>!used.includes(n))};
function rideable(){if(!foot||flying||riding)return;for(const id of friends.keys()){const v=vehicle(id),q=v[0].position;if(Math.hypot(q.x-px,q.z-pz)<(v[1]=='jet'?10:4.5)&&freeSeat(id)!==undefined)return id}}
const physics4=physics,camera4=camera,act4=act,extra4=extra;
extra=()=>({...extra4(),r:riding,q:seat});
physics=dt=>{if(!riding)return physics4(dt);const v=friends.has(riding)&&vehicle(riding);if(v){px=v[0].position.x;pz=v[0].position.z}else{riding=null;stand(man)}return 0};
act=()=>{if(paused)return;if(riding){px+=3.5;riding=null;stand(man);return}const id=rideable();if(id!==undefined){seat=freeSeat(id);riding=id;return}act4()};
camera=dt=>{camera4(dt);
 friends.forEach(f=>{if(!f.fig||!f.e)return;const v=f.e.r&&vehicle(f.e.r);if(v){f.fig.visible=true;sitIn(f.fig,v,f.e.q)}else if(f.fig.scale.x!==1){stand(f.fig);f.fig.position.set(f.e.x,f.e.y,f.e.z)}});
 const v=riding&&vehicle(riding);
 if(v&&!paused){man.visible=true;sitIn(man,v,seat);const o=v[0],a=o.rotation.y,air=v[1]=='jet',far=air?19:8;cam.position.lerp(want.set(o.position.x-Math.sin(a)*far,o.position.y+(air?6:3),o.position.z-Math.cos(a)*far),1-Math.exp(-6*dt));cam.lookAt(look.set(o.position.x,o.position.y+1.5,o.position.z))}
 if(riding||rideable()!==undefined){use.textContent=riding?'Get out':'Ride';use.style.visibility=''}};
