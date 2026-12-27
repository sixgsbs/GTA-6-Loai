const $=id=>document.getElementById(id),V=THREE.Vector3,R=Math.random;
const ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
document.body.prepend(ren.domElement);
ren.outputEncoding=THREE.sRGBEncoding;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const SC=THREE.ShaderChunk;
SC.fog_pars_vertex='#ifdef USE_FOG
varying vec2 vF;
#endif';
SC.fog_vertex=`#ifdef USE_FOG
vec4 fw=vec4(transformed,1.);
#ifdef USE_INSTANCING
fw=instanceMatrix*fw;
#endif
vF=vec2(-mvPosition.z,(modelMatrix*fw).y);
#endif`;
SC.fog_pars_fragment='#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec2 vF;
#endif';
SC.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear*.2,fogFar,vF.x*(.5+exp(-max(vF.y,0.)/35.))));
#endif`;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,.1,3500);
scene.fog=new THREE.Fog(0,150,1100);
const C=h=>new THREE.Color(h).convertSRGBToLinear();
const M=(h,r=.7,m=0,o={})=>new THREE.MeshStandardMaterial({color:C(h),roughness:r,metalness:m,...o});
const mesh=(g,m,x=0,y=0,z=0,p=scene)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o};
const B=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
const Cy=(a,b,h,n,m,x,y,z,p)=>mesh(new THREE.CylinderGeometry(a,b,h,n),m,x,y,z,p);
const D=new THREE.Object3D();D.rotation.order='YXZ';
function inst(g,m,list,shadow){const o=new THREE.InstancedMesh(g,m,list.length);list.forEach((a,i)=>{const[x,y,z,ry=0,sx=1,sy=1,sz=1]=a;D.position.set(x,y,z);D.rotation.set(0,ry,0);D.scale.set(sx,sy,sz);D.updateMatrix();o.setMatrixAt(i,D.matrix)});o.castShadow=o.receiveShadow=!!shadow;o.frustumCulled=false;scene.add(o);return o}

