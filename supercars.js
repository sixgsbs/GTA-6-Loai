// Three real-life inspired supercars: Ferrari F80, Corvette C8 ZR1, Lamborghini Revuelto
// Includes door toggle (E key / button), front wheel steering, garage quick-select & multiplayer sync
const lacquer = c => new THREE.MeshPhysicalMaterial({ color: C(c), roughness: .22, metalness: .78, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.65 });
const rimRing = new THREE.TorusGeometry(.31, .025, 8, 28);
const superTint = M('#0a1522', .04, .92, { transparent: true, opacity: .82 });
const corvetteTint = M('#0d3b66', .05, .95, { transparent: true, opacity: .86 });

// [name, paint, seats, calipers, rims, bodyProfile, glassProfile, wingHeight, headlightHeight, doorStyle]
// doorStyle: 'butterfly' (F80), 'regular' (Corvette ZR1), 'scissor' (Revuelto)
const SPECS = [
  ['Ferrari F80', '#2b2f36', '#b81020', '#ffd000', '#181a1e',
    [[-2.35, .30], [2.48, .26], [2.52, .42], [1.75, .64], [.85, .86], [-.75, .96], [-2.35, .84]],
    [[-1.25, .94], [1.0, .84], [.12, 1.24], [-.62, 1.25]],
    1.04, .58, 'butterfly'],
  ['Corvette ZR1', '#07080a', '#c01818', '#ff1a1a', '#101216',
    [[-2.30, .32], [2.42, .28], [2.46, .50], [1.05, .90], [-.55, 1.02], [-2.25, 1.02]],
    [[-1.45, 1.00], [1.1, .88], [.18, 1.32], [-.58, 1.33]],
    1.48, .69, 'regular'],
  ['Revuelto', '#0d4026', '#e05d12', '#ff7a00', '#d8dde5',
    [[-2.34, .32], [2.38, .27], [2.45, .40], [1.15, .82], [-.75, 1.02], [-2.30, .92]],
    [[-1.55, .96], [1.22, .82], [.12, 1.29], [-.72, 1.31]],
    1.08, .58, 'scissor']
];

