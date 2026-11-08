import Link from 'next/link';
import { ArrowRight, AudioLines, Compass, Waves } from 'lucide-react';
import { Shell, Eyebrow, SectionHeading, ImageCard, ArtifactCard, DemoNotice } from '@/components/site';
import { collections, artifacts, exhibitions, virtualTours } from '@/lib/data';
import { vietnamMuseums } from '@/lib/vietnam-museums';
export default function Home() {
    return (
        <Shell>
            <section className="hero">
                <div className="hero-copy">
                    <Eyebrow>Bảo tàng Việt Nam · Ký ức · Di sản</Eyebrow>
                    <h1>
                        Những ký ức
                        <br />
                        được <em>gìn giữ</em>
                        <br />
                        qua từng thế hệ.
                    </h1>
                    <p>Khám phá hệ thống bảo tàng trên khắp Việt Nam — từ lịch sử, khảo cổ, mỹ thuật đến văn hóa các cộng đồng và di sản biển đảo.</p>
                    <div className="hero-buttons">
                        <Link className="button-primary" href="/museums">
                            Bắt đầu khám phá <ArrowRight size={16} />
                        </Link>
                        <Link className="button-ghost" href="/tours">
                            <Compass size={17} /> Tham quan không gian ảo
                        </Link>
                    </div>
                </div>
                <div className="hero-visual">
                    <img
                        src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=90"
                        alt="Sóng biển nhìn từ bờ"
                    />
                    <div className="hero-index">01 / 04</div>
                    <div className="hero-caption">Vietnam · Museums · Heritage</div>
                </div>
            </section>
            <div className="stats-row">
                <div className="stat">
                    <strong>{vietnamMuseums.length.toString().padStart(2, '0')}</strong>
                    <span>Bảo tàng tiêu biểu</span>
                </div>
                <div className="stat">
                    <strong>{collections.length.toString().padStart(2, '0')}</strong>
                    <span>Bộ sưu tập</span>
                </div>
                <div className="stat">
                    <strong>{artifacts.length.toString().padStart(2, '0')}</strong>
                    <span>Hiện vật số</span>
                </div>
                <div className="stat">
                    <strong>{virtualTours.length.toString().padStart(2, '0')}</strong>
                    <span>Không gian tham quan</span>
                </div>
            </div>
            <section className="section container">
                <DemoNotice />
                <div style={{ height: 38 }} />
                <SectionHeading
                    eyebrow="BẢN ĐỒ BẢO TÀNG VIỆT NAM"
                    title="Mỗi bảo tàng, một lát cắt di sản."
                    description="Từ bảo tàng quốc gia đến bảo tàng địa phương, mỗi nơi lưu giữ một phần lịch sử và bản sắc Việt Nam."
                    href="/museums"
                />
                <div className="card-grid">
                    {vietnamMuseums.slice(0, 3).map((m) => (
                        <ImageCard
                            key={m.id}
                            image={m.image}
                            title={m.name}
                            kicker={`${m.city} · ${m.focus}`}
                            description={m.description}
                            href={m.website}
                            meta="Website chính thức ↗"
                        />
                    ))}
                </div>
            </section>
            <section className="dark-band">
                <div className="container">
                    <SectionHeading
                        eyebrow="Hiện vật tiêu biểu"
                        title="Những vật thể kể chuyện."
                        description="Các bản ghi minh họa cho thấy cách nền tảng tổ chức metadata, hình ảnh và nguồn tham khảo của một hiện vật."
                        href="/search"
                        label="Xem toàn bộ hiện vật"
                    />
                    <div className="artifact-grid">
                        {artifacts.slice(0, 3).map((a) => (
                            <ArtifactCard key={a.id} artifact={a} />
                        ))}
                    </div>
                </div>
            </section>
            <section className="section container">
                <SectionHeading
                    eyebrow="Triển lãm số"
                    title="Kết nối hiện vật thành câu chuyện."
                    description="Các triển lãm kết nối hiện vật theo chủ đề, bối cảnh và góc nhìn biên tập."
                    href="/exhibitions"
                />
                <div className="card-grid">
                    {exhibitions.map((e) => (
                        <ImageCard
                            key={e.id}
                            image={e.cover}
                            title={e.title}
                            kicker="Triển lãm trực tuyến"
                            description={e.description}
                            href={`/exhibitions/${e.slug}`}
                            meta="Trải nghiệm đọc · xem · khám phá"
                        />
                    ))}
                </div>
            </section>
            <section className="feature-band">
                <div className="feature-image">
                    <img
                        src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85"
                        alt="Đường chân trời biển"
                    />
                </div>
                <div className="feature-copy">
                    <Eyebrow>Không gian tham quan ảo</Eyebrow>
                    <h2>Đi xa hơn một khung hình.</h2>
                    <p>Trải nghiệm tham quan số giúp bảo tàng mở rộng cách giới thiệu không gian, hiện vật và câu chuyện đến công chúng ở mọi nơi.</p>
                    <Link href="/tours/khong-gian-hai-trinh" className="button-primary">
                        Bước vào tour mẫu <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </Shell>
    );
}
