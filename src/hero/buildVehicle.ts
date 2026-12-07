import type {
  BufferGeometry,
  Group,
  LineBasicMaterial,
  Material,
  Mesh,
  MeshStandardMaterial,
  Object3D,
} from "three";

/**
 * Low-poly pickup adapted from yoonju04/make_simulator
 * (src/sim/rivianModel.ts proportions and src/sim/materials.ts forest-green paint).
 * The hero keeps the exploded view: body and roof LiDAR hover above the skateboard chassis.
 */
export type ThreeNS = typeof import("three");

export interface VehicleRig {
  root: Group;
  body: Group;
  lidar: Object3D;
  rays: Object3D;
  rayMaterial: LineBasicMaterial;
}

const LIFT = 0.66;

export function buildVehicle(THREE: ThreeNS): VehicleRig {
  const root = new THREE.Group();
  root.name = "FloatingPickup";

  const paint = standard(THREE, {
    color: 0x264438,
    emissive: 0x0c3324,
    emissiveIntensity: 0.7,
    metalness: 0.42,
    roughness: 0.38,
  });
  const trim = standard(THREE, {
    color: 0x14181f,
    metalness: 0.2,
    roughness: 0.68,
  });
  const aluminum = standard(THREE, {
    color: 0xc5d0da,
    metalness: 0.86,
    roughness: 0.28,
  });
  const steel = standard(THREE, {
    color: 0x8e99a6,
    metalness: 0.72,
    roughness: 0.38,
  });
  const rubber = standard(THREE, {
    color: 0x16181c,
    metalness: 0.04,
    roughness: 0.9,
  });
  const alloy = standard(THREE, {
    color: 0xe7eef5,
    metalness: 0.9,
    roughness: 0.22,
  });
  const glass = standard(THREE, {
    color: 0x163047,
    emissive: 0x0d3558,
    emissiveIntensity: 0.45,
    metalness: 0.12,
    roughness: 0.06,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const leather = standard(THREE, {
    color: 0x2c333c,
    metalness: 0.06,
    roughness: 0.78,
  });
  const copper = standard(THREE, {
    color: 0xd4894a,
    metalness: 0.84,
    roughness: 0.28,
  });
  const orange = standard(THREE, {
    color: 0xf97316,
    emissive: 0xf97316,
    emissiveIntensity: 0.35,
    metalness: 0.2,
    roughness: 0.4,
  });
  const lamp = new THREE.MeshBasicMaterial({ color: 0xf4fbff });
  const tail = new THREE.MeshBasicMaterial({ color: 0xff3b4e });
  const yellow = new THREE.MeshBasicMaterial({ color: 0xeab308 });
  const lens = new THREE.MeshBasicMaterial({ color: 0x7ef6ff });

  const chassis = new THREE.Group();
  root.add(chassis);
  buildChassis(THREE, chassis, { aluminum, steel, copper, orange, rubber });
  buildWheels(THREE, root, { rubber, alloy, steel, yellow });

  const body = new THREE.Group();
  body.name = "HoverBody";
  body.position.y = LIFT;
  root.add(body);
  buildBody(THREE, body, { paint, trim, aluminum, glass, leather, lamp, tail });

  const lidar = buildLidar(THREE, body, { aluminum, trim, lens, lamp });
  const { rays, rayMaterial } = buildScanLines(THREE, body);

  const glow = new THREE.PointLight(0x1fe0d4, 6, 6, 2);
  glow.position.set(0, 2.15, 0.05);
  body.add(glow);

  return { root, body, lidar, rays, rayMaterial };
}

function standard(
  THREE: ThreeNS,
  params: ConstructorParameters<ThreeNS["MeshStandardMaterial"]>[0],
): MeshStandardMaterial {
  return new THREE.MeshStandardMaterial(params);
}

function box(
  THREE: ThreeNS,
  parent: Object3D,
  material: Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
): Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, 0);
  parent.add(mesh);
  return mesh;
}

