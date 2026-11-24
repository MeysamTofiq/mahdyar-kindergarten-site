import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const pastel = {
  peach: 0xf29d84, pink: 0xe9829f, lilac: 0x9578d1, mint: 0x7fc39d,
  yellow: 0xf0c356, cream: 0xffe9c7, blue: 0x88b2df, brown: 0x72524b,
};

function softMaterial(color, options = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, metalness: 0, clearcoat: 0.18, clearcoatRoughness: 0.42, sheen: 0.3, sheenRoughness: 0.65, envMapIntensity: 0.55, ...options });
}

function makeBear(scene) {
  const bear = new THREE.Group();
  const fur = softMaterial(pastel.peach);
  const cream = softMaterial(0xffe2c5);
  const dark = softMaterial(0x493b43, { roughness: 0.68, sheen: 0.08 });
  const nose = softMaterial(0x79545d);
  const ball = (parent, material, scale, position, segments = 24) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, segments, segments), material);
    mesh.scale.set(...scale); mesh.position.set(...position); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  ball(bear, fur, [0.72, 0.82, 0.58], [0, -0.3, 0]);
  ball(bear, fur, [0.69, 0.62, 0.55], [0, 0.56, 0.05]);
  ball(bear, fur, [0.24, 0.25, 0.22], [-0.48, 1.02, 0.06]);
  ball(bear, fur, [0.24, 0.25, 0.22], [0.48, 1.02, 0.06]);
  ball(bear, cream, [0.14, 0.15, 0.1], [-0.48, 1.02, 0.23]);
  ball(bear, cream, [0.14, 0.15, 0.1], [0.48, 1.02, 0.23]);
  ball(bear, fur, [0.29, 0.38, 0.31], [-0.76, -0.16, 0]);
  ball(bear, fur, [0.29, 0.38, 0.31], [0.76, -0.16, 0]);
  ball(bear, fur, [0.29, 0.22, 0.37], [-0.38, -0.98, 0.05]);
  ball(bear, fur, [0.29, 0.22, 0.37], [0.38, -0.98, 0.05]);
  ball(bear, cream, [0.37, 0.28, 0.14], [0, 0.34, 0.49]);
  ball(bear, dark, [0.07, 0.09, 0.055], [-0.23, 0.63, 0.53], 16);
  ball(bear, dark, [0.07, 0.09, 0.055], [0.23, 0.63, 0.53], 16);
  ball(bear, nose, [0.09, 0.068, 0.06], [0, 0.37, 0.64], 16);
  const muzzle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 8, 20, Math.PI), dark);
  muzzle.position.set(0, 0.29, 0.63); muzzle.rotation.z = Math.PI; bear.add(muzzle);
  const bib = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.31, 0.1, 5, 0.13), softMaterial(pastel.lilac));
  bib.position.set(0, -0.23, 0.56); bib.rotation.x = -0.12; bib.castShadow = true; bear.add(bib);
  // Keep the mascot low at the edge of the tabletop, away from the photographed face.
  bear.position.set(-2.15, -1.5, 0.15); bear.scale.setScalar(0.5); bear.userData.bob = 0.38;
  scene.add(bear); return bear;
}

function makeStar() {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.22 : 0.48, a = Math.PI / 2 + i * Math.PI / 5;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (!i) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.08, bevelThickness: 0.07, curveSegments: 8 });
  geometry.center(); return geometry;
}

function makeHeart() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.42); shape.bezierCurveTo(-0.82, 0.08, -0.54, 0.82, 0, 0.42);
  shape.bezierCurveTo(0.54, 0.82, 0.82, 0.08, 0, -0.42);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.08, bevelThickness: 0.06 });
  geometry.center(); return geometry;
}

