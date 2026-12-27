// rounded characters with painted faces
const hex=n=>'#'+n.toString(16).padStart(6,'0');
const faces={};const face=(skin,hair)=>faces[skin+'-'+hair]||(faces[skin+'-'+hair]=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.scale(2,2);x.fillStyle=hex(skin);x.fillRect(0,0,256,128);
for(let i=0;i<2500;i++){x.fillStyle=i%2?'#00000009':'#ffffff09';x.fillRect(Math.random()*256,Math.random()*128,1,1)}
const dot=(a,b,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
for(const s of[-1,1]){const e=64+s*11;dot(e,74-6,8,6,'#e0605018');dot(e,62,5,2.8,'#fff');dot(e,62,2.3,2.5,'#4a2c17');dot(e,62,1,1.2,'#000');x.strokeStyle=hex(hair);x.lineWidth=2.2;x.beginPath();x.moveTo(e-6,55);x.quadraticCurveTo(e,52,e+6,55);x.stroke()}
dot(64,84,8,2.6,'#a84a4a');x.fillStyle='#00000040';x.fillRect(57,83.6,14,.8);const t=new T.CanvasTexture(c);t.anisotropy=4;return t})());
const lathe=(pts,m,p,y=0)=>put(p,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),20),m,0,y,0);
const limb=(r1,r2,h,m,p)=>lathe([[.001,-h-r2*.7],[r2*.75,-h-r2*.45],[r2,-h],[r2*1.02,-h*.75],[r1*1.08,-h*.3],[r1,0],[r1*.75,r1*.55],[.001,r1*.75]],m,p);
human=(k,lite)=>{const[,top,pants,skin,hair,style,shoes]=SK[k]||SK[0],g=new T.Group;S.add(g);
const cloth=std(top,{roughness:.85}),jeans=std(pants,{roughness:.9}),flesh=std(skin,{roughness:.55}),mane=std(hair,{roughness:.45}),shoe=std(shoes,{roughness:.4});
const joint=(x,y,p)=>{const j=new T.Group;j.position.set(x,y,0);p.add(j);return j};const ball=(r,m,p,x,y,z)=>put(p,new T.SphereGeometry(r,20,14),m,x,y,z);
g.legs=[];g.knees=[];g.arms=[];g.elbows=[];
for(const x of[-.15,.15]){const l=joint(x,.95,g),n=joint(0,-.45,l);limb(.14,.095,.45,jeans,l);limb(.1,.065,.4,jeans,n);ball(.11,shoe,n,0,-.45,.07).scale.set(.95,.65,1.7);g.legs.push(l);g.knees.push(n)}
lathe([[.001,0],[.23,.02],[.22,.2],[.27,.42],[.34,.58],[.31,.68],[.13,.76],[.001,.77]],cloth,g,.96).scale.z=.66;
lathe([[.001,-.1],[.2,-.06],[.235,.05],[.001,.06]],jeans,g,.96).scale.z=.7;
for(const x of[-.38,.38]){const a=joint(x,1.62,g),e=joint(0,-.38,a);limb(.115,.08,.38,cloth,a);limb(.078,.052,.34,flesh,e);ball(.07,flesh,e,0,-.42,0).scale.set(.75,1.2,1);g.arms.push(a);g.elbows.push(e)}
limb(.085,.085,.12,flesh,g).position.y=1.83;
const h=joint(0,2.0,g);ball(.215,std(0xffffff,{map:face(skin,hair),roughness:.55}),h,0,0,0).scale.y=1.18;
ball(.035,flesh,h,0,-.035,.213).scale.set(.9,1.3,1);for(const s of[-1,1])ball(.045,flesh,h,s*.213,0,0).scale.x=.5;
const cap=(r,len,m)=>{const o=put(h,new T.SphereGeometry(r,28,14,0,2*P,0,P*len),m,0,.025,-.005);o.rotation.x=-.5;o.scale.y=1.15;return o};
if(style=='helmet'){cap(.27,.6,mane);put(h,new T.BoxGeometry(.34,.09,.05),glass,0,.03,.23)}else if(style=='hood')cap(.27,.66,cloth);else if(style=='cap'){cap(.232,.4,cloth);put(h,new T.BoxGeometry(.24,.03,.18),cloth,0,.15,.25)}else cap(.228,.43,mane);
if(style=='spiky')for(let i=-3;i<4;i++)put(h,new T.ConeGeometry(.05,.14,8),mane,i*.05,.27-Math.abs(i)*.018,.04).rotation.z=-i*.2;
if(style=='long')ball(.2,mane,h,0,-.1,-.1).scale.set(1.15,1.5,.7);
if(style=='crown')put(h,new T.CylinderGeometry(.16,.14,.14,10,1,true),std(0xffd700,{metalness:1,roughness:.25,side:T.DoubleSide}),0,.3,0);
if(lite)g.traverse(o=>o.castShadow=false);contact(g,1.1,1.1);return g};