function buildChassis(
  THREE: ThreeNS,
  chassis: Group,
  mats: {
    aluminum: Material;
    steel: Material;
    copper: Material;
    orange: Material;
    rubber: Material;
  },
) {
  const rail = new THREE.BoxGeometry(0.11, 0.14, 4.5);
  for (const side of [-1, 1]) {
    const mesh = new THREE.Mesh(rail, mats.aluminum);
    mesh.position.set(side * 0.62, 0.36, 0);
    chassis.add(mesh);
    box(THREE, chassis, mats.steel, 0.12, 0.16, 2.4, side * 0.78, 0.34, 0.02);
  }

  for (const z of [-1.66, 1.66]) {
    box(THREE, chassis, mats.aluminum, 1.2, 0.14, 0.7, 0, 0.4, z);
  }
  for (const z of [-1.1, -0.3, 0.45, 1.15]) {
    box(THREE, chassis, mats.steel, 1.24, 0.07, 0.09, 0, 0.36, z);
  }
  box(THREE, chassis, mats.aluminum, 1.55, 0.1, 0.12, 0, 0.46, 2.28);
  box(THREE, chassis, mats.aluminum, 1.55, 0.1, 0.12, 0, 0.46, -2.28);

  box(THREE, chassis, mats.steel, 1.36, 0.14, 2.2, 0, 0.32, 0.02);
  box(THREE, chassis, mats.aluminum, 1.42, 0.03, 2.28, 0, 0.24, 0.02);
  const module = new THREE.BoxGeometry(0.36, 0.08, 0.58);
  for (const x of [-0.4, 0, 0.4]) {
    for (const z of [-0.62, 0.08, 0.78]) {
      const cell = new THREE.Mesh(module, mats.steel);
      cell.position.set(x, 0.44, z);
      chassis.add(cell);
    }
  }
  box(THREE, chassis, mats.orange, 0.06, 0.08, 2.05, 0, 0.5, 0.02);

  const housingGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.28, 16);
  housingGeo.rotateZ(Math.PI / 2);
  const copperGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.1, 14);
  copperGeo.rotateZ(Math.PI / 2);
  const shaftGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.42, 8);
  shaftGeo.rotateZ(Math.PI / 2);
  const bootGeo = new THREE.CylinderGeometry(0.04, 0.032, 0.06, 8);
  bootGeo.rotateZ(Math.PI / 2);

  for (const side of [-1, 1] as const) {
    for (const z of [-1.66, 1.66]) {
      const unit = new THREE.Group();
      unit.position.set(side * 0.22, 0.42, z);
      unit.add(new THREE.Mesh(housingGeo, mats.aluminum));
      const band = new THREE.Mesh(copperGeo, mats.copper);
      band.position.x = -side * 0.02;
      unit.add(band);
      const shaft = new THREE.Mesh(shaftGeo, mats.steel);
      shaft.position.x = side * 0.32;
      unit.add(shaft);
      const boot = new THREE.Mesh(bootGeo, mats.rubber);
      boot.position.x = side * 0.46;
      unit.add(boot);
      chassis.add(unit);
      box(THREE, chassis, mats.aluminum, 0.48, 0.035, 0.05, side * 0.58, 0.4, z);
    }
  }
}

function buildWheels(
  THREE: ThreeNS,
  root: Group,
  mats: { rubber: Material; alloy: Material; steel: Material; yellow: Material },
) {
  const wheelRadius = 0.415;
  const tireGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, 0.26, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const lipGeo = new THREE.TorusGeometry(0.34, 0.04, 8, 20);
  lipGeo.rotateY(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.22, 20);
  rimGeo.rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.02, 0.22, 0.055);
  const hubGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.03, 16);
  discGeo.rotateZ(Math.PI / 2);
  const shaftGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8);
  shaftGeo.rotateX(Math.PI / 2);
  const headGeo = new THREE.ConeGeometry(0.055, 0.16, 10);
  headGeo.rotateX(Math.PI / 2);

  for (const side of [-1, 1] as const) {
    for (const z of [-1.66, 1.66]) {
      const corner = new THREE.Group();
      corner.position.set(side * 0.9, wheelRadius, z);
      corner.add(new THREE.Mesh(tireGeo, mats.rubber));
      for (const offset of [-0.12, 0.12]) {
        const lip = new THREE.Mesh(lipGeo, mats.rubber);
        lip.position.x = offset;
        corner.add(lip);
      }
      corner.add(new THREE.Mesh(rimGeo, mats.alloy));
      for (let k = 0; k < 5; k++) {
        const angle = (k / 5) * Math.PI * 2;
        const spoke = new THREE.Mesh(spokeGeo, mats.alloy);
        spoke.position.set(side * 0.1, Math.cos(angle) * 0.12, Math.sin(angle) * 0.12);
        spoke.rotation.x = -angle;
        corner.add(spoke);
      }
      const hub = new THREE.Mesh(hubGeo, mats.yellow);
      hub.position.x = side * 0.12;
      corner.add(hub);
      const disc = new THREE.Mesh(discGeo, mats.steel);
      disc.position.x = -side * 0.02;
      corner.add(disc);
      root.add(corner);

      const arrow = new THREE.Group();
      arrow.position.set(side * 1.22, 0.46, z - 0.16);
      const shaft = new THREE.Mesh(shaftGeo, mats.yellow);
      shaft.position.z = 0.2;
      const head = new THREE.Mesh(headGeo, mats.yellow);
      head.position.z = 0.48;
      arrow.add(shaft, head);
      root.add(arrow);
    }
  }
}

