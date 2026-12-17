// Animated 3D birds (storks, parrots and a bluebird) flying across the page background.
// Models from the three.js examples (MIT, by mirada / ro.me), embedded in models/bird-models.js.
// The bluebird is the parrot model reshaped in code (toBluebird), so it needs no extra file.
(function () {
  // model: which bird; scale: size; y: height (-1 bottom .. 1 top of view);
  // z: depth (negative = further away); speed: screen-widths per second (roughly);
  // flap: wing-beat speed; offset: where the bird starts each pass, at or behind the
  // left edge (0 = just off-screen, negative = further back, so it enters later)
  // y, speed and offset are starting points: every pass varies them (see planPass).
  const FLOCK = [
    { model: "stork", scale: 0.6, y: 0.55, z: 0, speed: 0.032, flap: 1.0, offset: 0 },
    { model: "stork", scale: 0.45, y: 0.42, z: -250, speed: 0.032, flap: 1.15, offset: -0.08 },
    { model: "parrot", scale: 0.45, y: 0.3, z: -150, speed: 0.045, flap: 1.4, offset: -0.1 },
    { model: "parrot", scale: 0.35, y: 0.22, z: -350, speed: 0.045, flap: 1.55, offset: -0.17 },
    { model: "bluebird", scale: 0.36, y: 0.15, z: 0, speed: 0.05, flap: 2.4, offset: -0.05 },
  ];

  // The sky stays empty for FIRST_PAUSE_SECONDS after the page opens, then for
  // PAUSE_SECONDS after each flock has flown off the right edge.
  const FIRST_PAUSE_SECONDS = 18;
  const PAUSE_SECONDS = 8;

  // How much each pass differs from the last
  const HEIGHT_SHIFT = [-0.5, 0.25]; // moves a whole pair down or up
  const SPEED_FACTOR = [0.8, 1.35]; // a lazy pass or a brisk one
  const LATE_START = [0, 0.15]; // how much later a pair enters
  const HEIGHT_LIMITS = [-0.35, 0.8]; // stay below the header, above the page bottom

  function between(range) {
    return range[0] + Math.random() * (range[1] - range[0]);
  }

  // New height, speed and start for every bird. Birds of one kind share the big
  // changes, so each pair still flies together, plus a small wobble of their own.
  function planPass(birds) {
    const pairs = {};
    birds.forEach(function (b) {
      const pair = pairs[b.s.model] || (pairs[b.s.model] = {
        height: between(HEIGHT_SHIFT),
        speed: between(SPEED_FACTOR),
        late: between(LATE_START),
      });
      const y = b.s.y + pair.height + between([-0.05, 0.05]);
      b.y = Math.max(HEIGHT_LIMITS[0], Math.min(HEIGHT_LIMITS[1], y));
      b.speed = b.s.speed * pair.speed;
      b.progress = b.s.offset - pair.late - between([0, 0.03]);
    });
  }

  // Turns a parrot mesh into an eastern bluebird: short tail, small beak, rounder
  // body, and blue, rust and white feathers. The wing animation stays untouched,
  // so the bluebird flaps exactly as the sculpted model does.
  function toBluebird(mesh) {
    const g = mesh.geometry.toNonIndexed(); // lets every face have its own color
    const pos = g.attributes.position;
    const morphs = g.morphAttributes.position;
    const BODY = 7; // anything further than this from the middle is wing

    function reshape(v) {
      const middle = Math.max(0, 1 - Math.abs(v.x) / (BODY * 1.6)); // 1 at the spine, 0 on the wings
      if (v.z < -24 && Math.abs(v.x) < 12) v.z = -24 + (v.z + 24) * 0.32; // tail
      if (v.z > 17 && Math.abs(v.x) < BODY) { // beak
        const k = Math.min(1, (v.z - 17) / 5);
        v.x *= 1 - 0.55 * k;
        v.y = 2 + (v.y - 2) * (1 - 0.55 * k);
      }
      const plump = middle * Math.max(0, 1 - Math.abs(v.z - 1) / 20);
      v.x *= 1 + 0.35 * plump;
      v.y = 1 + (v.y - 1) * (1 + 0.35 * plump);
      return v;
    }

    // Color from the original shape, face by face
    const BLUE = new THREE.Color(0x2f7fe0).convertSRGBToLinear();
    const DEEP = new THREE.Color(0x1d4f9e).convertSRGBToLinear();
    const RUST = new THREE.Color(0xc8622d).convertSRGBToLinear();
    const WHITE = new THREE.Color(0xf4efe6).convertSRGBToLinear();
    const UNDER = new THREE.Color(0x9fb4cc).convertSRGBToLinear();
    const DARK = new THREE.Color(0x2a2a30).convertSRGBToLinear();
    const colors = new Float32Array(pos.count * 3);
    const p = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    const old = g.attributes.color;
    for (let f = 0; f < pos.count; f += 3) {
      p.forEach(function (v, k) { v.fromBufferAttribute(pos, f + k); });
      const mid = p[0].clone().add(p[1]).add(p[2]).divideScalar(3);
      const up = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).normalize().y;
      const isRed = old.getX(f) > 0.5 && old.getY(f) < 0.1;
      const isDark = old.getX(f) < 0.2 && old.getZ(f) < 0.15;
      let c;
      if (isDark || mid.z > 20) c = DARK; // eyes, legs, beak
      else if (Math.abs(mid.x) > BODY) c = isRed && up < 0 ? UNDER : Math.abs(mid.x) > 26 ? DEEP : BLUE;
      else if (up > -0.15 || mid.z < -22) c = BLUE;
      else c = mid.z > -3 && mid.z < 15 ? RUST : mid.z >= 15 ? BLUE : WHITE;
      for (let k = 0; k < 3; k++) c.toArray(colors, (f + k) * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Reshape the resting pose and every animation frame. Frames are stored as
    // offsets from the resting pose, so reshape the full pose, then subtract.
    const rest = new THREE.Vector3(), frame = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      reshape(rest.set(x, y, z));
      pos.setXYZ(i, rest.x, rest.y, rest.z);
      morphs.forEach(function (m) {
        reshape(frame.set(x + m.getX(i), y + m.getY(i), z + m.getZ(i))).sub(rest);
        m.setXYZ(i, frame.x, frame.y, frame.z);
      });
    }
    mesh.geometry = g;
  }

  function init() {
    const container = document.getElementById("sky-birds");
    if (!container || typeof THREE === "undefined" || !THREE.GLTFLoader || !window.BIRD_MODELS) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (err) {
      return; // no WebGL: just skip the birds
    }
    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 1, 5000);
    camera.position.set(0, 0, 1000);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.0));
    const sun = new THREE.DirectionalLight(0xffffff, 0.9);
    sun.position.set(-1, 1.5, 1);
    scene.add(sun);

    // Visible half-width/height of the view at z = 0
    function viewHalf() {
      const h = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      return { w: h * camera.aspect, h: h };
    }

    const birds = [];
    const loader = new THREE.GLTFLoader();
    FLOCK.forEach(function (s) {
      const source = s.model === "bluebird" ? "parrot" : s.model;
      loader.load(window.BIRD_MODELS[source], function (gltf) {
        const mesh = gltf.scene.children[0];
        if (s.model === "bluebird") toBluebird(mesh);
        mesh.scale.setScalar(s.scale);
        const mixer = new THREE.AnimationMixer(mesh);
        const action = mixer.clipAction(gltf.animations[0]);
        action.timeScale = s.flap;
        action.startAt(-Math.random());
        action.play();
        mesh.visible = false; // joins the next pass
        scene.add(mesh);
        birds.push({ mesh: mesh, mixer: mixer, s: s, y: s.y, speed: s.speed, progress: s.offset, active: false });
      }, undefined, function (err) {
        console.warn("[birds] could not load model", err);
      });
    });

    const clock = new THREE.Clock();
    let running = true;
    let flying = false; // false: empty sky, counting down to the next pass
    let waitLeft = FIRST_PAUSE_SECONDS;

    function startPass() {
      flying = true;
      planPass(birds);
      birds.forEach(function (b) {
        b.active = true;
        b.mesh.visible = true;
      });
    }

    function animate() {
      if (!running) return;
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.1);
      const t = clock.elapsedTime;
      const half = viewHalf();

      if (!flying) {
        waitLeft -= dt;
        if (waitLeft <= 0 && birds.length) startPass();
      }

      birds.forEach(function (b, i) {
        if (!b.active) return;
        b.mixer.update(dt);
        b.progress += b.speed * dt;
        if (b.progress >= 1) {
          // off the right edge: this bird is done for this pass
          b.active = false;
          b.mesh.visible = false;
          return;
        }
        // depth-aware edges so birds start and end fully off-screen
        const depthScale = (camera.position.z - b.s.z) / camera.position.z;
        const edge = half.w * depthScale + 200;
        b.mesh.position.x = -edge + b.progress * edge * 2;
        b.mesh.position.y = half.h * depthScale * b.y + Math.sin(t * 0.6 + i * 2) * 25;
        b.mesh.position.z = b.s.z;
        // face the direction of travel, with a slight bank as they rise and fall
        b.mesh.rotation.y = Math.PI / 2;
        b.mesh.rotation.z = Math.cos(t * 0.6 + i * 2) * 0.08;
      });

      if (flying && !birds.some(function (b) { return b.active; })) {
        flying = false;
        waitLeft = PAUSE_SECONDS;
      }

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Pause when the tab is hidden to save battery
    document.addEventListener("visibilitychange", function () {
      const wasRunning = running;
      running = !document.hidden;
      if (running && !wasRunning) {
        clock.getDelta();
        animate();
      }
    });
  }

  let tries = 0;
  function waitForThree() {
    if (typeof THREE !== "undefined" && THREE.GLTFLoader) init();
    else if (++tries < 100) setTimeout(waitForThree, 100);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", waitForThree);
  else waitForThree();
})();
