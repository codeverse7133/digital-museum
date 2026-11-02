import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const FRAME_BORDER = 0.08;
const LONG_SIDE = 2.4;

export default function ArtworkViewer3D({ imageUrl, label }: { imageUrl: string; label: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 4.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.className = "block h-full w-full";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 2;
    controls.maxDistance = 7;

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(2, 3, 4);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(
      imageUrl,
      (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        const image = texture.image as HTMLImageElement;
        const aspect = image.width / image.height;
        const width = aspect >= 1 ? LONG_SIDE : LONG_SIDE * aspect;
        const height = aspect >= 1 ? LONG_SIDE / aspect : LONG_SIDE;

        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(width + FRAME_BORDER * 2, height + FRAME_BORDER * 2, 0.06),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
        );
        const picture = new THREE.Mesh(
          new THREE.PlaneGeometry(width, height),
          new THREE.MeshStandardMaterial({ map: texture, roughness: 0.85 }),
        );
        picture.position.z = 0.032;
        group.add(frame, picture);
      },
      undefined,
      () => {
        if (!disposed) setFailed(true);
      },
    );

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

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      group.traverse((node) => {
        if (node instanceof THREE.Mesh) {
          node.geometry.dispose();
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach((material) => {
            material.map?.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [imageUrl]);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
        <p className="text-lg font-medium">Không tải được ảnh để dựng 3D</p>
        <p className="max-w-sm text-sm text-muted-foreground">Ảnh có thể chưa cho phép truy cập từ trình duyệt. Hãy xem ảnh 2D.</p>
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" role="img" aria-label={label} />;
}
