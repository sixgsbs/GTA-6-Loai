// Match the reference picture: leafy trees, detailed facades, player, cars, gauge
const leafTex=tex(128,128,g=>{for(let i=0;i<110;i++){const x=12+R()*104,y=12+R()*104;if(Math.hypot(x-64,y-64)>54)continue;g.save();g.translate(x,y);g.rotate(R()*6.3);g.fillStyle=`hsl(${78+R()*40},${35+R()*25}%,${20+R()*24}%)`;g.beginPath();g.ellipse(0,0,11,5,0,0,7);g.fill();g.restore()}});
function crownGeo(){const pos=[],uv=[],nor=[],quad2=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,-1,0,0],[1,1,1,1],[-1,1,0,1]];
 for(let i=0;i<52;i++){const a=R()*6.283,b=Math.acos(2*R()-1),r=Math.cbrt(R())*.85,c=new V(r*Math.sin(b)*Math.cos(a),r*Math.cos(b)*.8,r*Math.sin(b)*Math.sin(a)),e=new THREE.Euler(R()*6,R()*6,R()*6),n=new V(c.x,c.y+.35,c.z).normalize();
  for(const face of[quad2,[...quad2].reverse()])for(const[x,y,u,v]of face){const p=new V(x*.42,y*.42,0).applyEuler(e);pos.push(c.x+p.x,c.y+p.y,c.z+p.z);uv.push(u,v);nor.push(n.x,n.y,n.z)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return g}
{const crown=crownGeo(),leaves=M('#ffffff',.8,0,{map:leafTex,alphaTest:.5}),depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:leafTex,alphaTest:.5});
scene.children.filter(o=>o.isInstancedMesh&&o.geometry.type.startsWith('Icosa')).forEach(o=>{const r=o.geometry.parameters.radius*1.3;o.geometry=crown.clone().scale(r,r,r);o.material=leaves;o.customDepthMaterial=depth;o.castShadow=true})}
// facades: brick and stone, framed windows, blinds, sills, air conditioners
{const KIND=[2,2,1,0],art=['#8e4634','#cfc4ac','#6f8799','#3a3f47'].map((wall,s)=>tex(512,512,g=>{g.scale(2,2);g.fillStyle=wall;g.fillRect(0,0,256,256);
 if(!s){g.fillStyle='#0004';for(let y=0;y<256;y+=3){g.fillRect(0,y,256,.6);for(let x=(y/3%2)*4;x<256;x+=8)g.fillRect(x,y,.6,3)}}
 for(let i=0;i<1500;i++){g.fillStyle=R()<.5?'#ffffff12':'#0000001c';g.fillRect(R()*256,R()*256,2,2)}
 each((x,y)=>{const[a,b,w,t]=pane(KIND[s],x,y),q=g.createLinearGradient(a,b,a+w,b+t);g.fillStyle='#0009';g.fillRect(a-1.5,b-1.5,w+3,t+3);q.addColorStop(0,'#b9d3e8');q.addColorStop(.35,'#3d5a73');q.addColorStop(1,'#0c141d');g.fillStyle=q;g.fillRect(a,b,w,t);
  if(R()<.4){g.fillStyle=R()<.5?'#d8cdb4cc':'#7d8a94cc';g.fillRect(a,b,w,t*(.2+R()*.5))}g.fillStyle='#1b1d21';g.fillRect(a+w/2-.5,b,1,t);g.fillRect(a,b+t*.45,w,1);
  g.fillStyle='#e8e2d4';g.fillRect(a-2,b+t+1,w+4,2);g.fillStyle='#0006';g.fillRect(a-2,b+t+3,w+4,1.5);if(!s&&R()<.1){g.fillStyle='#b9bdc2';g.fillRect(a+3,b+t-6,9,6)}})}));
sets.forEach((s,k)=>{const t=art[k/3|0].clone();t.repeat.copy(s.m.map.repeat);if(MAP=='rich')t.repeat.set(.5,.25);t.needsUpdate=true;s.m.map=t})}
// player: darker skin, hood, zipper and bending knees, in the black jacket
{man.children[2].material.color.copy(C('#8a5b3e'));const hood=mesh(new THREE.SphereGeometry(.15,14,10),man.children[0].material,0,1.48,-.13,man);hood.scale.set(1.2,.75,.7);hood.userData.r=0;
B(.016,.52,.01,M('#6a6e75',.3,.8),0,1.22,.158,man);
limbs.slice(0,2).forEach((l,i)=>{const leg=l.children[0],shoe=l.children[1],cloth2=leg.material,boot=shoe.material;l.remove(leg,shoe);
 const knee=new THREE.Group();knee.position.y=-.4;l.add(knee);const part=(a,b,len,p)=>{const o=mesh(new THREE.CylinderGeometry(a,b,len,12),cloth2,0,-len/2,0,p);o.userData.r=1;o.castShadow=true};
 part(.105,.075,.42,l);part(.078,.056,.4,knee);mesh(new THREE.BoxGeometry(.14,.09,.29),boot,0,-.4,.06,knee)})}
