// Friends mode: PeerJS multiplayer with nametags, TP to friend, horn sync & room invites
const friends = new Map();
let peer, hosting = false, conns = [], room = location.hash.slice(1).toUpperCase().slice(0, 4);
let myName = (localStorage.getItem('sflife_name') || 'Driver').slice(0, 14);
let netMsg = 'Host a room, or type a friend’s 4-letter code and join.', sent = 0;
let hornAt = 0, lastHorn = 0;

const tag = document.createElement('div');
tag.style.cssText = 'font-size:12px;opacity:.9;margin-top:2px;text-shadow:0 1px 4px #000';
$('hud').appendChild(tag);

const say = t => { netMsg = t; if (page == 'Friends') show(page); };
const newCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[R() * 23 | 0]).join('');

function makeTag(label) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(8,12,20,.72)';
  g.beginPath(); g.roundRect(16, 10, 224, 44, 22); g.fill();
  g.strokeStyle = 'rgba(77,255,136,.75)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#fff'; g.font = '700 26px system-ui,sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText((label || 'Friend').slice(0, 14), 128, 33);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(3.2, 0.8, 1); s.position.set(0, 2.9, 0); s.renderOrder = 10;
  return { sprite: s, tex: t, label };
}

function playHorn(vol = 0.16) {
  if (!ac || !cfg.snd) return;
  const now = ac.currentTime;
  [392, 493.88].forEach(hz => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(hz, now);
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    o.connect(f); f.connect(g); g.connect(ac.destination);
    o.start(now); o.stop(now + 0.36);
  });
}

function honk() {
  if (paused) return;
  hornAt = performance.now();
  audio(); playHorn(0.18);
  if (typeof head !== 'undefined') {
    const prev = head.emissiveIntensity;
    head.emissiveIntensity = 5;
    setTimeout(() => { head.emissiveIntensity = cfg.time == 'Night' ? 2 : prev; }, 260);
  }
}

const hornBtn = document.createElement('button');
hornBtn.textContent = 'Horn';
hornBtn.style.cssText = 'width:auto;padding:0 12px';
$('t').prepend(hornBtn);
hornBtn.onclick = honk;
addEventListener('keydown', e => { if (e.code == 'KeyH') honk(); });

function drop(id) {
  const f = friends.get(id);
  if (f) {
    scene.remove(f.g);
    if (f.tag) { f.g.remove(f.tag.sprite); f.tag.tex.dispose(); }
    window.unseen && unseen(f);
    friends.delete(id);
  }
}

function receive(d) {
  if (d.bye) return drop(d.id);
  if (![d.x, d.z, d.h, d.c].every(Number.isFinite)) return;
  let f = friends.get(d.id);
  if (!f) {
    const g = new THREE.Group(), body = ext.clone(), m = paint.clone();
    body.visible = true;
    body.traverse(o => { if (o.material === paint) o.material = m; });
    g.add(body);
    wheels.forEach(w => g.add(w.piv.clone()));
    ao(3, 5.8, g);
    g.position.set(d.x, 0, d.z);
    const ft = makeTag(d.u || 'Friend');
    g.add(ft.sprite);
    scene.add(g);
    friends.set(d.id, f = { g, m, tag: ft });
  }
  const uname = (d.u || 'Friend').slice(0, 14);
  if (f.tag && f.tag.label !== uname) {
    f.g.remove(f.tag.sprite); f.tag.tex.dispose();
    f.tag = makeTag(uname); f.g.add(f.tag.sprite);
  }
  if (d.hn && d.hn > (f.hn || 0)) {
    f.hn = d.hn;
    playHorn(0.08);
  }
  window.seen && seen(f, d);
  f.d = d; f.at = performance.now();
  f.m.color.setHex(d.c);
}

function wire(c) {
  c.on('open', () => {
    conns.push(c);
    if (!hosting) { car.position.set(5, 0, 168 + R() * 24); vx = vz = 0; }
    say((hosting ? 'A friend joined room ' : 'You are in room ') + room + '. Tap Play.');
  });
  c.on('data', d => {
    if (hosting) { d.id = c.peer; conns.forEach(o => o !== c && o.open && o.send(d)); }
    receive(d);
  });
  c.on('close', () => {
    conns = conns.filter(o => o !== c);
    drop(c.peer);
    if (hosting) conns.forEach(o => o.open && o.send({ id: c.peer, bye: 1 }));
    say(hosting ? 'A friend left.' : 'The host left.');
  });
}

