// smooth car bodies for every vehicle
const std=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.6,...o});
const blob=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,6,32,32,32);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})})();
const put=(p,g,m,x=0,y=0,z=0,shadow=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=shadow;p.add(o);return o};
const contact=(p,w,d)=>put(p,new T.PlaneGeometry(w,d),blob,0,.07,0,false).rotation.x=-P/2;
// station: [z, half width, top, bottom]
function loft(st,taper){const N=28,v=[],ix=[],pw=a=>Math.sign(a)*Math.pow(Math.abs(a),.5);
for(const[z,w,t,b]of st)for(let k=0;k<N;k++){const a=k/N*2*P,s=pw(Math.sin(a));v.push(w*pw(Math.cos(a))*(1-taper*Math.max(0,s)),(t+b)/2+(t-b)/2*s,z)}
for(let i=0;i<st.length-1;i++)for(let k=0;k<N;k++){const a=i*N+k,b=i*N+(k+1)%N;ix.push(a,b,a+N,b,b+N,a+N)}
const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g}
const SHAPES={
sport:[[[-2.4,.05,.7,.6],[-2.3,.85,.98,.34],[-1.5,1.09,1.1,.3],[-.4,.97,1,.3],[.7,.99,.95,.3],[1.6,1.07,.9,.3],[2.25,.9,.66,.3],[2.45,.05,.48,.42]],[[-1.5,.05,1.05,1],[-.7,.76,1.46,.9],[0,.76,1.45,.9],[1.15,.05,.95,.9]]],
sedan:[[[-2.4,.05,.85,.7],[-2.25,.9,1.1,.4],[-1.3,1.02,1.15,.34],[.9,1.02,1.12,.34],[1.9,1,1,.36],[2.3,.82,.84,.4],[2.45,.05,.66,.56]],[[-1.75,.05,1.1,1],[-1,.84,1.74,1],[.3,.84,1.74,1],[1.4,.05,1.12,1]]],
suv:[[[-2.35,.05,1,.8],[-2.25,.95,1.35,.46],[-1.3,1.05,1.4,.4],[.9,1.05,1.38,.4],[2,1.02,1.25,.42],[2.3,.85,1.05,.48],[2.4,.05,.8,.7]],[[-2.25,.05,1.4,1.3],[-2,.9,2.12,1.25],[.4,.9,2.12,1.25],[1.45,.05,1.35,1.25]]]};
const made={};for(const k in SHAPES){const[b,c]=SHAPES[k],[,w,t]=c[1],z=c[1][0],e=c[2][0];
made[k]=[loft(b,.12),loft(c,.28),loft([[z-.15,.05,t,t-.05],[z,w*.72,t+.04,t-.1],[e,w*.72,t+.04,t-.1],[e+.15,.05,t,t-.05]],.2)]}
const tyre=new T.TorusGeometry(.34,.13,14,28).rotateY(P/2),disc=new T.CylinderGeometry(.29,.29,.16,24).rotateZ(P/2),spoke=new T.BoxGeometry(.03,.56,.07),arch=new T.TorusGeometry(.52,.06,8,24,P).rotateY(P/2);
const rubber=std(0x0a0a0a,{roughness:.9}),dark=std(0x17181c,{metalness:.8,roughness:.35}),silver=std(0xd8dde3,{metalness:1,roughness:.2}),head=std(0xffffff,{emissive:0xcfe8ff}),tail=std(0xff2020,{emissive:0xdd0000}),glass=new T.MeshPhysicalMaterial({color:0x0c1a2a,metalness:.9,roughness:.03,clearcoat:1});
// paint: [seats, calipers, rims, rear wing, doors open when parked]
const SUPER={[0x2a2d31]:[0x8e0f18,0xe8b800,dark,false,true],[0x07070a]:[0x8e0f18,0xd0101c,dark,true,false],[0x0f3d24]:[0xc4531c,0xff7a00,silver,false,true]};
const paintFor={};
car=(t,c)=>{const sp=SUPER[c],kind=sp||t==0||t==3?'sport':t==1||t==5?'sedan':'suv',g=new T.Group;S.add(g);
const paint=paintFor[c]||(paintFor[c]=new T.MeshPhysicalMaterial({color:c,metalness:.65,roughness:.28,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}));
const[body,cab,roof]=made[kind];put(g,body,paint);put(g,cab,glass);put(g,roof,paint);contact(g,3.4,6);
const front=kind=='sport'?2.3:2.32,y=kind=='suv'?1:.72;
for(const s of[-1,1]){put(g,new T.BoxGeometry(.5,.07,.12),head,s*.58,y,front).rotation.y=s*.3;put(g,new T.BoxGeometry(.6,.08,.08),tail,s*.55,y+.2,-2.34);
put(g,new T.BoxGeometry(.3,.14,.2),paint,s*1.1,kind=='suv'?1.45:1.14,.75);put(g,new T.BoxGeometry(.1,.14,2),dark,s*1,.36,0)}
put(g,new T.BoxGeometry(1.2,.2,.08),rubber,0,.5,front+.08);
if(sp&&sp[3]){put(g,new T.BoxGeometry(2.2,.06,.45),dark,0,1.45,-2.1);for(const x of[-.7,.7])put(g,new T.BoxGeometry(.07,.4,.14),dark,x,1.22,-2.05)}
g.wheels=[];for(const s of[-1,1])for(const z of[-1.5,1.5]){const w=new T.Group;w.position.set(s*1.05,.47,z);g.add(w);g.wheels.push(w);
put(w,tyre,rubber);put(w,disc,dark);const rim=sp?sp[2]:silver;for(let i=0;i<5;i++)put(w,spoke,rim,s*.1,0,0,false).rotation.x=i*P/5;
put(g,arch,rubber,s*1.08,.47,z,false);if(sp)put(g,new T.BoxGeometry(.03,.16,.28),std(sp[1]),s*1.14,.66,z,false)}
if(sp){g.doors=[];for(const s of[-1,1]){put(g,new T.BoxGeometry(.03,.42,.9),std(sp[0]),s*.98,.76,.1,false);
const d=new T.Group;d.position.set(s*1.06,.98,.7);g.add(d);g.doors.push(d);d.opens=sp[4];put(d,new T.BoxGeometry(.07,.5,1.2),paint,0,-.22,-.6);put(d,new T.BoxGeometry(.04,.22,.8),glass,0,.13,-.68)}}
return g};
function swingDoors(){V.forEach((v,i)=>{if(v.fly)return;for(const w of v.m.wheels||[])w.rotation.x+=v.v*.035;
const taken=me.veh===i||Object.values(others).some(o=>o.veh===i);for(const d of v.m.doors||[])d.rotation.x+=((d.opens&&!taken?1.15:0)-d.rotation.x)*.1});
const fly=me.veh>=0&&V[me.veh].fly;$('up').classList.toggle('hid',!fly);$('dn').classList.toggle('hid',!fly);$('buy').classList.toggle('hid',!atShop())}