function makeSuper(k) {
  const [, paintC, seatC, calC, rimC, prof, win2, wing, hy, doorStyle] = SPECS[k];
  const g = new THREE.Group();
  const p = lacquer(paintC), trim = M('#090a0c', .32, .55), seats = M(seatC, .58), cal = M(calC, .3, .45), rim = M(rimC, .18, 1);
  const wGlass = k === 1 ? corvetteTint : superTint;
  const hGlow = M('#eef6ff', .08, .2, { emissive: C('#d8ebff'), emissiveIntensity: 1.8 });
  const tGlow = M('#400', .2, 0, { emissive: C('#ff1a10'), emissiveIntensity: 1.4 });

  // Main body + cabin canopy
  wedge(prof, 1.96, p, (y, z) => 1 - Math.max(0, z - 1) * .13, g);
  wedge(win2, 1.48, wGlass, y => 1 - Math.max(0, y - 1) * .6, g);

  // Front splitter & rear diffuser / taillights
  B(2.14, .05, .48, trim, 0, .25, 2.36, g);
  B(1.88, .24, .22, trim, 0, .46, -2.38, g);
  B(1.76, .06, .06, tGlow, 0, .74, -2.42, g);

  // Rear wing (high swan-neck on Corvette ZR1, sleek active aero on F80 / Revuelto)
  if (k === 1) {
    B(2.26, .06, .48, trim, 0, wing, -2.14, g);
    for (const s of [-1, 1]) {
      B(.06, wing - .9, .18, trim, s * .68, (wing + .9) / 2, -2.10, g);
      B(.05, .26, .52, trim, s * 1.13, wing, -2.14, g); // endplates
    }
  } else {
    B(2.08, .055, .40, trim, 0, wing, -2.16, g);
    for (const s of [-1, 1]) B(.07, wing - .82, .12, trim, s * .62, (wing + .82) / 2, -2.12, g);
  }

  // Ferrari F80 signature black nose visor & yellow side shield
  if (k === 0) {
    B(1.56, .10, .14, trim, 0, .60, 2.26, g);
    B(1.42, .03, .06, hGlow, 0, .61, 2.34, g);
    for (const s of [-1, 1]) B(.03, .14, .12, cal, s * 1.005, .82, 1.02, g);
  }

  // Doors, intakes, mirrors, headlights, wheels
  for (const s of [-1, 1]) {
    // Side sill & intake scoop
    B(.12, .10, 2.15, trim, s * 1.00, .28, 0, g);
    B(.04, .46, 1.08, trim, s * 1.01, .63, -.12, g);
    B(.03, .32, .28, seats, s * 1.02, .65, -.36, g);
    B(.10, .34, .76, trim, s * 1.02, .54, -.96, g);

    // Side mirrors
    B(.30, .11, .18, trim, s * 1.14, .98, .76, g);

    // Animated hinged door
    const door = new THREE.Group();
    door.position.set(s * 1.04, .84, .56);
    door.userData.door = s;
    door.userData.doorStyle = doorStyle;
    g.add(door);
    B(.07, .46, 1.18, p, 0, -.20, -.60, door);
    B(.05, .14, .82, wGlass, -s * .06, .10, -.65, door);
    B(.04, .30, .55, seats, -s * .04, -.18, -.55, door); // inner door accent

    // Headlights by model
    if (k === 2) {
      // Lamborghini Revuelto Y-shaped DRL signature
      B(.44, .04, .06, hGlow, s * .62, .56, 2.30, g).rotation.y = s * .38;
      B(.04, .28, .06, hGlow, s * .84, .48, 2.34, g).rotation.z = -s * .55;
      B(.32, .035, .05, hGlow, s * .72, .45, 2.34, g).rotation.z = s * .55;
    } else if (k === 1) {
      // Corvette ZR1 swept headlights + front canards
      B(.50, .05, .09, hGlow, s * .60, hy, 2.04, g).rotation.y = s * .42;
      B(.24, .03, .28, trim, s * .98, .38, 2.24, g).rotation.z = s * .25;
    } else {
      // Ferrari F80 slim DRLs flanking visor
      B(.42, .045, .06, hGlow, s * .66, hy, 2.22, g).rotation.y = s * .32;
    }

    // Wheels with steering pivot on front axle
    for (const z of [1.46, -1.46]) {
      const piv = new THREE.Group();
      piv.position.set(s * 1.00, .42, z);
      if (z > 0) piv.userData.front = 1;
      const w = new THREE.Group();
      w.userData.wheel = 1;
      piv.add(w);
      g.add(piv);
      Cy(.43, .43, .34, 24, leather, 0, 0, 0, w).rotation.z = Math.PI / 2;
      Cy(.32, .32, .35, 24, trim, 0, 0, 0, w).rotation.z = Math.PI / 2;
      mesh(rimRing, rim, s * .18, 0, 0, w).rotation.y = Math.PI / 2;
      const spokes = k === 2 ? 7 : 5;
      for (let n = 0; n < spokes; n++) {
        B(.028, .60, .042, rim, s * .188, 0, 0, w).rotation.x = n * (Math.PI / spokes);
      }
      B(.04, .21, .15, cal, s * 1.15, .51, z - .17, g);
      mesh(quad, blob, s * 1.00, .03, z, g).scale.set(.75, 1, 1.15);
    }
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  ao(2.7, 5.5, g);
  return g;
}

// Park all 3 real-life supercars side-by-side in San Francisco for instant car meets!
SPECS.forEach((spec, k) => {
  const holder = new THREE.Group(), body = makeSuper(k);
  holder.add(body);
  holder.position.set(-5 + k * 5.2, .12, -28 + (k === 1 ? -1.2 : 0));
  holder.rotation.y = Math.PI * .12 * (k - 1);
  scene.add(holder);
  parked.push({ g: holder, parts: [body], top: 96 + k * 3, reach: 1.3, kind: k + 1, name: spec[0] });
});

// Door toggle state (pop scissor / butterfly doors anytime with E key or Doors button)
let doorsOpen = false;
function toggleDoors() {
  if (paused) return;
  doorsOpen = !doorsOpen;
  doorBtn.textContent = doorsOpen ? 'Close' : 'Doors';
}
const doorBtn = document.createElement('button');
doorBtn.textContent = 'Doors';
doorBtn.style.cssText = 'width:auto;padding:0 12px';
$('t').prepend(doorBtn);
doorBtn.onclick = toggleDoors;
addEventListener('keydown', e => { if (e.code == 'KeyE') toggleDoors(); });

// Quick spawn/switch into any of the 3 supercars from Garage menu
function driveSuper(k) {
  const idx = parked.findIndex(r => r.kind === k + 1);
  if (idx >= 0) {
    const r = parked[idx];
    const g = r.g;
    if (!foot) park();
    sit(g, r);
    scene.remove(g);
    parked.splice(idx, 1);
    foot = false;
  } else if (ride.kind !== k + 1) {
    if (!foot) park();
    const body = makeSuper(k), g = new THREE.Group();
    g.position.copy(car.position); g.rotation.y = h;
    g.add(body);
    const next = { g, parts: [body], top: 96 + k * 3, reach: 1.3, kind: k + 1, name: SPECS[k][0] };
    sit(g, next);
    foot = false;
  }
  paused = false; $('menu').style.display = 'none'; audio();
}

const showSuper0 = show;
show = p => {
  showSuper0(p);
  if (p == 'Garage') {
    note('Pick a supercar (opens San Francisco lineup):');
    SPECS.forEach((s, k) => btn('pane', s[0], () => driveSuper(k), ride.kind === k + 1));
  }
};

// Planar reflection showroom floor under San Francisco car meet spot
const mirrorRT = new THREE.WebGLRenderTarget(256, 256); mirrorRT.texture.encoding = THREE.sRGBEncoding;
const mcam = new THREE.PerspectiveCamera(), tm = new THREE.Matrix4(), dir = new V(), aim = new V();
const floor = mesh(new THREE.PlaneGeometry(24, 14), new THREE.ShaderMaterial({
  uniforms: { map: { value: mirrorRT.texture }, tm: { value: tm } },
  vertexShader: 'uniform mat4 tm;varying vec4 v;void main(){v=tm*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D map;varying vec4 v;void main(){gl_FragColor=vec4(texture2DProj(map,v).rgb*.5+vec3(.03,.035,.045),1.);}'
}), 0, .09, -28);
floor.rotation.x = -Math.PI / 2;
function mirror() {
  if (cfg.q == 'Low' || cam.position.distanceTo(floor.position) > 65) return;
  mcam.fov = cam.fov; mcam.aspect = cam.aspect; mcam.near = cam.near; mcam.far = cam.far; mcam.updateProjectionMatrix();
  cam.getWorldDirection(dir); mcam.position.set(cam.position.x, .18 - cam.position.y, cam.position.z);
  aim.copy(cam.position).add(dir); aim.y = .18 - aim.y; mcam.lookAt(aim); mcam.updateMatrixWorld();
  tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
  floor.visible = false; ren.setRenderTarget(mirrorRT); ren.render(scene, mcam); ren.setRenderTarget(null); floor.visible = true;
}

// Volumetric light shafts
const fade = tex(16, 64, g => { const q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, 16, 64); });
const shaft = o => new THREE.MeshBasicMaterial({ map: fade, color: 0xffd9a0, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: 2, fog: false });
const lamps = inst(new THREE.ConeGeometry(3, 9, 16, 1, true), shaft(.14), poles.map(([x, z]) => [x - .8, 4.5, z]));
const beamGeo = new THREE.ConeGeometry(1.8, 13, 16, 1, true); beamGeo.translate(0, -6.5, 0); beamGeo.rotateX(-Math.PI / 2);
const beams = [-.6, .6].map(x => mesh(beamGeo, shaft(.15), x, .64, 2.3, car));

