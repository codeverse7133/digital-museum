'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { backendApi } from '@/lib/backend-api';

type Result = { id: string; type: 'artifact' | 'collection' | 'exhibition'; title: string; summary?: string | null; slug: string; museumId: string };
export default function SearchClient() {
    const [query, setQuery] = useState('trống đồng');
    const [results, setResults] = useState<Result[]>([]);
    const [total, setTotal] = useState(0);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function search(value = query) {
        if (!value.trim()) {
            setResults([]);
            setTotal(0);
            return;
        }
        setBusy(true);
        setError('');
        try {
            const response = await backendApi.public.search(value);
            setResults(response.data);
            setTotal(response.meta.total);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Không thể tìm kiếm');
            setResults([]);
        } finally {
            setBusy(false);
        }
    }
    useEffect(() => {
        void search('trống đồng');
    }, []);
    const href = (r: Result) =>
        r.type === 'artifact' ? `/artifacts/${r.slug}` : r.type === 'collection' ? `/collections/${r.slug}` : `/exhibitions/${r.slug}`;
    return (
        <>
            <form
                className="search-bar"
                onSubmit={(e) => {
                    e.preventDefault();
                    void search();
                }}
            >
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo tên hiện vật, chủ đề, mã kiểm kê..." />
                <button type="submit" disabled={busy}>
                    <Search size={16} /> {busy ? 'Đang tìm…' : 'Tìm kiếm'}
                </button>
            </form>
            <p style={{ fontSize: 12, color: '#617175', margin: '20px 0' }}>
                Tìm thấy <b>{total}</b> kết quả từ dữ liệu đã xuất bản trên hệ thống.
            </p>
            {error && (
                <p role="alert" className="empty-state">
                    {error}. Hãy kiểm tra backend API.
                </p>
            )}
            {results.length ? (
                <div className="card-grid">
                    {results.map((r) => (
                        <Link key={`${r.type}-${r.id}`} href={href(r)} className="artifact-card">
                            <div className="artifact-info">
                                <div className="card-kicker">
                                    {r.type === 'artifact' ? 'HIỆN VẬT' : r.type === 'collection' ? 'BỘ SƯU TẬP' : 'TRIỂN LÃM'}
                                </div>
                                <h3>{r.title}</h3>
                                <p>{r.summary}</p>
                                <div className="artifact-foot">
                                    Mở nội dung <ArrowRight size={15} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                !busy && !error && <div className="empty-state">Không có kết quả. Hãy thử từ khóa khác.</div>
            )}
        </>
    );
}
