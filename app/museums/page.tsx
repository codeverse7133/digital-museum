import { Shell, Eyebrow, ImageCard } from '@/components/site';
import { vietnamMuseums } from '@/lib/vietnam-museums';
export default function MuseumsPage() {
    return (
        <Shell>
            <section className="page-hero">
                <div className="container">
                    <Eyebrow>BẢN ĐỒ BẢO TÀNG VIỆT NAM</Eyebrow>
                    <h1>
                        Khám phá những nơi
                        <br />
                        lưu giữ ký ức Việt.
                    </h1>
                    <p>
                        Một điểm đến số để tìm hiểu các bảo tàng, bộ sưu tập, hiện vật và câu chuyện văn hóa trên khắp Việt Nam. Thông tin giới thiệu
                        được tổng hợp từ nguồn chính thức của từng đơn vị.
                    </p>
                </div>
            </section>
            <section className="section container">
                <div className="museum-directory-intro">
                    <p className="directory-count">
                        Đang giới thiệu {vietnamMuseums.length} bảo tàng tiêu biểu. Danh mục sẽ tiếp tục được mở rộng theo địa phương và chủ đề.
                    </p>
                </div>
                <div className="card-grid">
                    {vietnamMuseums.map((m) => (
                        <ImageCard
                            key={m.id}
                            image={m.image}
                            title={m.name}
                            kicker={`${m.city} · ${m.focus}`}
                            description={m.description}
                            href={m.website}
                            meta={`${m.address} · Website chính thức ↗`}
                        />
                    ))}
                </div>
                <p className="image-disclaimer">Ảnh bìa là hình minh họa theo chủ đề, không phải ảnh tư liệu của từng bảo tàng.</p>
            </section>
        </Shell>
    );
}
