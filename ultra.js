// Ultra: rainy neon San Francisco, optimized wet reflections, crowds, minimap, RPM gauge,
// realistic fabric Thobe+Shemagh skins, carbon/clearcoat supercar & jet material upgrades,
// Roblox-style swipe look + character turn, and Image-Based Lighting (IBL)
let wet = false, hiss;

// Procedural carbon-fiber weave texture for supercar aero parts (splitters, wings, diffusers)
const carbonTex = tex(64, 64, g => {
  g.fillStyle = '#0c0d10'; g.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 8) for (let x = 0; x < 64; x += 8) {
    const alt = ((x + y) / 8) % 2 === 0;
    g.fillStyle = alt ? '#1f2228' : '#121418';
    g.fillRect(x, y, 7, 3);
    g.fillStyle = alt ? '#121418' : '#252830';
    g.fillRect(x, y + 4, 7, 3);
  }
}, 4, 4);
const carbonMat = new THREE.MeshPhysicalMaterial({
  map: carbonTex, roughness: 0.28, metalness: 0.45, clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 1.8
});

// Subtle woven cotton drape texture for Thobe robes
const robeTex = tex(128, 256, g => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 256);
  // Vertical fabric folds / light & shadow pleats
  for (let x = 0; x < 128; x++) {
    const f = Math.sin(x * 0.29) * 0.5 + Math.sin(x * 0.13) * 0.3;
    const v = Math.max(216, Math.min(255, Math.round(244 + f * 16)));
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(x, 0, 1, 256);
  }
  // Fine horizontal cotton weave
  g.fillStyle = 'rgba(0,0,0,0.03)';
  for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 128, 1);
}, 1, 1);

const adTex = (t, a, b) => tex(256, 384, g => {
  const q = g.createLinearGradient(0, 0, 256, 384);
  q.addColorStop(0, a); q.addColorStop(1, b);
  g.fillStyle = q; g.fillRect(0, 0, 256, 384);
  g.fillStyle = '#ffffff40';
  for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(R() * 256, R() * 260, 20 + R() * 70, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; g.font = '900 44px system-ui'; g.textAlign = 'center'; g.fillText(t, 128, 320);
});
const boards = [
  ['MARKET ST', '#ff1f4b', '#3a0010'],
  ['NEON', '#00e5ff', '#062a5c'],
  ['LIVE 24/7', '#ff2bd6', '#24004a'],
  ['DREAM', '#ffb300', '#7a1500'],
  ['METRO', '#35ff9a', '#00343a'],
  ['PIER 39', '#e8efff', '#3556a8']
].map(([t, a, b]) => new THREE.MeshBasicMaterial({ map: adTex(t, a, b) }));

{
  const spots = boards.map(() => []); let n = 0;
  sets.forEach(s => s.l.forEach(([x, y, z, , w, h0, d]) => {
    if (Math.abs(x) > 48 || Math.abs(z) > 370) return;
    const face = x - Math.sign(x) * (w / 2 + .7);
    for (let v = 14; v < Math.min(y + h0 / 2 - 5, 56); v += 13)
      spots[n++ % 6].push([face, v, z + (R() - .5) * 4, -Math.sign(x) * Math.PI / 2, d * (.45 + R() * .45), 9 + R() * 3, 1]);
  }));
  spots.forEach((l, i) => inst(new THREE.PlaneGeometry(1, 1), boards[i], l));
  const zebra = [];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const x = i * 120, z = j * 120, a = i ? 9 : 17, b = j ? 9 : 17;
    for (const s of [-1, 1]) {
      for (let o = 1 - a; o < a; o += 1.5) zebra.push([x + o, .068, z + s * (b + 2.5), 0, .7, 1, 3.6]);
      for (let o = 1 - b; o < b; o += 1.5) zebra.push([x + s * (a + 2.5), .068, z + o, 0, 3.6, 1, .7]);
    }
  }
  inst(new THREE.BoxGeometry(1, .01, 1), M('#d8d8d4', .5), zebra);
  const low = [];
  for (let k = 0; k < 650; k++) {
    const e = k % 3, x = e == 2 ? R() * 2000 - 1000 : (e ? 1 : -1) * (520 + R() * 520), z = e == 2 ? 540 + R() * 480 : R() * 1000 - 470, t = 8 + R() * R() * 55;
    low.push([x, t / 2, z, 0, 12 + R() * 16, t, 12 + R() * 16]);
  }
  inst(unit, facade(0, 2, 2), low);
}

