import { CSSProperties, useState } from "react";
import FlatIllustration from "@/components/museum/FlatIllustration";
import type { Artifact } from "@/data/artifacts";

interface ArtifactImageProps {
  artifact: Artifact;
  className?: string;
  style?: CSSProperties;
}

export default function ArtifactImage({ artifact, className = "", style }: ArtifactImageProps) {
  const [failed, setFailed] = useState(false);

  if (!artifact.imageUrl || failed) {
    return <FlatIllustration kind={artifact.kind} className={className} style={style} />;
  }

  return (
    <img
      src={artifact.imageUrl}
      alt={artifact.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
      style={style}
    />
  );
}
