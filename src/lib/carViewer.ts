/**
 * 手作り3Dマシンを、指やマウスで回して見るための仕組み（three.js）。
 * 重いので、必ず import() で、ガレージを開いたときだけ読み込む。
 * データの作り方: プロジェクトの共有フォルダ f1-2026-cars/web-viewer/README.md
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { CAR_BACKDROP_OPACITY, SITE_NAME_EN, SITE_URL } from "./siteConfig";

type Vec = [number, number, number];

/**
 * 角度ボタン。dir はマシンから見たカメラの向き（x=前, y=上, z=右）。
 * at と dist があるものは決まった場所に寄り、ないものはマシン全体が入る距離を自動で決める。
 */
const VIEWS: { dir: Vec; at?: Vec; dist?: number }[] = [
  { dir: [1, 0.45, 0.62] }, // ななめ前
  { dir: [0, 0.1, 1] }, // 横
  { dir: [-1, 0.45, 0.62] }, // 後ろ
  { dir: [-0.0001, 1, 0] }, // 真上
  { dir: [1, 0.62, 0.42], at: [-0.05, 0.68, 0], dist: 3 }, // 運転席
];

/** 外板の材質の名前。body は2026年のマシン、残りは往年の名車 */
const SKIN = new Set(["body", "tub", "cover", "pod"]);

type Pose = { target: THREE.Vector3; ball: THREE.Spherical };

export type CarViewer = {
  go: (view: number) => void;
  zoom: (k: number) => void;
  setSpin: (on: boolean) => void;
  /** 画面いっぱいのときだけ、縦になぞっても回せる（ページの中では縦はスクロール） */
  setFull: (on: boolean) => void;
  dispose: () => void;
};

type Options = {
  stage: HTMLElement;
  /** car.json と画像の置き場所（末尾に / を付ける） */
  dir: string;
  label: string;
  /** 「運転席」で見る所。車ごとに運転席の前後の位置が違う */
  cockpit?: Vec;
  /** 車が枠いっぱいになるまで寄る（ミュージアム） */
  close?: boolean;
  onProgress: (ratio: number) => void;
  /** 選ばれている角度（-1 はなし）と、自動で回っているか */
  onState: (view: number, spinning: boolean) => void;
};

/** 映り込み用のスタジオ。天井と左右の光る板が、塗装のつやになる */
function studio() {
  const s = new THREE.Scene();
  const panel = (color: string, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  s.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(20, 32, 16),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.42, 0.42, 0.43), side: THREE.BackSide }),
    ),
  );
  panel("#ffffff", 7, 9, 2.6, 0, 7, 0);
  panel("#ffffff", 4, 10, 1.4, 0, 3.6, 8);
  panel("#ffffff", 4, 10, 1.4, 0, 3.6, -8);
  panel("#ffffff", 3, 4, 2, 9, 3, 0);
  panel("#ffffff", 3, 4, 2, -9, 3, 0);
  panel("#55565a", 0.35, 40, 40, 0, -4, 0);
  return s;
}

/** 点の色に焼いてある「すき間の暗さ」を、色ではなく光の当たり方に効かせる */
function bakeShade(material: THREE.Material) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", "").replace(
      "#include <aomap_fragment>",
      `
        float shade = vColor.r;
        reflectedLight.indirectDiffuse *= shade;
        reflectedLight.directDiffuse *= mix(.5, 1., shade);
        reflectedLight.indirectSpecular *= shade * shade;
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= shade * shade;
        #endif`,
    );
  };
}

/** car.json（部品表と、文字にした形のデータ）を、1つの3Dファイル（GLB）に組み直す */
async function readCar(url: string, signal: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const { gltf, shape } = (await res.json()) as { gltf: object; shape: string };
  const text = new TextEncoder().encode(JSON.stringify(gltf));
  const bin = Uint8Array.from(atob(shape), (c) => c.charCodeAt(0));
  const pad = (n: number) => (n + 3) & ~3;
  const total = 28 + pad(text.length) + pad(bin.length);
  const out = new Uint8Array(total).fill(32, 20, 20 + pad(text.length));
  const head = new DataView(out.buffer);
  const binAt = 20 + pad(text.length);
  head.setUint32(0, 0x46546c67, true); // 'glTF'
  head.setUint32(4, 2, true);
  head.setUint32(8, total, true);
  head.setUint32(12, pad(text.length), true);
  head.setUint32(16, 0x4e4f534a, true); // 'JSON'
  out.set(text, 20);
  head.setUint32(binAt, pad(bin.length), true);
  head.setUint32(binAt + 4, 0x004e4942, true); // 'BIN'
  out.set(bin, binAt + 8);
  return out.buffer;
}

