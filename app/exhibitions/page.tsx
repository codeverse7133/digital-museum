import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Shell, Eyebrow } from '@/components/site';
import { backendApi } from '@/lib/backend-api';

export const dynamic = 'force-dynamic';

export default async function ExhibitionsPage() {
    let rows = [] as Awaited<ReturnType<typeof backendApi.public.exhibitions>>['data'];
    let unavailable = false;
    try {
        rows = (await backendApi.public.exhibitions()).data;
    } catch {
        unavailable = true;
    }

    return (
        <Shell>
            <section className="page-hero">
                <div className="container">
                    <Eyebrow>Chủ đề tuyển chọn</Eyebrow>
                    <h1>Triển lãm trực tuyến</h1>
                    <p>Những hành trình nội dung kết nối hiện vật theo chủ đề, câu chuyện và ghi chú biên tập.</p>
                </div>
            </section>

            <section className="section container">
                {unavailable ? (
                    <p className="empty-state">Không thể tải dữ liệu từ API. Vui lòng kiểm tra backend.</p>
                ) : rows.length ? (
                    <div className="card-grid">
                        {rows.map((e) => (
                            <Link
                                key={e.id}
                                href={`/exhibitions/${e.slug}`}
                                className="artifact-card"
                                style={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #D5DAD4' }}
                            >
                                <div
                                    style={{
                                        height: 180,
                                        background: '#123B43',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        color: '#FFFEFA',
                                        padding: 20,
                                        textAlign: 'center',
                                    }}
                                >
                                    <Sparkles size={32} color="#A78047" style={{ marginBottom: 10 }} />
                                    <span
                                        style={{
                                            fontSize: 11,
                                            letterSpacing: '0.12em',
                                            color: '#B8CAC9',
                                            textTransform: 'uppercase',
                                            fontFamily: 'Inter',
                                        }}
                                    >
                                        Triển lãm chuyên đề
                                    </span>
                                </div>
                                <div className="artifact-info" style={{ background: '#FFFEFA' }}>
                                    <div className="card-kicker">CHỦ ĐỀ ĐẶC SẮC</div>
                                    <h3 style={{ fontSize: 20, margin: '8px 0 10px' }}>{e.title}</h3>
                                    <p style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {e.description}
                                    </p>
                                    <div className="artifact-foot" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: '#123B43', fontWeight: 600 }}>Khám phá hành trình</span>
                                        <ArrowRight size={15} color="#A78047" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">Chưa có triển lãm được xuất bản.</p>
                )}
            </section>
        </Shell>
    );
}
