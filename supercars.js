// Ultra-Detailed Supercars (Ferrari F80, Corvette C8 Z06, Lamborghini Revuelto) + Showroom & Doors Control
const lacquer=c=>new THREE.MeshPhysicalMaterial({color:C(c),roughness:.14,metalness:.88,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2});
const carbon=M('#121417',.32,.65);
const chrome=M('#e2e8f0',.08,1);
const glowRed=M('#ff1208',.2,0,{emissive:C('#ff1208'),emissiveIntensity:3});
const glowWhite=M('#eef6ff',.1,0,{emissive:C('#cfe4ff'),emissiveIntensity:3});
const glowAmber=M('#ff9900',.2,0,{emissive:C('#ff8800'),emissiveIntensity:2.5});

// [name, paint, seats, calipers, rims, glassColor, bodyProfile, glassProfile, wingHeight, headlightHeight]
const SPECS=[
 ['Ferrari F80','#2e323a','#b8121e','#ffd000','#181a1e','#142230',[[-2.35,.3],[2.48,.26],[2.54,.44],[1.75,.66],[.8,.9],[-.75,1.02],[-2.35,.88]],[[-1.25,.95],[.98,.86],[.12,1.28],[-.62,1.29]],1.12,.64],
 ['Corvette C8','#060608','#c01818','#e61919','#111215','#184e82',[[-2.3,.32],[2.44,.28],[2.5,.5],[1.05,.9],[-.6,1.03],[-2.25,1.04]],[[-1.5,1.01],[1.12,.89],[.22,1.33],[-.55,1.34]],1.48,.7],
 ['Revuelto','#11472a','#e85d14','#ff7300','#e4e9f0','#142230',[[-2.35,.34],[2.4,.28],[2.48,.42],[1.12,.85],[-.82,1.05],[-2.32,.93]],[[-1.62,.99],[1.22,.85],[.12,1.32],[-.72,1.33]],1.15,.62]
];

const rimRing=new THREE.TorusGeometry(.31,.022,10,32);
const tireGeo=new THREE.CylinderGeometry(.43,.43,.35,28);tireGeo.rotateZ(Math.PI/2);
const discGeo=new THREE.CylinderGeometry(.27,.27,.04,24);discGeo.rotateZ(Math.PI/2);
const barrelGeo=new THREE.CylinderGeometry(.31,.31,.36,28);barrelGeo.rotateZ(Math.PI/2);

let forceDoors=false;

