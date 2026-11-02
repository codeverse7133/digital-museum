import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-6xl font-semibold text-primary">404</p>
      <p className="mt-4 text-2xl font-medium">Không tìm thấy trang này</p>
      <p className="mt-3 text-muted-foreground">Đường dẫn bạn mở không tồn tại hoặc đã được chuyển.</p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        Về trang chủ
      </Link>
    </section>
  );
};

export default NotFound;
