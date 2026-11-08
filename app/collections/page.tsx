import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { Shell, Eyebrow } from '@/components/site';
import { backendApi } from '@/lib/backend-api';

export const dynamic = 'force-dynamic';

export default async function CollectionsPage() {
    let rows = [] as Awaited<ReturnType<typeof backendApi.public.collections>>['data'];
    let unavailable = false;
    try {
        rows = (await backendApi.public.collections()).data;
    } catch {
        unavailable = true;
    }

    return (
        <Shell>
            <section className="page-hero">
                <div className="container">
                    <Eyebrow>Lưu trữ theo chủ đề</Eyebrow>
                    <h1>Bộ sưu tập</h1>
                    <p>Những nhóm hiện vật đã được xuất bản và kết nối theo chủ đề, đơn vị lưu trữ và câu chuyện chung.</p>
                </div>
            </section>

            <section className="section container">
                {unavailable ? (
                    <p className="empty-state">Không thể tải dữ liệu từ API. Vui lòng kiểm tra backend.</p>
                ) : rows.length ? (
                    <div className="card-grid">
                        {rows.map((c) => (
                            <Link
                                key={c.id}
                                href={`/collections/${c.slug}`}
                                className="artifact-card"
                                style={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #D5DAD4' }}
                            >
                                <div
                                    style={{
                                        height: 180,
                                        background: '#0B2931',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        color: '#FFFEFA',
                                        padding: 20,
                                        textAlign: 'center',
                                    }}
                                >
                                    <Compass size={32} color="#A78047" style={{ marginBottom: 10 }} />
                                    <span
                                        style={{
                                            fontSize: 11,
                                            letterSpacing: '0.12em',
                                            color: '#B8CAC9',
                                            textTransform: 'uppercase',
                                            fontFamily: 'Inter',
                                        }}
                                    >
                                        Bộ sưu tập chọn lọc
                                    </span>
                                </div>
                                <div className="artifact-info" style={{ background: '#FFFEFA' }}>
                                    <div className="card-kicker">BỘ SƯU TẬP DI SẢN</div>
                                    <h3 style={{ fontSize: 20, margin: '8px 0 10px' }}>{c.title}</h3>
                                    <p style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {c.description}
                                    </p>
                                    <div className="artifact-foot" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: '#123B43', fontWeight: 600 }}>Xem các hiện vật ({c.artifacts?.length || 0})</span>
                                        <ArrowRight size={15} color="#A78047" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">Chưa có bộ sưu tập được xuất bản.</p>
                )}
            </section>
        </Shell>
    );
}