/**
 * 車の後ろの背景に敷く、サイトの名前とアドレス。スクリーンショットの悪用よけ。
 * 車と同じ絵の中に、車より先に描くので、車の上には載らない。大きさは画面に対して固定で、拡大しても車のまわりに残る。
 */
function backdrop(font: string) {
  const host = new URL(SITE_URL).host;
  const TILE = { w: 250, h: 150 }; // くり返しの1枚（画面上のpx）。名前が2つ、互い違いに入る
  const SHARP = 3;
  const el = document.createElement("canvas");
  el.width = TILE.w * SHARP;
  el.height = TILE.h * SHARP;
  const c = el.getContext("2d");
  if (c) {
    c.scale(SHARP, SHARP);
    c.textAlign = "center";
    c.fillStyle = "#000";
    for (const [x, y] of [
      [TILE.w / 4, 38],
      [(TILE.w * 3) / 4, 38 + TILE.h / 2],
    ]) {
      c.font = `900 26px ${font}`;
      c.fillText(SITE_NAME_EN, x, y);
      c.font = `900 11px ${font}`;
      c.fillText(host, x, y + 16);
    }
  }
  const map = new THREE.CanvasTexture(el);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map, opacity: CAR_BACKDROP_OPACITY, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }),
  );
  const scene = new THREE.Scene().add(sheet);
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1);
  return {
    scene,
    camera,
    resize(w: number, h: number) {
      camera.right = w;
      camera.top = h;
      camera.updateProjectionMatrix();
      sheet.scale.set(w, h, 1);
      sheet.position.set(w / 2, h / 2, 0);
      // ななめに敷く
      const [cos, sin] = [Math.cos(0.3), Math.sin(0.3)];
      const { position, uv } = sheet.geometry.attributes;
      for (let i = 0; i < uv.count; i++) {
        const x = position.getX(i) * w;
        const y = position.getY(i) * h;
        uv.setXY(i, (x * cos + y * sin) / TILE.w, (y * cos - x * sin) / TILE.h);
      }
      uv.needsUpdate = true;
    },
  };
}

function disposeAll(root: THREE.Object3D) {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    for (const m of [o.material].flat() as THREE.MeshStandardMaterial[]) {
      m.map?.dispose();
      m.dispose();
    }
  });
}

