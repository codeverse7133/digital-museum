# Tour / Scene / Hotspot CRUD và kiểm thử

## API quản trị

Các endpoint đều yêu cầu HttpOnly cookie `dm_access` và membership `museum_admin` hoặc `editor` ở `:museumId`:

- `GET /api/v1/museums/:museumId/tours/:tourId/scenes` – trả scene cùng hotspot.
- `PATCH /api/v1/museums/:museumId/tours/:tourId/scenes/:sceneId` – sửa metadata, media, thứ tự và start scene.
- `DELETE /api/v1/museums/:museumId/tours/:tourId/scenes/:sceneId` – xóa scene và hotspot con; từ chối nếu scene đang được hotspot khác tham chiếu. Nếu xóa start scene, scene có thứ tự nhỏ nhất tiếp theo được đặt làm start.
- `PATCH /api/v1/museums/:museumId/tours/:tourId/scenes/:sceneId/hotspots/:hotspotId` – sửa nhãn, tọa độ và target; target phải cùng tour/museum.
- `DELETE /api/v1/museums/:museumId/tours/:tourId/scenes/:sceneId/hotspots/:hotspotId` – xóa hotspot.

Mỗi thao tác ghi audit log. Truy vấn resource đều ràng buộc `museumId + tourId + sceneId`, vì vậy không dùng ID từ request để bỏ qua tenant scope. Cross-museum resource được trả 404.

## Panorama upload

`POST /api/v1/museums/:museumId/media/upload` với multipart `file` và `mediaType=panorama`:

- Chấp nhận JPEG, PNG hoặc WebP theo MIME allowlist.
- Kiểm tra magic bytes và đọc width/height từ file bytes, không tin metadata do client gửi.
- Bắt buộc tỷ lệ equirectangular 2:1, dung sai ±0.03.
- Ghi `width`, `height`, `metadata.aspectRatio`, `metadata.projection=equirectangular` vào media asset.
- Không tự động xác nhận ảnh là tư liệu thật hoặc có quyền sử dụng.

## E2E

Test: `backend/test/e2e/tour-management.e2e-spec.ts`. Xem `backend/test/e2e/README.md` để chuẩn bị database test độc lập, tài khoản editor Museum A và resource fixture Museum B. Suite được skip nếu không có biến môi trường fixture; nó không giả vờ pass khi thiếu database.

Unit test parser/tỷ lệ: `backend/test/image-dimensions.spec.ts`.

Lệnh:

```bash
cd backend
npm install
npm run test -- --runInBand
npm run test:e2e
```

Không cần migration mới cho CRUD này. `synchronize` vẫn tắt.

## Ghi chú trạng thái kiểm tra trong lần cập nhật này

- TypeScript `transpileModule` syntax check cho 8 file backend/frontend/test thay đổi: pass.
- Runtime check độc lập cho PNG IHDR dimension parser và quy tắc 2:1: pass.
- `npm test -- --runInBand` chưa chạy được vì môi trường source không có `node_modules` (`jest: not found`).
- Full `tsc --noEmit`, build Nest/Next, migration và PostgreSQL E2E chưa thể xác nhận trong môi trường hiện tại vì thiếu dependency và PostgreSQL test DB/fixture.


## Cập nhật workflow CMS và upload (2026-11-06)

- Upload panorama yêu cầu ảnh equirectangular tỷ lệ 2:1, dung sai ±0.03; giao diện kiểm tra kích thước trước khi gửi request và hiển thị kích thước/tỷ lệ. HTTP 400 `PANORAMA_ASPECT_RATIO_MUST_BE_2_TO_1` nghĩa là file ảnh được đọc hợp lệ nhưng không đạt tỷ lệ 2:1; dùng ảnh panorama 360° đúng định dạng, không đổi đuôi file để vượt kiểm tra.
- Bổ sung quản lý Platform Admin tại `/admin/museums`: tạo, sửa, kích hoạt/tạm ngưng museum. Việc tạo museum không tự cấp membership.
- Tour có update/archive API; exhibition có danh sách quản trị và archive API. Archive là soft-state `archived`, không xóa vật lý dữ liệu con.
- Curation CMS hiển thị danh sách exhibition và thao tác sửa/lưu trữ; tour có sửa/lưu trữ.

## CRUD coverage bổ sung cho CMS

| Domain | Read/manage | Create | Update | Delete semantics | Workflow |
|---|---|---|---|---|---|
| Museum | Platform Admin list | POST `/admin/museums` | PATCH `/admin/museums/:id` | Suspend (soft state) | draft → active/suspended |
| Artifact | museum manage list | POST museum artifacts | PATCH museum artifact | Archive | submit/approve/publish |
| Collection | GET museum manage collections | POST museum collections | PATCH museum collection | Archive | submit/publish |
| Exhibition | GET museum manage exhibitions | POST museum exhibitions | PATCH museum exhibition | Archive | submit/publish |
| Virtual tour | GET museum manage tours | POST museum tours | PATCH museum tour | Archive | submit/publish |
| Scene | GET scenes under selected tour | POST under tour | PATCH under tour | Delete row after checking incoming hotspot references | parent = tour |
| Hotspot | Included in selected scene detail | POST under scene | PATCH under scene | Delete row | parent = scene |

Archive/suspend được ưu tiên thay cho hard-delete để giữ lịch sử, audit log và các quan hệ nội dung. Museum CRUD chỉ dành cho `platform_admin`; CRUD nội dung yêu cầu membership `museum_admin` hoặc `editor` của đúng museum. Museum Admin/Platform Admin cần cấp membership riêng sau khi tạo museum.

### Panorama upload troubleshooting

`400 PANORAMA_ASPECT_RATIO_MUST_BE_2_TO_1` là lỗi validation dự kiến khi ảnh đọc được nhưng không có tỷ lệ 2:1 (dung sai 0.03). Ví dụ hợp lệ: 4096×2048, 6000×3000, 8192×4096. Ví dụ không hợp lệ: 1920×1080, 4000×3000, 3000×3000. Không thể biến ảnh thường thành panorama chỉ bằng đổi tên/đuôi file; cần ảnh equirectangular 360° đúng nguồn và quyền sử dụng. Giao diện hiện đọc kích thước ảnh trước upload để cảnh báo người dùng; backend vẫn là lớp xác thực cuối cùng.
