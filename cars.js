// Car models: glossier, more detailed supercar and shaped traffic cars
{const dark=M('#0b0c0e',.35,.5),steel=M('#c6ccd4',.18,1),red=M('#c21818',.35,.3),shell=M('#fff',.2,.6);
paint.roughness=.13;paint.metalness=.7;paint.envMapIntensity=1.7;
for(const s of[-1,1]){for(const z of[1.45,-1.45])mesh(new THREE.TorusGeometry(.47,.07,8,20,Math.PI),dark,s,.42,z,ext).rotation.y=Math.PI/2;
 B(.12,.13,2,dark,s*.98,.36,0,ext);Cy(.1,.1,.2,12,steel,s*.25,.55,-2.45,ext).rotation.x=Math.PI/2}
for(let i=0;i<5;i++){B(.04,.2,.35,dark,i*.3-.6,.38,-2.32,ext);B(1.2,.03,.09,dark,0,1.11,-1.15-i*.2,ext)}
wheels.forEach(o=>B(.38,.17,.1,red,0,.19,0,o.piv));
const tire=new THREE.CylinderGeometry(.4,.4,.3,18),hub=new THREE.CylinderGeometry(.23,.23,.32,10);tire.rotateZ(Math.PI/2);hub.rotateZ(Math.PI/2);
const models=[[[[-2.2,.45],[2.2,.42],[2.24,.74],[1.2,.98],[-1.6,1.05],[-2.2,.95]],[[-1.35,1.02],[1.15,.98],[.45,1.5],[-.8,1.52]],1.75,[1.4,1.25,1.54,-.18],1.4],
[[[-2.3,.5],[2.3,.48],[2.34,.95],[1.3,1.2],[-2.3,1.25]],[[-2.2,1.2],[1.25,1.18],[.7,1.85],[-2.15,1.9]],1.9,[1.6,2.8,1.93,-.72],1.45],
[[[-4.5,.55],[4.5,.55],[4.5,1.45],[-4.5,1.45]],[[-4.4,1.45],[4.45,1.45],[4.3,2.6],[-4.4,2.6]],2.4,[2.2,8.7,2.68,-.05],3]].map(([bp,gp,w,r,wz])=>{const t=new THREE.Group();
 wedge(bp,w,shell,(y,z)=>w>2.2?1:1-Math.max(0,Math.abs(z)-1.7)*.1,t);wedge(gp,w-.2,glass,y=>w>2.2?1:1-Math.max(0,y-1.1)*.18,t);B(r[0],.08,r[1],shell,0,r[2],r[3],t);
 for(const s of[-1,1]){for(const z of[-wz,wz]){mesh(tire,leather,s*w/2,.4,z,t);mesh(hub,steel,s*w/2,.4,z,t)}
  B(.42,.13,.06,head,s*w*.3,.72,bp[1][0]+.08,t);B(.42,.13,.06,tail,s*w*.3,.75,bp[0][0]-.08,t);B(.2,.12,.14,shell,s*(w/2+.12),1.15,wz*.55,t)}
 return t});
traffic.forEach((c,i)=>{c.type=i%7==0?2:i%3==0?1:0;const colour=c.g.children[0].material;
 [...c.g.children].forEach(o=>{if(!o.geometry.type.startsWith('Plane'))c.g.remove(o)});
 const m=models[c.type].clone();m.traverse(o=>{o.castShadow=true;if(o.material===shell)o.material=colour});c.g.add(m)})
// Player supercar finish pass: aerodynamic body trim, lights, vents and wheel detailing.
{
 const carbon=M('#101318',.3,.72),alloy=M('#c5cbd2',.22,.92),rubber=M('#08090b',.92,0),lamp=M('#eaf6ff',.12,.25,{emissive:C('#b9dfff')}),brake=M('#a9131d',.28,.35),gold=M('#d8a83d',.3,.72);
 // Front splitter and sculpted lower intake.
 B(1.95,.09,.48,carbon,0,.34,2.18,ext);
 B(1.2,.18,.055,rubber,0,.62,2.22,ext);
 B(.48,.045,.035,alloy,-.48,.64,2.25,ext);B(.48,.045,.035,alloy,.48,.64,2.25,ext);
 // Hood channels and subtle center ridge.
 for(const x of[-.48,.48]){B(.075,.018,.92,carbon,x,.985,1.28,ext);B(.025,.012,.72,alloy,x,.999,1.28,ext)}
 B(.055,.035,1.05,paint,0,1.025,1.25,ext);
 // Side skirts and recessed side intakes.
 for(const x of[-1,1]){
  B(.12,.16,2.35,carbon,x*1.02,.38,0,ext);
  B(.035,.055,1.9,alloy,x*1.09,.43,0,ext);
  B(.035,.23,.52,carbon,x*1.015,.82,-.48,ext);
  B(.018,.12,.35,alloy,x*1.04,.84,-.48,ext);
  // Door handles and mirror housings.
  B(.035,.035,.22,alloy,x*1.015,.91,-.05,ext);
  B(.13,.08,.2,carbon,x*1.13,1.03,.63,ext);
 }
 // Rear diffuser, exhaust tips, continuous tail-light strip and wing.
 B(1.65,.2,.38,carbon,0,.36,-2.18,ext);
 for(const x of[-.58,.58]){
  Cy(.09,.09,.16,16,alloy,x,.53,-2.34,ext).rotation.x=Math.PI/2;
  Cy(.055,.055,.17,16,carbon,x,.53,-2.35,ext).rotation.x=Math.PI/2;
  B(.48,.055,.035,brake,x,.84,-2.39,ext);
 }
 B(1.85,.07,.12,carbon,0,1.12,-1.72,ext);
 for(const x of[-.72,.72])B(.08,.3,.08,carbon,x,1.0,-1.72,ext);
 B(2.0,.055,.12,paint,0,1.15,-1.72,ext);
 // Detailed alloy wheel faces, bolts and red brake calipers.
 wheels.forEach(({piv,w})=>{
  Cy(.245,.245,.39,24,alloy,0,0,0,w).rotation.z=Math.PI/2;
  Cy(.17,.17,.4,24,carbon,0,0,0,w).rotation.z=Math.PI/2;
  for(let k=0;k<10;k++){
   const a=k*Math.PI/5;
   const spoke=B(.045,.27,.045,alloy,Math.cos(a)*.105,Math.sin(a)*.105,0,w);
   spoke.rotation.z=a;
  }
  B(.055,.22,.07,brake,.19,0,0,w);
  for(let k=0;k<5;k++){
   const a=k*Math.PI*2/5;
   mesh(new THREE.SphereGeometry(.018,8,6),gold,0,0,0,w).position.set(Math.cos(a)*.19,Math.sin(a)*.19,.205);
  }
 });
}}
