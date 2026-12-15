import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const pi = Math.PI,
  V = T.Vector3;
function exhaust(root) {
  const tube = new T.Mesh(
    new T.CylinderGeometry(0.115, 0.105, 0.48, 24, 1, true),
    new T.MeshStandardMaterial({
      color: 0x655b56,
      metalness: 0.85,
      roughness: 0.3,
      side: T.DoubleSide,
    }),
  );
  tube.rotation.x = -pi / 2;
  tube.position.set(0, 0.624, -2.04);
  root.add(tube);
  const emitter = new T.Group();
  emitter.position.set(0, 0.624, -2.28);
  root.add(emitter);
  const light = new T.PointLight(0xff5614, 0, 3);
  light.position.set(0, 0.56, -2.55);
  root.add(light);
  const layers = [];
  for (const [color, radius, length, opacity] of [
    [0xff4310, 0.135, 1, 0.55],
    [0xffab26, 0.088, 0.78, 0.84],
    [0xfff9cb, 0.055, 0.47, 1],
    [0x538bff, 0.1, 0.24, 0.69],
  ]) {
    const geo = new T.ConeGeometry(radius, length, 14, 5, true);
    geo.translate(0, length / 2, 0);
    geo.rotateX(-pi / 2);
    const m = new T.Mesh(
      geo,
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        side: T.DoubleSide,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      }),
    );
    emitter.add(m);
    layers.push(m);
  }
  return (power) => {
    emitter.visible = power > 0;
    light.intensity = power * 1.8;
    if (power <= 0) return;
    const t = performance.now() / 1000;
    layers.forEach((o, j) => {
      o.scale.z =
        power *
        (0.97 + 0.18 * Math.sin(t * 57 + j) + 0.11 * Math.sin(t * 84 + j));
      o.rotation.y = 0.04 * Math.sin(t * 36 + j);
      o.rotation.x = 0.05 * Math.cos(t * 45 + j);
    });
  };
}

