// San Francisco: Golden Gate Bridge, Transamerica Pyramid, Salesforce Tower, Coit Tower,
// Alcatraz Island, realistic multi-layered trees, rides for friends, joystick
{
  const stone = M('#d8d0bd', .55, .25);
  const steel = M('#dfe6ee', .2, .9);
  const ggOrange = M('#c0362c', .38, .42); // Golden Gate International Orange
  const cableM = M('#8f2c24', .38, .75);
  const transWhite = M('#eae8e2', .32, .25);
  const grass = M('#3f6c32', 1);
  const gold = M('#ffd34d', .3, .6, { emissive: C('#ffa000') });
  const rockM = M('#6c6a64', .95);
  const glassSF = M('#6e9bbf', .08, .92, { emissive: C('#8ecbff'), emissiveIntensity: .35 });
  glow.push(glassSF);
  const block = (w, h, d, m, x, y, z) => { const o = B(w, h, d, m, x, y + h / 2, z); o.castShadow = true; return o; };

  // Transamerica Pyramid (iconic SF skyline landmark)
  const pyr = new THREE.ConeGeometry(24, 210, 4);
  pyr.rotateY(Math.PI / 4);
  const pyramid = mesh(pyr, transWhite, 60, 105, -60);
  pyramid.castShadow = true;
  // Side elevator wings
  block(8, 130, 12, transWhite, 76, 0, -60);
  block(8, 130, 12, transWhite, 44, 0, -60);
  Cy(.25, 1.8, 42, 8, steel, 60, 231, -60);
  add(60, -60, 38, 38);

  // Salesforce Tower (tall sleek tapered glass skyscraper with glowing LED crown)
  const sfBody = Cy(14, 19, 215, 24, facade(2, 3, 10), 180, 107.5, -60);
  sfBody.castShadow = true;
  Cy(13.8, 14.2, 16, 24, glassSF, 180, 223, -60);
  Cy(11, 13.8, 6, 24, steel, 180, 234, -60);
  add(180, -60, 38, 38);

  // Embarcadero / Financial District glass high-rise (West tower)
  Cy(10, 18, 175, 4, facade(2, 2, 8), -456, 87.5, 60).rotation.y = Math.PI / 4;
  Cy(.3, 1.4, 38, 6, steel, -456, 194, 60);
  add(-456, 60, 28, 28);

  // Downtown Plaza / Market Street illuminated billboards
  block(40, 80, 40, facade(3, 3, 6), -60, 0, -60);
  add(-60, -60, 56, 56);
  const ads = [
    ['BAY AREA', '#c0362c'],
    ['SF LIVE', '#1557d6'],
    ['PIER 39', '#0a8f4a'],
    ['MARKET ST', '#7b1fa2'],
    ['GOLDEN GATE', '#e66c00'],
    ['FOG CITY', '#111622']
  ].map(([t, c]) => new THREE.MeshBasicMaterial({
    map: tex(256, 96, g => {
      g.fillStyle = c; g.fillRect(0, 0, 256, 96);
      g.fillStyle = '#fff'; g.font = '900 32px system-ui'; g.textAlign = 'center'; g.fillText(t, 128, 60);
    })
  }));
  for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) {
    const a = f * Math.PI / 2;
    mesh(new THREE.PlaneGeometry(34, 11), ads[(f * 2 + k) % 6], -60 + Math.sin(a) * 20.3, 9 + k * 15, -60 + Math.cos(a) * 20.3).rotation.y = a;
  }

  // Alcatraz Island (out in the bay)
  Cy(38, 48, 8, 20, rockM, 260, 3, -700);
  block(44, 12, 18, stone, 260, 7, -700); // main cellhouse
  Cy(1.6, 2.2, 26, 12, transWhite, 276, 20, -696); // lighthouse shaft
  mesh(new THREE.SphereGeometry(2.1, 12, 10), gold, 276, 34, -696); // lighthouse beacon

  // Coit Tower (classic Telegraph Hill white fluted Art Deco landmark)
  Cy(18, 26, 10, 18, grass, -180, 4, -360);
  Cy(6.2, 7.6, 48, 16, transWhite, -180, 32, -360);
  Cy(6.8, 6.8, 4, 16, transWhite, -180, 58, -360);
  add(-180, -360, 22, 22);

  // Golden Gate Bridge (International Orange Art Deco suspension towers + cables)
  flat(30, 340, road, 0, .03, -650);
  const up = new V(0, 1, 0);
  const cable = (a, b, r = .24) => {
    const v = b.clone().sub(a);
    const o = Cy(r, r, v.length(), 6, cableM, 0, 0, 0);
    o.position.copy(a).addScaledVector(v, .5);
    o.quaternion.setFromUnitVectors(up, v.normalize());
  };
  for (const z of [-585, -725]) {
    // Concrete piers
    for (const x of [-17, 17]) block(7.5, 10, 9, stone, x, 0, z);
    // Stepped Art Deco orange towers
    for (const x of [-17, 17]) {
      block(4.8, 30, 5.8, ggOrange, x, 10, z);
      block(4.0, 28, 4.8, ggOrange, x, 40, z);
      block(3.2, 24, 3.8, ggOrange, x, 68, z);
    }
    // Cross-bracing portals
    for (const cy of [28, 52, 74, 88]) block(36, 4.2, 4.2, ggOrange, 0, cy, z);
    hard.push([0, z, 20, 4, 92]);
  }
  // Sweeping main suspension cables & vertical suspender ropes
  for (const x of [-16.2, 16.2]) {
    const pts = [[4, -495], [90, -585], [14, -655], [90, -725], [4, -815]].map(([h2, z]) => new V(x, h2, z));
    for (let i = 0; i < pts.length - 1; i++) {
      cable(pts[i], pts[i + 1], .34);
      // Suspender cables down to deck
      const steps = 6;
      for (let s = 1; s < steps; s++) {
        const f = s / steps;
        const top = pts[i].clone().lerp(pts[i + 1], f);
        cable(top, new V(x, 0.2, top.z), .09);
      }
    }
  }
  // Marin Headlands hills across the Golden Gate
  for (let k = -4; k <= 4; k++) {
    const t = 22 + R() * 44;
    const hill = mesh(new THREE.ConeGeometry(42 + R() * 24, t, 8), M('#5f6d42', 1), k * 48, t / 2 - 4, -860 - R() * 40);
    hill.castShadow = false;
  }

  // Golden Gate Park — REALISTIC multi-tiered coastal trees (bark trunks + layered foliage clusters)
  const trunks = [], foliageLow = [], foliageMid = [], foliageTop = [];
  for (const z of [60, 180]) {
    flat(96, 96, grass, -180, .08, z);
    for (let i = 0; i < 42; i++) {
      const x = -225 + R() * 90, v = z - 45 + R() * 90;
      const sc = 0.8 + R() * 0.55;
      trunks.push([x, 2.2 * sc, v, R() * 6, sc, sc, sc]);
      foliageLow.push([x + (R() - .5) * .8, 4.4 * sc, v + (R() - .5) * .8, R() * 6, sc * 1.15, sc * .85, sc * 1.15]);
      foliageMid.push([x - (R() - .5) * .7, 6.2 * sc, v - (R() - .5) * .7, R() * 6, sc * .95, sc * .9, sc * .95]);
      foliageTop.push([x, 7.9 * sc, v, R() * 6, sc * .65, sc * .95, sc * .65]);
    }
  }
  flat(34, 24, water, -190, .12, 55);
  inst(new THREE.CylinderGeometry(.24, .44, 4.4, 8), M('#563e2d', .95), trunks, 1);
  inst(new THREE.DodecahedronGeometry(2.4, 1), M('#2f5928', .92), foliageLow, 1);
  inst(new THREE.DodecahedronGeometry(2.1, 1), M('#3b6e30', .9), foliageMid, 1);
  inst(new THREE.DodecahedronGeometry(1.6, 1), M('#4b823c', .88), foliageTop, 1);

  // Rooftop water towers (classic urban skyline silhouette)
  const tank = [], cap = [], leg = [];
  sets.forEach(s => s.l.forEach(([x, h0, z, , w, t], n) => {
    if (t < 70 && n % 3 == 0 && Math.abs(x) < 500 && Math.abs(z) < 500) {
      const r = h0 + t / 2, a = x - w * .2;
      leg.push([a, r + 1, z, 0, 3, 2, 3]);
      tank.push([a, r + 3.8, z]);
      cap.push([a, r + 6.3, z]);
    }
  }));
  inst(unit, M('#3a3e46', .5, .7), leg);
  inst(new THREE.CylinderGeometry(2.3, 2.3, 3.6, 10), M('#7b5638', .9), tank);
  inst(new THREE.ConeGeometry(2.6, 1.6, 10), M('#3a3e46', .5, .7), cap);

  // Taxi / SF rideshare roof signs
  traffic.forEach((c, i) => {
    if (i % 6 < 3 && c.type < 2) B(.75, .28, .36, gold, 0, c.type ? 2.12 : 1.73, -.2, c.g);
  });
}

