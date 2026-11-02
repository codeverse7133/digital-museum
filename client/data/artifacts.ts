export type ArtifactTheme = "hoang-sa" | "truong-sa" | "ban-do" | "dung-cu";

export type ModelKind = "sailboat" | "compass" | "sextant" | "marker";
export type ArtifactKind = ModelKind | "chart" | "document";

export type VerificationStatus = "draft" | "reviewed";

export interface Verification {
  status: VerificationStatus;
  sources: string[];
  reviewer: string;
  reviewedAt: string;
}

export interface Artifact {
  id: string;
  code: string;
  title: string;
  theme: ArtifactTheme;
  kind: ArtifactKind;
  collection: string;
  summary: string;
  description: string;
  dateNote: string;
  narration: string;
  imageUrl: string;
  imageCredit: string;
  audioUrl: string;
  verification: Verification;
}

export const themeLabels: Record<ArtifactTheme, string> = {
  "hoang-sa": "Hoàng Sa",
  "truong-sa": "Trường Sa",
  "ban-do": "Bản đồ & tư liệu",
  "dung-cu": "Dụng cụ & tàu thuyền",
};

export const kindLabels: Record<ArtifactKind, string> = {
  sailboat: "Tàu thuyền",
  compass: "La bàn",
  sextant: "Dụng cụ đo góc",
  marker: "Trụ mốc",
  chart: "Hải đồ",
  document: "Tư liệu văn bản",
};

const modelKinds: ArtifactKind[] = ["sailboat", "compass", "sextant", "marker"];

export const hasModel = (kind: ArtifactKind): kind is ModelKind => modelKinds.includes(kind);

export const unverified: Verification = { status: "draft", sources: [], reviewer: "", reviewedAt: "" };

