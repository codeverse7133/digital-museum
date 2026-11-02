import { Link } from "react-router-dom";
import ArtifactImage from "@/components/museum/ArtifactImage";
import { Artifact, hasModel, kindLabels, themeLabels } from "@/data/artifacts";
import { sceneIdForTheme } from "@/data/tour";

export default function ArtifactCard({ artifact }: { artifact: Artifact }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60">
      <Link to={`/hien-vat/${artifact.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <ArtifactImage artifact={artifact} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-md bg-background/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary">2D</span>
          {hasModel(artifact.kind) && (
            <span className="rounded-md bg-background/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">3D</span>
          )}
          <span className="rounded-md bg-background/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground">360°</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="font-mono text-xs tracking-wide text-muted-foreground">
          {artifact.code} · {themeLabels[artifact.theme]}
        </p>
        <h3 className="text-xl font-medium leading-snug text-foreground">
          <Link to={`/hien-vat/${artifact.id}`} className="hover:text-primary">
            {artifact.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{artifact.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-muted-foreground">
          <span>{kindLabels[artifact.kind]}</span>
          <Link to={`/tour-ao?canh=${sceneIdForTheme[artifact.theme]}`} className="text-accent hover:underline">
            Vào tour 360°
          </Link>
        </div>
      </div>
    </article>
  );
}
