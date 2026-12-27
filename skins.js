// Skins module: outfits for your character, and what your friends see
{
const a=man.children[0].material,b=man.children[1].material,c=man.children[4].material;
man.traverse(o=>{if(o.material===a)o.userData.r=0;if(o.material===b)o.userData.r=1;if(o.material===c)o.userData.r=2})
}
limbs.forEach((l,i)=>l.userData.limb=i);

const LOOKS={
Street:['#f2f0ea','#27415f','#1d140f'],
Kandura:['#fbfaf5','#fbfaf5','#1d140f'],
Suit:['#1b2236','#141927','#2a1a10'],
Pilot:['#5a6b3a','#3d4a29','#1d140f'],
Hero:['#c3152b','#1f3fae','#0d0d0d'],
Gold:['#d9a521','#111111','#f2c14e'],
Osama:['#d6c5a3','#4b6240','#242016'],
Racer:['#171b24','#e33b27','#101114'],
Police:['#172a45','#172a45','#111318'],
Winter:['#e7edf2','#41556b','#242a31'],
NYC:['#9b5b32','#202b38','#17130f']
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
 // Street: hoodie seams, pocket, drawstrings and sneakers.
 outfit('Street',g=>{
  B(.39,.18,.035,black,0,1.02,.135,g);
  B(.13,.12,.025,trim,0,1.32,.14,g);
  for(const x of[-.09,.09])Cy(.012,.012,.16,6,trim,x,1.42,.145,g);
  B(.18,.08,.31,black,0,.12,.04,g);
 });
 // Suit: crisp lapels, tie pin and polished shoes.
 outfit('Suit',g=>{
  for(const x of[-1,1]){const p=B(.12,.34,.035,trim,x*.105,1.25,.137,g);p.rotation.z=x*.34}
  B(.055,.27,.035,red2,0,1.24,.16,g);
  B(.07,.045,.04,gold2,0,1.15,.185,g);
  for(const x of[-.12,.12])B(.17,.09,.29,black,x,.12,.02,g);
 });
 // Pilot: flight harness, shoulder tabs and visor highlights.
 outfit('Pilot',g=>{
  for(const x of[-.13,.13]){const p=B(.045,.5,.035,orange,x,1.2,.145,g);p.rotation.z=x*1.4}
  B(.28,.055,.035,black,0,1.03,.15,g);
  B(.18,.025,.025,gold2,0,1.05,.18,g);
 });
 // Hero: raised chest badge and bright shoulder panels.
 outfit('Hero',g=>{
  const emblem=mesh(new THREE.CircleGeometry(.085,16),gold2,0,1.29,.18,g);
  emblem.rotation.x=0;
  for(const x of[-.21,.21])B(.07,.2,.27,gold2,x,1.35,0,g);
 });
 // Gold: chain and a small pendant.
 outfit('Gold',g=>{
  const chain=mesh(new THREE.TorusGeometry(.14,.012,6,24,Math.PI),gold2,0,1.42,.12,g);
  chain.rotation.x=Math.PI/2;
  mesh(new THREE.OctahedronGeometry(.045),gold2,0,1.3,.17,g);
 });
 // Racer: racing stripes, number plate and gloves.
 outfit('Racer',g=>{
  for(const x of[-.12,.12])B(.045,.52,.018,red2,x,1.2,.132,g);
  B(.2,.13,.025,black,0,1.12,.15,g);
  B(.09,.065,.012,white2,0,1.12,.17,g);
  for(const x of[-.31,.31])B(.13,.12,.13,black,x,1.31,0,g);
 });
 // Police: badge, radio and reflective shoulder bars.
 outfit('Police',g=>{
  B(.085,.09,.025,gold2,-.12,1.37,.14,g);
  B(.09,.13,.08,black,.25,1.37,.02,g);
  for(const x of[-.2,.2])B(.1,.035,.25,trim,x,1.48,0,g);
 });
 // Winter: padded collar, zipper and scarf.
 outfit('Winter',g=>{
  B(.32,.12,.28,white2,0,1.53,0,g);
  B(.035,.42,.025,trim,0,1.22,.14,g);
  B(.34,.07,.08,blue,0,1.44,.11,g);
  for(const x of[-.12,.12])B(.16,.12,.28,black,x,.12,.02,g);
 });
 // NYC: varsity jacket piping and a simple city patch.
 outfit('NYC',g=>{
  for(const x of[-.205,.205])B(.025,.54,.26,orange,x,1.2,0,g);
  B(.13,.13,.025,white2,-.11,1.35,.15,g);
  B(.045,.045,.018,red2,-.11,1.35,.17,g);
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