function buildBody(
  THREE: ThreeNS,
  body: Group,
  mats: {
    paint: Material;
    trim: Material;
    aluminum: Material;
    glass: Material;
    leather: Material;
    lamp: Material;
    tail: Material;
  },
) {
  const profile: [number, number][] = [
    [-2.48, 0.52],
    [-2.52, 0.94],
    [-2.38, 1.18],
    [-1.12, 1.24],
    [-1.02, 1.26],
    [2.44, 1.22],
    [2.48, 0.56],
    [2.16, 0.48],
    [1.22, 0.48],
    [-1.18, 0.48],
    [-2.14, 0.48],
  ];
  const sideGeo = sideProfile(THREE, profile, 0.2);
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(sideGeo, mats.paint);
    wall.position.x = side * 0.84;
    body.add(wall);
  }

  const hood = box(THREE, body, mats.paint, 1.7, 0.12, 1.28, 0, 1.18, 1.72);
  hood.rotation.x = 0.05;
  box(THREE, body, mats.paint, 1.72, 0.46, 0.22, 0, 0.92, 2.38);
  box(THREE, body, mats.trim, 1.82, 0.22, 0.26, 0, 0.54, 2.42);
  box(THREE, body, mats.lamp, 1.7, 0.05, 0.05, 0, 1.08, 2.5);

  const lampGeo = new THREE.CapsuleGeometry(0.055, 0.12, 4, 8);
  const pocketGeo = new THREE.CapsuleGeometry(0.075, 0.13, 4, 8);
  for (const side of [-1, 1]) {
    const pocket = new THREE.Mesh(pocketGeo, mats.trim);
    pocket.position.set(side * 0.62, 0.96, 2.48);
    pocket.scale.z = 0.45;
    body.add(pocket);
    const bulb = new THREE.Mesh(lampGeo, mats.lamp);
    bulb.position.set(side * 0.62, 0.96, 2.52);
    bulb.scale.z = 0.35;
    body.add(bulb);
  }

  box(THREE, body, mats.trim, 1.42, 0.06, 1.35, 0, 0.78, -1.7);
  box(THREE, body, mats.paint, 1.7, 0.55, 0.1, 0, 0.95, -2.4);
  box(THREE, body, mats.trim, 1.82, 0.2, 0.2, 0, 0.54, -2.44);
  box(THREE, body, mats.tail, 1.62, 0.05, 0.045, 0, 1.14, -2.48);

  for (const side of [-1, 1]) {
    box(THREE, body, mats.paint, 0.1, 0.08, 1.55, side * 0.74, 1.84, 0);
    const pillarA = box(THREE, body, mats.paint, 0.08, 0.66, 0.09, side * 0.78, 1.52, 0.9);
    pillarA.rotation.x = 0.5;
    box(THREE, body, mats.trim, 0.07, 0.58, 0.1, side * 0.78, 1.52, 0.05);
    box(THREE, body, mats.paint, 0.1, 0.58, 0.18, side * 0.76, 1.52, -0.72);
    box(THREE, body, mats.trim, 0.16, 0.1, 0.1, side * 1.02, 1.32, 0.78);
    box(THREE, body, mats.glass, 0.03, 0.38, 1.05, side * 0.9, 1.5, 0.08);
  }

  const archGeo = new THREE.TorusGeometry(0.46, 0.04, 8, 18, Math.PI);
  archGeo.rotateY(Math.PI / 2);
  for (const side of [-1, 1]) {
    for (const z of [-1.66, 1.66]) {
      const arch = new THREE.Mesh(archGeo, mats.trim);
      arch.position.set(side * 0.96, 0.5, z);
      body.add(arch);
    }
  }

  box(THREE, body, mats.paint, 1.48, 0.07, 0.12, 0, 1.84, 0.72);
  box(THREE, body, mats.paint, 1.48, 0.08, 0.16, 0, 1.84, -0.78);
  box(THREE, body, mats.glass, 1.32, 0.03, 1.4, 0, 1.88, 0);
  const windshield = box(THREE, body, mats.glass, 1.4, 0.66, 0.03, 0, 1.52, 0.92);
  windshield.rotation.x = -1.02;
  box(THREE, body, mats.glass, 1.32, 0.5, 0.03, 0, 1.52, -0.8);

  box(THREE, body, mats.leather, 0.48, 0.36, 0.46, 0.38, 0.95, 0.28);
  box(THREE, body, mats.leather, 0.48, 0.36, 0.46, -0.38, 0.95, 0.28);
  box(THREE, body, mats.trim, 1.35, 0.16, 0.32, 0, 1.08, 0.95);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 8, 16), mats.aluminum);
  wheel.position.set(0.4, 1.1, 0.72);
  wheel.rotation.x = -0.4;
  body.add(wheel);
}

