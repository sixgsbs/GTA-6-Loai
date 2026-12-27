// city (same for every player)
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const tex=[3,6,10].map(f=>{const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='#667';x.fillRect(0,0,64,128);
for(let i=4;i<64;i+=12)for(let j=4;j<128;j+=10){x.fillStyle=rnd()<.3?'#ffe29a':'#1d2a44';x.fillRect(i,j,8,6)}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,f/5);return t});
const B=[];const solid=(x,z,w,d,h,c,o)=>{box(w,h,d,c,x,h/2,z,S,o);B.push([x,z,w/2,d/2,h])};
box(720,1,720,0x2b2b33,0,-.5,0).castShadow=false;
for(let i=-4;i<4;i++)for(let j=-4;j<4;j++){const x=i*60+30,z=j*60+30,park=!i&&!j;
box(44,.2,44,park?0x3a7d44:0x8a8a90,x,.05,z).castShadow=false;
if(park){for(let n=0;n<14;n++){const a=x-18+rnd()*36,b=z-18+rnd()*36;cyl(.3,.4,3,0x6b4226,a,1.5,b);ball(2,0x2d6a4f,a,4,b)}continue}
if(i==-1&&!j){solid(x,z,30,30,8,0xd62828);continue}
for(const a of[-10,10])for(const b of[-10,10]){const k=rnd()*3|0,h=[10,22,42][k]+rnd()*10;solid(x+a,z+b,17,17,h,[0xffffff,0xd9a58b,0x9fc5e8][rnd()*3|0],{map:tex[k],emissive:0x555555,emissiveMap:tex[k]})}}
{const m=new T.InstancedMesh(new T.BoxGeometry(.3,.02,5),new T.MeshBasicMaterial({color:0xffd166}),720),o=new T.Object3D;let k=0;const put=(x,z,a)=>{o.position.set(x,.02,z);o.rotation.y=a;o.updateMatrix();m.setMatrixAt(k++,o.matrix)};for(let r=-240;r<=240;r+=60)for(let n=-240;n<240;n+=12){put(r,n,0);put(n,r,P/2)}m.frustumCulled=false;S.add(m)}
{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,256,64);x.fillStyle='#0ff';x.font='bold 40px sans-serif';x.fillText('GUN SHOP',20,46);
mesh(new T.PlaneGeometry(16,4),0,-30,6,14.9,S,{map:new T.CanvasTexture(c),emissive:0xffffff,emissiveMap:new T.CanvasTexture(c)}).rotation.y=P}
const SHOP={x:-30,z:8};cyl(2,2,.1,0x00ffff,SHOP.x,.2,SHOP.z,S,{emissive:0x008888});

