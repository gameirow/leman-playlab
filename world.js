/* ==========================================================================
   Léman PlayLab: Continuous Lush Green Swiss Alpine Valley & Lake Léman
   - Sculpted green meadows, rolling foothills & multi-ridge Alpine mountains
   - Lake Léman nestled in the center of the valley with animated contours
   - Geneva's iconic stone Jetée walkway with lamps leading to the Jet d'Eau
   - Winding trails, pine forests, wildflowers, red cable car & Swiss plane
   - Rich Alpine Night Mode: crescent moon, stars, lit Jet d'Eau & pier lamps
   ========================================================================== */

window.createAlpineWorld = function createAlpineWorld(canvas, stops, callbacks) {
  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const DAY_SKY = new THREE.Color(0x6da9d8);
  const NIGHT_SKY = new THREE.Color(0x091128);
  scene.background = DAY_SKY.clone();
  scene.fog = new THREE.FogExp2(0x6da9d8, 0.0058);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.5, 460);

  // Lighting + Real Soft Shadows (calm, balanced alpine daylight)
  const hemi = new THREE.HemisphereLight(0xeef6ff, 0x2f5a3e, 0.56);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1d6, 0.74);
  sun.position.set(42, 58, 34);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -68, right: 68, top: 68, bottom: -68, near: 10, far: 190 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const moonLight = new THREE.DirectionalLight(0x6e9eff, 0.0);
  moonLight.position.set(-38, 46, -28);
  scene.add(moonLight);

  // Subtle 4-band cel-shading gradient for painterly storybook feel
  const toonMap = (() => {
    const data = new Uint8Array([105, 165, 215, 255]);
    const tex = new THREE.DataTexture(data, 4, 1, THREE.LuminanceFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  })();

  const INK_COLOR = 0x14204f;
  const lineMat = new THREE.LineBasicMaterial({ color: INK_COLOR, transparent: true, opacity: 0.42 });
  const glowWindows = [];
  const lampLights = [];
  const animatedProps = [];

  function toonMat(hex, extra = {}) {
    return new THREE.MeshToonMaterial(Object.assign({ color: hex, gradientMap: toonMap }, extra));
  }

  function addOutlined(parent, geo, mat, opts = {}) {
    const mesh = new THREE.Mesh(geo, mat);
    if (opts.pos) mesh.position.set(...opts.pos);
    if (opts.rot) mesh.rotation.set(...opts.rot);
    if (opts.scale) mesh.scale.set(...opts.scale);
    if (opts.shadow !== false) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    if (opts.edge !== false) {
      const edges = new THREE.EdgesGeometry(geo, opts.threshold || 26);
      mesh.add(new THREE.LineSegments(edges, lineMat));
    }
    parent.add(mesh);
    return mesh;
  }

  // ---------- Deterministic Smooth Noise for Organic Valley & Peaks ----------
  function hash2(x, z) {
    const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }
  function vnoise(x, z) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const fx = x - ix, fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
    const a = hash2(ix, iz), b = hash2(ix + 1, iz);
    const c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  }
  function fbm(x, z) {
    return vnoise(x, z) * 0.55 + vnoise(x * 2.1, z * 2.1) * 0.3 + vnoise(x * 4.3, z * 4.3) * 0.15;
  }

  // Organic Lake Léman crescent mask: returns < 0 inside lake, > 0 on land
  function lakeSignedDist(x, z) {
    // Gently curved Geneva-lake crescent centered near (0, 0)
    const curveZ = z + Math.sin(x * 0.085) * 3.4 - 0.5;
    const rx = 20.5, rz = 13.8;
    const d = Math.hypot(x / rx, curveZ / rz) - 1.0;
    const wob = (vnoise(x * 0.14 + 5, z * 0.14 - 3) - 0.5) * 0.16;
    return (d + wob) * 16.0;
  }

  // Continuous valley heightfield (lake bed < 0, lush rolling green valley, rising alpine rim)
  function valleyHeight(x, z) {
    const ld = lakeSignedDist(x, z);
    if (ld < -2.2) return -2.2;
    // Smooth lakeside shore transition
    const shore = Math.max(0, Math.min(1, (ld + 2.2) / 5.2));
    const smoothShore = shore * shore * (3 - 2 * shore);
    let h = -2.2 + smoothShore * 3.35; // gently rises to ~1.15m lush lakeside meadow

    // Gentle green rolling hills beyond the shoreline
    const hillNoise = (fbm(x * 0.045 + 10, z * 0.045 + 10) - 0.35) * 3.6;
    const landFactor = Math.max(0, Math.min(1, (ld - 2.0) / 14.0));
    h += hillNoise * landFactor;

    // Sculpted distant alpine mountain ring around the entire valley
    const radial = Math.hypot(x, z);
    if (radial > 44) {
      const t = Math.min(1, (radial - 44) / 52);
      const ridge = Math.pow(t, 1.55) * (20 + fbm(x * 0.055, z * 0.055) * 24);
      h += ridge;
    }

    // Flatten cozy plateau terraces slightly at each of the 6 stop bases
    for (let i = 1; i < stops.length; i++) {
      const sx = stops[i].worldPos[0], sz = stops[i].worldPos[1];
      const sd = Math.hypot(x - sx, z - sz);
      if (sd < 10.5) {
        const w = 1 - Math.max(0, (sd - 4.5) / 6.0);
        const sw = w * w * (3 - 2 * w);
        const targetPlateau = stops[i].baseH || 3.4;
        h = h * (1 - sw) + targetPlateau * sw;
      }
    }
    return h;
  }

  // ---------- Continuous Green Alpine Valley Terrain Mesh ----------
  const TSIZE = 220, TSEGS = 148;
  const terrainGeo = new THREE.PlaneGeometry(TSIZE, TSIZE, TSEGS, TSEGS);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const cSand = new THREE.Color(0xd6cab0);
  const cMeadow1 = new THREE.Color(0x4c8f52);
  const cMeadow2 = new THREE.Color(0x3a7446);
  const cPineSlope = new THREE.Color(0x316244);
  const cRock = new THREE.Color(0x6e798b);
  const cSnow = new THREE.Color(0xe8edf3);
  const cBed = new THREE.Color(0x1f6278);
  const tmpC = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i), z = posAttr.getZ(i);
    const y = valleyHeight(x, z);
    posAttr.setY(i, y);

    const n = fbm(x * 0.08, z * 0.08);
    if (y < -0.25) {
      tmpC.copy(cBed);
    } else if (y < 0.65) {
      tmpC.copy(cSand).lerp(cMeadow1, Math.max(0, (y + 0.1) / 0.75));
    } else if (y < 6.8) {
      tmpC.copy(cMeadow1).lerp(cMeadow2, n);
    } else if (y < 13.5) {
      tmpC.copy(cPineSlope).lerp(cRock, (y - 6.8) / 6.7);
    } else if (y < 18.5) {
      tmpC.copy(cRock).lerp(cSnow, (y - 13.5) / 5.0);
    } else {
      tmpC.copy(cSnow);
    }
    colors[i * 3] = tmpC.r;
    colors[i * 3 + 1] = tmpC.g;
    colors[i * 3 + 2] = tmpC.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  // Load Nano Banana painterly meadow texture and blend strictly onto the green valley slopes
  const texLoader = new THREE.TextureLoader();
  const terrainMat = new THREE.MeshToonMaterial({
    vertexColors: true,
    gradientMap: toonMap,
  });
  const meadowTex = texLoader.load('./media/tex-meadow.jpg');
  meadowTex.wrapS = meadowTex.wrapT = THREE.RepeatWrapping;
  meadowTex.repeat.set(16, 16);
  meadowTex.encoding = THREE.sRGBEncoding;

  terrainMat.onBeforeCompile = (shader) => {
    shader.uniforms.uMeadowTex = { value: meadowTex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTerrainWorld;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTerrainWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uMeadowTex;\nvarying vec3 vTerrainWorld;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float mMask = smoothstep(0.45, 1.35, vTerrainWorld.y) * (1.0 - smoothstep(6.2, 10.5, vTerrainWorld.y));
        vec3 mSample = texture2D(uMeadowTex, vTerrainWorld.xz * 0.065).rgb * 0.76;
        diffuseColor.rgb = mix(diffuseColor.rgb, mSample, mMask * 0.92);`
      );
  };

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  scene.add(terrainMesh);

  // ---------- Lake Léman Water Surface (Nestled Strictly Inside the Basin!) ----------
  const waterUniforms = {
    uTime: { value: 0 },
    uNight: { value: 0 },
  };
  const waterGeo = new THREE.PlaneGeometry(58, 44, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    transparent: true,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uNight;
      varying vec3 vWorld;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = vWorld.xz;
        float distJet = length(p - vec2(0.0, 0.0));

        vec3 deepDay = vec3(0.11, 0.54, 0.72);
        vec3 midDay  = vec3(0.24, 0.74, 0.84);
        vec3 deepNgt = vec3(0.04, 0.11, 0.26);
        vec3 midNgt  = vec3(0.09, 0.24, 0.44);

        float n1 = noise(p * 0.14 + vec2(uTime * 0.2, -uTime * 0.14));
        float n2 = noise(p * 0.28 - vec2(uTime * 0.12, uTime * 0.18));
        float field = n1 * 0.65 + n2 * 0.35;

        float contour = abs(fract(field * 5.2) - 0.5);
        float line = 1.0 - smoothstep(0.0, 0.055, contour);

        // Concentric ripples radiating from Jet d'Eau
        float ring = smoothstep(0.82, 0.97, sin(distJet * 1.5 - uTime * 2.4)) * smoothstep(13.0, 1.2, distJet);

        // Moon & Jet d'Eau shimmer on the lake at night
        float glowCenter = exp(-distJet * 0.18) * uNight * 0.42;

        vec3 col = mix(mix(deepDay, deepNgt, uNight), mix(midDay, midNgt, uNight), smoothstep(0.2, 0.82, field));
        vec3 lineCol = mix(vec3(0.88, 0.98, 1.0), vec3(0.38, 0.60, 0.86), uNight);
        col = mix(col, lineCol, line * (0.34 - uNight * 0.1));
        col = mix(col, vec3(0.95, 0.99, 1.0), ring * 0.5);
        col += vec3(0.65, 0.82, 1.0) * glowCenter;

        // Sunlit & starlit water sparkles
        float sp = smoothstep(0.962, 0.995, noise(p * 1.15 + vec2(uTime * 0.95, uTime * 0.55)));
        col += vec3(1.0) * sp * (0.58 - uNight * 0.18);

        gl_FragColor = vec4(col, 0.94);
      }
    `,
  });
  const lake = new THREE.Mesh(waterGeo, waterMat);
  lake.position.y = 0.05;
  scene.add(lake);

  // ---------- Geneva's Iconic Jetée des Eaux-Vives (Stone Walkway + Lamps + Jet d'Eau!) ----------
  const jetee = new THREE.Group();
  const stoneMat = toonMat(0xe5e1d8);
  const stoneTrim = toonMat(0xcac4b8);
  const postMat = toonMat(0x222c44);

  // Main stone pier stretching from the southern green promenade (z = 16) right out to the Jet d'Eau (z = 0)
  addOutlined(jetee, new THREE.BoxGeometry(2.8, 0.72, 17.5), stoneMat, { pos: [0, 0.36, 8.75] });
  // Crisp stone kerbs along both sides of the walk path
  addOutlined(jetee, new THREE.BoxGeometry(0.24, 0.22, 17.5), stoneTrim, { pos: [-1.32, 0.8, 8.75], edge: false });
  addOutlined(jetee, new THREE.BoxGeometry(0.24, 0.22, 17.5), stoneTrim, { pos: [1.32, 0.8, 8.75], edge: false });
  // Circular viewing plaza at the tip surrounding the Jet d'Eau nozzle
  addOutlined(jetee, new THREE.CylinderGeometry(2.6, 3.0, 0.82, 12), stoneMat, { pos: [0, 0.4, 0] });
  addOutlined(jetee, new THREE.CylinderGeometry(1.2, 1.5, 0.45, 10), stoneTrim, { pos: [0, 0.92, 0] });

  // Cozy Swiss promenade lamps lining the Jetée walkway (glow warm gold at night!)
  function addLampPost(parent, x, y, z) {
    const lp = new THREE.Group();
    lp.position.set(x, y, z);
    addOutlined(lp, new THREE.CylinderGeometry(0.055, 0.075, 1.85, 6), postMat, { pos: [0, 0.92, 0], edge: false });
    const bulbMat = makeWindowMat();
    addOutlined(lp, new THREE.SphereGeometry(0.18, 8, 6), bulbMat, { pos: [0, 1.92, 0], edge: false, shadow: false });
    parent.add(lp);
  }
  [3.4, 7.6, 11.8, 15.6].forEach((z, idx) => {
    addLampPost(jetee, -1.18, 0.75, z);
    addLampPost(jetee, 1.18, 0.75, z);
    if (idx === 1 || idx === 2) {
      // Tiny red lakeside benches along the walkway
      addOutlined(jetee, new THREE.BoxGeometry(0.38, 0.24, 1.1), toonMat(0xc84b31), { pos: [idx === 1 ? -0.9 : 0.9, 0.86, z - 1.8], edge: false });
    }
  });

  // Warm point light for the illuminated Jetée & Jet d'Eau at night
  const jetNightLight = new THREE.PointLight(0xffd27a, 0, 26);
  jetNightLight.position.set(0, 4.5, 3.5);
  jetee.add(jetNightLight);
  lampLights.push(jetNightLight);

  // Jet d'Eau towering sparkling water plume
  const jetCount = 115;
  const dropGeo = new THREE.IcosahedronGeometry(0.27, 0);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xf6fcff, transparent: true, opacity: 0.92 });
  const jetDrops = [];
  for (let i = 0; i < jetCount; i++) {
    const m = new THREE.Mesh(dropGeo, dropMat);
    jetDrops.push({ mesh: m, phase: i / jetCount, spread: (Math.random() - 0.5) * 0.95, angle: Math.random() * Math.PI * 2 });
    jetee.add(m);
  }

  // Cute tiny white-and-red Geneva sailboat moored peacefully on the lake
  const boat = new THREE.Group();
  boat.position.set(-8.5, 0.2, 4.5);
  addOutlined(boat, new THREE.BoxGeometry(1.0, 0.45, 2.3), toonMat(0xf4f5f6), { pos: [0, 0.12, 0] });
  addOutlined(boat, new THREE.BoxGeometry(1.04, 0.14, 2.34), toonMat(0xe03a2b), { pos: [0, 0.28, 0], edge: false });
  addOutlined(boat, new THREE.CylinderGeometry(0.04, 0.05, 2.5, 5), postMat, { pos: [0, 1.4, 0.1], edge: false });
  const sail = addOutlined(boat, new THREE.ConeGeometry(0.9, 2.0, 3), toonMat(0xfffaf0), { pos: [0, 1.45, -0.15], scale: [0.22, 1, 1] });
  animatedProps.push((t) => {
    boat.position.y = 0.22 + Math.sin(t * 1.8) * 0.08;
    boat.rotation.z = Math.sin(t * 1.4) * 0.06;
    boat.position.x = -8.5 + Math.cos(t * 0.25) * 1.4;
    sail.rotation.y = Math.sin(t * 1.2) * 0.12;
  });
  scene.add(boat);
  scene.add(jetee);

  // ---------- Winding Alpine Footpaths (Connecting Lakeside Promenade to Every Peak!) ----------
  const pathMat = toonMat(0xdfd3b8);
  function addTrail(points) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, z]) => new THREE.Vector3(x, Math.max(0.32, valleyHeight(x, z) + 0.14), z))
    );
    const samples = curve.getPoints(26);
    for (let i = 0; i < samples.length; i++) {
      const p = samples[i];
      if (p.y < 0.28) continue;
      const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 0.12, 7), pathMat);
      stone.position.set(p.x, p.y, p.z);
      stone.receiveShadow = true;
      scene.add(stone);
    }
  }
  // Promenade loop around south shore + paths up to each mountain peak
  addTrail([[0, 17], [-9, 18.5], [-19, 17.5], [-26, 15]]);
  addTrail([[0, 17], [9, 18.5], [19, 17.5], [26, 15]]);
  addTrail([[0, 17], [0, 23], [0, 28]]);
  addTrail([[-26, 15], [-29, 2], [-28, -14]]);
  addTrail([[26, 15], [29, 2], [28, -14]]);
  addTrail([[-28, -14], [-15, -24], [0, -29]]);
  addTrail([[28, -14], [15, -24], [0, -29]]);

  // ---------- Helpers: Pine Trees, Wildflowers, Chalets & Swiss Flags ----------
  const trunkMat = toonMat(0x6b442a);
  const pineLight = toonMat(0x2f7d53);
  const pineDark = toonMat(0x1f593c);
  const snowMat = toonMat(0xebeef3);

  function makePine(scale = 1, snowy = false) {
    const g = new THREE.Group();
    addOutlined(g, new THREE.CylinderGeometry(0.13 * scale, 0.2 * scale, 0.85 * scale, 5), trunkMat, { pos: [0, 0.42 * scale, 0], edge: false });
    addOutlined(g, new THREE.ConeGeometry(0.88 * scale, 1.55 * scale, 6), pineDark, { pos: [0, 1.38 * scale, 0], threshold: 35 });
    addOutlined(g, new THREE.ConeGeometry(0.66 * scale, 1.35 * scale, 6), pineLight, { pos: [0, 2.22 * scale, 0], threshold: 35 });
    if (snowy) {
      addOutlined(g, new THREE.ConeGeometry(0.36 * scale, 0.65 * scale, 6), snowMat, { pos: [0, 2.75 * scale, 0], edge: false });
    }
    return g;
  }

  function makeWindowMat() {
    const m = new THREE.MeshBasicMaterial({ color: 0x3b4d78 });
    glowWindows.push(m);
    return m;
  }

  // Scatter lush pine groves & wildflowers across the green valley meadows
  const flowerColors = [0xfff5c0, 0xffffff, 0xff9ec4, 0x99d6ff];
  const flowerGeo = new THREE.IcosahedronGeometry(0.18, 0);
  for (let i = 0; i < 115; i++) {
    const ang = (i / 115) * Math.PI * 2 + hash2(i, 3) * 0.4;
    const rad = 21 + hash2(i, 9) * 34;
    const tx = Math.cos(ang) * rad;
    const tz = Math.sin(ang) * rad;
    const ld = lakeSignedDist(tx, tz);
    if (ld < 3.2) continue;
    // Keep clear of mountain landmark centers and the Jetée promenade
    if (Math.abs(tx) < 3.4 && tz > 0 && tz < 20) continue;
    let tooClose = false;
    for (let s = 1; s < stops.length; s++) {
      if (Math.hypot(tx - stops[s].worldPos[0], tz - stops[s].worldPos[1]) < 6.8) { tooClose = true; break; }
    }
    if (tooClose) continue;
    const ty = valleyHeight(tx, tz);
    if (ty > 0.7 && ty < 12.5) {
      const p = makePine(0.75 + hash2(i, 17) * 0.55, ty > 7.5);
      p.position.set(tx, ty - 0.1, tz);
      scene.add(p);
    }
  }
  // Wildflower clusters in foreground meadows
  for (let i = 0; i < 75; i++) {
    const fx = (hash2(i, 41) - 0.5) * 62;
    const fz = (hash2(i, 53) - 0.5) * 56;
    if (lakeSignedDist(fx, fz) < 2.6) continue;
    const fy = valleyHeight(fx, fz);
    if (fy > 0.6 && fy < 5.5) {
      const fm = new THREE.Mesh(flowerGeo, new THREE.MeshBasicMaterial({ color: flowerColors[i % flowerColors.length] }));
      fm.position.set(fx, fy + 0.14, fz);
      scene.add(fm);
    }
  }

  // ---------- Procedurally Sculpted Varied Alpine Mountain Builder (No Repetitive Cones!) ----------
  function makeSculptedPeak(opts) {
    const radSegs = 28;
    const hSegs = 14;
    const baseR = opts.radius || 7.5;
    const height = opts.height || 10.5;
    const ridges = opts.ridges || 5;
    const seed = opts.seed || 1.0;
    const leanX = opts.leanX || 0;
    const leanZ = opts.leanZ || 0;
    const flatTop = opts.flatTop || 0; // 0 = sharp Matterhorn summit, >0 = alpine ridge/plateau
    const snowLine = opts.snowLine ?? 0.56;
    const rockHex = opts.rockColor || 0x6f7b8e;
    const rockDarkHex = opts.rockDark || 0x515c70;
    const grassHex = opts.grassColor || 0x4b8a53;
    const snowHex = opts.snowColor || 0xedf2f7;

    const geom = new THREE.BufferGeometry();
    const verts = [];
    const cols = [];
    const indices = [];

    const cGrass = new THREE.Color(grassHex);
    const cRock = new THREE.Color(rockHex);
    const cRockDark = new THREE.Color(rockDarkHex);
    const cSnow = new THREE.Color(snowHex);
    const tmp = new THREE.Color();

    for (let iy = 0; iy <= hSegs; iy++) {
      const t = iy / hSegs; // 0 = base, 1 = summit
      const easeH = Math.pow(t, opts.slopePow || 1.05);
      const y = easeH * height;
      const baseShrink = flatTop > 0
        ? (1 - t) * (1 - flatTop) + flatTop * Math.cos(t * Math.PI * 0.5)
        : Math.pow(1 - t, opts.taper || 0.88);

      for (let ix = 0; ix <= radSegs; ix++) {
        const u = ix / radSegs;
        const ang = u * Math.PI * 2;

        // Sharp alpine arête ridges + organic crag noise
        const ridgeWave = Math.abs(Math.cos(ang * ridges * 0.5 + seed));
        const subRidge = Math.sin(ang * (ridges + 2) + seed * 2.3) * 0.5 + 0.5;
        const crag = vnoise(Math.cos(ang) * 2.2 + seed * 3.1 + t * 2.8, Math.sin(ang) * 2.2 - seed * 1.9 + t * 2.8);
        const ridgeBoost = (0.72 + ridgeWave * 0.34 + subRidge * 0.14) * (0.86 + crag * 0.28);

        const r = baseR * baseShrink * ridgeBoost * (1 - t * 0.04);
        const lx = leanX * Math.pow(t, 1.5);
        const lz = leanZ * Math.pow(t, 1.5);
        const vx = Math.cos(ang) * r + lx;
        const vz = Math.sin(ang) * r + lz;
        const vy = y + (t > 0.1 && t < 0.96 ? (crag - 0.5) * 0.65 * (1 - t * 0.3) : 0);
        verts.push(vx, vy, vz);

        // Organic elevation + ridge-crevice coloring (grass -> layered granite -> windswept snow)
        const snowThresh = snowLine + (crag - 0.5) * 0.16 - ridgeWave * 0.08;
        if (t < 0.24) {
          tmp.copy(cGrass).lerp(cRock, Math.max(0, (t - 0.12) / 0.12));
        } else if (t < snowThresh) {
          tmp.copy(cRockDark).lerp(cRock, 0.35 + ridgeWave * 0.65);
        } else {
          const sf = Math.min(1, (t - snowThresh) / 0.12);
          tmp.copy(cRock).lerp(cSnow, sf);
        }
        cols.push(tmp.r, tmp.g, tmp.b);
      }
    }

    const row = radSegs + 1;
    for (let iy = 0; iy < hSegs; iy++) {
      for (let ix = 0; ix < radSegs; ix++) {
        const a = iy * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geom.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    geom.setIndex(indices);
    geom.computeVertexNormals();

    const mat = new THREE.MeshToonMaterial({
      vertexColors: true,
      gradientMap: toonMap,
      flatShading: true,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // Sculpted natural rocky terrace + varied mountain formations for each stop
  function buildMountainPeak(cfg) {
    const g = new THREE.Group();
    const baseY = valleyHeight(cfg.pos[0], cfg.pos[1]);
    g.position.set(cfg.pos[0], baseY - 0.45, cfg.pos[1]);

    // Organic sculpted stone/meadow terrace pad (varies per mountain instead of identical cylinders)
    const pad = makeSculptedPeak({
      radius: cfg.topR * 1.48,
      height: cfg.rockH + 1.0,
      ridges: cfg.padRidges || 6,
      seed: cfg.seed * 1.7,
      flatTop: 0.72,
      taper: 0.35,
      snowLine: 1.5, // no snow on the low building terrace
      rockColor: cfg.rockColor || 0x7c8696,
      rockDark: 0x5b6578,
      grassColor: cfg.meadowColor || 0x4c8e54,
    });
    g.add(pad);

    // Build custom cluster of distinct alpine peaks behind the terrace
    (cfg.peaks || []).forEach((pk) => {
      const m = makeSculptedPeak(pk);
      m.position.set(pk.offset[0], pk.offset[1] || 0, pk.offset[2]);
      g.add(m);
    });

    // Organic pine clusters tucked along the lower meadow shoulders
    const pineCount = cfg.pineCount ?? 6;
    for (let i = 0; i < pineCount; i++) {
      const a = (i / pineCount) * Math.PI * 2 + cfg.seed * 0.7;
      const r = cfg.topR * (1.28 + hash2(i, cfg.seed) * 0.32);
      const pt = makePine(0.7 + hash2(i + 5, cfg.seed) * 0.42, cfg.snowTrees && i % 2 === 0);
      pt.position.set(Math.cos(a) * r, 0.55, Math.sin(a) * r);
      g.add(pt);
    }

    // Warm night accent light on each peak
    const pl = new THREE.PointLight(cfg.nightGlow || 0xffd078, 0, 20);
    pl.position.set(0, cfg.rockH + 3.4, 0);
    g.add(pl);
    lampLights.push(pl);

    const topY = cfg.rockH + 1.0;
    scene.add(g);
    return { group: g, topY };
  }

  function addSwissChalet(parent, x, y, z, scale = 1, roofHex = 0xc84b31) {
    const c = new THREE.Group();
    c.position.set(x, y, z);
    c.scale.setScalar(scale);
    addOutlined(c, new THREE.BoxGeometry(2.6, 1.7, 2.1), toonMat(0xf5efe3), { pos: [0, 0.85, 0] });
    addOutlined(c, new THREE.BoxGeometry(2.7, 0.46, 2.2), toonMat(0x7c5335), { pos: [0, 0.23, 0] });
    const roof = addOutlined(c, new THREE.ConeGeometry(2.2, 1.38, 4), toonMat(roofHex), { pos: [0, 2.38, 0], rot: [0, Math.PI / 4, 0] });
    roof.scale.set(1.06, 1, 0.88);
    addOutlined(c, new THREE.BoxGeometry(0.46, 0.86, 0.08), toonMat(0xb83828), { pos: [0, 0.44, 1.07], edge: false });
    const wMat = makeWindowMat();
    [[-0.76, 1.06, 1.07], [0.76, 1.06, 1.07], [-0.76, 1.06, -1.07], [0.76, 1.06, -1.07]].forEach((p) => {
      addOutlined(c, new THREE.BoxGeometry(0.44, 0.44, 0.08), wMat, { pos: p, edge: false, shadow: false });
    });
    parent.add(c);
    return c;
  }

  function addSwissFlag(parent, x, y, z, scale = 1) {
    const f = new THREE.Group();
    f.position.set(x, y, z);
    f.scale.setScalar(scale);
    addOutlined(f, new THREE.CylinderGeometry(0.05, 0.06, 2.7, 5), toonMat(0xdbe2ea), { pos: [0, 1.35, 0], edge: false });
    const flag = new THREE.Group();
    flag.position.set(0.56, 2.3, 0);
    addOutlined(flag, new THREE.BoxGeometry(1.08, 0.74, 0.06), toonMat(0xe03a2b), { edge: false });
    addOutlined(flag, new THREE.BoxGeometry(0.45, 0.14, 0.08), toonMat(0xffffff), { edge: false });
    addOutlined(flag, new THREE.BoxGeometry(0.14, 0.45, 0.08), toonMat(0xffffff), { edge: false });
    f.add(flag);
    animatedProps.push((t) => { flag.rotation.y = Math.sin(t * 3.2) * 0.18; });
    parent.add(f);
  }

  // ---------- 6 Distinctly Sculpted Swiss Mountain Biomes Around Lake Léman ----------
  // 01: Circuit Chaos — Dramatic Matterhorn-style curved granite horn + sharp ridge
  const mCircuit = buildMountainPeak({
    pos: [-26, 15], topR: 4.5, rockH: 1.5, seed: 1.1, padRidges: 5, nightGlow: 0xffd570,
    peaks: [
      { offset: [-4.2, 0, -2.6], radius: 5.4, height: 11.2, ridges: 4, seed: 1.4, leanX: 1.6, leanZ: 0.7, snowLine: 0.56, rockColor: 0x677285 },
      { offset: [-6.4, 0, 2.0], radius: 4.0, height: 6.4, ridges: 5, seed: 2.2, leanX: -0.6, snowLine: 0.68, rockColor: 0x768196 },
    ],
  });
  {
    const g = mCircuit.group, y = mCircuit.topY;
    addOutlined(g, new THREE.CylinderGeometry(0.68, 0.98, 1.3, 8), toonMat(0xf4f5f6), { pos: [1.5, y + 0.65, -0.5] });
    addOutlined(g, new THREE.CylinderGeometry(0.56, 0.68, 1.1, 8), toonMat(0xe03a2b), { pos: [1.5, y + 1.85, -0.5] });
    addOutlined(g, new THREE.CylinderGeometry(0.48, 0.56, 1.0, 8), toonMat(0xf4f5f6), { pos: [1.5, y + 2.9, -0.5] });
    addOutlined(g, new THREE.CylinderGeometry(0.44, 0.44, 0.65, 8), makeWindowMat(), { pos: [1.5, y + 3.7, -0.5], edge: false, shadow: false });
    addOutlined(g, new THREE.ConeGeometry(0.66, 0.7, 8), toonMat(0xe03a2b), { pos: [1.5, y + 4.35, -0.5] });
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(1.6, 6.8, 8, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe07d, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.rotation.z = Math.PI / 2;
    beam.position.set(3.4, 0, 0);
    const pivot = new THREE.Group();
    pivot.position.set(1.5, y + 3.7, -0.5);
    pivot.add(beam);
    g.add(pivot);
    animatedProps.push((t) => { pivot.rotation.y = t * 0.9; });

    const tram = new THREE.Group();
    tram.position.set(-1.1, y + 0.62, 1.4);
    tram.rotation.y = 0.45;
    addOutlined(tram, new THREE.BoxGeometry(2.4, 1.15, 1.15), toonMat(0x2878c8));
    addOutlined(tram, new THREE.BoxGeometry(2.1, 0.42, 1.2), makeWindowMat(), { pos: [0, 0.14, 0], edge: false, shadow: false });
    addOutlined(tram, new THREE.BoxGeometry(2.2, 0.14, 1.0), toonMat(0xf4f5f6), { pos: [0, 0.65, 0], edge: false });
    g.add(tram);
  }

  // 02: LinguaTown — Broad lush green terraced alpine hill (Gruyères / Lavaux feel) with soft twin summit behind
  const mLingua = buildMountainPeak({
    pos: [-28, -14], topR: 5.0, rockH: 1.3, seed: 2.3, padRidges: 7, meadowColor: 0x569b5a, pineCount: 8, nightGlow: 0xffc978,
    peaks: [
      { offset: [-4.8, 0, -4.0], radius: 6.6, height: 9.2, ridges: 6, seed: 3.1, taper: 0.72, snowLine: 0.68, grassColor: 0x529758, rockColor: 0x78858e },
      { offset: [3.2, 0, -5.2], radius: 5.0, height: 6.2, ridges: 5, seed: 4.5, taper: 0.65, snowLine: 0.78, grassColor: 0x5aa05e, rockColor: 0x6f8278 },
    ],
  });
  {
    const g = mLingua.group, y = mLingua.topY;
    const c1 = addSwissChalet(g, -1.2, y, -0.7, 0.94, 0xc84b31);
    c1.rotation.y = 0.35;
    const c2 = addSwissChalet(g, 1.8, y, -1.3, 0.8, 0x2f6d52);
    c2.rotation.y = -0.4;
    addOutlined(g, new THREE.CylinderGeometry(0.85, 0.95, 0.4, 8), toonMat(0xd4dae2), { pos: [0.3, y + 0.2, 1.4] });
    addOutlined(g, new THREE.CylinderGeometry(0.65, 0.65, 0.44, 8), toonMat(0x49c6d8), { pos: [0.3, y + 0.22, 1.4], edge: false });
    addOutlined(g, new THREE.BoxGeometry(1.5, 0.75, 0.85), toonMat(0x9a643b), { pos: [2.2, y + 0.38, 1.3] });
    addOutlined(g, new THREE.BoxGeometry(1.75, 0.24, 1.05), toonMat(0xe03a2b), { pos: [2.2, y + 1.35, 1.3], rot: [0.15, 0, 0] });
  }

  // 03: Astro Hop Home — Towering Jungfrau-style triple-ridge glaciated cathedral massif (tallest peak!)
  const mAstro = buildMountainPeak({
    pos: [0, -29], topR: 4.8, rockH: 2.1, seed: 3.7, padRidges: 6, rockColor: 0x65718f, snowTrees: true, pineCount: 7, nightGlow: 0xa2b8ff,
    peaks: [
      { offset: [-4.4, 0, -4.6], radius: 6.8, height: 14.2, ridges: 5, seed: 5.2, leanX: 1.1, snowLine: 0.44, rockColor: 0x5c6987, rockDark: 0x404c68 },
      { offset: [4.8, 0, -4.2], radius: 5.8, height: 11.4, ridges: 4, seed: 6.1, leanX: -0.9, snowLine: 0.48, rockColor: 0x687694 },
      { offset: [0.2, 0, -6.5], radius: 6.0, height: 12.6, ridges: 6, seed: 7.4, snowLine: 0.42, rockColor: 0x616e8a },
    ],
  });
  {
    const g = mAstro.group, y = mAstro.topY;
    addOutlined(g, new THREE.CylinderGeometry(1.65, 1.85, 1.3, 10), toonMat(0xf4f5f6), { pos: [0, y + 0.65, 0.4] });
    addOutlined(g, new THREE.SphereGeometry(1.62, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2), toonMat(0x3a4882), { pos: [0, y + 1.3, 0.4] });
    addOutlined(g, new THREE.CylinderGeometry(0.24, 0.3, 1.7, 8), toonMat(0xffc95c), { pos: [0.85, y + 2.25, 1.1], rot: [0.55, 0, -0.55] });
    const orbit = new THREE.Group();
    orbit.position.set(0, y + 4.4, 0.4);
    const planet = addOutlined(orbit, new THREE.IcosahedronGeometry(0.75, 1), toonMat(0xffc95c), { pos: [2.4, 0.3, 0], edge: false, shadow: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.12, 6, 18), toonMat(0xff8b54));
    ring.rotation.x = 1.2;
    planet.add(ring);
    const moon = addOutlined(orbit, new THREE.IcosahedronGeometry(0.36, 0), toonMat(0x7fd8a8), { pos: [-2.2, -0.4, 0.6], edge: false, shadow: false });
    g.add(orbit);
    animatedProps.push((t) => {
      orbit.rotation.y = t * 0.55;
      planet.position.y = 0.3 + Math.sin(t * 2) * 0.25;
      moon.position.y = -0.3 + Math.cos(t * 2.2) * 0.2;
    });
  }

  // 04: Cell Voyager — Angular ice-slate glacier spire with cool teal-blue alpine rock
  const mCell = buildMountainPeak({
    pos: [28, -14], topR: 4.6, rockH: 1.8, seed: 4.9, padRidges: 5, rockColor: 0x5d7a8e, snowTrees: true, nightGlow: 0x5df2b0,
    peaks: [
      { offset: [4.4, 0, -3.6], radius: 5.2, height: 11.8, ridges: 3, seed: 8.3, leanX: -1.4, leanZ: 0.6, snowLine: 0.48, rockColor: 0x547285, rockDark: 0x3b5669 },
      { offset: [-3.8, 0, -4.8], radius: 4.8, height: 8.4, ridges: 4, seed: 9.1, leanX: 0.8, snowLine: 0.54, rockColor: 0x628094 },
    ],
  });
  {
    const g = mCell.group, y = mCell.topY;
    addOutlined(g, new THREE.CylinderGeometry(2.1, 2.3, 0.5, 10), toonMat(0xe8eef2), { pos: [0, y + 0.25, 0.3] });
    const dome = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.85, 1),
      new THREE.MeshToonMaterial({ color: 0x4fe39a, gradientMap: toonMap, transparent: true, opacity: 0.48 })
    );
    dome.position.set(0, y + 1.5, 0.3);
    dome.add(new THREE.LineSegments(new THREE.EdgesGeometry(dome.geometry, 15), lineMat));
    g.add(dome);
    const nuc = addOutlined(g, new THREE.IcosahedronGeometry(0.72, 1), toonMat(0x8a5cf6), { pos: [0, y + 1.5, 0.3], edge: false, shadow: false });
    const cells = [];
    [[-2.2, 2.4, 1.3, 0xff4f9a], [2.1, 2.9, 1.0, 0x4fe39a], [0.4, 3.8, -1.4, 0xffd23f]].forEach(([cx, cy, cz, col], i) => {
      const m = addOutlined(g, new THREE.IcosahedronGeometry(0.42, 0), toonMat(col), { pos: [cx, y + cy, cz], edge: false, shadow: false });
      cells.push({ m, baseY: y + cy, phase: i * 2.1 });
    });
    animatedProps.push((t) => {
      nuc.rotation.y = t * 0.6;
      cells.forEach((c) => { c.m.position.y = c.baseY + Math.sin(t * 2.1 + c.phase) * 0.26; });
    });
  }

  // 05: Beaker Rush — Warm limestone alpine pass cradled between asymmetrical forested shoulders
  const mBeaker = buildMountainPeak({
    pos: [26, 15], topR: 4.6, rockH: 1.5, seed: 6.2, padRidges: 6, rockColor: 0x8a8278, pineCount: 8, nightGlow: 0xffa65c,
    peaks: [
      { offset: [4.4, 0, -2.8], radius: 6.0, height: 9.6, ridges: 5, seed: 10.4, leanZ: -0.9, snowLine: 0.62, rockColor: 0x877e74, rockDark: 0x625a52 },
      { offset: [5.4, 0, 2.6], radius: 4.6, height: 6.8, ridges: 6, seed: 11.2, taper: 0.76, snowLine: 0.74, rockColor: 0x7d766d },
    ],
  });
  {
    const g = mBeaker.group, y = mBeaker.topY;
    const stall = addSwissChalet(g, -0.5, y, -0.5, 0.92, 0x9e582c);
    stall.rotation.y = -0.35;
    addSwissFlag(g, -2.5, y, 1.0, 0.95);
    addOutlined(g, new THREE.ConeGeometry(0.95, 1.6, 7), toonMat(0xff9b54), { pos: [1.8, y + 0.8, 1.0] });
    addOutlined(g, new THREE.CylinderGeometry(0.32, 0.32, 0.75, 7), toonMat(0xf4f6f8), { pos: [1.8, y + 1.8, 1.0] });
    const bubbles = [];
    for (let i = 0; i < 6; i++) {
      const b = addOutlined(g, new THREE.IcosahedronGeometry(0.2 + (i % 2) * 0.08, 0), toonMat(i % 2 ? 0x7fc8f8 : 0xffd45c), { pos: [1.8, y + 2.4, 1.0], edge: false, shadow: false });
      bubbles.push({ b, phase: i / 6, ox: (i - 2.5) * 0.16 });
    }
    animatedProps.push((t) => {
      bubbles.forEach((it) => {
        const p = (t * 0.45 + it.phase) % 1;
        it.b.position.set(1.8 + Math.sin(t * 2 + it.phase * 6) * 0.25 + it.ox, y + 2.2 + p * 2.4, 1.0);
        it.b.scale.setScalar(1.0 - p * 0.45);
      });
    });
  }

  // 06: Basecamp Geneva — Scenic rocky alpine Belvédère overlook sloping toward the Jetée promenade
  const mBase = buildMountainPeak({
    pos: [0, 28], topR: 5.0, rockH: 1.6, seed: 7.8, padRidges: 7, meadowColor: 0x4f9458, pineCount: 8, nightGlow: 0xffd680,
    peaks: [
      { offset: [4.8, 0, 3.8], radius: 5.8, height: 8.8, ridges: 5, seed: 12.6, leanX: -0.7, snowLine: 0.62, rockColor: 0x707c8f },
      { offset: [-4.8, 0, 3.6], radius: 4.8, height: 6.4, ridges: 6, seed: 13.4, taper: 0.72, snowLine: 0.72, rockColor: 0x788496 },
    ],
  });
  {
    const g = mBase.group, y = mBase.topY;
    const lodge = addSwissChalet(g, -0.6, y, 0.2, 1.15, 0x264873);
    lodge.rotation.y = Math.PI;
    addSwissFlag(g, 2.2, y, -0.8, 1.15);
    const r = new THREE.Group();
    r.position.set(-2.5, y, -1.2);
    addOutlined(r, new THREE.CylinderGeometry(0.24, 0.34, 1.5, 6), toonMat(0xf4f5f6), { pos: [0, 0.9, 0] });
    addOutlined(r, new THREE.ConeGeometry(0.24, 0.55, 6), toonMat(0xe03a2b), { pos: [0, 1.92, 0] });
    g.add(r);
  }

  // ---------- Stylized Drifting Alpine Clouds ----------
  const clouds = [];
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.86 });
  for (let i = 0; i < 14; i++) {
    const cg = new THREE.Group();
    const ang = (i / 14) * Math.PI * 2;
    const rad = 24 + (i % 3) * 18;
    cg.position.set(Math.cos(ang) * rad, 22 + (i % 3) * 3.8, Math.sin(ang) * rad);
    for (let k = 0; k < 3; k++) {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7 + (k === 1 ? 0.55 : 0), 0), cloudMat);
      puff.position.set((k - 1) * 1.65, k === 1 ? 0.35 : 0, 0);
      puff.scale.set(1.25, 0.7, 0.9);
      cg.add(puff);
    }
    scene.add(cg);
    clouds.push({ g: cg, ang, rad, speed: 0.013 + (i % 4) * 0.004 });
  }

  // ---------- Upgraded Night Sky: Glowing Crescent Moon + 460 Twinkling Stars ----------
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(3.4, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff5d6, transparent: true, opacity: 0, fog: false })
  );
  moonMesh.position.set(-24, 28, -76);
  scene.add(moonMesh);

  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(460 * 3);
  for (let i = 0; i < 460; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.random() * Math.PI * 0.44 + 0.06;
    const rr = 155;
    starPos[i * 3] = Math.cos(th) * Math.cos(ph) * rr;
    starPos[i * 3 + 1] = Math.sin(ph) * rr + 12;
    starPos[i * 3 + 2] = Math.sin(th) * Math.cos(ph) * rr;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xfff8dc, size: 1.35, transparent: true, opacity: 0, fog: false });
  scene.add(new THREE.Points(starGeo, starMat));

  // ---------- Red Swiss Explorer Seaplane Gliding Peak to Lake to Peak ----------
  const plane = new THREE.Group();
  addOutlined(plane, new THREE.BoxGeometry(0.55, 0.45, 1.85), toonMat(0xe03a2b), { edge: false, shadow: false });
  addOutlined(plane, new THREE.BoxGeometry(2.75, 0.1, 0.55), toonMat(0xf4f5f6), { pos: [0, 0.24, 0.1], edge: false, shadow: false });
  addOutlined(plane, new THREE.BoxGeometry(0.9, 0.08, 0.35), toonMat(0xf4f5f6), { pos: [0, 0.14, -0.78], edge: false, shadow: false });
  addOutlined(plane, new THREE.BoxGeometry(0.08, 0.45, 0.38), toonMat(0xe03a2b), { pos: [0, 0.35, -0.75], edge: false, shadow: false });
  const prop = addOutlined(plane, new THREE.BoxGeometry(0.85, 0.08, 0.05), toonMat(0x14204f), { pos: [0, 0, 0.98], edge: false, shadow: false });
  plane.position.set(0, 12, 8);
  scene.add(plane);

  // ---------- Camera State Machine ----------
  const camPos = new THREE.Vector3(0, 27, 72);
  const camLook = new THREE.Vector3(0, 6.8, 0);
  const targetPos = new THREE.Vector3(0, 26, 71);
  const targetLook = new THREE.Vector3(0, 6.8, 0);
  const planeTarget = new THREE.Vector3(0, 11.5, 10);

  let mode = 'tour';
  let activeStop = 0;
  let nightTarget = 0;
  let nightVal = 0;

  let orbitAz = 0.0;
  let orbitEl = 0.42;
  let orbitDist = 56;
  let isDragging = false;
  let lastX = 0, lastY = 0;

  function applyStopCamera(idx) {
    activeStop = idx;
    const s = stops[idx];
    if (!s) return;
    if (mode === 'map') {
      targetPos.set(0, 112, 8);
      targetLook.set(0, 0, 0);
      return;
    }
    if (idx === 0) {
      targetPos.set(0, 26, 71);
      targetLook.set(0, 6.8, 0);
      planeTarget.set(0, 11.5, 10);
    } else {
      targetPos.set(...s.camPos);
      targetLook.set(...s.camLook);
      planeTarget.set(s.worldPos[0] * 0.72, 11.2, s.worldPos[1] * 0.72);
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    if (mode === 'map') {
      targetPos.set(0, 112, 8);
      targetLook.set(0, 0, 0);
    } else if (mode === 'explore') {
      orbitAz = Math.atan2(camPos.x, camPos.z);
      orbitDist = Math.min(76, Math.max(24, camPos.length()));
      orbitEl = 0.42;
    } else {
      applyStopCamera(activeStop);
    }
  }

  function setNight(isNight) {
    nightTarget = isNight ? 1 : 0;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'explore') return;
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging || mode !== 'explore') return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    orbitAz -= dx * 0.006;
    orbitEl = Math.max(0.18, Math.min(1.18, orbitEl + dy * 0.005));
  });
  canvas.addEventListener('pointerup', () => { isDragging = false; });
  canvas.addEventListener('wheel', (e) => {
    if (mode !== 'explore') return;
    e.preventDefault();
    orbitDist = Math.max(22, Math.min(94, orbitDist + e.deltaY * 0.04));
  }, { passive: false });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const projVec = new THREE.Vector3();
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    waterUniforms.uTime.value = t;

    // Smooth Day <-> Alpine Twilight / Night Vision transition
    nightVal += (nightTarget - nightVal) * Math.min(1, dt * 3.4);
    waterUniforms.uNight.value = nightVal;
    scene.background.lerpColors(DAY_SKY, NIGHT_SKY, nightVal);
    scene.fog.color.copy(scene.background);
    sun.intensity = 0.74 - nightVal * 0.60;
    moonLight.intensity = nightVal * 0.44;
    hemi.intensity = 0.56 - nightVal * 0.36;
    starMat.opacity = nightVal * 0.95;
    moonMesh.material.opacity = nightVal * 0.95;
    cloudMat.color.setRGB(1 - nightVal * 0.78, 1 - nightVal * 0.72, 1 - nightVal * 0.56);

    // Warm golden glow on all chalets, Jetée lamps & illuminated night Jet d'Eau
    const winCol = nightVal > 0.35 ? 0xffd778 : 0x3b4d78;
    for (let i = 0; i < glowWindows.length; i++) glowWindows[i].color.setHex(winCol);
    for (let i = 0; i < lampLights.length; i++) lampLights[i].intensity = nightVal * (i === 0 ? 1.5 : 1.1);
    dropMat.color.setHex(nightVal > 0.45 ? 0xd9f2ff : 0xf6fcff);

    // Jet d'Eau spray animation
    for (let i = 0; i < jetDrops.length; i++) {
      const d = jetDrops[i];
      const p = (t * 0.62 + d.phase) % 1;
      const h = Math.sin(p * Math.PI) * 12.0;
      const spread = p * (0.45 + Math.abs(d.spread) * 1.9);
      d.mesh.position.set(Math.cos(d.angle) * spread, h + 1.0, Math.sin(d.angle) * spread);
      d.mesh.scale.setScalar(0.55 + Math.sin(p * Math.PI) * 0.88);
    }

    for (let i = 0; i < animatedProps.length; i++) animatedProps[i](t);

    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      c.ang += c.speed * dt;
      c.g.position.x = Math.cos(c.ang) * c.rad;
      c.g.position.z = Math.sin(c.ang) * c.rad;
    }

    // Swiss red plane glides smoothly peak-to-lake-to-peak
    prop.rotation.z = t * 28;
    const prevX = plane.position.x, prevZ = plane.position.z;
    if (activeStop === 0 || mode === 'map') {
      const pa = t * 0.25;
      planeTarget.set(Math.cos(pa) * 16, 11.4 + Math.sin(t * 1.4) * 0.7, Math.sin(pa) * 14);
    }
    plane.position.lerp(planeTarget, Math.min(1, dt * 1.55));
    plane.position.y += Math.sin(t * 2.4) * 0.015;
    const pdx = plane.position.x - prevX, pdz = plane.position.z - prevZ;
    if (pdx * pdx + pdz * pdz > 1e-6) {
      const wantYaw = Math.atan2(pdx, pdz);
      let dy = wantYaw - plane.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      plane.rotation.y += dy * Math.min(1, dt * 4);
      plane.rotation.z = -dy * 0.45;
    }

    if (mode === 'explore') {
      targetPos.set(
        Math.sin(orbitAz) * Math.cos(orbitEl) * orbitDist,
        Math.sin(orbitEl) * orbitDist + 4,
        Math.cos(orbitAz) * Math.cos(orbitEl) * orbitDist
      );
      targetLook.set(0, 3, 0);
    }

    camPos.lerp(targetPos, Math.min(1, dt * 3.4));
    camLook.lerp(targetLook, Math.min(1, dt * 3.8));

    if (mode === 'tour' && activeStop === 0) {
      camera.position.set(camPos.x + Math.sin(t * 0.2) * 2.4, camPos.y + Math.cos(t * 0.28) * 0.5, camPos.z);
    } else {
      camera.position.copy(camPos);
    }
    camera.lookAt(camLook);

    renderer.render(scene, camera);

    if (callbacks && callbacks.onProjectLabels) {
      const out = [];
      for (let i = 1; i < stops.length; i++) {
        const s = stops[i];
        const baseY = valleyHeight(s.worldPos[0], s.worldPos[1]);
        projVec.set(s.worldPos[0], baseY + (s.labelY || 9.0), s.worldPos[1]);
        projVec.project(camera);
        const visible = projVec.z < 1 && projVec.x > -1.08 && projVec.x < 1.08 && projVec.y > -1.08 && projVec.y < 1.08;
        out.push({
          idx: i,
          x: (projVec.x * 0.5 + 0.5) * window.innerWidth,
          y: (-projVec.y * 0.5 + 0.5) * window.innerHeight,
          visible,
        });
      }
      callbacks.onProjectLabels(out);
    }
  }

  applyStopCamera(0);
  animate();

  return {
    goToStop: applyStopCamera,
    setMode,
    setNight,
  };
};
