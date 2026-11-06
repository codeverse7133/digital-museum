'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Landmark, LogIn, LogOut, Plus, RefreshCw, Search, ShieldCheck, Trash2, X } from 'lucide-react';
import Link from 'next/link';
import { backendApi, type ArtifactPayload, type ArtifactRecord } from '@/lib/backend-api';

type MuseumOption = { id: string; name: string; slug: string; address?: string | null; role?: string };
type ArtifactForm = {
    accessionNumber: string;
    title: string;
    slug: string;
    summary: string;
    description: string;
    historicalPeriod: string;
    dateDisplay: string;
    material: string;
    dimensions: string;
    originLocation: string;
    provenance: string;
    category: string;
};
const emptyForm: ArtifactForm = {
    accessionNumber: '',
    title: '',
    slug: '',
    summary: '',
    description: '',
    historicalPeriod: '',
    dateDisplay: '',
    material: '',
    dimensions: '',
    originLocation: '',
    provenance: '',
    category: '',
};
const fields: Array<{ key: keyof ArtifactForm; label: string; required?: boolean; multiline?: boolean; hint?: string }> = [
    { key: 'accessionNumber', label: 'Mã kiểm kê', hint: 'Mã định danh theo sổ kiểm kê của bảo tàng' },
    { key: 'title', label: 'Tên hiện vật', required: true },
    { key: 'slug', label: 'Slug URL', required: true, hint: 'Ví dụ: trong-dong-dong-son' },
    { key: 'summary', label: 'Tóm tắt', multiline: true },
    { key: 'description', label: 'Mô tả chi tiết', required: true, multiline: true },
    { key: 'historicalPeriod', label: 'Thời kỳ / niên đại' },
    { key: 'dateDisplay', label: 'Niên đại hiển thị', hint: 'Ví dụ: Thế kỷ XV; khoảng năm 1930' },
    { key: 'material', label: 'Chất liệu' },
    { key: 'dimensions', label: 'Kích thước' },
    { key: 'originLocation', label: 'Nơi phát hiện / xuất xứ' },
    { key: 'provenance', label: 'Lịch sử sở hữu / nguồn gốc (Provenance)', multiline: true },
    { key: 'category', label: 'Loại hình / chủ đề' },
];
const slugify = (value: string) =>
    value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
const formFrom = (item: ArtifactRecord): ArtifactForm => ({
    accessionNumber: item.accessionNumber || '',
    title: item.title,
    slug: item.slug,
    summary: item.summary || '',
    description: item.description,
    historicalPeriod: item.historicalPeriod || '',
    dateDisplay: item.dateDisplay || '',
    material: item.material || '',
    dimensions: item.dimensions || '',
    originLocation: item.originLocation || '',
    provenance: item.provenance || '',
    category: item.category || '',
});
const payloadFrom = (form: ArtifactForm): ArtifactPayload => ({
    ...form,
    accessionNumber: form.accessionNumber || null,
    summary: form.summary || null,
    historicalPeriod: form.historicalPeriod || null,
    dateDisplay: form.dateDisplay || null,
    material: form.material || null,
    dimensions: form.dimensions || null,
    originLocation: form.originLocation || null,
    provenance: form.provenance || null,
    category: form.category || null,
});

