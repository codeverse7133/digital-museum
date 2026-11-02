import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ArtifactCard from "@/components/museum/ArtifactCard";
import { ArtifactTheme, themeLabels } from "@/data/artifacts";
import { useArtifacts } from "@/data/museumStore";

const themes = Object.keys(themeLabels) as ArtifactTheme[];

export default function Collections() {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<ArtifactTheme | "all">("all");
  const artifacts = useArtifacts();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return artifacts.filter(
      (item) =>
        (theme === "all" || item.theme === theme) &&
        (q === "" || item.title.toLowerCase().includes(q) || item.code.toLowerCase().includes(q)),
    );
  }, [artifacts, query, theme]);

  return (
    <>
      <section className="border-b border-border">
        <div className="container py-16 md:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Bộ sưu tập</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Những hiện vật kể về biển đảo Việt Nam
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Tìm theo tên hoặc mã kiểm kê, rồi lọc theo chủ đề. Mỗi hiện vật mở được ở chế độ 2D, 3D khi có mô hình và 360°.
          </p>

          <div className="mt-10 flex flex-col gap-6">
            <label className="relative max-w-xl">
              <span className="sr-only">Tìm hiện vật</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm tên hiện vật hoặc mã…"
                className="w-full rounded-md border border-border bg-card py-3 pl-12 pr-5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </label>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo chủ đề">
              {(["all", ...themes] as const).map((value) => {
                const active = theme === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    aria-pressed={active}
                    className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-card text-foreground hover:border-primary"
                    }`}
                  >
                    {value === "all" ? "Tất cả" : themeLabels[value]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <p className="mb-8 font-mono text-xs text-muted-foreground">
          {results.length} / {artifacts.length} hiện vật
        </p>

        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((artifact) => (
              <ArtifactCard key={artifact.id} artifact={artifact} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border py-20 text-center">
            <p className="text-2xl font-medium">Chưa có hiện vật phù hợp</p>
            <p className="mt-3 text-muted-foreground">Thử từ khóa ngắn hơn hoặc bỏ bộ lọc chủ đề.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTheme("all");
              }}
              className="mt-6 rounded-md border border-primary px-5 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Xóa bộ lọc
            </button>
          </div>
        )}
      </section>
    </>
  );
}
