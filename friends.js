// Friends mode: phones connect to the host, who passes positions on (PeerJS)
const friends=new Map();let peer,hosting=false,conns=[],room=location.hash.slice(1).toUpperCase().slice(0,4),netMsg='Host a room, or type a friend’s code and join.',sent=0;
const tag=document.createElement('div');$('hud').appendChild(tag);
const say=t=>{netMsg=t;if(page=='Friends')show(page)};
const newCode=()=>Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[R()*23|0]).join('');
function drop(id){const f=friends.get(id);if(f){scene.remove(f.g);window.unseen&&unseen(f);friends.delete(id)}}
function receive(d){if(d.bye)return drop(d.id);if(![d.x,d.z,d.h,d.c].every(Number.isFinite))return;let f=friends.get(d.id);
 if(!f){const g=new THREE.Group(),body=ext.clone(),m=paint.clone();body.visible=true;body.traverse(o=>{if(o.material&&o.material.color===paint.color)o.material=m});g.add(body);wheels.forEach(w=>g.add(w.piv.clone()));ao(3,5.8,g);g.position.set(d.x,0,d.z);scene.add(g);friends.set(d.id,f={g,m})}
 window.seen&&seen(f,d);f.d=d;f.at=performance.now();f.m.color.setHex(d.c)}
function wire(c){c.on('open',()=>{conns.push(c);if(!hosting){car.position.set(5,0,195+R()*40);vx=vz=0}say((hosting?'A friend joined room ':'You are in room ')+room+'. Tap Play.')});
 c.on('data',d=>{if(hosting){d.id=c.peer;conns.forEach(o=>o!==c&&o.send(d))}receive(d)});
 c.on('close',()=>{conns=conns.filter(o=>o!==c);drop(c.peer);if(hosting)conns.forEach(o=>o.send({id:c.peer,bye:1}));say(hosting?'A friend left.':'The host left.')})}
function connect(host,code){if(!window.Peer)return say('Friends mode did not load. Check your internet.');
 if(peer)peer.destroy();conns=[];[...friends.keys()].forEach(drop);hosting=host;room=code;say('Connecting…');
 const p=peer=host?new Peer('dubailife-'+code):new Peer();
 p.on('open',()=>{if(host)return say('Room '+code+' is open. Send the invite to your friends.');wire(p.connect('dubailife-'+code));setTimeout(()=>{if(p===peer&&!conns.length)say('Could not reach your friend. Try the same Wi-Fi.')},15000)});
 if(host)p.on('connection',wire);
 p.on('error',e=>say(e.type=='peer-unavailable'?'No room with that code. Is the host still in the game?':'Could not connect ('+e.type+'). Use your GitHub link.'))}
const baseShow=show;
show=p=>{baseShow(p);btn('nav','Friends',()=>show('Friends'),p=='Friends');if(p!='Friends')return;
 note(netMsg);btn('pane','Host a room',()=>connect(true,newCode()));
 const i=document.createElement('input');i.maxLength=4;i.placeholder='Code';i.value=room;$('pane').appendChild(i);
 btn('pane','Join',()=>i.value.length==4&&connect(false,i.value.toUpperCase()));
 if(hosting)btn('pane','Send invite',()=>{const u=location.href.split('#')[0]+'#'+room;navigator.share?navigator.share({url:u}).catch(()=>{}):say(u)})};
function tick(now){requestAnimationFrame(tick);
 if(conns.length&&now-sent>80){sent=now;const d={id:peer.id,x:car.position.x,z:car.position.z,h:car.rotation.y,c:paint.color.getHex(),e:window.extra&&extra()};conns.forEach(c=>c.open&&c.send(d))}
 friends.forEach((f,id)=>{if(now-f.at>6000)return drop(id);const g=f.g,d=f.d;g.position.x+=(d.x-g.position.x)*.2;g.position.z+=(d.z-g.position.z)*.2;g.rotation.y+=Math.atan2(Math.sin(d.h-g.rotation.y),Math.cos(d.h-g.rotation.y))*.2;
  const dx=car.position.x-g.position.x,dz=car.position.z-g.position.z,q=Math.hypot(dx,dz);if(!paused&&q>0&&q<2.6){car.position.x+=dx/q*(2.6-q);car.position.z+=dz/q*(2.6-q);vx*=.9;vz*=.9}});
 tag.textContent=friends.size?'Friends driving: '+friends.size:''}
requestAnimationFrame(tick);show(room?'Friends':'');
