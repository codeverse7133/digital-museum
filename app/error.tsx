'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Shell } from '@/components/site';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error('Unhandled app error:', error);
    }, [error]);

    return (
        <Shell>
            <section
                className="section container"
                style={{
                    minHeight: '60vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                }}
            >
                <div
                    style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        background: '#F8E8E6',
                        color: '#8C3C2E',
                        display: 'grid',
                        placeItems: 'center',
                        marginBottom: 20,
                    }}
                >
                    <AlertCircle size={32} />
                </div>
                <h1 style={{ fontFamily: 'Noto Serif, Georgia, serif', fontSize: 32, color: '#17353B', margin: '0 0 12px' }}>Đã có lỗi xảy ra</h1>
                <p style={{ maxWidth: 500, color: '#617175', fontSize: 14, lineHeight: 1.8, margin: '0 0 24px' }}>
                    {error?.message || 'Không thể hiển thị trang vào thời điểm này. Vui lòng tải lại hoặc quay về trang chủ.'}
                </p>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
                    <button
                        onClick={() => reset()}
                        className="button-primary"
                        style={{
                            border: 0,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            background: '#123B43',
                            color: '#FFFEFA',
                            padding: '12px 22px',
                            borderRadius: 4,
                        }}
                    >
                        <RefreshCw size={16} /> Thử lại
                    </button>
                    <Link
                        href="/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            background: '#FFFEFA',
                            color: '#17353B',
                            border: '1px solid #D5DAD4',
                            padding: '12px 22px',
                            borderRadius: 4,
                            textDecoration: 'none',
                            fontSize: 13,
                            fontWeight: 500,
                        }}
                    >
                        <Home size={16} /> Về trang chủ
                    </Link>
                </div>
            </section>
        </Shell>
    );
}
