import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createPanoramaCanvas } from "@/lib/three/panorama";
import type { TourHotspot, TourScene } from "@/data/tour";

interface PanoramaViewerProps {
  scene: TourScene;
  onHotspot: (hotspot: TourHotspot) => void;
}

const MIN_FOV = 35;
const MAX_FOV = 95;
const RADIUS = 100;

function directionFrom(yaw: number, pitch: number) {
  const y = THREE.MathUtils.degToRad(yaw);
  const p = THREE.MathUtils.degToRad(pitch);
  return new THREE.Vector3(Math.cos(p) * Math.sin(y), Math.sin(p), -Math.cos(p) * Math.cos(y));
}

export default function PanoramaViewer({ scene, onHotspot }: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const viewRef = useRef({ yaw: scene.start.yaw, pitch: scene.start.pitch, fov: 75 });
  const sceneRef = useRef(scene);
  const markerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const threeScene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.className = "block h-full w-full";
    container.appendChild(renderer.domElement);

    const geometry = new THREE.SphereGeometry(RADIUS, 64, 40);
    geometry.scale(-1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ side: THREE.BackSide });
    materialRef.current = material;
    threeScene.add(new THREE.Mesh(geometry, material));

    const view = viewRef.current;
    const drag = { active: false, x: 0, y: 0 };

    const onPointerDown = (event: PointerEvent) => {
      drag.active = true;
      drag.x = event.clientX;
      drag.y = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!drag.active) return;
      const scale = view.fov / 500;
      view.yaw -= (event.clientX - drag.x) * scale * 2;
      view.pitch = THREE.MathUtils.clamp(view.pitch + (event.clientY - drag.y) * scale * 2, -85, 85);
      drag.x = event.clientX;
      drag.y = event.clientY;
    };
    const onPointerUp = () => {
      drag.active = false;
    };
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      view.fov = THREE.MathUtils.clamp(view.fov + event.deltaY * 0.05, MIN_FOV, MAX_FOV);
    };

    const canvas = renderer.domElement;
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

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

    const projected = new THREE.Vector3();
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);

      const forward = directionFrom(view.yaw, view.pitch);
      camera.fov = view.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(forward);
      renderer.render(threeScene, camera);

      const width = container.clientWidth;
      const height = container.clientHeight;
      sceneRef.current.hotspots.forEach((hotspot, index) => {
        const element = markerRefs.current[index];
        if (!element) return;
        const direction = directionFrom(hotspot.yaw, hotspot.pitch);
        projected.copy(direction).multiplyScalar(RADIUS * 0.9).project(camera);
        const inFront = direction.dot(forward) > 0;
        const onScreen = Math.abs(projected.x) <= 1.1 && Math.abs(projected.y) <= 1.1;
        element.style.visibility = inFront && onScreen ? "visible" : "hidden";
        const x = (projected.x + 1) / 2 * width;
        const y = (1 - projected.y) / 2 * height;
        element.style.transform = `translate(${x - 14}px, ${y - 14}px)`;
      });
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
      material.map?.dispose();
      material.dispose();
      geometry.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  useEffect(() => {
    sceneRef.current = scene;
    viewRef.current.yaw = scene.start.yaw;
    viewRef.current.pitch = scene.start.pitch;

    const material = materialRef.current;
    if (!material) return;
    const texture = new THREE.CanvasTexture(createPanoramaCanvas(scene));
    texture.colorSpace = THREE.SRGBColorSpace;
    const previous = material.map;
    material.map = texture;
    material.needsUpdate = true;
    previous?.dispose();
  }, [scene]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full touch-none cursor-grab select-none overflow-hidden active:cursor-grabbing"
      role="region"
      aria-label={`Tour 360°: ${scene.title}`}
    >
      {scene.hotspots.map((hotspot, index) => (
        <button
          key={`${scene.id}-${hotspot.label}`}
          ref={(element) => {
            markerRefs.current[index] = element;
          }}
          type="button"
          onClick={() => onHotspot(hotspot)}
          aria-label={hotspot.label}
          className="group absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/30 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-accent"
          style={{ visibility: "hidden" }}
        >
          <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-background/90 px-2 py-1 text-xs font-medium text-foreground">
            {hotspot.label}
          </span>
        </button>
      ))}
    </div>
  );
}
