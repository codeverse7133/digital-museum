import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-background">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-foreground">Hải trình</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Khám phá các câu chuyện về biển và chủ quyền của Việt Nam qua hiện vật, tư liệu và tour 360°.
          </p>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">Khám phá</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/bo-suu-tap" className="hover:text-foreground">Bộ sưu tập</Link>
            </li>
            <li>
              <Link to="/tour-ao" className="hover:text-foreground">Tour 360°</Link>
            </li>
            <li>
              <Link to="/phong-trung-bay" className="hover:text-foreground">Phòng trưng bày 3D</Link>
            </li>
            <li>
              <Link to="/trien-lam" className="hover:text-foreground">Triển lãm</Link>
            </li>
            <li>
              <Link to="/quan-tri" className="hover:text-foreground">Quản trị nội dung</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">Lưu ý nội dung</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Dữ liệu và phối cảnh trong bản mẫu mang tính minh họa. Mỗi hiện vật sẽ được đối chiếu nguồn trước khi xuất bản.
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container py-5 font-mono text-xs text-muted-foreground">© 2026 Hải trình · Tiếng Việt</div>
      </div>
    </footer>
  );
}