// Upgrade supercar & jet materials to realistic clearcoat, carbon fiber, deep glass & metallic aviation finish
function polishVehicle(group, isJet) {
  if (!group) return;
  group.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const m = o.material;
    if (isJet) {
      if (m.color && m.color.r > 0.7 && m.color.g > 0.7 && m.color.b > 0.7) {
        m.roughness = 0.16; m.metalness = 0.72; m.envMapIntensity = 2.0; m.needsUpdate = true;
      } else if (m.color && m.color.r < 0.15 && m.color.g < 0.15 && m.color.b < 0.25) {
        m.roughness = 0.04; m.metalness = 0.95; m.envMapIntensity = 2.4; m.needsUpdate = true;
      }
      return;
    }
    // Supercar carbon-fiber aero trim upgrade (dark non-emissive flat pieces)
    if (!m.emissiveIntensity && m.color && m.color.r < 0.04 && m.color.g < 0.04 && m.color.b < 0.045 && o.geometry && o.geometry.type === 'BoxGeometry') {
      o.material = carbonMat;
    } else if (m.isMeshPhysicalMaterial) {
      m.clearcoat = 1.0; m.clearcoatRoughness = 0.025; m.roughness = 0.18; m.metalness = 0.85; m.envMapIntensity = 2.25; m.needsUpdate = true;
    }
  });
}
if (typeof parked !== 'undefined') parked.forEach(r => { if (r.kind && r.parts) r.parts.forEach(p => polishVehicle(p, false)); });
if (typeof makeSuper === 'function') {
  const makeSuperPolished0 = makeSuper;
  makeSuper = k => { const g = makeSuperPolished0(k); polishVehicle(g, false); return g; };
}
if (typeof jet !== 'undefined') {
  polishVehicle(jet, true);
  // Subtle glowing dual jet afterburner cones visible during thrust / nitro
  const abMat = new THREE.MeshBasicMaterial({ color: 0x3fa9ff, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false, side: 2 });
  const abCones = [-3, 3].map(x => {
    const c = mesh(new THREE.ConeGeometry(0.32, 2.8, 12, 1, true), abMat, x, 1.15, -1.6, jet);
    c.rotation.x = Math.PI / 2; c.visible = false; return c;
  });
  jet.userData.ab = abCones;
}
if (typeof paint !== 'undefined') { paint.roughness = 0.12; paint.metalness = 0.82; paint.envMapIntensity = 2.2; }
if (typeof glass !== 'undefined') { glass.roughness = 0.03; glass.metalness = 0.96; glass.envMapIntensity = 2.5; }
if (typeof superTint !== 'undefined') { superTint.roughness = 0.03; superTint.metalness = 0.96; superTint.envMapIntensity = 2.5; }
if (typeof corvetteTint !== 'undefined') { corvetteTint.roughness = 0.03; corvetteTint.metalness = 0.96; corvetteTint.envMapIntensity = 2.6; }

// Pedestrians on the avenue, with umbrellas in rain
const crowd = (g, m, n = 60) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; scene.add(o); return o; };
const coats = crowd(new THREE.CylinderGeometry(.2, .3, .85, 8), M('#2a2f3a', .55));
const faces = crowd(new THREE.SphereGeometry(.15, 10, 8), M('#b8835f', .8));
const brollies = crowd(new THREE.ConeGeometry(.75, .34, 10, 1, true), M('#15171c', .25, .3, { side: 2 }));
const shins = crowd(new THREE.BoxGeometry(.14, .75, .16), M('#1a1c22', .7), 120);
const peds = Array.from({ length: 60 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (18.3 + R() * 2.5), z: R() * 600 - 300, v: (R() < .5 ? 1 : -1) * (1 + R() * .8), s: R() * 9 }));
const put = (m, k, x, y, z, rx = 0) => { D.position.set(x, y, z); D.rotation.set(rx, 0, 0); D.scale.set(1, 1, 1); D.updateMatrix(); m.setMatrixAt(k, D.matrix); };
function walkers(dt) {
  peds.forEach((p, i) => {
    p.z += p.v * dt; if (Math.abs(p.z) > 320) p.v *= -1; p.s += dt * 5;
    put(coats, i, p.x, 1.18, p.z); put(faces, i, p.x, 1.75, p.z); put(brollies, i, p.x, wet ? 2.25 : -9, p.z);
    for (const s of [0, 1]) { const a = Math.sin(p.s + s * 3.14) * .5; put(shins, i * 2 + s, p.x + (s - .5) * .22, .4, p.z + a * .3, -a); }
  });
  [coats, faces, brollies, shins].forEach(m => m.instanceMatrix.needsUpdate = true);
}

