import Link from 'next/link';
import { ArrowRight, Eye, Orbit } from 'lucide-react';
import { Shell, Eyebrow } from '@/components/site';
import { backendApi } from '@/lib/backend-api';

export const dynamic = 'force-dynamic';

export default async function ToursPage() {
  let tours: Awaited<ReturnType<typeof backendApi.public.tours>>['data'] = [];
  let unavailable = false;
  try {
    tours = (await backendApi.public.tours()).data || [];
  } catch {
    unavailable = true;
  }

  return (
    <Shell>
      <section className="page-hero">
        <div className="container">
          <Eyebrow>TRẢI NGHIỆM SỐ</Eyebrow>
          <h1>Tham quan không gian ảo</h1>
          <p>Khám phá phòng trưng bày, hiện vật và câu chuyện bảo tàng qua panorama 360° và các điểm tương tác 2D/3D sống động.</p>
        </div>
      </section>

      <section className="section container">
        {unavailable ? (
          <div className="empty-state">Không thể kết nối máy chủ nội dung. Vui lòng thử lại.</div>
        ) : tours.length ? (
          <div className="card-grid">
            {tours.map(t => (
              <article className="artifact-card" key={t.id} style={{borderRadius: 4, overflow: 'hidden', border: '1px solid #D5DAD4', background: '#FFFEFA'}}>
                <div style={{height: 200, background: 'linear-gradient(135deg, #0B2931 0%, #17434B 100%)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#FFFEFA'}}>
                  <div style={{width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.3)', display: 'grid', placeItems: 'center', marginBottom: 12}}>
                    <Orbit size={28} color="#A78047" />
                  </div>
                  <span style={{fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B8CAC9', fontWeight: 600}}>
                    PHÒNG ẢO 360° · {t.scenes?.length || 1} KHÔNG GIAN
                  </span>
                  <div style={{position: 'absolute', top: 12, right: 12, background: 'rgba(11, 41, 49, 0.75)', backdropFilter: 'blur(4px)', padding: '4px 10px', borderRadius: 20, fontSize: 10, color: '#FFFEFA', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', gap: 5}}>
                    <Eye size={12} color="#A78047" /> Trải nghiệm tương tác
                  </div>
                </div>
                <div className="artifact-info">
                  <div className="card-kicker">TOUR BẢO TÀNG TRỰC TUYẾN</div>
                  <h3 style={{fontSize: 21, margin: '8px 0 10px'}}>{t.title}</h3>
                  <p style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{t.description}</p>
                  <div className="artifact-foot" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Link href={`/tours/${t.slug}`} style={{color: '#123B43', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6}}>
                      Bắt đầu tham quan <ArrowRight size={15} color="#A78047" />
                    </Link>
                    <span style={{fontSize: 11, color: '#617175'}}>360° WebGL</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">Chưa có tour ảo nào được xuất bản.</div>
        )}
      </section>
    </Shell>
  );
}