function makeCloud() {
  const group = new THREE.Group(), cloud = softMaterial(0xfffbf2);
  const addBall = (x, y, sx, sy) => { const p = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 16), cloud); p.position.set(x, y, 0); p.scale.set(sx, sy, 0.25); p.castShadow = true; group.add(p); };
  addBall(-0.42, -0.02, 0.38, 0.3); addBall(-0.08, 0.13, 0.42, 0.42); addBall(0.32, 0.04, 0.37, 0.31); addBall(0, -0.12, 0.67, 0.25);
  const eyeMat = softMaterial(0x6e6478);
  for (const x of [-0.19, 0.18]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), eyeMat); eye.position.set(x, -0.01, 0.28); group.add(eye); }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.018, 8, 24, Math.PI), softMaterial(0xe59491));
  smile.rotation.z = Math.PI; smile.position.set(0, -0.16, 0.28); group.add(smile); return group;
}

function makePlant() {
  const group = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.39, 0.48, 32, 1), softMaterial(pastel.pink));
  pot.position.y = -0.47; pot.castShadow = true; group.add(pot);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.045, 10, 32), softMaterial(0xf7c6bd)); rim.position.y = -0.22; group.add(rim);
  const cactusMat = softMaterial(0x77a977);
  const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.76, 5, 16), cactusMat); stem.position.y = 0.33; stem.castShadow = true; group.add(stem);
  const arm1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.4, 5, 14), cactusMat); arm1.position.set(-0.24, 0.38, 0); arm1.rotation.z = Math.PI / 2; group.add(arm1);
  const arm2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.34, 5, 14), cactusMat); arm2.position.set(0.24, 0.55, 0); arm2.rotation.z = -Math.PI / 2; group.add(arm2);
  return group;
}

