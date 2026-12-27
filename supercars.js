// Three supercars (Ferrari F80, Corvette C8 Z06, Lamborghini Revuelto), reflections, steam, light shafts & displacement
const lacquer=c=>new THREE.MeshPhysicalMaterial({color:C(c),roughness:.22,metalness:.8,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.7});

// [name, paint, seats, calipers, rims, glassColor, bodyProfile, glassProfile, wingHeight, headlightHeight]
const SPECS=[
['Ferrari F80','#343840','#b8121e','#ffd000','#181a1e','#1a2a3a',[[-2.3,.32],[2.45,.28],[2.5,.44],[1.7,.68],[.8,.9],[-.7,1],[-2.3,.86]],[[-1.2,.95],[.95,.86],[.1,1.3],[-.6,1.3]],1.12,.66],
['Corvette C8','#060608','#c01818','#e61919','#111215','#1b4b7a',[[-2.25,.34],[2.4,.3],[2.45,.52],[1,.92],[-.6,1.04],[-2.2,1.05]],[[-1.5,1.02],[1.1,.9],[.2,1.35],[-.55,1.36]],1.52,.72],
['Revuelto','#13462b','#e85d14','#ff7300','#dce2ea','#1a2a3a',[[-2.3,.36],[2.35,.3],[2.42,.42],[1.1,.86],[-.8,1.06],[-2.28,.94]],[[-1.6,1],[1.2,.86],[.1,1.34],[-.7,1.36]],1.16,.63]
];

const rimRing=new THREE.TorusGeometry(.3,.024,8,28);

function makeSuper(k){
 const[,paintC,seatC,calC,rimC,winC,prof,win2,wing,hy]=SPECS[k];
 const g=new THREE.Group(),p=lacquer(paintC),trim=M('#090a0c',.35,.5),seats=M(seatC,.6),cal=M(calC,.35,.4),rim=M(rimC,.18,1);
 const carGlass=M(winC,.04,.9,{transparent:true,opacity:.82});

 // Main sculpted body and cabin canopy
 wedge(prof,1.94,p,(y,z)=>1-Math.max(0,z-1)*.13,g);
 wedge(win2,1.46,carGlass,y=>1-Math.max(0,y-1)*.6,g);

 // Front carbon splitter, rear diffuser, full-width LED tail light & rear wing
 B(2.14,.05,.48,trim,0,.27,2.36,g);
 B(1.84,.24,.22,trim,0,.48,-2.35,g);
 B(1.74,.06,.06,tail,0,.75,-2.39,g);
 B(2.24,.07,.46,trim,0,wing,-2.12,g);

 // Car-specific signature styling
 if(k===0){
  // Ferrari F80: signature black front visor band & engine louvers
  B(1.78,.04,.28,trim,0,.67,1.88,g);
  for(let i=0;i<4;i++)B(1.1,.025,.08,trim,0,.98,-1.1-i*.22,g);
 }
 if(k===1){
  // Corvette C8: dual rear exhaust tips & high-wing endplates
  for(const s of[-1,1]){
   B(.05,.24,.48,trim,s*1.12,wing,-2.12,g);
   Cy(.07,.07,.16,10,rim,s*.55,.42,-2.42,g).rotation.x=Math.PI/2;
  }
 }
 if(k===2){
  // Lamborghini Revuelto: central hexagon exhausts & engine bay spine
  B(.16,.08,1.1,trim,0,1.02,-1.35,g);
  for(const s of[-1,1])Cy(.09,.09,.18,6,trim,s*.22,.72,-2.4,g).rotation.x=Math.PI/2;
 }

 for(const s of[-1,1]){
  // Wing struts & open-door interior cockpit + racing seats
  B(.07,wing-.85,.14,trim,s*.65,(wing+.85)/2,-2.08,g);
  B(.04,.48,1.05,trim,s*.99,.65,-.1,g);
  B(.28,.44,.42,seats,s*.46,.66,-.15,g);
  B(.03,.34,.3,seats,s*1.005,.67,-.35,g);

  // Animated butterfly / scissor doors
  const door=new THREE.Group();door.position.set(s*1.05,.86,.55);door.userData.door=s;g.add(door);
  B(.07,.46,1.15,p,0,-.2,-.6,door);
  B(.05,.14,.8,carGlass,-s*.06,.1,-.65,door);

  // Side mirrors & headlights
  B(.3,.12,.18,p,s*1.12,1,.75,g);
  B(.5,.05,.09,head,s*.58,hy,2.02,g).rotation.y=s*.42;

  // Lamborghini Revuelto Y-shaped LED DRL blades
  if(k===2){
   B(.045,.28,.05,head,s*.82,.5,2.35,g).rotation.z=-s*.62;
   B(.045,.22,.05,head,s*.74,.58,2.33,g).rotation.z=s*.55;
  }

  // Side intakes (extra aggressive boomerang scoop on Corvette C8)
  B(k===1?.14:.09,k===1?.38:.3,k===1?.85:.7,trim,s*(k===1?1.02:1),.56,-.85,g);
  B(.12,.1,2.1,trim,s*.98,.3,0,g);

  // Wheels, multi-spoke rims & colored brake calipers
  const spokes=k===2?8:5;
  for(const z of[1.45,-1.45]){
   const w=new THREE.Group();w.position.set(s*.98,.42,z);w.userData.wheel=1;g.add(w);
   Cy(.43,.43,.34,24,leather,0,0,0,w).rotation.z=Math.PI/2;
   Cy(.31,.31,.35,24,trim,0,0,0,w).rotation.z=Math.PI/2;
   mesh(rimRing,rim,s*.18,0,0,w).rotation.y=Math.PI/2;
   for(let n=0;n<spokes;n++)B(.03,.6,.045,rim,s*.188,0,0,w).rotation.x=n*(Math.PI/spokes);
   B(.03,.2,.14,cal,s*1.158,.52,z-.17,g);
   mesh(quad,blob,s*.98,.03,z,g).scale.set(.75,1,1.15);
  }
 }
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 ao(2.7,5.5,g);
 return g;
}