function makeSuper(k){
 const[,paintC,seatC,calC,rimC,winC,prof,win2,wing,hy]=SPECS[k];
 const g=new THREE.Group(),p=lacquer(paintC),seats=M(seatC,.55),cal=M(calC,.3,.5),rim=M(rimC,.15,1);
 const carGlass=M(winC,.03,.92,{transparent:true,opacity:.8,envMapIntensity:2.4});

 // Sculpted main chassis & aerodynamic canopy
 wedge(prof,1.98,p,(y,z)=>1-Math.max(0,z-1)*.13,g);
 wedge(win2,1.48,carGlass,y=>1-Math.max(0,y-1)*.58,g);

 // Carbon fiber front splitter, side aero blades, rear diffuser & active rear wing
 B(2.22,.05,.54,carbon,0,.25,2.38,g);
 B(2.1,.03,.06,p,0,.27,2.63,g);
 B(1.92,.26,.28,carbon,0,.44,-2.36,g);
 for(let i=-2;i<=2;i++)B(.04,.24,.32,carbon,i*.35,.43,-2.38,g);
 B(2.28,.06,.48,carbon,0,wing,-2.14,g);

 // Detailed interior tub, center console & racing steering wheel
 B(1.55,.22,1.45,carbon,0,.52,.05,g);
 B(.24,.32,1.3,carbon,0,.64,.05,g);
 const sw=mesh(new THREE.TorusGeometry(.16,.022,8,24),carbon,.42,.88,.48,g);sw.rotation.x=-.35;

 // Car-specific signature hardware from your photos
 if(k===0){
  // Ferrari F80: signature black front visor band, hood aero duct & F40-style engine louvers
  B(1.86,.045,.32,carbon,0,.66,1.9,g);
  B(.9,.05,.38,carbon,0,.74,1.45,g);
  for(let i=0;i<5;i++)B(1.15,.025,.08,carbon,0,.99,-1.05-i*.22,g);
  B(.16,.1,.04,glowAmber,0,.78,2.38,g);
 }
 if(k===1){
  // Corvette C8 Z06: high-wing endplates, quad central/side exhausts & hood vents
  B(.7,.03,.4,carbon,0,.78,1.55,g);
  for(const s of[-1,1]){
   B(.05,.26,.5,carbon,s*1.14,wing,-2.14,g);
   Cy(.065,.065,.18,12,chrome,s*.48,.42,-2.44,g).rotation.x=Math.PI/2;
   Cy(.065,.065,.18,12,chrome,s*.64,.42,-2.44,g).rotation.x=Math.PI/2;
  }
 }
 if(k===2){
  // Lamborghini Revuelto: Y-shaped hood creases, exposed V12 engine bay & high dual hex exhausts
  B(.22,.08,1.15,carbon,0,1.03,-1.35,g);
  for(const s of[-1,1]){
   B(.32,.06,1.05,M('#2a2e35',.3,.8),s*.32,.98,-1.35,g);
   Cy(.095,.095,.2,6,carbon,s*.22,.74,-2.42,g).rotation.x=Math.PI/2;
  }
 }

 // Full-width LED rear light bar & third brake light
 B(1.82,.055,.06,glowRed,0,.76,-2.4,g);
 B(.5,.03,.04,glowRed,0,1.26,-1.18,g);

 for(const s of[-1,1]){
  // Wing struts, side sills & detailed racing bucket seats with headrests
  B(.07,wing-.85,.14,carbon,s*.66,(wing+.85)/2,-2.1,g);
  B(.36,.52,.46,seats,s*.44,.68,-.18,g);
  B(.3,.22,.16,seats,s*.44,1.02,-.32,g);
  B(.04,.34,.32,seats,s*1.01,.68,-.35,g);

  // Animated butterfly / scissor doors with carbon trim & mirrors
  const door=new THREE.Group();door.position.set(s*1.06,.86,.56);door.userData.door=s;g.add(door);
  B(.08,.48,1.18,p,0,-.2,-.6,door);
  B(.09,.08,1.16,carbon,0,-.42,-.6,door);
  B(.05,.15,.82,carGlass,-s*.06,.11,-.65,door);
  B(.32,.11,.18,p,s*.16,.06,-.08,door);

  // LED headlights + Revuelto Y-blades / F80 slim blades
  B(.52,.05,.09,glowWhite,s*.6,hy,2.04,g).rotation.y=s*.42;
  if(k===2){
   B(.045,.3,.05,glowWhite,s*.84,.5,2.37,g).rotation.z=-s*.62;
   B(.045,.24,.05,glowWhite,s*.75,.59,2.35,g).rotation.z=s*.55;
  }

  // Side intake scoops & carbon side skirts
  B(k===1?.16:.1,k===1?.42:.32,k===1?.9:.72,carbon,s*(k===1?1.03:1.01),.56,-.85,g);
  B(.14,.09,2.16,carbon,s*1.0,.28,0,g);

  // Multi-spoke wheels, drilled brake rotors & colored calipers
  const spokes=k===2?10:5;
  for(const z of[1.46,-1.46]){
   const w=new THREE.Group();w.position.set(s*1.0,.43,z);w.userData.wheel=1;g.add(w);
   mesh(tireGeo,leather,0,0,0,w);
   mesh(barrelGeo,carbon,0,0,0,w);
   mesh(discGeo,chrome,s*.11,0,0,w);
   mesh(rimRing,rim,s*.18,0,0,w).rotation.y=Math.PI/2;
   Cy(.09,.09,.37,14,cal,0,0,0,w).rotation.z=Math.PI/2;
   for(let n=0;n<spokes;n++){
    const sp=B(.028,.62,.04,rim,s*.188,0,0,w);
    sp.rotation.x=n*(Math.PI/spokes)+(k===2?(n%2?.12:-.12):0);
   }
   B(.04,.22,.15,cal,s*1.14,.53,z-.16,g);
   mesh(quad,blob,s*1.0,.03,z,g).scale.set(.78,1,1.18);
  }
 }
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 ao(2.8,5.6,g);
 return g;
}

// Park all 3 supercars side-by-side on the wet avenue right ahead of spawn
SPECS.forEach((spec,k)=>{
 const holder=new THREE.Group(),body=makeSuper(k);
 holder.add(body);holder.position.set(10,.12,156-k*9.5);holder.rotation.y=Math.PI+.52;
 scene.add(holder);
 parked.push({g:holder,parts:[body],top:105+k*4,reach:1.3,kind:k+1});
});

// Add HUD Door Toggle button so you can pop the butterfly/scissor doors anytime
const doorBtn=document.createElement('button');
doorBtn.textContent='Doors';
doorBtn.style.cssText='width:auto;padding:0 12px';
$('t').prepend(doorBtn);
doorBtn.onclick=()=>{forceDoors=!forceDoors;doorBtn.classList.toggle('on',forceDoors)};

// Add Supercar selector buttons right inside Menu -> Garage
const showSuper=show;
show=p=>{
 showSuper(p);
 if(p==='Garage'){
  note('Select Supercar:');
  [['Starter V12',0],['Ferrari F80',1],['Corvette C8',2],['Revuelto',3]].forEach(([label,k])=>{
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
      sit(holder,{g:holder,parts:[body],top:105+(k-1)*4,reach:1.3,kind:k});
     }
    }
    show(p);
   },(ride.kind||0)===k);
  });
 }
};

