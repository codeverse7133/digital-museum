import { Link } from "react-router-dom";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Đang hoàn thiện</p>
      <h1 className="mt-4 text-4xl font-medium md:text-5xl">{title}</h1>
      <p className="mt-5 max-w-lg text-muted-foreground">
        Trang này chưa có nội dung. Bạn có thể tiếp tục khám phá bộ sưu tập hoặc tour 360° trong khi chờ.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/bo-suu-tap"
          className="rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Xem bộ sưu tập
        </Link>
        <Link
          to="/"
          className="rounded-md border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:border-primary"
        >
          Về trang chủ
        </Link>
      </div>
    </section>
  );
}
