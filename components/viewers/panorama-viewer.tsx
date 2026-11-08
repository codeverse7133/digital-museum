'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type PanoramaHotspot = { id: string; label: string; pitch: string | number; yaw: string | number };
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/** Equirectangular 360° panorama viewer. Falls back to an ordinary image when no panorama URL exists. */
export function PanoramaViewer({
    src,
    title,
    hotspots = [],
    onHotspotClick,
}: {
    src?: string | null;
    title: string;
    hotspots?: PanoramaHotspot[];
    onHotspotClick?: (id: string) => void;
}) {
    const hostRef = useRef<HTMLDivElement>(null);
    const [failed, setFailed] = useState(false);
    const hotspotNodes = useRef(new Map<string, HTMLButtonElement>());

    useEffect(() => {
        const host = hostRef.current;
        setFailed(false);
        if (!host || !src) return;
        let renderer: THREE.WebGLRenderer | undefined;
        let frame = 0;
        let disposed = false;
        let texture: THREE.Texture | undefined;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1100);
        camera.position.set(0, 0, 0.1);
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.outputColorSpace = THREE.SRGBColorSpace;
            host.replaceChildren(renderer.domElement);
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.enablePan = false;
            controls.enableDamping = true;
            controls.rotateSpeed = -0.25;
            controls.minDistance = 0.1;
            controls.maxDistance = 35;
            const resize = () => {
                if (!host || !renderer) return;
                const width = host.clientWidth || 800;
                const height = host.clientHeight || 480;
                camera.aspect = width / height;
                camera.updateProjectionMatrix();
                renderer.setSize(width, height, false);
            };
            resize();
            const observer = new ResizeObserver(resize);
            observer.observe(host);
            new THREE.TextureLoader().load(
                src,
                (loaded) => {
                    if (disposed) {
                        loaded.dispose();
                        return;
                    }
                    texture = loaded;
                    texture.colorSpace = THREE.SRGBColorSpace;
                    const geometry = new THREE.SphereGeometry(500, 64, 48);
                    geometry.scale(-1, 1, 1);
                    scene.add(new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map: texture })));
                },
                undefined,
                () => {
                    setFailed(true);
                    renderer?.domElement.remove();
                }
            );
            const animate = () => {
                frame = requestAnimationFrame(animate);
                controls.update();
                hotspots.forEach((h) => {
                    const node = hotspotNodes.current.get(h.id);
                    if (!node) return;
                    const yaw = THREE.MathUtils.degToRad(Number(h.yaw));
                    const pitch = THREE.MathUtils.degToRad(Number(h.pitch));
                    const point = new THREE.Vector3(
                        490 * Math.sin(yaw) * Math.cos(pitch),
                        490 * Math.sin(pitch),
                        -490 * Math.cos(yaw) * Math.cos(pitch)
                    );
                    point.project(camera);
                    const visible = point.z < 1 && Math.abs(point.x) <= 1.1 && Math.abs(point.y) <= 1.1;
                    node.style.display = visible ? 'block' : 'none';
                    node.style.left = `${(point.x * 0.5 + 0.5) * 100}%`;
                    node.style.top = `${(-point.y * 0.5 + 0.5) * 100}%`;
                });
                renderer?.render(scene, camera);
            };
            animate();
            return () => {
                disposed = true;
                cancelAnimationFrame(frame);
                observer.disconnect();
                controls.dispose();
                scene.traverse((obj) => {
                    if (obj instanceof THREE.Mesh) {
                        obj.geometry.dispose();
                        const mat = obj.material;
                        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
                        else mat.dispose();
                    }
                });
                texture?.dispose();
                renderer?.dispose();
                renderer?.domElement.remove();
            };
        } catch {
            setFailed(true);
            renderer?.dispose();
        }
    }, [src, hotspots, onHotspotClick]);

    return (
        <div className="panorama-stage" aria-label={`${title} – không gian panorama 360°`}>
            {(!src || failed) &&
                (src ? (
                    <img src={src} alt={title} className="panorama-fallback" />
                ) : (
                    <div className="panorama-placeholder">
                        <strong>{title}</strong>
                        <span>Chưa có ảnh panorama 360°. Hiển thị chế độ dự phòng.</span>
                    </div>
                ))}
            <div className="panorama-canvas" ref={hostRef} />
            {src && !failed && (
                <div className="panorama-hotspots">
                    {hotspots.map((h) => (
                        <button
                            key={h.id}
                            ref={(node) => {
                                if (node) hotspotNodes.current.set(h.id, node);
                                else hotspotNodes.current.delete(h.id);
                            }}
                            onClick={() => onHotspotClick?.(h.id)}
                            title={h.label}
                        >
                            <span /> {h.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
