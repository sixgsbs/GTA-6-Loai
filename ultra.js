// Ultra: Rainy Neon Times Square, High-Res Wet Puddle Reflections, Crowds, Minimap & Custom Skins
let wet=false,hiss;

// High-contrast glowing Times Square LED billboards
const adTex=(t,sub,a,b)=>tex(512,512,g=>{
 const q=g.createLinearGradient(0,0,512,512);q.addColorStop(0,a);q.addColorStop(1,b);
 g.fillStyle=q;g.fillRect(0,0,512,512);
 g.strokeStyle='#ffffff88';g.lineWidth=10;g.strokeRect(14,14,484,484);
 g.fillStyle='#ffffff33';for(let i=0;i<6;i++){g.beginPath();g.arc(R()*512,R()*360,30+R()*90,0,7);g.fill()}
 g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=16;
 g.font='900 68px system-ui';g.textAlign='center';g.fillText(t,256,260);
 g.font='700 30px system-ui';g.fillStyle='#ffe885';g.fillText(sub,256,330);
});

const boards=[
 ['BROADWAY','LIVE TONIGHT','#ff1f4b','#3a0010'],
 ['TIMES SQ','NEW YORK 24/7','#00e5ff','#041e42'],
 ['MIDNIGHT','DRIFT CLUB','#ff2bd6','#24004a'],
 ['EMPIRE','LUXURY MOTORS','#ffb300','#661000'],
 ['METRO','HYPERION','#35ff9a','#002c32'],
 ['ONE NYC','ULTRA EDITION','#ff4d2e','#1d2d5c']
].map(([t,sub,a,b])=>new THREE.MeshBasicMaterial({map:adTex(t,sub,a,b)}));

{
 const spots=boards.map(()=>[]);let n=0;
 sets.forEach(s=>s.l.forEach(([x,y,z,,w,h0,d])=>{
  if(Math.abs(x)>55||Math.abs(z)>400)return;
  const face=x-Math.sign(x)*(w/2+.75);
  for(let v=12;v<Math.min(y+h0/2-4,68);v+=12){
   spots[n++%6].push([face,v,z+(R()-.5)*4,-Math.sign(x)*Math.PI/2,d*(.55+R()*.4),10+R()*3.5,1]);
  }
 }));
 spots.forEach((l,i)=>inst(new THREE.PlaneGeometry(1,1),boards[i],l));

 const zebra=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=i*120,z=j*120,a=i?9:17,b=j?9:17;for(const s of[-1,1]){for(let o=1-a;o<a;o+=1.5)zebra.push([x+o,.068,z+s*(b+2.5),0,.7,1,3.6]);for(let o=1-b;o<b;o+=1.5)zebra.push([x+s*(a+2.5),.068,z+o,0,3.6,1,.7])}}
 inst(new THREE.BoxGeometry(1,.01,1),M('#e6e6e2',.4),zebra);

 const low=[];for(let k=0;k<650;k++){const e=k%3,x=e==2?R()*2000-1000:(e?1:-1)*(520+R()*520),z=e==2?540+R()*480:R()*1000-470,t=8+R()*R()*55;low.push([x,t/2,z,0,12+R()*16,t,12+R()*16])}
 inst(unit,facade(0,2,2),low);
}

// Pedestrians with umbrellas in the rain
const crowd=(g,m,n=60)=>{const o=new THREE.InstancedMesh(g,m,n);o.frustumCulled=false;scene.add(o);return o};
const coats=crowd(new THREE.CylinderGeometry(.2,.3,.85,8),M('#2a2f3a',.55)),faces=crowd(new THREE.SphereGeometry(.15,10,8),M('#b8835f',.8)),brollies=crowd(new THREE.ConeGeometry(.75,.34,10,1,true),M('#15171c',.25,.3,{side:2})),shins=crowd(new THREE.BoxGeometry(.14,.75,.16),M('#1a1c22',.7),120);
const peds=Array.from({length:60},(_,i)=>({x:(i%2?1:-1)*(18.3+R()*2.5),z:R()*600-300,v:(R()<.5?1:-1)*(1+R()*.8),s:R()*9}));
const put=(m,k,x,y,z,rx=0)=>{D.position.set(x,y,z);D.rotation.set(rx,0,0);D.scale.set(1,1,1);D.updateMatrix();m.setMatrixAt(k,D.matrix)};
function walkers(dt){peds.forEach((p,i)=>{p.z+=p.v*dt;if(Math.abs(p.z)>320)p.v*=-1;p.s+=dt*5;put(coats,i,p.x,1.18,p.z);put(faces,i,p.x,1.75,p.z);put(brollies,i,p.x,wet?2.25:-9,p.z);for(const s of[0,1]){const a=Math.sin(p.s+s*3.14)*.5;put(shins,i*2+s,p.x+(s-.5)*.22,.4,p.z+a*.3,-a)}});[coats,faces,brollies,shins].forEach(m=>m.instanceMatrix.needsUpdate=true)}

