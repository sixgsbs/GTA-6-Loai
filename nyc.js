// New York: landmarks, taxis, rides for friends, joystick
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