function createToyScene() {
  const scene = new THREE.Scene();
  const objects = [];
  const makePhysical = softMaterial;
  const box = (x, y, z, color, letter, rot = 0) => {
    const group = new THREE.Group();
    const cube = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.78, 0.68, 4, 0.13), makePhysical(color));
    cube.castShadow = true; cube.receiveShadow = true; group.add(cube);
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 128;
    const context = canvas.getContext('2d'); context.fillStyle = '#fff8ec'; context.font = 'bold 76px sans-serif'; context.textAlign = 'center'; context.textBaseline = 'middle'; context.fillText(letter, 64, 68);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.43), new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
    mark.position.z = 0.35; group.add(mark); group.position.set(x, y, z); group.rotation.z = rot; scene.add(group); objects.push({ group, base: y, spin: 0.12 });
  };
  const star = new THREE.Mesh(makeStar(), makePhysical(pastel.yellow)); star.position.set(-3.05, -1.25, 0.15); star.scale.setScalar(0.48); star.rotation.z = -0.18; star.castShadow = true; scene.add(star); objects.push({ group: star, base: -1.25, spin: 0.19 });
  const heart = new THREE.Mesh(makeHeart(), makePhysical(pastel.pink)); heart.position.set(-3.2, -1.72, 0.1); heart.scale.setScalar(0.43); heart.rotation.z = 0.2; heart.castShadow = true; scene.add(heart); objects.push({ group: heart, base: -1.72, spin: -0.12 });
  const cloud = makeCloud(); cloud.position.set(-2.6, -1.65, 0.1); cloud.scale.setScalar(0.48); scene.add(cloud); objects.push({ group: cloud, base: -1.65, spin: 0.08 });
  const plant = makePlant(); plant.position.set(-3.62, -1.48, 0); plant.scale.setScalar(0.45); scene.add(plant); objects.push({ group: plant, base: -1.48, spin: -0.08 });
  const balloon = new THREE.Group();
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 28, 22), makePhysical(pastel.lilac)); orb.scale.set(0.83, 1.06, 0.8); orb.castShadow = true; balloon.add(orb);
  const knot = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.15, 5), makePhysical(pastel.lilac)); knot.position.y = -0.39; knot.rotation.z = Math.PI; balloon.add(knot);
  const string = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.8, 6), makePhysical(0xb7a1a0)); string.position.y = -0.78; balloon.add(string);
  balloon.position.set(-3.7, -0.68, -0.1); scene.add(balloon); objects.push({ group: balloon, base: -0.68, spin: 0.22 });
  box(-2.05, -1.66, 0.42, pastel.mint, 'م', 0.06);
  box(-1.28, -1.72, 0.38, pastel.peach, 'ه', -0.1);
  const bear = makeBear(scene); objects.push({ group: bear, base: bear.position.y, spin: 0.07 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.85, 48), softMaterial(0xfbf0df, { roughness: 0.9 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(-2.45, -1.88, -0.3); floor.scale.set(1.18, 0.3, 1); floor.receiveShadow = true; scene.add(floor);
  scene.add(new THREE.HemisphereLight(0xfff6ec, 0xb79aa8, 1.3));
  const key = new THREE.DirectionalLight(0xffe8d2, 2.4); key.position.set(-3, 5, 6); key.castShadow = true; key.shadow.mapSize.set(768, 768); key.shadow.camera.left = -5; key.shadow.camera.right = 5; key.shadow.camera.top = 5; key.shadow.camera.bottom = -4; key.shadow.bias = -0.001; key.shadow.radius = 5; scene.add(key);
  const fill = new THREE.DirectionalLight(0xcfdcff, 1); fill.position.set(4, 2, 3); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffc9b3, 0.85); rim.position.set(0, 1, -4); scene.add(rim);
  return { scene, objects };
}

function initHero() {
  const canvas = document.querySelector('#hero-canvas');
  const stage = canvas?.parentElement;
  if (!canvas || !stage || !('WebGLRenderingContext' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  let renderer, env, sceneData;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: innerWidth > 700, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = innerWidth > 700; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    sceneData = createToyScene();
    const pmrem = new THREE.PMREMGenerator(renderer); const room = new RoomEnvironment(); env = pmrem.fromScene(room, 0.04); sceneData.scene.environment = env.texture; sceneData.scene.environmentIntensity = 0.6; room.dispose(); pmrem.dispose();
  } catch (error) { canvas.hidden = true; console.warn('نمای سه‌بعدی در این مرورگر در دسترس نیست.', error); return null; }
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const centerX = innerWidth <= 860 ? -1.2 : 0.8;
  camera.position.set(centerX, 0.05, 10.7); camera.lookAt(centerX, -0.08, 0);
  const pointer = new THREE.Vector2(0, 0), target = new THREE.Vector2(0, 0);
  let visible = false, frame = 0, width = 0, height = 0, reduced = false;
  const resize = () => { const rect = stage.getBoundingClientRect(); if (!rect.width || !rect.height) return; width = rect.width; height = rect.height; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) { resize(); draw(); } }, { threshold: 0.04 }); observer.observe(stage);
  const pageObserver = new MutationObserver(() => { const active = document.querySelector('#home')?.classList.contains('active'); visible = visible && active; if (active && stage.getBoundingClientRect().bottom > 0) { visible = true; draw(); } });
  pageObserver.observe(document.querySelector('#home'), { attributes: true, attributeFilter: ['class'] });
  const onResize = () => { resize(); if (visible) draw(); }; addEventListener('resize', onResize, { passive: true });
  stage.addEventListener('pointermove', (event) => { const rect = stage.getBoundingClientRect(); target.set(((event.clientX - rect.left) / rect.width - 0.5) * 0.8, ((event.clientY - rect.top) / rect.height - 0.5) * 0.42); }, { passive: true });
  stage.addEventListener('pointerleave', () => target.set(0, 0), { passive: true });
  const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
  stage.addEventListener('click', (event) => {
    if (!visible) return;
    const rect = canvas.getBoundingClientRect(); ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(sceneData.scene.children, true);
    if (hits.length) { const root = hits[0].object; let p = root; while (p.parent && p.parent !== sceneData.scene) p = p.parent; p.userData.bounce = 1; }
  });
  const clock = new THREE.Clock();
  function draw() {
    if (!visible || reduced || !renderer) return;
    cancelAnimationFrame(frame);
    const time = clock.getElapsedTime(); target.lerp(pointer, 0.065); camera.position.x = centerX + target.x; camera.position.y = 0.05 - target.y; camera.lookAt(centerX, -0.08, 0);
    for (const item of sceneData.objects) {
      const obj = item.group; obj.position.y = item.base + Math.sin(time * 0.82 + item.base * 3) * 0.065;
      obj.rotation.y += item.spin * 0.006; obj.rotation.z += Math.sin(time * 0.62 + item.base) * 0.0007;
      if (obj.userData.bounce > 0) { const progress = obj.userData.bounce; obj.position.y += Math.sin((1 - progress) * Math.PI) * 0.55; obj.rotation.y += 0.035; obj.userData.bounce = Math.max(0, progress - 0.035); }
    }
    renderer.render(sceneData.scene, camera); frame = requestAnimationFrame(draw);
  }
  draw();
  addEventListener('pagehide', () => { observer.disconnect(); pageObserver.disconnect(); removeEventListener('resize', onResize); cancelAnimationFrame(frame); sceneData.scene.traverse((object) => { object.geometry?.dispose?.(); if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach((material) => { material.map?.dispose?.(); material.dispose?.(); }); }); env?.dispose(); renderer.dispose(); }, { once: true });
  return { renderer, canvas, draw };
}