export default function AdminClient() {
    const [museums, setMuseums] = useState<MuseumOption[]>([]);
    const [museumId, setMuseumId] = useState('');
    const [authenticated, setAuthenticated] = useState(false);
    const [authChecking, setAuthChecking] = useState(true);
    const [email, setEmail] = useState('editor@seaheritage.test');
    const [password, setPassword] = useState('DemoPass123!');
    const [userLabel, setUserLabel] = useState('');
    const [rows, setRows] = useState<ArtifactRecord[]>([]);
    const [query, setQuery] = useState('');
    const [form, setForm] = useState<ArtifactForm>(emptyForm);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [viewing, setViewing] = useState<ArtifactRecord | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [assetFile, setAssetFile] = useState<File | null>(null);
    const [assetType, setAssetType] = useState<'image' | 'model3d'>('image');
    const [narrationText, setNarrationText] = useState('');
    const [narrationTitle, setNarrationTitle] = useState('Thuyết minh hiện vật');
    const [audioFile, setAudioFile] = useState<File | null>(null);

    useEffect(() => {
        let alive = true;
        backendApi.auth
            .me()
            .then(async (result) => {
                if (!alive) return;
                setAuthenticated(true);
                setUserLabel(result.data.email);
                const memberships = await backendApi.auth.museums();
                if (!alive) return;
                setMuseums(memberships.data || []);
                setMuseumId(memberships.data?.[0]?.id || '');
            })
            .catch(() => {
                if (alive) setAuthenticated(false);
            })
            .finally(() => {
                if (alive) setAuthChecking(false);
            });
        return () => {
            alive = false;
        };
    }, []);

    const loadRows = useCallback(
        async (currentMuseum: string) => {
            if (!authenticated || !currentMuseum) return;
            setBusy(true);
            setError('');
            try {
                const result = await backendApi.artifacts.manage(currentMuseum, query);
                setRows(result.data || []);
            } catch (e) {
                setError(e instanceof Error ? e.message : 'Không tải được hiện vật.');
            } finally {
                setBusy(false);
            }
        },
        [query, authenticated]
    );
    useEffect(() => {
        if (authenticated && museumId) void loadRows(museumId);
    }, [authenticated, museumId, loadRows]);

    const filtered = useMemo(
        () => rows.filter((x) => `${x.title} ${x.accessionNumber || ''} ${x.category || ''}`.toLowerCase().includes(query.toLowerCase())),
        [rows, query]
    );
    const beginCreate = () => {
        setEditingId(null);
        setForm(emptyForm);
        setShowForm(true);
        setError('');
        setNotice('');
    };
    const beginEdit = (item: ArtifactRecord) => {
        setEditingId(item.id);
        setForm(formFrom(item));
        setShowForm(true);
        setError('');
        setNotice('');
    };
    const closeForm = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
    };
    const updateField = (key: keyof ArtifactForm, value: string) =>
        setForm((old) => ({ ...old, [key]: value, ...(key === 'title' && !editingId ? { slug: slugify(value) } : {}) }));

    async function login(e: React.FormEvent) {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            const result = await backendApi.auth.login(email, password);
            console.log('Login result:', result);
            setAuthenticated(true);
            setUserLabel(result.user.email);
            const memberships = await backendApi.auth.museums();
            setMuseums(memberships.data || []);
            setMuseumId(memberships.data?.[0]?.id || '');
            setNotice('Đăng nhập thành công bằng phiên HttpOnly cookie.');
        } catch (e) {
            console.error('Login error:', e);
            setAuthenticated(false);
            setError(e instanceof Error ? e.message : 'Đăng nhập thất bại.');
        } finally {
            setBusy(false);
        }
    }
    async function logout() {
        try {
            await backendApi.auth.logout();
        } catch {}
        setAuthenticated(false);
        setRows([]);
        setMuseums([]);
        setMuseumId('');
        setUserLabel('');
        setNotice('Đã đăng xuất.');
    }
    async function saveArtifact(e: React.FormEvent) {
        e.preventDefault();
        if (!museumId) return;
        setBusy(true);
        setError('');
        setNotice('');
        try {
            const body = payloadFrom(form);
            if (editingId) await backendApi.artifacts.update(museumId, editingId, body);
            else await backendApi.artifacts.create(museumId, body);
            closeForm();
            setNotice(editingId ? 'Đã cập nhật hiện vật trong cơ sở dữ liệu.' : 'Đã tạo và xuất bản hiện vật trong cơ sở dữ liệu.');
            await loadRows(museumId);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không lưu được hiện vật.');
        } finally {
            setBusy(false);
        }
    }
    async function uploadArtifactAsset() {
        if (!museumId || !viewing || !assetFile) return;
        setBusy(true);
        setError('');
        try {
            const uploaded = await backendApi.media.upload(museumId, assetFile, assetType);
            await backendApi.artifacts.linkMedia(museumId, viewing.id, uploaded.data.id, assetType === 'model3d' ? 'model3d' : 'gallery');
            setNotice('Đã tải lên và liên kết media với hiện vật.');
            setAssetFile(null);
            await loadRows(museumId);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Tải media thất bại.');
        } finally {
            setBusy(false);
        }
    }
    async function createAudioGuide() {
        if (!museumId || !viewing || !narrationText.trim() || !audioFile) return;
        setBusy(true);
        setError('');
        try {
            const narration = await backendApi.narrations.create(museumId, {
                artifactId: viewing.id,
                title: narrationTitle,
                textContent: narrationText,
                language: 'vi-VN',
            });
            const audio = await backendApi.media.upload(museumId, audioFile, 'audio');
            await backendApi.narrations.attachAudio(museumId, narration.data.id, audio.data.id);
            setNotice('Đã tạo transcript và gắn tệp audio. Audio guide sẽ xuất hiện ở trang hiện vật công khai.');
            setNarrationText('');
            setAudioFile(null);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không tạo được audio guide.');
        } finally {
            setBusy(false);
        }
    }

    async function deleteArtifact(item: ArtifactRecord) {
        if (!confirm(`Xóa hiện vật “${item.title}”?\n\nBản ghi sẽ được chuyển sang trạng thái archived và không còn xuất hiện ngoài website.`))
            return;
        setBusy(true);
        setError('');
        try {
            await backendApi.artifacts.remove(museumId, item.id);
            setNotice('Đã xóa (lưu trữ) hiện vật.');
            await loadRows(museumId);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không xóa được hiện vật.');
        } finally {
            setBusy(false);
        }
    }

    if (authChecking)
        return (
            <div className="admin-layout">
                <section className="admin-main">
                    <p>Đang kiểm tra phiên đăng nhập…</p>
                </section>
            </div>
        );
    if (!authenticated)
        return (
            <div className="admin-layout">
                <aside className="admin-sidebar">
                    <b>
                        Di sản.số <span>CMS</span>
                    </b>
                    <Link href="/">← Về website</Link>
                </aside>
                <section className="admin-main">
                    <div className="eyebrow">KHU VỰC QUẢN TRỊ · ĐĂNG NHẬP</div>
                    <h1>Quản lý hiện vật</h1>
                    <p>
                        Đăng nhập bằng tài khoản có quyền Editor hoặc Museum Admin. Mọi thao tác được xác thực và lưu vào PostgreSQL qua NestJS API.
                    </p>
                    <form className="admin-login" onSubmit={login}>
                        <label>
                            Email
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
                        </label>
                        <label>
                            Mật khẩu
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />
                        </label>
                        <button className="admin-button" disabled={busy}>
                            <LogIn size={15} />
                            {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
                        </button>
                        <p className="admin-help">Tài khoản demo local: editor@seaheritage.test / DemoPass123! (chỉ dùng môi trường phát triển).</p>
                    </form>
                    {error && <p className="admin-error">{error}</p>}
                </section>
            </div>
        );

    const selectedMuseum = museums.find((m) => m.id === museumId);
    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <b>
                    Di sản.số <span>CMS</span>
                </b>
                <Link href="/">← Về website</Link>
                <a href="#artifacts" className="active">
                    <Landmark size={15} /> Hiện vật
                </a>
                <div className="admin-user">
                    <ShieldCheck size={14} />
                    <span>{userLabel}</span>
                </div>
                <button className="admin-logout" onClick={logout}>
                    <LogOut size={14} /> Đăng xuất
                </button>
            </aside>
            <section className="admin-main" id="artifacts">
                <div className="admin-toolbar">
                    <div>
                        <div className="eyebrow">QUẢN TRỊ NỘI DUNG · KẾT NỐI BACKEND</div>
                        <h1>Danh mục hiện vật</h1>
                        <p>Thêm, chỉnh sửa và lưu hiện vật trực tiếp vào cơ sở dữ liệu. Bản ghi mới được xuất bản ngay, không tạo bản nháp.</p>
                    </div>
                    <button className="admin-button" onClick={beginCreate}>
                        <Plus size={15} /> Thêm hiện vật
                    </button>
                </div>
                <div className="admin-controls">
                    <label>
                        Bảo tàng quản lý
                        <select value={museumId} onChange={(e) => setMuseumId(e.target.value)}>
                            {museums.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name} · {m.role}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="admin-search">
                        <Search size={15} />
                        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm tên, mã kiểm kê, chủ đề…" />
                    </label>
                    <button className="filter-chip" onClick={() => void loadRows(museumId)} disabled={busy}>
                        <RefreshCw size={14} /> Tải lại
                    </button>
                </div>
                {notice && <div className="admin-success">{notice}</div>}
                {error && <div className="admin-error">{error}</div>}
                <div className="admin-summary">
                    <strong>{filtered.length}</strong>
                    <span>hiện vật trong {selectedMuseum?.name || 'bảo tàng đã chọn'}</span>
                    <span className="admin-live">
                        <i /> Dữ liệu từ API
                    </span>
                </div>
                {showForm && (
                    <form className="artifact-form" onSubmit={saveArtifact}>
                        <div className="form-heading">
                            <div>
                                <div className="eyebrow">{editingId ? 'CHỈNH SỬA HỒ SƠ' : 'HỒ SƠ HIỆN VẬT MỚI'}</div>
                                <h2>{editingId ? 'Cập nhật hiện vật' : 'Thêm hiện vật vào bảo tàng'}</h2>
                            </div>
                            <button type="button" className="icon-close" onClick={closeForm} aria-label="Đóng">
                                <X size={18} />
                            </button>
                        </div>
                        <div className="artifact-form-grid">
                            {fields.map((field) => (
                                <label key={field.key} className={field.multiline ? 'wide' : ''}>
                                    {field.label}
                                    {field.multiline ? (
                                        <textarea
                                            rows={field.key === 'description' ? 5 : 3}
                                            value={form[field.key]}
                                            onChange={(e) => updateField(field.key, e.target.value)}
                                            required={field.required}
                                        />
                                    ) : (
                                        <input
                                            value={form[field.key]}
                                            onChange={(e) => updateField(field.key, e.target.value)}
                                            required={field.required}
                                        />
                                    )}
                                    {field.hint && <small>{field.hint}</small>}
                                </label>
                            ))}
                        </div>
                        <div className="form-actions">
                            <span>
                                Trạng thái khi lưu: <b>published</b>
                            </span>
                            <button type="button" className="filter-chip" onClick={closeForm}>
                                Hủy
                            </button>
                            <button className="admin-button" disabled={busy}>
                                {busy ? 'Đang lưu…' : editingId ? 'Lưu thay đổi' : 'Tạo và xuất bản'}
                            </button>
                        </div>
                    </form>
                )}
                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Mã kiểm kê</th>
                                <th>Tên hiện vật</th>
                                <th>Chủ đề</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.accessionNumber || '—'}</td>
                                    <td>
                                        <b>{item.title}</b>
                                        <small className="table-sub">{item.slug}</small>
                                    </td>
                                    <td>{item.category || '—'}</td>
                                    <td>
                                        <span className={`status-pill ${item.status === 'archived' ? 'pending' : ''}`}>{item.status}</span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <button className="filter-chip" onClick={() => setViewing(item)}>
                                                Xem
                                            </button>
                                            <button className="filter-chip" onClick={() => beginEdit(item)} disabled={item.status === 'archived'}>
                                                Sửa
                                            </button>
                                            <button
                                                className="filter-chip danger"
                                                onClick={() => void deleteArtifact(item)}
                                                disabled={item.status === 'archived'}
                                            >
                                                <Trash2 size={13} /> Xóa
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {!filtered.length && (
                                <tr>
                                    <td colSpan={5} className="empty-state">
                                        {busy ? 'Đang tải dữ liệu…' : 'Chưa có hiện vật phù hợp. Hãy thêm hiện vật đầu tiên.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {viewing && (
                    <div className="artifact-modal-backdrop" role="presentation" onClick={() => setViewing(null)}>
                        <section
                            className="artifact-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Chi tiết hiện vật"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="form-heading">
                                <div>
                                    <div className="eyebrow">HỒ SƠ HIỆN VẬT</div>
                                    <h2>{viewing.title}</h2>
                                </div>
                                <button type="button" className="icon-close" onClick={() => setViewing(null)} aria-label="Đóng">
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="artifact-detail-grid">
                                {fields.map((field) => (
                                    <div key={field.key} className={field.multiline ? 'wide' : ''}>
                                        <small>{field.label}</small>
                                        <p>{viewing[field.key] || '—'}</p>
                                    </div>
                                ))}
                                <div>
                                    <small>Trạng thái</small>
                                    <p>{viewing.status}</p>
                                </div>
                            </div>
                            <div className="admin-media-tools">
                                <h3>Ảnh và mô hình 3D</h3>
                                <label>
                                    Loại media
                                    <select value={assetType} onChange={(e) => setAssetType(e.target.value as 'image' | 'model3d')}>
                                        <option value="image">Ảnh hiện vật</option>
                                        <option value="model3d">Mô hình GLB/glTF</option>
                                    </select>
                                </label>
                                <input
                                    type="file"
                                    accept={
                                        assetType === 'image' ? 'image/jpeg,image/png,image/webp' : '.glb,.gltf,model/gltf-binary,model/gltf+json'
                                    }
                                    onChange={(e) => setAssetFile(e.target.files?.[0] || null)}
                                />
                                <button
                                    className="admin-button"
                                    type="button"
                                    onClick={() => void uploadArtifactAsset()}
                                    disabled={busy || !assetFile}
                                >
                                    Tải lên và liên kết
                                </button>
                                <h3>Audio thuyết minh</h3>
                                <label>
                                    Tiêu đề
                                    <input value={narrationTitle} onChange={(e) => setNarrationTitle(e.target.value)} />
                                </label>
                                <label>
                                    Transcript
                                    <textarea
                                        rows={5}
                                        value={narrationText}
                                        onChange={(e) => setNarrationText(e.target.value)}
                                        placeholder="Nội dung thuyết minh để khách tham quan đọc theo…"
                                    />
                                </label>
                                <label>
                                    Tệp audio (MP3/WAV/OGG)
                                    <input
                                        type="file"
                                        accept="audio/mpeg,audio/wav,audio/ogg"
                                        onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                                    />
                                </label>
                                <button
                                    className="admin-button"
                                    type="button"
                                    onClick={() => void createAudioGuide()}
                                    disabled={busy || !audioFile || !narrationText.trim()}
                                >
                                    Tạo transcript và gắn audio
                                </button>
                                <small>Audio được tải lên từ file có sẵn; TTS tự động chưa được cấu hình.</small>
                            </div>
                            <button
                                className="admin-button"
                                onClick={() => {
                                    setViewing(null);
                                    beginEdit(viewing);
                                }}
                                disabled={viewing.status === 'archived'}
                            >
                                Chỉnh sửa hồ sơ
                            </button>
                        </section>
                    </div>
                )}
                <div className="admin-footnote">
                    <CheckCircle2 size={14} /> Tạo và cập nhật được lưu ngay vào PostgreSQL. Xóa sử dụng soft-delete (archived) để bảo toàn lịch sử và
                    quan hệ dữ liệu.
                </div>
            </section>
        </div>
    );
}
