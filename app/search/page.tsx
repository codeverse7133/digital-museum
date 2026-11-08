import { Shell, Eyebrow, DemoNotice } from '@/components/site';
import SearchClient from './search-client';
export default function SearchPage() {
    return (
        <Shell>
            <section className="page-hero">
                <div className="container">
                    <Eyebrow>Tra cứu kho nội dung</Eyebrow>
                    <h1>Tìm kiếm & khám phá</h1>
                    <p>Tìm hiện vật theo tên, danh mục, bảo tàng hoặc mã kiểm kê. Kết quả chỉ hiển thị nội dung đã xuất bản.</p>
                </div>
            </section>
            <section className="section container">
                <DemoNotice />
                <SearchClient />
            </section>
        </Shell>
    );
}
