// touch, keyboard, mouse and camera
let pitch=0,ly=0,ox=0,oy=0;const keys={};
const stick=(x,y)=>{const l=Math.max(1,Math.hypot(x,y));jx=x/l;jy=-y/l;$('knob').style.transform=`translate(${jx*35}px,${-jy*35}px)`};
const look=(x,y)=>{yaw-=x*.006;pitch=clamp(pitch-y*.004,-.35,.6);looked=Date.now()};
el.onpointerdown=e=>{if(e.pointerType=='mouse'){if(document.pointerLockElement===el)hold.fire=1;else el.requestPointerLock();return}
el.setPointerCapture(e.pointerId);
if(e.clientX<innerWidth*.45&&jid===null){jid=e.pointerId;ox=e.clientX;oy=e.clientY;joy.style.left=ox-60+'px';joy.style.top=oy-60+'px';joy.style.bottom='auto'}else{lid=e.pointerId;lx=e.clientX;ly=e.clientY}};
el.onpointermove=e=>{if(e.pointerId===jid)stick((e.clientX-ox)/50,(e.clientY-oy)/50);else if(e.pointerId===lid){look(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY}};
el.onpointerup=el.onpointercancel=e=>{if(e.pointerType=='mouse')hold.fire=0;if(e.pointerId===jid){jid=null;stick(0,0)}if(e.pointerId===lid)lid=null};
addEventListener('mousemove',e=>{if(document.pointerLockElement===el)look(e.movementX*.5,e.movementY*.5)});
function keyMove(){const k=(a,b)=>keys[a]||keys[b]?1:0;stick(k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),k('KeyS','ArrowDown')-k('KeyW','ArrowUp'))}
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'||e.repeat)return;keys[e.code]=1;keyMove();
const b={KeyE:'car',KeyQ:'gun',KeyB:'buy',KeyH:'horn',KeyM:'radio'}[e.code];if(b)$(b).onpointerdown();
if(e.code=='Space')hold.fire=1;if(e.code=='KeyR')hold.up=1;if(e.code=='KeyC')hold.dn=1});
addEventListener('keyup',e=>{keys[e.code]=0;keyMove();if(e.code=='Space')hold.fire=0;if(e.code=='KeyR')hold.up=0;if(e.code=='KeyC')hold.dn=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;stick(0,0);hold.fire=hold.up=hold.dn=0});
const want=new T.Vector3;
function camRig(dt){const foot=me.veh<0,max=foot?6.5:V[me.veh].fly?18:11,s=Math.sin(yaw),c=Math.cos(yaw);
let d=1.5;while(d<max&&!hit(me.x-s*(d+.5),me.y+3,me.z-c*(d+.5),.4))d+=.5; // stay out of walls
want.set(me.x-s*d,me.y+(foot?3.2:5),me.z-c*d);cam.position.lerp(want,1-Math.exp(-dt*14));
cam.lookAt(me.x+s*8,me.y+1.8+pitch*9,me.z+c*8)}
