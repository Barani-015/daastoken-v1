// // Scroll timeline: [DOM slot, shape, opacity]. Shapes: 0 cube, 1 tile wall, 2 globe, 3 fragments
// const STOPS = [["hero",0,1],["about",3,1],["services",3,0],["products",1,.22],["work",1,.1],["industries",2,1],["contact",2,0]];
// const SPAN = [9.6, 22, 8.2, 9.5]; // world width of each shape, used to fit its slot
// const NEON = [0xa855f7,0x00d9ff,0xec49d8,0xff982e,0x00d99a,0x548bff];

// export default function initScene(THREE, canvas) {
//   let R;
//   try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return; }
//   R.setPixelRatio(Math.min(devicePixelRatio, 2));
//   const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100), root = new THREE.Group();
//   cam.position.z = 16; scene.add(root);
//   scene.add(new THREE.AmbientLight(0x3340aa, 0.9));
//   const key = new THREE.DirectionalLight(0x9fc4ff, 1); key.position.set(3, 6, 5); scene.add(key);
//   const lights = [[0xa855f7,-5,1,3],[0x00d9ff,5,2,3],[0xff982e,3,-3,4]].map(([c,...at]) => {
//     const l = new THREE.PointLight(c, 2.5, 16); l.position.set(...at); root.add(l); return l;
//   });
//   const res = [], keep = x => (res.push(x), x);
//   const glow = (color, opacity) => keep(new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));

//   const N = 512, V = () => new THREE.Vector3();
//   const geo = keep(new THREE.BoxGeometry(1, 1, 1));
//   const mat = keep(new THREE.MeshStandardMaterial({ roughness: 0.2, metalness: 0.5, emissive: 0x10145a, transparent: true }));
//   const mesh = new THREE.InstancedMesh(geo, mat, N);
//   const shapes = [[],[],[],[]], sizes = [[],[],[],[]];
//   for (let i = 0; i < N; i++) {
//     const x = i % 8, y = (i / 8 | 0) % 8, z = i / 64 | 0;
//     const cube = V().set(x - 3.5, y - 3.5, z - 3.5).multiplyScalar(0.55);
//     shapes[0].push(cube); sizes[0].push(Math.random() < 0.7 ? 0.42 : 0.15);
//     shapes[1].push(V().set((i % 32 - 15.5) * 0.75, ((i / 32 | 0) - 7.5) * 0.75, Math.random() * 1.5 - 2)); sizes[1].push(0.62);
//     const h = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - h * h), a = i * 2.39996;
//     shapes[2].push(V().set(Math.cos(a) * r, h, Math.sin(a) * r).multiplyScalar(4.2)); sizes[2].push(0.09);
//     shapes[3].push(cube.clone().normalize().multiplyScalar(2.3 + Math.random() ** 2 * 2.6));
//     sizes[3].push(Math.random() < 0.08 ? 0.55 : 0.13);
//   }
//   root.add(mesh);

//   // Canvas-drawn textures: labelled cube faces and the D mark
//   const texture = (label, color) => {
//     const c = document.createElement("canvas"); c.width = c.height = 512;
//     const g = c.getContext("2d");
//     if (color) {
//       g.fillStyle = "rgba(8,13,32,.88)"; g.fillRect(16, 16, 480, 480);
//       g.strokeStyle = color; g.shadowColor = color; g.shadowBlur = 24; g.lineWidth = 12; g.strokeRect(22, 22, 468, 468);
//     }
//     const mark = g.createLinearGradient(120, 0, 390, 0); mark.addColorStop(0, "#ec49d8"); mark.addColorStop(1, "#548bff");
//     g.textAlign = "center"; g.fillStyle = mark; g.font = `italic 800 ${color ? 220 : 400}px sans-serif`;
//     g.fillText("D", 256, color ? 280 : 400);
//     if (label) { g.fillStyle = "#fff"; g.shadowBlur = 0; g.font = "700 68px sans-serif"; g.fillText(label, 256, 410); }
//     const t = keep(new THREE.CanvasTexture(c)); t.anisotropy = 4; return t;
//   };
//   const faces = new THREE.Group(), plane = keep(new THREE.PlaneGeometry(3.9, 3.9));
//   [["Products","#ff982e",0,0],["Services","#00d9ff",0,-1],["About","#a855f7",0,2],["Industries","#00d99a",0,1],["Daastoken","#548bff",-1,0],["Contact","#ec49d8",1,0]]
//     .forEach(([label, color, rx, ry]) => {
//       const f = new THREE.Mesh(plane, keep(new THREE.MeshBasicMaterial({ map: texture(label, color), transparent: true })));
//       f.rotation.set(rx * Math.PI / 2, ry * Math.PI / 2, 0); f.translateZ(2.4); faces.add(f);
//     });
//   root.add(faces);
//   const dmark = new THREE.Mesh(plane, keep(new THREE.MeshBasicMaterial({ map: texture(), transparent: true, depthTest: false })));
//   dmark.renderOrder = 2; root.add(dmark);