// Steam from street vents (GPU shader)
const pos = [], seed = [];
for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if ((i + j) % 2 != 0 || !i && j == 1) for (let n = 0; n < 45; n++) { pos.push(i * 120 - 7, 0, j * 120 + 28); seed.push(R()); }
const steamGeo = new THREE.BufferGeometry();
steamGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
steamGeo.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 1));
const steamMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
  vertexShader: 'attribute float seed;uniform float t;varying float a;void main(){float l=fract(t*.22+seed);vec3 p=position+vec3(sin(seed*40.+t)*l*1.3+l*1.5,l*7.,cos(seed*77.)*l*1.3);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(160.,(.5+l*3.)*380./-m.z);a=(1.-l)*smoothstep(0.,.1,l)*(1.-smoothstep(60.,170.,-m.z));}',
  fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.85),a*.22*(1.-smoothstep(.1,.5,d)));}'
});
const steam = new THREE.Points(steamGeo, steamMat); steam.frustumCulled = false; scene.add(steam);

// Harbour waves & bumpy park lawn
const wm = maps(4, 14, 5), gm = maps(3, 9, 9);
mesh(new THREE.PlaneGeometry(1400, 480, 175, 60), M('#14607a', .12, .6, { normalMap: wm.normalMap, displacementMap: wm.roughnessMap, displacementScale: 1.6, displacementBias: -1.6 }), 0, -.05, -805).rotation.x = -Math.PI / 2;
mesh(new THREE.PlaneGeometry(96, 96, 64, 64), M('#4f7a35', 1, 0, { map: gm.map, normalMap: gm.normalMap, displacementMap: gm.roughnessMap, displacementScale: .7, displacementBias: -.3 }), -180, .1, 180).rotation.x = -Math.PI / 2;

