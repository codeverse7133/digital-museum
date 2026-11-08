/**
 * Relational demo dataset. IDs are stable UUID-shaped identifiers; relation tables
 * mirror the SRS. All descriptive records and provenance entries below are fictional
 * demo content and must not be treated as historical evidence.
 */
export type Status = 'published' | 'draft' | 'pending' | 'archived';
export type User = { id: string; email: string; displayName: string; status: 'active' | 'pending' };
export type Museum = {
    id: string;
    name: string;
    slug: string;
    description: string;
    address: string;
    cover: string;
    status: 'active' | 'draft';
    contactEmail: string;
};
export type Collection = { id: string; museumId: string; title: string; slug: string; description: string; cover: string; status: Status };
export type Artifact = {
    id: string;
    museumId: string;
    accessionNumber: string;
    title: string;
    slug: string;
    summary: string;
    description: string;
    historicalPeriod: string;
    dateDisplay: string;
    material: string;
    dimensions: string;
    originLocation: string;
    provenance: string;
    category: string;
    status: Status;
    cover: string;
};
export type Exhibition = {
    id: string;
    museumId: string;
    title: string;
    slug: string;
    description: string;
    cover: string;
    status: Status;
    startsAt: string;
    endsAt: string;
};
export type MediaAsset = {
    id: string;
    museumId: string | null;
    originalName: string;
    storageKey: string;
    publicUrl: string;
    mimeType: string;
    mediaType: 'image' | 'panorama' | 'audio' | 'model3d';
    status: 'ready';
};
export type VirtualTour = { id: string; museumId: string; title: string; slug: string; description: string; cover: string; status: Status };
export type TourScene = {
    id: string;
    tourId: string;
    title: string;
    description: string;
    panoramaMediaId: string;
    displayOrder: number;
    isStartScene: boolean;
};
export type TourHotspot = {
    id: string;
    sceneId: string;
    type: 'scene' | 'artifact' | 'info';
    label: string;
    targetSceneId?: string;
    targetArtifactId?: string;
    infoText?: string;
    pitch: number;
    yaw: number;
};
export type Narration = {
    id: string;
    museumId: string;
    artifactId?: string;
    sceneId?: string;
    title: string;
    textContent: string;
    language: string;
    status: 'ready' | 'draft';
    audioMediaId?: string;
};
export type ContentSource = {
    id: string;
    artifactId: string;
    title: string;
    creator: string;
    publisher: string;
    sourceType: string;
    referenceNote: string;
};