// Rain streaks
const rp=[],re=[];for(let i=0;i<2800;i++){const x=R()*60,y=R()*30,z=R()*60;rp.push(x,y,z,x,y,z);re.push(0,1)}
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));rainGeo.setAttribute('tip',new THREE.Float32BufferAttribute(re,1));
const rain=new THREE.LineSegments(rainGeo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},
vertexShader:'attribute float tip;uniform float t;void main(){vec3 p=position;p.xz=mod(p.xz-cameraPosition.xz,60.)-30.+cameraPosition.xz;p.y=mod(p.y-t*26.,30.)+tip*.75;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
fragmentShader:'void main(){gl_FragColor=vec4(.75,.84,.96,.32);}'}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);

// High-Resolution Wet Asphalt Puddle Reflections (mirrors billboards, headlights & supercars)
const wetRT=new THREE.WebGLRenderTarget(1024,1024);wetRT.texture.encoding=THREE.sRGBEncoding;
const sheet=mesh(new THREE.PlaneGeometry(240,240),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{map:{value:wetRT.texture},tm:{value:tm},t:{value:0}},
vertexShader:'uniform mat4 tm;varying vec4 v;varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;v=tm*q;gl_Position=projectionMatrix*viewMatrix*q;}',
fragmentShader:`uniform sampler2D map;uniform float t;varying vec4 v;varying vec3 w;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float p=n(w.xz*.15)*.65+n(w.xz*.65)*.35;vec4 u=v;u.xy+=(vec2(n(w.xz*5.+t*3.),n(w.xz*5.-t*3.))-.5)*mix(.028,.003,p)*v.w;
float k=mix(.32,.98,smoothstep(.36,.62,p))*(1.-smoothstep(65.,115.,distance(w,cameraPosition)));gl_FragColor=vec4(texture2DProj(map,u).rgb*k,1.);}`}),0,.1,0);
sheet.rotation.x=-Math.PI/2;sheet.visible=false;

function wetPass(){sheet.position.set(cam.position.x,.1,cam.position.z);mcam.fov=cam.fov;mcam.aspect=cam.aspect;mcam.near=cam.near;mcam.far=cam.far;mcam.updateProjectionMatrix();
 cam.getWorldDirection(dir);mcam.position.set(cam.position.x,.2-cam.position.y,cam.position.z);aim.copy(cam.position).add(dir);aim.y=.2-aim.y;mcam.lookAt(aim);mcam.updateMatrixWorld();
 tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
 sheet.visible=rain.visible=floor.visible=false;ren.setRenderTarget(wetRT);ren.render(scene,mcam);ren.setRenderTarget(null);sheet.visible=rain.visible=true}

const mirror0=mirror,setTime0=setTime,setQ0=setQ;
mirror=()=>{if(!wet){floor.visible=true;mirror0()}else if(cfg.q=='Ultra'||cfg.q=='High')wetPass()};
setTime=t=>{setTime0(t);if(t=='Sunset'){const u=sky.material.uniforms;u.hor.value.set('#ff8c3a');u.top.value.set('#23466e');scene.fog.color.set('#d98a5c')}if(wet&&t=='Night'){hemi.intensity=.95;scene.fog.color.set('#0b1326')}};
setQ=q=>{setQ0(q);const on=q=='Ultra'||q=='High';if(on!==wet){wet=on;setTime(on?'Night':'Sunset')}rain.visible=on;sheet.visible=on;road.roughness=on?.22:1;road.metalness=on?.45:.1;road.envMapIntensity=on?2.6:1;ren.toneMappingExposure=on?1.32:1};