//   // Orbital platform under the cube, atmosphere and orbit lines around the globe
//   const platform = new THREE.Group(), orbits = new THREE.Group();
//   [2.6, 3.4, 4.2].forEach((r, i) => {
//     const m = new THREE.Mesh(keep(new THREE.TorusGeometry(r, 0.035, 8, 100)), glow(NEON[i % 2], 1));
//     m.rotation.x = Math.PI / 2; platform.add(m);
//     const o = new THREE.Mesh(keep(new THREE.TorusGeometry(4.7 + i * 0.3, 0.012, 6, 120)), glow(NEON[[1,0,5][i]], 1));
//     o.rotation.set(1.2 + i * 0.35, i * 0.6, 0); orbits.add(o);
//   });
//   platform.position.y = -3.6;
//   const air = new THREE.Mesh(keep(new THREE.SphereGeometry(4.1, 32, 24)), glow(0x2448ff, 1)); orbits.add(air);
//   root.add(platform, orbits);
//   const fade = (group, v) => { group.visible = v > 0.01; group.traverse(m => m.material && (m.material.opacity = v * (m === air ? 0.16 : 0.75))); };

//   const o = new THREE.Object3D(), mouse = { x: 0, y: 0 }, color = new THREE.Color();
//   const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
//   const slots = STOPS.map(([n]) => document.querySelector(`[data-slot="${n}"]`));
//   let small;
//   const resize = () => {
//     R.setSize(innerWidth, innerHeight, false);
//     cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
//     small = innerWidth < 760; mesh.count = small ? 256 : N;
//     for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, color.setHex(NEON[(small ? i * 37 % N : i) % 6]).multiplyScalar(0.65));
//     mesh.instanceColor.needsUpdate = true;
//   };
//   const move = e => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
//   addEventListener("resize", resize); addEventListener("pointermove", move); resize();

//   let p = scrollY, raf;
//   const { lerp, smoothstep } = THREE.MathUtils;
//   const tick = ms => {
//     const t = still ? 0 : ms / 1000;
//     p = still ? scrollY : p + (scrollY - p) * 0.09; // smoothed scroll progress, in pixels
//     const max = document.documentElement.scrollHeight - innerHeight;
//     const rects = slots.map(el => el.getBoundingClientRect());
//     const at = rects.map(r => Math.min(max, Math.max(0, r.top + scrollY + r.height / 2 - innerHeight / 2)));
//     let n = 0; while (n < STOPS.length - 2 && p >= at[n + 1]) n++;
//     const [, a, oa] = STOPS[n], [, b, ob] = STOPS[n + 1];
//     const k = smoothstep((p - at[n]) / Math.max(1, at[n + 1] - at[n]), 0.15, 0.85);
//     const weight = s => (a === s ? 1 - k : 0) + (b === s ? k : 0);
//     const cube = weight(0), wall = weight(1), globe = weight(2), frag = weight(3);

//     for (let i = 0; i < mesh.count; i++) {
//       const j = small ? i * 37 % N : i;
//       o.position.lerpVectors(shapes[a][j], shapes[b][j], k);
//       o.position.multiplyScalar(1 + (a === b ? 0 : Math.sin(k * Math.PI) * 0.4) + Math.sin(t * 1.4 + j) * 0.035 * (cube + frag));
//       o.rotation.set(frag * (j + t * 0.2), frag * j * 0.7, 0);
//       o.scale.setScalar(lerp(sizes[a][j], sizes[b][j], k));
//       o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
//     }
//     mesh.instanceMatrix.needsUpdate = true;
//     mat.opacity = lerp(oa, ob, k); mat.color.setRGB(1 - globe * 0.85, 1, 1);

//     // Place the object over the DOM slots, so layout controls position and size at every width
//     const upp = 2 * cam.position.z * Math.tan(cam.fov * Math.PI / 360) / innerHeight;
//     const A = rects[n], B = rects[n + 1];
//     root.position.set(
//       (lerp(A.left + A.width / 2, B.left + B.width / 2, k) - innerWidth / 2) * upp,
//       (innerHeight / 2 - lerp(A.top + A.height / 2, B.top + B.height / 2, k)) * upp, 0);
//     root.scale.setScalar(lerp(Math.min(A.width, A.height * (a === 1 ? 2 : 1)) / SPAN[a], Math.min(B.width, B.height * (b === 1 ? 2 : 1)) / SPAN[b], k) * upp);

