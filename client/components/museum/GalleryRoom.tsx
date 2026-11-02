import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildModel } from "@/lib/three/models";
import { hasModel, type Artifact } from "@/data/artifacts";

const ROOM = { minX: -7, maxX: 7, minZ: -13, maxZ: 7, height: 4.2, backWall: -14, frontWall: 8, left: -8, right: 8 };
const EYE_HEIGHT = 1.6;
const WALK_SPEED = 3;
const PEDESTAL_TOP = 1.05;

interface MoveState {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
}

const emptyMove: MoveState = { forward: false, back: false, left: false, right: false };

const keyMap: Record<string, keyof MoveState> = {
  KeyW: "forward",
  ArrowUp: "forward",
  KeyS: "back",
  ArrowDown: "back",
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
};

function slotPosition(index: number) {
  const column = index % 3;
  const row = Math.floor(index / 3);
  return { x: (column - 1) * 4, z: -2 - row * 4 };
}

function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(" ");
  let line = "";
  let cursor = y;
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      ctx.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = candidate;
    }
  }
  if (line) ctx.fillText(line, x, cursor);
}

function labelTexture(artifact: Artifact) {
  return canvasTexture(512, 384, (ctx) => {
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(0, 0, 512, 384);
    ctx.strokeStyle = "#34D399";
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 488, 360);
    ctx.fillStyle = "#34D399";
    ctx.font = "600 26px monospace";
    ctx.fillText(artifact.code, 40, 80);
    ctx.fillStyle = "#FAFAFA";
    ctx.font = "500 40px sans-serif";
    wrapText(ctx, artifact.title, 40, 150, 432, 52);
    ctx.fillStyle = "#A1A1AA";
    ctx.font = "400 22px sans-serif";
    ctx.fillText("Chưa có ảnh · minh họa", 40, 330);
  });
}

function wallTexture(title: string) {
  return canvasTexture(1024, 256, (ctx) => {
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, 1024, 256);
    ctx.fillStyle = "#34D399";
    ctx.font = "600 28px monospace";
    ctx.fillText("PHÒNG TRƯNG BÀY", 60, 100);
    ctx.fillStyle = "#FAFAFA";
    ctx.font = "500 64px sans-serif";
    ctx.fillText(title, 60, 180);
  });
}

function buildDisplay(artifact: Artifact): { object: THREE.Object3D; height: number } {
  if (hasModel(artifact.kind)) {
    const model = buildModel(artifact.kind);
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = 0.95 / Math.max(size.x, size.y, size.z);
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);
    const scaled = new THREE.Box3().setFromObject(model);
    const center = scaled.getCenter(new THREE.Vector3());
    model.position.sub(center);
    const holder = new THREE.Group();
    holder.add(model);
    return { object: holder, height: scaled.getSize(new THREE.Vector3()).y };
  }

  const material = new THREE.MeshStandardMaterial({
    map: labelTexture(artifact),
    roughness: 0.6,
    metalness: 0,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), material);
  if (artifact.imageUrl) {
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(
      artifact.imageUrl,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        material.map?.dispose();
        material.map = texture;
        material.needsUpdate = true;
      },
      undefined,
      () => undefined,
    );
  }
  return { object: plane, height: 1.05 };
}

function disposeScene(scene: THREE.Scene) {
  scene.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => {
      material.map?.dispose();
      material.dispose();
    });
  });
}

interface GalleryRoomProps {
  title: string;
  artifacts: Artifact[];
  onSelect: (id: string) => void;
}

