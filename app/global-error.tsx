'use client';

import Link from 'next/link';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, background: '#F4F1EA', color: '#17353B', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#F8E8E6', color: '#8C3C2E', display: 'grid', placeItems: 'center', marginBottom: 20 }}>
            <AlertCircle size={32} />
          </div>
          <h1 style={{ fontSize: 28, margin: '0 0 12px' }}>Lỗi ứng dụng</h1>
          <p style={{ maxWidth: 480, color: '#617175', fontSize: 14, lineHeight: 1.8, margin: '0 0 24px' }}>
            {error?.message || 'Hệ thống gặp sự cố ngoài dự kiến. Vui lòng tải lại.'}
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => reset()}
              style={{ border: 0, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, background: '#123B43', color: '#FFFEFA', padding: '12px 22px', borderRadius: 4, fontSize: 14 }}
            >
              <RefreshCw size={16} /> Tải lại
            </button>
            <Link
              href="/"
              style={{ display: 'inline-flex', alignItems: 'center', background: '#FFFEFA', color: '#17353B', border: '1px solid #D5DAD4', padding: '12px 22px', borderRadius: 4, textDecoration: 'none', fontSize: 14 }}
            >
              Về trang chủ
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
