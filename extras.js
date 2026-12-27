// sounds, friend battles, police, races, city extras
let AC,eng,egain,nbuf,radio=true,step=0,hp=100,stars=0,heat=0,msg='',until=0,shot=0,lastMoney=money,lastDown=0,then=0,siren=0;
function audio(){if(AC)return AC.resume();AC=new(window.AudioContext||webkitAudioContext)();
eng=AC.createOscillator();eng.type='sawtooth';const f=AC.createBiquadFilter();f.frequency.value=400;egain=AC.createGain();egain.gain.value=0;eng.connect(f);f.connect(egain);egain.connect(AC.destination);eng.start();
nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(beat,220)}
function env(src,dur,vol){const g=AC.createGain(),t=AC.currentTime;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);src.connect(g);g.connect(AC.destination);src.start(t);src.stop(t+dur)}
function tone(f,dur,type,vol,to){if(!AC)return;const o=AC.createOscillator();o.type=type;o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,AC.currentTime+dur);env(o,dur,vol)}
function noise(dur,vol,freq){if(!AC)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=nbuf;f.frequency.value=freq;s.connect(f);env({connect:g=>f.connect(g),start:t=>s.start(t),stop:t=>s.stop(t)},dur,vol)}
function beat(){if(!radio)return;const i=step++%16;if(i%4==0)tone(120,.18,'sine',.2,40);if(i%4==2)noise(.05,.05,8000);if(i%2==0)tone([55,55,65,49][(step>>4)%4]*(i%8==6?2:1),.18,'triangle',.09)}
addEventListener('pointerdown',audio);
const send=d=>conns.forEach(c=>c.open&&c.send(d)),toast=t=>{msg=t;until=Date.now()+3000},horn=()=>{tone(392,.5,'sawtooth',.1);tone(494,.5,'sawtooth',.08)};
function onfx(d){if(d.fx=='hit'&&d.to===id){hp-=d.dmg;noise(.15,.3,700)}else if(d.fx=='msg')toast(String(d.t));else if(d.fx=='horn')horn();else if(d.fx=='shot')noise(.2,.1,1500)}
$('horn').onpointerdown=()=>{audio();horn();send({fx:'horn'})};$('radio').onpointerdown=()=>radio=!radio;
const ui=document.createElement('div');ui.style.cssText='position:fixed;top:52px;width:100%;text-align:center;white-space:pre;pointer-events:none;text-shadow:0 1px 3px #000';document.body.append(ui);
function tag(h,n){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='bold 40px sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeText(n,128,46);x.fillStyle='#fff';x.fillText(n,128,46);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.position.y=2.8;s.scale.set(2.4,.6,1);h.add(s);h.tag=1}
// city: water, lamps, ferris wheel
mesh(new T.PlaneGeometry(3000,3000),0x1b4d7a,0,-1.05,0,S,{roughness:.3}).rotation.x=-P/2;
{const o=new T.Object3D,inst=(g,c,y)=>{const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:c}),64);for(let i=0;i<64;i++){o.position.set((i%8-4)*60+9,y,((i>>3)-4)*60+9);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.frustumCulled=false;S.add(m)};inst(new T.CylinderGeometry(.1,.15,5),0x333344,2.5);inst(new T.SphereGeometry(.4),0xffe9a8,5.2)}
const wheel=new T.Group;wheel.position.set(290,32,0);wheel.rotation.y=P/2;S.add(wheel);
mesh(new T.TorusGeometry(28,.6,8,48),0xff3d81,0,0,0,wheel,{emissive:0x801040});
for(let i=0;i<8;i++)box(.3,56,.3,0xffffff,0,0,0,wheel).rotation.z=i*P/8;
for(let i=0;i<12;i++)ball(2,0x00e5ff,Math.cos(i*P/6)*28,Math.sin(i*P/6)*28,0,wheel,{emissive:0x006080});
const mark=mesh(new T.CylinderGeometry(3,3,50,16,1,true),0xffee00,0,25,0,S,{transparent:true,opacity:.35,emissive:0xffaa00,side:T.DoubleSide});mark.castShadow=false;
const cop=car(1,0xf8fafc);box(1,.2,.4,0x2244ff,0,1.95,-.2,cop,{emissive:0x2244ff});cop.visible=false;
const dusk=S.background,night=new T.Color(0x0b1030);
function tick(ms){requestAnimationFrame(tick);const dt=Math.min((ms-then)/1000,.05)||0;then=ms;
myName=$('name').value.slice(0,10);
const day=.5+.5*Math.cos(ms/40000),dark=day<.3;sun.intensity=.15+1.3*day;ren.toneMappingExposure=.65+.35*day;S.background=dark?night:dusk;S.fog.color.set(dark?0x0b1030:0xf29e7a);wheel.rotation.z+=dt*.15;
if(egain){egain.gain.value=me.veh<0?0:.05;if(me.veh>=0)eng.frequency.value=50+Math.abs(V[me.veh].v)*4}
if(last!==shot){shot=last;const g=G[gi],dx=Math.sin(yaw),dz=Math.cos(yaw);noise(gi==2||gi==4?.35:.15,.25,gi==4?900:2200);send({fx:'shot'});
for(const k in others){const o=others[k],x=o.x-me.x,z=o.z-me.z,t=x*dx+z*dz;if(o.veh<0&&t>0&&t<g[5]&&Math.abs(x*dz-z*dx)<1.2){let d=2;while(d<t&&!hit(me.x+dx*d,1,me.z+dz*d,0))d++;if(d>=t)send({fx:'hit',to:k,dmg:[20,9,9,34,100][gi]})}}}
if(money>lastMoney){tone(880,.1,'square',.08);tone(1320,.25,'square',.06)}lastMoney=money;
for(const k in others){const o=others[k];if(!o.m.tag&&o.n)tag(o.m,String(o.n).slice(0,10));if((o.j|0)>job)job=o.j|0}
const mx=((job*7+3)%9-4)*60,mz=((job*5+6)%9-4)*60;mark.position.set(mx,25,mz);
if(Math.hypot(me.x-mx,me.z-mz)<5&&me.y<5&&$('menu').style.display=='none'){money+=300;save();job++;toast('+$300! Go to the next yellow light');send({fx:'msg',t:(myName||'A friend')+' won the race'})}
map.fillStyle='yellow';map.fillRect(47-clamp((mx-me.x)*.3,-40,40),47-clamp((mz-me.z)*.3,-40,40),6,6);
const down=npc.filter(c=>c.down>0).length;if(down>lastDown){stars=Math.min(3,stars+1);heat=20}lastDown=down;
heat-=dt;if(heat<=0)stars=0;const c=cop.position;
if(stars){if(!cop.visible)c.set(Math.round(me.x/60)*60,0,me.z+50);const x=me.x-c.x,z=me.z-c.z,l=Math.hypot(x,z),s=(13+stars*3)*dt;cop.rotation.y=Math.atan2(x,z);
if(l>3){if(!hit(c.x+x/l*s,0,c.z,1.2))c.x+=x/l*s;if(!hit(c.x,0,c.z+z/l*s,1.2))c.z+=z/l*s}if(l<5&&me.y<3)hp-=8*stars*dt;
if(ms>siren){siren=ms+450;tone((ms/450&1)?950:700,.4,'sine',.05)}}cop.visible=stars>0;
if(hp<=0){hp=100;stars=0;heat=0;me.veh=-1;me.x=0;me.y=0;me.z=4;toast('You got knocked out!');send({fx:'msg',t:(myName||'A friend')+' got knocked out'})}
hp=Math.min(100,hp+3*dt);ui.textContent=`❤ ${Math.ceil(hp)} ${'★'.repeat(stars)}\n${Date.now()<until?msg:''}`}
requestAnimationFrame(tick);