export default function GalleryRoom({ title, artifacts, onSelect }: GalleryRoomProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  const moveRef = useRef<MoveState>({ ...emptyMove });

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    const camera = new THREE.PerspectiveCamera(65, 1, 0.05, 80);
    const yawPitch = { yaw: 0, pitch: 0 };
    camera.position.set(0, EYE_HEIGHT, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.className = "block h-full w-full touch-none";
    container.appendChild(renderer.domElement);

    const roomDepth = ROOM.frontWall - ROOM.backWall;
    const roomCenterZ = (ROOM.frontWall + ROOM.backWall) / 2;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(16, roomDepth),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, roomCenterZ);
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(16, roomDepth),
      new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 }),
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, ROOM.height, roomCenterZ);

    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95 });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(16, ROOM.height), wallMaterial);
    backWall.position.set(0, ROOM.height / 2, ROOM.backWall);
    const titleWall = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 1.5),
      new THREE.MeshStandardMaterial({ map: wallTexture(title), roughness: 0.8 }),
    );
    titleWall.position.set(0, 2.6, ROOM.backWall + 0.02);
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(roomDepth, ROOM.height), wallMaterial);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(ROOM.left, ROOM.height / 2, roomCenterZ);
    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(roomDepth, ROOM.height), wallMaterial);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(ROOM.right, ROOM.height / 2, roomCenterZ);
    const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(16, ROOM.height), wallMaterial);
    frontWall.rotation.y = Math.PI;
    frontWall.position.set(0, ROOM.height / 2, ROOM.frontWall);
    scene.add(floor, ceiling, backWall, titleWall, leftWall, rightWall, frontWall);

    const panelMaterial = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    [-4, 0, 4].forEach((z) => {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), panelMaterial);
      panel.rotation.x = Math.PI / 2;
      panel.position.set(0, ROOM.height - 0.01, z - 2);
      scene.add(panel);
      const light = new THREE.PointLight(0xffffff, 18, 12, 1.6);
      light.position.set(0, ROOM.height - 0.4, z - 2);
      scene.add(light);
    });
    scene.add(new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.6));

    const clickables: THREE.Object3D[] = [];
    const spinners: THREE.Object3D[] = [];
    artifacts.forEach((artifact, index) => {
      const { x, z } = slotPosition(index);
      const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, PEDESTAL_TOP, 1.1),
        new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.5 }),
      );
      pedestal.position.set(x, PEDESTAL_TOP / 2, z);
      pedestal.userData.artifactId = artifact.id;
      scene.add(pedestal);
      clickables.push(pedestal);

      const { object, height } = buildDisplay(artifact);
      const pivot = new THREE.Group();
      pivot.add(object);
      pivot.position.set(x, PEDESTAL_TOP + height / 2 + 0.1, z);
      pivot.traverse((child) => {
        child.userData.artifactId = artifact.id;
        if (child instanceof THREE.Mesh) clickables.push(child);
      });
      if (hasModel(artifact.kind)) spinners.push(pivot);
      scene.add(pivot);
    });

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();
    const velocity = new THREE.Vector3();
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const applyView = () => {
      camera.rotation.set(yawPitch.pitch, yawPitch.yaw, 0, "YXZ");
    };
    applyView();

    let frame = 0;
    let last = performance.now();
    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      forward.set(-Math.sin(yawPitch.yaw), 0, -Math.cos(yawPitch.yaw));
      right.set(Math.cos(yawPitch.yaw), 0, -Math.sin(yawPitch.yaw));
      const move = moveRef.current;
      velocity.set(0, 0, 0);
      if (move.forward) velocity.add(forward);
      if (move.back) velocity.sub(forward);
      if (move.right) velocity.add(right);
      if (move.left) velocity.sub(right);
      if (velocity.lengthSq() > 0) {
        velocity.normalize().multiplyScalar(WALK_SPEED * dt);
        camera.position.add(velocity);
        camera.position.x = THREE.MathUtils.clamp(camera.position.x, ROOM.minX, ROOM.maxX);
        camera.position.z = THREE.MathUtils.clamp(camera.position.z, ROOM.minZ, ROOM.maxZ);
      }

      spinners.forEach((pivot) => {
        pivot.rotation.y += dt * 0.35;
      });

      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    const canvas = renderer.domElement;
    const pickAt = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(clickables, false)[0];
      return (hit?.object.userData.artifactId as string | undefined) ?? null;
    };

    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let startX = 0;
    let startY = 0;

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = startX = event.clientX;
      lastY = startY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) {
        canvas.style.cursor = pickAt(event.clientX, event.clientY) ? "pointer" : "grab";
        return;
      }
      if (Math.hypot(event.clientX - startX, event.clientY - startY) > 5) moved = true;
      if (!moved) return;
      yawPitch.yaw -= (event.clientX - lastX) * 0.004;
      yawPitch.pitch = THREE.MathUtils.clamp(yawPitch.pitch - (event.clientY - lastY) * 0.003, -1.1, 1.1);
      lastX = event.clientX;
      lastY = event.clientY;
      applyView();
    };
    const onPointerUp = (event: PointerEvent) => {
      if (dragging && !moved) {
        const id = pickAt(event.clientX, event.clientY);
        if (id) onSelectRef.current(id);
      }
      dragging = false;
    };

    const keyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      const key = keyMap[event.code];
      if (!key) return;
      event.preventDefault();
      moveRef.current[key] = true;
    };
    const keyUp = (event: KeyboardEvent) => {
      const key = keyMap[event.code];
      if (key) moveRef.current[key] = false;
    };
    const reset = () => {
      moveRef.current = { ...emptyMove };
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", () => (dragging = false));
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    window.addEventListener("blur", reset);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", reset);
      reset();
      disposeScene(scene);
      renderer.dispose();
      canvas.remove();
    };
  }, [artifacts, title]);

  const setMove = (key: keyof MoveState, value: boolean) => {
    moveRef.current[key] = value;
  };

  const padButton = (key: keyof MoveState, label: string, symbol: string) => (
    <button
      type="button"
      aria-label={label}
      onPointerDown={() => setMove(key, true)}
      onPointerUp={() => setMove(key, false)}
      onPointerLeave={() => setMove(key, false)}
      onPointerCancel={() => setMove(key, false)}
      className="flex h-11 w-11 select-none items-center justify-center rounded-md border border-border bg-background/90 font-mono text-sm text-foreground hover:border-primary"
    >
      {symbol}
    </button>
  );

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" role="application" aria-label={`Phòng trưng bày ${title}. Dùng phím W A S D hoặc mũi tên để đi, kéo để nhìn quanh, chạm bệ để xem hiện vật.`} />
      <div className="pointer-events-none absolute bottom-4 left-4 space-y-1 rounded-md bg-background/85 px-3 py-2 font-mono text-[11px] text-muted-foreground">
        <p>W A S D · Kéo để nhìn · Chạm bệ để mở hiện vật</p>
      </div>
      <div className="absolute bottom-4 right-4 grid grid-cols-3 gap-1">
        <span />
        {padButton("forward", "Đi tới", "▲")}
        <span />
        {padButton("left", "Sang trái", "◀")}
        {padButton("back", "Đi lùi", "▼")}
        {padButton("right", "Sang phải", "▶")}
      </div>
    </div>
  );
}
