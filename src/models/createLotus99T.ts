import * as THREE from 'three';

/**
 * Editable procedural Three.js reconstruction of the 1987 Lotus 99T #12 F1 car,
 * authored following the img2threejs smooth-profile & bevel sculpting principles:
 * - ExtrudeGeometry with bevels for aerodynamic nose, monocoque, engine cover, sidepods & wings
 * - LatheGeometry for profiled slick racing tires, recessed gold rims & center-lock hubs
 * - Transparent-background high-DPI CanvasTexture decals for razor-sharp DNA livery
 */

const BODY_YELLOW = 0xf7bc00;
const CARBON_DARK = 0x1c1e22;
const GOLD_RIM = 0xeab91b;
const ALLOY = 0xc5ccd6;

function makeTextDecal(
  text: string,
  opts: {
    w?: number;
    h?: number;
    fg?: string;
    font?: string;
    border?: string;
    subtext?: string;
    camelIcon?: boolean;
    hondaWing?: boolean;
    hBox?: boolean;
  } = {}
) {
  const {
    w = 512,
    h = 192,
    fg = '#133372',
    font = '900 112px "Be Vietnam Pro", Arial, sans-serif',
    border,
    subtext,
    camelIcon = false,
    hondaWing = false,
    hBox = false,
  } = opts;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect(14, 16, w - 28, h - 32, 42);
    ctx.stroke();
  }

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (camelIcon) {
    // Minimal clean camel silhouette left of text
    ctx.save();
    ctx.translate(22, h * 0.22);
    ctx.scale(0.95, 0.95);
    ctx.beginPath();
    ctx.moveTo(22, 92);
    ctx.lineTo(28, 60);
    ctx.quadraticCurveTo(18, 45, 28, 30);
    ctx.lineTo(38, 12);
    ctx.lineTo(48, 14);
    ctx.lineTo(42, 34);
    ctx.quadraticCurveTo(60, 14, 78, 32);
    ctx.quadraticCurveTo(96, 12, 114, 34);
    ctx.quadraticCurveTo(126, 48, 124, 62);
    ctx.lineTo(122, 92);
    ctx.lineTo(114, 92);
    ctx.lineTo(112, 66);
    ctx.lineTo(100, 66);
    ctx.lineTo(96, 92);
    ctx.lineTo(88, 92);
    ctx.lineTo(86, 62);
    ctx.lineTo(54, 62);
    ctx.lineTo(50, 92);
    ctx.lineTo(42, 92);
    ctx.lineTo(42, 66);
    ctx.lineTo(32, 66);
    ctx.lineTo(30, 92);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.font = font;
    ctx.fillText(text, w * 0.61, h * 0.54);
  } else if (hBox) {
    // Honda H emblem square
    ctx.strokeStyle = fg;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.roundRect(16, h * 0.22, 108, 108, 18);
    ctx.stroke();
    ctx.font = '900 84px Georgia, serif';
    ctx.fillText('H', 70, h * 0.53);
    ctx.textAlign = 'left';
    ctx.font = '700 28px Arial, sans-serif';
    ctx.fillText('POWERED by', 142, h * 0.36);
    ctx.font = '900 72px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('HONDA', 140, h * 0.66);
  } else if (hondaWing) {
    ctx.font = font;
    ctx.fillText(text, w / 2, h * 0.54);
  } else {
    ctx.font = font;
    ctx.fillText(text, w / 2, subtext ? h * 0.62 : h * 0.53);
    if (subtext) {
      ctx.font = '700 30px Arial, sans-serif';
      ctx.fillText(subtext, w / 2, h * 0.26);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeTireSidewallTexture() {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(s / 2, s / 2, 110, s / 2, s / 2, 256);
  grad.addColorStop(0, '#121316');
  grad.addColorStop(0.55, '#25272b');
  grad.addColorStop(0.85, '#191b1e');
  grad.addColorStop(1, '#121316');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, s, s);

  ctx.fillStyle = '#f2f2f2';
  ctx.font = '900 40px "Be Vietnam Pro", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const drawArc = (word: string, startA: number, step: number, r: number) => {
    for (let i = 0; i < word.length; i++) {
      const a = startA + i * step;
      ctx.save();
      ctx.translate(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillText(word[i], 0, 0);
      ctx.restore();
    }
  };
  drawArc('GOODYEAR', -Math.PI * 0.72, 0.165, 194);
  drawArc('EAGLE', Math.PI * 0.34, 0.185, 194);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeHelmetTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f7d100';
  ctx.fillRect(0, 0, 512, 256);
  // Senna green & navy signature horizontal bands
  ctx.fillStyle = '#0e743b';
  ctx.fillRect(0, 108, 512, 34);
  ctx.fillStyle = '#0d2b6b';
  ctx.fillRect(0, 146, 512, 20);
  // Dark curved visor
  ctx.fillStyle = '#101624';
  ctx.beginPath();
  ctx.roundRect(168, 78, 176, 56, 22);
  ctx.fill();
  ctx.fillStyle = '#334d7d';
  ctx.beginPath();
  ctx.roundRect(184, 88, 108, 12, 6);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRacingWheel(
  radius: number,
  width: number,
  rubberMat: THREE.Material,
  sidewallMat: THREE.Material,
  rimMat: THREE.Material,
  alloyMat: THREE.Material,
  darkMat: THREE.Material
) {
  const group = new THREE.Group();
  const halfW = width * 0.5;
  const rimR = radius * 0.56;

  // Profiled rounded slick tire (LatheGeometry around Y, then rotate to Z axis)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(rimR, -halfW * 0.92),
    new THREE.Vector2(radius * 0.88, -halfW * 0.98),
    new THREE.Vector2(radius, -halfW * 0.72),
    new THREE.Vector2(radius, halfW * 0.72),
    new THREE.Vector2(radius * 0.88, halfW * 0.98),
    new THREE.Vector2(rimR, halfW * 0.92),
  ];
  const tireGeo = new THREE.LatheGeometry(pts, 48);
  tireGeo.rotateX(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, rubberMat);
  tire.castShadow = true;
  tire.receiveShadow = true;
  group.add(tire);

  // Sidewall rings with GOODYEAR EAGLE text
  [-1, 1].forEach((side) => {
    const sw = new THREE.Mesh(new THREE.RingGeometry(rimR * 1.02, radius * 0.93, 48), sidewallMat);
    sw.position.z = side * (halfW * 0.99);
    if (side < 0) sw.rotation.y = Math.PI;
    group.add(sw);
  });

  // Recessed deep-dish gold rim barrel
  const rimGeo = new THREE.CylinderGeometry(rimR, rimR * 0.95, width * 0.84, 36);
  rimGeo.rotateX(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.castShadow = true;
  group.add(rim);

  // Outer gold rim lip
  [-1, 1].forEach((side) => {
    const lip = new THREE.Mesh(new THREE.TorusGeometry(rimR * 0.98, 0.018, 12, 36), rimMat);
    lip.position.z = side * (halfW * 0.86);
    group.add(lip);
  });

  // Dark inner spokes cavity
  const spokeDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(rimR * 0.78, rimR * 0.78, width * 0.88, 28),
    darkMat
  );
  spokeDisk.rotation.x = Math.PI / 2;
  group.add(spokeDisk);

  // 5 alloy wheel spokes + center lock nut
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(rimR * 0.76, 0.036, width * 0.92), alloyMat);
    spoke.rotation.z = a;
    spoke.position.set(Math.cos(a) * rimR * 0.34, Math.sin(a) * rimR * 0.34, 0);
    group.add(spoke);
  }
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.2, rimR * 0.22, width * 1.0, 12), alloyMat);
  nut.rotation.x = Math.PI / 2;
  group.add(nut);

  return group;
}