// Park all 3 supercars on the street near spawn
SPECS.forEach((spec,k)=>{
 const holder=new THREE.Group(),body=makeSuper(k);
 holder.add(body);holder.position.set(12,.12,156-k*11);holder.rotation.y=Math.PI+.55;
 scene.add(holder);
 parked.push({g:holder,parts:[body],top:98+k*4,reach:1.2,kind:k+1});
});

// Add quick-select buttons in Menu -> Garage so you can drive any of the 3 supercars anytime
const showSuper=show;
show=p=>{
 showSuper(p);
 if(p==='Garage'){
  note('Or pick a Supercar directly:');
  const choices=[['Starter V12',0],['Ferrari F80',1],['Corvette C8',2],['Revuelto',3]];
  choices.forEach(([label,k])=>{
   btn('pane',label,()=>{
    if((ride.kind||0)===k)return;
    if(foot){foot=false;man.visible=false}
    if(k===0){
     if(ride!==mine){
      ride.parts.forEach(part=>car.remove(part));
      ride=mine;
      mine.parts.forEach(part=>{part.visible=true;car.add(part)});
     }
    }else{
     const idx=parked.findIndex(r=>r.kind===k);
     if(idx>=0){
      const target=parked[idx];
      scene.remove(target.g);
      parked.splice(idx,1);
      sit(target.g,target);
     }else{
      const holder=new THREE.Group(),body=makeSuper(k-1);
      holder.add(body);
      sit(holder,{g:holder,parts:[body],top:98+(k-1)*4,reach:1.2,kind:k});
     }
    }
    show(p);
   },(ride.kind||0)===k);
  });
 }
};

// planar reflection: a polished showroom floor under the new cars
const mirrorRT=new THREE.WebGLRenderTarget(512,512);mirrorRT.texture.encoding=THREE.sRGBEncoding;
const mcam=new THREE.PerspectiveCamera(),tm=new THREE.Matrix4(),dir=new V(),aim=new V();
const floor=mesh(new THREE.PlaneGeometry(9,34),new THREE.ShaderMaterial({uniforms:{map:{value:mirrorRT.texture},tm:{value:tm}},
vertexShader:'uniform mat4 tm;varying vec4 v;void main(){v=tm*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform sampler2D map;varying vec4 v;void main(){gl_FragColor=vec4(texture2DProj(map,v).rgb*.55+vec3(.03,.035,.045),1.);}'}),12,.12,145);floor.rotation.x=-Math.PI/2;
function mirror(){if(cfg.q=='Low'||cam.position.distanceTo(floor.position)>75)return;mcam.fov=cam.fov;mcam.aspect=cam.aspect;mcam.near=cam.near;mcam.far=cam.far;mcam.updateProjectionMatrix();
 cam.getWorldDirection(dir);mcam.position.set(cam.position.x,.24-cam.position.y,cam.position.z);aim.copy(cam.position).add(dir);aim.y=.24-aim.y;mcam.lookAt(aim);mcam.updateMatrixWorld();
 tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
 floor.visible=false;ren.setRenderTarget(mirrorRT);ren.render(scene,mcam);ren.setRenderTarget(null);floor.visible=true}

