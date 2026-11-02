import { FormEvent, useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import ArtifactImage from "@/components/museum/ArtifactImage";
import { Artifact, ArtifactKind, ArtifactTheme, kindLabels, themeLabels, unverified } from "@/data/artifacts";
import {
  nextArtifactId,
  removeArtifact,
  restoreSeedArtifacts,
  upsertArtifact,
  useArtifacts,
} from "@/data/museumStore";

const themes = Object.keys(themeLabels) as ArtifactTheme[];
const kinds = Object.keys(kindLabels) as ArtifactKind[];

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring";
const labelClass = "block space-y-1.5 text-sm";
const labelText = "font-medium text-foreground";

const isWebUrl = (value: string) => value === "" || /^https:\/\/\S+$/.test(value);

function blankArtifact(id: string): Artifact {
  return {
    id,
    code: "",
    title: "",
    theme: "hoang-sa",
    kind: "document",
    collection: "",
    summary: "",
    description: "",
    dateNote: "",
    narration: "",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: { ...unverified },
  };
}

export default function Admin() {
  const artifacts = useArtifacts();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Artifact | null>(null);
  const [sourcesText, setSourcesText] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [notice, setNotice] = useState("");

  const open = (artifact: Artifact) => {
    setSelectedId(artifact.id);
    setDraft(structuredClone(artifact));
    setSourcesText(artifact.verification.sources.join("\n"));
    setErrors([]);
    setNotice("");
  };

  const createNew = () => {
    const id = nextArtifactId(artifacts);
    setSelectedId(null);
    setDraft(blankArtifact(id));
    setSourcesText("");
    setErrors([]);
    setNotice("");
  };

  const update = <K extends keyof Artifact>(key: K, value: Artifact[K]) => {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  };

  const updateVerification = <K extends keyof Artifact["verification"]>(key: K, value: Artifact["verification"][K]) => {
    setDraft((current) => (current ? { ...current, verification: { ...current.verification, [key]: value } } : current));
  };

  const validate = (artifact: Artifact, sources: string[]) => {
    const problems: string[] = [];
    if (!artifact.code.trim()) problems.push("Thiếu mã kiểm kê.");
    if (!artifact.title.trim()) problems.push("Thiếu tên hiện vật.");
    if (!artifact.summary.trim()) problems.push("Thiếu tóm tắt.");
    if (!artifact.description.trim()) problems.push("Thiếu mô tả chi tiết.");
    if (!artifact.narration.trim()) problems.push("Thiếu lời thuyết minh.");
    if (!isWebUrl(artifact.imageUrl)) problems.push("Đường dẫn ảnh phải bắt đầu bằng https://.");
    if (!isWebUrl(artifact.audioUrl)) problems.push("Đường dẫn audio phải bắt đầu bằng https://.");
    if (artifact.verification.status === "reviewed") {
      if (!artifact.verification.reviewer.trim()) problems.push("Hiện vật đã thẩm định cần ghi người thẩm định.");
      if (sources.length === 0) problems.push("Hiện vật đã thẩm định cần ít nhất một nguồn tham khảo.");
    }
    return problems;
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    const sources = sourcesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const problems = validate(draft, sources);
    if (problems.length > 0) {
      setErrors(problems);
      setNotice("");
      return;
    }
    const saved: Artifact = {
      ...draft,
      code: draft.code.trim(),
      title: draft.title.trim(),
      verification: { ...draft.verification, sources },
    };
    upsertArtifact(saved);
    setSelectedId(saved.id);
    setDraft(saved);
    setSourcesText(sources.join("\n"));
    setErrors([]);
    setNotice("Đã lưu thay đổi trên trình duyệt này.");
  };

  const remove = () => {
    if (!draft || !selectedId) return;
    if (!window.confirm(`Xóa hiện vật ${draft.code || draft.id}?`)) return;
    removeArtifact(selectedId);
    setSelectedId(null);
    setDraft(null);
    setNotice("");
  };

  const restore = () => {
    if (!window.confirm("Khôi phục toàn bộ dữ liệu mẫu? Mọi chỉnh sửa hiện tại sẽ mất.")) return;
    restoreSeedArtifacts();
    setSelectedId(null);
    setDraft(null);
    setNotice("Đã khôi phục dữ liệu mẫu.");
  };

  return (
    <>
      <section className="border-b border-border">
        <div className="container py-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Quản trị nội dung</p>
          <h1 className="mt-4 text-4xl font-medium md:text-5xl">Hiện vật và thông tin thẩm định</h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
            Trang này lưu thay đổi trên trình duyệt hiện tại để thử nghiệm. Chưa có đăng nhập và chưa có máy chủ lưu trữ,
            nên chưa dùng để công bố nội dung chính thức. Hiện vật chỉ nên đánh dấu "Đã thẩm định" khi đã có người duyệt và nguồn tham khảo.
          </p>
        </div>
      </section>

      <section className="container grid gap-8 py-10 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={createNew}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Plus className="h-4 w-4" aria-hidden />
              Thêm hiện vật
            </button>
            <button
              type="button"
              onClick={restore}
              aria-label="Khôi phục dữ liệu mẫu"
              title="Khôi phục dữ liệu mẫu"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground hover:border-primary"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {artifacts.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => open(item)}
                  aria-current={selectedId === item.id}
                  className={`block w-full p-4 text-left transition-colors hover:bg-background/60 ${
                    selectedId === item.id ? "bg-background/60" : ""
                  }`}
                >
                  <span className="block font-mono text-[11px] text-muted-foreground">{item.code}</span>
                  <span className="mt-1 block text-sm font-medium text-foreground">{item.title}</span>
                  <span className="mt-1 block font-mono text-[11px] text-accent">
                    {item.verification.status === "reviewed" ? "Đã thẩm định" : "Bản nháp"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {draft ? (
          <form onSubmit={save} className="space-y-8 rounded-lg border border-border bg-card p-6 md:p-8" noValidate>
            <fieldset className="grid gap-5 md:grid-cols-2">
              <legend className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Thông tin cơ bản</legend>
              <label className={labelClass}>
                <span className={labelText}>Mã kiểm kê</span>
                <input className={fieldClass} value={draft.code} onChange={(e) => update("code", e.target.value)} placeholder="HT.HV.007" />
              </label>
              <label className={labelClass}>
                <span className={labelText}>Mã nội bộ</span>
                <input className={`${fieldClass} font-mono`} value={draft.id} disabled />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Tên hiện vật</span>
                <input className={fieldClass} value={draft.title} onChange={(e) => update("title", e.target.value)} />
              </label>
              <label className={labelClass}>
                <span className={labelText}>Chủ đề / phòng</span>
                <select className={fieldClass} value={draft.theme} onChange={(e) => update("theme", e.target.value as ArtifactTheme)}>
                  {themes.map((value) => (
                    <option key={value} value={value}>{themeLabels[value]}</option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                <span className={labelText}>Loại hiển thị</span>
                <select className={fieldClass} value={draft.kind} onChange={(e) => update("kind", e.target.value as ArtifactKind)}>
                  {kinds.map((value) => (
                    <option key={value} value={value}>{kindLabels[value]}</option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                <span className={labelText}>Bộ sưu tập</span>
                <input className={fieldClass} value={draft.collection} onChange={(e) => update("collection", e.target.value)} />
              </label>
              <label className={labelClass}>
                <span className={labelText}>Niên đại</span>
                <input className={fieldClass} value={draft.dateNote} onChange={(e) => update("dateNote", e.target.value)} />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Tóm tắt</span>
                <textarea rows={2} className={fieldClass} value={draft.summary} onChange={(e) => update("summary", e.target.value)} />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Mô tả chi tiết</span>
                <textarea rows={4} className={fieldClass} value={draft.description} onChange={(e) => update("description", e.target.value)} />
              </label>
            </fieldset>

            <fieldset className="grid gap-5 md:grid-cols-2">
              <legend className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Ảnh và thuyết minh</legend>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Đường dẫn ảnh thật (https)</span>
                <input className={fieldClass} value={draft.imageUrl} onChange={(e) => update("imageUrl", e.target.value)} placeholder="https://..." />
                <span className="text-xs text-muted-foreground">
                  Ảnh này dùng cho xem 2D và khung 3D. Để trống thì hiện vật dùng hình minh họa.
                </span>
              </label>
              <div className="md:col-span-2 flex h-48 items-center justify-center overflow-hidden rounded-md border border-border bg-background p-2">
                <ArtifactImage key={draft.imageUrl} artifact={draft} className="h-full w-full" />
              </div>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Nguồn ảnh / quyền sử dụng</span>
                <input className={fieldClass} value={draft.imageCredit} onChange={(e) => update("imageCredit", e.target.value)} />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Lời thuyết minh</span>
                <textarea rows={3} className={fieldClass} value={draft.narration} onChange={(e) => update("narration", e.target.value)} />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Đường dẫn file audio (https, tùy chọn)</span>
                <input className={fieldClass} value={draft.audioUrl} onChange={(e) => update("audioUrl", e.target.value)} placeholder="https://..." />
              </label>
            </fieldset>

            <fieldset className="grid gap-5 md:grid-cols-2">
              <legend className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Thẩm định</legend>
              <label className={labelClass}>
                <span className={labelText}>Trạng thái</span>
                <select
                  className={fieldClass}
                  value={draft.verification.status}
                  onChange={(e) => updateVerification("status", e.target.value as Artifact["verification"]["status"])}
                >
                  <option value="draft">Bản nháp</option>
                  <option value="reviewed">Đã thẩm định</option>
                </select>
              </label>
              <label className={labelClass}>
                <span className={labelText}>Ngày thẩm định</span>
                <input className={fieldClass} value={draft.verification.reviewedAt} onChange={(e) => updateVerification("reviewedAt", e.target.value)} placeholder="2026-01-15" />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Người thẩm định</span>
                <input className={fieldClass} value={draft.verification.reviewer} onChange={(e) => updateVerification("reviewer", e.target.value)} />
              </label>
              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelText}>Nguồn tham khảo (mỗi dòng một nguồn)</span>
                <textarea rows={4} className={fieldClass} value={sourcesText} onChange={(e) => setSourcesText(e.target.value)} />
              </label>
            </fieldset>

            {errors.length > 0 && (
              <ul role="alert" className="space-y-1 rounded-md border border-destructive/60 bg-destructive/10 p-4 text-sm text-foreground">
                {errors.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            )}
            {notice && <p role="status" className="text-sm text-primary">{notice}</p>}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <div className="text-xs text-muted-foreground">
                {selectedId ? "Đang sửa hiện vật đã có." : "Đang tạo hiện vật mới."}
              </div>
              <div className="flex gap-3">
                {selectedId && (
                  <button
                    type="button"
                    onClick={remove}
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                    Xóa
                  </button>
                )}
                <button type="submit" className="rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">
                  Lưu
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="flex min-h-[320px] items-center justify-center rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground">
            Chọn một hiện vật ở danh sách để sửa, hoặc thêm hiện vật mới.
          </div>
        )}
      </section>
    </>
  );
}
