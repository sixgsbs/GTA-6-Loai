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
 const m=models[c.type].clone();m.traverse(o=>{o.castShadow=true;if(o.material===shell)o.material=colour});c.g.add(m)})}
