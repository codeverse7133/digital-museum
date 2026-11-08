import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Shell, Eyebrow } from '@/components/site';
import { backendApi, ApiError } from '@/lib/backend-api';
export const dynamic = 'force-dynamic';
export default async function CollectionDetail({ params }: { params: { slug: string } }) {
    let c;
    try {
        c = (await backendApi.public.collection(params.slug)).data;
    } catch (e) {
        if (e instanceof ApiError && e.status === 404) notFound();
        return (
            <Shell>
                <section className="section container">
                    <h1>Không thể tải bộ sưu tập</h1>
                    <p>Kiểm tra backend API và thử lại.</p>
                </section>
            </Shell>
        );
    }
    return (
        <Shell>
            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <Link href="/">Trang chủ</Link> / <Link href="/collections">Bộ sưu tập</Link> / {c.title}
                    </div>
                    <Eyebrow>BỘ SƯU TẬP</Eyebrow>
                    <h1>{c.title}</h1>
                    <p>{c.description}</p>
                </div>
            </section>
            <section className="section container">
                <h2>Hiện vật trong bộ sưu tập</h2>
                {c.artifacts?.length ? (
                    <div className="card-grid">
                        {c.artifacts.map(
                            (link) =>
                                link.artifact && (
                                    <Link key={link.artifactId} href={`/artifacts/${link.artifact.slug}`} className="artifact-card">
                                        <div className="artifact-info">
                                            <div className="card-kicker">HIỆN VẬT</div>
                                            <h3>{link.artifact.title}</h3>
                                            <p>{link.artifact.summary}</p>
                                            <span className="artifact-foot">Mở hồ sơ →</span>
                                        </div>
                                    </Link>
                                )
                        )}
                    </div>
                ) : (
                    <p>Chưa có hiện vật được liên kết.</p>
                )}
            </section>
        </Shell>
    );
}
