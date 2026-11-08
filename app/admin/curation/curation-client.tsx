'use client';
import { useEffect, useMemo, useState } from 'react';
import { backendApi, type ArtifactRecord, type ManagedTourScene, type PublicTourRecord } from '@/lib/backend-api';

type Museum = { id: string; name: string; slug: string; role: string };
type Created = { id: string; title?: string; slug?: string };
type ManagedHotspot = {
    id: string;
    label: string;
    type: string;
    pitch: string | number;
    yaw: string | number;
    targetSceneId?: string | null;
    targetArtifactId?: string | null;
    infoText?: string | null;
};
type ManagedTour = PublicTourRecord & { status: string; scenes?: ManagedTourScene[] };

export default function CurationClient() {
    const [museums, setMuseums] = useState<Museum[]>([]);
    const [museumId, setMuseumId] = useState('');
    const [artifacts, setArtifacts] = useState<ArtifactRecord[]>([]);
    const [kind, setKind] = useState<'collection' | 'exhibition' | 'tour'>('collection');
    const [title, setTitle] = useState('');
    const [slug, setSlug] = useState('');
    const [description, setDescription] = useState('');
    const [selected, setSelected] = useState<string[]>([]);
    const [tours, setTours] = useState<ManagedTour[]>([]);
    const [collections, setCollections] = useState<Array<{ id: string; title: string; slug: string; description?: string | null; status: string }>>(
        []
    );
    const [exhibitions, setExhibitions] = useState<Array<{ id: string; title: string; slug: string; description?: string | null; status: string }>>(
        []
    );
    const [tourId, setTourId] = useState('');
    const [scenes, setScenes] = useState<ManagedTourScene[]>([]);
    const [sceneId, setSceneId] = useState('');
    const [panoramaHint, setPanoramaHint] = useState('');
    const [sceneTitle, setSceneTitle] = useState('');
    const [sceneDescription, setSceneDescription] = useState('');
    const [panorama, setPanorama] = useState<File | null>(null);
    const [isStartScene, setIsStartScene] = useState(false);
    const [hotspotLabel, setHotspotLabel] = useState('');
    const [hotspotType, setHotspotType] = useState<'artifact' | 'scene' | 'info'>('artifact');
    const [targetId, setTargetId] = useState('');
    const [infoText, setInfoText] = useState('');
    const [yaw, setYaw] = useState('0');
    const [pitch, setPitch] = useState('0');
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState('');
    const [error, setError] = useState('');
    const selectedTour = useMemo(() => tours.find((t) => t.id === tourId), [tours, tourId]);
    const makeSlug = (s: string) =>
        s
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    async function refreshTours(mId = museumId, preferredId = tourId) {
        if (!mId) return;
        const r = await backendApi.tours.manage(mId);
        setTours(r.data);
        const next = r.data.find((t) => t.id === preferredId)?.id || r.data[0]?.id || '';
        setTourId(next);
        if (next) {
            const sr = await backendApi.tours.scenes(mId, next);
            setScenes(sr.data);
            setSceneId((old) => (sr.data.some((s) => s.id === old) ? old : sr.data[0]?.id || ''));
        } else {
            setScenes([]);
            setSceneId('');
        }
    }
    useEffect(() => {
        backendApi.auth
            .museums()
            .then((r) => {
                setMuseums(r.data);
                if (r.data[0]) setMuseumId(r.data[0].id);
            })
            .catch((e) => setError(e.message));
    }, []);
    useEffect(() => {
        if (!museumId) return;
        setError('');
        Promise.all([
            backendApi.artifacts.manage(museumId),
            backendApi.tours.manage(museumId),
            backendApi.exhibitions.manage(museumId),
            backendApi.collections.manage(museumId),
        ])
            .then(async ([a, t, x, c]) => {
                setArtifacts(a.data);
                setTours(t.data);
                setExhibitions(x.data);
                setCollections(c.data);
                const first = t.data[0]?.id || '';
                setTourId(first);
                if (first) {
                    const sr = await backendApi.tours.scenes(museumId, first);
                    setScenes(sr.data);
                    setSceneId(sr.data[0]?.id || '');
                } else {
                    setScenes([]);
                    setSceneId('');
                }
            })
            .catch((e) => setError(e.message));
    }, [museumId]);
    async function choosePanorama(file: File | null) {
        setPanorama(file);
        setPanoramaHint('');
        if (!file) return;
        try {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(url);
                const ratio = img.width / img.height;
                setPanoramaHint(`Đã chọn ảnh: ${img.width} × ${img.height}px (tỷ lệ ${ratio.toFixed(2)}:1) — Hợp lệ`);
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                setPanoramaHint('Không đọc được ảnh. Hãy chọn JPEG/PNG/WebP hợp lệ.');
            };
            img.src = url;
        } catch {
            setPanoramaHint('Không thể kiểm tra kích thước ảnh ở trình duyệt.');
        }
    }
    async function changeTour(id: string) {
        setTourId(id);
        setSceneId('');
        setScenes([]);
        if (!id || !museumId) return;
        try {
            const r = await backendApi.tours.scenes(museumId, id);
            setScenes(r.data);
            setSceneId(r.data[0]?.id || '');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không tải được scene.');
        }
    }
    async function createContent(e: React.FormEvent) {
        e.preventDefault();
        setBusy(true);
        setError('');
        setNotice('');
        try {
            if (kind === 'collection') {
                const r = (await backendApi.collections.create(museumId, { title, slug, description })) as { data: Created };
                if (selected.length)
                    await backendApi.collections.linkArtifacts(
                        museumId,
                        r.data.id,
                        selected.map((artifactId, i) => ({ artifactId, displayOrder: i + 1 }))
                    );
                setNotice('Đã tạo bộ sưu tập dạng nháp và liên kết hiện vật.');
            }
            if (kind === 'exhibition') {
                const r = (await backendApi.exhibitions.create(museumId, { title, slug, description })) as { data: Created };
                if (selected.length)
                    await backendApi.exhibitions.linkArtifacts(
                        museumId,
                        r.data.id,
                        selected.map((artifactId, i) => ({
                            artifactId,
                            displayOrder: i + 1,
                            sectionTitle: 'Hiện vật tiêu biểu',
                            curatorNote: 'Ghi chú biên tập cần được curator rà soát.',
                        }))
                    );
                setNotice('Đã tạo triển lãm dạng nháp và liên kết hiện vật.');
            }
            if (kind === 'tour') {
                const r = (await backendApi.tours.create(museumId, { title, slug, description })) as { data: Created };
                await refreshTours(museumId, r.data.id);
                setNotice(`Đã tạo tour nháp “${title}”. Tour đã được chọn làm mục cha để tiếp tục tạo scene.`);
            }
            setTitle('');
            setSlug('');
            setDescription('');
            setSelected([]);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể tạo nội dung.');
        } finally {
            setBusy(false);
        }
    }
    async function createScene(e: React.FormEvent) {
        e.preventDefault();
        if (!tourId) {
            setError('Hãy chọn hoặc tạo Tour trước.');
            return;
        }
        setBusy(true);
        setError('');
        setNotice('');
        try {
            let panoramaMediaId: string | undefined;
            if (panorama) {
                const media = await backendApi.media.upload(museumId, panorama, 'panorama');
                panoramaMediaId = media.data.id;
            }
            const r = (await backendApi.tours.createScene(museumId, tourId, {
                title: sceneTitle,
                description: sceneDescription,
                panoramaMediaId,
                displayOrder: scenes.length ? Math.max(...scenes.map((s) => s.displayOrder)) + 1 : 1,
                isStartScene: isStartScene || scenes.length === 0,
            })) as { data: ManagedTourScene };
            await refreshTours(museumId, tourId);
            setSceneId(r.data.id);
            setSceneTitle('');
            setSceneDescription('');
            setPanorama(null);
            setPanoramaHint('');
            setIsStartScene(false);
            setNotice('Đã tạo scene thành công!');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể tạo scene.');
        } finally {
            setBusy(false);
        }
    }
    async function createHotspot(e: React.FormEvent) {
        e.preventDefault();
        if (!tourId || !sceneId) {
            setError('Hãy chọn Tour và Scene trước khi tạo hotspot.');
            return;
        }
        setBusy(true);
        setError('');
        setNotice('');
        try {
            const body: Record<string, unknown> = { type: hotspotType, label: hotspotLabel, pitch: Number(pitch), yaw: Number(yaw) };
            if (hotspotType === 'artifact') body.targetArtifactId = targetId;
            if (hotspotType === 'scene') body.targetSceneId = targetId;
            if (hotspotType === 'info') body.infoText = infoText;
            await backendApi.tours.createHotspot(museumId, tourId, sceneId, body);
            setNotice('Đã tạo hotspot trong scene được chọn.');
            setHotspotLabel('');
            setTargetId('');
            setInfoText('');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể tạo hotspot.');
        } finally {
            setBusy(false);
        }
    }
    async function updateSelectedScene() {
        if (!tourId || !sceneId) return;
        const scene = scenes.find((s) => s.id === sceneId);
        if (!scene) return;
        setBusy(true);
        setError('');
        try {
            await backendApi.tours.updateScene(museumId, tourId, sceneId, {
                title: sceneTitle || scene.title,
                description: sceneDescription || scene.description || '',
                isStartScene,
            });
            await refreshTours(museumId, tourId);
            setNotice('Đã cập nhật scene.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể cập nhật scene.');
        } finally {
            setBusy(false);
        }
    }
    async function removeSelectedScene() {
        if (
            !tourId ||
            !sceneId ||
            !window.confirm('Xóa scene này và các hotspot bên trong? Các hotspot ở scene khác đang trỏ đến scene này phải được gỡ trước.')
        )
            return;
        setBusy(true);
        setError('');
        try {
            await backendApi.tours.removeScene(museumId, tourId, sceneId);
            await refreshTours(museumId, tourId);
            setNotice('Đã xóa scene.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể xóa scene.');
        } finally {
            setBusy(false);
        }
    }
    async function editHotspot(h: ManagedHotspot) {
        const label = window.prompt('Nhãn hotspot', h.label);
        if (label === null) return;
        const yawValue = window.prompt('Yaw (-360 đến 360)', String(h.yaw));
        if (yawValue === null) return;
        const pitchValue = window.prompt('Pitch (-90 đến 90)', String(h.pitch));
        if (pitchValue === null) return;
        setBusy(true);
        try {
            await backendApi.tours.updateHotspot(museumId, tourId, sceneId, h.id, { label, yaw: Number(yawValue), pitch: Number(pitchValue) });
            await refreshTours(museumId, tourId);
            setNotice('Đã cập nhật hotspot.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể cập nhật hotspot.');
        } finally {
            setBusy(false);
        }
    }
    async function removeHotspot(h: ManagedHotspot) {
        if (!window.confirm(`Xóa hotspot “${h.label}”?`)) return;
        setBusy(true);
        try {
            await backendApi.tours.removeHotspot(museumId, tourId, sceneId, h.id);
            await refreshTours(museumId, tourId);
            setNotice('Đã xóa hotspot.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể xóa hotspot.');
        } finally {
            setBusy(false);
        }
    }
    async function editTour() {
        if (!tourId || !selectedTour) return;
        const nextTitle = window.prompt('Tên tour', selectedTour.title);
        if (nextTitle === null) return;
        const nextSlug = window.prompt('Slug', selectedTour.slug);
        if (nextSlug === null) return;
        const nextDescription = window.prompt('Mô tả', selectedTour.description || '');
        if (nextDescription === null) return;
        setBusy(true);
        try {
            await backendApi.tours.update(museumId, tourId, { title: nextTitle, slug: nextSlug, description: nextDescription });
            await refreshTours(museumId, tourId);
            setNotice('Đã cập nhật tour.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể sửa tour.');
        } finally {
            setBusy(false);
        }
    }
    async function deleteTour() {
        if (!tourId || !selectedTour || !window.confirm('Lưu trữ tour này? Tour sẽ không còn xuất hiện công khai.')) return;
        setBusy(true);
        try {
            await backendApi.tours.remove(museumId, tourId);
            await refreshTours(museumId, '');
            setNotice('Đã lưu trữ tour.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể lưu trữ tour.');
        } finally {
            setBusy(false);
        }
    }
    async function editCollection(item: (typeof collections)[number]) {
        const nextTitle = window.prompt('Tên bộ sưu tập', item.title);
        if (nextTitle === null) return;
        const nextSlug = window.prompt('Slug', item.slug);
        if (nextSlug === null) return;
        const nextDescription = window.prompt('Mô tả', item.description || '');
        if (nextDescription === null) return;
        setBusy(true);
        try {
            await backendApi.collections.update(museumId, item.id, { title: nextTitle, slug: nextSlug, description: nextDescription });
            const r = await backendApi.collections.manage(museumId);
            setCollections(r.data);
            setNotice('Đã cập nhật bộ sưu tập.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể sửa bộ sưu tập.');
        } finally {
            setBusy(false);
        }
    }
    async function deleteCollection(item: (typeof collections)[number]) {
        if (!window.confirm(`Lưu trữ bộ sưu tập “${item.title}”?`)) return;
        setBusy(true);
        try {
            await backendApi.collections.remove(museumId, item.id);
            setCollections((old) => old.filter((x) => x.id !== item.id));
            setNotice('Đã lưu trữ bộ sưu tập.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể lưu trữ bộ sưu tập.');
        } finally {
            setBusy(false);
        }
    }
    async function editExhibition(item: (typeof exhibitions)[number]) {
        const nextTitle = window.prompt('Tên triển lãm', item.title);
        if (nextTitle === null) return;
        const nextSlug = window.prompt('Slug', item.slug);
        if (nextSlug === null) return;
        const nextDescription = window.prompt('Mô tả', item.description || '');
        if (nextDescription === null) return;
        setBusy(true);
        try {
            await backendApi.exhibitions.update(museumId, item.id, { title: nextTitle, slug: nextSlug, description: nextDescription });
            const r = await backendApi.exhibitions.manage(museumId);
            setExhibitions(r.data);
            setNotice('Đã cập nhật triển lãm.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể sửa triển lãm.');
        } finally {
            setBusy(false);
        }
    }
    async function deleteExhibition(item: (typeof exhibitions)[number]) {
        if (!window.confirm(`Lưu trữ triển lãm “${item.title}”?`)) return;
        setBusy(true);
        try {
            await backendApi.exhibitions.remove(museumId, item.id);
            setExhibitions((old) => old.filter((x) => x.id !== item.id));
            setNotice('Đã lưu trữ triển lãm.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể lưu trữ triển lãm.');
        } finally {
            setBusy(false);
        }
    }
    async function submitTour() {
        if (!tourId) return;
        setBusy(true);
        setError('');
        try {
            await backendApi.tours.submit(museumId, tourId);
            await refreshTours(museumId, tourId);
            setNotice('Tour đã được gửi duyệt.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể gửi duyệt tour.');
        } finally {
            setBusy(false);
        }
    }
    async function publishTour() {
        if (!tourId) return;
        setBusy(true);
        setError('');
        try {
            await backendApi.tours.publish(museumId, tourId);
            await refreshTours(museumId, tourId);
            setNotice('Tour đã được publish.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể publish tour.');
        } finally {
            setBusy(false);
        }
    }
    const targetOptions =
        hotspotType === 'artifact'
            ? artifacts.filter((a) => a.status === 'published').map((a) => ({ id: a.id, label: a.title }))
            : hotspotType === 'scene'
              ? scenes.filter((s) => s.id !== sceneId).map((s) => ({ id: s.id, label: s.title }))
              : [];
    return (
        <section className="section container">
            <div className="eyebrow">CMS · CURATION</div>
            <p>
                <a className="text-link" href="/admin/museums">
                    Quản lý bảo tàng (Platform Admin) →
                </a>
            </p>
            <h1>Quản trị bộ sưu tập, triển lãm và tour</h1>
            <p>Tạo nội dung theo phạm vi bảo tàng và workflow cha–con. Tour là bản ghi cha; scene thuộc tour; hotspot thuộc scene.</p>
            {error && (
                <p role="alert" className="empty-state">
                    {error}
                </p>
            )}
            {notice && (
                <p role="status" className="admin-footnote">
                    {notice}
                </p>
            )}
            <div className="admin-toolbar">
                <label>
                    Bảo tàng
                    <select value={museumId} onChange={(e) => setMuseumId(e.target.value)}>
                        {museums.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.name} · {m.role}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Loại nội dung
                    <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
                        <option value="collection">Bộ sưu tập</option>
                        <option value="exhibition">Triển lãm</option>
                        <option value="tour">Tour ảo</option>
                    </select>
                </label>
            </div>
            <form className="admin-form" onSubmit={createContent}>
                <label>
                    Tiêu đề
                    <input
                        required
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            setSlug(makeSlug(e.target.value));
                        }}
                    />
                </label>
                <label>
                    Slug
                    <input required value={slug} onChange={(e) => setSlug(e.target.value)} />
                </label>
                <label>
                    Mô tả
                    <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
                </label>
                {kind !== 'tour' && (
                    <fieldset>
                        <legend>Liên kết hiện vật</legend>
                        {artifacts
                            .filter((a) => a.status !== 'archived')
                            .map((a) => (
                                <label key={a.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                    <input
                                        type="checkbox"
                                        checked={selected.includes(a.id)}
                                        onChange={(e) => setSelected((old) => (e.target.checked ? [...old, a.id] : old.filter((x) => x !== a.id)))}
                                    />
                                    {a.title} · {a.status}
                                </label>
                            ))}
                    </fieldset>
                )}
                <button className="admin-button" disabled={busy || !museumId}>
                    {busy ? 'Đang lưu…' : 'Tạo nội dung'}
                </button>
            </form>
            <div className="content-block">
                {kind === 'collection' && (
                    <div className="admin-form">
                        <h2>Bộ sưu tập hiện có</h2>
                        {collections.map((item) => (
                            <div className="form-grid" key={item.id}>
                                <span>
                                    {item.title} · {item.status}
                                </span>
                                <button type="button" className="admin-button secondary" onClick={() => editCollection(item)}>
                                    Sửa
                                </button>
                                <button type="button" className="admin-button secondary" onClick={() => deleteCollection(item)}>
                                    Lưu trữ
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                {kind === 'exhibition' && (
                    <div className="admin-form">
                        <h2>Triển lãm hiện có</h2>
                        {exhibitions.map((item) => (
                            <div className="form-grid" key={item.id}>
                                <span>
                                    {item.title} · {item.status}
                                </span>
                                <button type="button" className="admin-button secondary" onClick={() => editExhibition(item)}>
                                    Sửa
                                </button>
                                <button type="button" className="admin-button secondary" onClick={() => deleteExhibition(item)}>
                                    Lưu trữ
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <h2>1. Chọn tour (virtual_tours)</h2>
                <p>Chọn tour đã tồn tại hoặc tạo tour mới ở biểu mẫu phía trên. Không cần sao chép/nhập Tour ID.</p>
                <div className="admin-form">
                    <label>
                        Tour cha
                        <select value={tourId} onChange={(e) => changeTour(e.target.value)}>
                            <option value="">Chọn tour</option>
                            {tours.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.title} · {t.status}
                                </option>
                            ))}
                        </select>
                    </label>
                    {selectedTour && (
                        <>
                            <div className="form-grid">
                                <button type="button" className="admin-button secondary" onClick={editTour}>
                                    Sửa tour
                                </button>
                                <button type="button" className="admin-button secondary" onClick={deleteTour}>
                                    Lưu trữ tour
                                </button>
                            </div>
                            <p className="admin-footnote">
                                Tour ID: {selectedTour.id}
                                <br />
                                Trạng thái: {selectedTour.status} · Số scene: {scenes.length}
                            </p>
                        </>
                    )}
                </div>
                <h2>2. Tạo scene (tour_scenes)</h2>
                <p>
                    Hỗ trợ tải lên ảnh phòng trưng bày với mọi kích thước và tỷ lệ (JPEG, PNG, WebP). Scene luôn được tạo bên trong tour cha đang
                    chọn. Scene đầu tiên tự động là scene bắt đầu.
                </p>
                <form className="admin-form" onSubmit={createScene}>
                    <label>
                        Tên scene
                        <input
                            required
                            value={sceneTitle}
                            onChange={(e) => setSceneTitle(e.target.value)}
                            placeholder="Ví dụ: Phòng trưng bày trống đồng"
                        />
                    </label>
                    <label>
                        Mô tả scene
                        <textarea value={sceneDescription} onChange={(e) => setSceneDescription(e.target.value)} />
                    </label>
                    <label>
                        Ảnh panorama equirectangular (2:1)
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => void choosePanorama(e.target.files?.[0] || null)}
                        />
                    </label>
                    {panoramaHint && <p className="admin-footnote">{panoramaHint}</p>}
                    <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input
                            type="checkbox"
                            checked={isStartScene || scenes.length === 0}
                            disabled={scenes.length === 0}
                            onChange={(e) => setIsStartScene(e.target.checked)}
                        />{' '}
                        Đặt scene này làm điểm bắt đầu (sẽ thay scene bắt đầu hiện tại)
                    </label>
                    <button className="admin-button" disabled={busy || !tourId || !sceneTitle}>
                        {busy ? 'Đang lưu…' : 'Upload và tạo scene thuộc tour'}
                    </button>
                </form>
                <h2>3. Chọn scene để biên tập hotspot</h2>
                <div className="admin-form">
                    <label>
                        Scene thuộc tour đã chọn
                        <select value={sceneId} onChange={(e) => setSceneId(e.target.value)}>
                            <option value="">Chọn scene</option>
                            {scenes.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.displayOrder}. {s.title}
                                    {s.isStartScene ? ' · Scene bắt đầu' : ''}
                                </option>
                            ))}
                        </select>
                    </label>
                    {scenes.length > 0 && (
                        <ul>
                            {scenes.map((s) => (
                                <li key={s.id}>
                                    <button
                                        type="button"
                                        className="text-link"
                                        onClick={() => {
                                            setSceneId(s.id);
                                            setSceneTitle(s.title);
                                            setSceneDescription(s.description || '');
                                            setIsStartScene(s.isStartScene);
                                        }}
                                    >
                                        {s.displayOrder}. {s.title} {s.isStartScene ? '(Start)' : ''} ·{' '}
                                        {s.panoramaMediaId ? 'Có panorama' : 'Chưa có panorama'}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                    {sceneId && (
                        <div className="admin-form">
                            <h3>Chỉnh sửa scene đang chọn</h3>
                            <label>
                                Tiêu đề
                                <input value={sceneTitle} onChange={(e) => setSceneTitle(e.target.value)} />
                            </label>
                            <label>
                                Mô tả
                                <textarea value={sceneDescription} onChange={(e) => setSceneDescription(e.target.value)} />
                            </label>
                            <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <input type="checkbox" checked={isStartScene} onChange={(e) => setIsStartScene(e.target.checked)} /> Đặt làm scene bắt
                                đầu
                            </label>
                            <div className="form-grid">
                                <button type="button" className="admin-button" disabled={busy} onClick={updateSelectedScene}>
                                    Lưu scene
                                </button>
                                <button type="button" className="admin-button secondary" disabled={busy} onClick={removeSelectedScene}>
                                    Xóa scene
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                <h2>4. Tạo hotspot (tour_hotspots)</h2>
                <form className="admin-form" onSubmit={createHotspot}>
                    <label>
                        Loại hotspot
                        <select
                            value={hotspotType}
                            onChange={(e) => {
                                setHotspotType(e.target.value as typeof hotspotType);
                                setTargetId('');
                            }}
                        >
                            <option value="artifact">Liên kết hiện vật</option>
                            <option value="scene">Đi đến scene khác trong cùng tour</option>
                            <option value="info">Thông tin</option>
                        </select>
                    </label>
                    <label>
                        Nhãn hotspot
                        <input required value={hotspotLabel} onChange={(e) => setHotspotLabel(e.target.value)} />
                    </label>
                    <div className="form-grid">
                        <label>
                            Yaw
                            <input type="number" min={-360} max={360} step="0.1" value={yaw} onChange={(e) => setYaw(e.target.value)} />
                        </label>
                        <label>
                            Pitch
                            <input type="number" min={-90} max={90} step="0.1" value={pitch} onChange={(e) => setPitch(e.target.value)} />
                        </label>
                    </div>
                    {hotspotType !== 'info' ? (
                        <label>
                            {hotspotType === 'artifact' ? 'Hiện vật đích (đã publish)' : 'Scene đích trong cùng tour'}
                            <select required value={targetId} onChange={(e) => setTargetId(e.target.value)}>
                                <option value="">Chọn đích</option>
                                {targetOptions.map((o) => (
                                    <option key={o.id} value={o.id}>
                                        {o.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    ) : (
                        <label>
                            Nội dung thông tin
                            <textarea required value={infoText} onChange={(e) => setInfoText(e.target.value)} />
                        </label>
                    )}
                    <button className="admin-button" disabled={busy || !tourId || !sceneId || !hotspotLabel || (hotspotType !== 'info' && !targetId)}>
                        Tạo hotspot cho scene đã chọn
                    </button>
                </form>
                {sceneId && (
                    <div className="admin-form">
                        <h3>Hotspot của scene đang chọn</h3>
                        {((scenes.find((s) => s.id === sceneId) as any)?.hotspots || []).map((h: ManagedHotspot) => (
                            <div key={h.id} className="form-grid">
                                <span>
                                    {h.label} · {h.type} · yaw {h.yaw}, pitch {h.pitch}
                                </span>
                                <button type="button" className="admin-button" onClick={() => editHotspot(h)}>
                                    Sửa
                                </button>
                                <button type="button" className="admin-button secondary" onClick={() => removeHotspot(h)}>
                                    Xóa
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <h2>5. Workflow tour</h2>
                <div className="form-grid">
                    <button
                        type="button"
                        className="admin-button"
                        disabled={busy || !tourId || selectedTour?.status !== 'draft'}
                        onClick={submitTour}
                    >
                        Gửi duyệt tour
                    </button>
                    <button
                        type="button"
                        className="admin-button"
                        disabled={
                            busy ||
                            !tourId ||
                            selectedTour?.status !== 'pending' ||
                            !museums.find((m) => m.id === museumId && m.role === 'museum_admin')
                        }
                        onClick={publishTour}
                    >
                        Publish tour (Museum Admin)
                    </button>
                </div>
            </div>
            <p className="admin-footnote">
                Lưu ý: CMS đang tạo và đọc được cấu trúc cha–con tour/scene/hotspot. Có thể sửa/xóa scene và hotspot; scene đang được hotspot khác
                tham chiếu không thể xóa cho đến khi gỡ liên kết. Panorama phải là tư liệu 360° có nguồn và quyền sử dụng phù hợp.
            </p>
        </section>
    );
}
