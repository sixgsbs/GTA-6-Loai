// multiplayer through a relay server, so it works across phone networks
let mq;
start=mode=>{me.k=+$('skin').value;audio();
if(!mode){$('menu').style.display='none';return}
const say=t=>$('msg').textContent=t;
room=$('code').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');
if(!room)return say('Type a room code first');
if(!window.mqtt)return say('Multiplayer did not load. Reload the page.');
if(mq)mq.end(true);others_clear();say('Connecting…');
const topic='libertyrush/v5/'+room,pub=d=>mq.publish(topic,JSON.stringify([id,d]));
mq=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{connectTimeout:8000});
mq.on('connect',()=>mq.subscribe(topic,e=>{if(e)return say('Could not join the room');conns=[{open:true,send:pub}];$('menu').style.display='none'}));
mq.on('error',()=>say('Server error. Try again.'));
mq.on('close',()=>say('No connection. Try mobile data or another Wi-Fi.'));
mq.on('message',(_,raw)=>{try{const[from,d]=JSON.parse(raw);if(from===id)return;
if(d.w){d.w.forEach((a,i)=>V[i]&&([V[i].x,V[i].y,V[i].z,V[i].r]=a));return}
if(d.id&&!others[d.id]){if(Object.keys(others).length>=3)return;if(mode=='host')pub({w:V.map(v=>[v.x,v.y,v.z,v.r])})}
recv(d)}catch(e){}})};
function others_clear(){for(const k in others){S.remove(others[k].m);delete others[k]}}
