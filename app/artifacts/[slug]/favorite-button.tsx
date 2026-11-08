'use client';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { backendApi } from '@/lib/backend-api';
export default function FavoriteButton({ artifactId }: { artifactId: string }) {
    const [saved, setSaved] = useState(false);
    const [ready, setReady] = useState(false);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    useEffect(() => {
        backendApi.favorites
            .list()
            .then((r) => setSaved(r.data.some((x) => x.artifactId === artifactId)))
            .catch(() => {})
            .finally(() => setReady(true));
    }, [artifactId]);
    async function toggle() {
        setBusy(true);
        setMessage('');
        try {
            if (saved) {
                await backendApi.favorites.remove(artifactId);
                setSaved(false);
            } else {
                await backendApi.favorites.add(artifactId);
                setSaved(true);
            }
        } catch (e) {
            setMessage(
                e instanceof Error && 'status' in e && e.status === 401
                    ? 'Đăng nhập để lưu hiện vật yêu thích.'
                    : 'Không thể cập nhật danh sách yêu thích.'
            );
        } finally {
            setBusy(false);
        }
    }
    return (
        <div style={{ margin: '18px 0' }}>
            <button type="button" className="filter-chip" onClick={() => void toggle()} disabled={!ready || busy}>
                <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
                {busy ? 'Đang lưu…' : saved ? 'Đã lưu yêu thích' : 'Lưu hiện vật yêu thích'}
            </button>
            {message && (
                <small role="status" style={{ display: 'block', marginTop: 7 }}>
                    {message}
                </small>
            )}
        </div>
    );
}
