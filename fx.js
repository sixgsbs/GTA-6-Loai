// lighting, reflections, grass, guns, post-processing
S.children.find(o=>o.isHemisphereLight).intensity=.35;
{const e=new T.Scene;e.add(new T.Mesh(new T.SphereGeometry(10,16,12),new T.MeshBasicMaterial({map:dusk,side:T.BackSide})));
S.environment=new T.PMREMGenerator(ren).fromScene(e).texture} // image based lighting
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new T.CanvasTexture(c)};
const dummy=new T.Object3D;
// instanced, alpha-mapped grass
{const a=canvasTex(64,64,x=>{x.fillStyle='#000';x.fillRect(0,0,64,64);x.fillStyle='#fff';for(let i=4;i<64;i+=8){x.beginPath();x.moveTo(i-4,64);x.lineTo(i+Math.random()*8-4,6+Math.random()*24);x.lineTo(i+4,64);x.fill()}});
const m=new T.InstancedMesh(new T.PlaneGeometry(.55,.32).translate(0,.16,0),new T.MeshStandardMaterial({color:0x5fae4f,alphaMap:a,alphaTest:.5,side:T.DoubleSide}),2500);
for(let i=0;i<2500;i++){let x,z;do{x=8+Math.random()*44;z=8+Math.random()*44}while(Math.hypot(x-30,z-30)<8);dummy.position.set(x,.15,z);dummy.rotation.y=Math.random()*P;dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)}S.add(m)}
// planar reflection pond
const pond=new T.Reflector(new T.CircleGeometry(7,40),{textureWidth:512,textureHeight:512,color:0x668899});pond.rotation.x=-P/2;pond.position.set(30,.2,30);S.add(pond);
// volumetric light cones under street lamps
const beamMat=new T.MeshBasicMaterial({color:0xffd98a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
map:canvasTex(4,64,x=>{const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,4,64)})});
{const m=new T.InstancedMesh(new T.ConeGeometry(2.6,5,20,1,true),beamMat,64);for(let i=0;i<64;i++){dummy.position.set((i%8-4)*60+9,2.7,((i>>3)-4)*60+9);dummy.rotation.set(0,0,0);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)}m.frustumCulled=false;S.add(m)}
// GPU particles
const dust={t:{value:0},c:{value:new T.Vector3}};
{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([...Array(1500)].map((_,i)=>Math.random()*(i%3==1?10:60)),3));
const m=new T.Points(g,new T.ShaderMaterial({uniforms:dust,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
vertexShader:'uniform float t;uniform vec3 c;void main(){vec3 p=position+vec3(sin(t+position.y),t*.4,t*.3);p.xz=mod(p.xz-c.xz,60.)+c.xz-30.;p.y=mod(p.y,10.);vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=min(50./-v.z,6.);gl_Position=projectionMatrix*v;}',
fragmentShader:'void main(){float a=1.-length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.75,.4,max(a,0.)*.8);}'}));m.frustumCulled=false;S.add(m)}
// guns
const steel=new T.MeshStandardMaterial({color:0x3a3d45,metalness:.9,roughness:.3,roughnessMap:canvasTex(64,64,x=>{for(let i=0;i<900;i++){const v=120+Math.random()*135|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(Math.random()*64,Math.random()*64,6,1)}})});
const wood=new T.MeshStandardMaterial({color:0x6b4226,roughness:.6});
holdGun=(h,i)=>{if(h.gun)h.elbows[1].remove(h.gun);h.gi=i;const w=h.gun=new T.Group,n=[.34,.55,.95,1,1.35][i];w.position.y=-.42;h.elbows[1].add(w);
const part=(g,m,y,z)=>{const p=new T.Mesh(g,m);p.position.set(0,y,z);w.add(p)},bx=(a,b,c,m,y,z)=>part(new T.BoxGeometry(a,b,c),m,y,z),tube=(r,l,y,z)=>part(new T.CylinderGeometry(r,r,l,10),steel,y,z);
bx(.1,n*.6,.15,steel,.1-n*.3,.02);tube(.035,n*.55,.1-n*.8,.05);bx(.08,.12,.24,wood,.03,-.12);bx(.03,.04,.05,steel,.14-n*.55,.12);
if(i==1||i==3)bx(.07,.14,.3,steel,-.18,-.19);if(i==2)tube(.04,n*.5,.1-n*.75,-.03);if(i==3||i==4)bx(.09,.3,.14,wood,.22,.01);if(i==4)tube(.06,.45,-.3,.16);w.muzzle=.1-n*1.08};
if(me.m)holdGun(me.m,gi);
const flash=new T.PointLight(0xffaa33,0,9),spark=new T.Sprite(new T.SpriteMaterial({color:0xffdd77,blending:T.AdditiveBlending}));spark.scale.set(.45,.45,1);S.add(flash,spark);
// post: bloom, colour grade, motion blur
const Target=ren.capabilities.isWebGL2?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget;
const full=new Target(1,1),glow=new T.WebGLRenderTarget(1,1),post=new T.Scene,flat=new T.OrthographicCamera(-1,1,1,-1,0,1);
const pass=(fs,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D a;'+fs,depthTest:false});
const bright=pass('void main(){vec3 s=vec3(0.);for(int i=0;i<24;i++){float g=float(i)*2.4,r=sqrt(float(i))*.006;s+=max(texture2D(a,v+vec2(cos(g),sin(g)*1.7)*r).rgb-.72,0.);}gl_FragColor=vec4(s/24.,1.);}',{a:{value:full.texture}});
const comp=pass('uniform sampler2D b;uniform float turn,speed;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float t=float(i)/7.-.5;c+=texture2D(a,v+vec2(turn,0.)*t+(v-.5)*speed*t).rgb;}c=c/8.+texture2D(b,v).rgb*2.2;c=(c-.5)*1.08+.5;float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.18)*mix(vec3(.94,1.,1.08),vec3(1.07,1.,.93),l);c*=1.-.45*dot(v-.5,v-.5);gl_FragColor=vec4(c,1.);}',{a:{value:full.texture},b:{value:glow.texture},turn:{value:0},speed:{value:0}});
const quad=new T.Mesh(new T.PlaneGeometry(2,2),comp);post.add(quad);
const size=new T.Vector2;let oldYaw=0,fired=0;
function draw(){swingDoors();carHud();dust.t.value=performance.now()/1000;dust.c.value.copy(cam.position);const q=$('q').selectedIndex,now=Date.now();
beamMat.opacity=clamp(.4-sun.intensity*.3,.03,.3);pond.visible=q>0;
if(last!==fired)fired=last;const on=now-fired<60&&me.veh<0;
if(on&&me.m){me.m.arms[1].rotation.x=-P/2-.15;me.m.updateMatrixWorld(true);me.m.gun.localToWorld(spark.position.set(0,me.m.gun.muzzle,.05));flash.position.copy(spark.position)}
spark.visible=on;flash.intensity=on?3:0;
if(!q){ren.setRenderTarget(null);ren.render(S,cam);return}
ren.getDrawingBufferSize(size);if(full.width!==size.x||full.height!==size.y){full.setSize(size.x,size.y);glow.setSize(size.x>>2,size.y>>2)}
comp.uniforms.turn.value=clamp(Math.atan2(Math.sin(yaw-oldYaw),Math.cos(yaw-oldYaw))*.35,-.03,.03);oldYaw=yaw;
comp.uniforms.speed.value=me.veh<0?0:Math.min(.05,Math.abs(V[me.veh].v)*.0006);
ren.setRenderTarget(full);ren.render(S,cam);quad.material=bright;ren.setRenderTarget(glow);ren.render(post,flat);quad.material=comp;ren.setRenderTarget(null);ren.render(post,flat)}
loop();
