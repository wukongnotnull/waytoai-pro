import { showFailure } from './failure.js'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { translateSpiderText } from './messages.js'
import { readAudioPreference, saveAudioPreference } from './preferences.js'


export function initializeSpiderTurret(root) {
  const tr = (text) => translateSpiderText(root.dataset.locale, text);
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  const DEG = 180 / Math.PI;

  const MM_PER_UNIT = 870;
  const L1 = 0.7, L2 = 0.9, CLAW = 0.34, HIP_R = 0.36, HUB_HALF = 0.08;
  const POSES = { stand: { e: 0.8, k: -2.2 }, sit: { e: 1.35, k: -2.35 } };
  const GAITS = {
    stand:  { speed: 0,   amp: 0,    lift: 0,    turn: 0,   label: 'Idle',           badge: 'Standing' },
    walk:   { speed: 4.2, amp: 0.2,  lift: 0.2,  turn: 0,   label: 'Walking',        badge: 'Walking' },
    sprint: { speed: 9,   amp: 0.3,  lift: 0.32, turn: 0,   label: 'Sprinting',      badge: 'Sprinting' },
    turn:   { speed: 4.2, amp: 0.12, lift: 0.18, turn: 0.7, label: 'Pivot turn',     badge: 'Pivoting' },
    sit:    { speed: 0,   amp: 0,    lift: 0,    turn: 0,   label: 'Sitting crouch', badge: 'Crouched' },
  };
  const VIEWS = {
    studio: [4.0, 1.85, 5.0], front: [0, 1.55, 6.6], side: [6.6, 1.55, 0],
    rear: [0, 1.55, -6.6], low: [2.9, 0.2, 3.8], top: [0, 7.6, 0.01],
  };
  const TARGET = new THREE.Vector3(0, 1.45, 0);
  const MAX_RPM = 3600;

  /* ---------------- renderer ---------------- */
  const stage = $('#stage');
  root.querySelector('.scene-loading')?.remove();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (err) {
    showFailure(root, 'WebGL is unavailable. Try a browser with hardware acceleration.');
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(max-width: 768px)').matches ? 1.25 : 1.75));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  stage.prepend(renderer.domElement);
  let contextLost = false;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault(); contextLost = true; cancelAnimationFrame(raf);
    showFailure(root, 'The 3D context was lost. Reload the page to try again.');
  });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(...VIEWS.studio);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(TARGET);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 3.2;
  controls.maxDistance = 12;
  controls.maxPolarAngle = Math.PI * 0.6;
  controls.autoRotate = !reduceMotion;
  controls.autoRotateSpeed = 1.1;

  // Soft studio environment for the metal reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x6f675e, side: THREE.BackSide })));
  [[0, 9, 0, 14, 0xffffff], [-9, 3, 4, 6, 0xfff1e0], [9, 2, -3, 5, 0xd8e4ff]].forEach(([x, y, z, s, c]) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
    p.position.set(x, y, z); p.lookAt(0, 0, 0); envScene.add(p);
  });
  scene.environment = pmrem.fromScene(envScene, 0.04).texture;

  scene.add(new THREE.HemisphereLight(0xfff4e6, 0x3a3530, 0.55));
  const key = new THREE.DirectionalLight(0xfff2e2, 2.0);
  key.position.set(4, 8, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffa066, 1.25);
  rim.position.set(-5, 3.5, -5);
  const fill = new THREE.DirectionalLight(0xbcd2ff, 0.45);
  fill.position.set(5, 1, -3);
  scene.add(fill);
  scene.add(rim);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.26 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* ---------------- materials ---------------- */
  function grungeTex(base, dark, light, seed) {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 280; i++) {
      const x = rnd() * 512, y = rnd() * 512, r = 8 + rnd() * 64;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, rnd() < 0.6 ? dark : light);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    g.strokeStyle = light;
    for (let i = 0; i < 140; i++) {
      const x = rnd() * 512, y = rnd() * 512;
      g.lineWidth = 0.4 + rnd();
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 50, y + (rnd() - 0.5) * 12); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }
  const mOrange = new THREE.MeshStandardMaterial({ map: grungeTex('#d4571c', 'rgba(70,18,4,.22)', 'rgba(255,175,100,.16)', 7), roughness: 0.48, metalness: 0.22 });
  const mBlack = new THREE.MeshStandardMaterial({ map: grungeTex('#222225', 'rgba(0,0,0,.35)', 'rgba(150,150,150,.12)', 13), roughness: 0.42, metalness: 0.55 });
  const mSteel = new THREE.MeshStandardMaterial({ color: 0x74787c, roughness: 0.32, metalness: 0.9 });
  const mBarrel = new THREE.MeshStandardMaterial({ color: 0x2b2c2f, roughness: 0.32, metalness: 0.85, emissive: 0xff4a10, emissiveIntensity: 0 });
  const mGlow = new THREE.MeshBasicMaterial({ color: 0xff7a2a });
  const mBrass = new THREE.MeshStandardMaterial({ color: 0xd2a24c, roughness: 0.3, metalness: 0.95 });
  const WIRE_MATS = [mOrange, mBlack, mSteel, mBarrel, mGlow];

  /* ---------------- model ---------------- */
  const parts = [];   // meshes that drift outward when exploded
  const groups = [];  // sub-assemblies that drift as a unit
  const H = Math.PI / 2;
  const cyl = (rt, rb, h, seg = 32) => new THREE.CylinderGeometry(rt, rb, h, seg);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  const sph = (r) => new THREE.SphereGeometry(r, 24, 16);

  function mesh(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0]) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    const base = m.position.clone();
    const dir = base.lengthSq() > 1e-4 ? base.clone().normalize().multiplyScalar(0.28) : new THREE.Vector3(0, 0.08, 0);
    parts.push({ m, base, dir });
    return m;
  }
  function assembly(parent, pos, drift) {
    const g = new THREE.Group();
    g.position.set(...pos);
    parent.add(g);
    groups.push({ m: g, base: g.position.clone(), dir: new THREE.Vector3(...drift) });
    return g;
  }

  const robot = new THREE.Group();
  scene.add(robot);

  // pelvis hub + spine
  mesh(robot, cyl(0.34, 0.3, 0.16, 40), mBlack);
  mesh(robot, cyl(0.348, 0.348, 0.07, 40), mOrange, [0, 0.01, 0]);
  mesh(robot, cyl(0.18, 0.08, 0.14), mBlack, [0, -0.15, 0]);
  mesh(robot, cyl(0.36, 0.36, 0.025, 40), mSteel, [0, 0.092, 0]);
  mesh(robot, cyl(0.085, 0.1, 0.5), mSteel, [0, 0.34, 0]);
  mesh(robot, new THREE.TorusGeometry(0.12, 0.026, 10, 32), mBlack, [0, 0.5, 0], [H, 0, 0]);

  // yaw gimbal: torso sphere, visor, exhausts
  const yawG = assembly(robot, [0, 0.58, 0], [0, 0.2, 0]);
  const SC = 0.44;
  mesh(yawG, cyl(0.3, 0.2, 0.12, 40), mOrange, [0, 0.04, 0]);
  mesh(yawG, cyl(0.31, 0.31, 0.03, 40), mBlack, [0, 0.11, 0]);
  mesh(yawG, new THREE.SphereGeometry(0.42, 56, 36), mOrange, [0, SC, 0]);
  mesh(yawG, new THREE.TorusGeometry(0.404, 0.036, 12, 56), mBlack, [0, SC - 0.11, 0], [H, 0, 0]);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    mesh(yawG, sph(0.018), mSteel, [Math.sin(a) * 0.39, SC + 0.14, Math.cos(a) * 0.39]);
  }
  const visor = assembly(yawG, [0, SC + 0.03, 0.37], [0, 0, 0.36]);
  mesh(visor, box(0.34, 0.2, 0.11), mBlack);
  mesh(visor, box(0.15, 0.1, 0.1), mBlack, [0, 0.14, -0.03]);
  mesh(visor, box(0.26, 0.016, 0.012), mGlow, [0, 0.01, 0.058]);
  mesh(visor, box(0.11, 0.05, 0.07), mBlack, [-0.12, -0.13, -0.01]);
  mesh(visor, box(0.11, 0.05, 0.07), mBlack, [0.12, -0.13, -0.01]);
  for (const s of [-1, 1]) {
    mesh(yawG, cyl(0.13, 0.13, 0.07, 32), mBlack, [s * 0.42, SC, 0], [0, 0, H]);
    mesh(yawG, cyl(0.07, 0.07, 0.09, 24), mSteel, [s * 0.47, SC, 0], [0, 0, H]);
  }
  for (let i = 0; i < 6; i++) {
    const row = Math.floor(i / 3), col = i % 3;
    mesh(yawG, box(0.06, 0.05, 0.14), mBlack, [(col - 1) * 0.11, SC + 0.1 - row * 0.13, -0.41], [0.25, 0, 0]);
  }
  mesh(yawG, cyl(0.15, 0.15, 0.04, 32), mBlack, [0, SC + 0.41, 0]);
  mesh(yawG, cyl(0.1, 0.13, 0.14), mSteel, [0, SC + 0.48, 0]);

  // pitch gimbal: gatling housing
  const pitchG = assembly(yawG, [0, SC + 0.68, 0], [0, 0.26, 0]);
  mesh(pitchG, cyl(0.24, 0.24, 0.6, 56), mOrange, [0, 0, -0.03], [H, 0, 0]);
  for (const z of [-0.24, -0.1, 0.04, 0.18]) mesh(pitchG, cyl(0.253, 0.253, 0.038, 56), mBlack, [0, 0, z], [H, 0, 0]);
  mesh(pitchG, cyl(0.23, 0.18, 0.09, 48), mBlack, [0, 0, -0.375], [H, 0, 0]);
  mesh(pitchG, cyl(0.1, 0.1, 0.06, 24), mSteel, [0, 0, -0.44], [H, 0, 0]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    mesh(pitchG, sph(0.016), mSteel, [Math.cos(a) * 0.15, Math.sin(a) * 0.15, -0.425]);
  }
  mesh(pitchG, cyl(0.19, 0.235, 0.08, 48), mBlack, [0, 0, 0.31], [H, 0, 0]);
  for (let i = 0; i < 5; i++) mesh(pitchG, box(0.15, 0.014, 0.022), mBlack, [0, 0.236, -0.17 + i * 0.05]);
  mesh(pitchG, box(0.055, 0.14, 0.055), mBlack, [0, 0.3, -0.16]);
  mesh(pitchG, box(0.055, 0.14, 0.055), mBlack, [0, 0.3, 0.12]);
  mesh(pitchG, box(0.075, 0.055, 0.4), mBlack, [0, 0.38, -0.02]);
  mesh(pitchG, box(0.12, 0.2, 0.26), mBlack, [-0.31, -0.03, -0.08]);
  mesh(pitchG, box(0.124, 0.03, 0.264), mOrange, [-0.31, 0.04, -0.08]);

  // linked ammo belt feeding down into the torso
  const belt = assembly(pitchG, [0, 0, 0], [-0.3, 0, 0]);
  const beltPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.31, -0.14, -0.02), new THREE.Vector3(-0.37, -0.32, -0.12),
    new THREE.Vector3(-0.3, -0.5, -0.3), new THREE.Vector3(-0.18, -0.62, -0.42),
  ]);
  const roundGeo = cyl(0.017, 0.017, 0.1, 10), tipGeo = new THREE.ConeGeometry(0.017, 0.035, 10), linkGeo = box(0.03, 0.014, 0.03);
  for (let i = 0; i < 22; i++) {
    const t = i / 21, p = beltPath.getPoint(t), tan = beltPath.getTangent(t);
    const holder = new THREE.Group();
    holder.position.copy(p);
    holder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    belt.add(holder);
    const r = new THREE.Mesh(roundGeo, mBrass); r.rotation.z = H; r.castShadow = true; holder.add(r);
    const tip = new THREE.Mesh(tipGeo, mBrass); tip.rotation.z = -H; tip.position.x = 0.067; holder.add(tip);
    const link = new THREE.Mesh(linkGeo, mBlack); link.position.x = -0.02; holder.add(link);
  }

  const BL = 0.95;
  const barrels = assembly(pitchG, [0, 0, 0.3], [0, 0, 0.42]);
  mesh(barrels, cyl(0.04, 0.04, BL, 16), mSteel, [0, 0, BL / 2], [H, 0, 0]);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU, x = Math.cos(a) * 0.118, y = Math.sin(a) * 0.118;
    mesh(barrels, cyl(0.046, 0.046, BL, 20), mBarrel, [x, y, BL / 2], [H, 0, 0]);
    mesh(barrels, cyl(0.058, 0.048, 0.08, 20), mBlack, [x, y, BL - 0.02], [H, 0, 0]);
    mesh(barrels, cyl(0.03, 0.03, 0.085, 12), mBarrel, [x, y, BL - 0.015], [H, 0, 0]);
  }
  for (const z of [0.05, 0.34, 0.62, 0.86]) mesh(barrels, cyl(0.19, 0.19, 0.045, 48), mBlack, [0, 0, z], [H, 0, 0]);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + TAU / 12;
    mesh(barrels, box(0.03, 0.03, 0.82), mBlack, [Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.46]);
  }

  // muzzle flash
  const flashTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,170,60,.9)'); gr.addColorStop(1, 'rgba(255,80,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const flash = new THREE.Group();
  flash.position.z = 0.3 + BL + 0.14;
  pitchG.add(flash);
  const flashMat = new THREE.MeshBasicMaterial({ map: flashTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  [[0, 0, 0], [0, H, 0], [H, 0, 0]].forEach((r) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.75), flashMat);
    p.rotation.set(...r); flash.add(p);
  });
  const flashLight = new THREE.PointLight(0xff8a3a, 0, 4);
  flash.add(flashLight);
  flash.visible = false;

  // legs
  const clawShape = new THREE.Shape();
  clawShape.moveTo(-0.03, 0.04);
  clawShape.quadraticCurveTo(0.15, -0.12, -0.06, -CLAW);
  clawShape.quadraticCurveTo(0.06, -0.14, -0.07, 0.0);
  clawShape.closePath();
  const clawGeo = new THREE.ExtrudeGeometry(clawShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 16 });
  clawGeo.translate(0, 0, -0.025);

  const legs = [];
  for (let i = 0; i < 4; i++) {
    const az = Math.PI / 4 + i * (Math.PI / 2);
    const hip = new THREE.Group();
    hip.rotation.y = -az;
    robot.add(hip);
    mesh(hip, sph(0.09), mBlack, [HIP_R, 0, 0]);
    const femur = assembly(hip, [HIP_R, 0, 0], [0.32, 0.08, 0]);
    mesh(femur, cyl(0.09, 0.09, 0.17, 24), mBlack, [0, 0, 0], [H, 0, 0]);
    mesh(femur, box(L1, 0.025, 0.13), mBlack, [L1 / 2, 0.05, 0]);
    mesh(femur, box(L1, 0.025, 0.13), mBlack, [L1 / 2, -0.05, 0]);
    mesh(femur, box(L1 - 0.06, 0.1, 0.03), mBlack, [L1 / 2, 0, 0]);
    mesh(femur, cyl(0.016, 0.016, L1 * 0.6, 12), mSteel, [L1 * 0.5, 0.0, 0.08], [0, 0, H]);
    const knee = assembly(femur, [L1, 0, 0], [0.22, -0.12, 0]);
    mesh(knee, sph(0.085), mBlack);
    mesh(knee, cyl(0.055, 0.055, 0.2, 20), mSteel, [0, 0, 0], [H, 0, 0]);
    mesh(knee, cyl(0.036, 0.062, L2, 8), mBlack, [L2 / 2, 0, 0], [0, 0, -H]);
    mesh(knee, box(L2 * 0.62, 0.1, 0.02), mBlack, [L2 * 0.42, 0, 0.05]);
    mesh(knee, box(L2 * 0.62, 0.1, 0.02), mBlack, [L2 * 0.42, 0, -0.05]);
    const claw = new THREE.Group();
    claw.position.x = L2;
    knee.add(claw);
    mesh(claw, clawGeo, mBlack);
    mesh(claw, sph(0.05), mSteel);
    legs.push({ hip, femur, knee, claw, az, phase: i % 2 ? Math.PI : 0, swing: 0, lifted: false });
  }

  // spent casings
  const casings = [];
  const casingGeo = cyl(0.013, 0.013, 0.05, 8);
  for (let i = 0; i < 70; i++) {
    const m = new THREE.Mesh(casingGeo, mBrass);
    m.visible = false; m.castShadow = true;
    scene.add(m);
    casings.push({ m, v: new THREE.Vector3(), w: new THREE.Vector3(), life: 0 });
  }
  let casingIdx = 0, casingAcc = 0, shotAcc = 0;
  const ejectPort = new THREE.Vector3(0.27, 0.02, -0.04);
  const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
  function ejectCasing() {
    const c = casings[casingIdx++ % casings.length];
    pitchG.localToWorld(c.m.position.copy(ejectPort));
    pitchG.getWorldQuaternion(tmpQ);
    tmpV.set(1, 0.6, -0.3).applyQuaternion(tmpQ);
    c.v.copy(tmpV).multiplyScalar(1.4 + Math.random() * 0.6);
    c.v.y += 0.6;
    c.w.set(Math.random() * 20, Math.random() * 20, Math.random() * 20);
    c.life = 1.8;
    c.m.visible = true;
  }

  // muzzle smoke
  const smokeTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(120,112,104,.9)'); gr.addColorStop(1, 'rgba(120,112,104,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const smoke = [];
  for (let i = 0; i < 48; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.visible = false;
    scene.add(sp);
    smoke.push({ sp, v: new THREE.Vector3(), life: 0 });
  }
  let smokeIdx = 0, smokeAcc = 0;
  function puff() {
    const p = smoke[smokeIdx++ % smoke.length];
    flash.getWorldPosition(p.sp.position);
    pitchG.getWorldQuaternion(tmpQ);
    p.v.set((Math.random() - 0.5) * 0.3, 0.25 + Math.random() * 0.3, 0.5 + Math.random() * 0.4).applyQuaternion(tmpQ);
    p.v.y = Math.abs(p.v.y) + 0.15;
    p.life = 1;
    p.sp.visible = true;
  }
  function applySmoke(dt) {
    smoke.forEach((p) => {
      if (p.life <= 0) return;
      p.life -= dt / 1.6;
      p.sp.position.addScaledVector(p.v, dt);
      p.v.multiplyScalar(1 - dt * 0.9);
      const s = 0.18 + (1 - p.life) * 0.9;
      p.sp.scale.set(s, s, s);
      p.sp.material.opacity = Math.max(0, p.life) * 0.32;
      if (p.life <= 0) p.sp.visible = false;
    });
  }

  /* ---------------- audio: generative score + synthesized effects (Web Audio, no files) ---------------- */
  function createAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const pref = readAudioPreference();
    const save = () => saveAudioPreference(pref);

    const BPM = 96, S16 = 60 / BPM / 4;
    const ROOTS = [38, 34, 41, 36];                 // D, Bb, F, C
    const CHORDS = [[0, 3, 7], [0, 4, 7], [0, 4, 7], [0, 4, 7]];
    const BASS = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 2, 0, 0];   // 2 = octave up
    const ARP = [[2, 62], [7, 69], [10, 67], [14, 72]];               // [step, midi]
    const midi = (m) => 440 * 2 ** ((m - 69) / 12);

    let ctx = null, master, sfxBus, musicBus, musicTone, verb, noiseBuf, motor, servo;
    let timer = 0, nextT = 0, stepN = 0, lastTink = 0, energy = 0.3, lastE = -1;

    const gain = (v, to) => { const n = ctx.createGain(); n.gain.value = v; if (to) n.connect(to); return n; };
    function impulse(dur, decay) {
      const len = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = b.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay;
      }
      return b;
    }

    function init() {
      if (ctx) return true;
      if (!AC) return false;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 4;
      comp.connect(ctx.destination);
      master = gain(0.85, comp);
      verb = ctx.createConvolver();
      verb.buffer = impulse(2.8, 2.4);
      verb.connect(gain(0.32, master));
      sfxBus = gain(pref.sfx ? 1 : 0, master);
      sfxBus.connect(gain(0.12, verb));
      musicTone = ctx.createBiquadFilter();
      musicTone.type = 'lowpass'; musicTone.frequency.value = 1800;
      musicTone.connect(master);
      musicBus = gain(pref.music ? 0.5 : 0, musicTone);
      musicBus.connect(gain(0.45, verb));
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const nd = noiseBuf.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

      // rotary motor: two detuned saws through a resonant low-pass, pitch follows RPM
      const mf = ctx.createBiquadFilter(); mf.type = 'lowpass'; mf.Q.value = 7; mf.frequency.value = 150;
      const mg = gain(0, sfxBus); mf.connect(mg);
      const m1 = ctx.createOscillator(), m2 = ctx.createOscillator();
      m1.type = m2.type = 'sawtooth'; m2.detune.value = 9;
      m1.connect(mf); m2.connect(mf); m1.start(); m2.start();
      motor = { m1, m2, mf, mg };

      // gimbal servo whine
      const sf = ctx.createBiquadFilter(); sf.type = 'bandpass'; sf.Q.value = 4; sf.frequency.value = 600;
      const sg = gain(0, sfxBus); sf.connect(sg);
      const so = ctx.createOscillator(); so.type = 'square'; so.frequency.value = 220;
      so.connect(sf); so.start();
      servo = { so, sf, sg };

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) ctx.suspend(); else if (pref.sfx || pref.music) ctx.resume();
      });
      return true;
    }

    const live = () => ctx && ctx.state === 'running';
    const sfxOn = () => live() && pref.sfx;

    function env(node, t, a, peak, d) {
      node.gain.setValueAtTime(0.0001, t);
      node.gain.exponentialRampToValueAtTime(peak, t + a);
      node.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    }
    function tone(type, f0, f1, t, dur, peak, dest, attack = 0.004) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + attack + dur);
      const g = gain(0, dest);
      o.connect(g);
      env(g, t, attack, peak, dur);
      o.start(t); o.stop(t + attack + dur + 0.05);
    }
    function hiss(t, dur, peak, type, f0, q, dest, f1, attack = 0.003) {
      const s = ctx.createBufferSource();
      s.buffer = noiseBuf;
      const f = ctx.createBiquadFilter();
      f.type = type; f.Q.value = q;
      f.frequency.setValueAtTime(f0, t);
      if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + attack + dur);
      const g = gain(0, dest);
      s.connect(f); f.connect(g);
      env(g, t, attack, peak, dur);
      s.start(t, Math.random() * 1.5); s.stop(t + attack + dur + 0.06);
    }

    /* score */
    function playStep(n, t) {
      const s = n % 16, bar = Math.floor(n / 16) % 4, root = ROOTS[bar];
      if (s === 0) {
        const len = S16 * 16;
        CHORDS[bar].forEach((iv, i) => [0, 8].forEach((det) => {
          const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = gain(0, musicBus);
          o.type = 'sawtooth'; o.frequency.value = midi(root + 24 + iv + (i === 2 ? 12 : 0)); o.detune.value = det;
          f.type = 'lowpass'; f.frequency.value = 700;
          o.connect(f); f.connect(g);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.028, t + 1.1);
          g.gain.setValueAtTime(0.028, t + len - 0.6);
          g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.4);
          o.start(t); o.stop(t + len + 0.5);
        }));
      }
      if (BASS[s]) {
        const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = gain(0, musicBus);
        o.type = 'sawtooth'; o.frequency.value = midi(root + (BASS[s] === 2 ? 12 : 0));
        f.type = 'lowpass'; f.Q.value = 8;
        f.frequency.setValueAtTime(260 + energy * 900, t);
        f.frequency.exponentialRampToValueAtTime(90, t + 0.2);
        o.connect(f); f.connect(g);
        env(g, t, 0.005, 0.22, 0.22);
        o.start(t); o.stop(t + 0.3);
      }
      if (s === 0 || s === 8 || (energy > 0.55 && (s === 6 || s === 11))) tone('sine', 150, 42, t, 0.3, 0.7, musicBus);
      if (energy > 0.35 && (s === 4 || s === 12)) hiss(t, 0.14, 0.16, 'bandpass', 1600, 0.9, musicBus);
      const hat = energy > 0.6 ? s % 2 === 1 : s % 4 === 2;
      if (hat) hiss(t, 0.035, s % 4 === 2 ? 0.09 : 0.05, 'highpass', 7500, 0.7, musicBus);
      ARP.forEach(([st, m]) => {
        if (st === s && (bar % 2 === 1 || energy > 0.45)) tone('triangle', midi(m), null, t, 0.32, 0.07, musicBus, 0.003);
      });
    }
    function schedule() {
      const ahead = ctx.currentTime + 0.15;
      while (nextT < ahead) { playStep(stepN, nextT); nextT += S16; stepN++; }
    }
    function startMusic() {
      if (timer || !live()) return;
      nextT = ctx.currentTime + 0.06;
      timer = setInterval(schedule, 30);
    }
    function stopMusic() { clearInterval(timer); timer = 0; }

    function fadeBus(bus, on, level) { bus.gain.setTargetAtTime(on ? level : 0, ctx.currentTime, 0.15); }

    async function wake() {
      if (!init()) return false;
      if (ctx.state !== 'running') { try { await ctx.resume(); } catch (err) { return false; } }
      if (pref.music) startMusic();
      return true;
    }

    return {
      supported: !!AC,
      pref,
      // A gesture may resume only an explicitly saved audio choice.
      unlock() { if (pref.sfx || pref.music) wake(); },
      async toggle(kind) {
        pref[kind] = !pref[kind];
        save();
        if (!(await wake())) return pref[kind];
        if (kind === 'sfx') fadeBus(sfxBus, pref.sfx, 1);
        else { fadeBus(musicBus, pref.music, 0.5); if (pref.music) startMusic(); else setTimeout(() => { if (!pref.music) stopMusic(); }, 600); }
        return pref[kind];
      },
      update(e) {
        energy = e;
        if (!live() || Math.abs(e - lastE) < 0.03) return;
        lastE = e;
        musicTone.frequency.setTargetAtTime(900 + e * 5200, ctx.currentTime, 0.5);
      },
      motor(n) {
        if (!live()) return;
        const t = ctx.currentTime, f = 28 + 230 * n;
        motor.m1.frequency.setTargetAtTime(f, t, 0.06);
        motor.m2.frequency.setTargetAtTime(f * 1.5, t, 0.06);
        motor.mf.frequency.setTargetAtTime(140 + 2600 * n, t, 0.06);
        motor.mg.gain.setTargetAtTime(n > 0.01 ? 0.03 + n * 0.11 : 0, t, 0.08);
      },
      servo(speed) {
        if (!live()) return;
        const s = Math.min(1, speed / 240), t = ctx.currentTime;
        servo.sg.gain.setTargetAtTime(s * 0.045, t, 0.05);
        servo.so.frequency.setTargetAtTime(160 + s * 360, t, 0.05);
        servo.sf.frequency.setTargetAtTime(500 + s * 900, t, 0.05);
      },
      shot() {
        if (!sfxOn()) return;
        const t = ctx.currentTime;
        hiss(t, 0.07, 0.32, 'bandpass', 1300 + Math.random() * 700, 0.9, sfxBus);
        tone('sine', 150, 45, t, 0.09, 0.42, sfxBus);
        tone('square', 2400, 900, t, 0.02, 0.035, sfxBus, 0.001);
      },
      tink() {
        if (!sfxOn()) return;
        const t = ctx.currentTime;
        if (t - lastTink < 0.035) return;
        lastTink = t;
        const f = 2800 + Math.random() * 1800;
        tone('sine', f, f * 0.98, t, 0.2, 0.045, sfxBus, 0.001);
        tone('sine', f * 2.76, null, t, 0.08, 0.018, sfxBus, 0.001);
      },
      step(k) {
        if (!sfxOn()) return;
        const t = ctx.currentTime;
        tone('sine', 95, 38, t, 0.16, 0.32 * k, sfxBus);
        hiss(t, 0.05, 0.1 * k, 'lowpass', 900, 0.7, sfxBus);
        tone('sawtooth', 380, 560, t + 0.01, 0.07, 0.02 * k, sfxBus);
      },
      whoosh(up, amt = 1) {
        if (!sfxOn()) return;
        hiss(ctx.currentTime, 0.55, 0.2 * amt, 'bandpass', up ? 260 : 3000, 1.3, sfxBus, up ? 3200 : 240, 0.22);
      },
      hydraulic() {
        if (!sfxOn()) return;
        const t = ctx.currentTime;
        hiss(t, 0.75, 0.1, 'highpass', 2600, 0.5, sfxBus, 1400, 0.05);
        tone('sine', 72, 40, t + 0.05, 0.26, 0.3, sfxBus);
      },
      ui() {
        if (!sfxOn()) return;
        tone('square', 1500, 1100, ctx.currentTime, 0.03, 0.022, sfxBus, 0.001);
      },
    };
  }
  const sfx = createAudio();

  /* ---------------- state ---------------- */
  const st = {
    gait: 'stand', e: POSES.stand.e, k: POSES.stand.k, amp: 0, lift: 0, speed: 0, turnV: 0, phase: 0,
    yaw: 0, pitch: 0, yawT: 0, pitchT: 0,
    rpm: 0, temp: 28, rounds: 0, barrelA: 0, fireUntil: 0, holdFire: false,
    explode: 0, explodeT: 0, live: false, clearance: 0,
  };
  let now = 0;

  function applyLegs(dt) {
    const g = GAITS[st.gait];
    const pose = st.gait === 'sit' ? POSES.sit : POSES.stand;
    const kk = 1 - Math.exp(-dt * 4);
    st.e += (pose.e - st.e) * kk;
    st.k += (pose.k - st.k) * kk;
    st.amp += (g.amp - st.amp) * kk;
    st.lift += (g.lift - st.lift) * kk;
    st.speed += (g.speed - st.speed) * kk;
    st.turnV += (g.turn - st.turnV) * kk;
    st.phase += st.speed * dt;
    robot.rotation.y += st.turnV * dt;

    let minFoot = Infinity;
    legs.forEach((L) => {
      const ph = st.phase + L.phase;
      const lift = Math.max(0, Math.cos(ph)) * st.lift;
      L.swing = Math.sin(ph) * st.amp;
      const wasLifted = L.lifted;
      L.lifted = lift > 0.03;
      if (wasLifted && !L.lifted) sfx.step(st.gait === 'sprint' ? 1 : 0.7);
      const e = st.e + lift, k = st.k - lift * 0.5;
      L.hip.rotation.y = -L.az + L.swing;
      L.femur.rotation.z = e;
      L.knee.rotation.z = k;
      L.claw.rotation.z = -(e + k);
      minFoot = Math.min(minFoot, L1 * Math.sin(e) + L2 * Math.sin(e + k) - CLAW);
    });
    robot.position.y = -minFoot + Math.abs(Math.sin(st.phase)) * 0.018 * (st.amp / 0.3);
    st.clearance = (robot.position.y - HUB_HALF) * MM_PER_UNIT;
  }

  function wrapDeg(a) { return ((a + 540) % 360) - 180; }

  function applyGimbal(dt) {
    const kk = 1 - Math.exp(-dt * 7);
    const y0 = st.yaw, p0 = st.pitch;
    st.yaw += wrapDeg(st.yawT - st.yaw) * kk;
    st.yaw = wrapDeg(st.yaw);
    st.pitch += (st.pitchT - st.pitch) * kk;
    yawG.rotation.y = st.yaw / DEG;
    pitchG.rotation.x = -st.pitch / DEG;
    if (dt > 0) sfx.servo((Math.abs(wrapDeg(st.yaw - y0)) + Math.abs(st.pitch - p0)) / dt);
  }

  function applyWeapon(dt) {
    const firing = st.holdFire || st.fireUntil > now;
    const rate = firing ? 2.4 : 1.1;
    st.rpm += ((firing ? MAX_RPM : 0) - st.rpm) * (1 - Math.exp(-dt * rate));
    if (st.rpm < 3) st.rpm = 0;
    st.barrelA += (st.rpm / 60) * TAU * dt * 0.11;
    barrels.rotation.z = st.barrelA;
    sfx.motor(st.rpm / MAX_RPM);

    const shooting = firing && st.rpm > 1500;
    if (shooting) {
      st.rounds += (st.rpm / 60) * dt;
      st.temp = Math.min(640, st.temp + 110 * dt);
      casingAcc += dt * 28;
      shotAcc += dt * Math.min(st.rpm / 60, 22);
      while (shotAcc >= 1) { sfx.shot(); shotAcc -= 1; }
      smokeAcc += dt * 16;
      while (smokeAcc >= 1) { puff(); smokeAcc -= 1; }
      while (casingAcc >= 1) { ejectCasing(); casingAcc -= 1; }
      const s = 0.6 + Math.random() * 0.7;
      flash.scale.set(s, s, 0.8 + Math.random() * 0.8);
      flash.rotation.z = Math.random() * TAU;
      flashLight.intensity = 2 + Math.random() * 3;
    } else {
      st.temp += (28 - st.temp) * (1 - Math.exp(-dt * 0.22));
    }
    flash.visible = shooting && !st.wire;
    mBarrel.emissiveIntensity = Math.max(0, Math.min(1.5, (st.temp - 70) / 300));
    return shooting;
  }

  function applyCasings(dt) {
    casings.forEach((c) => {
      if (c.life <= 0) return;
      c.life -= dt;
      c.v.y -= 9.8 * dt;
      c.m.position.addScaledVector(c.v, dt);
      c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; c.m.rotation.z += c.w.z * dt;
      if (c.m.position.y < 0.014) { if (c.v.y < -0.8) sfx.tink(); c.m.position.y = 0.014; c.v.y *= -0.32; c.v.x *= 0.6; c.v.z *= 0.6; c.w.multiplyScalar(0.6); }
      if (c.life <= 0) c.m.visible = false;
    });
  }

  function applyExplode(dt, shooting) {
    st.explodeT += (st.explode - st.explodeT) * (1 - Math.exp(-dt * 3.5));
    const ex = st.explodeT;
    parts.forEach((p) => p.m.position.copy(p.base).addScaledVector(p.dir, ex));
    groups.forEach((p) => p.m.position.copy(p.base).addScaledVector(p.dir, ex));
    if (shooting && !reduceMotion) { pitchG.position.z -= Math.random() * 0.03; robot.position.x = (Math.random() - 0.5) * 0.012; } else robot.position.x = 0;
  }

  /* ---------------- camera tweening ---------------- */
  let tween = null;
  const sphA = new THREE.Spherical(), sphB = new THREE.Spherical();
  function goView(name, dur = 0.95) {
    setPressed('[data-view]', (b) => b.dataset.view === name);
    setPressed('[data-thumb]', (b) => b.dataset.thumb === name);
    const to = new THREE.Vector3(...VIEWS[name]).sub(TARGET);
    sfx.whoosh(true, 0.4);
    if (reduceMotion) { camera.position.copy(TARGET).add(to); controls.update(); return; }
    sphA.setFromVector3(camera.position.clone().sub(TARGET));
    sphB.setFromVector3(to);
    let dTheta = sphB.theta - sphA.theta;
    dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
    tween = { r0: sphA.radius, r1: sphB.radius, p0: sphA.phi, p1: sphB.phi, t0: sphA.theta, dt: dTheta, t: 0, dur };
  }
  function applyTween(dt) {
    if (!tween) return false;
    tween.t = Math.min(1, tween.t + dt / tween.dur);
    const e = tween.t < 0.5 ? 4 * tween.t ** 3 : 1 - (-2 * tween.t + 2) ** 3 / 2;
    const s = new THREE.Spherical(
      tween.r0 + (tween.r1 - tween.r0) * e,
      tween.p0 + (tween.p1 - tween.p0) * e,
      tween.t0 + tween.dt * e,
    );
    camera.position.setFromSpherical(s).add(TARGET);
    camera.lookAt(TARGET);
    if (tween.t >= 1) tween = null;
    return true;
  }

  /* ---------------- HUD ---------------- */
  const ui = {
    state: $('#stateTxt'), fired: $('#firedTxt'), badge: $('#gaitBadge'), rpm: $('#rpmTxt'), temp: $('#tempTxt'),
    aim: $('#aimTxt'), clear: $('#clearTxt'), bpRpm: $('#bpRpm'), bpAim: $('#bpAim'), bpClear: $('#bpClear'),
    dial: $('#dialTxt'), dialHand: $('#dialHand'), dialEl: $('#dial'), bore: $('#boreTxt'), fireLbl: $('#fireLbl'),
    fireBtn: $('#fireBtn'), yawLine: $('#yawLine'), yawWedge: $('#yawWedge'), rotor: $('#rotor'),
  };
  const setText = (el, txt) => { txt = tr(txt); if (el.textContent !== txt) el.textContent = txt; };
  function setPressed(sel, test) { $$(sel).forEach((b) => b.setAttribute('aria-pressed', String(test(b)))); }

  // reticle ticks
  (() => {
    const g = $('#ticks');
    let d = '';
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU, long = i % 6 === 0;
      const r0 = long ? 448 : 460, r1 = 470;
      d += `M${(Math.sin(a) * r0).toFixed(1)} ${(-Math.cos(a) * r0).toFixed(1)}L${(Math.sin(a) * r1).toFixed(1)} ${(-Math.cos(a) * r1).toFixed(1)}`;
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + TAU / 16;
      d += `M${(Math.sin(a) * 330).toFixed(1)} ${(-Math.cos(a) * 330).toFixed(1)}L${(Math.sin(a) * 365).toFixed(1)} ${(-Math.cos(a) * 365).toFixed(1)}`;
    }
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    g.appendChild(p);
  })();

  // gait diagram + rotor nodes
  const NS = 'http://www.w3.org/2000/svg';
  const gaitNodes = legs.map(() => {
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('class', 'svg-ink');
    const foot = document.createElementNS(NS, 'circle');
    foot.setAttribute('r', '5');
    $('#gaitLegs').append(line, foot);
    return { line, foot };
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', (Math.cos(a) * 22).toFixed(2));
    c.setAttribute('cy', (Math.sin(a) * 22).toFixed(2));
    c.setAttribute('r', '7');
    c.setAttribute('class', 'svg-paper');
    const d = document.createElementNS(NS, 'circle');
    d.setAttribute('cx', (Math.cos(a) * 22).toFixed(2));
    d.setAttribute('cy', (Math.sin(a) * 22).toFixed(2));
    d.setAttribute('r', '2.4');
    d.setAttribute('fill', 'var(--ink)');
    ui.rotor.append(c, d);
  }

  function updateHud(shooting) {
    const g = GAITS[st.gait];
    setText(ui.state, shooting ? 'Firing' : g.label);
    setText(ui.badge, g.badge);
    setText(ui.fired, Math.floor(st.rounds).toLocaleString('en-US'));
    const rpm = `${Math.round(st.rpm).toLocaleString('en-US')} RPM`;
    setText(ui.rpm, rpm); setText(ui.bpRpm, rpm);
    const t = st.temp, tLabel = t < 60 ? 'Cold' : t < 220 ? 'Warm' : 'Hot';
    setText(ui.temp, `${Math.round(t)}°C ${tr(tLabel)}`);
    const aim = `${Math.round(st.yaw)}° / ${Math.round(st.pitch)}°`;
    setText(ui.aim, aim); setText(ui.bpAim, aim); setText(ui.dial, aim);
    const clear = `${Math.round(st.clearance)} mm`;
    setText(ui.clear, clear); setText(ui.bpClear, clear);
    setText(ui.fireLbl, shooting ? 'Firing…' : 'Fire gatling');
    ui.fireBtn.classList.toggle('is-firing', shooting && !reduceMotion);
    ui.dialHand.setAttribute('transform', `rotate(${st.yaw.toFixed(1)})`);
    ui.dialEl.setAttribute('aria-valuenow', String(Math.round(st.yaw)));

    const heading = Math.round(((((robot.rotation.y * DEG + st.yaw) % 360) + 360) % 360));
    setText(ui.bore, `${String(heading).padStart(3, '0')}° N · ${tr('Turret bore axis')}`);

    // top-down gait diagram in the body frame; forward (+z) points up
    legs.forEach((L, i) => {
      const a = L.az - L.swing;
      const r = 26 + 18 * Math.cos(st.e - 0.8);
      const x = Math.cos(a) * r, y = -Math.sin(a) * r;
      const n = gaitNodes[i];
      n.line.setAttribute('x1', (Math.cos(a) * 10).toFixed(1)); n.line.setAttribute('y1', (-Math.sin(a) * 10).toFixed(1));
      n.line.setAttribute('x2', x.toFixed(1)); n.line.setAttribute('y2', y.toFixed(1));
      n.foot.setAttribute('cx', x.toFixed(1)); n.foot.setAttribute('cy', y.toFixed(1));
      n.foot.setAttribute('fill', L.lifted ? 'var(--card)' : 'var(--accent)');
      n.foot.setAttribute('stroke', L.lifted ? 'var(--ring)' : 'none');
    });
    const ya = st.yaw / DEG;
    ui.yawLine.setAttribute('x2', (Math.sin(ya) * 46).toFixed(1));
    ui.yawLine.setAttribute('y2', (-Math.cos(ya) * 46).toFixed(1));
    const w = 0.22;
    const p = (ang) => `${(Math.sin(ang) * 48).toFixed(1)} ${(-Math.cos(ang) * 48).toFixed(1)}`;
    ui.yawWedge.setAttribute('d', `M0 0L${p(ya - w)}A48 48 0 0 1 ${p(ya + w)}Z`);
    ui.rotor.setAttribute('transform', `rotate(${((st.barrelA * DEG) % 360).toFixed(1)})`);
  }

  /* ---------------- thumbnails ---------------- */
  function captureThumbs() {
    const saved = camera.position.clone();
    const c = document.createElement('canvas');
    c.width = c.height = 168;
    const g = c.getContext('2d');
    ['side', 'front', 'top', 'rear'].forEach((v) => {
      camera.position.set(...VIEWS[v]);
      camera.lookAt(TARGET);
      renderer.render(scene, camera);
      const src = renderer.domElement;
      const s = Math.min(src.width, src.height) * 0.86;
      g.clearRect(0, 0, 168, 168);
      g.drawImage(src, (src.width - s) / 2, (src.height - s) / 2 - s * 0.03, s, s, 0, 0, 168, 168);
      $(`[data-thumb="${v}"] img`).src = c.toDataURL('image/png');
    });
    camera.position.copy(saved);
    camera.lookAt(TARGET);
  }

  /* ---------------- controls wiring ---------------- */
  $$('[data-view]').forEach((b) => b.addEventListener('click', () => goView(b.dataset.view)));
  $$('[data-thumb]').forEach((b) => b.addEventListener('click', () => goView(b.dataset.thumb)));
  controls.addEventListener('start', () => {
    tween = null;
    setPressed('[data-view]', () => false);
    setPressed('[data-thumb]', () => false);
  });

  const orbitBtn = $('#orbitBtn');
  orbitBtn.setAttribute('aria-pressed', String(controls.autoRotate));
  orbitBtn.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    orbitBtn.setAttribute('aria-pressed', String(controls.autoRotate));
  });

  const liveBtn = $('#liveBtn');
  function setLive(on) {
    st.live = on;
    liveBtn.setAttribute('aria-pressed', String(on));
    stage.classList.toggle('live', on);
    controls.enableRotate = !on;
    if (on && controls.autoRotate) orbitBtn.click();
  }
  liveBtn.addEventListener('click', () => setLive(!st.live));
  stage.addEventListener('pointermove', (e) => {
    if (!st.live) return;
    const r = stage.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    // aim relative to the camera so the head turns toward the pointer on screen
    const camYaw = Math.atan2(camera.position.x - TARGET.x, camera.position.z - TARGET.z) * DEG;
    st.yawT = wrapDeg(camYaw - robot.rotation.y * DEG + nx * 75);
    st.pitchT = Math.max(-20, Math.min(45, -ny * 45 + 8));
  });
  stage.addEventListener('pointerdown', () => { if (st.live) st.fireUntil = now + 0.9; });

  $$('[data-gait]').forEach((b) => b.addEventListener('click', () => {
    if ((b.dataset.gait === 'sit') !== (st.gait === 'sit')) sfx.hydraulic();
    st.gait = b.dataset.gait;
    setPressed('[data-gait]', (x) => x.dataset.gait === st.gait);
  }));

  const fireBtn = ui.fireBtn;
  fireBtn.addEventListener('pointerdown', (e) => {
    fireBtn.setPointerCapture(e.pointerId);
    st.holdFire = true;
    st.fireUntil = now + 1.2;
  });
  const release = () => { st.holdFire = false; };
  fireBtn.addEventListener('pointerup', release);
  fireBtn.addEventListener('pointercancel', release);
  fireBtn.addEventListener('click', (e) => { if (e.detail === 0) st.fireUntil = now + 2.4; });

  $('#wireBtn').addEventListener('click', (e) => {
    st.wire = !st.wire;
    WIRE_MATS.forEach((m) => { m.wireframe = st.wire; });
    ground.visible = !st.wire;
    e.currentTarget.setAttribute('aria-pressed', String(st.wire));
  });
  $('#explodeBtn').addEventListener('click', (e) => {
    st.explode = st.explode ? 0 : 1;
    sfx.whoosh(!!st.explode);
    e.currentTarget.setAttribute('aria-pressed', String(!!st.explode));
  });
  $('#resetBtn').addEventListener('click', () => {
    Object.assign(st, { gait: 'stand', yawT: 0, pitchT: 0, explode: 0, rounds: 0, fireUntil: 0, holdFire: false });
    robot.rotation.y = 0;
    setPressed('[data-gait]', (x) => x.dataset.gait === 'stand');
    $('#explodeBtn').setAttribute('aria-pressed', 'false');
    if (st.wire) $('#wireBtn').click();
    if (st.live) setLive(false);
    goView('studio');
  });

  // head dial: drag to set yaw, arrows for fine yaw / pitch
  const dial = ui.dialEl;
  function dialAim(e) {
    const r = dial.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    st.yawT = Math.atan2(dx, -dy) * DEG;
  }
  dial.addEventListener('pointerdown', (e) => { dial.setPointerCapture(e.pointerId); dialAim(e); });
  dial.addEventListener('pointermove', (e) => { if (dial.hasPointerCapture(e.pointerId)) dialAim(e); });
  dial.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 30 : 10;
    const map = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] };
    if (!map[e.key]) return;
    e.preventDefault();
    st.yawT = wrapDeg(st.yawT + map[e.key][0]);
    st.pitchT = Math.max(-20, Math.min(45, st.pitchT + map[e.key][1]));
  });

  // Audio remains muted until explicitly enabled; restore only validated preferences.
  [['sfx', '#sfxBtn'], ['music', '#musicBtn']].forEach(([kind, sel]) => {
    const b = $(sel);
    if (!sfx.supported) { b.disabled = true; b.title = tr('Audio is not supported in this browser'); b.setAttribute('aria-pressed', 'false'); return; }
    b.setAttribute('aria-pressed', String(sfx.pref[kind]));
    b.addEventListener('click', async (e) => {
      e.stopPropagation();
      b.setAttribute('aria-pressed', String(await sfx.toggle(kind)));
    });
  });
  const unlock = () => { sfx.unlock(); root.removeEventListener('pointerdown', unlock, true); root.removeEventListener('keydown', unlock, true); };
  root.addEventListener('pointerdown', unlock, true);
  root.addEventListener('keydown', unlock, true);
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && b !== fireBtn) sfx.ui();
  });

  /* ---------------- loop ---------------- */
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the unit in frame on narrow stages and prominent on the wide stage.
    camera.fov = w / h < 1 ? 40 + (1 - w / h) * 16 : w / h >= 1.6 ? 32 : 40;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  function step(dt) {
    applyLegs(dt);
    applyGimbal(dt);
    const shooting = applyWeapon(dt);
    applyExplode(dt, shooting);
    applyCasings(dt);
    applySmoke(dt);
    return shooting;
  }

  step(1 / 60);
  captureThumbs();
  root.dataset.ready = 'true';

  // power-on: the unit rises from its crouch while the camera sweeps in from wide
  if (!reduceMotion) {
    st.gait = 'sit'; st.e = POSES.sit.e; st.k = POSES.sit.k;
    st.pitch = st.pitchT = -18;
    setPressed('[data-gait]', (x) => x.dataset.gait === 'sit');
    camera.position.set(9, 5.2, 11);
    goView('studio', 2.6);
    setTimeout(() => {
      if (st.gait !== 'sit') return;
      st.gait = 'stand'; st.pitchT = 0;
      setPressed('[data-gait]', (x) => x.dataset.gait === 'stand');
    }, 1100);
  }

  const heatEl = $('#heat');
  let last = performance.now(), raf = 0, inView = true;
  let sampleStart = last, sampleFrames = 0, performanceChecked = false;
  function resume() {
    cancelAnimationFrame(raf);
    st.holdFire = false; st.fireUntil = 0;
    if (!document.hidden && inView && !contextLost) {
      last = performance.now(); sampleStart = last; sampleFrames = 0; raf = requestAnimationFrame(frame);
    }
  }
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('blur', release);
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; resume(); }).observe(stage);
  function frame(t) {
    if (document.hidden || !inView || contextLost) return;
    sampleFrames++;
    if (!performanceChecked && t - sampleStart > 5000) {
      performanceChecked = true;
      if (sampleFrames / ((t - sampleStart) / 1000) < 24) {
        renderer.setPixelRatio(1); renderer.shadowMap.enabled = false; resize();
        const notice = root.querySelector('.performance-note');
        notice.hidden = false;
        notice.textContent = tr('Low frame rate detected. Render quality was reduced; all controls remain available.');
      }
    }
    const dt = Math.max(0, Math.min(0.05, (t - last) / 1000));
    last = t;
    now += dt;
    const shooting = step(dt);
    if (!applyTween(dt)) controls.update();
    // recoil shake while the cannon is live
    const shake = shooting && !reduceMotion ? 0.035 * (st.rpm / MAX_RPM) : 0;
    if (shake) {
      const saved = camera.position.clone();
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      renderer.render(scene, camera);
      camera.position.copy(saved);
    } else {
      renderer.render(scene, camera);
    }
    heatEl.style.opacity = shooting ? (0.35 + Math.random() * 0.25 + Math.min(0.3, (st.temp - 60) / 900)).toFixed(2) : '0';
    updateHud(shooting);
    sfx.update(shooting ? 1 : st.gait === 'sprint' ? 0.75 : st.gait === 'walk' || st.gait === 'turn' ? 0.5 : 0.28);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}