function animateDoors(body, openVal) {
  body.children.forEach(d => {
    const s = d.userData.door;
    if (!s) return;
    const style = d.userData.doorStyle;
    const tx = style === 'scissor' ? openVal * 1.25 : style === 'butterfly' ? openVal * 1.05 : openVal * .18;
    const tz = style === 'scissor' ? s * openVal * .12 : style === 'butterfly' ? s * openVal * .42 : s * openVal * .85;
    d.rotation.x += (tx - d.rotation.x) * .12;
    d.rotation.z += (tz - d.rotation.z) * .12;
  });
}

const camera5 = camera, extra5 = extra;
extra = () => ({ ...extra5(), k: ride.kind || 0, do: doorsOpen ? 1 : 0 });
camera = dt => {
  camera5(dt);
  const v = vx * Math.sin(h) + vz * Math.cos(h);
  if (ride.kind && !paused) {
    ride.parts[0].children.forEach(o => {
      if (o.userData.front) o.rotation.y = steer * .42;
      o.children.forEach(w => { if (w.userData.wheel) w.rotation.x += v * dt / .43; });
    });
  }
  doorBtn.style.visibility = ride.kind && !foot && !flying ? '' : 'hidden';
  // Animate parked supercars doors when you walk close, and your current car when Doors toggled
  parked.filter(r => r.kind).forEach(r => {
    const open = foot && !flying && Math.hypot(r.g.position.x - px, r.g.position.z - pz) < 7.5 ? 1 : 0;
    animateDoors(r.parts[0], open);
  });
  if (ride.kind) animateDoors(ride.parts[0], doorsOpen ? 1 : 0);

  // Sync friend supercars + doors
  friends.forEach(f => {
    const k = f.e && [1, 2, 3].includes(f.e.k) ? f.e.k : 0;
    if ((f.kind || 0) !== k) {
      f.g.children.forEach(o => { if (!f.tag || o !== f.tag.sprite) o.visible = !k; });
      if (f.alt) f.g.remove(f.alt);
      f.alt = k ? makeSuper(k - 1) : null;
      if (f.alt) f.g.add(f.alt);
      f.kind = k;
    }
    if (f.alt) animateDoors(f.alt, f.e && f.e.do ? 1 : 0);
  });

  const dusk = cfg.time != 'Day';
  lamps.visible = dusk && cfg.q != 'Low';
  beams.forEach(b => b.visible = dusk && !foot);
  steamMat.uniforms.t.value = time;
  wm.roughnessMap.offset.set(time * .012, time * .02);
  mirror();
};
