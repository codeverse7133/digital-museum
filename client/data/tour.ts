import type { ArtifactTheme } from "./artifacts";

export type HotspotTarget =
  | { kind: "scene"; sceneId: string }
  | { kind: "artifact"; artifactId: string };

export interface TourHotspot {
  label: string;
  yaw: number;
  pitch: number;
  target: HotspotTarget;
}

export interface TourScene {
  id: string;
  title: string;
  description: string;
  seed: number;
  start: { yaw: number; pitch: number };
  sky: [string, string];
  sea: [string, string];
  sun?: { yaw: number; pitch: number };
  islands: { yaw: number; size: number; color: string }[];
  hotspots: TourHotspot[];
}

export const tourScenes: TourScene[] = [
  {
    id: "sanh-vao",
    title: "Sảnh vào · Biển Đông",
    description:
      "Phối cảnh minh họa mở đầu hành trình. Từ đây có thể đi tới các không gian chủ đề hoặc xem trực tiếp hiện vật.",
    seed: 7,
    start: { yaw: 0, pitch: -4 },
    sky: ["#0a1620", "#1f4b5e"],
    sea: ["#0b3446", "#050d14"],
    sun: { yaw: -40, pitch: 14 },
    islands: [{ yaw: -70, size: 40, color: "#2b5a48" }],
    hotspots: [
      { label: "Hải đồ ven bờ", yaw: 55, pitch: -6, target: { kind: "artifact", artifactId: "hs-003" } },
      { label: "Thuyền buồm", yaw: 15, pitch: -12, target: { kind: "artifact", artifactId: "hs-006" } },
      { label: "Không gian Hoàng Sa", yaw: -95, pitch: -5, target: { kind: "scene", sceneId: "hoang-sa" } },
      { label: "Không gian Trường Sa", yaw: 130, pitch: -5, target: { kind: "scene", sceneId: "truong-sa" } },
    ],
  },
  {
    id: "hoang-sa",
    title: "Không gian Hoàng Sa",
    description:
      "Phối cảnh minh họa đặt các tư liệu về quần đảo Hoàng Sa. Nội dung chi tiết sẽ được cập nhật sau khi đối chiếu nguồn.",
    seed: 19,
    start: { yaw: -90, pitch: -2 },
    sky: ["#0e1d2a", "#3a6b7c"],
    sea: ["#0f4a5e", "#06161f"],
    islands: [
      { yaw: -110, size: 55, color: "#c8b58a" },
      { yaw: -88, size: 30, color: "#2b5a48" },
      { yaw: -60, size: 45, color: "#c8b58a" },
    ],
    hotspots: [
      { label: "Tư liệu Hoàng Sa", yaw: -90, pitch: -6, target: { kind: "artifact", artifactId: "hs-001" } },
      { label: "La bàn đi biển", yaw: -150, pitch: -10, target: { kind: "artifact", artifactId: "hs-004" } },
      { label: "Quay lại sảnh", yaw: 90, pitch: -6, target: { kind: "scene", sceneId: "sanh-vao" } },
    ],
  },
  {
    id: "truong-sa",
    title: "Không gian Trường Sa",
    description:
      "Phối cảnh minh họa đặt các tư liệu về quần đảo Trường Sa và công cụ đo đạc trên biển. Đây không phải ảnh chụp thực địa.",
    seed: 42,
    start: { yaw: 120, pitch: -2 },
    sky: ["#101a2b", "#4a6f92"],
    sea: ["#0b3f56", "#041119"],
    islands: [
      { yaw: 100, size: 35, color: "#c8b58a" },
      { yaw: 135, size: 60, color: "#2b5a48" },
      { yaw: 170, size: 28, color: "#c8b58a" },
    ],
    hotspots: [
      { label: "Trụ mốc minh họa", yaw: 135, pitch: -6, target: { kind: "artifact", artifactId: "hs-002" } },
      { label: "Kính lục phân", yaw: 70, pitch: -9, target: { kind: "artifact", artifactId: "hs-005" } },
      { label: "Quay lại sảnh", yaw: -90, pitch: -6, target: { kind: "scene", sceneId: "sanh-vao" } },
    ],
  },
];

export const sceneIdForTheme: Record<ArtifactTheme, string> = {
  "hoang-sa": "hoang-sa",
  "truong-sa": "truong-sa",
  "ban-do": "sanh-vao",
  "dung-cu": "sanh-vao",
};

export const findScene = (id: string | null | undefined) =>
  tourScenes.find((scene) => scene.id === id) ?? tourScenes[0];
