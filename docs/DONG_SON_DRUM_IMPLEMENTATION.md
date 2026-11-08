# Triển khai hồ sơ Trống đồng Đông Sơn

## Đã nối vào source

- Import idempotent vào museum `bao-tang-lich-su-quoc-gia` bằng `backend/src/database/seed-dong-son-drum.ts`.
- Tạo hồ sơ hiện vật `trong-dong-dong-son`, nguồn tham khảo website, bộ sưu tập, triển lãm và transcript tiếng Việt.
- Public search chuyển từ mảng mock sang API `/search`.
- Trang danh sách/chi tiết collection và exhibition chuyển sang API backend.
- Trang hiện vật có nút favorites dùng cookie auth.
- Thêm `/admin/curation` để tạo collection/exhibition/tour, upload panorama và tạo scene/hotspot artifact.

## Dữ liệu được phép khẳng định từ nguồn

Nguồn: https://baotanglichsu.vn/vi/Articles/3101/16677/trong-djong-djong-son-hien-vat-tieu-bieu-cua-van-minh-viet-nam-thoi-dung-nuoc.html

Bài viết ngày 30/07/2014, ghi Minh Vượng (sưu tầm & tổng hợp), do Bảo tàng Lịch sử Quốc gia đăng. Bài nêu phân loại F. Heger, mô tả trống loại I, nhắc Ngọc Lũ và Hoàng Hạ, và ghi niên đại khái quát loại I từ TK V TCN đến TK I–III SCN.

## Những trường cố ý để trống / thận trọng

- Mã kiểm kê: null.
- Kích thước: null.
- Ngày/niên đại của cá thể: ghi rõ chưa xác định từ nguồn được dẫn.
- Provenance: ghi rõ chưa có hồ sơ cá thể, không tự dựng lịch sử sở hữu.
- Gallery: chưa gắn ảnh do chưa xác minh quyền tái sử dụng ảnh bài viết.
- GLB/glTF: chưa có file mô hình thật.
- Panorama: chưa có ảnh 360° equirectangular thật.
- TTS: transcript đã có; audio tự động chưa có provider và worker.

## Cách chạy

```bash
# trong thư mục backend, sau khi đã cài dependencies và chạy PostgreSQL
npm run migration:run
npm run seed:demo
npm run seed:dong-son
npm run start:dev
```

Frontend:

```bash
npm run dev
```

Mở:
- `/artifacts/trong-dong-dong-son`
- `/collections/trong-dong-va-van-hoa-dong-son`
- `/exhibitions/trong-dong-dong-son-van-minh-thoi-dung-nuoc`
- `/search` (mặc định tìm “trống đồng”)
- `/admin/curation`

## Giới hạn CMS hiện tại

Backend hiện đã có API tạo collection/exhibition/tour, thay danh sách artifact liên kết, tạo scene/hotspot và submit/publish tour. CMS bổ sung ở đây hỗ trợ thao tác tạo, chưa có UI đầy đủ cho sửa/xóa scene/hotspot, quản lý toàn bộ trạng thái duyệt collection/exhibition, upload/review media rights, hoặc TTS provider settings. Không tuyên bố những phần này đã hoàn tất.
