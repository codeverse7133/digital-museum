import Link from 'next/link';
import { Shell, Eyebrow } from '@/components/site';
export default function ReviewPage() {
    return (
        <Shell>
            <div className="admin-layout">
                <aside className="admin-sidebar">
                    <b>
                        Di sản.số <span>CMS</span>
                    </b>
                    <Link href="/admin">← Quản trị hiện vật</Link>
                    <Link href="/admin/review" className="active">
                        Thông tin quy trình
                    </Link>
                </aside>
                <section className="admin-main">
                    <Eyebrow>QUẢN TRỊ NỘI DUNG</Eyebrow>
                    <h1>Quyền và dữ liệu</h1>
                    <p>
                        Phiên bản hiện tại tập trung vào CRUD hiện vật trực tiếp. Tài khoản đăng nhập phải có membership phù hợp trong bảo tàng được
                        chọn. Backend kiểm tra quyền và museum scope ở mỗi request.
                    </p>
                    <div className="content-block">
                        <h3>Quy tắc lưu hiện vật</h3>
                        <p>
                            Tạo mới: lưu PostgreSQL với trạng thái published và hiển thị trên API công khai sau khi thành công. Cập nhật: cập nhật
                            metadata trực tiếp. Xóa: chuyển trạng thái archived để bảo toàn lịch sử và các liên kết dữ liệu.
                        </p>
                        <p>
                            Để đưa dữ liệu lịch sử hoặc hiện vật thật lên website, cần bổ sung hồ sơ kiểm kê, thông tin nguồn gốc, quyền sử dụng hình
                            ảnh và nguồn tham khảo đã được bảo tàng xác nhận.
                        </p>
                    </div>
                </section>
            </div>
        </Shell>
    );
}
