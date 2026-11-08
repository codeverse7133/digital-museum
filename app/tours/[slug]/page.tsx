import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Shell, Eyebrow } from '@/components/site';
import { TourViewer } from '@/components/viewers/tour-viewer';
import { backendApi, ApiError } from '@/lib/backend-api';
export const dynamic = 'force-dynamic';
export default async function TourDetailPage({ params }: { params: { slug: string } }) {
    let tour;
    try {
        tour = (await backendApi.public.tour(params.slug)).data;
    } catch (error) {
        if (error instanceof ApiError && error.status === 404) notFound();
        return (
            <Shell>
                <section className="section container">
                    <h1>Không thể tải tour ảo</h1>
                    <p>Máy chủ nội dung không phản hồi. Vui lòng thử lại.</p>
                </section>
            </Shell>
        );
    }
    return (
        <Shell>
            <section className="page-hero">
                <div className="container">
                    <div className="breadcrumb">
                        <Link href="/">Trang chủ</Link> / <Link href="/tours">Tour ảo</Link> / {tour.title}
                    </div>
                    <Eyebrow>THAM QUAN BẢO TÀNG SỐ</Eyebrow>
                    <h1>{tour.title}</h1>
                    <p>{tour.description}</p>
                </div>
            </section>
            <section className="section container">
                <TourViewer tour={tour} />
            </section>
        </Shell>
    );
}