export const seedArtifacts: Artifact[] = [
  {
    id: "hs-001",
    code: "HT.HV.001",
    title: "Tư liệu về quần đảo Hoàng Sa",
    theme: "hoang-sa",
    kind: "document",
    collection: "Chủ quyền trên biển",
    summary: "Mục tư liệu về quần đảo Hoàng Sa. Nguồn và niên đại đang chờ đối chiếu.",
    description:
      "Mục này dành cho văn bản và hình ảnh tư liệu về quần đảo Hoàng Sa. Nội dung chi tiết sẽ được bổ sung sau khi đối chiếu hồ sơ gốc.",
    dateNote: "Niên đại chưa xác định",
    narration:
      "Đây là lời dẫn mẫu về tư liệu Hoàng Sa. Nội dung lịch sử sẽ được thay bằng lời dẫn đã thẩm định khi có nguồn gốc rõ ràng.",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: unverified,
  },
  {
    id: "hs-002",
    code: "HT.HV.002",
    title: "Mẫu trụ mốc đánh dấu điểm trên đảo",
    theme: "truong-sa",
    kind: "marker",
    collection: "Chủ quyền trên biển",
    summary: "Mô hình minh họa cách một trụ mốc được dựng để đánh dấu điểm trên đảo. Không phải hiện vật thật.",
    description:
      "Mô hình minh họa dùng để giải thích cấu trúc một trụ mốc. Hồ sơ về trụ mốc thật thuộc quần đảo Trường Sa sẽ được bổ sung khi có nguồn đã thẩm định.",
    dateNote: "Mô hình minh họa, không có niên đại",
    narration:
      "Mô hình này minh họa cấu trúc chung của một trụ mốc: phần đế, thân đứng và dải nhận diện. Đây không phải hiện vật thật.",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: unverified,
  },
  {
    id: "hs-003",
    code: "HT.HV.003",
    title: "Hải đồ ven bờ",
    theme: "ban-do",
    kind: "chart",
    collection: "Bản đồ & hải trình",
    summary: "Hải đồ minh họa thể hiện đường bờ và các điểm neo đậu. Chưa phải tài liệu đã thẩm định.",
    description:
      "Bản hải đồ mẫu dùng để trình diễn cách đọc đường bờ, luồng lạch và điểm neo. Không dùng làm căn cứ lịch sử.",
    dateNote: "Bản trình diễn, không có niên đại",
    narration:
      "Hải đồ này dùng để trình diễn cách đọc đường bờ, luồng lạch và điểm neo. Đây là bản mẫu, không dùng làm căn cứ lịch sử.",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: unverified,
  },
  {
    id: "hs-004",
    code: "HT.HV.004",
    title: "La bàn đi biển",
    theme: "dung-cu",
    kind: "compass",
    collection: "Dụng cụ vượt biển",
    summary: "Mặt chia độ và kim chỉ hướng giúp người đi biển đọc phương hướng. Niên đại chưa xác định.",
    description:
      "Mặt chia độ và kim chỉ hướng đặt trong hộp bảo vệ. Nơi chế tác và thời điểm sử dụng cần đối chiếu với hồ sơ gốc.",
    dateNote: "Niên đại và nơi chế tác chưa xác định",
    narration:
      "Mặt chia độ và kim chỉ hướng giúp người đi biển xác định phương hướng. Niên đại và nơi chế tác của chiếc la bàn này đang chờ đối chiếu.",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: unverified,
  },
  {
    id: "hs-005",
    code: "HT.HV.005",
    title: "Kính lục phân",
    theme: "truong-sa",
    kind: "sextant",
    collection: "Dụng cụ vượt biển",
    summary: "Dụng cụ đo góc dạng cung với ống ngắm và thang chia độ. Lịch sử sử dụng cần đối chiếu.",
    description:
      "Dụng cụ đo góc giữa đường chân trời và thiên thể, dùng để ước lượng vị trí trên biển. Hồ sơ chế tác đang chờ bổ sung.",
    dateNote: "Niên đại chưa xác định",
    narration:
      "Kính lục phân đo góc giữa đường chân trời và thiên thể, từ đó hỗ trợ ước lượng vị trí trên biển. Hồ sơ chế tác đang chờ bổ sung.",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: unverified,
  },
  {
    id: "hs-006",
    code: "HT.HV.006",
    title: "Mô hình thuyền buồm ven bờ",
    theme: "dung-cu",
    kind: "sailboat",
    collection: "Thuyền & hải trình",
    summary: "Mô hình thể hiện thân thuyền, cột buồm và dây chằng của một phương tiện đi biển.",
    description:
      "Mô hình dùng để quan sát cấu trúc thân thuyền và hệ cột buồm. Kích thước thu nhỏ, không phản ánh một chiếc thuyền cụ thể.",
    dateNote: "Mô hình minh họa, không có niên đại",
    narration:
      "Mô hình thuyền buồm này cho thấy thân thuyền, cột buồm và dây chằng. Kích thước thu nhỏ, không phản ánh một chiếc thuyền cụ thể.",
    imageUrl: "",
    imageCredit: "",
    audioUrl: "",
    verification: unverified,
  },
  {
    id: "hs-007",
    code: "HT.HV.007",
    title: "Bản đồ bờ biển Đông Dương có ghi cụm đảo Hoàng Sa",
    theme: "hoang-sa",
    kind: "chart",
    collection: "Bản đồ & hải trình",
    summary:
      "Bản đồ mang tiêu đề tiếng Hà Lan về bờ biển Cochinchine và Tunquin. Khung đỏ khoanh vùng cụm đảo ngoài khơi có nhãn Paracel.",
    description:
      "Ảnh tư liệu chụp bản đồ khắc với tiêu đề \"Kaart van de Kusten van Kochinchine, van Tunquin, en Gedeeltelyk van de Chinesse-Kust\". Khung đỏ trên ảnh khoanh vùng cụm đảo giữa biển, gần các nhãn \"Les Paracels\" và \"De Paracelles\". Người vẽ, năm khắc và bản in cần đối chiếu với hồ sơ gốc trước khi dùng làm căn cứ lịch sử.",
    dateNote: "Niên đại chưa xác định trong ảnh tư liệu, cần đối chiếu",
    narration:
      "Đây là bản đồ có tiêu đề tiếng Hà Lan, vẽ bờ biển Cochinchine, Tunquin và một phần duyên hải Trung Hoa. Khung đỏ khoanh vùng cụm đảo ngoài khơi, nơi bản đồ ghi nhãn Paracel. Niên đại và người vẽ đang chờ đối chiếu.",
    imageUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fe787c2b36858404d8c2a262c12e83392%2F6f60d35e853143ba9b2f01801d69913d?format=webp&width=800&height=1200",
    imageCredit: "BEFEO, sđd, tập XXXVI, 1936 (theo chú thích trên ảnh tư liệu)",
    audioUrl: "",
    verification: unverified,
  },
];