// volumetric light shafts: street lamps and headlights
const fade=tex(16,64,g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,16,64)});
const shaft=o=>new THREE.MeshBasicMaterial({map:fade,color:0xffd9a0,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:2,fog:false});
const lamps=inst(new THREE.ConeGeometry(3,9,16,1,true),shaft(.13),poles.map(([x,z])=>[x-.8,4.5,z]));
const beamGeo=new THREE.ConeGeometry(1.8,13,16,1,true);beamGeo.translate(0,-6.5,0);beamGeo.rotateX(-Math.PI/2);
const beams=[-.6,.6].map(x=>mesh(beamGeo,shaft(.14),x,.64,2.3,car));

// GPU particles: steam from street vents, animated entirely in the shader
const pos=[],seed=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if((i+j)%2!=0||!i&&j==1)for(let n=0;n<45;n++){pos.push(i*120-7,0,j*120+28);seed.push(R())}
const steamGeo=new THREE.BufferGeometry();steamGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));steamGeo.setAttribute('seed',new THREE.Float32BufferAttribute(seed,1));
const steamMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},
vertexShader:'attribute float seed;uniform float t;varying float a;void main(){float l=fract(t*.22+seed);vec3 p=position+vec3(sin(seed*40.+t)*l*1.3+l*1.5,l*7.,cos(seed*77.)*l*1.3);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(160.,(.5+l*3.)*380./-m.z);a=(1.-l)*smoothstep(0.,.1,l)*(1.-smoothstep(60.,170.,-m.z));}',
fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.85),a*.22*(1.-smoothstep(.1,.5,d)));}'});
const steam=new THREE.Points(steamGeo,steamMat);steam.frustumCulled=false;scene.add(steam);

// displacement mapping: rolling harbour waves and a bumpy park lawn
const wm=maps(4,14,5),gm=maps(3,9,9);
mesh(new THREE.PlaneGeometry(1400,480,175,60),M('#14607a',.12,.6,{normalMap:wm.normalMap,displacementMap:wm.roughnessMap,displacementScale:1.6,displacementBias:-1.6}),0,-.05,-805).rotation.x=-Math.PI/2;
mesh(new THREE.PlaneGeometry(96,96,64,64),M('#4f7a35',1,0,{map:gm.map,normalMap:gm.normalMap,displacementMap:gm.roughnessMap,displacementScale:.7,displacementBias:-.3}),-180,.1,180).rotation.x=-Math.PI/2;

const camera5=camera,extra5=extra;extra=()=>({...extra5(),k:ride.kind||0});
camera=dt=>{camera5(dt);
 const v=vx*Math.sin(h)+vz*Math.cos(h);if(ride.kind&&!paused)ride.parts[0].children.forEach(w=>{if(w.userData.wheel)w.rotation.x+=v*dt/.43});
 const cars=parked.filter(r=>r.kind).map(r=>[r.g,r.parts[0]]);if(ride.kind)cars.push([car,ride.parts[0]]);
 for(const[at,body]of cars){const open=foot&&!flying&&Math.hypot(at.position.x-px,at.position.z-pz)<7?1:0;body.children.forEach(d=>{const s=d.userData.door;if(s){d.rotation.x+=(open*1.1-d.rotation.x)*.1;d.rotation.z+=(s*open*.3-d.rotation.z)*.1}})}
 friends.forEach(f=>{const k=f.e&&[1,2,3].includes(f.e.k)?f.e.k:0;if((f.kind||0)===k)return;f.g.children.forEach(o=>o.visible=!k);if(f.alt)f.g.remove(f.alt);f.alt=k?makeSuper(k-1):null;if(k)f.g.add(f.alt);f.kind=k});
 const dusk=cfg.time!='Day';lamps.visible=dusk&&cfg.q!='Low';beams.forEach(b=>b.visible=dusk&&!foot);
 steamMat.uniforms.t.value=time;wm.roughnessMap.offset.set(time*.012,time*.02);mirror()};