export function createLotus99T(): THREE.Group {
  const car = new THREE.Group();
  car.name = 'Lotus99T_12';

  // PBR Materials
  const yellowPaint = new THREE.MeshPhysicalMaterial({
    color: BODY_YELLOW,
    metalness: 0.14,
    roughness: 0.22,
    clearcoat: 0.92,
    clearcoatRoughness: 0.12,
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: CARBON_DARK,
    metalness: 0.35,
    roughness: 0.48,
  });
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x202226,
    metalness: 0.04,
    roughness: 0.9,
  });
  const goldRimMat = new THREE.MeshStandardMaterial({
    color: GOLD_RIM,
    metalness: 0.75,
    roughness: 0.25,
  });
  const alloyMat = new THREE.MeshStandardMaterial({
    color: ALLOY,
    metalness: 0.88,
    roughness: 0.2,
  });
  const sidewallMat = new THREE.MeshStandardMaterial({
    map: makeTireSidewallTexture(),
    roughness: 0.82,
    metalness: 0.04,
  });

  // 1. Carbon Undertray / Diffuser Floor
  const floorShape = new THREE.Shape();
  floorShape.moveTo(-0.55, -0.72);
  floorShape.lineTo(1.55, -0.72);
  floorShape.quadraticCurveTo(1.85, -0.68, 1.88, -0.35);
  floorShape.lineTo(1.88, 0.35);
  floorShape.quadraticCurveTo(1.85, 0.68, 1.55, 0.72);
  floorShape.lineTo(-0.55, 0.72);
  floorShape.quadraticCurveTo(-0.72, 0.62, -0.72, 0.38);
  floorShape.lineTo(-0.72, -0.38);
  floorShape.quadraticCurveTo(-0.72, -0.62, -0.55, -0.72);
  const floorGeo = new THREE.ExtrudeGeometry(floorShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  floorGeo.rotateX(Math.PI / 2);
  const floor = new THREE.Mesh(floorGeo, carbonMat);
  floor.position.set(0.05, 0.145, 0);
  floor.castShadow = true;
  floor.receiveShadow = true;
  car.add(floor);

  // 2. Smooth Sculpted Main Monocoque & Engine Cover (side profile extruded along Z)
  const monoShape = new THREE.Shape();
  monoShape.moveTo(-2.32, 0.16);
  monoShape.lineTo(-2.28, 0.24);
  monoShape.quadraticCurveTo(-1.75, 0.38, -0.95, 0.56);
  monoShape.lineTo(-0.55, 0.62);
  monoShape.lineTo(-0.45, 0.52); // cockpit cutout dip
  monoShape.lineTo(0.18, 0.52);
  monoShape.lineTo(0.32, 0.74); // behind helmet cowling
  monoShape.quadraticCurveTo(0.95, 0.7, 1.66, 0.44);
  monoShape.lineTo(1.85, 0.34);
  monoShape.lineTo(1.85, 0.16);
  monoShape.closePath();

  const monoW = 0.54;
  const monoGeo = new THREE.ExtrudeGeometry(monoShape, {
    depth: monoW,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.045,
    bevelSegments: 5,
    curveSegments: 24,
  });
  monoGeo.translate(0, 0, -monoW / 2);
  const monocoque = new THREE.Mesh(monoGeo, yellowPaint);
  monocoque.castShadow = true;
  monocoque.receiveShadow = true;
  car.add(monocoque);

  // Cockpit interior tub + steering wheel
  const tub = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.44), carbonMat);
  tub.position.set(-0.14, 0.51, 0);
  car.add(tub);

  const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.015, 10, 20), carbonMat);
  steeringWheel.position.set(-0.4, 0.57, 0);
  steeringWheel.rotation.y = Math.PI / 2;
  steeringWheel.rotation.x = -0.35;
  car.add(steeringWheel);

  // Chrome roll hoop behind helmet
  const rollHoop = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 12, 24, Math.PI), alloyMat);
  rollHoop.position.set(0.24, 0.68, 0);
  rollHoop.rotation.y = Math.PI / 2;
  car.add(rollHoop);

  // Driver Helmet (Senna yellow/green/blue stripes)
  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.175, 32, 32),
    new THREE.MeshPhysicalMaterial({
      map: makeHelmetTexture(),
      roughness: 0.18,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
  );
  helmet.position.set(-0.08, 0.67, 0);
  helmet.rotation.y = Math.PI * 0.5;
  helmet.castShadow = true;
  car.add(helmet);

  // 3. Sculpted Sidepods (Left & Right) with dark intakes & crisp decals
  const podShape = new THREE.Shape();
  podShape.moveTo(-0.52, 0.15);
  podShape.lineTo(-0.52, 0.46);
  podShape.quadraticCurveTo(0.18, 0.5, 0.92, 0.45);
  podShape.quadraticCurveTo(1.38, 0.41, 1.56, 0.22);
  podShape.lineTo(1.56, 0.15);
  podShape.closePath();

  const podDepth = 0.34;
  const podGeo = new THREE.ExtrudeGeometry(podShape, {
    depth: podDepth,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 4,
    curveSegments: 20,
  });

  // Livery decal materials (transparent background!)
  const makeDecalMat = (tex: THREE.CanvasTexture) =>
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

  const camelMat = makeDecalMat(makeTextDecal('CAMEL', { w: 640, h: 160, camelIcon: true }));
  const camelWingMat = makeDecalMat(makeTextDecal('CAMEL', { w: 420, h: 140, font: '900 104px "Be Vietnam Pro", Arial, sans-serif' }));
  const delonghiMat = makeDecalMat(makeTextDecal('DeLonghi', { w: 512, h: 170, font: '800 84px Georgia, serif', border: '#133372' }));
  const hondaMat = makeDecalMat(makeTextDecal('', { w: 560, h: 180, hBox: true }));
  const num12Mat = makeDecalMat(makeTextDecal('12', { w: 256, h: 256, font: '900 176px "Be Vietnam Pro", Arial, sans-serif' }));
  const elfMat = makeDecalMat(makeTextDecal('elf', { w: 256, h: 200, font: '900 124px Arial, sans-serif' }));
  const bremboMat = makeDecalMat(makeTextDecal('brembo', { w: 256, h: 96, fg: '#1c1e22', font: '800 58px Arial, sans-serif' }));

  [-1, 1].forEach((side) => {
    const pod = new THREE.Mesh(podGeo, yellowPaint);
    pod.position.set(0, 0, side > 0 ? 0.34 : -0.34 - podDepth);
    pod.castShadow = true;
    pod.receiveShadow = true;
    car.add(pod);

    // Sidepod radiator intake recess
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.27), carbonMat);
    intake.position.set(-0.555, 0.3, side * (0.34 + podDepth / 2));
    car.add(intake);

    // Side mirror on sleek stalk
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.06), yellowPaint);
    stalk.position.set(-0.52, 0.56, side * 0.35);
    car.add(stalk);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.065, 0.11), yellowPaint);
    mirror.position.set(-0.52, 0.6, side * 0.42);
    car.add(mirror);

    // Outer face decals
    const zPodOuter = side * (0.34 + podDepth + 0.048);
    const delonghi = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.24), delonghiMat);
    delonghi.position.set(0.4, 0.3, zPodOuter);
    if (side < 0) delonghi.rotation.y = Math.PI;
    car.add(delonghi);

    const num12 = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.28), num12Mat);
    num12.position.set(-0.34, 0.3, zPodOuter);
    if (side < 0) num12.rotation.y = Math.PI;
    car.add(num12);

    const brembo = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.09), bremboMat);
    brembo.position.set(1.18, 0.21, zPodOuter);
    if (side < 0) brembo.rotation.y = Math.PI;
    car.add(brembo);

    // Upper monocoque CAMEL + HONDA decals
    const zMonoOuter = side * (monoW / 2 + 0.068);
    const camel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.26), camelMat);
    camel.position.set(-0.08, 0.54, zMonoOuter);
    if (side < 0) camel.rotation.y = Math.PI;
    car.add(camel);

    const honda = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.24), hondaMat);
    honda.position.set(0.92, 0.52, zMonoOuter);
    if (side < 0) honda.rotation.y = Math.PI;
    car.add(honda);

    // Double wishbone suspension arms
    const linkGeoF = new THREE.CylinderGeometry(0.016, 0.016, 0.68, 8);
    linkGeoF.rotateX(Math.PI / 2);
    const fUpper = new THREE.Mesh(linkGeoF, carbonMat);
    fUpper.position.set(-1.35, 0.38, side * 0.49);
    car.add(fUpper);
    const fLower = new THREE.Mesh(linkGeoF, carbonMat);
    fLower.position.set(-1.35, 0.25, side * 0.49);
    car.add(fLower);

    const linkGeoR = new THREE.CylinderGeometry(0.02, 0.02, 0.68, 8);
    linkGeoR.rotateX(Math.PI / 2);
    const rUpper = new THREE.Mesh(linkGeoR, carbonMat);
    rUpper.position.set(1.48, 0.4, side * 0.49);
    car.add(rUpper);
    const rLower = new THREE.Mesh(linkGeoR, carbonMat);
    rLower.position.set(1.48, 0.24, side * 0.49);
    car.add(rLower);
  });

  // 4. Swept Sculpted Front Wing & Endplates
  const fwShape = new THREE.Shape();
  fwShape.moveTo(-2.34, 0.11);
  fwShape.lineTo(-1.88, 0.11);
  fwShape.quadraticCurveTo(-1.84, 0.19, -1.96, 0.22);
  fwShape.lineTo(-2.32, 0.14);
  fwShape.closePath();
  const fwGeo = new THREE.ExtrudeGeometry(fwShape, {
    depth: 1.88,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  fwGeo.translate(0, 0, -0.94);
  const frontWing = new THREE.Mesh(fwGeo, yellowPaint);
  frontWing.castShadow = true;
  frontWing.receiveShadow = true;
  car.add(frontWing);

  [-1, 1].forEach((side) => {
    const epShape = new THREE.Shape();
    epShape.moveTo(-2.38, 0.09);
    epShape.lineTo(-1.76, 0.09);
    epShape.lineTo(-1.82, 0.34);
    epShape.quadraticCurveTo(-2.06, 0.32, -2.38, 0.16);
    epShape.closePath();
    const epGeo = new THREE.ExtrudeGeometry(epShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    epGeo.translate(0, 0, -0.014);
    const ep = new THREE.Mesh(epGeo, yellowPaint);
    ep.position.set(0, 0, side * 0.95);
    ep.castShadow = true;
    car.add(ep);

    const fwCamel = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), camelWingMat);
    fwCamel.position.set(-2.02, 0.19, side * 0.974);
    if (side < 0) fwCamel.rotation.y = Math.PI;
    car.add(fwCamel);
  });

  // 5. Rear Biplane Wing & Endplates
  const rPillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.14), carbonMat);
  rPillar.position.set(1.94, 0.54, 0);
  car.add(rPillar);

  const rwUpper = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.048, 1.06), yellowPaint);
  rwUpper.position.set(2.04, 0.88, 0);
  rwUpper.rotation.z = 0.24;
  rwUpper.castShadow = true;
  car.add(rwUpper);

  const rwLower = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.042, 1.04), yellowPaint);
  rwLower.position.set(1.9, 0.66, 0);
  rwLower.rotation.z = 0.16;
  car.add(rwLower);

  [-1, 1].forEach((side) => {
    const repShape = new THREE.Shape();
    repShape.moveTo(1.74, 0.48);
    repShape.lineTo(2.3, 0.48);
    repShape.lineTo(2.34, 0.96);
    repShape.quadraticCurveTo(2.02, 1.02, 1.72, 0.84);
    repShape.closePath();
    const repGeo = new THREE.ExtrudeGeometry(repShape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    repGeo.translate(0, 0, -0.016);
    const rep = new THREE.Mesh(repGeo, yellowPaint);
    rep.position.set(0, 0, side * 0.54);
    rep.castShadow = true;
    car.add(rep);

    const elf = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.28), elfMat);
    elf.position.set(2.03, 0.72, side * 0.568);
    if (side < 0) elf.rotation.y = Math.PI;
    car.add(elf);
  });

  // Rear exhaust pipes
  [-0.14, 0.14].forEach((z) => {
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.26, 14), alloyMat);
    ex.rotation.z = Math.PI / 2;
    ex.position.set(1.88, 0.28, z);
    car.add(ex);
  });

  // 6. Profiled LatheGeometry Racing Wheels (Front + Wider Rear)
  const fl = createRacingWheel(0.33, 0.29, rubberMat, sidewallMat, goldRimMat, alloyMat, carbonMat);
  fl.position.set(-1.35, 0.33, 0.84);
  car.add(fl);

  const fr = createRacingWheel(0.33, 0.29, rubberMat, sidewallMat, goldRimMat, alloyMat, carbonMat);
  fr.position.set(-1.35, 0.33, -0.84);
  car.add(fr);

  const rl = createRacingWheel(0.37, 0.4, rubberMat, sidewallMat, goldRimMat, alloyMat, carbonMat);
  rl.position.set(1.48, 0.37, 0.88);
  car.add(rl);

  const rr = createRacingWheel(0.37, 0.4, rubberMat, sidewallMat, goldRimMat, alloyMat, carbonMat);
  rr.position.set(1.48, 0.37, -0.88);
  car.add(rr);

  return car;
}
