import {
  CanvasTexture, Color, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide, Group, HemisphereLight,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  PointLight, Scene, SphereGeometry, SRGBColorSpace, TorusGeometry, WebGLRenderer, type BufferGeometry, type Material,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { resume } from "@/data/resume";

export interface StudioScene {
  setNight(night: boolean): void;
  dispose(): void;
}

const C = {
  cream: "#ffe3b8", creamSoft: "#ffeccb", orange: "#ff9a70", lilac: "#b48fd0", lilacDark: "#8f70ae",
  dark: "#3b2b43", mint: "#86c8a0", leaf: "#5c9a80", leafDark: "#3f7763", rose: "#e58a9b",
};

type Token = readonly [text: string, colour: string];
const CODE: readonly (readonly Token[])[] = [
  [["const ", "#c9a9e6"], ["engineer", "#fff2df"], [" = {", "#c9a9e6"]],
  [["  name: ", "#9ad6b4"], [`"${resume.profile.name.split(" ")[0]}"`, "#9ad6b4"], [",", "#fff2df"]],
  [["  role: ", "#fff0c4"], [`"Product / Full-Stack"`, "#fff0c4"], [",", "#fff2df"]],
  [["  stack: ", "#ffab84"], [`["React", "Rails", "Bun"]`, "#ffab84"], [",", "#fff2df"]],
  [["  flow: ", "#ffab84"], [`"spec → test → ship"`, "#ffab84"], [",", "#fff2df"]],
  [["}", "#c9a9e6"]],
];
const CODE_LENGTH = CODE.flat().reduce((n, [text]) => n + text.length, 0);

/** Draws the editor with the first `typed` characters visible. */
function drawScreen(ctx: CanvasRenderingContext2D, typed: number, caret: boolean) {
  const { width, height } = ctx.canvas;
  ctx.fillStyle = "#281f36";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#43364f";
  ctx.fillRect(0, 0, width, 82);
  ["#ffab84", "#fff0c4", "#86c8a0"].forEach((colour, i) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(46 + i * 38, 41, 12, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.font = "500 28px ui-monospace, Menlo, Consolas, monospace";
  ctx.fillStyle = "#e6d8e8";
  ctx.textAlign = "center";
  ctx.fillText("portfolio.ts", width / 2, 51);
  ctx.textAlign = "left";
  ctx.font = "600 37px ui-monospace, Menlo, Consolas, monospace";
  let left = typed;
  let caretAt: readonly [number, number] = [96, 146];
  CODE.forEach((line, row) => {
    const y = 158 + row * 70;
    ctx.fillStyle = "#85749a";
    ctx.fillText(String(row + 1), 36, y);
    let x = 96;
    for (const [text, colour] of line) {
      if (left <= 0) return;
      const part = text.slice(0, left);
      left -= part.length;
      ctx.fillStyle = colour;
      ctx.fillText(part, x, y);
      x += ctx.measureText(part).width;
      caretAt = [x + 5, y - 32];
    }
  });
  if (caret) {
    ctx.fillStyle = "#ffc6a6";
    ctx.fillRect(caretAt[0], caretAt[1], 19, 40);
  }
}

export function mountStudio(canvas: HTMLCanvasElement): StudioScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(21, 1.25, 0.1, 60);
  camera.position.set(-4.6, 5.7, 14.6);
  camera.lookAt(0.02, 1.2, 0);

  const desk = new Group();
  scene.add(desk);

  const materials = new Map<string, MeshStandardMaterial>();
  const paint = (colour: string) => {
    let material = materials.get(colour);
    if (!material) {
      material = new MeshStandardMaterial({ color: colour, roughness: 0.72 });
      materials.set(colour, material);
    }
    return material;
  };
  const add = (geometry: BufferGeometry, material: Material, x: number, y: number, z: number, parent: Group = desk) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, r = 0.08) => new RoundedBoxGeometry(w, h, d, 5, r);

  // Table
  add(box(6.6, 0.26, 3.5, 0.12), paint(C.orange), 0, -0.17, 0);
  add(box(6.6, 0.14, 3.5, 0.07), paint(C.cream), 0, 0, 0);
  for (const [x, z] of [[-2.75, 1.3], [2.75, 1.3], [-2.75, -1.3], [2.75, -1.3]] as const) {
    add(new CylinderGeometry(0.19, 0.14, 0.42, 20), paint(C.dark), x, -0.48, z);
  }

  // Monitor
  const monitor = new Group();
  monitor.position.set(-0.1, 0.07, -0.55);
  desk.add(monitor);
  add(box(1.75, 0.16, 0.95, 0.07), paint(C.lilac), 0, 0.08, 0.05, monitor);
  add(box(0.62, 0.7, 0.26, 0.06), paint(C.dark), 0, 0.42, -0.02, monitor);
  add(box(3.5, 2.42, 0.36, 0.17), paint(C.orange), 0, 1.93, -0.12, monitor);
  add(box(3.5, 2.42, 0.3, 0.15), paint(C.creamSoft), 0, 1.93, 0.08, monitor);
  add(box(3.16, 1.92, 0.08, 0.04), paint(C.dark), 0, 2.03, 0.21, monitor);
  add(new SphereGeometry(0.05, 16, 12), paint(C.mint), 1.45, 0.88, 0.24, monitor);
  for (let i = 0; i < 6; i++) add(box(0.045, 0.1, 0.03, 0.01), paint(C.orange), -1.48 + i * 0.085, 0.88, 0.235, monitor);

  const screen = document.createElement("canvas");
  screen.width = 1000;
  screen.height = 600;
  const ctx = screen.getContext("2d");
  const texture = new CanvasTexture(screen);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const face = new Mesh(new PlaneGeometry(3.04, 1.82), new MeshBasicMaterial({ map: texture, toneMapped: false }));
  face.position.set(0, 2.03, 0.256);
  monitor.add(face);

  // Keyboard: one instanced key, coloured per instance
  const keyboard = new Group();
  keyboard.position.set(-0.25, 0.12, 0.98);
  desk.add(keyboard);
  add(box(2.95, 0.13, 0.95, 0.06), paint(C.lilac), 0, 0, 0, keyboard);
  const cols = 14;
  const rows = 4;
  const keyMaterial = new MeshStandardMaterial({ roughness: 0.7 });
  const keys = new InstancedMesh(box(0.17, 0.1, 0.17, 0.03), keyMaterial, cols * rows);
  const at = new Matrix4();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      const space = r === rows - 1 && c >= 4 && c <= 9;
      at.makeTranslation(-1.3 + c * 0.2, 0.1, -0.31 + r * 0.205);
      if (space) at.makeScale(0, 0, 0);
      keys.setMatrixAt(i, at);
      keys.setColorAt(i, new Color(c < 2 || c > 11 ? C.orange : C.creamSoft));
    }
  }
  keys.castShadow = true;
  keys.receiveShadow = true;
  keyboard.add(keys);
  add(box(1.16, 0.1, 0.17, 0.03), paint(C.mint), 0, 0.1, 0.305, keyboard);

  // Mouse on its mat
  add(box(0.92, 0.05, 0.86, 0.02), paint(C.dark), 1.95, 0.1, 0.98);
  add(new SphereGeometry(0.25, 28, 18), paint(C.orange), 1.95, 0.17, 1).scale.set(0.8, 0.62, 1.15);

  // Plant
  const plant = new Group();
  plant.position.set(-2.55, 0.07, 0.15);
  desk.add(plant);
  add(new CylinderGeometry(0.42, 0.31, 0.68, 32), paint(C.lilac), 0, 0.34, 0, plant);
  add(new TorusGeometry(0.41, 0.075, 12, 36), paint(C.dark), 0, 0.68, 0, plant).rotation.x = Math.PI / 2;
  add(new CylinderGeometry(0.38, 0.38, 0.05, 28), paint(C.dark), 0, 0.67, 0, plant);
  const leafShape = new SphereGeometry(0.5, 18, 14);
  leafShape.translate(0, 0.5, 0);
  const leaves: Mesh[] = [];
  [[9, 0.86, 0.72, C.leafDark], [7, 0.48, 0.95, C.leaf], [3, 0.14, 1.08, C.mint]].forEach(([count, tilt, length, colour], ring) => {
    for (let i = 0; i < (count as number); i++) {
      const stem = new Group();
      stem.position.y = 0.66;
      stem.rotation.y = (i / (count as number)) * Math.PI * 2 + ring * 0.45;
      const leaf = add(leafShape, paint(i % 2 ? (colour as string) : ring ? C.mint : C.leaf), 0, 0, 0, stem);
      leaf.scale.set(0.3, length as number, 0.17);
      leaf.rotation.x = tilt as number;
      leaf.userData.tilt = tilt;
      leaves.push(leaf);
      plant.add(stem);
    }
  });

  // Mug
  add(new CylinderGeometry(0.19, 0.165, 0.36, 28), paint(C.rose), -2.35, 0.25, 1.2);
  add(new CylinderGeometry(0.155, 0.155, 0.02, 24), paint(C.dark), -2.35, 0.43, 1.2);
  add(new TorusGeometry(0.105, 0.032, 10, 24), paint(C.rose), -2.55, 0.26, 1.2);

  // Lamp
  const lamp = new Group();
  lamp.position.set(2.5, 0.07, -0.35);
  desk.add(lamp);
  add(new CylinderGeometry(0.4, 0.45, 0.13, 36), paint(C.dark), 0, 0.06, 0, lamp);
  add(new CylinderGeometry(0.055, 0.055, 2.1, 16), paint(C.orange), 0, 1.15, 0, lamp);
  const head = new Group();
  head.position.set(-0.08, 2.3, 0.08);
  head.rotation.set(0.28, 0, -0.38);
  lamp.add(head);
  const shade = new MeshStandardMaterial({ color: C.mint, roughness: 0.7, side: DoubleSide });
  add(new CylinderGeometry(0.2, 0.62, 0.78, 40, 1, true), shade, 0, -0.1, 0, head);
  add(new SphereGeometry(0.2, 24, 16), paint(C.dark), 0, 0.32, 0, head);
  const bulbMaterial = new MeshStandardMaterial({ color: "#ffd58a", emissive: "#ffc46b", emissiveIntensity: 0.25 });
  add(new SphereGeometry(0.21, 24, 16), bulbMaterial, 0, -0.32, 0, head).castShadow = false;
  const beamMaterial = new MeshBasicMaterial({ color: "#ffd99a", transparent: true, opacity: 0, depthWrite: false, side: DoubleSide });
  const beamShape = new ConeGeometry(1.15, 2.1, 40, 1, true);
  const beam = new Mesh(beamShape, beamMaterial);
  beam.position.set(0, -1.3, 0);
  head.add(beam);
  const glow = new PointLight("#ffbe73", 0, 9, 1.4);
  glow.position.set(0, -0.6, 0);
  head.add(glow);

  // Light
  const sky = new HemisphereLight("#fff5ea", "#c79fb2", 2.1);
  scene.add(sky);
  const sun = new DirectionalLight("#fff0dc", 2.5);
  sun.position.set(-4.5, 8, 6.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 22 });
  scene.add(sun);

  // Animation
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0, y: 0 };
  let night = 0;
  let nightGoal = 0;
  let typed = still ? CODE_LENGTH : 0;
  let drawnKey = "";
  let frame = 0;
  let last = 0;
  let clock = 0;
  let visible = true;

  const render = (dt: number) => {
    clock += dt;
    night += (nightGoal - night) * (still ? 1 : Math.min(1, dt * 5));
    sky.intensity = 2.1 - night * 1.45;
    sun.intensity = 2.5 - night * 1.95;
    glow.intensity = night * 15;
    bulbMaterial.emissiveIntensity = 0.25 + night * 2.6;
    beamMaterial.opacity = night * 0.13;

    if (!still) {
      desk.rotation.y += (pointer.x * 0.13 - desk.rotation.y) * Math.min(1, dt * 4);
      desk.rotation.x += (pointer.y * 0.05 - desk.rotation.x) * Math.min(1, dt * 4);
      desk.position.y = Math.sin(clock * 0.9) * 0.035;
      leaves.forEach((leaf, i) => {
        leaf.rotation.x = (leaf.userData.tilt as number) + Math.sin(clock * 1.1 + i) * 0.022;
      });
      typed = Math.max(0, Math.min(CODE_LENGTH, (clock - 1.6) * 34));
    }
    const caret = still || typed < CODE_LENGTH || clock % 1.1 < 0.6;
    const key = `${Math.floor(typed)}${caret}`;
    if (ctx && key !== drawnKey) {
      drawnKey = key;
      drawScreen(ctx, Math.floor(typed), caret);
      texture.needsUpdate = true;
    }
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    render(Math.min(0.05, (now - last) / 1000));
    last = now;
    frame = requestAnimationFrame(loop);
  };
  const play = () => {
    cancelAnimationFrame(frame);
    if (still) render(0);
    else if (visible) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };

  const onPointer = (event: PointerEvent) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render(0);
  });
  const seen = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    play();
  });
  size.observe(canvas);
  seen.observe(canvas);
  if (!still) window.addEventListener("pointermove", onPointer, { passive: true });
  play();

  return {
    setNight(next) {
      nightGoal = next ? 1 : 0;
      if (still) render(0);
    },
    dispose() {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((node) => {
        if (node instanceof Mesh) {
          node.geometry.dispose();
          (node.material as Material).dispose();
        }
      });
      texture.dispose();
      renderer.dispose();
    },
  };
}