function connect(host, code) {
  if (!window.Peer) return say('Friends mode did not load. Check your internet.');
  if (peer) peer.destroy();
  conns = [];
  [...friends.keys()].forEach(drop);
  hosting = host; room = code;
  say('Connecting…');
  const cleanCode = String(code).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  if (cleanCode.length !== 4) return say('Room codes must be 4 letters or numbers.');
  room = cleanCode;
  const p = peer = host ? new Peer('sflife-' + cleanCode) : new Peer();
  p.on('open', () => {
    if (host) return say('Room ' + code + ' is open! Share the code or invite link.');
    wire(p.connect('sflife-' + code));
    setTimeout(() => { if (p === peer && !conns.length) say('Could not reach that room. Check the code or Wi-Fi.'); }, 15000);
  });
  if (host) p.on('connection', wire);
  p.on('error', e => say(e.type == 'peer-unavailable' ? 'No room with that code. Make sure the host is inside.' : 'Connection error (' + e.type + ').'));
}

function tpToFriend(f) {
  if (!f || !f.d) return;
  if (flying) { jet.position.set(f.d.x + 10, Math.max(20, (f.e && f.e.y) || 20), f.d.z + 10); }
  else if (foot) { px = f.d.x + 3; pz = f.d.z + 3; }
  else { car.position.set(f.d.x + 4, 0, f.d.z + 4); vx = vz = 0; }
  paused = false; $('menu').style.display = 'none'; audio();
}

const baseShow = show;
show = p => {
  baseShow(p);
  btn('nav', 'Friends', () => show('Friends'), p == 'Friends');
  if (p != 'Friends') return;
  note(netMsg);
  const nameIn = document.createElement('input');
  nameIn.maxLength = 14; nameIn.placeholder = 'Your name'; nameIn.value = myName;
  nameIn.style.cssText = 'width:9em;text-transform:none';
  nameIn.onchange = nameIn.oninput = () => {
    myName = nameIn.value.trim().slice(0, 14) || 'Driver';
    localStorage.setItem('sflife_name', myName);
  };
  $('pane').appendChild(nameIn);
  btn('pane', 'Host a room', () => connect(true, newCode()));
  const i = document.createElement('input');
  i.maxLength = 4; i.placeholder = 'Code'; i.value = room;
  $('pane').appendChild(i);
  btn('pane', 'Join', () => i.value.length == 4 && connect(false, i.value.toUpperCase()));
  if (hosting) {
    btn('pane', 'Send invite', () => {
      const u = location.href.split('#')[0] + '#' + room;
      navigator.share ? navigator.share({ title: 'San Francisco Life', text: 'Join my room ' + room, url: u }).catch(() => {}) : (navigator.clipboard ? navigator.clipboard.writeText(u).then(() => say('Copied invite link: ' + u)) : say(u));
    });
  }
  if (friends.size) {
    note('Online friends (tap to teleport):');
    friends.forEach(f => btn('pane', 'TP: ' + (f.tag ? f.tag.label : 'Friend'), () => tpToFriend(f)));
  }
};

function tick(now) {
  requestAnimationFrame(tick);
  if (conns.length && now - sent > 75) {
    sent = now;
    const d = {
      id: peer.id,
      u: myName,
      x: car.position.x,
      z: car.position.z,
      h: car.rotation.y,
      c: paint.color.getHex(),
      hn: hornAt > lastHorn ? hornAt : 0,
      e: window.extra && extra()
    };
    lastHorn = Math.max(lastHorn, hornAt);
    conns.forEach(c => c.open && c.send(d));
  }
  friends.forEach((f, id) => {
    if (now - f.at > 8000) return drop(id);
    const g = f.g, d = f.d;
    g.position.x += (d.x - g.position.x) * .22;
    g.position.z += (d.z - g.position.z) * .22;
    g.rotation.y += Math.atan2(Math.sin(d.h - g.rotation.y), Math.cos(d.h - g.rotation.y)) * .22;
    if (f.tag && f.tag.sprite) {
      const e = d.e;
      f.tag.sprite.position.set(0, e && e.m == 1 ? 2.5 : e && e.m == 2 ? 4.2 : 2.7, 0);
    }
    const dx = car.position.x - g.position.x, dz = car.position.z - g.position.z, q = Math.hypot(dx, dz);
    if (!paused && !foot && !flying && q > 0 && q < 2.6) {
      car.position.x += dx / q * (2.6 - q);
      car.position.z += dz / q * (2.6 - q);
      vx *= .9; vz *= .9;
    }
  });
  tag.textContent = friends.size ? 'Online: ' + (friends.size + 1) + (room ? ' · Room ' + room : '') : (room ? 'Room ' + room : '');
}
requestAnimationFrame(tick);
show(room ? 'Friends' : '');
