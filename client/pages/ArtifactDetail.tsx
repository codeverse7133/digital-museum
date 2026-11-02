import { useState } from "react";
import { ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ArtifactCard from "@/components/museum/ArtifactCard";
import ArtifactImage from "@/components/museum/ArtifactImage";
import ArtworkViewer3D from "@/components/museum/ArtworkViewer3D";
import ModelViewer from "@/components/museum/ModelViewer";
import NarrationPlayer from "@/components/museum/NarrationPlayer";
import { Artifact, hasModel, kindLabels, themeLabels } from "@/data/artifacts";
import { sceneIdForTheme } from "@/data/tour";
import { useArtifact, useArtifacts } from "@/data/museumStore";
import NotFound from "@/pages/NotFound";

type ViewMode = "2d" | "3d" | "360";

const modes: { value: ViewMode; label: string }[] = [
  { value: "2d", label: "2D" },
  { value: "3d", label: "3D" },
  { value: "360", label: "360°" },
];

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

function VerificationBlock({ artifact }: { artifact: Artifact }) {
  const { verification } = artifact;
  const reviewed = verification.status === "reviewed";

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Thẩm định nội dung</p>
        <span
          className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${
            reviewed ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"
          }`}
        >
          {reviewed ? "Đã thẩm định" : "Bản nháp"}
        </span>
      </div>

      {reviewed ? (
        <>
          <p className="mt-4 text-sm text-muted-foreground">
            Người thẩm định: <span className="text-foreground">{verification.reviewer}</span>
            {verification.reviewedAt && <> · {verification.reviewedAt}</>}
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-foreground/90">
            {verification.sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Thông tin này chưa được thẩm định. Chỉ dùng để giới thiệu, không dùng làm căn cứ lịch sử hay pháp lý.
        </p>
      )}
    </div>
  );
}

export default function ArtifactDetail() {
  const { id } = useParams();
  const artifact = useArtifact(id);
  const artifacts = useArtifacts();
  const [mode, setMode] = useState<ViewMode>("2d");
  const [zoom, setZoom] = useState(1);

  if (!artifact) return <NotFound />;

  const modelAvailable = hasModel(artifact.kind);
  const hasPhoto = artifact.imageUrl !== "";
  const related = artifacts.filter((item) => item.id !== artifact.id && item.theme === artifact.theme);
  const others = artifacts.filter((item) => item.id !== artifact.id && item.theme !== artifact.theme);
  const suggestions = [...related, ...others].slice(0, 3);
  const tourHref = `/tour-ao?canh=${sceneIdForTheme[artifact.theme]}`;
  const roomHref = `/phong-trung-bay?phong=${artifact.theme}`;

  const changeZoom = (delta: number) => setZoom((value) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value + delta)));

  return (
    <>
      <section className="container py-10 md:py-14">
        <nav aria-label="Đường dẫn" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Trang chủ</Link>
          <span aria-hidden>/</span>
          <Link to="/bo-suu-tap" className="hover:text-foreground">Bộ sưu tập</Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">{artifact.code}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chế độ xem hiện vật">
              {modes.map((item) => {
                const active = mode === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(item.value)}
                    className={`rounded-md px-4 py-2 font-mono text-sm font-semibold transition-colors ${
                      active ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground hover:border-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-card">
              {mode === "2d" && (
                <div className="flex h-full w-full items-center justify-center overflow-hidden">
                  <ArtifactImage
                    key={artifact.id}
                    artifact={artifact}
                    className="h-full w-full transition-transform duration-300"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
              )}

              {mode === "3d" && hasModel(artifact.kind) && (
                <div className="h-full w-full">
                  <ModelViewer kind={artifact.kind} label={`Mô hình 3D: ${artifact.title}`} />
                </div>
              )}

              {mode === "3d" && !modelAvailable && hasPhoto && (
                <ArtworkViewer3D key={artifact.imageUrl} imageUrl={artifact.imageUrl} label={`Ảnh hiện vật dựng 3D: ${artifact.title}`} />
              )}

              {mode === "3d" && !modelAvailable && !hasPhoto && (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <p className="text-lg font-medium">Hiện vật này chưa có mô hình 3D</p>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Hãy xem ảnh 2D thay thế. Mô hình sẽ được thêm khi có dữ liệu đã được phép công bố.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode("2d")}
                    className="mt-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Xem ảnh 2D
                  </button>
                </div>
              )}

              {mode === "360" && (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="text-lg font-medium">Xem hiện vật trong không gian 360°</p>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Hiện vật được đặt trong phòng trưng bày ảo. Kéo để xoay góc nhìn và chạm vào điểm tương tác để di chuyển.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link
                      to={tourHref}
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                    >
                      Mở tour 360°
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link
                      to={roomHref}
                      className="inline-flex items-center gap-2 rounded-md border border-primary px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Bước vào phòng trưng bày
                    </Link>
                  </div>
                </div>
              )}

              {mode === "2d" && (
                <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-md border border-border bg-background/90 p-1">
                  <button
                    type="button"
                    onClick={() => changeZoom(-0.5)}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Thu nhỏ"
                    className="flex h-9 w-9 items-center justify-center rounded text-foreground hover:bg-card disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                  <span className="w-12 text-center font-mono text-xs text-muted-foreground">{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => changeZoom(0.5)}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Phóng to"
                    className="flex h-9 w-9 items-center justify-center rounded text-foreground hover:bg-card disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Đặt lại kích thước"
                    className="flex h-9 w-9 items-center justify-center rounded text-foreground hover:bg-card"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              )}

              {mode === "3d" && (modelAvailable || hasPhoto) && (
                <p className="absolute bottom-4 left-4 rounded-md bg-background/90 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                  Kéo để xoay · Cuộn để phóng to
                </p>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {hasPhoto
                ? `Ảnh: ${artifact.imageCredit || "chưa ghi nguồn ảnh"}`
                : "Chưa có ảnh chụp hiện vật. Hình hiển thị là minh họa, không phải ảnh hiện vật gốc."}
            </p>
          </div>

          <aside className="space-y-6">
            <div>
              <p className="font-mono text-xs text-muted-foreground">
                {artifact.code} · {themeLabels[artifact.theme]} · {kindLabels[artifact.kind]}
              </p>
              <h1 className="mt-3 text-3xl font-medium leading-tight md:text-4xl">{artifact.title}</h1>
              <p className="mt-5 leading-relaxed text-muted-foreground">{artifact.description}</p>
            </div>

            <NarrationPlayer text={artifact.narration} audioUrl={artifact.audioUrl} />

            <VerificationBlock artifact={artifact} />

            <dl className="divide-y divide-border rounded-lg border border-border bg-card text-sm">
              <div className="flex justify-between gap-4 p-4">
                <dt className="text-muted-foreground">Bộ sưu tập</dt>
                <dd className="text-right">{artifact.collection}</dd>
              </div>
              <div className="flex justify-between gap-4 p-4">
                <dt className="text-muted-foreground">Niên đại</dt>
                <dd className="text-right">{artifact.dateNote}</dd>
              </div>
            </dl>

            <Link
              to={roomHref}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary"
            >
              <span>
                <span className="block font-medium">Bước vào phòng trưng bày</span>
                <span className="block text-sm text-muted-foreground">Đi bộ tới bệ trưng bày của hiện vật</span>
              </span>
              <ArrowRight className="h-5 w-5 text-primary" aria-hidden />
            </Link>

            <Link
              to={tourHref}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary"
            >
              <span>
                <span className="block font-medium">Xem trong không gian 360°</span>
                <span className="block text-sm text-muted-foreground">Đi tới phòng trưng bày liên quan</span>
              </span>
              <ArrowRight className="h-5 w-5 text-primary" aria-hidden />
            </Link>
          </aside>
        </div>
      </section>

      <section className="container pb-24">
        <h2 className="mb-8 text-2xl font-medium">Hiện vật liên quan</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {suggestions.map((item) => (
            <ArtifactCard key={item.id} artifact={item} />
          ))}
        </div>
      </section>
    </>
  );
}