// Planar showroom reflection under the parked supercars
const mirrorRT=new THREE.WebGLRenderTarget(512,512);mirrorRT.texture.encoding=THREE.sRGBEncoding;
const mcam=new THREE.PerspectiveCamera(),tm=new THREE.Matrix4(),dir=new V(),aim=new V();
const floor=mesh(new THREE.PlaneGeometry(11,34),new THREE.ShaderMaterial({uniforms:{map:{value:mirrorRT.texture},tm:{value:tm}},
vertexShader:'uniform mat4 tm;varying vec4 v;void main(){v=tm*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform sampler2D map;varying vec4 v;void main(){gl_FragColor=vec4(texture2DProj(map,v).rgb*.65+vec3(.03,.035,.045),1.);}'}),10,.12,146);floor.rotation.x=-Math.PI/2;
function mirror(){if(cfg.q=='Low'||cam.position.distanceTo(floor.position)>85)return;mcam.fov=cam.fov;mcam.aspect=cam.aspect;mcam.near=cam.near;mcam.far=cam.far;mcam.updateProjectionMatrix();
 cam.getWorldDirection(dir);mcam.position.set(cam.position.x,.24-cam.position.y,cam.position.z);aim.copy(cam.position).add(dir);aim.y=.24-aim.y;mcam.lookAt(aim);mcam.updateMatrixWorld();
 tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
 floor.visible=false;ren.setRenderTarget(mirrorRT);ren.render(scene,mcam);ren.setRenderTarget(null);floor.visible=true}

// Volumetric light shafts
const fade=tex(16,64,g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,16,64)});
const shaft=o=>new THREE.MeshBasicMaterial({map:fade,color:0xffd9a0,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:2,fog:false});
const lamps=inst(new THREE.ConeGeometry(3,9,16,1,true),shaft(.15),poles.map(([x,z])=>[x-.8,4.5,z]));
const beamGeo=new THREE.ConeGeometry(1.8,13,16,1,true);beamGeo.translate(0,-6.5,0);beamGeo.rotateX(-Math.PI/2);
const beams=[-.6,.6].map(x=>mesh(beamGeo,shaft(.16),x,.64,2.3,car));

// GPU steam vents
const pos=[],seed=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if((i+j)%2!=0||!i&&j==1)for(let n=0;n<45;n++){pos.push(i*120-7,0,j*120+28);seed.push(R())}
const steamGeo=new THREE.BufferGeometry();steamGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));steamGeo.setAttribute('seed',new THREE.Float32BufferAttribute(seed,1));
const steamMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},
vertexShader:'attribute float seed;uniform float t;varying float a;void main(){float l=fract(t*.22+seed);vec3 p=position+vec3(sin(seed*40.+t)*l*1.3+l*1.5,l*7.,cos(seed*77.)*l*1.3);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(160.,(.5+l*3.)*380./-m.z);a=(1.-l)*smoothstep(0.,.1,l)*(1.-smoothstep(60.,170.,-m.z));}',
fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.85),a*.24*(1.-smoothstep(.1,.5,d)));}'});
const steam=new THREE.Points(steamGeo,steamMat);steam.frustumCulled=false;scene.add(steam);

// Harbour waves & Central Park lawn
const wm=maps(4,14,5),gm=maps(3,9,9);
mesh(new THREE.PlaneGeometry(1400,480,175,60),M('#14607a',.12,.6,{normalMap:wm.normalMap,displacementMap:wm.roughnessMap,displacementScale:1.6,displacementBias:-1.6}),0,-.05,-805).rotation.x=-Math.PI/2;
mesh(new THREE.PlaneGeometry(96,96,64,64),M('#4f7a35',1,0,{map:gm.map,normalMap:gm.normalMap,displacementMap:gm.roughnessMap,displacementScale:.7,displacementBias:-.3}),-180,.1,180).rotation.x=-Math.PI/2;

const camera5=camera,extra5=extra;extra=()=>({...extra5(),k:ride.kind||0});
camera=dt=>{camera5(dt);
 const v=vx*Math.sin(h)+vz*Math.cos(h);if(ride.kind&&!paused)ride.parts[0].children.forEach(w=>{if(w.userData.wheel)w.rotation.x+=v*dt/.43});
 const cars=parked.filter(r=>r.kind).map(r=>[r.g,r.parts[0]]);if(ride.kind)cars.push([car,ride.parts[0]]);
 for(const[at,body]of cars){
  const near=foot&&!flying&&Math.hypot(at.position.x-px,at.position.z-pz)<8;
  const open=(near||forceDoors)?1:0;
  body.children.forEach(d=>{const s=d.userData.door;if(s){d.rotation.x+=(open*1.12-d.rotation.x)*.12;d.rotation.z+=(s*open*.32-d.rotation.z)*.12}});
 }
 friends.forEach(f=>{const k=f.e&&[1,2,3].includes(f.e.k)?f.e.k:0;if((f.kind||0)===k)return;f.g.children.forEach(o=>o.visible=!k);if(f.alt)f.g.remove(f.alt);f.alt=k?makeSuper(k-1):null;if(k)f.g.add(f.alt);f.kind=k});
 const dusk=cfg.time!='Day';lamps.visible=dusk&&cfg.q!='Low';beams.forEach(b=>b.visible=dusk&&!foot);
 steamMat.uniforms.t.value=time;wm.roughnessMap.offset.set(time*.012,time*.02);mirror()};