// Joystick: steer, walk and fly with one thumb
const pad = document.createElement('div'), knob = document.createElement('div');
pad.style.cssText = 'position:fixed;left:calc(18px + env(safe-area-inset-left,0px));bottom:16px;z-index:2;width:136px;height:136px;border-radius:50%;background:#0006;border:2px solid #fff6;touch-action:none';
knob.style.cssText = 'position:absolute;left:38px;top:38px;width:60px;height:60px;border-radius:50%;background:#fffd;pointer-events:none';
pad.appendChild(knob); document.body.insertBefore(pad, $('menu')); $('l').style.display = 'none';
let finger = null, riding = null, seat = 0;
function stick(x, y) {
  knob.style.transform = `translate(${x * 44}px,${y * 44}px)`;
  K.x = Math.abs(x) < .08 ? 0 : x * Math.abs(x) ** .4;
  K.L = x < -.3; K.R = x > .3; K.U = y < -.4; K.D = y > .4;
  if (foot && !flying) { K.G = K.U; K.B = K.D; }
}
function moveStick(e) {
  if (e.pointerId !== finger) return;
  const r = pad.getBoundingClientRect(), x = (e.clientX - r.left - 68) / 50, y = (e.clientY - r.top - 68) / 50, m = Math.max(1, Math.hypot(x, y));
  stick(x / m, y / m);
}
pad.onpointerdown = e => { e.preventDefault(); finger = e.pointerId; pad.setPointerCapture(finger); moveStick(e); };
pad.onpointermove = moveStick;
pad.onpointerup = pad.onpointercancel = e => { if (e.pointerId === finger) { finger = null; stick(0, 0); } };

