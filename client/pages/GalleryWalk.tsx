import { useMemo } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import GalleryRoom from "@/components/museum/GalleryRoom";
import { ArtifactTheme, kindLabels, themeLabels } from "@/data/artifacts";
import { useArtifacts } from "@/data/museumStore";

const themes = Object.keys(themeLabels) as ArtifactTheme[];

const isTheme = (value: string | null): value is ArtifactTheme => themes.includes(value as ArtifactTheme);

export default function GalleryWalk() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const artifacts = useArtifacts();
  const theme: ArtifactTheme = isTheme(params.get("phong")) ? (params.get("phong") as ArtifactTheme) : "hoang-sa";

  const roomArtifacts = useMemo(() => artifacts.filter((item) => item.theme === theme), [artifacts, theme]);

  return (
    <>
      <section className="border-b border-border">
        <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Phòng trưng bày 3D</p>
            <h1 className="mt-4 text-4xl font-medium leading-tight md:text-5xl">{themeLabels[theme]}</h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Đi bộ giữa các bệ trưng bày như trong bảo tàng thật. Chạm vào một bệ để mở trang chi tiết với ảnh, thuyết minh và thông tin thẩm định.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn phòng">
            {themes.map((value) => {
              const active = value === theme;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setParams({ phong: value })}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  {themeLabels[value]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container grid gap-6 py-10 lg:grid-cols-[1fr_320px]">
        <div className="h-[68vh] min-h-[420px] overflow-hidden rounded-lg border border-border bg-background">
          {roomArtifacts.length > 0 ? (
            <GalleryRoom
              title={themeLabels[theme]}
              artifacts={roomArtifacts}
              onSelect={(id) => navigate(`/hien-vat/${id}`)}
            />
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-center text-muted-foreground">
              Phòng này chưa có hiện vật.
            </div>
          )}
        </div>

        <aside>
          <p className="font-mono text-xs text-muted-foreground">{roomArtifacts.length} hiện vật trong phòng</p>
          <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-card">
            {roomArtifacts.map((artifact) => (
              <li key={artifact.id}>
                <Link to={`/hien-vat/${artifact.id}`} className="block p-4 transition-colors hover:bg-background/60">
                  <span className="block font-mono text-[11px] text-muted-foreground">{artifact.code}</span>
                  <span className="mt-1 block font-medium text-foreground">{artifact.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{kindLabels[artifact.kind]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
