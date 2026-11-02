import { useNavigate, useSearchParams } from "react-router-dom";
import PanoramaViewer from "@/components/museum/PanoramaViewer";
import { findScene, tourScenes, TourHotspot } from "@/data/tour";

export default function VirtualTour() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const scene = findScene(searchParams.get("canh"));

  const selectScene = (sceneId: string) => setSearchParams({ canh: sceneId }, { replace: true });

  const handleHotspot = (hotspot: TourHotspot) => {
    if (hotspot.target.kind === "scene") {
      selectScene(hotspot.target.sceneId);
      return;
    }
    navigate(`/hien-vat/${hotspot.target.artifactId}`);
  };

  return (
    <>
      <section className="container py-10 md:py-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Tour 360°</p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h1 className="text-4xl font-medium leading-tight md:text-5xl">{scene.title}</h1>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn không gian">
            {tourScenes.map((item) => {
              const active = item.id === scene.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectScene(item.id)}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:border-primary"
                  }`}
                >
                  {item.title.split(" · ")[0]}
                </button>
              );
            })}
          </div>
        </div>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{scene.description}</p>
      </section>

      <section className="container">
        <div className="relative h-[62vh] min-h-[420px] overflow-hidden rounded-lg border border-border bg-card">
          <PanoramaViewer scene={scene} onHotspot={handleHotspot} />
          <p className="pointer-events-none absolute bottom-4 left-4 rounded-md bg-background/90 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
            Kéo để xoay · Cuộn để phóng to · Chạm điểm sáng để di chuyển
          </p>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Phối cảnh là bản minh họa, không phải ảnh chụp thực địa.
        </p>
      </section>

      <section className="container py-16">
        <h2 className="text-2xl font-medium">Điểm tương tác trong không gian này</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {scene.hotspots.map((hotspot) => (
            <li key={hotspot.label}>
              <button
                type="button"
                onClick={() => handleHotspot(hotspot)}
                className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-5 text-left transition-colors hover:border-primary"
              >
                <span className="font-medium">{hotspot.label}</span>
                <span className="font-mono text-xs text-accent">
                  {hotspot.target.kind === "scene" ? "Đi tới" : "Xem hiện vật"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
