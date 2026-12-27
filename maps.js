// Maps: San Francisco and Richmond (California), steering wheel, Ultra polish
const smoke=[];let tram=null;
{const sf=MAP=='sf',box=(w,h0,d,m,x,y,z)=>{const o=B(w,h0,d,m,x,y+h0/2,z);o.castShadow=true;return o},white=M('#f1eee6',.55,.2),dark=M('#3f3640',.8),up=new V(0,1,0);
const hill=M(sf?'#77804f':'#5f7f3f',1);[[-1000,-300,260,120],[-900,620,300,150],[0,1180,420,160],[780,900,300,130],[1150,0,280,140],[900,-1000,300,110],[-750,-1200,340,140]].forEach(([x,z,r,t])=>mesh(new THREE.SphereGeometry(r,24,12),hill,x,-10,z).scale.set(1,t/r,1));
// bridge: red suspension bridge in SF, grey steel in Richmond
const steel=M(sf?'#c0402b':'#7d8790',.5,.5),H=sf?92:34;flat(30,330,road,0,.03,-650);
const link=(a,b,r)=>{const v=b.clone().sub(a),o=Cy(r,r,v.length(),6,steel,0,0,0);o.position.copy(a).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(up,v.normalize())};
for(const z of[-590,-720]){for(const x of[-17,17])box(3.5,H,5,steel,x,0,z);for(const y of[H*.45,H*.72,H-3])box(37.5,3,4,steel,0,y,z);hard.push([0,z,20,4,H])}
for(const x of[-16,16]){const p=[[4,-515],[H,-590],[sf?12:H,-655],[H,-720],[4,-800]].map(([y,z])=>new V(x,y,z));for(let i=0;i<4;i++)link(p[i],p[i+1],sf?.55:.35);
 if(sf)for(let z=-600;z>-715;z-=9){const t=(z+655)/65;link(new V(x,1,z),new V(x,12+(H-12)*t*t,z),.08)}}
if(sf){
 // pointed pyramid tower, round glass tower, white tower on a hill
 Cy(.4,22,190,4,white,60,95,-60).rotation.y=Math.PI/4;add(60,-60,32,32);hard.push([60,-60,12,12,160]);
 Cy(11,16,200,28,facade(1,8,12),-456,100,60);mesh(new THREE.SphereGeometry(11,24,10,0,6.29,0,1.57),white,-456,200,60);add(-456,60,30,30);hard.push([-456,60,15,15,210]);
 mesh(new THREE.SphereGeometry(40,24,12),hill,-60,-2,-60).scale.set(1,.3,1);Cy(5.5,6.5,44,16,white,-60,32,-60);Cy(6.5,6.5,4,16,white,-60,56,-60);add(-60,-60,70,70);hard.push([-60,-60,8,8,60]);
 // painted Victorian houses
 const paints=['#e8a0b4','#9fc9e8','#f3d9a0','#a8d8b0','#c9b2e6','#f0a98c'].map(c=>M(c,.7)),gable=new THREE.ConeGeometry(.707,1,4);gable.rotateY(Math.PI/4);
 for(const z of[60,180])for(const s of[-1,1]){const v=z+s*24;add(-180,v,82,14);for(let i=0;i<7;i++){const x=-180+(i-3)*11.5;box(9.6,12,12,paints[(i+(s>0?3:0))%6],x,0,v);mesh(gable,dark,x,15,v).scale.set(10.4,6,13);box(3.4,10,1.6,white,x-2,0,v+s*6.4);box(1.5,2.8,.3,dark,x-2,0,v+s*7.3);for(const y of[2.5,7]){box(3,3,.2,white,x+2,y-.25,v+s*6);box(2.4,2.5,.3,glass,x+2,y,v+s*6.05)}}}
 // island prison in the bay
 Cy(34,44,10,11,M('#8a7a66',1),260,1,-700);box(32,10,14,M('#d9cfb8',.8),260,6,-700);box(4,22,4,white,276,6,-690);hard.push([260,-700,20,10,30]);
 // cable car
 tram=new THREE.Group();const red=M('#8e1f24',.4,.3),cream=M('#efe2bd',.6);B(2.6,1.2,8,red,0,1.2,0,tram);B(2.5,1,5,glass,0,2.3,0,tram);for(let z=-3.6;z<4;z+=1.2)for(const x of[-1.2,1.2])B(.12,1.3,.12,cream,x,2.4,z,tram);B(2.8,.25,8.4,cream,0,3.1,0,tram);scene.add(tram)
}else{
 // refinery tanks, chimneys, port cranes, containers and street trees
 for(const[x,z]of[[40,-80],[80,-80],[40,-40],[80,-40]]){Cy(16,16,14,28,white,x,7,z);mesh(new THREE.SphereGeometry(16,28,8,0,6.29,0,1.57),white,x,14,z).scale.set(1,.22,1)}add(60,-60,74,74);
 const band=M('#a33a2a',.6);for(let i=0;i<3;i++){const x=-82+i*22,t=52+i*9;Cy(2,3,t,16,white,x,t/2,-60);Cy(2.3,2.3,4,16,band,x,t-4,-60);add(x,-60,7,7);hard.push([x,-60,3,3,t]);
  for(let k=0;k<6;k++)smoke.push({m:mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xcfd3d8,transparent:true,depthWrite:false}),x,t,-60),x,t,o:k/6})}
 const cargo=['#c4512d','#1f6f8b','#3d7a3a','#d0a22c'].map(c=>M(c,.55,.5)),orange=M('#d9661f',.5,.5);
 for(const z of[60,180]){for(let i=0;i<30;i++){const x=-215+(i%5)*9,v=z-24+(i/5|0)*9;for(let k=0;k<1+i*7%3;k++)box(6,2.8,7.8,cargo[(i+k)%4],x,k*2.8,v)}add(-197,z,45,54);
  for(const x of[-166,-140])for(const v of[z-12,z+12]){box(1.6,30,1.6,orange,x,0,v);add(x,v,2,2)}box(62,2.5,4,orange,-165,30,z);hard.push([-153,z,16,14,33])}
 const trunks=[],tops=[];for(let z=-430;z<=430;z+=23)for(const x of[-101,-19,19,101,221,-221]){if(Math.abs(z-Math.round(z/120)*120)<15)continue;trunks.push([x,2,z]);tops.push([x,5,z,R()*6])}
 inst(new THREE.CylinderGeometry(.2,.3,4,6),M('#5b4330',1),trunks,1);inst(new THREE.IcosahedronGeometry(2.1,1),M('#3f6b2f',.95,0,{flatShading:true}),tops,1)}}
