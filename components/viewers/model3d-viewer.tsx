'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export function Model3DViewer({ src, title, fallbackSrc }: { src: string; title: string; fallbackSrc?: string | null }) {
    const [failed, setFailed] = useState(false);
    const hostRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        setFailed(false);
        const host = hostRef.current;
        if (!host) return;
        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#e9e5da');
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        camera.position.set(3, 2, 4);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        host.replaceChildren(renderer.domElement);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x6b665a, 2));
        const light = new THREE.DirectionalLight(0xffffff, 2);
        light.position.set(4, 6, 5);
        scene.add(light);
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        const resize = () => {
            const w = host.clientWidth || 600,
                h = host.clientHeight || 420;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        };
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(host);
        let model: THREE.Object3D | undefined;
        let raf = 0;
        let alive = true;
        new GLTFLoader().load(
            src,
            (gltf) => {
                if (!alive) return;
                model = gltf.scene;
                const box = new THREE.Box3().setFromObject(model);
                const size = box.getSize(new THREE.Vector3());
                const center = box.getCenter(new THREE.Vector3());
                model.position.sub(center);
                const max = Math.max(size.x, size.y, size.z) || 1;
                model.scale.setScalar(2.2 / max);
                scene.add(model);
            },
            undefined,
            () => {
                setFailed(true);
            }
        );
        const animate = () => {
            raf = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();
        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            observer.disconnect();
            controls.dispose();
            scene.traverse((o) => {
                if (o instanceof THREE.Mesh) {
                    o.geometry.dispose();
                    const m = o.material;
                    if (Array.isArray(m)) m.forEach((x) => x.dispose());
                    else m.dispose();
                }
            });
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, [src]);
    if (failed && fallbackSrc)
        return (
            <figure className="model3d-fallback">
                <img src={fallbackSrc} alt={`${title} – ảnh dự phòng`} />
                <figcaption>Không tải được mô hình 3D; đang hiển thị ảnh dự phòng.</figcaption>
            </figure>
        );
    return (
        <div className="model3d-viewer">
            <div ref={hostRef} aria-label={`Mô hình 3D ${title}`} />
            <p>Kéo để xoay · Cuộn để phóng to/thu nhỏ</p>
        </div>
    );
}
