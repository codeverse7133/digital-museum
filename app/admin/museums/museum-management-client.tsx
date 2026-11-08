'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { backendApi } from '@/lib/backend-api';

type Museum = {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    address?: string | null;
    contactEmail?: string | null;
    websiteUrl?: string | null;
    status: string;
};
const slugify = (v: string) =>
    v
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
export default function MuseumManagementClient() {
    const [rows, setRows] = useState<Museum[]>([]);
    const [platformAdmin, setPlatformAdmin] = useState(false);
    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [editing, setEditing] = useState('');
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [busy, setBusy] = useState(false);
    async function load() {
        const me = await backendApi.auth.me();
        if (me.data.platformRole !== 'platform_admin') {
            setPlatformAdmin(false);
            return;
        }
        setPlatformAdmin(true);
        const r = await backendApi.museums.manage();
        setRows(r.data);
    }
    useEffect(() => {
        load().catch((e) => setError(e instanceof Error ? e.message : 'Không tải được danh sách bảo tàng.'));
    }, []);
    function reset() {
        setEditing('');
        setName('');
        setSlug('');
        setDescription('');
        setAddress('');
        setContactEmail('');
        setWebsiteUrl('');
    }
    function edit(row: Museum) {
        setEditing(row.id);
        setName(row.name);
        setSlug(row.slug);
        setDescription(row.description || '');
        setAddress(row.address || '');
        setContactEmail(row.contactEmail || '');
        setWebsiteUrl(row.websiteUrl || '');
    }
    async function save(e: React.FormEvent) {
        e.preventDefault();
        setBusy(true);
        setError('');
        setNotice('');
        const body = { name, slug, description, address, contactEmail: contactEmail || undefined, websiteUrl: websiteUrl || undefined };
        try {
            if (editing) await backendApi.museums.update(editing, body);
            else await backendApi.museums.create(body);
            await load();
            reset();
            setNotice(editing ? 'Đã cập nhật bảo tàng.' : 'Đã tạo bảo tàng ở trạng thái draft.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể lưu bảo tàng.');
        } finally {
            setBusy(false);
        }
    }
    async function status(row: Museum) {
        setBusy(true);
        try {
            if (row.status === 'active') await backendApi.museums.suspend(row.id);
            else await backendApi.museums.activate(row.id);
            await load();
            setNotice('Đã cập nhật trạng thái bảo tàng.');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể đổi trạng thái.');
        } finally {
            setBusy(false);
        }
    }
    if (!platformAdmin)
        return (
            <main className="section container">
                <h1>Quản trị bảo tàng</h1>
                <p>Chức năng này chỉ dành cho Platform Admin.</p>
                <Link href="/admin">Quay lại quản trị</Link>
            </main>
        );
    return (
        <main className="section container">
            <div className="eyebrow">PLATFORM CMS</div>
            <h1>Quản lý bảo tàng</h1>
            <p>Tạo, chỉnh sửa, kích hoạt hoặc tạm ngưng từng bảo tàng. Thành viên và nội dung vẫn được quản lý theo phạm vi museum.</p>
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
            <form className="admin-form" onSubmit={save}>
                <h2>{editing ? 'Chỉnh sửa bảo tàng' : 'Tạo bảo tàng mới'}</h2>
                <label>
                    Tên bảo tàng
                    <input
                        required
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (!editing) setSlug(slugify(e.target.value));
                        }}
                    />
                </label>
                <label>
                    Slug
                    <input required value={slug} onChange={(e) => setSlug(e.target.value)} />
                </label>
                <label>
                    Mô tả
                    <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                </label>
                <label>
                    Địa chỉ
                    <input value={address} onChange={(e) => setAddress(e.target.value)} />
                </label>
                <div className="form-grid">
                    <label>
                        Email liên hệ
                        <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
                    </label>
                    <label>
                        Website URL
                        <input type="url" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} />
                    </label>
                </div>
                <div className="form-grid">
                    <button className="admin-button" disabled={busy || !name || !slug}>
                        {busy ? 'Đang lưu…' : editing ? 'Lưu thay đổi' : 'Tạo bảo tàng'}
                    </button>
                    {editing && (
                        <button type="button" className="admin-button secondary" onClick={reset}>
                            Hủy sửa
                        </button>
                    )}
                </div>
            </form>
            <div className="content-block">
                <h2>Danh sách bảo tàng ({rows.length})</h2>
                {rows.map((row) => (
                    <div className="admin-form" key={row.id}>
                        <div className="form-grid">
                            <strong>{row.name}</strong>
                            <span>
                                {row.slug} · {row.status}
                            </span>
                            <button type="button" className="admin-button secondary" onClick={() => edit(row)}>
                                Sửa
                            </button>
                            <button type="button" className="admin-button secondary" disabled={busy} onClick={() => void status(row)}>
                                {row.status === 'active' ? 'Tạm ngưng' : 'Kích hoạt'}
                            </button>
                        </div>
                        <small>
                            {row.address || 'Chưa có địa chỉ'} · {row.contactEmail || 'Chưa có email'}
                        </small>
                    </div>
                ))}
            </div>
            <p className="admin-footnote">
                Tạo bảo tàng không tự động tạo membership. Platform Admin cần cấp Museum Admin/Editor thông qua quản lý thành viên sau khi tạo.
            </p>
        </main>
    );
}
