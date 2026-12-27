// Skins module: outfits for your character, and what your friends see
{
const a=man.children[0].material,b=man.children[1].material,c=man.children[4].material;
man.traverse(o=>{if(o.material===a)o.userData.r=0;if(o.material===b)o.userData.r=1;if(o.material===c)o.userData.r=2})
}
limbs.forEach((l,i)=>l.userData.limb=i);

const LOOKS={
Street:['#e9e5dc','#263b56','#171411'],
Kandura:['#f7f5ed','#f7f5ed','#201b16'],
Suit:['#182238','#111827','#24170f'],
Pilot:['#596944','#35432c','#18130f'],
Hero:['#b9132a','#173a9a','#090b10'],
Gold:['#bd8b20','#101114','#e6b94c'],
Osama:['#cbb995','#43583b','#211c15'],
Racer:['#171a22','#cf3027','#0c0e12'],
Police:['#142943','#1b3555','#0b1018'],
Winter:['#dce4eb','#344b63','#20252d'],
NYC:['#874b2c','#1b2938','#15120f']
};

function prop(skin,o){
o.userData.skin=skin;
o.castShadow=true;
o.visible=false;
return o
}

{
const white=M('#fbfaf5',.8),
ink=M('#111111',.5),
red=M('#a30f22',.6),
lens=M('#9fe8ff',.1,.8);

prop('Kandura',Cy(.23,.34,.95,16,white,0,.62,0,man));
prop('Kandura',mesh(new THREE.SphereGeometry(.18,16,10,0,6.29,0,1.7),white,0,1.75,-.02,man));
prop('Kandura',B(.36,.36,.06,white,0,1.62,-.16,man));
prop('Kandura',mesh(new THREE.TorusGeometry(.16,.022,8,24),ink,0,1.83,-.02,man)).rotation.x=Math.PI/2;

prop('Suit',B(.07,.36,.02,red,0,1.27,.125,man));

prop('Pilot',Cy(.17,.17,.08,16,ink,0,1.87,0,man));
prop('Pilot',B(.24,.07,.04,lens,0,1.75,.14,man));

prop('Hero',B(.5,1,.03,red,0,.95,-.2,man)).rotation.x=.18;

prop('Gold',B(.26,.07,.04,ink,0,1.75,.14,man));

// Osama-inspired historical costume skin
const beard=M('#29251e',.8);
const headwear=M('#d6c5a3',.7);
const robe=M('#4b6240',.7);

prop('Osama',Cy(.19,.19,.08,16,headwear,0,1.87,0,man));
prop('Osama',B(.22,.12,.12,beard,0,1.36,.12,man));
prop('Osama',mesh(new THREE.SphereGeometry(.12,12,10),beard,0,1.48,.13,man));
prop('Osama',B(.4,.65,.24,robe,0,.9,0,man));
}

// Extra layered outfit details. Each outfit is one lightweight group so it
// follows the player and is also cloned correctly for multiplayer friends.
function outfit(name,build){
 const g=new THREE.Group();g.userData.skin=name;g.visible=false;man.add(g);build(g);g.traverse(o=>{o.castShadow=true});return g
}
{
 const trim=M('#d9dce2',.55),black=M('#101318',.7),red2=M('#d83225',.5),blue=M('#244c78',.6),gold2=M('#e4b94f',.35,.65),white2=M('#f4f1e9',.65),navy=M('#15243a',.65),orange=M('#ff6b2c',.45),glass2=M('#75c9e8',.2,.4);
 // Refined detailing for the existing outfits only. No new skin entries.
 outfit('Street',g=>{
  const stitch=M('#b8c4d0',.75),zip=M('#aab4c0',.35,.65);
  B(.34,.025,.025,stitch,0,1.48,.139,g);
  B(.035,.24,.025,zip,0,1.22,.145,g);
  B(.3,.025,.025,stitch,0,1.03,.145,g);
  for(const x of[-.105,.105]){Cy(.012,.012,.14,8,zip,x,1.39,.15,g);B(.13,.035,.24,black,x,.12,.04,g)}
 });
 outfit('Kandura',g=>{
  const seam=M('#dedbd2',.85),cord=M('#302d29',.65);
  B(.018,.82,.012,seam,-.17,.91,.126,g);B(.018,.82,.012,seam,.17,.91,.126,g);
  for(const y of[.72,.92,1.12])mesh(new THREE.SphereGeometry(.018,8,6),cord,0,y,.145,g);
  B(.16,.025,.018,seam,0,1.52,.132,g);
 });
 outfit('Suit',g=>{
  const tie=M('#8f1825',.35,.15),pin=M('#d2b36a',.25,.8);
  for(const x of[-1,1]){const p=B(.13,.32,.025,trim,x*.105,1.28,.145,g);p.rotation.z=x*.28}
  B(.065,.3,.025,tie,0,1.24,.17,g);
  mesh(new THREE.SphereGeometry(.025,10,8),pin,0,1.11,.19,g);
  for(const x of[-.12,.12])B(.16,.035,.23,black,x,.12,.04,g);
 });
 outfit('Pilot',g=>{
  const patch=M('#d8c99c',.8),strap=M('#202a22',.65);
  for(const x of[-.13,.13]){const p=B(.055,.48,.04,strap,x,1.2,.15,g);p.rotation.z=x*1.25}
  B(.12,.1,.025,patch,-.12,1.39,.17,g);
  B(.29,.045,.04,black,0,1.02,.15,g);
  for(const x of[-.21,.21])B(.09,.06,.18,orange,x,1.43,0,g);
 });
 outfit('Hero',g=>{
  const emblem=M('#f4d16b',.28,.65);
  mesh(new THREE.CircleGeometry(.09,6),emblem,0,1.3,.18,g);
  for(const x of[-.22,.22])B(.09,.18,.25,emblem,x,1.35,0,g);
  B(.025,.52,.025,red2,0,1.18,.15,g);
 });
 outfit('Gold',g=>{
  const chain=M('#e7c15d',.18,.9),darkGem=M('#25282c',.22,.7);
  const c=mesh(new THREE.TorusGeometry(.145,.014,8,32,Math.PI),chain,0,1.43,.14,g);c.rotation.x=Math.PI/2;
  mesh(new THREE.OctahedronGeometry(.055),chain,0,1.28,.17,g);
  mesh(new THREE.SphereGeometry(.022,10,8),darkGem,0,1.28,.215,g);
 });
 outfit('Osama',g=>{
  const fold=M('#8b9876',.9),wrap=M('#bcae91',.8);
  B(.42,.035,.25,wrap,0,1.77,0,g);
  B(.045,.2,.025,fold,-.12,.88,.135,g);
  B(.045,.2,.025,fold,.12,.88,.135,g);
 });
 outfit('Racer',g=>{
  const number=M('#f1eee8',.4),stripe=M('#e23a2d',.35,.25);
  for(const x of[-.14,.14])B(.035,.52,.025,stripe,x,1.2,.14,g);
  B(.19,.14,.025,black,0,1.12,.16,g);
  B(.09,.07,.018,number,0,1.12,.18,g);
  for(const x of[-.31,.31])B(.12,.1,.12,black,x,1.31,0,g);
 });
 outfit('Police',g=>{
  const badge=M('#d8b55e',.25,.8),radio=M('#101b29',.6);
  mesh(new THREE.CircleGeometry(.055,8),badge,-.13,1.36,.16,g);
  B(.075,.14,.07,radio,.25,1.37,.03,g);
  B(.035,.13,.025,black,.25,1.39,.08,g);
  for(const x of[-.2,.2])B(.1,.025,.25,trim,x,1.48,0,g);
 });
 outfit('Winter',g=>{
  const zipper=M('#9ba8b7',.28,.75),fur=M('#f4f2e9',.9);
  B(.36,.1,.3,fur,0,1.54,0,g);
  B(.035,.44,.025,zipper,0,1.2,.15,g);
  B(.28,.055,.1,blue,0,1.43,.12,g);
  for(const x of[-.12,.12])B(.15,.1,.25,black,x,.12,.04,g);
 });
 outfit('NYC',g=>{
  const piping=M('#e5d8c5',.6),patch=M('#d9c7a8',.8);
  for(const x of[-.205,.205])B(.022,.52,.27,orange,x,1.2,0,g);
  B(.14,.14,.025,patch,-.11,1.35,.15,g);
  B(.08,.08,.02,red2,-.11,1.35,.17,g);
  B(.02,.45,.025,piping,0,1.2,.15,g);
 });
}

