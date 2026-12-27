// three original supercars, chosen by paint colour
const weave=(()=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.fillStyle='#15161a';x.fillRect(0,0,16,16);x.fillStyle='#3a3d44';x.fillRect(0,0,8,8);x.fillRect(8,8,8,8);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(10,4);return t})();
const carbon={map:weave,metalness:.6,roughness:.3};
// paint: [seats, calipers, wheels, rear wing, doors open when parked]
const SUPER={[0x2a2d31]:[0x8e0f18,0xe8b800,0x202226,false,true],[0x07070a]:[0x8e0f18,0xd0101c,0x141416,true,false],[0x0f3d24]:[0xc4531c,0xff7a00,0xd8dde3,false,true]};
function supercar(c,[seat,cal,rim,wing,opens]){const g=new T.Group;S.add(g);
const paint=new T.MeshPhysicalMaterial({color:c,metalness:.75,roughness:.25,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.4});
const P_=m=>(m.material=paint,m),glass={metalness:.9,roughness:.04};
P_(shape([[-2.25,.38],[2.3,.38],[2.42,.56],[1.6,.84],[.75,1],[-1.2,1.12],[-2.3,1.02]],1.75,c,g));
shape([[-1.25,1.1],[.85,.98],[.05,1.47],[-.6,1.47]],1.35,0x14304a,g,glass);
P_(box(1.4,.07,.7,c,0,1.62,-.27,g));
box(2.15,.08,.55,0xffffff,0,.3,2.25,g,carbon);box(2,.22,.4,0xffffff,0,.42,-2.3,g,carbon);
box(1.3,.18,.06,0x050505,0,.52,2.56,g);box(1.9,.06,.05,0xff1010,0,.9,-2.47,g,{emissive:0xdd0000});
if(wing){box(2.2,.07,.5,0xffffff,0,1.5,-2.15,g,carbon);for(const x of[-.7,.7])box(.08,.42,.16,0x111111,x,1.27,-2.1,g)}
g.doors=[];for(const s of[-1,1]){
box(.12,.14,2,0xffffff,s*1.02,.36,0,g,carbon);box(.04,.4,.7,0x050505,s*1.04,.72,-.85,g);
box(.02,.5,1.05,0x0b0b0d,s*1.035,.77,.15,g);box(.03,.46,.3,seat,s*1.045,.82,-.05,g);
box(.55,.05,.09,0xffffff,s*.68,.72,2.36,g,{emissive:0xcfe8ff}).rotation.y=s*.25;
box(.28,.13,.2,0x0a0a0c,s*1.16,1.16,.65,g,{metalness:.8,roughness:.15});
const d=new T.Group;d.position.set(s*1.08,1,.72);g.add(d);g.doors.push(d);d.opens=opens;
P_(box(.07,.56,1.25,c,0,-.23,-.62,d));box(.05,.25,.85,0x14304a,0,.16,-.7,d,glass);
for(const z of[-1.5,1.55]){
cyl(.46,.46,.36,0x0b0b0b,s*1.08,.46,z,g).rotation.z=P/2;cyl(.32,.32,.37,0x333338,s*1.08,.46,z,g,{metalness:.8,roughness:.4}).rotation.z=P/2;
box(.02,.17,.3,cal,s*1.27,.64,z,g);
for(let i=0;i<5;i++)box(.025,.64,.045,rim,s*1.29,.46,z,g,{metalness:.9,roughness:.2}).rotation.x=i*P/5;
cyl(.08,.08,.05,rim,s*1.3,.46,z,g,{metalness:.9,roughness:.2}).rotation.z=P/2;
P_(box(.3,.1,1.05,c,s*1.05,.99,z,g))}}
return g}
{const before=car;car=(t,c)=>SUPER[c]?supercar(c,SUPER[c]):before(t,c)}
function swingDoors(){V.forEach((v,i)=>{if(!v.m.doors)return;const taken=me.veh===i||Object.values(others).some(o=>o.veh===i);
for(const d of v.m.doors)d.rotation.x+=((d.opens&&!taken?1.15:0)-d.rotation.x)*.1})}