export const users: User[] = [
    { id: '10000000-0000-4000-8000-000000000001', email: 'visitor@example.test', displayName: 'Minh Anh', status: 'active' },
    { id: '10000000-0000-4000-8000-000000000002', email: 'editor@seaheritage.test', displayName: 'Nguyễn Hải Nam', status: 'active' },
    { id: '10000000-0000-4000-8000-000000000003', email: 'reviewer@seaheritage.test', displayName: 'Trần Thu Hà', status: 'active' },
    { id: '10000000-0000-4000-8000-000000000004', email: 'admin@coastal.test', displayName: 'Lê Quang', status: 'active' },
];
export const museums: Museum[] = [
    {
        id: '20000000-0000-4000-8000-000000000001',
        name: 'Bảo tàng Lịch sử Quốc gia',
        slug: 'bao-tang-lich-su-quoc-gia',
        description: 'Nghiên cứu, sưu tầm, bảo quản và giới thiệu di sản văn hóa, hiện vật về lịch sử Việt Nam.',
        address: 'Số 1 Tràng Tiền và 216 Trần Quang Khải, Hà Nội',
        cover: 'https://images.unsplash.com/photo-1566127992631-137a642a90f4?auto=format&fit=crop&w=1800&q=85',
        status: 'active',
        contactEmail: 'banbientap@baotanglichsu.vn',
    },
    {
        id: '20000000-0000-4000-8000-000000000002',
        name: 'Bảo tàng Dân tộc học Việt Nam',
        slug: 'bao-tang-dan-toc-hoc-viet-nam',
        description: 'Giới thiệu đời sống và văn hóa của các cộng đồng dân tộc Việt Nam qua trưng bày, nghiên cứu và giáo dục.',
        address: 'Đường Nguyễn Văn Huyên, Nghĩa Đô, Hà Nội',
        cover: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1800&q=85',
        status: 'active',
        contactEmail: 'information@vme.org.vn',
    },
];
export const collections: Collection[] = [
    {
        id: '30000000-0000-4000-8000-000000000001',
        museumId: museums[0].id,
        title: 'Hải trình và giao thương',
        slug: 'hai-trinh-giao-thuong',
        description: 'La bàn, bản đồ, nhật ký và những vật dụng gắn với hành trình trên biển.',
        cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
        status: 'published',
    },
    {
        id: '30000000-0000-4000-8000-000000000002',
        museumId: museums[0].id,
        title: 'Đời sống cư dân miền biển',
        slug: 'doi-song-cu-dan-mien-bien',
        description: 'Công cụ đánh bắt, vật dụng sinh hoạt và ký ức cộng đồng ven biển.',
        cover: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
        status: 'published',
    },
    {
        id: '30000000-0000-4000-8000-000000000003',
        museumId: museums[1].id,
        title: 'Nghề thuyền truyền thống',
        slug: 'nghe-thuyen-truyen-thong',
        description: 'Mô hình, kỹ thuật đóng thuyền và tri thức đi biển được lưu truyền.',
        cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        status: 'published',
    },
    {
        id: '30000000-0000-4000-8000-000000000004',
        museumId: museums[1].id,
        title: 'Ký ức làng chài',
        slug: 'ky-uc-lang-chai',
        description: 'Những câu chuyện về sinh kế, lễ tục và cộng đồng ven biển.',
        cover: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80',
        status: 'published',
    },
];
export const artifacts: Artifact[] = [
    {
        id: '40000000-0000-4000-8000-000000000001',
        museumId: museums[0].id,
        accessionNumber: 'SHVN-001',
        title: 'La bàn hàng hải kiểu cổ',
        slug: 'la-ban-hang-hai',
        summary: 'Dụng cụ định hướng mô phỏng, giới thiệu nguyên lý xác định phương hướng trong hành trình biển.',
        description:
            'Mẫu trưng bày minh họa cấu tạo la bàn hàng hải với mặt chia độ, kim từ tính và hộp bảo vệ. Nội dung này được biên soạn để trình diễn cấu trúc dữ liệu của bảo tàng số; không đại diện cho một hiện vật có hồ sơ kiểm kê thật.',
        historicalPeriod: 'Mô phỏng bối cảnh thế kỷ XIX–XX',
        dateDisplay: 'Bản dựng minh họa đương đại',
        material: 'Đồng giả cổ, gỗ, kính',
        dimensions: '18 × 18 × 7 cm (mẫu demo)',
        originLocation: 'Bộ sưu tập minh họa',
        provenance: 'Dữ liệu và hiện vật mô phỏng được tạo riêng cho bản demo; không có provenance lịch sử.',
        category: 'Công cụ hàng hải',
        status: 'published',
        cover: 'https://images.unsplash.com/photo-1508615070457-7baeba4003ab?auto=format&fit=crop&w=1400&q=85',
    },
    {
        id: '40000000-0000-4000-8000-000000000002',
        museumId: museums[0].id,
        accessionNumber: 'SHVN-002',
        title: 'Mảnh bản đồ tuyến biển',
        slug: 'manh-ban-do-tuyen-bien',
        summary: 'Bản đồ minh họa các tuyến giao thương ven bờ và điểm dừng hàng hải.',
        description:
            'Tư liệu đồ họa minh họa cách đọc ký hiệu tuyến đường, bến cảng và vùng biển. Không phải bản đồ cổ, không phải chứng cứ chủ quyền và không được dùng để suy luận ranh giới pháp lý.',
        historicalPeriod: 'Tư liệu diễn giải',
        dateDisplay: 'Bản dựng minh họa 2026',
        material: 'Giấy mỹ thuật, mực in',
        dimensions: '42 × 30 cm',
        originLocation: 'Phòng trưng bày số',
        provenance: 'Đồ họa demo được tạo cho giao diện; cần thay bằng tư liệu có nguồn xác minh khi vận hành thật.',
        category: 'Bản đồ và tư liệu',
        status: 'published',
        cover: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85',
    },
    {
        id: '40000000-0000-4000-8000-000000000003',
        museumId: museums[0].id,
        accessionNumber: 'SHVN-003',
        title: 'Mô hình thuyền buồm ven biển',
        slug: 'mo-hinh-thuyen-buom',
        summary: 'Mô hình diễn giải cấu trúc thân thuyền và hệ thống buồm.',
        description:
            'Mô hình giáo dục mô tả một dạng thuyền buồm ven biển tổng hợp. Hình dáng không nhằm tái dựng chính xác một mẫu thuyền lịch sử cụ thể.',
        historicalPeriod: 'Mô hình diễn giải',
        dateDisplay: 'Hiện vật mô phỏng',
        material: 'Gỗ',
        dimensions: '55 × 14 × 42 cm',
        originLocation: 'Xưởng mô hình demo',
        provenance: 'Sản phẩm minh họa, không phải cổ vật.',
        category: 'Tàu thuyền',
        status: 'published',
        cover: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85',
    },
    {
        id: '40000000-0000-4000-8000-000000000004',
        museumId: museums[0].id,
        accessionNumber: 'SHVN-004',
        title: 'Ống nhòm quan sát biển',
        slug: 'ong-nhom-quan-sat-bien',
        summary: 'Vật dụng quan sát hỗ trợ nhận biết đường chân trời và tàu thuyền.',
        description: 'Mẫu trưng bày minh họa một ống nhòm hàng hải. Thông tin niên đại và xuất xứ chưa được xác minh vì đây là bản ghi giả lập.',
        historicalPeriod: 'Chưa xác định',
        dateDisplay: 'Chưa xác định',
        material: 'Kim loại, kính',
        dimensions: '16 cm',
        originLocation: 'Dữ liệu minh họa',
        provenance: 'Bản ghi giả lập để kiểm thử giao diện.',
        category: 'Dụng cụ hàng hải',
        status: 'published',
        cover: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85',
    },
    {
        id: '40000000-0000-4000-8000-000000000005',
        museumId: museums[1].id,
        accessionNumber: 'VCB-001',
        title: 'Mô hình thúng chai',
        slug: 'mo-hinh-thung-chai',
        summary: 'Mô hình thúng chai minh họa phương tiện nhỏ gắn với sinh kế ven biển.',
        description:
            'Mô hình minh họa hình dáng phương tiện thúng chai. Nội dung diễn giải khái quát, không thay thế tư liệu điền dã hoặc hồ sơ hiện vật thực tế.',
        historicalPeriod: 'Diễn giải văn hóa',
        dateDisplay: 'Mô hình đương đại',
        material: 'Tre đan, vật liệu phủ mô phỏng',
        dimensions: '32 cm đường kính',
        originLocation: 'Bộ sưu tập demo Cửa Biển',
        provenance: 'Hiện vật giả lập; cần xác minh khi thay bằng hiện vật thật.',
        category: 'Đời sống ven biển',
        status: 'published',
        cover: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85',
    },
    {
        id: '40000000-0000-4000-8000-000000000006',
        museumId: museums[1].id,
        accessionNumber: 'VCB-002',
        title: 'Lưới đánh cá thủ công',
        slug: 'luoi-danh-ca-thu-cong',
        summary: 'Mẫu lưới mô phỏng kỹ thuật đan và cấu trúc ngư cụ.',
        description: 'Bản ghi mẫu về ngư cụ truyền thống phục vụ thử nghiệm chức năng gallery, metadata và nguồn tham khảo.',
        historicalPeriod: 'Tư liệu diễn giải',
        dateDisplay: 'Mẫu mô phỏng',
        material: 'Sợi tổng hợp',
        dimensions: 'Kích thước trưng bày ước lệ',
        originLocation: 'Bộ sưu tập demo Cửa Biển',
        provenance: 'Nội dung giả lập, không phải hồ sơ sưu tầm.',
        category: 'Ngư cụ',
        status: 'published',
        cover: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=85',
    },
];
// Explicit join tables preserve SRS many-to-many relationships.
export const collectionArtifacts = [
    { collectionId: collections[0].id, artifactId: artifacts[0].id, displayOrder: 1 },
    { collectionId: collections[0].id, artifactId: artifacts[1].id, displayOrder: 2 },
    { collectionId: collections[0].id, artifactId: artifacts[2].id, displayOrder: 3 },
    { collectionId: collections[1].id, artifactId: artifacts[3].id, displayOrder: 1 },
    { collectionId: collections[2].id, artifactId: artifacts[4].id, displayOrder: 1 },
    { collectionId: collections[3].id, artifactId: artifacts[5].id, displayOrder: 1 },
];
export const exhibitions: Exhibition[] = [
    {
        id: '50000000-0000-4000-8000-000000000001',
        museumId: museums[0].id,
        title: 'Theo dấu hải trình',
        slug: 'theo-dau-hai-trinh',
        description: 'Một hành trình diễn giải về định hướng, bản đồ và phương tiện đi biển qua các lớp nội dung minh họa.',
        cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1500&q=85',
        status: 'published',
        startsAt: '2026-01-01',
        endsAt: '2027-01-01',
    },
    {
        id: '50000000-0000-4000-8000-000000000002',
        museumId: museums[1].id,
        title: 'Nhịp sống cửa biển',
        slug: 'nhip-song-cua-bien',
        description: 'Khám phá công cụ, nghề nghiệp và ký ức cộng đồng ven biển qua các hiện vật diễn giải.',
        cover: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1500&q=85',
        status: 'published',
        startsAt: '2026-03-01',
        endsAt: '2026-12-31',
    },
];
export const exhibitionArtifacts = [
    {
        exhibitionId: exhibitions[0].id,
        artifactId: artifacts[0].id,
        displayOrder: 1,
        sectionTitle: 'Định hướng',
        curatorNote: 'Giới thiệu nguyên lý định hướng hàng hải qua mô hình minh họa.',
    },
    {
        exhibitionId: exhibitions[0].id,
        artifactId: artifacts[1].id,
        displayOrder: 2,
        sectionTitle: 'Hải đồ',
        curatorNote: 'Một đồ họa diễn giải, không phải tư liệu lịch sử xác thực.',
    },
    {
        exhibitionId: exhibitions[0].id,
        artifactId: artifacts[2].id,
        displayOrder: 3,
        sectionTitle: 'Phương tiện',
        curatorNote: 'Mô hình tổng hợp phục vụ trải nghiệm học tập.',
    },
    {
        exhibitionId: exhibitions[1].id,
        artifactId: artifacts[4].id,
        displayOrder: 1,
        sectionTitle: 'Phương tiện nhỏ',
        curatorNote: 'Bản ghi minh họa về phương tiện ven biển.',
    },
    {
        exhibitionId: exhibitions[1].id,
        artifactId: artifacts[5].id,
        displayOrder: 2,
        sectionTitle: 'Ngư cụ',
        curatorNote: 'Nội dung demo về kỹ thuật và vật liệu.',
    },
];
export const mediaAssets: MediaAsset[] = artifacts.map((a, i) => ({
    id: `60000000-0000-4000-8000-${String(i + 1).padStart(12, '0')}`,
    museumId: a.museumId,
    originalName: `${a.slug}-demo.jpg`,
    storageKey: `demo/${a.slug}.jpg`,
    publicUrl: a.cover,
    mimeType: 'image/jpeg',
    mediaType: 'image',
    status: 'ready',
}));
export const artifactMedia = artifacts.map((a, i) => ({
    artifactId: a.id,
    mediaAssetId: mediaAssets[i].id,
    role: 'cover' as const,
    displayOrder: 0,
    altText: `Hình minh họa: ${a.title}`,
}));
export const virtualTours: VirtualTour[] = [
    {
        id: '70000000-0000-4000-8000-000000000001',
        museumId: museums[0].id,
        title: 'Không gian hải trình',
        slug: 'khong-gian-hai-trinh',
        description: 'Tour mẫu với các điểm dừng tương tác mô phỏng. Ảnh panorama được thay bằng ảnh phong cảnh demo.',
        cover: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1500&q=85',
        status: 'published',
    },
];
export const tourScenes: TourScene[] = [
    {
        id: '80000000-0000-4000-8000-000000000001',
        tourId: virtualTours[0].id,
        title: 'Sảnh đón tiếp',
        description: 'Điểm bắt đầu hành trình khám phá.',
        panoramaMediaId: mediaAssets[0].id,
        displayOrder: 1,
        isStartScene: true,
    },
    {
        id: '80000000-0000-4000-8000-000000000002',
        tourId: virtualTours[0].id,
        title: 'Góc công cụ hàng hải',
        description: 'Không gian diễn giải về công cụ định hướng.',
        panoramaMediaId: mediaAssets[1].id,
        displayOrder: 2,
        isStartScene: false,
    },
    {
        id: '80000000-0000-4000-8000-000000000003',
        tourId: virtualTours[0].id,
        title: 'Phòng mô hình thuyền',
        description: 'Khu vực giới thiệu mô hình phương tiện.',
        panoramaMediaId: mediaAssets[2].id,
        displayOrder: 3,
        isStartScene: false,
    },
];
export const tourHotspots: TourHotspot[] = [
    {
        id: '90000000-0000-4000-8000-000000000001',
        sceneId: tourScenes[0].id,
        type: 'scene',
        label: 'Đến góc công cụ',
        targetSceneId: tourScenes[1].id,
        pitch: 0,
        yaw: 35,
    },
    {
        id: '90000000-0000-4000-8000-000000000002',
        sceneId: tourScenes[1].id,
        type: 'artifact',
        label: 'Xem la bàn',
        targetArtifactId: artifacts[0].id,
        pitch: 4,
        yaw: -18,
    },
    {
        id: '90000000-0000-4000-8000-000000000003',
        sceneId: tourScenes[1].id,
        type: 'scene',
        label: 'Đến phòng mô hình',
        targetSceneId: tourScenes[2].id,
        pitch: 0,
        yaw: 80,
    },
    {
        id: '90000000-0000-4000-8000-000000000004',
        sceneId: tourScenes[2].id,
        type: 'info',
        label: 'Thông tin trưng bày',
        infoText: 'Đây là không gian demo. Ảnh và nội dung sẽ được thay bằng tư liệu đã cấp quyền.',
        pitch: -5,
        yaw: 12,
    },
];
export const narrations: Narration[] = [
    {
        id: 'a0000000-0000-4000-8000-000000000001',
        museumId: museums[0].id,
        artifactId: artifacts[0].id,
        title: 'Lời giới thiệu la bàn',
        textContent:
            'La bàn là một dụng cụ định hướng dựa trên từ trường Trái Đất. Bản ghi này là nội dung thuyết minh mẫu để kiểm thử transcript và audio guide.',
        language: 'vi-VN',
        status: 'ready',
    },
];
export const contentSources: ContentSource[] = artifacts.map((a, i) => ({
    id: `b0000000-0000-4000-8000-${String(i + 1).padStart(12, '0')}`,
    artifactId: a.id,
    title: 'Ghi chú biên tập cho bản demo',
    creator: 'Nhóm nội dung Digital Museum',
    publisher: 'Digital Museum Demo',
    sourceType: 'other',
    referenceNote: 'Nguồn giả lập để minh họa giao diện quản lý nguồn. Không phải tài liệu tham khảo lịch sử.',
}));
export const favorites = [
    { userId: users[0].id, artifactId: artifacts[0].id },
    { userId: users[0].id, artifactId: artifacts[2].id },
];
export const memberships = [
    { id: 'c0000000-0000-4000-8000-000000000001', museumId: museums[0].id, userId: users[1].id, role: 'editor', status: 'active' },
    { id: 'c0000000-0000-4000-8000-000000000002', museumId: museums[0].id, userId: users[2].id, role: 'reviewer', status: 'active' },
    { id: 'c0000000-0000-4000-8000-000000000003', museumId: museums[1].id, userId: users[3].id, role: 'museum_admin', status: 'active' },
];

