// Friends mode: PeerJS room hosting and real-time player sync.
const friends=new Map();
let peer=null,hosting=false,conns=[],room=location.hash.slice(1).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6),netMsg='Host a room, or enter your friend’s 6-character code.',sent=0,connecting=false;
const tag=document.createElement('div');$('hud').appendChild(tag);
const say=t=>{netMsg=t;if(page==='Friends')show(page)};
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>Array.from({length:6},()=>alphabet[Math.random()*alphabet.length|0]).join('');
const peerId=code=>'nylife-'+code;
function drop(id){const f=friends.get(id);if(!f)return;if(f.g)scene.remove(f.g);if(f.fig)scene.remove(f.fig);if(f.jet)scene.remove(f.jet);if(window.unseen)unseen(f);friends.delete(id)}
function receive(d){
 if(!d||typeof d!=='object')return;
 if(d.bye){if(d.id)drop(d.id);return}
 if(![d.x,d.z,d.h,d.c].every(Number.isFinite))return;
 let f=friends.get(d.id);
 if(!f){
  const g=new THREE.Group(),body=ext.clone(),m=paint.clone();
  body.visible=true;body.traverse(o=>{if(o.material===paint)o.material=m});
  g.add(body);wheels.forEach(w=>g.add(w.piv.clone()));ao(3,5.8,g);
  g.position.set(d.x,0,d.z);scene.add(g);friends.set(d.id,f={g,m});
 }
 if(window.seen)seen(f,d);
 f.d=d;f.e=d.e||null;f.at=performance.now();if(f.m)f.m.color.setHex(d.c);
}
function wire(c){
 c.on('open',()=>{
  if(!conns.includes(c))conns.push(c);
  if(!hosting){car.position.set(5,0,195+R()*40);vx=vz=0}
  connecting=false;
  say(hosting?'Friend connected! Room '+room+' is ready.':'Connected to room '+room+'! Tap Play.');
 });
 c.on('data',d=>{
  if(hosting){d.id=c.peer;for(const other of conns)if(other!==c&&other.open)other.send(d)}
  receive(d);
 });
 c.on('close',()=>{
  conns=conns.filter(x=>x!==c);drop(c.peer);
  if(hosting){for(const other of conns)if(other.open)other.send({id:c.peer,bye:1});say('A friend left room '+room+'.')}
  else say('The host disconnected. Ask them to host a new room.');
 });
 c.on('error',e=>say('Connection failed: '+(e&&e.type||'network error')+'. Check internet on both devices and retry.'));
}
function connect(host,code){
 if(!window.Peer)return say('Multiplayer library did not load. Refresh the page and try again.');
 if(peer){try{peer.destroy()}catch(e){}}
 conns=[];for(const id of [...friends.keys()])drop(id);
 hosting=host;room=code;connecting=true;say('Connecting to the PeerJS service…');
 // Use PeerJS Cloud defaults (HTTPS page => secure WSS on port 443).
 const p=peer=new Peer(host?peerId(room):undefined,{host:'0.peerjs.com',port:443,path:'/',secure:true,debug:1,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun2.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]}});
 let opened=false;
 const serverTimer=setTimeout(()=>{
  if(p===peer&&!opened){connecting=false;say('Could not reach the multiplayer service. Check that this network allows secure connections and retry.');}
 },20000);
 p.on('open',()=>{
  opened=true;clearTimeout(serverTimer);
  if(host){connecting=false;say('ROOM OPEN — give your friends this code: '+room);return}
  say('Found the service. Joining room '+room+'…');
  const c=p.connect(peerId(room),{reliable:true,serialization:'json'});
  wire(c);
  const joinTimer=setTimeout(()=>{if(p===peer&&!c.open)say('Room '+room+' was not reachable. Check the code and make sure the host is still in the game.');},20000);
  c.on('open',()=>clearTimeout(joinTimer));
 });
 if(host)p.on('connection',wire);
 p.on('error',e=>{
  clearTimeout(serverTimer);connecting=false;
  const t=e&&e.type||'network';
  if(t==='unavailable-id')say('That room code is already taken. Tap Host a room for a different code.');
  else if(t==='peer-unavailable')say('No room found with code '+room+'. Ask the host to reopen it.');
  else if(t==='browser-incompatible')say('This browser does not support the required real-time connection.');
  else say('Multiplayer service error: '+t+'. Refresh and try again.');
 });
 p.on('disconnected',()=>{
  if(p===peer&&!p.destroyed){say('Reconnecting to multiplayer service…');try{p.reconnect()}catch(e){say('Lost the multiplayer service. Refresh and host again.');}}
 });
}
const baseShow=show;
show=p=>{
 baseShow(p);btn('nav','Friends',()=>show('Friends'),p==='Friends');
 if(p!=='Friends')return;
 note(netMsg);
 if(hosting&&peer&&peer.open)note('ROOM CODE: '+room+' — share this with your friends.');
 btn('pane','Host a room',()=>connect(true,newCode()));
 const i=document.createElement('input');i.maxLength=6;i.autocomplete='off';i.autocapitalize='characters';i.spellcheck=false;i.placeholder='6-character room code';i.value=room;$('pane').appendChild(i);
 btn('pane','Join',()=>{const code=i.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(/^[A-Z0-9]{6}$/.test(code))connect(false,code);else say('Enter the full 6-character code from your friend.')});
 if(hosting)btn('pane','Copy invite link',()=>{
  const u=location.href.split('#')[0]+'#'+room;
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(()=>say('Invite link copied. Send it to your friends.')).catch(()=>say('Your room code is '+room+'.'));
  else say('Your room code is '+room+'.');
 });
};
function tick(now){
 requestAnimationFrame(tick);
 if(conns.length&&now-sent>100){
  sent=now;const d={id:peer&&peer.id,x:car.position.x,z:car.position.z,h:car.rotation.y,c:paint.color.getHex(),e:window.extra?extra():null};
  for(const c of conns)if(c.open)try{c.send(d)}catch(e){}
 }
 friends.forEach((f,id)=>{
  if(now-f.at>8000)return drop(id);
  const g=f.g,d=f.d;
  if(g&&d){g.position.x+=(d.x-g.position.x)*.22;g.position.z+=(d.z-g.position.z)*.22;g.rotation.y+=Math.atan2(Math.sin(d.h-g.rotation.y),Math.cos(d.h-g.rotation.y))*.22}
  const p=d&&d.e;
  if(g&&!paused&&p&&p.m===0){const dx=car.position.x-g.position.x,dz=car.position.z-g.position.z,q=Math.hypot(dx,dz);if(q>0&&q<2.6){car.position.x+=dx/q*(2.6-q);car.position.z+=dz/q*(2.6-q);vx*=.9;vz*=.9}}
 });
 tag.textContent=friends.size?'Friends nearby: '+friends.size:'';
}
requestAnimationFrame(tick);show(room?'Friends':'');