//     const spin = (0.75 + t * 0.15) * (1 - wall) + mouse.x * 0.3, tilt = 0.5 * (1 - wall) + mouse.y * 0.25;
//     mesh.rotation.set(tilt, spin, 0); faces.rotation.copy(mesh.rotation);
//     faces.visible = cube > 0.01; faces.children.forEach(f => (f.material.opacity = cube ** 2));
//     dmark.visible = frag * mat.opacity > 0.01; dmark.material.opacity = frag * mat.opacity; dmark.rotation.set(mouse.y * 0.2, mouse.x * 0.3, 0);
//     fade(platform, cube); fade(orbits, globe * mat.opacity);
//     platform.rotation.y = t * 0.3; orbits.rotation.y = t * 0.1 + mouse.x * 0.3;
//     lights.forEach(l => (l.intensity = 2.5 * (1 - wall)));
//     R.render(scene, cam);
//     raf = requestAnimationFrame(tick);
//   };
//   raf = requestAnimationFrame(tick);
//   return () => {
//     cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move);
//     res.forEach(r => r.dispose()); mesh.dispose(); R.dispose();
//   };
// }




// Scroll timeline: [DOM slot, shape, opacity]. Shapes: 0 cube, 1 tile wall, 2 globe, 3 fragments
const STOPS = [["hero",0,1],["about",3,1],["services",3,.5],["products",1,.65],["work",1,.45],["industries",2,1],["contact",2,.5]];
const SPAN = [9.6, 22, 8.2, 9.5]; // world width of each shape, used to fit its slot
const NEON = [0xa855f7,0x00d9ff,0xec49d8,0xff982e,0x00d99a,0x548bff];