let mySkin='Street';

function applySkin(fig,n){
fig.traverse(o=>{
if(o.userData.r!==undefined)
o.material.color.copy(C(LOOKS[n][o.userData.r]))
});
fig.children.forEach(o=>{
if(o.userData.skin)
o.visible=o.userData.skin==n
})
}

const show1=show;

show=p=>{
show1(p);
btn('nav','Skins',()=>show('Skins'),p=='Skins');

if(p=='Skins')
for(const n in LOOKS)
btn('pane',n,()=>{
mySkin=n;
applySkin(man,n);
show(p)
},n==mySkin)
};

function extra(){
const a=flying?jet.position:man.position;
return{
m:flying?2:foot?1:0,
x:+a.x,
y:+a.y,
z:+a.z,
h:flying?jy:pa,
p:flying?jp:0,
s:mySkin,
n:score
}
}

function seen(f,d){
const e=d.e;
if(!e||![e.x,e.y,e.z,e.h,e.p].every(Number.isFinite))return;

if(!f.fig){
f.fig=man.clone();
f.fig.traverse(o=>{
if(o.material)o.material=o.material.clone()
});
f.jet=jet.clone();
scene.add(f.fig,f.jet)
}

if(f.skin!==e.s&&LOOKS.hasOwnProperty(e.s))
applySkin(f.fig,f.skin=e.s);

if(!f.e||f.e.m!=e.m)
(e.m==2?f.jet:f.fig).position.set(e.x,e.y,e.z);

f.e=e;
friendScore=Number(e.n)|0
}

function unseen(f){
if(f.fig)scene.remove(f.fig,f.jet)
}

const camera2=camera;

camera=dt=>{
camera2(dt);

if(paused&&page=='Skins'){
const walking=foot&&!flying,
x=walking?px:car.position.x+Math.cos(h)*2.4,
z=walking?pz:car.position.z-Math.sin(h)*2.4,
a=h+.6;

man.visible=true;
man.position.set(x,0,z);
man.rotation.y=a;

cam.position.set(
x+Math.sin(a)*3.2,
1.6,
z+Math.cos(a)*3.2
);

cam.lookAt(look.set(x,1.1,z))
}else man.visible=foot&&!flying;

friends.forEach(f=>{
const e=f.e;
if(!e)return;

f.fig.visible=e.m==1;
f.jet.visible=e.m==2;

const o=e.m==2?f.jet:f.fig,
far=Math.hypot(e.x-o.position.x,e.z-o.position.z);

o.position.x+=(e.x-o.position.x)*.25;
o.position.y+=(e.y-o.position.y)*.25;
o.position.z+=(e.z-o.position.z)*.25;
o.rotation.y=e.h;
o.rotation.x=-e.p;

const s=far>.08?Math.sin(time*9)*.7:0;

f.fig.children.forEach(c=>{
const i=c.userData.limb;
if(i!==undefined)c.rotation.x=i==0||i==3?s:-s
})
})
};

show(page);
