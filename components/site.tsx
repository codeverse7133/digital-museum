import Link from 'next/link';
import { Anchor, ArrowRight, Compass, Search, Menu, Bookmark, Waves, MapPin, Clock3, AudioLines, ShieldCheck } from 'lucide-react';
import { museums } from '@/lib/data';

export function Header() {
    return (
        <>
            <div className="topline">
                DIGITAL MUSEUM <span>·</span> A DIGITAL GATEWAY TO VIETNAMESE MUSEUMS
            </div>
            <header className="site-header">
                <Link href="/" className="brand">
                    <span className="brand-mark">
                        <Compass size={23} />
                    </span>
                    <span>
                        di sản<span className="brand-light">.số</span>
                    </span>
                </Link>
                <nav className="desktop-nav">
                    <Link href="/museums">Bảo tàng</Link>
                    <Link href="/collections">Bộ sưu tập</Link>
                    <Link href="/exhibitions">Triển lãm</Link>
                    <Link href="/tours">Tham quan ảo</Link>
                </nav>
                <div className="header-actions">
                    <Link className="icon-link" href="/search" aria-label="Tìm kiếm">
                        <Search size={19} />
                    </Link>
                    <Link className="header-cta" href="/admin">
                        Không gian quản trị <ArrowRight size={15} />
                    </Link>
                    <button className="mobile-menu" aria-label="Menu">
                        <Menu />
                    </button>
                </div>
            </header>
        </>
    );
}
export function Footer() {
    return (
        <footer className="footer">
            <div>
                <Link href="/" className="brand footer-brand">
                    <span className="brand-mark">
                        <Compass size={22} />
                    </span>
                    <span>
                        di sản<span className="brand-light">.số</span>
                    </span>
                </Link>
                <p>Cổng khám phá bảo tàng, bộ sưu tập, hiện vật và di sản văn hóa Việt Nam trên môi trường số.</p>
            </div>
            <div>
                <b>Khám phá</b>
                <Link href="/museums">Bảo tàng</Link>
                <Link href="/collections">Bộ sưu tập</Link>
                <Link href="/exhibitions">Triển lãm</Link>
            </div>
            <div>
                <b>Dành cho bảo tàng</b>
                <Link href="/admin">Quản trị nội dung</Link>
                <Link href="/admin/review">Duyệt nội dung</Link>
            </div>
            <div className="footer-note">
                © 2026 Digital Museum
                <br />
                Bản dựng giao diện MVP · Dữ liệu demo
            </div>
        </footer>
    );
}
export function Shell({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <main>{children}</main>
            <Footer />
        </>
    );
}
export function Eyebrow({ children }: { children: React.ReactNode }) {
    return (
        <div className="eyebrow">
            <span /> {children}
        </div>
    );
}
export function SectionHeading({
    eyebrow,
    title,
    description,
    href,
    label,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    href?: string;
    label?: string;
}) {
    return (
        <div className="section-heading">
            <div>
                <Eyebrow>{eyebrow}</Eyebrow>
                <h2>{title}</h2>
                {description && <p>{description}</p>}
            </div>
            {href && (
                <Link className="text-link" href={href}>
                    {label || 'Khám phá tất cả'} <ArrowRight size={16} />
                </Link>
            )}
        </div>
    );
}
export function ImageCard({
    image,
    title,
    kicker,
    description,
    href,
    meta,
}: {
    image: string;
    title: string;
    kicker: string;
    description: string;
    href: string;
    meta?: string;
}) {
    return (
        <Link href={href} className="image-card">
            <div className="image-wrap">
                <img src={image} alt="" />
                <span className="card-arrow">
                    <ArrowRight size={17} />
                </span>
            </div>
            <div className="image-card-copy">
                <div className="card-kicker">{kicker}</div>
                <h3>{title}</h3>
                <p>{description}</p>
                {meta && <div className="card-meta">{meta}</div>}
            </div>
        </Link>
    );
}
export function ArtifactCard({ artifact }: { artifact: import('@/lib/data').Artifact }) {
    const museum = museums.find((m) => m.id === artifact.museumId);
    return (
        <Link href={`/artifacts/${artifact.slug}`} className="artifact-card">
            <div className="artifact-image">
                <img src={artifact.cover} alt="" />
                <span className="artifact-save">
                    <Bookmark size={16} />
                </span>
            </div>
            <div className="artifact-info">
                <div className="card-kicker">
                    {artifact.category} <span>·</span> {artifact.accessionNumber}
                </div>
                <h3>{artifact.title}</h3>
                <p>{artifact.summary}</p>
                <div className="artifact-foot">
                    <span>{museum?.name}</span>
                    <ArrowRight size={15} />
                </div>
            </div>
        </Link>
    );
}
export function DemoNotice() {
    return (
        <div className="demo-notice">
            <ShieldCheck size={16} />
            <span>
                <b>Dữ liệu minh họa:</b> các hiện vật, hình ảnh, niên đại và nguồn tham khảo trong bản dựng này là dữ liệu giả lập, không phải hồ sơ
                lịch sử hoặc chứng cứ đã thẩm định.
            </span>
        </div>
    );
}
