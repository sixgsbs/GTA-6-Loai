const paints=[];
function shape(pts,w,c,p,o){const g=new T.ExtrudeGeometry(new T.Shape(pts.map(a=>new T.Vector2(...a))),{depth:w,bevelSize:.15,bevelThickness:.15,bevelSegments:3});g.translate(0,0,-w/2);g.rotateY(-P/2);return mesh(g,c,0,0,0,p,o)}
const CARS=[ // Toro supercar, Bavar sedan, Titan SUV
[[[-2.2,.4],[2.3,.4],[2.35,.65],[.8,1],[-1.5,1.15],[-2.25,1]],[[-1.2,1.05],[.8,1],[0,1.5],[-.7,1.5]],55],
[[[-2.3,.45],[2.3,.45],[2.3,.95],[1,1.15],[-2.3,1.15]],[[-1.5,1.15],[1,1.15],[.3,1.75],[-1,1.75]],44],
[[[-2.2,.5],[2.2,.5],[2.2,1.2],[1.1,1.35],[-2.2,1.35]],[[-2.1,1.35],[1.1,1.35],[.6,2.1],[-2,2.1]],36],
[[[-2.3,.45],[2.35,.45],[2.35,.95],[.7,1.1],[-2.3,1.2]],[[-1.5,1.1],[.7,1.1],[.1,1.6],[-.8,1.6]],50],
[[[-2.4,.6],[2.3,.6],[2.3,1.3],[1.3,1.4],[-2.4,1.4]],[[-.4,1.4],[1.3,1.4],[.9,2.2],[-.4,2.2]],34],
[[[-1.9,.45],[2,.45],[2,.9],[1,1.15],[-1.9,1.15]],[[-1.85,1.15],[1,1.15],[.35,1.85],[-1.6,1.85]],38],
[[[-2.3,.5],[2.3,.5],[2.3,1.2],[1.5,1.45],[-2.3,1.45]],[[-2.2,1.45],[1.5,1.45],[1,2.4],[-2.2,2.4]],32]];
function car(t,c){const g=new T.Group;S.add(g);
paints.push(shape(CARS[t][0],1.8,c,g,{metalness:.7,roughness:.2}).material);
shape(CARS[t][1],1.5,0x0b1622,g,{metalness:.9,roughness:.05});
for(const x of[-1.05,1.05])for(const z of[-1.5,1.5]){cyl(.45,.45,.35,0x0a0a0a,x,.45,z,g).rotation.z=P/2;cyl(.27,.27,.37,0xcccccc,x,.45,z,g,{metalness:.9,roughness:.2}).rotation.z=P/2}
for(const x of[-.6,.6]){box(.45,.14,.1,0xffffff,x,.72,CARS[t][0][1][0]+.16,g,{emissive:0xffffcc});box(.5,.12,.1,0xff0000,x,.85,CARS[t][0][0][0]-.16,g,{emissive:0xaa0000})}return g}
