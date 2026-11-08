import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
    title: 'Di sản.số — Digital Museum',
    description: 'Cổng khám phá bảo tàng Việt Nam, bộ sưu tập, hiện vật và di sản văn hóa trên môi trường số.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="vi">
            <body>{children}</body>
        </html>
    );
}
