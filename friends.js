// Friends mode: PeerJS multiplayer with nametags, TP to friend, horn sync, quick chat bubbles & synchronized Drag Race
const friends = new Map();
let peer, hosting = false, conns = [], room = location.hash.slice(1).toUpperCase().slice(0, 4);
let myName = (localStorage.getItem('sflife_name') || 'Driver').slice(0, 14);
let netMsg = 'Host a room, or type a friend’s 4-letter code and join.', sent = 0;
let hornAt = 0, lastHorn = 0;
let myChat = '', myChatAt = 0;
let raceAt = 0, lastRaceAt = 0, raceActive = false, raceStart = 0;

const tag = document.createElement('div');
tag.style.cssText = 'font-size:12px;opacity:.9;margin-top:2px;text-shadow:0 1px 4px #000';
$('hud').appendChild(tag);

// Big race countdown / chat toast banner
const raceBanner = document.createElement('div');
raceBanner.style.cssText = 'position:fixed;left:0;right:0;top:24%;text-align:center;font:900 58px/1 system-ui,sans-serif;color:#fff;text-shadow:0 4px 28px #ff3b5c,0 0 12px #000;pointer-events:none;z-index:3;opacity:0;transition:opacity .2s';
document.body.insertBefore(raceBanner, $('menu'));

// Glowing finish arch down Market St for Drag Races
const finishGate = new THREE.Group();
{
  const gMat = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.72, side: 2 });
  B(1.2, 16, 1.2, gMat, -13, 8, 0, finishGate);
  B(1.2, 16, 1.2, gMat, 13, 8, 0, finishGate);
  B(27, 2.2, 1.2, gMat, 0, 15.5, 0, finishGate);
  finishGate.position.set(0, 0, -340);
  finishGate.visible = false;
  scene.add(finishGate);
}

const say = t => { netMsg = t; if (page == 'Friends') show(page); };
const newCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[R() * 23 | 0]).join('');

function makeTag(label, chatText) {
  const c = document.createElement('canvas'); c.width = 256; c.height = chatText ? 96 : 64;
  const g = c.getContext('2d');
  if (chatText) {
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.beginPath(); g.roundRect(14, 4, 228, 40, 16); g.fill();
    g.fillStyle = '#10141c'; g.font = '700 22px system-ui,sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(chatText.slice(0, 18), 128, 25);
  }
  const yOff = chatText ? 42 : 0;
  g.fillStyle = 'rgba(8,12,20,.74)';
  g.beginPath(); g.roundRect(16, 10 + yOff, 224, 44, 22); g.fill();
  g.strokeStyle = 'rgba(77,255,136,.78)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#fff'; g.font = '700 26px system-ui,sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText((label || 'Friend').slice(0, 14), 128, 33 + yOff);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(3.2, chatText ? 1.2 : 0.8, 1); s.position.set(0, 2.9, 0); s.renderOrder = 10;
  return { sprite: s, tex: t, label, chat: chatText || '' };
}

function playBeep(hz = 660, dur = 0.16) {
  if (!ac || !cfg.snd) return;
  const now = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(hz, now);
  g.gain.setValueAtTime(0.18, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
  o.connect(g); g.connect(ac.destination); o.start(now); o.stop(now + dur + 0.02);
}

function startRace(localTrigger) {
  if (localTrigger) {
    raceAt = performance.now();
    lastRaceAt = raceAt;
    car.position.set(hosting ? -4 : 4, 0, 20);
    h = Math.PI; vx = vz = 0; foot = flying = false;
    paused = false; $('menu').style.display = 'none'; audio();
  }
  raceActive = true;
  raceStart = performance.now();
  finishGate.visible = true;
  const seq = [
    [0, '3', 520],
    [950, '2', 520],
    [1900, '1', 520],
    [2850, 'GO!', 980]
  ];
  seq.forEach(([ms, txt, hz]) => setTimeout(() => {
    raceBanner.textContent = txt;
    raceBanner.style.opacity = '1';
    playBeep(hz, txt === 'GO!' ? 0.35 : 0.15);
    if (txt === 'GO!') setTimeout(() => { raceBanner.style.opacity = '0'; }, 900);
  }, ms));
}

function sendChat(msg) {
  myChat = msg; myChatAt = performance.now();
  raceBanner.textContent = myName + ': ' + msg;
  raceBanner.style.fontSize = '26px';
  raceBanner.style.opacity = '1';
  setTimeout(() => { raceBanner.style.opacity = '0'; raceBanner.style.fontSize = '58px'; }, 2200);
  paused = false; $('menu').style.display = 'none';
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
    const ft = makeTag(d.u || 'Friend', '');
    g.add(ft.sprite);
    scene.add(g);
    friends.set(d.id, f = { g, m, tag: ft });
  }
  const uname = (d.u || 'Friend').slice(0, 14);
  const fchat = d.ch || '';
  if (f.tag && (f.tag.label !== uname || f.tag.chat !== fchat)) {
    f.g.remove(f.tag.sprite); f.tag.tex.dispose();
    f.tag = makeTag(uname, fchat); f.g.add(f.tag.sprite);
  }
  if (d.hn && d.hn > (f.hn || 0)) { f.hn = d.hn; playHorn(0.08); }
  if (d.rc && d.rc > (f.rc || 0)) { f.rc = d.rc; startRace(false); }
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
  const p = peer = host ? new Peer('sflife-' + code) : new Peer();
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
  note('Hangout & Drag Race:');
  btn('pane', 'Start Race', () => startRace(true));
  ['Meet at SF', 'Race?', 'Wait up', 'Nice car'].forEach(msg => btn('pane', msg, () => sendChat(msg)));
  if (friends.size) {
    note('Online friends (tap to teleport):');
    friends.forEach(f => btn('pane', 'TP: ' + (f.tag ? f.tag.label : 'Friend'), () => tpToFriend(f)));
  }
};

function tick(now) {
  requestAnimationFrame(tick);
  if (raceActive && car.position.z <= -340 && !foot && !flying) {
    raceActive = false;
    finishGate.visible = false;
    const secs = ((now - raceStart - 2850) / 1000).toFixed(2);
    raceBanner.textContent = 'FINISH! ' + secs + 's';
    raceBanner.style.opacity = '1';
    playBeep(1180, 0.4);
    setTimeout(() => { raceBanner.style.opacity = '0'; }, 2800);
  }
  if (myChat && now - myChatAt > 3600) myChat = '';
  if (conns.length && now - sent > 75) {
    sent = now;
    const d = {
      id: peer.id,
      u: myName,
      ch: myChat,
      x: car.position.x,
      z: car.position.z,
      h: car.rotation.y,
      c: paint.color.getHex(),
      hn: hornAt > lastHorn ? hornAt : 0,
      rc: raceAt > lastRaceAt ? raceAt : 0,
      e: window.extra && extra()
    };
    lastHorn = Math.max(lastHorn, hornAt);
    lastRaceAt = Math.max(lastRaceAt, raceAt);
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
