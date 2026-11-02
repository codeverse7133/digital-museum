import { ArrowRight, Box, Compass, Image as ImageIcon, Orbit } from "lucide-react";
import { Link } from "react-router-dom";
import ArtifactCard from "@/components/museum/ArtifactCard";
import { useArtifacts } from "@/data/museumStore";

const modes = [
  {
    icon: ImageIcon,
    tag: "2D",
    title: "Xem chi tiết",
    text: "Phóng to từng hiện vật, đọc mô tả, nguồn và trạng thái đối chiếu ngay trên trang.",
    to: "/bo-suu-tap",
  },
  {
    icon: Box,
    tag: "3D",
    title: "Xoay mô hình",
    text: "Kéo để xoay, cuộn để phóng to mô hình ba chiều của các dụng cụ và tàu thuyền.",
    to: "/hien-vat/hs-004",
  },
  {
    icon: Orbit,
    tag: "360°",
    title: "Bước vào không gian",
    text: "Đi qua các phòng trưng bày ảo, chạm vào điểm tương tác để chuyển phòng hoặc mở hiện vật.",
    to: "/tour-ao",
  },
];

const principles = [
  "Mỗi hiện vật ghi rõ đơn vị quản lý và mã kiểm kê.",
  "Niên đại và xuất xứ chỉ hiển thị khi đã có hồ sơ đối chiếu.",
  "Phối cảnh và mô hình minh họa được ghi nhãn riêng, không thay thế tư liệu gốc.",
];

export default function Index() {
  const featured = useArtifacts().slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-dot-grid bg-[length:24px_24px] opacity-40" />
        <div className="container relative grid items-center gap-16 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Bảo tàng số về biển đảo Việt Nam
            </p>
            <h1 className="mt-6 text-5xl font-medium leading-[1.04] md:text-[64px]">
              Hoàng Sa, Trường Sa <span className="text-primary">là của Việt Nam</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Đi qua từng phòng trưng bày, xem hiện vật ở chế độ 2D, xoay mô hình 3D và bước vào không gian 360° như khi đến một bảo tàng thật.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/tour-ao"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Bắt đầu tham quan
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/phong-trung-bay"
                className="inline-flex items-center rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Đi vào phòng trưng bày
              </Link>
              <Link
                to="/bo-suu-tap"
                className="inline-flex items-center rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary"
              >
                Xem bộ sưu tập
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Chế độ xem</span>
              <Compass className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <ul className="mt-6 space-y-3">
              {modes.map(({ icon: Icon, tag, title, to }) => (
                <li key={tag}>
                  <Link
                    to={to}
                    className="group flex items-center gap-4 rounded-md border border-border bg-background/60 p-4 transition-colors hover:border-primary"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[11px] font-semibold text-accent">{tag}</span>
                      <span className="block font-medium text-foreground">{title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Ba cách khám phá</p>
          <h2 className="mt-4 text-4xl font-medium md:text-5xl">Xem hiện vật theo cách bạn muốn</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {modes.map(({ icon: Icon, tag, title, text, to }) => (
            <Link
              key={tag}
              to={to}
              className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-mono text-xs font-semibold text-accent">{tag}</span>
              </div>
              <h3 className="mt-6 text-xl font-medium">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-20 md:py-24">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Hiện vật tiêu biểu</p>
              <h2 className="mt-4 text-4xl font-medium md:text-5xl">Những dấu vết đi qua biển</h2>
            </div>
            <Link to="/bo-suu-tap" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              Xem tất cả hiện vật
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((artifact) => (
              <ArtifactCard key={artifact.id} artifact={artifact} />
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-4xl font-medium md:text-5xl">Mỗi hiện vật đi cùng nguồn gốc của nó</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Hệ thống không suy diễn lịch sử từ hình ảnh. Khi thiếu tài liệu, trang sẽ ghi rõ là chưa xác định.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {principles.map((item, index) => (
              <li key={item} className="flex gap-6 py-6">
                <span className="font-mono text-sm font-semibold text-primary">0{index + 1}</span>
                <p className="leading-relaxed text-foreground">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
