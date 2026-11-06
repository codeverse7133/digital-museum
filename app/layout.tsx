import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Di sản.số — Digital Museum', description: 'Nền tảng khám phá di sản biển và hàng hải.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="vi">
            <body>{children}</body>
        </html>
    );
}