function sideProfile(THREE: ThreeNS, points: [number, number][], depth: number): BufferGeometry {
  const shape = new THREE.Shape();
  const first = points[0];
  if (!first) return new THREE.BoxGeometry(0.1, 0.1, 0.1);
  shape.moveTo(first[0], first[1]);
  for (let i = 1; i < points.length; i++) {
    const point = points[i];
    if (!point) continue;
    shape.lineTo(point[0], point[1]);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 1,
    curveSegments: 4,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function buildLidar(
  THREE: ThreeNS,
  body: Group,
  mats: { aluminum: Material; trim: Material; lens: Material; lamp: Material },
): Group {
  const rig = new THREE.Group();
  rig.name = "LidarRig";
  for (const z of [0.32, -0.42]) {
    box(THREE, rig, mats.aluminum, 1.48, 0.04, 0.07, 0, 1.92, z);
  }
  box(THREE, rig, mats.trim, 0.42, 0.035, 0.82, 0, 1.96, -0.04);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.07, 16), mats.trim);
  base.position.set(0, 2.02, 0.05);
  rig.add(base);

  const spinner = new THREE.Group();
  spinner.position.set(0, 2.12, 0.05);
  spinner.add(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.1, 18), mats.lens));
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 18), mats.trim);
  cap.position.y = 0.06;
  spinner.add(cap);
  const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.05, 0.03), mats.lamp);
  emitter.position.set(0, 0, 0.09);
  spinner.add(emitter);
  rig.add(spinner);

  box(THREE, rig, mats.trim, 0.3, 0.06, 0.12, 0, 1.95, 0.52);
  const eyeGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.025, 10);
  eyeGeo.rotateX(Math.PI / 2);
  for (const x of [-0.08, 0.08]) {
    const eye = new THREE.Mesh(eyeGeo, mats.lens);
    eye.position.set(x, 1.95, 0.59);
    rig.add(eye);
  }

  body.add(rig);
  return spinner;
}

function buildScanLines(THREE: ThreeNS, body: Group): { rays: Object3D; rayMaterial: LineBasicMaterial } {
  const originY = 2.12;
  const endY = -LIFT;
  const positions: number[] = [];
  const count = 36;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = i % 2 === 0 ? 2.05 : 2.55;
    positions.push(0, originY, 0.05, Math.cos(angle) * radius, endY, Math.sin(angle) * radius);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const rayMaterial = new THREE.LineBasicMaterial({
    color: 0x9af8ff,
    transparent: true,
    opacity: 0.55,
  });
  const rays = new THREE.LineSegments(geometry, rayMaterial);
  rays.name = "LidarRays";
  body.add(rays);
  return { rays, rayMaterial };
}
