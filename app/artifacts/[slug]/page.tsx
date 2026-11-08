import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AudioLines, BookOpen, ExternalLink } from 'lucide-react';
import { Shell, Eyebrow } from '@/components/site';
import { Model3DViewer } from '@/components/viewers/model3d-viewer';
import { backendApi, ApiError } from '@/lib/backend-api';
import FavoriteButton from './favorite-button';
import NarrationPlayer from './narration-player';

export const dynamic = 'force-dynamic';

export default async function ArtifactDetail({ params }: { params: { slug: string } }) {
    let artifact;
    try {
        artifact = (await backendApi.public.artifact(params.slug)).data;
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) notFound();
        return (
            <Shell>
                <section className="section container">
                    <h1>Không thể tải hồ sơ hiện vật</h1>
                    <p>API bảo tàng hiện không phản hồi. Vui lòng thử lại sau.</p>
                </section>
            </Shell>
        );
    }
    const model = artifact.media?.find((x) => x.role === 'model3d' && x.asset?.publicUrl)?.asset;
    const images = artifact.media?.filter((x) => x.role !== 'model3d' && x.asset?.publicUrl) || [];
    const narrations = artifact.narrations || [];
    return (
        <Shell>
            <section className="section container">
                <div className="breadcrumb">
                    <Link href="/">Trang chủ</Link> / <Link href="/museums">Bảo tàng</Link> / {artifact.museum?.name || 'Bảo tàng'} / {artifact.title}
                </div>
                <div className="detail-layout">
                    <div>
                        {model?.publicUrl ? (
                            <Model3DViewer src={model.publicUrl} title={artifact.title} fallbackSrc={images[0]?.asset?.publicUrl} />
                        ) : images[0]?.asset?.publicUrl ? (
                            <img className="detail-cover" src={images[0].asset.publicUrl} alt={artifact.title} />
                        ) : (
                            <div className="detail-cover-placeholder">Chưa có mô hình 3D hoặc ảnh tư liệu được liên kết</div>
                        )}
                        {images.length > 0 && (
                            <div className="artifact-media-gallery">
                                {images.map((item, index) => (
                                    <figure key={item.asset!.id}>
                                        <img src={item.asset!.publicUrl!} alt={item.altText || `${artifact.title} – hình ${index + 1}`} />
                                        {item.altText && <figcaption>{item.altText}</figcaption>}
                                    </figure>
                                ))}
                            </div>
                        )}
                        <div className="content-block">
                            <h3>
                                <AudioLines size={17} /> Thuyết minh audio
                            </h3>
                            {narrations.length ? (
                                narrations.map((n) => <NarrationPlayer key={n.id} narration={n} />)
                            ) : (
                                <p>Hiện vật chưa có bản thuyết minh.</p>
                            )}
                        </div>
                        <div className="content-block">
                            <h3>
                                <BookOpen size={17} /> Nguồn tham khảo & xuất xứ
                            </h3>
                            {artifact.sources?.length ? (
                                <ul className="source-list">
                                    {artifact.sources.map((source) => (
                                        <li key={source.id}>
                                            <b>{source.title}</b>
                                            <small>{[source.creator, source.publisher].filter(Boolean).join(' · ')}</small>
                                            {source.referenceNote && <p>{source.referenceNote}</p>}
                                            {source.sourceUrl && (
                                                <a href={source.sourceUrl} target="_blank" rel="noreferrer">
                                                    Mở nguồn <ExternalLink size={12} />
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>Chưa có nguồn tham khảo được công bố.</p>
                            )}
                        </div>
                    </div>
                    <div className="detail-copy">
                        <Eyebrow>
                            {artifact.category || 'HIỆN VẬT'} · {artifact.accessionNumber || 'CHƯA CÓ MÃ KIỂM KÊ'}
                        </Eyebrow>
                        <h1>{artifact.title}</h1>
                        <p>{artifact.summary}</p>
                        <FavoriteButton artifactId={artifact.id} />
                        <div className="metadata">
                            {[
                                ['Niên đại', artifact.dateDisplay],
                                ['Thời kỳ', artifact.historicalPeriod],
                                ['Chất liệu', artifact.material],
                                ['Kích thước', artifact.dimensions],
                                ['Nơi xuất xứ', artifact.originLocation],
                                ['Bảo tàng', artifact.museum?.name],
                            ]
                                .filter(([, v]) => v)
                                .map(([label, value]) => (
                                    <div key={label as string}>
                                        <small>{label}</small>
                                        <span>{value}</span>
                                    </div>
                                ))}
                        </div>
                        <div className="content-block">
                            <h3>Mô tả hiện vật</h3>
                            <p>{artifact.description}</p>
                        </div>
                        {artifact.provenance && (
                            <div className="content-block">
                                <h3>Xuất xứ và lịch sử lưu giữ</h3>
                                <p>{artifact.provenance}</p>
                            </div>
                        )}
                        <p className="record-status">Hồ sơ công khai · {artifact.status}</p>
                    </div>
                </div>
            </section>
        </Shell>
    );
}