/** マシンを読み込んで stage に出す。signal が中断されたら null */
export async function createCarViewer(o: Options, signal: AbortSignal): Promise<CarViewer | null> {
  const views = VIEWS.map((v) => (v.at && o.cockpit ? { ...v, at: o.cockpit } : v));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = new THREE.Box3();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.15, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  const canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.autoClear = false; // 背景の文字を描いてから、マシンを重ねて描く
  const back = backdrop(getComputedStyle(o.stage).fontFamily);
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", o.label);

  const room = studio();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.02);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.72;
  pmrem.dispose();
  disposeAll(room);
  const key = new THREE.DirectionalLight("#fff", 1.1);
  key.position.set(3, 7, 4);
  scene.add(key);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.rotateSpeed = 0.8;
  controls.maxPolarAngle = Math.PI / 2 - 0.02; // 床の下へは回り込まない
  controls.minDistance = 1.2;
  controls.autoRotateSpeed = 1.2;

  let move: { from: Pose; to: Pose; start: number; time: number } | null = null;
  let dirty = true;
  let current = 0;
  let full = false;
  let raf = 0;

  const tell = () => o.onState(current, controls.autoRotate);
  const dispose = () => {
    cancelAnimationFrame(raf);
    resizer.disconnect();
    watcher.disconnect();
    o.stage.removeEventListener("wheel", onWheel, true);
    controls.dispose();
    disposeAll(scene);
    disposeAll(back.scene);
    env.dispose();
    renderer.dispose();
    canvas.remove();
  };

  const poseNow = (): Pose => ({
    target: controls.target.clone(),
    ball: new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)),
  });
  const place = ({ target, ball }: Pose) => {
    controls.target.copy(target);
    camera.position.setFromSpherical(ball).add(target);
  };

  /** マシン全体が画面に収まる、いちばん近い距離 */
  const fitDistance = (dir: THREE.Vector3, target: THREE.Vector3) => {
    const cam = camera.clone();
    const p = new THREE.Vector3();
    const fits = (d: number) => {
      cam.position.copy(target).addScaledVector(dir, d);
      cam.lookAt(target);
      cam.updateMatrixWorld();
      for (let i = 0; i < 8; i++) {
        p.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(cam);
        if (Math.abs(p.x) > 0.97 || Math.abs(p.y) > 0.92) return false;
      }
      return true;
    };
    let near = 3;
    let far = 60;
    for (let i = 0; i < 20; i++) {
      const mid = (near + far) / 2;
      if (fits(mid)) far = mid;
      else near = mid;
    }
    return far;
  };
  /** 車の形そのものが枠いっぱいに入る距離と、真ん中に見る所。fitDistance は車を囲む箱で測るので、まわりが余る */
  const outline: THREE.Vector3[] = [];
  const fitClose = (dir: THREE.Vector3): Pose => {
    const cam = camera.clone();
    const target = box.getCenter(new THREE.Vector3());
    const p = new THREE.Vector3();
    let far = fitDistance(dir, target);
    for (let i = 0; i < 6; i++) {
      cam.position.copy(target).addScaledVector(dir, far);
      cam.lookAt(target);
      cam.updateMatrixWorld();
      let [x0, x1, y0, y1] = [1, -1, 1, -1];
      for (const q of outline) {
        p.copy(q).project(cam);
        x0 = Math.min(x0, p.x);
        x1 = Math.max(x1, p.x);
        y0 = Math.min(y0, p.y);
        y1 = Math.max(y1, p.y);
      }
      const half = far * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      target.addScaledVector(p.setFromMatrixColumn(cam.matrixWorld, 0), ((x0 + x1) / 2) * half * cam.aspect);
      target.addScaledVector(p.setFromMatrixColumn(cam.matrixWorld, 1), ((y0 + y1) / 2) * half);
      far *= Math.max((x1 - x0) / 2 / 0.94, (y1 - y0) / 2 / 0.8);
    }
    return { target, ball: new THREE.Spherical().setFromVector3(dir.clone().multiplyScalar(far)) };
  };
  const poseOf = ({ dir: d, at, dist }: (typeof VIEWS)[number]): Pose => {
    const dir = new THREE.Vector3(...d).normalize();
    if (o.close && !dist && outline.length) return fitClose(dir);
    const target = at ? new THREE.Vector3(...at) : box.getCenter(new THREE.Vector3());
    const far = dist ? dist * Math.max(1, 0.8 / camera.aspect) : fitDistance(dir, target);
    return { target, ball: new THREE.Spherical().setFromVector3(dir.multiplyScalar(far)) };
  };

  const go = (i: number, instant = false) => {
    current = i;
    const to = poseOf(views[i]);
    if (instant || calm) {
      move = null;
      place(to);
    } else {
      const from = poseNow();
      // 近いほうの向きへ回る
      const turn = to.ball.theta - from.ball.theta;
      to.ball.theta = from.ball.theta + Math.atan2(Math.sin(turn), Math.cos(turn));
      move = { from, to, start: performance.now(), time: 900 };
    }
    dirty = true;
  };
  const setSpin = (on: boolean) => {
    controls.autoRotate = on;
    if (!on || !o.close) return;
    // 横を向いたときにはみ出さない距離まで下がってから回す
    const from = poseNow();
    const target = box.getCenter(new THREE.Vector3());
    const ball = from.ball.clone();
    ball.radius = Math.max(ball.radius, fitDistance(new THREE.Vector3(0, 0.25, 1).normalize(), target));
    move = { from, to: { target, ball }, start: performance.now(), time: 700 };
  };

  // ページの中では、ホイールはページのスクロールに使う。拡大はボタンか、画面いっぱいのときに
  const onWheel = (e: WheelEvent) => {
    if (!full && !e.ctrlKey) e.stopPropagation();
  };
  o.stage.addEventListener("wheel", onWheel, true);

  controls.addEventListener("change", () => {
    dirty = true;
  });
  controls.addEventListener("start", () => {
    move = null;
    setSpin(false);
    current = -1;
    tell();
  });
  canvas.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
    if (!step) return;
    e.preventDefault();
    move = null;
    setSpin(false);
    current = -1;
    const pose = poseNow();
    pose.ball.theta += step[0];
    pose.ball.phi = THREE.MathUtils.clamp(pose.ball.phi + step[1], 0.01, controls.maxPolarAngle);
    place(pose);
    dirty = true;
    tell();
  });

  const resize = () => {
    const w = o.stage.clientWidth;
    const h = o.stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    back.resize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    controls.maxDistance = Math.max(...views.map((v) => poseOf(v).ball.radius)) * 1.3;
    // 自分で回した向きは残し、入りきらないときだけ離す
    if (current >= 0 && !controls.autoRotate) go(current, true);
    else {
      const pose = poseNow();
      pose.ball.radius = fitDistance(new THREE.Vector3().setFromSpherical(pose.ball).normalize(), controls.target);
      place(pose);
    }
    dirty = true;
  };
  const resizer = new ResizeObserver(resize);

  // 動いた時だけ描く。画面の外にある間は止める
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (move) {
      const t = Math.min(1, Math.max(0, (now - move.start) / move.time));
      const e = t * t * (3 - 2 * t);
      const { from, to } = move;
      const mix = THREE.MathUtils.lerp;
      place({
        target: from.target.clone().lerp(to.target, e),
        ball: new THREE.Spherical(
          mix(from.ball.radius, to.ball.radius, e),
          mix(from.ball.phi, to.ball.phi, e),
          mix(from.ball.theta, to.ball.theta, e),
        ),
      });
      if (t >= 1) move = null;
      dirty = true;
    }
    controls.update();
    controls.target.clamp(box.min, box.max); // 2本指でずらしても見失わない
    if (dirty) {
      dirty = false;
      renderer.clear();
      renderer.render(back.scene, back.camera);
      renderer.render(scene, camera);
    }
  };
  const watcher = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) raf = requestAnimationFrame(frame);
  });

  try {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.manager.onProgress = (_, done, total) => o.onProgress(done / Math.max(total, 20));
    const [gltf, shadow] = await Promise.all([
      readCar(`${o.dir}car.json`, signal).then((data) => loader.parseAsync(data, o.dir)),
      new THREE.TextureLoader().loadAsync(`${o.dir}shadow.png`),
    ]);
    const sharp = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    gltf.scene.traverse((part) => {
      if (!(part instanceof THREE.Mesh)) return;
      const m = part.material as THREE.MeshStandardMaterial;
      if (m.map) m.map.anisotropy = sharp;
      if (m.name === "dark") {
        // 吸気口などの奥は暗いまま
        m.envMap = scene.environment;
        m.envMapIntensity = 0.1;
      }
      if (SKIN.has(m.name.replace(/\.\d+$/, ""))) {
        // 内側の黒い部品が、外板からわずかに透けて点に見えるのを防ぐ
        m.polygonOffset = true;
        m.polygonOffsetFactor = 0;
        m.polygonOffsetUnits = -90;
      }
      if (m.transparent) {
        // 文字やマークのシール。下の面とちらつかないように少し手前へ
        m.depthWrite = false;
        m.polygonOffset = true;
        m.polygonOffsetFactor = m.polygonOffsetUnits = -2;
      }
      if (part.geometry.hasAttribute("color")) bakeShade(m);
    });
    scene.add(gltf.scene);
    box.setFromObject(gltf.scene);
    if (o.close)
      gltf.scene.traverse((part) => {
        if (!(part instanceof THREE.Mesh)) return;
        const at = part.geometry.getAttribute("position");
        const step = Math.max(1, Math.floor(at.count / 60));
        for (let i = 0; i < at.count; i += step) outline.push(new THREE.Vector3().fromBufferAttribute(at, i).applyMatrix4(part.matrixWorld));
      });

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      new THREE.MeshBasicMaterial({ map: shadow, transparent: true, opacity: 0.8, depthWrite: false }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.renderOrder = -1;
    scene.add(floor);
  } catch (e) {
    dispose();
    if (signal.aborted) return null;
    throw e;
  }
  if (signal.aborted) {
    dispose();
    return null;
  }

  const setFull = (on: boolean) => {
    full = on;
    canvas.style.touchAction = on ? "none" : "pan-y";
  };
  setFull(false);
  o.stage.append(canvas);
  resize();
  resizer.observe(o.stage);
  watcher.observe(o.stage);
  setSpin(!calm && !o.close); // 最初はゆっくり回り、触ったら止まる。ミュージアムは大きく見せたまま待つ
  tell();

  return {
    go: (i) => {
      setSpin(false);
      go(i);
      tell();
    },
    zoom: (k) => {
      const from = poseNow();
      const to = poseNow();
      to.ball.radius = THREE.MathUtils.clamp(from.ball.radius * k, controls.minDistance, controls.maxDistance);
      move = { from, to, start: performance.now(), time: 250 };
      setSpin(false);
      current = -1;
      tell();
    },
    setSpin: (on) => {
      setSpin(on);
      current = -1;
      tell();
    },
    setFull,
    dispose,
  };
}