// Rain streaks
const rp = [], re = [];
for (let i = 0; i < 2400; i++) { const x = R() * 60, y = R() * 30, z = R() * 60; rp.push(x, y, z, x, y, z); re.push(0, 1); }
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3));
rainGeo.setAttribute('tip', new THREE.Float32BufferAttribute(re, 1));
const rain = new THREE.LineSegments(rainGeo, new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
  vertexShader: 'attribute float tip;uniform float t;void main(){vec3 p=position;p.xz=mod(p.xz-cameraPosition.xz,60.)-30.+cameraPosition.xz;p.y=mod(p.y-t*26.,30.)+tip*.7;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
  fragmentShader: 'void main(){gl_FragColor=vec4(.72,.80,.92,.30);}'
}));
rain.frustumCulled = false; rain.visible = false; scene.add(rain);

// Optimized wet street puddles reflecting San Francisco neon
const wetRT = new THREE.WebGLRenderTarget(256, 256); wetRT.texture.encoding = THREE.sRGBEncoding;
const sheet = mesh(new THREE.PlaneGeometry(160, 160), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { map: { value: wetRT.texture }, tm: { value: tm }, t: { value: 0 } },
  vertexShader: 'uniform mat4 tm;varying vec4 v;varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;v=tm*q;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader: `uniform sampler2D map;uniform float t;varying vec4 v;varying vec3 w;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float p=n(w.xz*.16)*.7+n(w.xz*.7)*.3;vec4 u=v;u.xy+=(vec2(n(w.xz*5.+t*3.),n(w.xz*5.-t*3.))-.5)*mix(.032,.004,p)*v.w;
float k=mix(.16,.72,smoothstep(.42,.66,p))*(1.-smoothstep(45.,85.,distance(w,cameraPosition)));gl_FragColor=vec4(texture2DProj(map,u).rgb*k,1.);}`
}), 0, .1, 0);
sheet.rotation.x = -Math.PI / 2; sheet.visible = false;

function wetPass() {
  sheet.position.set(cam.position.x, .1, cam.position.z);
  mcam.fov = cam.fov; mcam.aspect = cam.aspect; mcam.near = cam.near; mcam.far = cam.far; mcam.updateProjectionMatrix();
  cam.getWorldDirection(dir); mcam.position.set(cam.position.x, .2 - cam.position.y, cam.position.z);
  aim.copy(cam.position).add(dir); aim.y = .2 - aim.y; mcam.lookAt(aim); mcam.updateMatrixWorld();
  tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
  sheet.visible = rain.visible = floor.visible = false;
  ren.setRenderTarget(wetRT); ren.render(scene, mcam); ren.setRenderTarget(null);
  sheet.visible = rain.visible = true;
}

const mirror0 = mirror, setTime0 = setTime, setQ0 = setQ;
mirror = () => { if (!wet) { floor.visible = true; mirror0(); } else if (cfg.q == 'Ultra') wetPass(); };
setTime = t => {
  setTime0(t);
  if (t == 'Sunset') {
    const u = sky.material.uniforms;
    u.hor.value.set('#ff7a48'); u.top.value.set('#222a5e'); u.sc.value.set('#ffd27d');
    scene.fog.color.set('#c46858');
    sun.color.copy(C('#ffb46a')); sun.intensity = 2.6; hemi.intensity = 0.72;
  }
  if (wet && t == 'Night') hemi.intensity = .82;
};
setQ = q => {
  setQ0(q);
  const on = q == 'Ultra' || (wet && q == 'High');
  if (on !== wet) { wet = on; setTime(on ? 'Night' : 'Sunset'); }
  rain.visible = on; sheet.visible = q == 'Ultra';
  road.roughness = on ? .32 : 1; road.envMapIntensity = on ? 2.2 : 1;
  ren.toneMappingExposure = on ? 1.24 : 1.08;
};

// High-detail woven red-and-white shemagh/ghutra texture
const shemaghTex = tex(256, 256, g => {
  g.fillStyle = '#f8f5ef'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const parity = ((x + y) / 8) % 2 === 0;
      g.fillStyle = parity ? '#b81920' : '#d84a4e';
      g.fillRect(x + (parity ? 0 : 2), y + (parity ? 0 : 2), parity ? 5 : 3, parity ? 5 : 3);
    }
  }
  // Subtle red woven framing stripes
  g.fillStyle = '#8b1015';
  g.fillRect(0, 118, 256, 6); g.fillRect(118, 0, 6, 256);
  g.fillStyle = 'rgba(0,0,0,0.06)';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 2, 256);
}, 2, 2);

Object.assign(LOOKS, {
  'Thobe White': ['#f7f7f4', '#f7f7f4', '#16110d'],
  'Thobe Beige': ['#cdb696', '#cdb696', '#16110d'],
  'Thobe Grey': ['#94989f', '#94989f', '#16110d'],
  'Thobe Black': ['#1a1c20', '#1a1c20', '#16110d'],
  'Night Agent': ['#0d0e10', '#101114', '#100c0a']
});

{
  const clothMat = M('#ffffff', .88, 0, { map: shemaghTex, side: 2 });
  const ink = M('#0a0a0a', .38, .15), beard = M('#1b130e', .92), strap = M('#4a2f1c', .55);
  const buttonMat = M('#dedbd2', .28, .25), eyeMat = M('#111', .2), shoeMat = M('#151517', .32, .25);
  const robe = (tag, geo, y) => {
    const o = mesh(geo, M('#ffffff', .86, 0, { map: robeTex, side: 2 }), 0, y, 0, man);
    o.userData.r = 0;
    return prop(tag, o);
  };
  const add2 = (tag, geo, m, x, y, z) => prop(tag, mesh(geo, m, x, y, z, man));
  const box = (w, h0, d) => new THREE.BoxGeometry(w, h0, d);
  const ball = (r, a = Math.PI) => new THREE.SphereGeometry(r, 20, 14, 0, 6.29, 0, a);
  const ring = (r, t) => new THREE.TorusGeometry(r, t, 10, 32);

  // Realistic flared Thobe robe with sculpted drape folds & collar
  const robeGeo = new THREE.LatheGeometry([
    [.365, .04], [.35, .18], [.31, .46], [.26, .82], [.24, 1.16], [.23, 1.39], [.13, 1.48]
  ].map(p => new THREE.Vector2(...p)), 32);
  const rpAttr = robeGeo.attributes.position;
  for (let i = 0; i < rpAttr.count; i++) {
    const x = rpAttr.getX(i), y = rpAttr.getY(i), z = rpAttr.getZ(i);
    const ang = Math.atan2(z, x);
    const fold = Math.sin(ang * 7) * 0.012 * Math.max(0, 1 - y / 1.4);
    rpAttr.setX(i, x + Math.cos(ang) * fold);
    rpAttr.setZ(i, z + Math.sin(ang) * fold);
  }
  robeGeo.computeVertexNormals();
  robe('Thobe', robeGeo, 0);

  // Collar rim, placket strip, and 3 buttons
  add2('Thobe', ring(.095, .022), M('#f5f3ed', .8), 0, 1.485, .01).rotation.x = Math.PI / 2;
  add2('Thobe', box(.045, .36, .018), M('#eceae4', .85), 0, 1.29, .215);
  for (let b = 0; b < 3; b++) add2('Thobe', ball(.012), buttonMat, 0, 1.40 - b * .09, .228);

  // Layered red-and-white shemagh (head dome, flowing back tail, folded shoulder drapes)
  add2('Thobe', ball(.184, 1.56), clothMat, 0, 1.755, -.01);
  add2('Thobe', box(.39, .68, .055), clothMat, 0, 1.43, -.175).rotation.x = .08;
  for (const s of [-1, 1]) {
    add2('Thobe', box(.055, .52, .19), clothMat, s * .174, 1.50, -.03).rotation.z = -s * .09;
    add2('Thobe', box(.042, .014, .01), ink, s * .05, 1.755, .135); // eyebrows
    add2('Thobe', ball(.012), eyeMat, s * .05, 1.73, .136); // eyes
    add2('Thobe', box(.11, .06, .24), shoeMat, s * .11, .04, .04); // polished dress shoes
  }
  // Double black iqal/agal cord
  for (const y of [1.844, 1.876]) {
    add2('Thobe', ring(.158, .02), ink, 0, y, -.01).rotation.x = Math.PI / 2;
  }
  // Sculpted beard & mustache
  add2('Thobe', ball(.09), beard, 0, 1.64, .078);
  add2('Thobe', box(.072, .018, .025), beard, 0, 1.675, .135);

  // Night Agent gear
  add2('Night Agent', box(.07, .78, .03), strap, 0, 1.2, .135).rotation.z = .62;
  add2('Night Agent', box(.36, .09, .29), ink, 0, 1.5, 0);
}

applySkin = (fig, n) => {
  fig.traverse(o => { if (o.userData.r !== undefined) o.material.color.copy(C(LOOKS[n][o.userData.r])); });
  fig.children.forEach(o => { if (o.userData.skin) o.visible = n.startsWith(o.userData.skin); });
};

// San Francisco minimap with a Golden Gate Bridge route marker
const mm = document.createElement('canvas');
mm.width = mm.height = 128;
mm.style.cssText = 'position:fixed;left:calc(12px + env(safe-area-inset-left,0px));top:calc(12px + env(safe-area-inset-top,0px));width:112px;height:112px;border-radius:14px;border:1.5px solid #ffffff3a;background:rgba(10,14,22,.78);pointer-events:none;z-index:2;box-shadow:0 4px 16px #0008';
document.body.insertBefore(mm, $('menu'));
const mg = mm.getContext('2d');
$('hud').style.left = 'calc(134px + env(safe-area-inset-left,0px))';

function drawMap() {
  const at = flying ? jet.position : foot ? man.position : car.position, turn = flying ? jy : foot ? pa : h;
  mg.setTransform(1, 0, 0, 1, 0, 0); mg.clearRect(0, 0, 128, 128);
  mg.translate(64, 64); mg.rotate(+turn); mg.scale(-.36, -.36); mg.translate(-at.x, -at.z);
  mg.fillStyle = '#536078';
  for (let i = -4; i <= 4; i++) {
    const w = i ? 18 : 34;
    mg.fillRect(i * 120 - w / 2, -489, w, 978);
    mg.fillRect(-489, i * 120 - w / 2, 978, w);
  }
  // Golden Gate Bridge deck and suspension towers, shown when the player is nearby.\n  mg.fillStyle = '#c65b47'; mg.fillRect(-5, -815, 10, 320);\n  mg.fillStyle = '#f4c36a'; mg.fillRect(-10, -730, 20, 4); mg.fillRect(-10, -585, 20, 4);\n  mg.fillStyle = '#ffc83d';
  mg.beginPath(); mg.arc(0, -28, 16, 0, 7); mg.fill();
  mg.fillStyle = '#4dff88';
  friends.forEach(f => { mg.beginPath(); mg.arc(f.g.position.x, f.g.position.z, 15, 0, 7); mg.fill(); });
  mg.setTransform(1, 0, 0, 1, 64, 64);
  mg.fillStyle = '#35d0ff';
  mg.beginPath(); mg.moveTo(0, -9); mg.lineTo(7, 8); mg.lineTo(-7, 8); mg.closePath(); mg.fill();
}

// Circular RPM / Speedometer gauge
const gauge = document.createElement('canvas');
gauge.width = gauge.height = 148;
gauge.style.cssText = 'position:fixed;right:calc(12px + env(safe-area-inset-right,0px));top:calc(64px + env(safe-area-inset-top,0px));width:104px;height:104px;pointer-events:none;z-index:2';
document.body.insertBefore(gauge, $('menu'));
const gg = gauge.getContext('2d');
function drawGauge(kmh, gear) {
  gg.clearRect(0, 0, 148, 148);
  gg.fillStyle = 'rgba(8,12,20,.65)';
  gg.beginPath(); gg.arc(74, 74, 66, 0, 7); gg.fill();
  const start = Math.PI * .78, end = Math.PI * 2.22, span = end - start;
  gg.lineWidth = 8; gg.strokeStyle = 'rgba(255,255,255,.18)';
  gg.beginPath(); gg.arc(74, 74, 56, start, end); gg.stroke();
  const frac = Math.min(1, kmh / 340);
  gg.strokeStyle = frac > .82 ? '#ff3b30' : '#35d0ff';
  gg.beginPath(); gg.arc(74, 74, 56, start, start + span * frac); gg.stroke();
  const ang = start + span * frac;
  gg.strokeStyle = '#fff'; gg.lineWidth = 3;
  gg.beginPath(); gg.moveTo(74, 74); gg.lineTo(74 + Math.cos(ang) * 46, 74 + Math.sin(ang) * 46); gg.stroke();
  gg.fillStyle = '#fff'; gg.font = '800 32px system-ui,sans-serif'; gg.textAlign = 'center';
  gg.fillText(kmh, 74, 102);
  gg.font = '600 13px system-ui,sans-serif'; gg.fillStyle = '#a8b8d0';
  gg.fillText('km/h · ' + gear, 74, 120);
}

// Weather toggle button (Sunset Skyline <-> Rainy Neon Night)
const wxBtn = document.createElement('button');
wxBtn.textContent = 'Rain';
wxBtn.style.cssText = 'width:auto;padding:0 12px';
$('t').prepend(wxBtn);
wxBtn.onclick = () => {
  wet = !wet;
  setTime(wet ? 'Night' : 'Sunset');
  rain.visible = wet;
  sheet.visible = wet && cfg.q == 'Ultra';
  road.roughness = wet ? .32 : 1;
  road.envMapIntensity = wet ? 2.2 : 1;
  wxBtn.textContent = wet ? 'Sunset' : 'Rain';
};

function rainSound() {
  const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  n.buffer = snd.buf; n.loop = true; f.type = 'highpass'; f.frequency.value = 1800;
  n.connect(f); f.connect(g); g.connect(snd.out); n.start(); return g;
}

const camera6 = camera;
camera = dt => {
  camera6(dt);
  walkers(paused ? 0 : dt);
  rain.material.uniforms.t.value = sheet.material.uniforms.t.value = time;
  boards.forEach((m, i) => m.color.setScalar(.92 + .24 * Math.sin(time * (1 + i * .4) + i * 2)));
  if (typeof jet !== 'undefined' && jet.userData.ab) {
    const abOn = flying && !paused && (K.G || K.N);
    jet.userData.ab.forEach(c => {
      c.visible = abOn;
      if (abOn) c.scale.set(1, 0.8 + R() * 0.6 + (K.N ? 0.6 : 0), 1);
    });
  }
  mm.style.display = gauge.style.display = paused ? 'none' : '';
  if (!paused) {
    drawMap();
    const sp = Math.abs((vx * Math.sin(h) + vz * Math.cos(h)) * 3.6) | 0;
    const gr = $('gear').textContent.replace('km/h, gear ', '') || 'N';
    drawGauge(flying ? (jv * 3.6 | 0) : sp, flying ? 'AIR' : gr);
  }
  if (snd && !hiss) hiss = rainSound();
  if (hiss) hiss.gain.value = wet ? .08 : 0;
};

setTime(cfg.time); show(page);

// Roblox-style swipe look + character turn (left/right/up/down)
let orbYaw = 0, orbPitch = 0.28, orbDist = 1, orbId = null, orbX = 0, orbY = 0, orbMoved = 0, orbActive = false;
ren.domElement.style.touchAction = 'none';
ren.domElement.addEventListener('pointerdown', e => {
  if (paused || orbId !== null) return;
  orbId = e.pointerId; orbX = e.clientX; orbY = e.clientY;
  ren.domElement.setPointerCapture(orbId);
});
ren.domElement.addEventListener('pointermove', e => {
  if (e.pointerId !== orbId) return;
  const dx = e.clientX - orbX, dy = e.clientY - orbY;
  orbX = e.clientX; orbY = e.clientY;
  const sens = cfg.csen || 1;
  if (foot && !flying && !riding) {
    pa -= dx * 0.0075 * sens;
    orbYaw = 0;
  } else {
    orbYaw -= dx * 0.0065 * sens;
  }
  orbPitch = Math.max(0.06, Math.min(1.22, orbPitch + dy * 0.0055 * sens));
  orbMoved = time; orbActive = true;
});
const endOrb = e => { if (e.pointerId === orbId) orbId = null; };
ren.domElement.addEventListener('pointerup', endOrb);
ren.domElement.addEventListener('pointercancel', endOrb);
ren.domElement.addEventListener('wheel', e => {
  if (paused) return;
  orbDist = Math.max(0.55, Math.min(2.2, orbDist + e.deltaY * 0.001));
}, { passive: true });
const camReset0 = $('cb').onclick;
$('cb').onclick = () => { orbYaw = 0; orbPitch = 0.28; orbDist = 1; orbActive = false; if (camReset0) camReset0(); };

const camera7 = camera;
camera = dt => {
  camera7(dt);
  if (paused || (!foot && !flying && cfg.cam !== 0) || (typeof dead !== 'undefined' && dead > 0 && flying)) return;
  if (!orbActive) return;
  const moving = !foot && !flying && !riding && Math.hypot(vx, vz) > 12;
  if (orbId === null && moving && time - orbMoved > 2.2) {
    orbYaw *= Math.exp(-0.6 * dt);
    if (Math.abs(orbYaw) < 0.01) orbYaw = 0;
  }
  const rv = riding && vehicle(riding);
  const target = rv ? rv[0].position : flying ? jet.position : foot ? man.position : car.position;
  const baseYaw = rv ? rv[0].rotation.y : flying ? jy : foot ? pa : h;
  const baseDist = (flying ? 19 : foot && !rv ? 5.2 : 7.8) * orbDist;
  const ang = baseYaw + orbYaw;
  const flatD = Math.cos(orbPitch) * baseDist;
  want.set(
    target.x - Math.sin(ang) * flatD,
    Math.max(0.45, target.y + (foot && !rv ? 1.35 : flying ? 2.2 : 1.15) + Math.sin(orbPitch) * baseDist),
    target.z - Math.cos(ang) * flatD
  );
  cam.position.lerp(want, 1 - Math.exp(-14 * dt));
  cam.lookAt(look.set(target.x, target.y + (foot && !rv ? 1.25 : flying ? 1.8 : 1.05), target.z));
};

// Image-Based Lighting (IBL): rich equirectangular city/sky reflections for Day, Sunset, and Rainy Neon Night
function buildIBL(mode) {
  const w = 512, h0 = 256;
  const map = tex(w, h0, g => {
    const skyG = g.createLinearGradient(0, 0, 0, h0);
    if (mode === 'Night') {
      skyG.addColorStop(0, '#040712');
      skyG.addColorStop(0.40, '#101b36');
      skyG.addColorStop(0.50, '#2a2240');
      skyG.addColorStop(0.54, '#0c0f16');
      skyG.addColorStop(1, '#05070a');
    } else if (mode === 'Day') {
      skyG.addColorStop(0, '#1d5fb8');
      skyG.addColorStop(0.38, '#7ab4e8');
      skyG.addColorStop(0.50, '#dcebfa');
      skyG.addColorStop(0.54, '#6b6f75');
      skyG.addColorStop(1, '#2d3035');
    } else {
      skyG.addColorStop(0, '#18365e');
      skyG.addColorStop(0.32, '#4a6280');
      skyG.addColorStop(0.48, '#ff9242');
      skyG.addColorStop(0.52, '#ffd089');
      skyG.addColorStop(0.56, '#3a2d24');
      skyG.addColorStop(1, '#121010');
    }
    g.fillStyle = skyG; g.fillRect(0, 0, w, h0);

    const sx = mode === 'Sunset' ? w * 0.25 : w * 0.72;
    const sy = mode === 'Night' ? h0 * 0.22 : mode === 'Sunset' ? h0 * 0.44 : h0 * 0.24;
    const sg = g.createRadialGradient(sx, sy, 2, sx, sy, mode === 'Night' ? 42 : 76);
    sg.addColorStop(0, mode === 'Night' ? 'rgba(200,220,255,0.95)' : 'rgba(255,248,225,1)');
    sg.addColorStop(0.35, mode === 'Sunset' ? 'rgba(255,155,60,0.55)' : mode === 'Night' ? 'rgba(90,140,255,0.22)' : 'rgba(255,240,200,0.45)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = sg; g.fillRect(0, 0, w, h0);

    if (mode !== 'Night') {
      g.fillStyle = mode === 'Sunset' ? 'rgba(255,180,120,0.22)' : 'rgba(255,255,255,0.26)';
      for (let i = 0; i < 18; i++) {
        g.beginPath();
        g.ellipse((i * 37) % w, 24 + (i * 19) % 78, 36 + (i % 5) * 14, 7 + (i % 3) * 4, 0, 0, 7);
        g.fill();
      }
    }

    const neonCols = ['#00e5ff', '#ff2bd6', '#ff3b30', '#ffd000', '#35ff9a', '#6ea8ff'];
    for (let x = 0; x < w; x += 10) {
      const bh = 16 + ((Math.sin(x * 0.19) * 0.5 + 0.5) * 34);
      const top = h0 * 0.52 - bh;
      g.fillStyle = mode === 'Night' ? '#090d16' : mode === 'Sunset' ? '#241b1b' : '#4a5a6a';
      g.fillRect(x, top, 9, bh + 18);
      if (mode === 'Night') {
        if (x % 20 === 0) {
          g.fillStyle = neonCols[(x / 20 | 0) % neonCols.length];
          g.globalAlpha = 0.85;
          g.fillRect(x + 1, top + bh * 0.25, 7, bh * 0.45);
          g.globalAlpha = 1;
        }
        g.fillStyle = neonCols[(x / 10 | 0) % neonCols.length];
        g.globalAlpha = 0.22;
        g.fillRect(x + 1, h0 * 0.54, 6, 16 + (x % 3) * 10);
        g.globalAlpha = 1;
      } else if (mode === 'Sunset') {
        g.fillStyle = 'rgba(255,195,110,0.45)';
        g.fillRect(x + 1, top + 6, 6, 3);
        g.fillRect(x + 1, top + 14, 6, 3);
      }
    }
  });
  map.mapping = THREE.EquirectangularReflectionMapping;
  return map;
}

const setTimeIBL0 = setTime;
setTime = t => {
  setTimeIBL0(t);
  const raw = buildIBL(t);
  const nextEnv = pm.fromEquirectangular(raw);
  raw.dispose();
  if (env) env.dispose();
  env = nextEnv;
  scene.environment = env.texture;
  if (typeof paint !== 'undefined') paint.envMapIntensity = t === 'Night' ? 2.2 : 1.8;
  if (typeof glass !== 'undefined') glass.envMapIntensity = t === 'Night' ? 2.5 : 1.8;
  if (typeof road !== 'undefined') road.envMapIntensity = wet ? 2.2 : 1.0;
};
setTime(cfg.time);

// GTA 6 cinematic mood: film vignette, warm color grade, dynamic speed FOV rush, glowing radar frame
{
  const vig = document.createElement('div');
  vig.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:1;background:radial-gradient(circle at center,transparent 56%,rgba(8,6,18,0.44) 100%)';
  document.body.insertBefore(vig, $('menu'));
  mm.style.borderRadius = '50%';
  mm.style.border = '2px solid rgba(255,150,110,0.65)';
  mm.style.boxShadow = '0 0 18px rgba(255,95,140,0.28), 0 4px 16px #000a';
}
const cameraGTA0 = camera;
camera = dt => {
  cameraGTA0(dt);
  if (paused) return;
  const spd = Math.hypot(vx, vz);
  const targetFov = flying ? (K.N ? 86 : 70) : foot ? 62 : Math.min(84, 65 + spd * 0.14 + (K.N ? 7 : 0));
  if (cfg.cam === 0 && Math.abs(cam.fov - targetFov) > 0.25) {
    cam.fov += (targetFov - cam.fov) * Math.min(1, dt * 6);
    cam.updateProjectionMatrix();
  }
  // Subtle warm-neon contrast boost for GTA 6 dusk glow
  if (typeof head !== 'undefined' && cfg.time !== 'Day') head.emissiveIntensity = wet ? 3.2 : 2.2;
};
