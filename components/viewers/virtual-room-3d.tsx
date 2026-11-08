'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { backendApi, PublicArtifactRecord } from '@/lib/backend-api';
import { Compass, Volume2, Info, ArrowRight, Eye, Layers, ChevronRight, X } from 'lucide-react';
import Link from 'next/link';

interface VirtualRoom3DProps {
    tourTitle?: string;
    tourDescription?: string;
}

export function VirtualRoom3D({
    tourTitle = 'Phòng Trưng Bày Di Sản 3D',
    tourDescription = 'Không gian bảo tàng số 3D tái hiện các hiện vật quý được lấy trực tiếp từ hệ thống.',
}: VirtualRoom3DProps) {
    const mountRef = useRef<HTMLDivElement>(null);
    const [artifacts, setArtifacts] = useState<PublicArtifactRecord[]>([]);
    const [selectedArtifact, setSelectedArtifact] = useState<PublicArtifactRecord | null>(null);
    const [loading, setLoading] = useState(true);
    const [hoveredArtifact, setHoveredArtifact] = useState<string | null>(null);

    // Fetch real artifacts from backend API
    useEffect(() => {
        let alive = true;
        backendApi.public.artifacts
            ? backendApi.public.artifacts(1, 20)
            : fetch('http://localhost:8000/api/v1/artifacts')
                  .then((res) => res.json())
                  .then((res) => {
                      if (!alive) return;
                      const list = res.data || [];
                      setArtifacts(list);
                      if (list.length > 0) setSelectedArtifact(list[0]);
                  })
                  .catch(() => {
                      // Fallback fetch via relative or direct
                      fetch('/api/v1/artifacts')
                          .then((r) => r.json())
                          .then((res) => {
                              if (alive && res?.data) {
                                  setArtifacts(res.data);
                                  if (res.data.length > 0) setSelectedArtifact(res.data[0]);
                              }
                          })
                          .catch(() => {});
                  })
                  .finally(() => {
                      if (alive) setLoading(false);
                  });

        return () => {
            alive = false;
        };
    }, []);

    // Three.js 3D Virtual Gallery Room Setup
    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // 1. Scene, Camera, Renderer
        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#0A1C22');
        scene.fog = new THREE.FogExp2('#0A1C22', 0.035);

        const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
        camera.position.set(0, 2.5, 7.5);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        mount.replaceChildren(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't look under floor
        controls.minDistance = 2;
        controls.maxDistance = 14;
        controls.target.set(0, 1.6, 0);

        // 2. Room Architecture (Classic Heritage Museum Hall)
        const roomWidth = 18;
        const roomHeight = 6.5;
        const roomDepth = 18;

        // Floor with polished stone texture grid
        const floorGeo = new THREE.PlaneGeometry(roomWidth, roomDepth, 32, 32);
        const floorMat = new THREE.MeshStandardMaterial({
            color: 0x142125,
            roughness: 0.25,
            metalness: 0.2,
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        // Grid accent on floor
        const gridHelper = new THREE.GridHelper(roomWidth, 18, 0x2a454d, 0x182c32);
        gridHelper.position.y = 0.01;
        scene.add(gridHelper);

        // Ceiling
        const ceilingGeo = new THREE.PlaneGeometry(roomWidth, roomDepth);
        const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x0e1a1e, roughness: 0.9 });
        const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
        ceiling.position.y = roomHeight;
        ceiling.rotation.x = Math.PI / 2;
        scene.add(ceiling);

        // Walls (Back, Front, Left, Right)
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x11282e, roughness: 0.85 });

        // Back wall with ornamental frame
        const backWall = new THREE.Mesh(new THREE.PlaneGeometry(roomWidth, roomHeight), wallMat);
        backWall.position.set(0, roomHeight / 2, -roomDepth / 2);
        backWall.receiveShadow = true;
        scene.add(backWall);

        // Left wall
        const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(roomDepth, roomHeight), wallMat);
        leftWall.position.set(-roomWidth / 2, roomHeight / 2, 0);
        leftWall.rotation.y = Math.PI / 2;
        leftWall.receiveShadow = true;
        scene.add(leftWall);

        // Right wall
        const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(roomDepth, roomHeight), wallMat);
        rightWall.position.set(roomWidth / 2, roomHeight / 2, 0);
        rightWall.rotation.y = -Math.PI / 2;
        rightWall.receiveShadow = true;
        scene.add(rightWall);

        // Decorative brass trim moulding along wall bottom
        const trimMat = new THREE.MeshStandardMaterial({ color: 0xa78047, metalness: 0.8, roughness: 0.3 });
        const trimGeo = new THREE.BoxGeometry(roomWidth, 0.15, 0.1);
        const trimBack = new THREE.Mesh(trimGeo, trimMat);
        trimBack.position.set(0, 0.08, -roomDepth / 2 + 0.05);
        scene.add(trimBack);

        // 3. Lighting (Museum Accent Spotlights + Ambient)
        const ambientLight = new THREE.AmbientLight(0xfff7ea, 0.6);
        scene.add(ambientLight);

        // Main central warm light
        const centralChandelier = new THREE.PointLight(0xffe4b5, 2.5, 18);
        centralChandelier.position.set(0, roomHeight - 1, 0);
        centralChandelier.castShadow = true;
        scene.add(centralChandelier);

        // 4. Artifact Display Pedestals & Podiums
        const clickableMeshes: { mesh: THREE.Object3D; artifactId: string; title: string }[] = [];
        const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x0d1f24, roughness: 0.4, metalness: 0.3 });
        const brassRimMat = new THREE.MeshStandardMaterial({ color: 0xc4a36e, metalness: 0.9, roughness: 0.2 });

        // Placement layout for artifacts (circular or gallery row)
        const positions = [
            { x: 0, z: -3.5, label: 'Khu trung tâm: Trống Đồng' },
            { x: -4.5, z: -1, label: 'Cánh Tây: Hàng hải' },
            { x: 4.5, z: -1, label: 'Cánh Đông: Bản đồ cổ' },
            { x: -3.2, z: 3.5, label: 'Khu vực trưng bày Tây Nam' },
            { x: 3.2, z: 3.5, label: 'Khu vực trưng bày Đông Nam' },
        ];

        const displayArtifacts = artifacts.slice(0, 5);

        displayArtifacts.forEach((art, idx) => {
            const pos = positions[idx] || { x: (idx - 2) * 2.5, z: -2, label: art.title };
            const group = new THREE.Group();
            group.position.set(pos.x, 0, pos.z);

            // Pedestal column
            const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.85, 1.2, 32), pedestalMat);
            pedestal.position.y = 0.6;
            pedestal.castShadow = true;
            pedestal.receiveShadow = true;
            group.add(pedestal);

            // Brass top rim
            const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.06, 32), brassRimMat);
            rim.position.y = 1.22;
            group.add(rim);

            // Artifact 3D representation:
            // If it's Đông Sơn Drum or main artifact, generate detailed bronze drum geometry
            let artifactMesh: THREE.Object3D;
            const isDrum = art.title.toLowerCase().includes('trống') || art.slug.includes('trong-dong') || idx === 0;

            if (isDrum) {
                // Procedural Dong Son bronze drum
                const drumGroup = new THREE.Group();
                const bronzeMat = new THREE.MeshStandardMaterial({
                    color: 0x8a6d3b,
                    metalness: 0.85,
                    roughness: 0.35,
                });

                // Tang trống (Upper flare)
                const tang = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 0.35, 32), bronzeMat);
                tang.position.y = 1.62;
                tang.castShadow = true;
                drumGroup.add(tang);

                // Mặt trống (Sun star tympanum top)
                const matTrong = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.05, 32), bronzeMat);
                matTrong.position.y = 1.8;
                matTrong.castShadow = true;
                drumGroup.add(matTrong);

                // Thân trống (Waist)
                const than = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.35, 32), bronzeMat);
                than.position.y = 1.35;
                than.castShadow = true;
                drumGroup.add(than);

                // Chân trống (Base)
                const chan = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.3, 32), bronzeMat);
                chan.position.y = 1.1;
                chan.castShadow = true;
                drumGroup.add(chan);

                artifactMesh = drumGroup;
            } else {
                // Ancient vessel / artifact pedestal showcase
                const artMat = new THREE.MeshStandardMaterial({
                    color: idx % 2 === 0 ? 0x967848 : 0x487a82,
                    metalness: 0.7,
                    roughness: 0.3,
                });
                const vase = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 1), artMat);
                vase.position.y = 1.6;
                vase.castShadow = true;
                artifactMesh = vase;
            }

            group.add(artifactMesh);

            // Glass showcase dome / cube
            const glassMat = new THREE.MeshPhysicalMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.25,
                roughness: 0.1,
                transmission: 0.9,
                thickness: 0.5,
            });
            const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.1, 32), glassMat);
            glass.position.y = 1.75;
            group.add(glass);

            // Dedicated spotlight overhead pointing down at artifact
            const spot = new THREE.SpotLight(0xffe8cc, 4, 8, Math.PI / 6, 0.4, 1);
            spot.position.set(pos.x, roomHeight - 1, pos.z);
            spot.target = artifactMesh;
            spot.castShadow = true;
            scene.add(spot);
            scene.add(spot.target);

            // Pedestal label plaque
            const plaqueMat = new THREE.MeshStandardMaterial({ color: 0xc4a36e, metalness: 0.8, roughness: 0.2 });
            const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.15, 0.02), plaqueMat);
            plaque.position.set(0, 0.75, 0.86);
            plaque.rotation.x = -0.15;
            group.add(plaque);

            scene.add(group);
            clickableMeshes.push({ mesh: group, artifactId: art.id, title: art.title });
        });

        // 5. Raycasting for interactive click & hover
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        const handlePointerDown = (event: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);
            const objectsToCheck = clickableMeshes.map((c) => c.mesh);
            const intersects = raycaster.intersectObjects(objectsToCheck, true);

            if (intersects.length > 0) {
                let hitGroup: THREE.Object3D | null = intersects[0].object;
                while (hitGroup && !clickableMeshes.some((c) => c.mesh === hitGroup)) {
                    hitGroup = hitGroup.parent;
                }
                if (hitGroup) {
                    const match = clickableMeshes.find((c) => c.mesh === hitGroup);
                    if (match) {
                        const found = artifacts.find((a) => a.id === match.artifactId);
                        if (found) setSelectedArtifact(found);
                    }
                }
            }
        };

        mount.addEventListener('click', handlePointerDown);

        // 6. Animation loop (Smooth spinning & floating)
        let animationFrameId = 0;
        const clock = new THREE.Clock();

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            const delta = clock.getElapsedTime();

            // Gentle artifact rotation on pedestals
            clickableMeshes.forEach((item, i) => {
                const artObj = item.mesh.children[2];
                if (artObj) {
                    artObj.rotation.y = delta * 0.4 + i;
                }
            });

            controls.update();
            renderer.render(scene, camera);
        };

        animate();

        // 7. Resize handling
        const handleResize = () => {
            if (!mount) return;
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            mount.removeEventListener('click', handlePointerDown);
            cancelAnimationFrame(animationFrameId);
            controls.dispose();
            renderer.dispose();
            if (mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, [artifacts]);

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* 3D Room Header / Controls bar */}
            <div
                style={{
                    background: '#0B2931',
                    border: '1px solid #1E3F47',
                    borderRadius: 4,
                    padding: '16px 24px',
                    color: '#FFFEFA',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 12,
                }}
            >
                <div>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            color: '#A78047',
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                        }}
                    >
                        <Layers size={14} /> KHÔNG GIAN BẢO TÀNG 3D VIRTUAL HALL (THREE.JS)
                    </div>
                    <h2 style={{ fontFamily: 'Noto Serif, Georgia, serif', fontSize: 24, margin: '4px 0 0' }}>{tourTitle}</h2>
                    <p style={{ margin: '4px 0 0', fontSize: 12, color: '#B8CAC9' }}>{tourDescription}</p>
                </div>

                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span
                        style={{
                            fontSize: 11,
                            color: '#A78047',
                            background: 'rgba(167, 128, 71, 0.15)',
                            padding: '6px 12px',
                            borderRadius: 20,
                            border: '1px solid #A78047',
                        }}
                    >
                        ● Dữ liệu thật từ Neon DB ({artifacts.length} hiện vật)
                    </span>
                </div>
            </div>

            {/* Main 3D Canvas Stage */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 360px', gap: 20, minHeight: 600 }}>
                {/* ThreeJS WebGL Canvas Container */}
                <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '620px',
                        background: '#0A1C22',
                        borderRadius: 4,
                        overflow: 'hidden',
                        border: '1px solid #D5DAD4',
                    }}
                >
                    <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

                    {/* Interactive Navigation Overlay Tip */}
                    <div
                        style={{
                            position: 'absolute',
                            left: 18,
                            bottom: 18,
                            background: 'rgba(11, 41, 49, 0.88)',
                            backdropFilter: 'blur(6px)',
                            color: '#FFFEFA',
                            padding: '10px 16px',
                            borderRadius: 4,
                            fontSize: 11,
                            pointerEvents: 'none',
                            border: '1px solid rgba(255,255,255,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                        }}
                    >
                        <Eye size={14} color="#A78047" />
                        <span>Kéo chuột để xoay phòng 3D · Cuộn chuột để phóng to/thu nhỏ · Nhấp vào bục để xem chi tiết hiện vật</span>
                    </div>
                </div>

                {/* Selected Artifact Detail Panel */}
                <div
                    style={{
                        background: '#FFFEFA',
                        border: '1px solid #D5DAD4',
                        borderRadius: 4,
                        padding: 24,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        maxHeight: '620px',
                        overflowY: 'auto',
                    }}
                >
                    {selectedArtifact ? (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                <span
                                    style={{ fontSize: 10, letterSpacing: '0.12em', color: '#A78047', textTransform: 'uppercase', fontWeight: 700 }}
                                >
                                    HIỆN VẬT ĐANG TRƯNG BÀY
                                </span>
                                <span
                                    style={{
                                        fontSize: 10,
                                        background: '#E6ECE6',
                                        color: '#123B43',
                                        padding: '3px 8px',
                                        borderRadius: 4,
                                        fontWeight: 600,
                                    }}
                                >
                                    Đã xuất bản
                                </span>
                            </div>

                            <h3 style={{ fontFamily: 'Noto Serif, Georgia, serif', fontSize: 22, margin: '0 0 10px', color: '#17353B' }}>
                                {selectedArtifact.title}
                            </h3>

                            <div style={{ display: 'flex', gap: 8, fontSize: 11, color: '#617175', marginBottom: 14 }}>
                                <span>
                                    Mã: <b>{selectedArtifact.accessionNumber || 'DS-HV-01'}</b>
                                </span>
                                {selectedArtifact.category && (
                                    <span>
                                        · Thể loại: <b>{selectedArtifact.category}</b>
                                    </span>
                                )}
                            </div>

                            <p style={{ fontSize: 13, color: '#43585B', lineHeight: 1.8, marginBottom: 18 }}>
                                {selectedArtifact.summary || selectedArtifact.description?.slice(0, 220) + '...'}
                            </p>

                            {/* Museum source info */}
                            <div
                                style={{
                                    background: '#F4F1EA',
                                    padding: '12px 14px',
                                    borderRadius: 4,
                                    border: '1px solid #E2DED5',
                                    marginBottom: 20,
                                }}
                            >
                                <div style={{ fontSize: 10, color: '#A78047', textTransform: 'uppercase', fontWeight: 700, marginBottom: 4 }}>
                                    ĐƠN VỊ LƯU GIỮ
                                </div>
                                <div style={{ fontSize: 12, fontWeight: 600, color: '#123B43' }}>
                                    {selectedArtifact.museum?.name || 'Bảo tàng Lịch sử Quốc gia'}
                                </div>
                            </div>

                            <Link
                                href={`/artifacts/${selectedArtifact.slug}`}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    width: '100%',
                                    justifyContent: 'center',
                                    background: '#123B43',
                                    color: '#FFFEFA',
                                    padding: '12px 16px',
                                    borderRadius: 4,
                                    fontSize: 12,
                                    fontWeight: 600,
                                    textDecoration: 'none',
                                    boxSizing: 'border-box',
                                }}
                            >
                                Mở hồ sơ hiện vật đầy đủ <ArrowRight size={15} color="#A78047" />
                            </Link>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', color: '#617175', margin: 'auto' }}>
                            <Compass size={36} color="#A78047" style={{ margin: '0 auto 12px' }} />
                            <p>Chọn một hiện vật trong phòng 3D để xem thông tin.</p>
                        </div>
                    )}

                    {/* Quick list of artifacts */}
                    <div style={{ borderTop: '1px solid #D5DAD4', paddingTop: 16, marginTop: 16 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#17353B', marginBottom: 10 }}>HIỆN VẬT TRONG PHÒNG TRƯNG BÀY</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {artifacts.map((a, idx) => (
                                <button
                                    key={a.id}
                                    onClick={() => setSelectedArtifact(a)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '8px 10px',
                                        background: selectedArtifact?.id === a.id ? '#123B43' : '#F4F1EA',
                                        color: selectedArtifact?.id === a.id ? '#FFFEFA' : '#17353B',
                                        border: '1px solid',
                                        borderColor: selectedArtifact?.id === a.id ? '#123B43' : '#D5DAD4',
                                        borderRadius: 4,
                                        fontSize: 11,
                                        textAlign: 'left',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <span>
                                        {idx + 1}. {a.title}
                                    </span>
                                    <ChevronRight size={14} color={selectedArtifact?.id === a.id ? '#A78047' : '#617175'} />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