function car(paint = "#16191d", trim = "#efae45", livery = true, glow = "") {
  let root = new T.Group(),
    wheels = [],
    steering = [];
  function mat(color, metalness = 0.4, roughness = 0.32) {
    return new T.MeshStandardMaterial({ color, metalness, roughness });
  }
  const body = mat(paint, 0.72, 0.21),
    gold = mat(trim, 0.78, 0.24),
    carbon = mat(0x19191c, 0.45, 0.44),
    rubber = mat(0x171619, 0.03, 0.84),
    rim = mat(0x434144, 0.8),
    glass = mat(0x995119, 0.95, 0.09),
    red = new T.MeshBasicMaterial({ color: 0xff2512 });
  function add(g, m, x, y, z, parent = root) {
    let o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    parent.add(o);
    return o;
  }
  function box(x, y, z, a, b, c, m, r = 0.02, parent = root) {
    return add(
      r ? new RoundedBoxGeometry(a, b, c, 2, r) : new T.BoxGeometry(a, b, c),
      m,
      x,
      y,
      z,
      parent,
    );
  }
  function oval(x, y, z, a, b, c, m) {
    let o = add(new T.SphereGeometry(1, 32, 16), m, x, y, z);
    o.scale.set(a, b, c);
    return o;
  }
  function pipe(a, b, r, m) {
    let v = new V(...a),
      u = new V(...b),
      o = add(
        new T.CylinderGeometry(r, r, v.distanceTo(u), 10),
        m,
        ...v.clone().lerp(u, 0.5).toArray(),
      );
    o.quaternion.setFromUnitVectors(new V(0, 1, 0), u.sub(v).normalize());
    return o;
  }
  function decal(txt, w, h, x, y, z, rx, ry) {
    let c = document.createElement("canvas");
    c.width = 512;
    c.height = 160;
    let a = c.getContext("2d");
    a.fillStyle = "#ffd68a";
    a.font = "italic 1000 140px Arial";
    a.textAlign = "center";
    a.fillText(txt, 256, 133, 490);
    let map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    let o = add(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
      x,
      y,
      z,
    );
    o.rotation.set(rx, ry, 0);
  }
  box(0, 0.135, -0.32, 1.65, 0.085, 3.08, carbon);
  oval(0, 0.46, -0.47, 0.48, 0.39, 1.65, body);
  oval(0, 0.72, -0.83, 0.28, 0.49, 0.94, body);
  oval(0, 1.06, -0.39, 0.16, 0.152, 0.38, carbon);
  box(0, 0.91, -1.03, 0.048, 0.35, 1.16, gold).rotation.x = 0.29;
  oval(0, 0.75, 0.22, 0.32, 0.125, 0.49, carbon);
  oval(0, 0.88, 0.18, 0.19, 0.214, 0.205, body);
  oval(0, 0.92, 0.254, 0.193, 0.09, 0.164, glass);
  let halo = add(
    new T.TorusGeometry(0.365, 0.029, 10, 48),
    carbon,
    0,
    1.016,
    0.23,
  );
  halo.rotation.x = pi / 2;
  halo.scale.y = 1.24;
  pipe([0, 0.69, 0.81], [0, 1.02, 0.68], 0.033, carbon);
  box(0, 0.48, 1.34, 0.37, 0.28, 2.1, body, 0.115).rotation.x = 0.178;
  box(0, 0.631, 1.34, 0.05, 0.014, 2.02, gold, 0).rotation.x = 0.178;
  decal("7", 0.85, 0.41, 0, 0.582, 1.71, -pi / 2 + 0.178, 0);
  for (let s of [-1, 1]) {
    oval(0.52 * s, 0.4, -0.42, 0.333, 0.295, 1.04, body);
    oval(0.58 * s, 0.48, 0.375, 0.223, 0.145, 0.24, carbon);
    pipe([s * 0.79, 0.53, 0.1], [s * 0.68, 0.5, -1.12], 0.025, gold);
    pipe([s * 0.32, 0.66, 0.53], [s * 0.65, 0.84, 0.54], 0.019, carbon);
    box(s * 0.68, 0.84, 0.54, 0.21, 0.085, 0.127, gold);
    pipe([s * 0.315, 0.995, 0.005], [s * 0.36, 0.63, -0.26], 0.034, carbon);
    box(s * 0.93, 0.235, 2.32, 0.045, 0.29, 0.58, body);
    box(s * 0.84, 0.915, -2.04, 0.05, 0.59, 0.55, body);
    box(s * 0.84, 1.214, -2.04, 0.051, 0.02, 0.55, gold);
    pipe([s * 0.16, 0.28, -1.6], [s * 0.24, 0.91, -2.05], 0.045, carbon);
    for (let z of [-1.48, 1.59]) {
      let front = z > 0,
        x = s * 0.92,
        w = front ? 0.34 : 0.45;
      let steer = new T.Group();
      root.add(steer);
      steer.position.set(x, 0.406, z);
      if (front) steering.push(steer);
      let wheel = new T.Group();
      steer.add(wheel);
      wheels.push(wheel);
      for (let y of [0.25, 0.52])
        for (let offset of [-0.35, 0.35])
          pipe(
            [s * 0.16, y, z + offset],
            [s * 0.87, y - 0.035, z],
            0.025,
            carbon,
          );
      let path = [
        [0.25, -w / 2],
        [0.36, -w / 2],
        [0.391, -w / 2 + 0.014],
        [0.405, -w / 2 + 0.044],
        [0.405, w / 2 - 0.044],
        [0.39, w / 2 - 0.014],
        [0.36, w / 2],
        [0.25, w / 2],
        [0.25, -w / 2],
      ];
      add(
        new T.LatheGeometry(
          path.map((a) => new T.Vector2(...a)),
          48,
        ),
        rubber,
        0,
        0,
        0,
        wheel,
      ).rotation.z = pi / 2;
      add(
        new T.CylinderGeometry(0.263, 0.263, w * 0.96, 40),
        carbon,
        0,
        0,
        0,
        wheel,
      ).rotation.z = pi / 2;
      for (let radius of [0.25, 0.34])
        add(
          new T.TorusGeometry(radius, 0.007, 6, 48),
          gold,
          s * w * 0.503,
          0,
          0,
          wheel,
        ).rotation.y = pi / 2;
      for (let j = 0; j < 7; j++)
        box(s * w * 0.5, 0, 0, 0.022, 0.47, 0.021, rim, 0, wheel).rotation.x =
          (j * pi) / 7;
      add(
        new T.CylinderGeometry(0.078, 0.078, w + 0.06, 12),
        gold,
        0,
        0,
        0,
        wheel,
      ).rotation.z = pi / 2;
    }
  }
  for (let i = 0; i < 3; i++) {
    box(
      0,
      0.12 + i * 0.06,
      2.51 - i * 0.155,
      1.87,
      0.047,
      0.19,
      i === 1 ? gold : carbon,
    ).rotation.x = 0.16;
  }
  box(0, 0.845, -2.03, 1.68, 0.09, 0.46, carbon);
  box(0, 1.074, -2.18, 1.68, 0.27, 0.082, body);
  box(0, 1.212, -2.18, 1.69, 0.024, 0.083, gold);
  if (livery) decal("K G   /   0 7", 1.4, 0.195, 0, 1.075, -2.224, 0, pi);
  box(0, 0.26, -1.87, 1.49, 0.19, 0.34, carbon);
  for (let j = -4; j <= 4; j++)
    box(j * 0.165, 0.178, -2, 0.025, 0.22, 0.42, carbon, 0);
  for (let j = -1; j <= 1; j++)
    box(0, 0.48 + j * 0.044, -2.065, 0.125, 0.032, 0.04, red, 0);
  root.add(
    Object.assign(new T.PointLight(glow || 0xff3218, 0.48, 1.8), {
      name: "lamp",
    }),
  );
  root.getObjectByName("lamp").position.set(0, 0.38, -2.19);
  const flame = exhaust(root);
  const advance = (speed, turn, dt) => {
    wheels.forEach((o) => (o.rotation.x += (speed * dt) / 0.405));
    steering.forEach((o) => (o.rotation.y = turn * 0.39));
  };
  return Object.assign(root, { advance, flame });
}
export { car };
function soft(canvas) {
  const ctx = canvas.getContext("2d"),
    v = new V(),
    proj = new T.Matrix4();
  return {
    setSize(w, h) {
      canvas.width = w;
      canvas.height = h;
    },
    dispose() {},
    render(scene, camera) {
      let w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      scene.updateMatrixWorld();
      camera.updateMatrixWorld();
      const polys = [];
      scene.traverseVisible((o) => {
        if (!o.isMesh || o.material.map || o.name === "floor") return;
        proj
          .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
          .multiply(o.matrixWorld);
        const pos = o.geometry.attributes.position,
          pts = [],
          idx = o.geometry.index?.array;
        for (let j = 0; j < pos.count; j++) {
          v.fromBufferAttribute(pos, j).applyMatrix4(proj);
          pts.push([((1 + v.x) * w) / 2, ((1 - v.y) * h) / 2, v.z]);
        }
        let col = o.material.color.clone().convertLinearToSRGB();
        for (let j = 0; j < (idx ? idx.length : pos.count); j += 3) {
          let a = pts[idx ? idx[j] : j],
            b = pts[idx ? idx[j + 1] : j + 1],
            c = pts[idx ? idx[j + 2] : j + 2];
          if (
            (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) >
              -0.05 ||
            Math.max(a[2], b[2], c[2]) > 1 ||
            Math.min(a[2], b[2], c[2]) < -1
          )
            continue;
          let k = 180 + 75 * Math.cos((3 * a[1]) / h);
          polys.push([
            a[2] + b[2] + c[2],
            a,
            b,
            c,
            "rgb(" +
              [col.r, col.g, col.b].map((x) => Math.round(x * k)).join(",") +
              ")",
          ]);
        }
      });
      polys.sort((a, b) => b[0] - a[0]);
      ctx.lineWidth = 0.65;
      for (let [, a, b, c, color] of polys) {
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.lineTo(c[0], c[1]);
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = color;
        ctx.fill();
        ctx.stroke();
      }
    },
  };
}
export const showCar = () => {
  const d = document.createElement("dialog");
  d.className = "kg-show";
  d.innerHTML =
    '<canvas></canvas><h2>KG <em>07</em></h2><button aria-label="Close car view">×</button><footer><button>Front</button><button>Side</button><button>Rear</button><button>Rotate</button><button>Rev</button></footer><p>Drag to orbit · Scroll to zoom</p>';
  document.body.append(d);
  d.showModal();
  const canvas = d.querySelector("canvas"),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 1, 0.05, 80),
    model = car();
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  let r = gl
      ? new T.WebGLRenderer({ canvas, context: gl, alpha: true })
      : soft(canvas),
    env;
  if (gl) {
    r.setPixelRatio(Math.min(devicePixelRatio, 1.7));
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.3;
    let pm = new T.PMREMGenerator(r),
      room = new RoomEnvironment();
    env = pm.fromScene(room, 0.04);
    scene.environment = env.texture;
    room.dispose();
    pm.dispose();
    let floor = new T.Mesh(
      new T.CircleGeometry(7, 96),
      new T.MeshStandardMaterial({
        color: 0x161412,
        metalness: 0.66,
        roughness: 0.41,
      }),
    );
    floor.name = "floor";
    floor.rotation.x = -pi / 2;
    scene.add(floor);
    for (let j of [3.1, 3.16, 4.6]) {
      let ring = new T.Mesh(
        new T.RingGeometry(j, j + 0.013, 128),
        new T.MeshBasicMaterial({ color: 0xf2b561 }),
      );
      ring.rotation.x = -pi / 2;
      ring.position.y = 0.002;
      scene.add(ring);
    }
    let c = document.createElement("canvas");
    c.width = c.height = 256;
    let ct = c.getContext("2d"),
      g = ct.createRadialGradient(128, 128, 44, 128, 128, 128);
    g.addColorStop(0, "#000");
    g.addColorStop(1, "#0000");
    ct.fillStyle = g;
    ct.fillRect(0, 0, 256, 256);
    let sh = new T.Mesh(
      new T.PlaneGeometry(3.9, 7.3),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(c),
        transparent: true,
      }),
    );
    sh.rotation.x = -pi / 2;
    sh.position.y = 0.004;
    scene.add(sh);
    for (let [x, z, color] of [
      [-3, -3, 0xff991e],
      [3, 1, 0xffedc8],
      [-1, 4, 0xaad1ff],
    ]) {
      let light = new T.PointLight(color, 55);
      light.position.set(x, 3, z);
      scene.add(light);
    }
  }
  scene.add(model);
  let angle = 0.79,
    elev = 0.28,
    zoom = 1,
    drag,
    raf,
    last = 0,
    auto = !matchMedia("(prefers-reduced-motion: reduce)").matches && !!gl,
    dirty = true;
  let [close, front, side, rear, spin, rev] = d.querySelectorAll("button");
  let until = 0;
  const sample = new Audio("/ferrari.mp3");
  sample.volume = 0.45;
  sample.preload = "none";
  rev.onclick = () => {
    sample.currentTime = 9.6;
    sample.play().catch(() => {});
    stop();
    angle = 2.54;
    elev = 0.22;
    zoom = 1;
    until = performance.now() + 1200;
  };
  function stop() {
    auto = false;
    spin.textContent = "Rotate";
    dirty = true;
  }
  spin.textContent = auto ? "Pause" : "Rotate";
  spin.onclick = () => {
    auto = !auto;
    spin.textContent = auto ? "Pause" : "Rotate";
  };
  [front, side, rear].forEach(
    (b, i) =>
      (b.onclick = () => {
        stop();
        angle = (i * pi) / 2;
        elev = 0.2;
        zoom = 1;
      }),
  );
  canvas.onpointerdown = (e) => {
    stop();
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY];
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      angle -= (e.clientX - drag[0]) * 0.009;
      elev = Math.max(
        0.06,
        Math.min(1.5, elev + (e.clientY - drag[1]) * 0.006),
      );
      drag = [e.clientX, e.clientY];
      dirty = true;
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => (drag = null);
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom = Math.max(0.58, Math.min(1.6, zoom + e.deltaY * 0.001));
    dirty = true;
  };
  function resize() {
    camera.aspect = d.clientWidth / d.clientHeight;
    camera.updateProjectionMatrix();
    r.setSize(d.clientWidth, d.clientHeight);
    dirty = true;
  }
  resize();
  window.addEventListener("resize", resize);
  function loop(t) {
    if (auto) angle += Math.min(60, t - last) * 0.00017;
    last = t;
    if (until) {
      model.flame(t < until ? 1.12 : 0);
      dirty = true;
      if (t >= until) {
        until = 0;
        sample.pause();
      }
    }
    if (auto || dirty) {
      let dist = zoom * Math.max(7.7, 9.9 / camera.aspect);
      camera.position.set(
        Math.sin(angle) * dist * Math.cos(elev),
        0.55 + dist * Math.sin(elev),
        Math.cos(angle) * dist * Math.cos(elev),
      );
      camera.lookAt(0, 0.55, 0.1);
      r.render(scene, camera);
      dirty = false;
    }
    raf = requestAnimationFrame(loop);
  }
  loop(0);
  close.onclick = () => d.close();
  d.onclose = () => {
    sample.pause();
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    });
    env?.dispose();
    r.dispose();
    r.forceContextLoss?.();
    d.remove();
  };
};
export const liteTrack = (canvas, ref, places, paint, bike) => {
  let r = soft(canvas),
    scene = new T.Scene(),
    cam = new T.PerspectiveCamera(54, 1, 0.1, 280),
    obj = new T.Group(),
    id;
  scene.add(obj);
  function block(parent, x, y, z, w, h, d, color, rot = 0) {
    let mesh = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshBasicMaterial({ color }),
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = rot;
    parent.add(mesh);
    return mesh;
  }
  for (let j = 0; j < 120; j++) {
    let t = (j * pi) / 60,
      x = Math.cos(t),
      z = Math.sin(t),
      ang = -Math.atan2(68 * z, 46 * x);
    block(scene, 68 * x, 0, 46 * z, 12, 0.07, 4.1, 0x49454a, ang);
    block(scene, 68 * x, 0.05, 46 * z, 0.07, 0.02, 1.2, 0xffe3af, ang);
    if (j % 3 === 0) {
      block(scene, 77 * x, 2.5, 55 * z, 0.15, 5, 0.15, 0x898484);
      block(scene, 77 * x, 5, 55 * z, 1.4, 0.19, 1.4, 0xffde91);
    }
  }
  for (let [x, z, dx, dz, n] of [
    [-57, 21, 3, 0, 39],
    [-30, -35, 0, 3, 22],
    [-45, -25, 3, 0, 31],
    [35, -34, 0, 3, 22],
    [0, 21, 0, 3, 14],
  ])
    for (let j = 0; j < n; j++)
      block(
        scene,
        x + j * dx,
        0,
        z + j * dz,
        dx ? 3.1 : 13,
        0.06,
        dz ? 3.1 : 13,
        0x49454a,
      );
  for (let p of places) {
    let [x, z] = p.building;
    block(scene, x, 2.5, z, 16, 5, 11, 0x564535);
    block(scene, x, 5, z, 16.4, 0.25, 11.4, 0xffbb54);
    block(scene, x, 2, z, 16.1, 0.85, 11.1, 0xfed396);
    for (let j = 0; j < 16; j++)
      block(
        scene,
        p.x + 5 * Math.sin((j * pi) / 8),
        0.13,
        p.z + 5 * Math.cos((j * pi) / 8),
        0.5,
        0.15,
        0.5,
        p.color,
      );
  }
  for (let j = 0; j < 48; j++) {
    let t = (j * pi) / 24;
    block(
      scene,
      124 * Math.cos(t),
      0,
      110 * Math.sin(t),
      12,
      10 + 35 * Math.sin(j) ** 2,
      10,
      0x28212b,
    );
  }
  block(scene, -2, 1, 0, 16, 2, 14, 0x544230);
  block(obj, 0, 0.45, 0, 0.85, 0.6, 4, paint);
  block(obj, 0, 0.78, 0.1, 0.51, 0.48, 0.62, 0xffcd63);
  if (!bike) {
    for (let s of [-1, 1]) {
      block(obj, s * 0.56, 0.39, 0, 0.58, 0.46, 2, paint);
      block(obj, s * 0.48, 0.65, -1.81, 0.09, 0.92, 0.18, 0xd69030);
    }
    block(obj, 0, 1.12, -1.81, 2, 0.23, 0.48, 0x302420);
    block(obj, 0, 1.24, -1.81, 2, 0.03, 0.48, 0xffc45a);
    block(obj, 0, 0.15, 2, 2, 0.16, 0.4, 0xd69934);
  }
  block(obj, 0, 0.42, -2.02, 0.22, 0.16, 0.07, 0xff3011);
  for (let x of bike ? [0] : [-0.93, 0.93])
    for (let z of [-1.46, 1.46]) {
      let m = new T.Mesh(
        new T.CylinderGeometry(0.45, 0.45, 0.45, 14),
        new T.MeshBasicMaterial({ color: 0x131116 }),
      );
      m.rotation.z = pi / 2;
      m.position.set(x, 0.46, z);
      obj.add(m);
    }
  function resize() {
    let w = canvas.clientWidth,
      h = canvas.clientHeight;
    r.setSize(w, h);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);
  const fire = exhaust(obj);
  function draw() {
    let v = ref.current;
    fire(bike ? 0 : v.flame);
    obj.position.set(v.x, v.y + 0.05, v.z);
    obj.rotation.y = v.heading;
    let x = Math.sin(v.heading),
      z = Math.cos(v.heading),
      d = cam.aspect < 0.9 ? 9 : 7;
    cam.position.set(v.x - x * d, v.y + 3.45, v.z - z * d);
    cam.lookAt(v.x + x * 4, 0.6, v.z + z * 4);
    r.render(scene, cam);
    id = requestAnimationFrame(draw);
  }
  draw();
  return () => {
    cancelAnimationFrame(id);
    window.removeEventListener("resize", resize);
  };
};