mySkin='Night Agent';applySkin(man,mySkin);
// the three cars fanned across the intersection, doors raised, wet ground below
parked.filter(r=>r.kind).forEach(r=>{const[x,z,a]=[[-1,126,-.7],[-11,122,-1.15],[9,132,-.4]][r.kind-1];r.g.position.set(x,0,z);r.g.rotation.y=a;r.parts[0].children.forEach(d=>{if(d.userData.door)d.scale.set(1,1.4,1.15)})});
floor.position.set(-1,.09,127);floor.scale.set(3,.6,1);Object.assign(floor.material,{transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
traffic.forEach(c=>{if(!c.ax&&!c.k&&c.p>90&&c.p<165)c.p-=100});
// start on foot facing the cars, on a rainy night
window.rainy=true;setQ('High');paused=false;act();paused=true;px=-3;pz=147;pa=Math.PI;man.position.set(px,0,pz);man.rotation.y=pa;
// round speed gauge, minimap moved to the corner
const dial=document.createElement('canvas');dial.width=dial.height=220;dial.style.cssText='position:fixed;left:calc(50% - 118px);bottom:6px;width:108px;height:108px;pointer-events:none';document.body.insertBefore(dial,$('menu'));const pen=dial.getContext('2d');
$('spd').style.display=$('gear').style.display='none';mm.style.left='10px';mm.style.marginLeft='0';
function drawDial(){const kmh=Math.round((flying?jv:Math.hypot(vx,vz))*3.6),rpm=kmh<1?.1:.2+(kmh%45)/45*.65,A=Math.PI*.75,S=Math.PI*1.5,g=pen;g.clearRect(0,0,220,220);g.fillStyle='#000a';g.beginPath();g.arc(110,110,106,0,7);g.fill();
 g.textAlign='center';g.textBaseline='middle';g.font='bold 18px system-ui';for(let i=0;i<=10;i++){const a=A+S*i/10;g.fillStyle=i>8?'#ff4438':'#fff';g.fillText(i,110+Math.cos(a)*84,110+Math.sin(a)*84)}
 const a=A+S*rpm;g.strokeStyle='#ff4438';g.lineWidth=5;g.beginPath();g.arc(110,110,101,A+S*.85,A+S);g.stroke();g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(110,110);g.lineTo(110+Math.cos(a)*68,110+Math.sin(a)*68);g.stroke();
 g.fillStyle='#fff';g.font='bold 40px system-ui';g.fillText(kmh,110,154);g.font='15px system-ui';g.fillText('km/h',110,182)}
const camera12=camera;camera=dt=>{camera12(dt);
 parked.forEach(r=>{if(r.kind)r.parts[0].children.forEach(d=>{const s=d.userData.door;if(s)d.rotation.set(1.3,0,s*.32)})});
 limbs.slice(0,2).forEach(l=>{const t=l.rotation.x;l.children[0].rotation.x=t<-1?1.5:Math.max(0,t)*1.3});
 dial.style.display=paused?'none':'';if(!paused)drawDial()};
show(page);