export const getMuseum = (slug: string) => museums.find((x) => x.slug === slug);
export const getArtifact = (slug: string) => artifacts.find((x) => x.slug === slug && x.status === 'published');
export const getCollection = (slug: string) => collections.find((x) => x.slug === slug && x.status === 'published');
export const getExhibition = (slug: string) => exhibitions.find((x) => x.slug === slug && x.status === 'published');
export const getArtifactsForCollection = (id: string) =>
    collectionArtifacts
        .filter((x) => x.collectionId === id)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map((x) => artifacts.find((a) => a.id === x.artifactId))
        .filter((x): x is Artifact => !!x);
export const getArtifactsForExhibition = (id: string) =>
    exhibitionArtifacts
        .filter((x) => x.exhibitionId === id)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map((x) => ({ artifact: artifacts.find((a) => a.id === x.artifactId), relation: x }))
        .filter((x): x is { artifact: Artifact; relation: (typeof exhibitionArtifacts)[number] } => !!x.artifact);
export const getCollectionsForMuseum = (id: string) => collections.filter((x) => x.museumId === id && x.status === 'published');
export const getExhibitionsForMuseum = (id: string) => exhibitions.filter((x) => x.museumId === id && x.status === 'published');
export const getMuseumForArtifact = (id: string) => {
    const a = artifacts.find((x) => x.id === id);
    return museums.find((x) => x.id === a?.museumId);
};
