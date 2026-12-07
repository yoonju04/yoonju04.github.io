import { buildVehicle } from "./buildVehicle.ts";
import type { ThreeNS } from "./buildVehicle.ts";
import type { Material, Mesh, Object3D } from "three";

const YAW = -0.62;

export function mountVehicle(THREE: ThreeNS, host: HTMLElement): () => void {
  let renderer: InstanceType<ThreeNS["WebGLRenderer"]>;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return () => {};
  }
  if (!renderer.getContext()) {
    renderer.dispose();
    return () => {};
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const aim = new THREE.Vector3(-0.15, 0.72, 0);
  const viewDir = new THREE.Vector3(7.6, 4.05, 9.8).normalize();

  scene.add(new THREE.HemisphereLight(0xc5d7ff, 0x140a28, 1.15));
  scene.add(new THREE.AmbientLight(0x8aa0d8, 0.28));
  const key = new THREE.DirectionalLight(0xfff7ee, 2.6);
  key.position.set(4.5, 8, 3.5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x1fe0d4, 1.8);
  rim.position.set(-5, 3.2, -2);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x6aa0ff, 0.9);
  fill.position.set(-2, 2.4, 6);
  scene.add(fill);

  const rig = buildVehicle(THREE);
  rig.root.scale.setScalar(0.9);
  scene.add(rig.root);
  addFloor(THREE, scene);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let frame = 0;
  let running = false;

  const draw = (time: number) => {
    const bob = reduced ? 0.04 : Math.sin(time * 1.15) * 0.08;
    rig.root.position.y = bob;
    rig.root.rotation.y = reduced ? YAW : YAW + time * 0.16;
    rig.body.position.y = 0.66 + (reduced ? 0 : Math.sin(time * 1.45) * 0.04);
    rig.lidar.rotation.y = reduced ? 0.3 : time * 1.4;
    rig.rays.rotation.y = reduced ? 0 : time * 0.22;
    rig.rayMaterial.opacity = reduced ? 0.5 : 0.34 + (Math.sin(time * 2.1) + 1) * 0.16;
    renderer.render(scene, camera);
  };

  const loop = () => {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    draw(clock.getElapsedTime());
  };

  const start = () => {
    if (running || reduced) return;
    running = true;
    loop();
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const resize = () => {
    const width = host.clientWidth || 1;
    const height = host.clientHeight || 1;
    const cap = width < 720 ? 1.25 : 1.6;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Short canvases (phones) sit a little closer. The margin still clears the truck's length.
    const compact = height < 460;
    camera.fov = compact ? 24 : 30;
    camera.position.copy(viewDir).multiplyScalar(compact ? 11.4 : 13.05);
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    if (reduced) draw(0.4);
  };
  resize();

  if (reduced) draw(0.4);
  else start();

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(host);

  const intersection = new IntersectionObserver((entries) => {
    if (reduced) return;
    if (entries.some((entry) => entry.isIntersecting)) start();
    else stop();
  });
  intersection.observe(host);

  const onHide = () => {
    if (document.hidden) stop();
    else if (!reduced) start();
  };
  document.addEventListener("visibilitychange", onHide);

  return () => {
    stop();
    resizeObserver.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", onHide);
    disposeTree(scene);
    renderer.dispose();
    renderer.domElement.remove();
  };
}

function addFloor(THREE: ThreeNS, scene: Object3D) {
  const grid = new THREE.GridHelper(16, 20, 0x1fe0d4, 0x2a4a78);
  grid.position.y = 0;
  const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
  for (const material of gridMaterials) {
    material.transparent = true;
    material.opacity = 0.32;
    material.depthWrite = false;
  }
  scene.add(grid);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.012, 8, 72),
    new THREE.MeshBasicMaterial({ color: 0xe6b325 }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.025;
  scene.add(ring);

  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(3.05, 0.008, 8, 80),
    new THREE.MeshBasicMaterial({
      color: 0x1fe0d4,
      transparent: true,
      opacity: 0.55,
    }),
  );
  outer.rotation.x = Math.PI / 2;
  outer.position.y = 0.02;
  scene.add(outer);

  const positions: number[] = [];
  const rings = [
    { radius: 1.55, count: 40 },
    { radius: 2.15, count: 56 },
    { radius: 2.85, count: 68 },
    { radius: 3.05, count: 52 },
  ];
  for (const item of rings) {
    for (let i = 0; i < item.count; i++) {
      const angle = (i / item.count) * Math.PI * 2 + item.radius;
      positions.push(Math.cos(angle) * item.radius, 0.04, Math.sin(angle) * item.radius);
    }
  }
  for (let i = 0; i < 90; i++) {
    const angle = i * 2.399;
    const radius = 1.3 + (i % 17) * 0.16;
    positions.push(Math.cos(angle) * radius, 0.035, Math.sin(angle) * radius);
  }

  const dots = new THREE.BufferGeometry();
  dots.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const texture = squareTexture(THREE);
  const points = new THREE.Points(
    dots,
    new THREE.PointsMaterial({
      color: 0xd8fffb,
      map: texture,
      size: 0.09,
      transparent: true,
      alphaTest: 0.45,
      depthWrite: false,
    }),
  );
  scene.add(points);

  const shadowMap = radialShadow(THREE);
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 40),
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.8,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.008;
  scene.add(shadow);
}

function squareTexture(THREE: ThreeNS) {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#e9fffd";
  ctx.fillRect(3, 3, 10, 10);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function radialShadow(THREE: ThreeNS) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, "rgba(0,0,0,0.45)");
  gradient.addColorStop(0.55, "rgba(0,0,0,0.16)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function disposeTree(root: Object3D) {
  const geometries = new Set<import("three").BufferGeometry>();
  const materials = new Set<Material>();
  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (mesh.geometry) geometries.add(mesh.geometry);
    const material = mesh.material;
    if (Array.isArray(material)) {
      for (const item of material) materials.add(item);
    } else if (material) {
      materials.add(material);
    }
  });
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) {
    const mapped = material as Material & { map?: { dispose: () => void } | null };
    mapped.map?.dispose();
    material.dispose();
  }
}
