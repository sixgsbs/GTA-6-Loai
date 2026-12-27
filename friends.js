// Friends mode: PeerJS room host/join and real-time player sync.
const friends=new Map();
let peer=null,hosting=false,conns=[],room=location.hash.slice(1).toUpperCase().slice(0,4),netMsg='Host a room, or type a friend’s code and join.',sent=0,connecting=false;
const tag=document.createElement('div');$('hud').appendChild(tag);
const say=t=>{netMsg=t;if(page==='Friends')show(page)};
const newCode=()=>Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random()*23|0]).join('');
function drop(id){const f=friends.get(id);if(!f){return}if(f.g)scene.remove(f.g);if(f.fig)scene.remove(f.fig);if(f.jet)scene.remove(f.jet);if(window.unseen)unseen(f);friends.delete(id)}
function receive(d){
 if(!d||d.bye){if(d&&d.id)drop(d.id);return}
 if(![d.x,d.z,d.h,d.c].every(Number.isFinite))return;
 let f=friends.get(d.id);
 if(!f){const g=new THREE.Group(),body=ext.clone(),m=paint.clone();body.visible=true;body.traverse(o=>{if(o.material===paint)o.material=m});g.add(body);wheels.forEach(w=>g.add(w.piv.clone()));g.position.set(d.x,0,d.z);scene.add(g);friends.set(d.id,f={g,m})}
 if(window.seen)seen(f,d);f.d=d;f.at=performance.now();if(f.m)f.m.color.setHex(d.c)
}
function wire(c){
 c.on('open',()=>{
  if(!conns.includes(c))conns.push(c);
  if(!hosting){car.position.set(5,0,195+Math.random()*40);vx=vz=0}
  connecting=false;say((hosting?'Room '+room+' is open. ':'Joined room '+room+'. ')+'Tap Play to start driving.');
 });
 c.on('data',d=>{if(hosting){d.id=c.peer;conns.forEach(o=>{if(o!==c&&o.open)o.send(d)})}receive(d)});
 c.on('close',()=>{conns=conns.filter(o=>o!==c);drop(c.peer);if(hosting){conns.forEach(o=>o.open&&o.send({id:c.peer,bye:1}));say('A friend left room '+room+'.')}else say('The host disconnected. Ask them to host again.')});
 c.on('error',e=>say('Connection error: '+(e&&e.type||'network error')+'. Check both players are online and retry.'));
}
function connect(host,code){
 if(!window.Peer)return say('Multiplayer service did not load. Refresh the page and try again.');
 if(peer){try{peer.destroy()}catch(e){}}
 conns=[];[...friends.keys()].forEach(drop);hosting=host;room=code.toUpperCase();connecting=true;say('Connecting to multiplayer service…');
 const options={host:'0.peerjs.com',port:443,path:'/',secure:true,debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]}};
 const p=peer=new Peer(host?'nylife-'+room:undefined,options);
 const timeout=setTimeout(()=>{if(p===peer&&connecting){connecting=false;say(host?'Room setup timed out. Refresh and try Host a room again.':'Could not find room '+room+'. Check the code and make sure the host is still online.')}},18000);
 p.on('open',id=>{
  clearTimeout(timeout);
  if(host){say('Room '+room+' is OPEN. Give your friends this code: '+room);return}
  say('Found multiplayer service. Joining room '+room+'…');
  const c=p.connect('nylife-'+room,{reliable:true});
  wire(c);
  const joinTimer=setTimeout(()=>{if(p===peer&&!conns.length)say('Could not join room '+room+'. Check the code and ask the host to reopen the room.')},15000);
  c.on('open',()=>clearTimeout(joinTimer));
 });
 if(host)p.on('connection',wire);
 p.on('error',e=>{clearTimeout(timeout);connecting=false;const t=e&&e.type||'network';say(t==='unavailable-id'?'That room code is already in use. Tap Host a room again for a new code.':t==='peer-unavailable'?'No room found with that code. Ask the host to create a new room.':'Multiplayer error: '+t+'. Refresh and try again.')});
 p.on('disconnected',()=>{if(p===peer&&!p.destroyed){try{p.reconnect()}catch(e){say('Lost multiplayer service. Refresh and try again.')}}});
}
const baseShow=show;
show=p=>{baseShow(p);btn('nav','Friends',()=>show('Friends'),p==='Friends');if(p!=='Friends')return;
 note(netMsg);
 if(hosting&&peer&&peer.open)note('Your room code: '+room);
 btn('pane','Host a room',()=>connect(true,newCode()));
 const i=document.createElement('input');i.maxLength=4;i.autocomplete='off';i.autocapitalize='characters';i.placeholder='4-letter room code';i.value=room;$('pane').appendChild(i);
 btn('pane','Join',()=>{const code=i.value.trim().toUpperCase();if(/^[A-Z]{4}$/.test(code))connect(false,code);else say('Enter the 4-letter code from your friend.')});
 if(hosting)btn('pane','Copy invite link',()=>{const u=location.href.split('#')[0]+'#'+room;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(()=>say('Invite link copied. Send it to your friends.')).catch(()=>say('Room code: '+room));else say('Room code: '+room)});
};
function tick(now){requestAnimationFrame(tick);
 if(conns.length&&now-sent>80){sent=now;const d={id:peer&&peer.id,x:car.position.x,z:car.position.z,h:car.rotation.y,c:paint.color.getHex(),e:window.extra&&extra()};conns.forEach(c=>{if(c.open)c.send(d)})}
 friends.forEach((f,id)=>{if(now-f.at>6000)return drop(id);const g=f.g,d=f.d;if(g){g.position.x+=(d.x-g.position.x)*.2;g.position.z+=(d.z-g.position.z)*.2;g.rotation.y+=Math.atan2(Math.sin(d.h-g.rotation.y),Math.cos(d.h-g.rotation.y))*.2}
 const p=d&&d.e;if(!paused&&p&&p.m===0){const dx=car.position.x-g.position.x,dz=car.position.z-g.position.z,q=Math.hypot(dx,dz);if(g&&q>0&&q<2.6){car.position.x+=dx/q*(2.6-q);car.position.z+=dz/q*(2.6-q);vx*=.9;vz*=.9}}});
 tag.textContent=friends.size?'Friends driving: '+friends.size:'';
}
requestAnimationFrame(tick);show(room?'Friends':'');