// Rides: a driver plus three friends, lowered slightly so passengers fit inside supercars cleanly
const SEATS = {
  car: [[-.40, .20, -.12], [.42, .28, -1.05], [-.42, .28, -1.05]],
  jet: [[0, 2.05, 1.4], [0, 2.05, -.2], [0, 2.05, -1.8]]
};
function vehicle(id) {
  if (peer && id === peer.id) return flying ? [jet, 'jet'] : [car, 'car'];
  const f = friends.get(id);
  return f ? (f.e && f.e.m == 2 ? [f.jet, 'jet'] : [f.g, 'car']) : null;
}
function sitIn(o, v, n) {
  v[0].updateMatrixWorld();
  o.position.copy(v[0].localToWorld(tmp.set(...(SEATS[v[1]][n] || SEATS[v[1]][0]))));
  o.quaternion.copy(v[0].quaternion);
  o.scale.setScalar(.74);
  o.children.forEach(c => { if (c.userData.limb < 2) c.rotation.x = -1.5; });
}
function stand(o) {
  o.scale.setScalar(1);
  o.rotation.set(0, 0, 0);
  o.children.forEach(c => { if (c.userData.limb < 2) c.rotation.x = 0; });
}
const freeSeat = id => {
  const used = [...friends.values()].filter(f => f.e && f.e.r === id).map(f => f.e.q);
  return [0, 1, 2].find(n => !used.includes(n));
};
function rideable() {
  if (!foot || flying || riding) return;
  for (const id of friends.keys()) {
    const v = vehicle(id), q = v[0].position;
    if (Math.hypot(q.x - px, q.z - pz) < (v[1] == 'jet' ? 10 : 4.5) && freeSeat(id) !== undefined) return id;
  }
}

const physics4 = physics, camera4 = camera, act4 = act, extra4 = extra;
extra = () => ({ ...extra4(), r: riding, q: seat });
physics = dt => {
  if (!riding) return physics4(dt);
  const v = friends.has(riding) && vehicle(riding);
  if (v) { px = v[0].position.x; pz = v[0].position.z; }
  else { riding = null; stand(man); }
  return 0;
};
act = () => {
  if (paused) return;
  if (riding) { px += 3.5; riding = null; stand(man); return; }
  const id = rideable();
  if (id !== undefined) { seat = freeSeat(id); riding = id; return; }
  act4();
};
camera = dt => {
  camera4(dt);
  friends.forEach(f => {
    if (!f.fig || !f.e) return;
    const v = f.e.r && vehicle(f.e.r);
    if (v) { f.fig.visible = true; sitIn(f.fig, v, f.e.q); }
    else if (f.fig.scale.x !== 1) { stand(f.fig); f.fig.position.set(f.e.x, f.e.y, f.e.z); }
  });
  const v = riding && vehicle(riding);
  if (v && !paused) {
    man.visible = true; sitIn(man, v, seat);
    const o = v[0], a = o.rotation.y, air = v[1] == 'jet', far = air ? 19 : 8;
    cam.position.lerp(want.set(o.position.x - Math.sin(a) * far, o.position.y + (air ? 6 : 3), o.position.z - Math.cos(a) * far), 1 - Math.exp(-6 * dt));
    cam.lookAt(look.set(o.position.x, o.position.y + 1.5, o.position.z));
  }
  if (riding || rideable() !== undefined) { use.textContent = riding ? 'Get out' : 'Ride'; use.style.visibility = ''; }
};
