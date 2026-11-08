'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Info, MapPin, Volume2, Box, Eye } from 'lucide-react';
import { PanoramaViewer } from './panorama-viewer';
import { VirtualRoom3D } from './virtual-room-3d';
import { backendApi, PublicTourRecord } from '@/lib/backend-api';

export function TourViewer({ tour }: { tour: PublicTourRecord }) {
    const [viewMode, setViewMode] = useState<'room3d' | 'panorama'>('room3d');
    const scenes = [...(tour.scenes || [])].sort((a, b) => a.displayOrder - b.displayOrder);
    const [activeId, setActiveId] = useState(scenes.find((s) => s.isStartScene)?.id || scenes[0]?.id || '');
    const [info, setInfo] = useState('');
    const [busy, setBusy] = useState(false);
    const router = useRouter();
    const scene = scenes.find((s) => s.id === activeId) || scenes[0];

    async function activateHotspot(h: NonNullable<NonNullable<PublicTourRecord['scenes']>[number]['hotspots']>[number]) {
        setInfo('');
        if (h.type === 'scene' && h.targetSceneId) setActiveId(h.targetSceneId);
        else if (h.type === 'info') setInfo(h.infoText || h.label);
        else if (h.type === 'artifact' && h.targetArtifactId) {
            setBusy(true);
            try {
                const result = await backendApi.public.artifactById(h.targetArtifactId);
                router.push(`/artifacts/${result.data.slug}`);
            } catch {
                setInfo('Hiện vật liên kết hiện không khả dụng hoặc chưa được xuất bản.');
            } finally {
                setBusy(false);
            }
        }
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
            {/* View Mode Toggle Bar */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#FFFEFA',
                    padding: '12px 20px',
                    borderRadius: 4,
                    border: '1px solid #D5DAD4',
                    flexWrap: 'wrap',
                    gap: 12,
                }}
            >
                <div style={{ display: 'flex', gap: 10 }}>
                    <button
                        onClick={() => setViewMode('room3d')}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '10px 18px',
                            borderRadius: 4,
                            border: '1px solid',
                            borderColor: viewMode === 'room3d' ? '#123B43' : '#D5DAD4',
                            background: viewMode === 'room3d' ? '#123B43' : '#FFFEFA',
                            color: viewMode === 'room3d' ? '#FFFEFA' : '#17353B',
                            fontWeight: 600,
                            fontSize: 12,
                            cursor: 'pointer',
                        }}
                    >
                        <Box size={16} color={viewMode === 'room3d' ? '#A78047' : '#617175'} />
                        Phòng Trưng Bày 3D Tương Tác (Three.js)
                    </button>

                    <button
                        onClick={() => setViewMode('panorama')}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '10px 18px',
                            borderRadius: 4,
                            border: '1px solid',
                            borderColor: viewMode === 'panorama' ? '#123B43' : '#D5DAD4',
                            background: viewMode === 'panorama' ? '#123B43' : '#FFFEFA',
                            color: viewMode === 'panorama' ? '#FFFEFA' : '#17353B',
                            fontWeight: 600,
                            fontSize: 12,
                            cursor: 'pointer',
                        }}
                    >
                        <Eye size={16} color={viewMode === 'panorama' ? '#A78047' : '#617175'} />
                        Chế độ Panorama 360°
                    </button>
                </div>

                <div style={{ fontSize: 11, color: '#617175' }}>
                    {viewMode === 'room3d' ? 'Đang mở không gian 3D Three.js lấy hiện vật thực từ database' : 'Đang xem ảnh panorama các không gian'}
                </div>
            </div>

            {/* Mode 1: Three.js Interactive 3D Virtual Gallery Room */}
            {viewMode === 'room3d' ? (
                <VirtualRoom3D tourTitle={tour.title} tourDescription={tour.description || undefined} />
            ) : /* Mode 2: Panorama 360 View */
            scenes.length > 0 ? (
                <div className="tour-experience">
                    <div className="tour-viewer">
                        <PanoramaViewer
                            src={scene.panoramaMedia?.publicUrl}
                            title={scene.title}
                            hotspots={scene.hotspots || []}
                            onHotspotClick={(id) => {
                                const selected = scene.hotspots?.find((h) => h.id === id);
                                if (selected) void activateHotspot(selected);
                            }}
                        />
                        <div className="tour-label">
                            <div className="card-kicker">
                                KHÔNG GIAN {String(scene.displayOrder).padStart(2, '0')} / {scenes.length}
                            </div>
                            <h2>{scene.title}</h2>
                            <p>{scene.description}</p>
                        </div>
                    </div>
                    <div className="tour-scene-rail">
                        <h3>Các không gian</h3>
                        {scenes.map((s) => (
                            <button
                                key={s.id}
                                className={`scene-button ${s.id === scene.id ? 'active' : ''}`}
                                onClick={() => {
                                    setActiveId(s.id);
                                    setInfo('');
                                }}
                            >
                                {String(s.displayOrder).padStart(2, '0')} · {s.title}
                            </button>
                        ))}
                    </div>
                    <section className="tour-hotspots">
                        <div className="section-heading">
                            <div>
                                <div className="card-kicker">TƯƠNG TÁC</div>
                                <h3>Điểm khám phá trong không gian</h3>
                            </div>
                        </div>
                        {scene.hotspots?.length ? (
                            <div className="hotspot-list">
                                {scene.hotspots.map((h) => (
                                    <button key={h.id} onClick={() => void activateHotspot(h)} disabled={busy}>
                                        <span>{h.type === 'scene' ? <MapPin size={16} /> : <Info size={16} />}</span>
                                        {h.label}
                                        <small>
                                            {h.type === 'scene' ? 'Chuyển không gian' : h.type === 'artifact' ? 'Mở hồ sơ hiện vật' : 'Thông tin'}
                                        </small>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <p>Không gian này chưa có điểm tương tác.</p>
                        )}
                        {info && (
                            <div className="tour-info-panel">
                                <p>{info}</p>
                                <button onClick={() => setInfo('')}>Đóng</button>
                            </div>
                        )}
                    </section>
                    {scene.narrations?.map((n) => (
                        <section className="tour-audio" key={n.id}>
                            <h3>
                                <Volume2 size={16} /> {n.title || 'Thuyết minh không gian'}
                            </h3>
                            {n.audioMedia?.publicUrl ? (
                                <audio controls preload="none" src={n.audioMedia.publicUrl} />
                            ) : (
                                <p>Transcript hiện có, audio chưa sẵn sàng.</p>
                            )}
                            <details>
                                <summary>Đọc transcript</summary>
                                <p>{n.textContent}</p>
                            </details>
                        </section>
                    ))}
                    <p className="tour-help">
                        Kéo để xoay góc nhìn · Cuộn để phóng to · Chọn điểm khám phá để chuyển không gian hoặc mở hồ sơ hiện vật
                    </p>
                </div>
            ) : (
                <div className="empty-state">Tour chưa có scene hợp lệ.</div>
            )}
        </div>
    );
}