function initIconModels() {
  const nodes = [...document.querySelectorAll('.benefit-icon')];
  if (!nodes.length || matchMedia('(prefers-reduced-motion: reduce)').matches || !('WebGLRenderingContext' in window)) return;
  // Six small toy-like models share one transparent canvas and one WebGL context.
  const canvas = document.createElement('canvas'); canvas.className = 'icon-model-canvas'; canvas.setAttribute('aria-hidden', 'true'); document.body.append(canvas);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: innerWidth > 700, powerPreference: 'low-power' }); }
  catch { canvas.remove(); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth > 860 ? 1.5 : 1.25)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xfff6ec, 0xb09aa8, 1.65));
  const light = new THREE.DirectionalLight(0xfff1df, 2.5); light.position.set(-2, 3, 5); scene.add(light);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 10); camera.position.z = 2.25;
  const palette = [pastel.lilac, pastel.pink, pastel.yellow, pastel.mint, pastel.blue, pastel.peach];
  const models = nodes.map((node, index) => {
    let geometry;
    if (index === 0) geometry = makeStar();
    else if (index === 1) geometry = makeHeart();
    else if (index === 2) geometry = new THREE.SphereGeometry(0.47, 28, 24);
    else if (index === 3) {
      const shield = new THREE.Shape();
      shield.moveTo(-0.38, 0.4); shield.quadraticCurveTo(0, 0.54, 0.38, 0.4);
      shield.lineTo(0.35, -0.04); shield.quadraticCurveTo(0.3, -0.31, 0, -0.5);
      shield.quadraticCurveTo(-0.3, -0.31, -0.35, -0.04); shield.closePath();
      geometry = new THREE.ExtrudeGeometry(shield, { depth: 0.14, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.06, bevelThickness: 0.06, steps: 1 }); geometry.center();
    }
    else if (index === 4) geometry = new THREE.SphereGeometry(0.2, 22, 20);
    else geometry = new RoundedBoxGeometry(0.66, 0.65, 0.3, 5, 0.12);
    const group = new THREE.Group(); const mesh = new THREE.Mesh(geometry, softMaterial(palette[index])); mesh.castShadow = true; group.add(mesh);
    if (index === 2) {
      mesh.scale.setScalar(0.82); mesh.position.y = 0.13;
      const base = new THREE.Mesh(new RoundedBoxGeometry(0.29, 0.23, 0.25, 3, 0.05), softMaterial(pastel.lilac)); base.position.y = -0.33; group.add(base);
      for (const y of [-0.29, -0.38]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.023, 8, 20), softMaterial(0xc7b4e1)); ring.rotation.x = Math.PI / 2; ring.position.y = y; group.add(ring); }
    }
    if (index === 3) {
      const points = [new THREE.Vector3(-0.18, 0, 0.17), new THREE.Vector3(-0.05, -0.13, 0.17), new THREE.Vector3(0.2, 0.15, 0.17)];
      const path = new THREE.CurvePath(); path.add(new THREE.LineCurve3(points[0], points[1])); path.add(new THREE.LineCurve3(points[1], points[2]));
      const check = new THREE.Mesh(new THREE.TubeGeometry(path, 12, 0.04, 8, false), softMaterial(0xfffaf1)); group.add(check);
    }
    if (index === 4) {
      mesh.position.set(0, 0.19, 0.2);
      for (const [x, y, scale, color, z] of [[-0.33, 0.07, 0.75, pastel.lilac, 0], [0.33, 0.07, 0.75, pastel.peach, 0], [0, 0, 1, pastel.blue, 0.2]]) {
        const material = softMaterial(color);
        if (x) { const head = new THREE.Mesh(new THREE.SphereGeometry(0.2 * scale, 18, 14), material); head.position.set(x, y + 0.19, z); group.add(head); }
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2 * scale, 0.12 * scale, 5, 18), material); body.position.set(x, y - 0.23, z); group.add(body);
      }
    }
    if (index === 5) for (let bar = 0; bar < 3; bar++) { const column = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.26 + bar * 0.11, 0.12, 3, 0.035), softMaterial([pastel.mint, pastel.pink, pastel.lilac][bar])); column.position.set((bar - 1) * 0.2, -0.25 + bar * 0.055, 0.21); group.add(column); }
    scene.add(group); group.visible = false; return { node, group, index };
  });
  document.body.classList.add('has-icon-models');
  let active = false, looping = false, frame = 0;
  const isHome = () => document.querySelector('#home')?.classList.contains('active');
  const update = () => {
    looping = true;
    if (!active || !canvas.isConnected) { looping = false; return; }
    const visible = models.filter((model) => { const r = model.node.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    if (!visible.length) { canvas.style.opacity = '0'; frame = requestAnimationFrame(update); return; }
    canvas.style.opacity = '1';
    const dpr = Math.min(devicePixelRatio || 1, innerWidth > 860 ? 1.5 : 1.25); const w = Math.max(1, Math.round(innerWidth * dpr)), h = Math.max(1, Math.round(innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { renderer.setSize(innerWidth, innerHeight, false); renderer.setPixelRatio(dpr); }
    renderer.setScissorTest(false); renderer.clear(); renderer.setScissorTest(true);
    for (const { node, group, index } of visible) {
      const r = node.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; const size = Math.min(r.width, r.height) * 1.08;
      const left = Math.floor(x - size / 2), bottom = Math.floor(innerHeight - y - size / 2), edge = Math.max(1, Math.floor(size));
      renderer.setViewport(left, bottom, edge, edge); renderer.setScissor(left, bottom, edge, edge); camera.aspect = 1; camera.updateProjectionMatrix();
      group.rotation.y = Math.sin(performance.now() * 0.00045 + index) * 0.18; group.rotation.x = Math.cos(performance.now() * 0.0004 + index) * 0.09;
      group.visible = true; renderer.render(scene, camera); group.visible = false;
    }
    renderer.setScissorTest(false); frame = requestAnimationFrame(update);
  };
  const start = () => { if (!looping) update(); };
  const stop = () => { looping = false; cancelAnimationFrame(frame); canvas.style.opacity = '0'; };
  const inView = new Set();
  const sync = () => { active = inView.size > 0 && isHome() && !document.hidden; if (active) start(); else stop(); };
  const obs = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) inView.add(entry.target); else inView.delete(entry.target); }); sync(); }, { threshold: 0.01 });
  nodes.forEach((node) => obs.observe(node));
  const pageObs = new MutationObserver(sync); pageObs.observe(document.querySelector('#home'), { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', sync);
  addEventListener('resize', () => { if (active) start(); }, { passive: true });
  addEventListener('pagehide', () => { cancelAnimationFrame(frame); obs.disconnect(); pageObs.disconnect(); document.removeEventListener('visibilitychange', sync); document.body.classList.remove('has-icon-models'); scene.traverse((object) => { object.geometry?.dispose?.(); if (object.material) object.material.dispose?.(); }); renderer.dispose(); canvas.remove(); }, { once: true });
}

function initParallaxPhone() {
  const phone = document.querySelector('.phone-mock');
  if (!phone || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let scheduled = false, threePhone = null;
  const update = () => {
    scheduled = false; const rect = phone.getBoundingClientRect(); const progress = (innerHeight - rect.top) / (innerHeight + rect.height);
    const tilt = Math.max(-1, Math.min(1, (progress - 0.5) * 2));
    phone.style.setProperty('--phone-rotate', `${-5 + tilt * 10}deg`);
    phone.style.setProperty('--phone-y', `${Math.sin(progress * Math.PI) * -12}px`);
    if (threePhone) {
      threePhone.group.rotation.y = -0.45 + tilt * 0.9;
      threePhone.group.rotation.x = 0.04 + Math.abs(tilt) * 0.08;
      const screen = Math.min(3, Math.floor(Math.max(0, Math.min(0.999, progress)) * 4));
      if (screen !== threePhone.screen) { threePhone.screen = screen; threePhone.paint(screen); threePhone.texture.needsUpdate = true; }
      threePhone.draw();
    }
  };
  const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule, { passive: true }); update();
  const start3D = () => {
    const canvas = document.createElement('canvas'); canvas.className = 'phone-render-canvas'; canvas.setAttribute('aria-hidden', 'true');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: innerWidth > 700, powerPreference: 'low-power' }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xfff8f2, 0x777087, 2));
    const key = new THREE.DirectionalLight(0xffecd9, 3.2); key.position.set(-3, 4, 6); scene.add(key);
    const fill = new THREE.DirectionalLight(0xd7dafa, 1.7); fill.position.set(3, 0, 4); scene.add(fill);
    const phoneGroup = new THREE.Group(); scene.add(phoneGroup);
    const shell = new THREE.Mesh(new RoundedBoxGeometry(2.55, 4.72, 0.24, 7, 0.22), softMaterial(0x50475b, { roughness: 0.35, clearcoat: 0.3 })); shell.castShadow = true; phoneGroup.add(shell);
    const screenCanvas = document.createElement('canvas'); screenCanvas.width = 512; screenCanvas.height = 1024;
    const ctx = screenCanvas.getContext('2d');
    const texture = new THREE.CanvasTexture(screenCanvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const screenMaterial = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.27, 4.3), screenMaterial); screenPlane.position.set(0, 0, 0.135); phoneGroup.add(screenPlane);
    const island = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.15, 0.018, 5, 0.07), new THREE.MeshBasicMaterial({ color: 0x282530 })); island.position.set(0, 2.02, 0.151); phoneGroup.add(island);
    const cam = new THREE.PerspectiveCamera(34, 0.58, 0.1, 20); cam.position.set(0, 0, 8.2); cam.lookAt(0, 0, 0);
    const colors = ['#eee7f8', '#fae9e2', '#e9f2e9', '#f8f0d5'];
    const paint = (screen) => {
      ctx.fillStyle = '#fffaf5'; ctx.fillRect(0, 0, 512, 1024);
      ctx.fillStyle = '#5b5366'; ctx.font = 'bold 24px Vazirmatn, sans-serif'; ctx.textAlign = 'right'; ctx.fillText('۹:۴۱', 470, 45); ctx.textAlign = 'left'; ctx.fillText('●●●', 34, 45);
      ctx.fillStyle = colors[screen]; ctx.beginPath(); ctx.roundRect(30, 90, 452, 160, 28); ctx.fill();
      ctx.fillStyle = '#51485f'; ctx.font = 'bold 35px Vazirmatn, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(['سلام مدیر عزیز ☀', 'کودکان مهد', 'خلاصه‌ی مالی', 'تیم مهد'][screen], 446, 150);
      ctx.font = '24px Vazirmatn, sans-serif'; ctx.fillStyle = '#8b8193'; ctx.fillText(['امروز در مهد چه خبر است؟', '۴۸ کودک · ۶ کلاس', 'گزارش این ماه', '۱۲ همکار همراه'][screen], 446, 202);
      if (screen === 0) {
        for (let i = 0; i < 4; i++) { const x = 30 + (i % 2) * 232, y = 280 + Math.floor(i / 2) * 130; ctx.fillStyle = ['#f0eafa', '#fae8e1', '#e8f2e9', '#faf0d4'][i]; ctx.beginPath(); ctx.roundRect(x, y, 218, 108, 22); ctx.fill(); ctx.fillStyle = '#81778a'; ctx.font = '22px Vazirmatn, sans-serif'; ctx.textAlign = 'right'; ctx.fillText(['کودکان', 'کلاس‌ها', 'پرسنل', 'درآمد ماه'][i], x + 198, y + 38); ctx.fillStyle = '#50485b'; ctx.font = 'bold 38px Vazirmatn, sans-serif'; ctx.fillText(['۴۸', '۶', '۱۲', '۱۲۴م'][i], x + 198, y + 86); }
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(30, 565, 452, 360, 26); ctx.fill();
        ctx.fillStyle = '#554d60'; ctx.font = 'bold 27px Vazirmatn, sans-serif'; ctx.textAlign = 'right'; ctx.fillText('وصول شهریه', 450, 615);
        const heights = [100, 140, 118, 190, 160, 235, 205]; heights.forEach((height, i) => { ctx.fillStyle = ['#b19ae1', '#d8b8d6', '#c4afe3', '#b79edf', '#efb8a7', '#9ec8ac', '#a99bd8'][i]; ctx.beginPath(); ctx.roundRect(65 + i * 54, 875 - height, 32, height, 12); ctx.fill(); });
      } else {
        const rows = screen === 1 ? [['س', 'سارا احمدی', 'پروانه‌ها · تسویه'], ['آ', 'آرین کریمی', 'ستاره‌ها · بدهی'], ['ن', 'نیلا رضایی', 'قاصدک‌ها · تسویه'], ['ا', 'امیر محمدی', 'ستاره‌ها · بدهی']] : screen === 2 ? [['↙', 'شهریه‌ی دریافتی', '۴۲ پرداخت این ماه'], ['↗', 'هزینه‌های مهد', 'حقوق و خریدها'], ['▣', 'رسیدهای آماده', 'برای اشتراک با والدین'], ['＋', 'حساب بانکی', 'مانده‌ی حساب‌ها']] : [['ز', 'زهرا موسوی', 'مربی · پروانه‌ها'], ['ف', 'فاطمه نوری', 'مربی · ستاره‌ها'], ['م', 'مریم صادقی', 'آشپز · بیمه فعال'], ['ر', 'رضا حیدری', 'مربی · قاصدک‌ها']];
        rows.forEach((row, i) => { const y = 310 + i * 150; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(30, y, 452, 125, 24); ctx.fill(); ctx.fillStyle = colors[(i + screen) % colors.length]; ctx.beginPath(); ctx.arc(430, y + 62, 38, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#756784'; ctx.font = 'bold 33px Vazirmatn, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(row[0], 430, y + 73); ctx.fillStyle = '#50485b'; ctx.font = 'bold 26px Vazirmatn, sans-serif'; ctx.textAlign = 'right'; ctx.fillText(row[1], 365, y + 54); ctx.fillStyle = '#8a8191'; ctx.font = '20px Vazirmatn, sans-serif'; ctx.fillText(row[2], 365, y + 91); });
      }
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 950, 512, 74); ctx.fillStyle = '#917ac2'; ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('⌂　　 ◉　　 ♡　　 ▦', 256, 999);
    };
    paint(0); texture.needsUpdate = true;
    const resize = () => { const rect = phone.getBoundingClientRect(); if (!rect.width || !rect.height) return; renderer.setSize(rect.width, rect.height, false); cam.aspect = rect.width / rect.height; cam.updateProjectionMatrix(); };
    phone.append(canvas); phone.classList.add('is-three-d'); phone.querySelector('.phone-screen').hidden = true;
    let phoneVisible = false;
    const draw = () => { if (phoneVisible && phone.closest('.page')?.classList.contains('active')) renderer.render(scene, cam); };
    const observer = new IntersectionObserver(([entry]) => { phoneVisible = entry.isIntersecting; if (phoneVisible) { resize(); draw(); } }, { threshold: 0.05 }); observer.observe(phone);
    const pageObs = new MutationObserver(() => { if (phoneVisible && phone.closest('.page')?.classList.contains('active')) { resize(); draw(); } }); pageObs.observe(phone.closest('.page'), { attributes: true, attributeFilter: ['class'] });
    threePhone = { group: phoneGroup, screen: 0, paint, texture, draw };
    update();
    addEventListener('resize', resize, { passive: true });
    addEventListener('pagehide', () => { observer.disconnect(); pageObs.disconnect(); removeEventListener('resize', resize); scene.traverse((object) => { object.geometry?.dispose?.(); if (object.material) object.material.dispose?.(); }); texture.dispose(); renderer.dispose(); }, { once: true });
  };
  const phoneObserver = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) return; phoneObserver.disconnect(); start3D(); }, { rootMargin: '200px' });
  phoneObserver.observe(phone);
}

function initConfetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const canvas of document.querySelectorAll('#demo-confetti,#contact-confetti')) {
    const parent = canvas.parentElement, context = canvas.getContext('2d'); if (!context) continue;
    const colors = ['#c0aceb', '#f5b8ad', '#f2d783', '#a9d4bc', '#b8cdee'];
    let width = 0, height = 0, visible = false, frame = 0;
    const pieces = Array.from({ length: innerWidth < 700 ? 22 : 38 }, (_, i) => ({ x: (i * 73 % 997) / 997, y: (i * 47 % 991) / 991, r: 2 + (i % 3), color: colors[i % colors.length], speed: 0.035 + (i % 4) * 0.012, phase: i }));
    const resize = () => { const rect = parent.getBoundingClientRect(); width = rect.width; height = rect.height; const dpr = Math.min(devicePixelRatio || 1, 1.5); canvas.width = width * dpr; canvas.height = height * dpr; canvas.style.width = `${width}px`; canvas.style.height = `${height}px`; context.setTransform(dpr, 0, 0, dpr, 0, 0); };
    function draw() {
      if (!visible) return; context.clearRect(0, 0, width, height);
      const t = performance.now() * 0.0003;
      for (const p of pieces) { const x = ((p.x + Math.sin(t + p.phase) * 0.012 + 1) % 1) * width, y = ((p.y + t * p.speed) % 1) * height; context.globalAlpha = 0.32; context.fillStyle = p.color; context.beginPath(); context.arc(x, y, p.r, 0, Math.PI * 2); context.fill(); }
      context.globalAlpha = 1; frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && parent.closest('.page')?.classList.contains('active'); if (visible) { resize(); draw(); } else cancelAnimationFrame(frame); }, { threshold: 0.02 }); observer.observe(parent);
    const pageObserver = new MutationObserver(() => { visible = parent.closest('.page')?.classList.contains('active') && parent.getBoundingClientRect().bottom > 0 && parent.getBoundingClientRect().top < innerHeight; if (visible) { resize(); draw(); } else cancelAnimationFrame(frame); }); pageObserver.observe(parent.closest('.page'), { attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', resize, { passive: true }); addEventListener('pagehide', () => { observer.disconnect(); pageObserver.disconnect(); removeEventListener('resize', resize); cancelAnimationFrame(frame); }, { once: true }); resize();
  }
}

export function initScenes() { initHero(); initIconModels(); initParallaxPhone(); initConfetti(); }
