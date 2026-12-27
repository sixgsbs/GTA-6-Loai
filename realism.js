// noise, normal + roughness maps, contact AO, soft shadows, mist, detailed models
{
ren.shadowMap.type=T.PCFSoftShadowMap;
const N=128,H=new Float32Array(N*N);
for(const[f,a]of[[8,.5],[16,.3],[64,.2]]){const g=[...Array(f*f)].map(Math.random),at=(x,y)=>g[(y%f)*f+x%f];
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x*f/N,v=y*f/N,i=u|0,j=v|0,p=at(i,j)+(at(i+1,j)-at(i,j))*(u-i),q=at(i,j+1)+(at(i+1,j+1)-at(i,j+1))*(u-i);H[y*N+x]+=a*(p+(q-p)*(v-j))}}
const h=(x,y)=>H[((y+N)%N)*N+(x+N)%N];
const make=fn=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),d=x.createImageData(N,N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)d.data.set([...fn(i,j),255],(j*N+i)*4);x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const grey=base=>make((i,j)=>{const v=base+h(i,j)*(255-base);return[v,v,v]}),albedo=grey(100),pores=grey(205),rough=grey(140);
const normal=make((i,j)=>{const x=(h(i-1,j)-h(i+1,j))*5,y=(h(i,j+1)-h(i,j-1))*5,l=Math.hypot(x,y,1);return[(x/l+1)*127,(y/l+1)*127,(1/l+1)*127]});
const soft=rgb=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,`rgba(${rgb},.7)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)};
const dark=soft('0,0,0'),ao=(w,d,y,p)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:dark,transparent:true,depthWrite:false}));m.rotation.x=-P/2;m.position.y=y;p.add(m);return m};
const brick=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#b9a99a';x.fillRect(0,0,64,64);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){x.fillStyle=['#8f3a30','#9c4436','#7f342c'][(i+j+3)%3];x.fillRect(i*16+(j%2)*8,j*8,15,7)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(8,3);return t})();
const surface=(m,r,colour)=>{const c=t=>{const k=t.clone();k.repeat.set(r,r);k.needsUpdate=true;return k};if(colour)m.map=c(albedo);m.normalMap=c(normal);m.roughnessMap=c(rough);m.normalScale.set(.18,.18);m.roughness=1;m.needsUpdate=true};
S.children.slice().forEach(o=>{const a=o.geometry&&o.geometry.parameters;if(!a||!o.material.isMeshStandardMaterial)return;
if(a.width==720)surface(o.material,240,1);else if(a.width==44)surface(o.material,8,1);else if(a.width==17||a.width==30){if(a.width==30){o.material.map=brick;o.material.color.set(0xffffff)}else surface(o.material,1);const q=ao(a.width*1.6,a.depth*1.6,.17,S);q.position.x=o.position.x;q.position.z=o.position.z}});
const glossy=c=>{const m=new T.MeshPhysicalMaterial({color:c,metalness:.6,roughness:.35,clearcoat:1,clearcoatRoughness:.08});paints.push(m);return m};
const car0=car;car=(t,c)=>{const g=car0(t,c),[,fb,ft,back]=CARS[t][1],f=CARS[t][0][1][0],b=CARS[t][0][0][0];
g.children[0].material=glossy(c);paints.push(g.children[1].material);
box(1.75,.1,ft[0]-back[0]+.15,c,0,ft[1]+.16,(ft[0]+back[0])/2,g).material=glossy(c);
for(const s of[-1,1]){box(.3,.18,.22,c,s*1.2,fb[1]+.15,fb[0]-.15,g);
for(const z of[-1.5,1.5]){mesh(new T.TorusGeometry(.36,.13,8,20),0x0a0a0a,s*1.15,.45,z,g).rotation.y=P/2;
mesh(new T.TorusGeometry(.56,.07,6,16,P),0x111111,s*1.07,.45,z,g).rotation.y=P/2;
for(let i=0;i<3;i++)box(.05,.5,.07,0xdddddd,s*1.25,.45,z,g).rotation.x=i*P/3}
cyl(.09,.09,.2,0x888888,s*.5,.5,b-.2,g).rotation.x=P/2}
box(1,.25,.06,0x050505,0,.6,f+.15,g);box(.6,.18,.05,0xffffff,0,.65,b-.17,g);
g.children.slice(2).forEach(o=>o.castShadow=false);ao(3.6,6.5,.06,g);return g};
const plane0=plane;plane=(c,t)=>{const g=plane0(c,t),n=[9,6,9,14][t],w=[5.5,5,5,8][t];
g.children[0].material=glossy(c);paints.push(g.children[1].material);
for(const s of[-1,1]){if(t!=2)for(let z=2-n/2;z<n/2-1.2;z+=.6)box(.06,.2,.25,0x0b1622,s*(.44+.35*(z+n/2)/n),1.85,z,g);
box(.1,.6,.7,c,s*w,t==1?2.65:1.7,t==2?-3.6:0,g);
const col=s>0?0xff0000:0x00ff00;ball(.1,col,s*w,t==1?2.45:1.5,t==2?-3.2:.9,g,{emissive:col})}
return g};
const human0=human;human=(k,lite)=>{const g=human0(k,lite),s=SK[k]||SK[0];
g.traverse(o=>{if(o.isMesh){o.material.normalMap=normal;o.material.normalScale.set(.3,.3);if(o.material.color.getHex()===(SK[k]||SK[0])[3]){o.material.map=pores;o.material.roughness=.55}}});
if(!lite){for(const x of[-.25,.25])ball(.055,s[3],x,2.02,0,g);
mesh(new T.TorusGeometry(.14,.045,6,16),s[1],0,1.74,0,g).rotation.x=P/2;
box(.03,.6,.03,0xbbbbbb,0,1.36,.245,g);ao(1.3,1.3,.16,g)}return g};
const white=soft('220,220,235'),mist=[...Array(20)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:white,opacity:.14,depthWrite:false}));s.scale.set(34,9,1);s.position.y=1+Math.random()*3;s.ox=Math.random()*120;s.oz=Math.random()*120;S.add(s);return s});
const wrap=v=>(v%120+120)%120-60;
const drift=ms=>{requestAnimationFrame(drift);for(const s of mist){s.visible=$('q').selectedIndex>0;s.position.x=cam.position.x+wrap(s.ox+ms/900-cam.position.x);s.position.z=cam.position.z+wrap(s.oz-cam.position.z)}};requestAnimationFrame(drift);
}
