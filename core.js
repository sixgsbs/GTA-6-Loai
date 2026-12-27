
const T=THREE,$=i=>document.getElementById(i),P=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// name, price, delay ms, pellets, spread, range
const G=[['Pistol',0,400,1,.01,70],['SMG',500,90,1,.05,60],['Shotgun',900,800,7,.13,30],['Rifle',1500,140,1,.015,110],['Sniper',3000,1200,1,0,250]];
const ren=new T.WebGLRenderer({antialias:true});document.body.prepend(ren.domElement);
ren.toneMapping=T.ACESFilmicToneMapping;ren.shadowMap.enabled=true;
const S=new T.Scene,cam=new T.PerspectiveCamera(65,1,.5,1200);
{const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,256);q.addColorStop(0,'#27357a');q.addColorStop(.55,'#f29e7a');x.fillStyle=q;x.fillRect(0,0,4,256);S.background=new T.CanvasTexture(c)}S.fog=new T.Fog(0xf29e7a,80,400);
S.add(new T.HemisphereLight(0xbcd4ff,0x665544,.8));
const sun=new T.DirectionalLight(0xffd6a5,1.4);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:300});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.001;S.add(sun,sun.target);

function mesh(g,c,x=0,y=0,z=0,p=S,o={}){const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.7,...o}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const box=(w,h,d,...a)=>mesh(new T.BoxGeometry(w,h,d),...a);
const cyl=(r,r2,h,...a)=>mesh(new T.CylinderGeometry(r,r2,h,14),...a);
const ball=(r,...a)=>mesh(new T.SphereGeometry(r,14,10),...a);

