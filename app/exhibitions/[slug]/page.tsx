import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Shell, Eyebrow } from '@/components/site';
import { backendApi, ApiError } from '@/lib/backend-api';
export const dynamic = 'force-dynamic';
export default async function ExhibitionDetail({ params }: { params: { slug: string } }) {
    let e;
    try {
        e = (await backendApi.public.exhibition(params.slug)).data;
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) notFound();
        return (
            <Shell>
                <section className="section container">
                    <h1>Không thể tải triển lãm</h1>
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
                        <Link href="/">Trang chủ</Link> / <Link href="/exhibitions">Triển lãm</Link> / {e.title}
                    </div>
                    <Eyebrow>TRIỂN LÃM TRỰC TUYẾN</Eyebrow>
                    <h1>{e.title}</h1>
                    <p>{e.description}</p>
                </div>
            </section>
            <section className="section container">
                <h2>Các hiện vật trong triển lãm</h2>
                {e.artifacts?.length ? (
                    <div className="card-grid">
                        {e.artifacts.map(
                            (link) =>
                                link.artifact && (
                                    <article key={link.artifactId} className="artifact-card">
                                        <div className="artifact-info">
                                            <div className="card-kicker">{link.sectionTitle || 'HIỆN VẬT'}</div>
                                            <h3>
                                                <Link href={`/artifacts/${link.artifact.slug}`}>{link.artifact.title}</Link>
                                            </h3>
                                            <p>{link.artifact.summary}</p>
                                            {link.curatorNote && <small>{link.curatorNote}</small>}
                                        </div>
                                    </article>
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