// Outfits & Skins
const cloth=tex(64,64,g=>{g.fillStyle='#f5f1ea';g.fillRect(0,0,64,64);g.fillStyle='#b3161f';for(let y=0;y<64;y+=8)for(let x=(y/8%2)*8;x<64;x+=16)g.fillRect(x,y,7,7)},3,3);
Object.assign(LOOKS,{'Thobe White':['#f6f6f2','#f6f6f2','#15100c'],'Thobe Beige':['#cbb595','#cbb595','#15100c'],'Thobe Grey':['#9a9da3','#9a9da3','#15100c'],'Thobe Black':['#17181c','#17181c','#15100c'],'Night Agent':['#0d0e10','#101114','#100c0a'],'Ghost Bride':['#8d8270','#5f574a','#2a2520']});
{const red=M('#ffffff',.8,0,{map:cloth,side:2}),ink=M('#0b0b0b',.6),beard=M('#1a120d',1),strap=M('#4a2f1c',.6),pale=M('#cfc8bb',.7),blood=M('#7a0b10',.3),wax=M('#e8ddc0',.6),veil=M('#b9b0a0',.8,0,{transparent:true,opacity:.75,side:2});
const robe=(tag,geo,y)=>{const o=mesh(geo,M('#ffffff',.75,0,{side:2}),0,y,0,man);o.userData.r=0;return prop(tag,o)};
const add2=(tag,geo,m,x,y,z)=>prop(tag,mesh(geo,m,x,y,z,man)),box=(w,h0,d)=>new THREE.BoxGeometry(w,h0,d),ball=(r,a=Math.PI)=>new THREE.SphereGeometry(r,16,10,0,6.29,0,a),ring=(r,t)=>new THREE.TorusGeometry(r,t,8,24);
robe('Thobe',new THREE.CylinderGeometry(.24,.34,1.22,18),.69);
add2('Thobe',ball(.176,1.55),red,0,1.76,-.01);add2('Thobe',box(.34,.52,.05),red,0,1.52,-.17);for(const s of[-1,1])add2('Thobe',box(.05,.42,.16),red,s*.165,1.56,-.04);
for(const y of[1.845,1.875])add2('Thobe',ring(.15,.018),ink,0,y,-.01).rotation.x=Math.PI/2;add2('Thobe',ball(.085),beard,0,1.645,.075);
add2('Night Agent',box(.07,.78,.03),strap,0,1.2,.135).rotation.z=.62;add2('Night Agent',box(.36,.09,.29),ink,0,1.5,0);
robe('Ghost Bride',new THREE.LatheGeometry([[.66,0],[.6,.1],[.36,.45],[.2,.95],[.23,1.08]].map(p=>new THREE.Vector2(...p)),24),0);
add2('Ghost Bride',ball(.135),pale,0,1.72,.05);for(const s of[-1,1])add2('Ghost Bride',ball(.025),ink,s*.048,1.75,.18);add2('Ghost Bride',box(.07,.05,.02),blood,0,1.66,.18);
add2('Ghost Bride',new THREE.CylinderGeometry(.18,.36,.8,18,1,true,.9,4.5),veil,0,1.48,-.02);add2('Ghost Bride',ring(.16,.028),blood,0,1.86,0).rotation.x=Math.PI/2;
add2('Ghost Bride',new THREE.CylinderGeometry(.025,.03,.3,8),wax,.36,1.1,.24);add2('Ghost Bride',ball(.035),new THREE.MeshBasicMaterial({color:0xffb347}),.36,1.29,.24)}
applySkin=(fig,n)=>{fig.traverse(o=>{if(o.userData.r!==undefined)o.material.color.copy(C(LOOKS[n][o.userData.r]))});fig.children.forEach(o=>{if(o.userData.skin)o.visible=n.startsWith(o.userData.skin)})};

// Minimap
const mm=document.createElement('canvas');mm.width=mm.height=100;mm.style.cssText='position:fixed;left:50%;margin-left:-48px;top:calc(6px + env(safe-area-inset-top,0px));width:96px;height:96px;border-radius:12px;background:#000a;pointer-events:none';document.body.insertBefore(mm,$('menu'));const mg=mm.getContext('2d');
function drawMap(){const at=flying?jet.position:foot?man.position:car.position,turn=flying?jy:foot?pa:h;
 mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,100,100);mg.translate(50,50);mg.rotate(+turn);mg.scale(-.33,-.33);mg.translate(-at.x,-at.z);
 mg.fillStyle='#8a93a5';for(let i=-4;i<=4;i++){const w=i?18:34;mg.fillRect(i*120-w/2,-489,w,978);mg.fillRect(-489,i*120-w/2,978,w)}
 mg.fillStyle='#4dff88';friends.forEach(f=>{mg.beginPath();mg.arc(f.g.position.x,f.g.position.z,14,0,7);mg.fill()});
 mg.setTransform(1,0,0,1,50,50);mg.fillStyle='#35c8ff';mg.beginPath();mg.moveTo(0,-8);mg.lineTo(6,7);mg.lineTo(-6,7);mg.fill()}

function rainSound(){const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=snd.buf;n.loop=true;f.type='highpass';f.frequency.value=1800;n.connect(f);f.connect(g);g.connect(snd.out);n.start();return g}
const camera6=camera;camera=dt=>{camera6(dt);walkers(paused?0:dt);rain.material.uniforms.t.value=sheet.material.uniforms.t.value=time;
 boards.forEach((m,i)=>m.color.setScalar(.95+.25*Math.sin(time*(1+i*.4)+i*2)));mm.style.display=paused?'none':'';if(!paused)drawMap();
 if(snd&&!hiss)hiss=rainSound();if(hiss)hiss.gain.value=wet?.08:0};

// Launch directly into Ultra Rainy Neon Night mode like the screenshot!
setQ('Ultra');
setTime('Night');
show(page);
