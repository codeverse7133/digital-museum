import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Shell, Eyebrow, ImageCard, ArtifactCard, SectionHeading, DemoNotice } from '@/components/site';
import { museumRepository, artifactRepository } from '@/lib/repositories';
export default function MuseumDetail({ params }: { params: { slug: string } }) {
    const m = museumRepository.findBySlug(params.slug);
    if (!m || m.status !== 'active') notFound();
    const collections = museumRepository.collections(m.id);
    const exhibitions = museumRepository.exhibitions(m.id);
    const artifacts = artifactRepository.list().filter((a) => a.museumId === m.id);
    return (
        <Shell>
            <div className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <Link href="/">Trang chủ</Link> / <Link href="/museums">Bảo tàng</Link> / {m.name}
                    </div>
                    <Eyebrow>Bảo tàng thành viên</Eyebrow>
                    <h1>{m.name}</h1>
                    <p>{m.description}</p>
                    <p>
                        <span style={{ color: '#A78047' }}>⌖</span> {m.address}
                    </p>
                </div>
            </div>
            <section className="section container">
                <DemoNotice />
                <div style={{ height: 35 }} />
                <SectionHeading eyebrow="Bộ sưu tập" title="Khám phá theo chủ đề" />
                <div className="card-grid">
                    {collections.map((c) => (
                        <ImageCard
                            key={c.id}
                            image={c.cover}
                            title={c.title}
                            kicker="Bộ sưu tập"
                            description={c.description}
                            href={`/collections/${c.slug}`}
                        />
                    ))}
                </div>
                <div style={{ height: 75 }} />
                <SectionHeading eyebrow="Hiện vật" title="Từ kho lưu trữ số" />
                <div className="artifact-grid">
                    {artifacts.map((a) => (
                        <ArtifactCard key={a.id} artifact={a} />
                    ))}
                </div>
                <div style={{ height: 75 }} />
                <SectionHeading eyebrow="Triển lãm" title="Những câu chuyện được tuyển chọn" />
                <div className="card-grid">
                    {exhibitions.map((e) => (
                        <ImageCard
                            key={e.id}
                            image={e.cover}
                            title={e.title}
                            kicker="Triển lãm"
                            description={e.description}
                            href={`/exhibitions/${e.slug}`}
                        />
                    ))}
                </div>
            </section>
        </Shell>
    );
}