// steering wheel, shown only while driving
const wheelPad=document.createElement('div');wheelPad.style.cssText='position:fixed;left:calc(16px + env(safe-area-inset-left,0px));bottom:12px;width:154px;height:154px;z-index:2;touch-action:none';
wheelPad.innerHTML='<svg viewBox="0 0 100 100" width="154" height="154" aria-label="Steering wheel"><circle cx="50" cy="50" r="43" fill="#0003" stroke="#17181c" stroke-width="11"/><circle cx="50" cy="50" r="49" fill="none" stroke="#fff8" stroke-width="1.5"/><path d="M10 50H38M62 50H90M50 62V90" stroke="#c9ccd2" stroke-width="7"/><circle cx="50" cy="50" r="14" fill="#23252b" stroke="#f2b35a" stroke-width="2"/><rect x="47" y="2" width="6" height="11" fill="#f2b35a"/></svg>';
document.body.insertBefore(wheelPad,$('menu'));
let wId=null,wFrom=0,wBase=0,wAng=0;
const pointerAngle=e=>{const r=wheelPad.parentNode.getBoundingClientRect.call(wheelPad);return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
wheelPad.onpointerdown=e=>{e.preventDefault();wId=e.pointerId;wheelPad.setPointerCapture(wId);wFrom=pointerAngle(e);wBase=wAng};
wheelPad.onpointermove=e=>{if(e.pointerId!==wId)return;const now=pointerAngle(e),d=Math.atan2(Math.sin(now-wFrom),Math.cos(now-wFrom));wAng=Math.max(-2.3,Math.min(2.3,wBase+d));wBase=wAng;wFrom=now};
wheelPad.onpointerup=wheelPad.onpointercancel=e=>{if(e.pointerId===wId)wId=null};
// Ultra polish and menus
const vignette=document.createElement('div');vignette.style.cssText='position:fixed;inset:0;pointer-events:none;background:radial-gradient(#0000 55%,#0008);display:none';document.body.insertBefore(vignette,$('hud'));
const setQ11=setQ,show11=show,camera11=camera;let wasDriving=null;
setQ=q=>{setQ11(q);const u=q=='Ultra',a=u?ren.capabilities.getMaxAnisotropy():4;vignette.style.display=u?'':'none';ren.domElement.style.filter=u?'contrast(1.07) saturate(1.1)':'';if(u)scene.fog.far=2100;scene.traverse(o=>{const m=o.material;if(m&&m.map&&m.map.anisotropy!==a){m.map.anisotropy=a;m.map.needsUpdate=true}})};
show=p=>{show11(p);btn('nav','Map',()=>show('Map'),p=='Map');
 if(p=='Map'){for(const[k,n]of[['sf','San Francisco'],['rich','Richmond']])btn('pane',n,()=>{if(k==MAP)return;try{localStorage.setItem('map',k)}catch(e){}location.reload()},k==MAP);note('The game restarts to load the map. Friends need the same map.')}
 if(p=='Graphics')btn('pane',window.rainy?'Rain on':'Rain off',()=>{window.rainy=!window.rainy;setQ(window.rainy&&cfg.q!='Ultra'?'High':cfg.q);show(p)},window.rainy)};
camera=dt=>{camera11(dt);
 const driving=!foot&&!flying&&!riding;
 if(driving!==wasDriving){wasDriving=driving;wheelPad.style.display=driving?'':'none';pad.style.display=driving?'none':'';if(driving){K.L=K.R=K.U=K.D=0}else wId=null;K.x=0;wAng=0}
 if(driving){if(wId===null&&wAng){wAng*=Math.exp(-9*dt);if(Math.abs(wAng)<.03)wAng=0}K.x=Math.max(-1,Math.min(1,wAng/1.7));wheelPad.style.transform=`rotate(${wAng}rad)`}
 if(tram)tram.position.set(-124,0,(time*8)%880-440);
 for(const s of smoke){const l=(time*.12+s.o)%1;s.m.position.set(s.x+l*18,s.t+l*30,-60);s.m.scale.setScalar(2+l*7);s.m.material.opacity=.5*(1-l)}};
show(page);
