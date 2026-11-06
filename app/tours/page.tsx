import Link from 'next/link';
import { Shell, Eyebrow } from '@/components/site';
import { backendApi } from '@/lib/backend-api';
export const dynamic = 'force-dynamic';
export default async function ToursPage(){
  let tours: Awaited<ReturnType<typeof backendApi.public.tours>>['data'] = [];
  let unavailable=false;
  try { tours=(await backendApi.public.tours()).data || []; } catch { unavailable=true; }
  return <Shell><section className="page-hero"><div className="container"><Eyebrow>TRẢI NGHIỆM SỐ</Eyebrow><h1>Tham quan không gian ảo</h1><p>Khám phá phòng trưng bày, hiện vật và câu chuyện bảo tàng qua panorama 360° và các điểm tương tác.</p></div></section><section className="section container">
    {unavailable ? <div className="empty-state">Không thể kết nối máy chủ nội dung. Vui lòng thử lại.</div> : tours.length ? <div className="card-grid">{tours.map(t=><article className="content-card" key={t.id}><div className="card-image-placeholder">360°</div><div className="card-body"><div className="card-kicker">THAM QUAN ẢO</div><h2>{t.title}</h2><p>{t.description}</p><Link href={`/tours/${t.slug}`} className="text-link">Bắt đầu tham quan →</Link></div></article>)}</div> : <div className="empty-state">Chưa có tour ảo nào được xuất bản.</div>}
  </section></Shell>;
}