export default function initScene(THREE, canvas) {
  let R;
  try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return; }
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100), root = new THREE.Group();
  cam.position.z = 16; scene.add(root);
  scene.add(new THREE.AmbientLight(0x3340aa, 0.9));
  const key = new THREE.DirectionalLight(0x9fc4ff, 1); key.position.set(3, 6, 5); scene.add(key);
  const lights = [[0xa855f7,-5,1,3],[0x00d9ff,5,2,3],[0xff982e,3,-3,4]].map(([c,...at]) => {
    const l = new THREE.PointLight(c, 2.5, 16); l.position.set(...at); root.add(l); return l;
  });
  const res = [], keep = x => (res.push(x), x);
  const glow = (color, opacity) => keep(new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));

  const N = 512, V = () => new THREE.Vector3();
  const geo = keep(new THREE.BoxGeometry(1, 1, 1));
  const mat = keep(new THREE.MeshStandardMaterial({ roughness: 0.2, metalness: 0.5, emissive: 0x262c9c, transparent: true }));
  const mesh = new THREE.InstancedMesh(geo, mat, N);
  const shapes = [[],[],[],[]], sizes = [[],[],[],[]];
  for (let i = 0; i < N; i++) {
    const x = i % 8, y = (i / 8 | 0) % 8, z = i / 64 | 0;
    const cube = V().set(x - 3.5, y - 3.5, z - 3.5).multiplyScalar(0.55);
    shapes[0].push(cube); sizes[0].push(Math.random() < 0.7 ? 0.42 : 0.15);
    shapes[1].push(V().set((i % 32 - 15.5) * 0.75, ((i / 32 | 0) - 7.5) * 0.75, Math.random() * 1.5 - 2)); sizes[1].push(0.62);
    const h = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - h * h), a = i * 2.39996;
    shapes[2].push(V().set(Math.cos(a) * r, h, Math.sin(a) * r).multiplyScalar(4.2)); sizes[2].push(0.16);
    shapes[3].push(cube.clone().normalize().multiplyScalar(2.3 + Math.random() ** 2 * 2.6));
    sizes[3].push(Math.random() < 0.08 ? 0.75 : 0.22);
  }
  root.add(mesh);

  // Canvas-drawn textures: labelled cube faces and the D mark
  const texture = (label, color) => {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const g = c.getContext("2d");
    if (color) {
      g.fillStyle = "rgba(8,13,32,.88)"; g.fillRect(16, 16, 480, 480);
      g.strokeStyle = color; g.shadowColor = color; g.shadowBlur = 24; g.lineWidth = 12; g.strokeRect(22, 22, 468, 468);
    }
    const mark = g.createLinearGradient(120, 0, 390, 0); mark.addColorStop(0, "#ec49d8"); mark.addColorStop(1, "#548bff");
    g.textAlign = "center"; g.fillStyle = mark; g.font = `italic 800 ${color ? 220 : 400}px sans-serif`;
    g.fillText("D", 256, color ? 280 : 400);
    if (label) { g.fillStyle = "#fff"; g.shadowBlur = 0; g.font = "700 68px sans-serif"; g.fillText(label, 256, 410); }
    const t = keep(new THREE.CanvasTexture(c)); t.anisotropy = 4; return t;
  };
  const faces = new THREE.Group(), plane = keep(new THREE.PlaneGeometry(3.9, 3.9));
  [["Products","#ff982e",0,0],["Services","#00d9ff",0,-1],["About","#a855f7",0,2],["Industries","#00d99a",0,1],["Daastoken","#548bff",-1,0],["Contact","#ec49d8",1,0]]
    .forEach(([label, color, rx, ry]) => {
      const f = new THREE.Mesh(plane, keep(new THREE.MeshBasicMaterial({ map: texture(label, color), transparent: true })));
      f.rotation.set(rx * Math.PI / 2, ry * Math.PI / 2, 0); f.translateZ(2.4); faces.add(f);
    });
  root.add(faces);
  const dmark = new THREE.Mesh(plane, keep(new THREE.MeshBasicMaterial({ map: texture(), transparent: true, depthTest: false })));
  dmark.renderOrder = 2; root.add(dmark);

  // Orbital platform under the cube, atmosphere and orbit lines around the globe
  const platform = new THREE.Group(), orbits = new THREE.Group();
  [2.6, 3.4, 4.2].forEach((r, i) => {
    const m = new THREE.Mesh(keep(new THREE.TorusGeometry(r, 0.035, 8, 100)), glow(NEON[i % 2], 1));
    m.rotation.x = Math.PI / 2; platform.add(m);
    const o = new THREE.Mesh(keep(new THREE.TorusGeometry(4.7 + i * 0.3, 0.012, 6, 120)), glow(NEON[[1,0,5][i]], 1));
    o.rotation.set(1.2 + i * 0.35, i * 0.6, 0); orbits.add(o);
  });
  platform.position.y = -3.6;
  const air = new THREE.Mesh(keep(new THREE.SphereGeometry(4.1, 32, 24)), glow(0x2448ff, 1)); orbits.add(air);
  root.add(platform, orbits);
  const fade = (group, v) => { group.visible = v > 0.01; group.traverse(m => m.material && (m.material.opacity = v * (m === air ? 0.16 : 0.75))); };

  // Background animation: rising particles and a rolling wave
  const STRENGTH = 1; // 0.5 = calmer, 1.5 = stronger
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const d = dot.getContext("2d");
  const soft = d.createRadialGradient(32, 32, 0, 32, 32, 32);
  soft.addColorStop(0, "#fff");
  soft.addColorStop(0.25, "#fffc");
  soft.addColorStop(1, "#fff0");
  d.fillStyle = soft;
  d.fillRect(0, 0, 64, 64);
  const sprite = keep(new THREE.CanvasTexture(dot));

  const makePoints = (count, size, place) => {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      pos.set(place(i), i * 3);
      c.setHex(NEON[i % NEON.length]).toArray(col, i * 3);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const points = new THREE.Points(g, keep(new THREE.PointsMaterial({
      size, map: sprite, vertexColors: true, transparent: true,
      opacity: Math.min(1, 0.8 * STRENGTH),
      blending: THREE.AdditiveBlending, depthWrite: false,
    })));
    points.frustumCulled = false;
    scene.add(points);
    return points;
  };

  const stars = makePoints(innerWidth < 760 ? 350 : 900, 0.45 * STRENGTH, () => [
    (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 36, -4 - Math.random() * 22,
  ]);
  const COLS = 100, ROWS = 24;
  const wave = makePoints(COLS * ROWS, 0.22 * STRENGTH, i => [
    (i % COLS - COLS / 2) * 0.6, -9, -3 - Math.floor(i / COLS) * 0.9,
  ]);

  let last = performance.now();
  stars.onBeforeRender = () => {
    const now = performance.now(), dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (calm) return;
    const t = now / 1000;
    const s = stars.geometry.attributes.position;
    for (let i = 0; i < s.count; i++) {
      let y = s.getY(i) + dt * (0.6 + (i % 7) * 0.25) * STRENGTH;
      if (y > 18) y = -18;
      s.setY(i, y);
      s.setX(i, s.getX(i) + Math.sin(t + i) * dt * 0.5);
    }
    s.needsUpdate = true;
    const w = wave.geometry.attributes.position;
    for (let i = 0; i < w.count; i++) {
      const x = w.getX(i), z = w.getZ(i);
      w.setY(i, -9 + (Math.sin(x * 0.35 + t * 1.8) + Math.cos(z * 0.45 + t * 1.3)) * 1.1 * STRENGTH);
    }
    w.needsUpdate = true;
  };

  const o = new THREE.Object3D(), mouse = { x: 0, y: 0 }, color = new THREE.Color();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slots = STOPS.map(([n]) => document.querySelector(`[data-slot="${n}"]`));
  let small;
  const resize = () => {
    R.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    small = innerWidth < 760; mesh.count = small ? 256 : N;
    for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, color.setHex(NEON[(small ? i * 37 % N : i) % 6]).multiplyScalar(1.3));
    mesh.instanceColor.needsUpdate = true;
  };
  const move = e => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
  addEventListener("resize", resize); addEventListener("pointermove", move); resize();

  let p = scrollY, raf;
  const { lerp, smoothstep } = THREE.MathUtils;
  const tick = ms => {
    const t = still ? 0 : ms / 1000;
    p = still ? scrollY : p + (scrollY - p) * 0.09; // smoothed scroll progress, in pixels
    const max = document.documentElement.scrollHeight - innerHeight;
    const rects = slots.map(el => el.getBoundingClientRect());
    const at = rects.map(r => Math.min(max, Math.max(0, r.top + scrollY + r.height / 2 - innerHeight / 2)));
    let n = 0; while (n < STOPS.length - 2 && p >= at[n + 1]) n++;
    const [, a, oa] = STOPS[n], [, b, ob] = STOPS[n + 1];
    const k = smoothstep((p - at[n]) / Math.max(1, at[n + 1] - at[n]), 0.15, 0.85);
    const weight = s => (a === s ? 1 - k : 0) + (b === s ? k : 0);
    const cube = weight(0), wall = weight(1), globe = weight(2), frag = weight(3);

    for (let i = 0; i < mesh.count; i++) {
      const j = small ? i * 37 % N : i;
      o.position.lerpVectors(shapes[a][j], shapes[b][j], k);
      o.position.multiplyScalar(1 + (a === b ? 0 : Math.sin(k * Math.PI) * 0.4) + Math.sin(t * 1.8 + j) * 0.1 * (cube + frag));
      o.rotation.set(frag * (j + t * 0.2), frag * j * 0.7, 0);
      o.scale.setScalar(lerp(sizes[a][j], sizes[b][j], k));
      o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mat.opacity = lerp(oa, ob, k); mat.color.setRGB(1 - globe * 0.85, 1, 1);

    // Place the object over the DOM slots, so layout controls position and size at every width
    const upp = 2 * cam.position.z * Math.tan(cam.fov * Math.PI / 360) / innerHeight;
    const A = rects[n], B = rects[n + 1];
    root.position.set(
      (lerp(A.left + A.width / 2, B.left + B.width / 2, k) - innerWidth / 2) * upp,
      (innerHeight / 2 - lerp(A.top + A.height / 2, B.top + B.height / 2, k)) * upp, 0);
    root.scale.setScalar(lerp(Math.min(A.width, A.height * (a === 1 ? 2 : 1)) / SPAN[a], Math.min(B.width, B.height * (b === 1 ? 2 : 1)) / SPAN[b], k) * upp);

    const spin = (0.75 + t * 0.35) * (1 - wall) + mouse.x * 0.3, tilt = 0.5 * (1 - wall) + mouse.y * 0.25;
    mesh.rotation.set(tilt, spin, 0); faces.rotation.copy(mesh.rotation);
    faces.visible = cube > 0.01; faces.children.forEach(f => (f.material.opacity = cube ** 2));
    const dShow = frag * Math.max(0, mat.opacity - 0.5) * 2;
    dmark.visible = dShow > 0.01; dmark.material.opacity = dShow; dmark.rotation.set(mouse.y * 0.2, mouse.x * 0.3, 0);
    fade(platform, cube); fade(orbits, globe * mat.opacity);
    platform.rotation.y = t * 0.3; orbits.rotation.y = t * 0.1 + mouse.x * 0.3;
    lights.forEach(l => (l.intensity = 4.5 * (1 - wall)));
    R.render(scene, cam);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move);
    res.forEach(r => r.dispose()); mesh.dispose(); R.dispose();
  };
}