// sky and light
const sky=new THREE.Mesh(new THREE.SphereGeometry(2400,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color()},hor:{value:new THREE.Color()},sc:{value:new THREE.Color()},sd:{value:new V()}},
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform vec3 top,hor,sc,sd;varying vec3 d;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.;a*=.5;}return v;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,sd),0.);
vec3 c=mix(mix(hor*vec3(.75,.85,1.08),hor*vec3(1.12,1.,.8),s*s),top,pow(y,.45));
c+=sc*(smoothstep(.9993,.9997,s)*4.+pow(s,180.)*.7+pow(s,6.)*.25*(1.-y));
vec2 p=v.xz/(y+.12)*vec2(1.1,2.3);float k=fbm(p),cl=smoothstep(.46,.76,k)*smoothstep(.02,.16,v.y);
float e=clamp((k-fbm(p+sd.xz*.25))*4.+.45,0.,1.);
vec3 cc=mix(mix(top,hor,.55)*.85,mix(hor,sc,.6)*1.2,clamp(e*.75+s*s*s*.3,0.,1.));
gl_FragColor=vec4(mix(c,cc,cl*.88),1.);}`}));
scene.add(sky);
const hemi=new THREE.HemisphereLight(0xffffff,0x8a7358,.6),sun=new THREE.DirectionalLight(0xffffff,2);
scene.add(hemi,sun,sun.target);
const sc=sun.shadow.camera;sc.left=sc.bottom=-55;sc.right=sc.top=55;sc.far=400;sun.shadow.bias=-.0006;sun.shadow.normalBias=.3;

// textures
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.repeat.set(rx,ry);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const noise=(base,n)=>(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=R()<.5?'#ffffff12':'#0000001c';g.fillRect(R()*w,R()*h,2,2)}};
const pane=(k,x,y)=>[x+(k==2?6:2),y+(k==1?2:7),k==2?20:29,k==1?28:22];
const each=fn=>{for(let y=0;y<256;y+=32)for(let x=0;x<256;x+=32)fn(x,y)};
const win=(frame,glass,k)=>g=>{
 // Stone, concrete or metal facade with deep window recesses and layered glazing.
 g.fillStyle=frame;g.fillRect(0,0,256,256);
 const shade=g.createLinearGradient(0,0,256,0);shade.addColorStop(0,'#00000022');shade.addColorStop(.5,'#ffffff12');shade.addColorStop(1,'#00000030');g.fillStyle=shade;g.fillRect(0,0,256,256);
 each((x,y)=>{
  const r=pane(k,x,y),[wx,wy,ww,wh]=r;
  g.fillStyle='#101923';g.fillRect(wx-2,wy-2,ww+4,wh+4);
  const q=g.createLinearGradient(wx,wy,wx+ww,wy+wh);
  q.addColorStop(0,'#d9e9f3');q.addColorStop(.16,'#7799ae');q.addColorStop(.52,glass);q.addColorStop(.82,'#203b50');q.addColorStop(1,'#0b1723');
  g.fillStyle=q;g.fillRect(wx,wy,ww,wh);
  g.fillStyle='#ffffff30';g.beginPath();g.moveTo(wx+2,wy+2);g.lineTo(wx+ww*.34,wy+2);g.lineTo(wx+ww*.12,wy+wh*.72);g.lineTo(wx+2,wy+wh*.88);g.fill();
  g.fillStyle='#ffffff55';g.fillRect(wx,wy,ww,2);g.fillRect(wx,wy,2,wh);
  g.fillStyle='#07111b';g.fillRect(wx+ww-2,wy,2,wh);g.fillRect(wx,wy+wh-2,ww,2);
  if(k===1){g.fillStyle='#ffffff35';g.fillRect(wx+ww*.48,wy,1,wh)}
 });
 for(let y=0;y<256;y+=32){
  g.fillStyle='#00000055';g.fillRect(0,y+29,256,3);
  g.fillStyle='#ffffff28';g.fillRect(0,y,256,2);
 }
 if(!k){g.fillStyle=frame;g.fillRect(0,0,10,256);g.fillRect(123,0,10,256)}
 // Subtle horizontal floor bands make tall towers read as separate storeys.
 g.fillStyle='#00000018';for(let y=31;y<256;y+=64)g.fillRect(0,y,256,1);
};
const orm=k=>g=>{g.fillStyle='rgb(0,215,20)';g.fillRect(0,0,256,256);g.fillStyle='rgb(0,28,190)';each((x,y)=>g.fillRect(...pane(k,x,y)))};
const lit=g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);each((x,y)=>{if(R()<.35){g.fillStyle=R()<.8?'#ffc978':'#bfe0ff';g.fillRect(x+3,y+7,26,20)}})};

// tileable noise, then colour, normal and roughness maps from it
const hsh=(x,y)=>{const q=Math.sin(x*127.1+y*311.7)*43758.5453;return q-Math.floor(q)};
function vn(x,y,p){const i=x|0,j=y|0,f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hsh((i+a)%p,(j+b)%p);return(h(0,0)*(1-u)+h(1,0)*u)*(1-v)+(h(0,1)*(1-u)+h(1,1)*u)*v}
function maps(k,rx,ry){const n=128,H=[];for(let i=0;i<n*n;i++){const x=i%n/n,y=(i/n|0)/n;H[i]=vn(x*8,y*8,8)*.5+vn(x*32,y*32,32)*.3+vn(x*64,y*64,64)*.2}
 const at=(x,y)=>H[(y+n)%n*n+(x+n)%n];
 const make=fn=>tex(n,n,g=>{const d=g.createImageData(n,n);for(let i=0;i<n*n;i++)d.data.set(fn(i%n,i/n|0,i),i*4);g.putImageData(d,0,0)},rx,ry);
 const grey=(a,b)=>(x,y,i)=>{const v=a+H[i]*b;return[v,v,v,255]};
 const normalMap=make((x,y)=>{const dx=(at(x-1,y)-at(x+1,y))*k,dy=(at(x,y+1)-at(x,y-1))*k,l=Math.hypot(dx,dy,1);return[128+127*dx/l,128+127*dy/l,128+127/l,255]});
 const roughnessMap=make(grey(110,145));normalMap.encoding=roughnessMap.encoding=THREE.LinearEncoding;
 return{map:make(grey(150,105)),normalMap,roughnessMap}}
// ground, roads, sea
const flat=(w,d,m,x,y,z,ry=0)=>{const o=mesh(new THREE.PlaneGeometry(w,d),m,x,y,z);o.rotation.set(-Math.PI/2,0,ry);o.receiveShadow=true;return o};
flat(2200,1540,M('#8f8d87',1,0,maps(3,220,154)),0,-.05,270);
const sea=maps(3,90,90).normalMap,water=M('#14708a',.12,.55,{normalMap:sea});
flat(5000,2000,water,0,-.6,-1500);
const road=M('#5a5a60',1,.1,maps(5,3,120));
const lines=[],N=4,S=120,kerb=M('#d8d0c0',.8);
for(let i=-N;i<=N;i++){const w=i?18:34,p=i*S;
 flat(w,978,road,p,.02,0);flat(w,978,road,0,.03,p,Math.PI/2);
 for(let s=-470;s<470;s+=12)if(Math.abs(s-Math.round(s/S)*S)>20){lines.push([p,.06,s],[s,.06,p,Math.PI/2]);if(!i)lines.push([-9,.06,s],[9,.06,s])}}
inst(new THREE.BoxGeometry(.25,.01,5),M('#eee6d0',.6),lines);
flat(1100,60,M('#9a9890',1),0,-.02,-525);

// buildings
const solid=[],buildingList=[],destroyedSolids=new Set(),collapseDebris=[];const add=(x,z,w,d)=>solid.push([x,z,w/2,d/2]);
const styles=[['#9a4b36','#2c3e50',2],['#cfc6b4','#3c5368',2],['#6f8799','#1f5f8a',1],['#3a3f47','#243447',0]].map(([f,c,k])=>{const o=tex(256,256,orm(k));o.encoding=THREE.LinearEncoding;const n=tex(256,256,g=>{g.fillStyle='rgb(128,128,255)';g.fillRect(0,0,256,256);each((x,y)=>{const[a,b,w,h]=pane(k,x,y),r=(c,...q)=>{g.fillStyle=c;g.fillRect(...q)};r('rgb(205,128,220)',a,b,3,h);r('rgb(50,128,220)',a+w-3,b,3,h);r('rgb(128,50,220)',a,b,w,3);r('rgb(128,205,220)',a,b+h-3,w,3)})});n.encoding=THREE.LinearEncoding;return[tex(256,256,win(f,c,k)),tex(256,256,lit),o,n]});
const glow=[];
function facade(i,rx,ry){const[a,b,o,n]=styles[i].map(t=>{const c=t.clone();c.repeat.set(rx,ry);c.needsUpdate=true;return c});const m=M('#ffffff',1,1,{map:a,emissiveMap:b,emissive:0xffffff,roughnessMap:o,metalnessMap:o,normalMap:n,envMapIntensity:1.3});glow.push(m);return m}
const podiums=[],crowns=[],spires=[];
const sets=[],roofs=[];for(let s=0;s<4;s++)for(const h of[18,55,120])sets.push({h,m:facade(s,2,h/24),l:[]});
const palms=[],poles=[];
for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){const cx=i*S+60,cz=j*S+60;
 const marina=i<=-3&&j<=-1,special=(i==0&&j==-1)||(i==-1&&j==-1)||(i==1&&j==1)||(i==1&&j==-1)||(i==-2&&(j==0||j==1));
 flat(96,96,kerb,cx+(i==0?4:i==-1?-4:0),.04,cz);
 if(special)continue;
 if(marina&&i==-3){flat(92,104,water,cx,.09,cz);add(cx,cz,92,92);for(let k=0;k<6;k++){const bx=cx-30+R()*60,bz=cz-40+k*16;B(3,1.6,9,M('#fff',.3),bx,.8,bz);B(2,1,4,M('#223',.2),bx,2,bz)}continue}
 const downtown=Math.abs(cx)<200&&Math.abs(cz)<250||marina,home=j>=2;
 for(const dx of[-22,22])for(const dz of[-22,22]){
  const t=home?0:downtown?(R()<.6?2:1):(R()<.7?1:0),si=R()*4|0,s=sets[si*3+t],w=18+R()*12,d=18+R()*12,hs=.75+R()*.5;
  const bx=cx+dx,bz=cz+dz,bh=s.h*hs,obstacle=[bx,bz,(w+4)/2,(d+4)/2],bi=s.l.length;s.l.push([bx,bh/2,bz,0,w,bh,d]);solid.push(obstacle);buildingList.push({x:bx,z:bz,w,d,h:bh,s,index:bi,obstacle,destroyed:false});
  const x=cx+dx,z=cz+dz;let top=s.h*hs,f=1;podiums.push([x,3.5,z,0,w+4,7,d+4]);
  if(t){const th=top*.22;f=.72;sets[si*3+t-1].l.push([x,top+th/2,z,0,w*f,th,d*f]);top+=th}
  const q=R();if(t&&q<.3)crowns.push([x,top+8,z,0,w*f,16,d*f]);else{roofs.push([x,top+1.5,z,0,w*.4,3,d*.4]);if(t==2&&q<.6)spires.push([x,top+14,z,0,1,24,1])}}
 for(let k=-36;k<=36;k+=18)palms.push([cx+k,cz-46],[cx+k,cz+46]);
}
const unit=new THREE.BoxGeometry(1,1,1);
// distant skyline
for(let k=0;k<220;k++){const e=k%3,x=e==2?R()*1700-850:(e?1:-1)*(580+R()*380),z=e==2?590+R()*350:R()*950-380,s=sets[k%12],hs=.6+R();s.l.push([x,s.h*hs/2,z,0,18+R()*16,s.h*hs,18+R()*16])}
const cone=new THREE.ConeGeometry(.707,1,4);cone.rotateY(Math.PI/4);
inst(cone,M('#a9c0d2',.18,.9),crowns,1);inst(new THREE.CylinderGeometry(.1,.6,1,6),M('#dfe6ee',.25,.9),spires);
inst(unit,M('#cbb89a',.7),podiums,1);
// baked ambient occlusion: darker tower bases and soft contact patches
const tall=new THREE.BoxGeometry(1,1,1,1,14,1),tq=tall.attributes.position,cl=[];
for(let i=0;i<tq.count;i++){const v=tq.getY(i)<-.49?.3:1;cl.push(v,v,v)}
tall.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));
const buildingMeshes=new Map();sets.forEach(s=>{s.m.vertexColors=true;if(s.l.length)buildingMeshes.set(s,inst(tall,s.m,s.l,1))});buildingList.forEach(b=>b.mesh=buildingMeshes.get(b.s));
const blob=new THREE.MeshBasicMaterial({map:tex(128,128,g=>{g.shadowColor='#000';g.shadowBlur=22;g.fillRect(22,22,84,84)}),transparent:true,opacity:.6,depthWrite:false});
const quad=new THREE.PlaneGeometry(1,1);quad.rotateX(-Math.PI/2);
inst(quad,blob,podiums.map(p=>[p[0],.09,p[2],0,p[4]*1.45,1,p[6]*1.45]));
const ao=(w,l,p)=>mesh(quad,blob,0,.08,0,p).scale.set(w,1,l);
inst(unit,M('#a9a39a',.6,.2),roofs);

// gas station
const red=M('#c92a2a',.4),wht=M('#f4f4f0',.5);
B(44,1.6,26,red,180,8,180);for(const x of[162,198]){Cy(.6,.6,8,8,wht,x,4,180);add(x,180,1.4,1.4)}
for(const x of[172,188]){B(1.6,2.4,3,wht,x,1.2,180);add(x,180,2,3.4)}B(30,7,12,wht,180,3.5,210);add(180,210,30,12);
// palms and street lamps
inst(new THREE.CylinderGeometry(.22,.4,7,6),M('#7a5c3d',1),palms.map(([x,z])=>[x,3.5,z]),1);
inst(new THREE.IcosahedronGeometry(2.8,1),M('#4a7233',.95,0,{flatShading:true}),palms.map(([x,z])=>[x,8,z,x]),1);
for(let i=-N;i<=N;i++)for(let s=-450;s<=450;s+=60)if(s%S)poles.push([i*S+(i?11:19),s]);
inst(new THREE.CylinderGeometry(.1,.16,9,5),M('#555a60',.4,.7),poles.map(([x,z])=>[x,4.5,z]));
const bulbM=M('#fff1cc',.5,0,{emissive:C('#ffcf7a')});
inst(new THREE.SphereGeometry(.45,8,6),bulbM,poles.map(([x,z])=>[x-.8,9,z]));

// traffic lights
const lm=[M('#111',.5),M('#111',.5)],tl=[[],[]],tp2=[];
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=i*S,z=j*S,o=i?11:19,q=j?11:19;tp2.push([x-o,2.5,z-q],[x+o,2.5,z+q]);tl[0].push([x-o,5.2,z+-q],[x+o,5.2,z+q]);tl[1].push([x-o,4.4,z-q],[x+o,4.4,z+q])}
inst(new THREE.CylinderGeometry(.12,.12,5,5),M('#333',.5,.6),tp2);
tl.forEach((l,i)=>inst(new THREE.SphereGeometry(.38,8,6),lm[i],l));

// supercar
const car=new THREE.Group(),ext=new THREE.Group(),cab=new THREE.Group();scene.add(car);car.add(ext,cab);ao(3,5.8,car);
const paint=M('#f4b400',.2,.55),black=M('#0b0c0e',.35,.4),glass=M('#1a2a3a',.04,.9,{transparent:true,opacity:.82}),leather=M('#17171a',.8);
function wedge(pts,w,m,taper,p){const s=new THREE.Shape();pts.forEach((a,i)=>i?s.lineTo(...a):s.moveTo(...a));
 const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelSize:.07,bevelThickness:.09,bevelSegments:3});g.rotateY(-Math.PI/2);g.translate(w/2,0,0);
 const a=g.attributes.position;for(let i=0;i<a.count;i++)a.setX(i,a.getX(i)*taper(a.getY(i),a.getZ(i)));g.computeVertexNormals();const o=mesh(g,m,0,0,0,p);o.castShadow=true;return o}
wedge([[-2.3,.35],[2.35,.3],[2.4,.48],[.95,.9],[-.9,1.02],[-2.25,.98]],1.9,paint,(y,z)=>1-Math.max(0,z-.8)*.14,ext);
wedge([[-1.5,.98],[1.05,.9],[.15,1.36],[-.6,1.37]],1.5,glass,y=>1-Math.max(0,y-1)*.6,ext);
B(1,.06,.8,paint,0,1.43,-.25,ext);B(2.1,.07,.4,black,0,1.18,-2.15,ext);B(1.7,.18,.2,black,0,.4,2.38,ext);B(1.8,.25,.2,black,0,.5,-2.37,ext);
const head=M('#eef6ff',.1,.3,{emissive:C('#cfe4ff')}),tail=M('#500',.3,0,{emissive:C('#ff1208')});
const wheels=[];
for(const s of[-1,1]){B(.42,.07,.22,head,s*.62,.66,1.83,ext).rotation.set(.25,s*.3,0);B(.6,.09,.08,tail,s*.55,.82,-2.34,ext);
 B(.08,.42,.9,black,s*1.0,.66,-.8,ext);B(.3,.14,.18,paint,s*1.08,1.04,.6,ext);
 for(const z of[1.45,-1.45]){const piv=new THREE.Group(),w=new THREE.Group();piv.position.set(s*.98,.42,z);piv.add(w);car.add(piv);
  Cy(.42,.42,.34,24,leather,0,0,0,w).rotation.z=1.5708;Cy(.29,.29,.36,20,M('#8b929c',.2,1),0,0,0,w).rotation.z=1.5708;Cy(.24,.24,.37,20,black,0,0,0,w).rotation.z=1.5708;
  for(let k=0;k<5;k++)B(.39,.54,.05,M('#aab1bb',.2,1),0,0,0,w).rotation.x=k*.628;
  wheels.push({piv,w,front:z>0})}}
// cockpit
wedge([[.95,.55],[2.3,.4],[2.35,.5],[1,.92]],1.7,paint,(y,z)=>1-Math.max(0,z-.8)*.14,cab);
B(1.8,.3,.5,leather,0,.88,.72,cab);B(1.8,.04,.06,M('#f2b35a',.3,.8),0,.99,.47,cab);
for(const s of[-1,1]){B(.09,.09,1.1,leather,s*.78,1.27,.5,cab).rotation.x=.55;B(.16,.45,1.6,leather,s*.93,.72,-.1,cab)}
B(1.5,.07,.3,leather,0,1.6,.05,cab);B(.34,.1,.04,black,0,1.5,.2,cab);
const dc=document.createElement('canvas');dc.width=256;dc.height=96;const dg=dc.getContext('2d'),dt=new THREE.CanvasTexture(dc);
mesh(new THREE.PlaneGeometry(.46,.17),new THREE.MeshBasicMaterial({map:dt}),.38,1.07,.46,cab).rotation.y=Math.PI;
const wheel=new THREE.Group(),col=new THREE.Group();col.position.set(.38,.94,.28);col.add(wheel);cab.add(col);col.rotation.x=.25;
mesh(new THREE.TorusGeometry(.21,.028,10,36),leather,0,0,0,wheel);B(.4,.05,.03,black,0,0,0,wheel);B(.05,.2,.03,black,0,-.1,0,wheel);B(.14,.11,.05,leather,0,0,0,wheel);
for(const s of[-1,1])mesh(new THREE.SphereGeometry(.055,10,8),black,s*.21,.03,-.02,wheel);
const beam=new THREE.SpotLight(0xdfeaff,0,90,.5,.5);beam.position.set(0,.8,2.2);beam.target.position.set(0,0,20);car.add(beam,beam.target);

// traffic
const traffic=[],cols=['#f7c20a','#f7c20a','#f7c20a','#1b1d22','#e9ecef','#9b1c1c'];
for(let i=0;i<36;i++){const g=new THREE.Group(),m=M(cols[i%6],.25,.5),t=i%7==0?2:i%3==0?1:0,[w,h,l]=[[1.9,.6,4.4],[2,.9,4.6],[2.4,2.3,9]][t];
 B(w,h,l,m,0,.45+h/2,0,g);B(w*.92,t==2?.7:.55,l*(t==2?1.01:.5),glass,0,t==2?2.2:.72+h,t==1?-.4:-.2,g);if(t<2)B(w*.85,.08,l*.35,m,0,1.02+h,-.3,g);
 for(const x of[-w/2,w/2])for(const z of[-l*.32,l*.32])Cy(.4,.4,.3,10,leather,x,.4,z,g).rotation.z=1.57;
 for(const x of[-.6,.6]){B(.4,.14,.05,head,x,.75,l/2,g);B(.4,.14,.05,tail,x,.75,-l/2,g)}
 g.traverse(o=>o.castShadow=true);ao(w*1.5,l*1.25,g);scene.add(g);const ax=i%2,d=i%4<2?1:-1,k=(i%7)-3;traffic.push({g,ax,d,k,p:-470+(i*137)%940,v:0,len:l})}
function drive(dt,time){const green=(time/9|0)%2;
 for(const c of traffic){if(!c.g.visible)continue;const lane=c.k*S+(c.ax?c.d:-c.d)*(c.k?4:5);
  let go=16;const next=(c.d>0?Math.ceil((c.p+14)/S):Math.floor((c.p-14)/S))*S,dist=(next-c.p)*c.d-14;
  if(dist<12&&dist>-1&&Math.abs(next)<=360&&(green!=c.ax||time%9>7.5))go=0;
  for(const o of traffic)if(o!==c&&o.g.visible&&o.ax==c.ax&&o.d==c.d&&o.k==c.k){const q=(o.p-c.p)*c.d;if(q>0&&q<c.len+7)go=0}
  const x=c.ax?c.p:lane,z=c.ax?lane:c.p,ahead=((c.ax?car.position.x:car.position.z)-c.p)*c.d,side=Math.abs((c.ax?car.position.z:car.position.x)-lane);
  if(ahead>0&&ahead<c.len+6&&side<3)go=0;
  c.v+=Math.max(-30*dt,Math.min(7*dt,go-c.v));c.p+=c.v*c.d*dt;if(c.p*c.d>478)c.p=-478*c.d;
  c.g.position.set(x,0,z);c.g.rotation.y=c.ax?c.d*Math.PI/2:c.d>0?0:Math.PI}
 lm[0].emissive.setHex(green==0?0x00ff55:0xff1100);lm[1].emissive.setHex(green==1?0x00ff55:0xff1100)}

// settings
const cfg={q:'Medium',time:'Sunset',cam:0,csen:1,ssen:1,snd:true};
const pm=new THREE.PMREMGenerator(ren);let env;
function setTime(t){cfg.time=t;const[top,hor,sc2,sx,sy,sz,si,hi,night]={Day:['#2f74c9','#bcd8ee','#fff3d0',.4,.8,.3,2.2,.8,0],Sunset:['#2b4f7e','#eea869','#ffb04a',-.9,.22,-.3,2.4,.55,.3],Night:['#030714','#1d2a4a','#8fa8d8',.3,.6,-.5,.35,.3,1]}[t];
 const u=sky.material.uniforms;u.top.value.set(top);u.hor.value.set(hor);u.sc.value.set(sc2);u.sd.value.set(sx,sy,sz).normalize();
 scene.fog.color.set(hor);sun.color.copy(C(sc2));sun.intensity=si;hemi.intensity=hi;
 glow.forEach(m=>m.emissiveIntensity=night*1.2);bulbM.emissiveIntensity=night*3;head.emissiveIntensity=night*2;beam.intensity=night==1?3:0;
 const sk=tex(256,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,top);q.addColorStop(.49,hor);q.addColorStop(.52,'#8a7a66');q.addColorStop(1,'#3a342e');g.fillStyle=q;g.fillRect(0,0,256,128);g.fillStyle='#34465a99';for(let x=0;x<256;x+=14)g.fillRect(x,64-R()*30,8,30)});
 if(env)env.dispose();env=pm.fromEquirectangular(sk);scene.environment=env.texture;sk.dispose();check()}
// if lit surfaces come out black on this device, drop reflections
function check(){const t=new THREE.Scene(),c=new THREE.OrthographicCamera(-1,1,1,-1,0,2),rt=new THREE.WebGLRenderTarget(4,4),px=new Uint8Array(4);c.position.z=1;t.environment=scene.environment;
 t.add(new THREE.HemisphereLight(0xffffff,0x888888,1),new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshStandardMaterial({roughness:.5,metalness:.3})));
 ren.setRenderTarget(rt);ren.render(t,c);ren.readRenderTargetPixels(rt,1,1,1,1,px);ren.setRenderTarget(null);rt.dispose();
 if(px[0]+px[1]+px[2]<30){scene.environment=null;hemi.intensity+=.6}}
function setQ(q){cfg.q=q;const i=['Low','Medium','High','Ultra'].indexOf(q);
 ren.setPixelRatio(Math.min(devicePixelRatio,[.85,1.25,1.7,2.5][i]));ren.setSize(innerWidth,innerHeight);
 sun.castShadow=i>0;const s=[512,1024,2048,2048][i];if(sun.shadow.mapSize.x!=s){sun.shadow.mapSize.set(s,s);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 scene.fog.far=[600,900,1200,1700][i];traffic.forEach((c,k)=>c.g.visible=k<[12,22,30,36][i])}

// sound
let ac,snd;
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();
 const out=ac.createGain(),buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);out.connect(ac.destination);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
 const chan=(src,type,hz,q)=>{const f=ac.createBiquadFilter(),g=ac.createGain();f.type=type;f.frequency.value=hz;f.Q.value=q;g.gain.value=0;src.connect(f);f.connect(g);g.connect(out);src.start();return{src,f,g}};
 const os=t=>{const o=ac.createOscillator();o.type=t;return o},no=()=>{const n=ac.createBufferSource();n.buffer=buf;n.loop=true;return n};
 snd={out,buf,e:chan(os('sawtooth'),'lowpass',700,3),e2:chan(os('square'),'lowpass',300,1),wind:chan(no(),'lowpass',600,.5),skid:chan(no(),'bandpass',1700,9),city:chan(no(),'lowpass',220,.5)}}
 ac.resume()}
function sfx(kmh,f){if(!snd)return;snd.out.gain.value=cfg.snd&&!paused?1:0;const rpm=(kmh%45)/45,hz=48+rpm*100+kmh*.2;
 snd.e.src.frequency.value=hz;snd.e2.src.frequency.value=hz/2;snd.e.f.frequency.value=500+rpm*900+(K.G?600:0);
 snd.e.g.gain.value=K.G?.09:.04;snd.e2.g.gain.value=.05;snd.wind.g.gain.value=Math.min(.25,kmh/900);snd.city.g.gain.value=.05;
 snd.skid.g.gain.value=kmh>25&&(K.H||K.B&&f>0||kmh>90&&(K.L||K.R))?.12:0}
function thud(v){if(!snd||v<4)return;const n=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;n.buffer=snd.buf;l.frequency.value=220;g.gain.setValueAtTime(Math.min(1,v/25),t);g.gain.exponentialRampToValueAtTime(.001,t+.35);n.connect(l);l.connect(g);g.connect(snd.out);n.start(t);n.stop(t+.4)}
// menu
let paused=true,page='';const CAMS=['Chase','Driver','Cinematic','Close-up'];
function btn(p,t,fn,on){const b=document.createElement('button');b.textContent=t;if(on)b.className='on';b.onclick=fn;$(p).appendChild(b)}
const note=t=>{const s=document.createElement('small');s.textContent=t;$('pane').appendChild(s)};
function show(p){page=p;$('nav').innerHTML=$('pane').innerHTML='';
 btn('nav','Play',()=>{paused=false;$('menu').style.display='none';audio()});
 for(const n of['Garage','Settings','Graphics','Camera'])btn('nav',n,()=>show(n),p==n);
 const opt=(list,cur,fn)=>list.forEach(v=>btn('pane',v,()=>{fn(v);show(p)},v===cur));
 if(p=='Garage'){note('Wedge V12 supercar. Choose a paint:');for(const[n,h]of[['Giallo','#f4b400'],['Red','#b80f0a'],['Green','#4cbb17'],['Pearl','#eeeae0'],['Black','#0c0c10'],['Blue','#0a3fbf']])opt([n],paint.userData.n,()=>{paint.color.copy(C(h));paint.userData.n=n})}
 if(p=='Graphics'){opt(['Low','Medium','High','Ultra'],cfg.q,setQ);note('Drops a level by itself if the frame rate is poor.')}
 if(p=='Camera')opt(CAMS,CAMS[cfg.cam],v=>cfg.cam=CAMS.indexOf(v));
 if(p=='Settings'){opt(['Day','Sunset','Night'],cfg.time,setTime);note('');opt(['Sound on','Sound off'],cfg.snd?'Sound on':'Sound off',v=>cfg.snd=v=='Sound on');
  for(const[k,n]of[['ssen','Steering'],['csen','Camera']]){note(n+' sensitivity');[['Low',.6],['Normal',1],['High',1.5]].forEach(([t,v])=>btn('pane',t,()=>{cfg[k]=v;show(p)},cfg[k]==v))}}
 if(!p)note('Turn your phone sideways for the best view.')}
$('pb').onclick=()=>{paused=true;$('menu').style.display='flex';if(snd)snd.out.gain.value=0;show('')};
$('cb').onclick=()=>cfg.cam=(cfg.cam+1)%4;

// input
const K={},keys={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'G',ArrowDown:'B',KeyR:'V',Space:'H'};
document.querySelectorAll('[data-k]').forEach(b=>{const set=v=>e=>{e.preventDefault();K[b.dataset.k]=v;b.classList.toggle('on',!!v)};
 b.onpointerdown=set(1);b.onpointerup=b.onpointercancel=b.onpointerleave=set(0)});
onkeydown=e=>K[keys[e.code]]=1;onkeyup=e=>K[keys[e.code]]=0;
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{for(const k in K)K[k]=0;if(document.hidden&&!paused)$('pb').onclick()});
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)}addEventListener('resize',resize);

// loop
let h=0,vx=0,vz=0,steer=0,time=0,last=performance.now(),frames=0,ft=0;const P=car.position;P.set(5,0,180);h=Math.PI;
const want=new V(),look=new V(),spot=new V(1e4,0,0);let prev=-1;
function collapseBuilding(b){
 if(b.destroyed||!b.mesh)return;
 b.destroyed=true;b.falling=true;b.fall=0;
 b.dir=new V(P.x-b.x,0,P.z-b.z);if(b.dir.lengthSq()<.01)b.dir.set(1,0,0);b.dir.normalize();
 destroyedSolids.add(b.obstacle);
}
function breakBuilding(b){
 const o=new THREE.Object3D();o.position.set(b.x,b.h/2,b.z);o.scale.set(0,0,0);o.updateMatrix();
 b.mesh.setMatrixAt(b.index,o.matrix);b.mesh.instanceMatrix.needsUpdate=true;
 const mat=b.s.m.clone();mat.vertexColors=false;
 for(let i=0;i<10&&collapseDebris.length<150;i++){
  const sx=2+R()*3,sy=2+R()*4,sz=2+R()*3;
  const part=B(sx,sy,sz,mat,b.x+(R()-.5)*b.w,b.h*(.12+R()*.78),b.z+(R()-.5)*b.d);
  part.castShadow=true;
  collapseDebris.push({o:part,v:new V(b.dir.x*(5+R()*8)+(R()-.5)*8,4+R()*13,b.dir.z*(5+R()*8)+(R()-.5)*8),spin:new V(R()*5,R()*5,R()*5),life:7+R()*4});
 }
}
function updateCollapse(dt){
 for(const b of buildingList){
  if(!b.falling||b.broken)continue;
  b.fall=Math.min(1.42,b.fall+dt*1.25);
  const q=new THREE.Quaternion().setFromAxisAngle(new V(-b.dir.z,0,b.dir.x),b.fall);
  const center=new V(0,b.h/2,0).applyQuaternion(q).add(new V(b.x,0,b.z));
  const o=new THREE.Object3D();o.position.copy(center);o.quaternion.copy(q);o.scale.set(b.w,b.h,b.d);o.updateMatrix();
  b.mesh.setMatrixAt(b.index,o.matrix);b.mesh.instanceMatrix.needsUpdate=true;
  if(b.fall>=1.42){b.broken=true;breakBuilding(b)}
 }
 for(let i=collapseDebris.length-1;i>=0;i--){
  const p=collapseDebris[i];p.life-=dt;p.v.y-=22*dt;p.o.position.addScaledVector(p.v,dt);
  p.o.rotation.x+=p.spin.x*dt;p.o.rotation.y+=p.spin.y*dt;p.o.rotation.z+=p.spin.z*dt;
  if(p.o.position.y<.5){p.o.position.y=.5;p.v.y=Math.abs(p.v.y)*.2;p.v.x*=.7;p.v.z*=.7;p.spin.multiplyScalar(.5)}
  if(p.life<=0){scene.remove(p.o);p.o.geometry.dispose();collapseDebris.splice(i,1)}
 }
}
function physics(dt){
 steer+=((K.x?-K.x:(K.L?1:0)-(K.R?1:0))-steer)*Math.min(1,dt*7*cfg.ssen);
 let fx=Math.sin(h),fz=Math.cos(h),f=vx*fx+vz*fz;
 h+=steer*Math.max(-1,Math.min(1,f/9))*(K.H?2.5:1.9)*cfg.ssen/(1+Math.abs(f)/45)*dt;
 fx=Math.sin(h);fz=Math.cos(h);f=vx*fx+vz*fz;let l=vx*fz-vz*fx;
 if(K.G)f+=(f<0?30:19*(1-f/90))*dt;
 if(K.B)f-=Math.sign(f)*Math.min(Math.abs(f),32*dt);
 if(K.V)f-=(f>0?28:f>-13?9:0)*dt;
 f*=1-(.06+(K.H?.5:0))*dt;if(!K.G&&!K.V&&Math.abs(f)<.4)f=0;
 l*=Math.exp(-(K.H?1.1:7)*dt);
 vx=fx*f+fz*l;vz=fz*f-fx*l;P.x+=vx*dt;P.z+=vz*dt;
 const hit=(x,z,w,d)=>{const dx=P.x-x,dz=P.z-z,ox=w+1.6-Math.abs(dx),oz=d+1.6-Math.abs(dz);if(ox>0&&oz>0){thud(Math.abs(ox<oz?vx:vz));if(ox<oz){P.x+=Math.sign(dx)*ox;vx*=-.2;vz*=.9}else{P.z+=Math.sign(dz)*oz;vz*=-.2;vx*=.9}}};
 for(const b of buildingList){if(b.destroyed)continue;const ox=b.w/2+2.1-Math.abs(P.x-b.x),oz=b.d/2+2.1-Math.abs(P.z-b.z);if(ox>0&&oz>0&&Math.abs(f)>11)collapseBuilding(b)}
 for(const s of solid)if(!destroyedSolids.has(s))hit(...s);
 for(const c of traffic)if(c.g.visible)hit(c.g.position.x,c.g.position.z,c.ax?c.len/2-.8:.6,c.ax?.6:c.len/2-.8);
 P.x=Math.max(-488,Math.min(488,P.x));
 if(P.z<-495&&Math.abs(P.x)>13){if(P.z>-503)P.z=-495;else P.x=Math.sign(P.x)*13;vx*=.5;vz*=.5}
 P.z=Math.max(-805,Math.min(488,P.z));
 car.rotation.y=h;
 ext.rotation.z+=(Math.max(-.05,Math.min(.05,steer*f*.0012))-ext.rotation.z)*.1;
 ext.rotation.x+=((K.B?.025:K.G?-.015:0)-ext.rotation.x)*.1;
 wheels.forEach(o=>{o.w.rotation.x+=f*dt/.42;if(o.front)o.piv.rotation.y=steer*.45});
 wheel.rotation.z=-steer*2;tail.emissiveIntensity=K.B||(K.V&&f>0)?4:.5;
 return f}
function camera(dt){const fx=Math.sin(h),fz=Math.cos(h),m=cfg.cam;let fov=65;
 const inside=m==1&&!paused;ext.visible=!inside;cab.visible=inside;
 if(inside){car.updateMatrixWorld();cam.position.copy(car.localToWorld(want.set(.38,1.28,-.32)));cam.lookAt(car.localToWorld(look.set(.3+steer*.6,1,4)));fov=72}
 else{let k=1-Math.exp(-6*cfg.csen*dt);
  if(paused){want.set(P.x+Math.sin(h+.7+time*.1)*6.5,1.9,P.z+Math.cos(h+.7+time*.1)*6.5);k=1;fov=55}
  else if(m==0)want.set(P.x-fx*7.5,2.8,P.z-fz*7.5);
  else if(m==2){if(prev!=m||spot.distanceTo(P)>70)spot.set(P.x+fx*40+fz*9,3+R()*9,P.z+fz*40-fx*9);want.copy(spot);k=1;fov=42}
  else{want.set(P.x+Math.sin(h+2+time*.25)*4.6,1.2,P.z+Math.cos(h+2+time*.25)*4.6);k=1;fov=50}
  cam.position.lerp(want,prev!=m?1:k);cam.lookAt(look.set(P.x,1,P.z))}
 prev=m;if(cam.fov!=fov){cam.fov=fov;cam.updateProjectionMatrix()}}
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000,dt=Math.min(.033,raw);last=now;time+=dt;
 let f=0;if(!paused){f=physics(dt);drive(dt,time);updateCollapse(dt);
  frames++;ft+=raw;if(ft>5){if(frames/ft<26&&cfg.q!='Low')setQ({Ultra:'High',High:'Medium',Medium:'Low'}[cfg.q]);frames=ft=0}}
 const kmh=Math.abs(f*3.6)|0,gear=f<-.5?'R':kmh<1?'N':Math.min(7,1+kmh/45|0);
 $('spd').textContent=kmh;$('gear').textContent='km/h, gear '+gear;
 if(cab.visible){dg.fillStyle='#05070a';dg.fillRect(0,0,256,96);dg.strokeStyle='#f2b35a';dg.lineWidth=8;dg.beginPath();dg.arc(128,70,56,3.14,3.14+3.14*Math.min(1,kmh/320));dg.stroke();dg.fillStyle='#fff';dg.font='bold 40px sans-serif';dg.textAlign='center';dg.fillText(kmh,128,70);dg.font='20px sans-serif';dg.fillText(gear,220,80);dt_()}
 sfx(kmh,f);
 sea.offset.x=time*.004;sea.offset.y=time*.006;
 camera(dt);sky.position.copy(cam.position);
 const F=window.focusAt?focusAt():P;sun.position.copy(sky.material.uniforms.sd.value).multiplyScalar(150).add(F);sun.target.position.copy(F);
 ren.render(scene,cam)}
const dt_=()=>dt.needsUpdate=true;
paint.userData.n='Giallo';resize();setQ('Medium');setTime('Sunset');drive(.016,0);show('');requestAnimationFrame(frame);
