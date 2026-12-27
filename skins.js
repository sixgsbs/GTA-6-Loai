// name, jacket, pants, skin, hair, style, shoes
const SK=[['Street',0xe63946,0x1d3557,0xf1c27d,0x222222,'spiky',0xffffff],['Suit',0x15151c,0x15151c,0xe0ac69,0x3b2414,'short',0x111111],['Neon',0x00f5d4,0x7b2cbf,0xffdbac,0xff006e,'spiky',0xff006e],['Army',0x4b5320,0x3a3f1e,0xc68642,0x2f3b1a,'helmet',0x3b2414],['Gold',0xffc300,0xf8f9fa,0x8d5524,0x111111,'cap',0xffc300],['Shadow',0x22222c,0x0b0b0f,0xf1c27d,0x111118,'hood',0xd00000],['Police',0x1d4ed8,0x0f172a,0xe0ac69,0x0f172a,'cap',0x111111],['Racer',0xff2d00,0x111111,0xffdbac,0xff2d00,'helmet',0xffffff],['King',0x6a0dad,0x2d004d,0xf1c27d,0x4a2c17,'crown',0xffd700],['Astronaut',0xf1f5f9,0xcbd5e1,0xc68642,0xf8fafc,'helmet',0x64748b],['Pink',0xff4d8d,0xffffff,0xffdbac,0x8b4513,'long',0xff4d8d],['Hacker',0x0a0a0a,0x111111,0xffdbac,0x0a0a0a,'hood',0x00ff66]];
SK.forEach((s,i)=>$('skin').add(new Option(s[0],i)));
function human(k,lite){const[,top,pants,skin,hair,style,shoes]=SK[k]||SK[0],g=new T.Group;S.add(g);
const joint=(x,y,p)=>{const j=new T.Group;j.position.set(x,y,0);p.add(j);return j};
const limb=(a,b,h,c,p)=>{cyl(a,b,h,c,0,-h/2,0,p);ball(b,c,0,-h,0,p)};
g.legs=[];g.knees=[];g.arms=[];g.elbows=[];
for(const x of[-.18,.18]){const l=joint(x,.95,g),n=joint(0,-.45,l);limb(.17,.13,.45,pants,l);limb(.13,.1,.4,pants,n);box(.24,.14,.42,shoes,0,-.43,.08,n);box(.26,.06,.44,0xeeeeee,0,-.5,.08,n);g.legs.push(l);g.knees.push(n)}
cyl(.38,.27,.75,top,0,1.35,0,g).scale.z=.65;cyl(.28,.28,.1,0x111111,0,.97,0,g).scale.z=.7;
for(const x of[-.44,.44]){const a=joint(x,1.65,g),e=joint(0,-.38,a);ball(.16,top,0,0,0,a);limb(.13,.1,.38,top,a);limb(.1,.07,.33,top,e);ball(.09,skin,0,-.41,0,e);g.arms.push(a);g.elbows.push(e)}
cyl(.1,.11,.16,skin,0,1.78,0,g);ball(.25,skin,0,2.03,0,g).scale.y=1.1;
if(style=='helmet'){ball(.31,hair,0,2.07,-.03,g);box(.4,.14,.1,0x0b1622,0,2.04,.26,g,{roughness:.1})}
else if(style=='hood')ball(.3,hair,0,2.06,-.07,g);
else ball(.265,hair,0,2.1,-.04,g).scale.y=.85;
if(style=='spiky')for(let i=-2;i<3;i++)cyl(0,.07,.2,hair,i*.09,2.34-Math.abs(i)*.03,0,g).rotation.z=-i*.25;
if(style=='long')box(.46,.55,.14,hair,0,1.88,-.2,g);
if(style=='cap'){cyl(.27,.27,.12,top,0,2.26,0,g);box(.3,.04,.24,top,0,2.22,.3,g)}
if(style=='crown')cyl(.2,.17,.18,0xffd700,0,2.36,0,g,{metalness:.4,roughness:.3});
if(lite)g.traverse(m=>m.castShadow=false);else{
for(const x of[-.09,.09]){ball(.045,0xffffff,x,2.06,.22,g);ball(.025,0x1a1a2e,x,2.06,.262,g);box(.11,.025,.03,0x222222,x,2.13,.24,g)}
ball(.04,skin,0,1.99,.25,g);box(.12,.025,.02,0x7a2e2e,0,1.91,.235,g);box(.14,.5,.04,0xffffff,0,1.42,.215,g).rotation.x=.096}
return g}
const walk=(h,t,on)=>h.legs.forEach((l,i)=>{const p=t*9+i*P,a=on?Math.sin(p)*.7:0;l.rotation.x=a;h.knees[i].rotation.x=on?Math.max(0,Math.sin(p-1.6))*.9:0;h.arms[i].rotation.x=-a*.8;h.elbows[i].rotation.x=on?-.5:-.1});
function holdGun(h,i){if(h.gun)h.elbows[1].remove(h.gun);h.gi=i;const w=h.gun=new T.Group,n=[.32,.55,.9,.95,1.3][i]||.3;w.position.y=-.42;h.elbows[1].add(w);
box(.09,n,.12,0x22222a,0,.08-n/2,0,w);box(.07,.12,.2,0x3b2414,0,.04,-.12,w);
if(i==1||i==3)box(.07,.12,.28,0x111111,0,-.2,-.18,w);
if(i==2)box(.13,.3,.09,0x3b2414,0,-.45,-.05,w);
if(i==4)box(.1,.35,.1,0x111111,0,-.35,.12,w)}
