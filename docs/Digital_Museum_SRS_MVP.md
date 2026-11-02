# DIGITAL MUSEUM

## Tài liệu đặc tả yêu cầu phần mềm (SRS) -- MVP

**Phiên bản:** 1.0\
**Trạng thái:** Bản đặc tả đề xuất -- dùng làm baseline cho phân tích,
thiết kế và triển khai MVP\
**Chủ đề nội dung:** Di sản biển và hàng hải (Seas)\
**Mô hình nền tảng:** Multi-museum\
**Trải nghiệm:** Hybrid (2D web + không gian triển lãm ảo)\
**Audio guide:** Text-to-Speech (TTS)\
**Phạm vi:** Minimum Viable Product (MVP)

---

# MỤC LỤC

1.  [Tổng quan dự án](#1-tổng-quan-dự-án)
2.  [Phạm vi sản phẩm](#2-phạm-vi-sản-phẩm)
3.  [Các bên liên quan và nhóm người
    dùng](#3-các-bên-liên-quan-và-nhóm-người-dùng)
4.  [Bối cảnh, giả định và ràng buộc](#4-bối-cảnh-giả-định-và-ràng-buộc)
5.  [Yêu cầu chức năng](#5-yêu-cầu-chức-năng)
6.  [Yêu cầu phi chức năng](#6-yêu-cầu-phi-chức-năng)
7.  [Use Case Specification](#7-use-case-specification)
8.  [Business Flow](#8-business-flow)
9.  [Kiến trúc giải pháp đề xuất](#9-kiến-trúc-giải-pháp-đề-xuất)
10. [Thiết kế dữ liệu và ERD](#10-thiết-kế-dữ-liệu-và-erd)
11. [API Specification](#11-api-specification)
12. [Quy tắc nghiệp vụ](#12-quy-tắc-nghiệp-vụ)
13. [Bảo mật, quyền riêng tư và quản trị nội
    dung](#13-bảo-mật-quyền-riêng-tư-và-quản-trị-nội-dung)
14. [Yêu cầu giao diện và trải
    nghiệm](#14-yêu-cầu-giao-diện-và-trải-nghiệm)
15. [Yêu cầu kiểm thử và tiêu chí nghiệm
    thu](#15-yêu-cầu-kiểm-thử-và-tiêu-chí-nghiệm-thu)
16. [Kế hoạch triển khai MVP](#16-kế-hoạch-triển-khai-mvp)
17. [Rủi ro và phương án giảm thiểu](#17-rủi-ro-và-phương-án-giảm-thiểu)
18. [Định hướng phát triển sau MVP](#18-định-hướng-phát-triển-sau-mvp)
19. [Thuật ngữ](#19-thuật-ngữ)

---

# 1. Tổng quan dự án

## 1.1. Giới thiệu

Digital Museum là nền tảng bảo tàng số cho phép người dùng khám phá, tìm
hiểu và thưởng lãm hiện vật, bộ sưu tập, triển lãm và không gian trưng
bày thông qua Internet. Nền tảng hướng đến việc số hóa trải nghiệm tham
quan bảo tàng, giúp tri thức và di sản văn hóa có thể tiếp cận rộng rãi
hơn, không bị giới hạn bởi vị trí địa lý hoặc thời gian mở cửa của bảo
tàng vật lý.

MVP tập trung vào chủ đề **di sản biển và hàng hải**: lịch sử hàng hải,
hoạt động giao thương đường biển, nghề cá, văn hóa cư dân ven biển, tàu
thuyền, bản đồ, tư liệu, cổ vật, hiện vật khảo cổ dưới nước và các câu
chuyện liên quan đến biển, đảo. Nội dung có thể đến từ nhiều bảo tàng
hoặc đơn vị lưu trữ khác nhau.

Người dùng có thể: - Khám phá nhiều bảo tàng trên cùng một nền tảng. -
Duyệt bộ sưu tập, triển lãm và hiện vật. - Xem hình ảnh, video, mô hình
3D hoặc tư liệu số của hiện vật. - Tham quan không gian triển lãm ảo
dạng panorama 360° và điều hướng qua các điểm tương tác. - Nghe thuyết
minh tự động bằng công nghệ Text-to-Speech. - Đọc nội dung thuyết minh
dưới dạng văn bản khi không thể hoặc không muốn phát âm thanh.

Đơn vị bảo tàng có thể quản lý thông tin bảo tàng, bộ sưu tập, hiện vật,
triển lãm, tư liệu đa phương tiện và nội dung thuyết minh trong phạm vi
được cấp quyền.

## 1.2. Tầm nhìn sản phẩm

Xây dựng một hệ sinh thái bảo tàng số đa đơn vị, nơi người dùng có thể
tiếp cận tri thức về di sản biển một cách trực quan, có nguồn gốc rõ
ràng và có khả năng mở rộng sang nhiều chủ đề, nhiều bảo tàng khác nhau.

## 1.3. Mục tiêu

---

Mã Mục tiêu Cách đánh giá

---

OBJ-01 Số hóa và giới thiệu Số lượng hiện vật được
hiện vật, tư liệu xuất bản

OBJ-02 Hỗ trợ nhiều bảo tàng Có thể tạo và quản lý
trên một nền tảng nhiều museum độc lập về
dữ liệu

OBJ-03 Tăng mức độ tương tác Lượt xem hiện vật, lượt
với nội dung mở tour, thời lượng
tham quan

OBJ-04 Tạo trải nghiệm thuyết Người dùng phát được
minh dễ tiếp cận TTS và đọc được
transcript

OBJ-05 Đảm bảo nội dung có Tỷ lệ nội dung xuất bản
nguồn tham khảo có thông tin
nguồn/provenance

OBJ-06 Tạo nền tảng có thể mở Có thể bổ sung bảo
rộng tàng, chủ đề và loại
media mới mà không thay
đổi kiến trúc lõi

---

## 1.4. Chỉ số thành công MVP

Các chỉ số ban đầu cần được xác nhận lại sau giai đoạn thử nghiệm: - Có
thể khởi tạo và vận hành tối thiểu 2 bảo tàng mẫu trên cùng hệ thống. -
Mỗi bảo tàng có thể quản lý bộ sưu tập, hiện vật và triển lãm riêng. -
Người dùng có thể tìm kiếm và xem chi tiết hiện vật đã xuất bản. - Có ít
nhất một tour ảo mẫu với panorama và hotspot điều hướng. - Hiện vật hoặc
điểm tham quan có nội dung TTS; nếu TTS lỗi vẫn có transcript. - Người
quản trị chỉ có thể sửa nội dung thuộc bảo tàng mình được phân quyền. -
Không có lỗi phân quyền nghiêm trọng hoặc rò rỉ dữ liệu giữa các bảo
tàng.

## 1.5. Nguyên tắc sản phẩm

1.  **Content-first:** Chất lượng, độ tin cậy và khả năng truy xuất
    nguồn nội dung quan trọng hơn hiệu ứng trình diễn.
2.  **Accessible-by-default:** Luôn có văn bản thay thế cho âm thanh,
    hình ảnh và nội dung tương tác.
3.  **Progressive experience:** Người dùng có thể bắt đầu bằng trang web
    2D; trải nghiệm 360°/3D là phần mở rộng.
4.  **Multi-museum isolation:** Dữ liệu quản trị của từng bảo tàng phải
    được giới hạn theo phạm vi bảo tàng.
5.  **Evidence-aware:** Nội dung lịch sử, khảo cổ, địa lý hoặc pháp lý
    cần có nguồn, bối cảnh, niên đại và trạng thái thẩm định.
6.  **MVP pragmatism:** Không triển khai VR/AR hoặc hệ thống phức tạp
    nếu chưa chứng minh được giá trị trong MVP.

---

# 2. Phạm vi sản phẩm

## 2.1. Phạm vi MVP

### A. Cổng thông tin công khai

- Trang chủ giới thiệu nền tảng và các bảo tàng.
- Danh sách bảo tàng và trang thông tin từng bảo tàng.
- Danh sách bộ sưu tập, triển lãm và hiện vật.
- Tìm kiếm theo từ khóa và lọc theo bảo tàng, danh mục, thời kỳ hoặc
  loại hiện vật.
- Trang chi tiết hiện vật có mô tả, hình ảnh, metadata, nguồn tham
  khảo và audio guide.
- Trang chi tiết triển lãm.

### B. Trải nghiệm triển lãm hybrid

- Giao diện 2D responsive.
- Tour ảo sử dụng ảnh panorama 360°.
- Scene/không gian tham quan có hotspot.
- Hotspot có thể dẫn đến scene khác hoặc mở thông tin hiện vật.
- Hỗ trợ mô hình 3D GLB/glTF khi có dữ liệu phù hợp.
- Có ảnh đại diện hoặc gallery làm phương án dự phòng khi thiết bị
  không hỗ trợ 3D/360°.

### C. Audio guide bằng TTS

- Tạo audio từ nội dung thuyết minh văn bản.
- Lưu metadata của giọng đọc, ngôn ngữ, tốc độ và trạng thái tạo
  audio.
- Phát audio trên trang hiện vật hoặc scene.
- Có transcript đồng bộ về nội dung.
- Tái sử dụng audio đã tạo nếu văn bản và cấu hình không thay đổi.
- Cho phép tạo lại audio khi nội dung hoặc cấu hình giọng đọc thay
  đổi.

### D. Quản trị nội dung

- Đăng nhập và quản lý tài khoản.
- Quản lý thông tin bảo tàng.
- Quản lý thành viên và vai trò trong bảo tàng.
- CRUD bộ sưu tập, hiện vật, triển lãm, media và tour.
- Tải lên media qua cơ chế upload an toàn.
- Lưu nháp, gửi duyệt và xuất bản nội dung.
- Quản lý nguồn tham khảo và thông tin xuất xứ.
- Nhật ký các thao tác quản trị quan trọng.

### E. Quản lý người dùng

- Đăng ký/đăng nhập.
- Xem nội dung công khai không bắt buộc đăng nhập.
- Lưu hiện vật yêu thích đối với người dùng đã đăng nhập (MUST nếu kịp
  tiến độ, có thể lùi sang SHOULD).
- Quản lý hồ sơ cơ bản và đăng xuất.

## 2.2. Ngoài phạm vi MVP

Các tính năng sau không thuộc phạm vi bắt buộc của MVP: - Ứng dụng
native iOS/Android. - Trải nghiệm VR headset chuyên sâu. - AR đặt hiện
vật trong không gian thực. - Hướng dẫn viên trực tuyến theo thời gian
thực. - Đặt vé, thanh toán, bán hàng lưu niệm hoặc quản lý doanh thu. -
Mạng xã hội, bình luận công khai, chat giữa người dùng. - AI chatbot trả
lời tự do về hiện vật. - Gamification, điểm thưởng, nhiệm vụ hoặc chứng
nhận học tập. - Hệ thống LMS, bài thi và lớp học. - Công cụ dựng mô hình
3D hoặc quét hiện vật. - Livestream, sự kiện trực tuyến. - Phân tích
hành vi nâng cao hoặc dashboard BI chuyên sâu.

## 2.3. Định nghĩa trải nghiệm hybrid

Hybrid trong tài liệu này không đồng nghĩa với việc bắt buộc có VR. MVP
kết hợp hai lớp trải nghiệm:

**Lớp 2D tiêu chuẩn** - Trang danh mục, tìm kiếm, nội dung văn bản,
gallery ảnh, audio player. - Hoạt động trên trình duyệt máy tính, máy
tính bảng và điện thoại.

**Lớp tham quan nhập vai** - Panorama 360° thể hiện không gian trưng
bày. - Hotspot giúp chuyển scene hoặc mở nội dung. - Mô hình 3D hiện vật
được nhúng vào trang chi tiết nếu có asset phù hợp. - Có phương án
fallback khi thiết bị hoặc kết nối không hỗ trợ.

## 2.4. Chủ đề nội dung Seas

Các nhóm nội dung gợi ý: - Lịch sử hàng hải và kỹ thuật đóng tàu. -
Thương mại, giao thương và tuyến hàng hải. - Nghề cá, ngư cụ và đời sống
cư dân ven biển. - Văn hóa, tín ngưỡng, lễ hội và tri thức bản địa vùng
biển. - Khảo cổ học dưới nước, tàu đắm và cổ vật. - Bản đồ, hải đồ, nhật
ký, ảnh và tư liệu lịch sử. - Địa lý biển, hệ sinh thái và môi trường
biển. - Di sản biển, đảo và các câu chuyện lịch sử có tư liệu chứng
minh.

**Yêu cầu biên tập:** Với nội dung có tính lịch sử, chủ quyền, pháp lý
hoặc có nhiều cách diễn giải, hệ thống phải cho phép ghi nguồn, tác
giả/đơn vị phát hành, niên đại, bối cảnh, ghi chú biên tập và trạng thái
thẩm định. Không trình bày nhận định chưa được xác minh như một sự thật
đã được kết luận.

---

# 3. Các bên liên quan và nhóm người dùng

## 3.1. Stakeholders

---

Nhóm Vai trò / nhu cầu

---

Khách tham quan Khám phá bảo tàng, xem hiện vật,
tham quan tour và nghe thuyết minh

Người học/nghiên cứu Tra cứu metadata, nguồn tư liệu và
nội dung chuyên đề

Bảo tàng/đơn vị lưu trữ Số hóa và giới thiệu bộ sưu tập

Content Editor Tạo và cập nhật nội dung

Museum Admin Quản lý nội dung, thành viên và
quyền trong bảo tàng

Platform Admin Quản trị toàn nền tảng, bảo tàng và
tài khoản

Curator/Reviewer Kiểm tra tính chính xác và duyệt
nội dung

Đội vận hành kỹ thuật Triển khai, giám sát, sao lưu và xử
lý sự cố

---

## 3.2. Actor và quyền

### Visitor

- Truy cập nội dung đã xuất bản.
- Duyệt và tìm kiếm bảo tàng, bộ sưu tập, hiện vật, triển lãm.
- Xem ảnh, video, 3D, panorama và phát audio.
- Không được truy cập nội dung nháp hoặc chức năng quản trị.

### Registered User

Bao gồm quyền Visitor và: - Cập nhật hồ sơ cơ bản. - Lưu/bỏ lưu hiện vật
yêu thích. - Xem danh sách yêu thích.

### Content Editor

- Tạo và chỉnh sửa nội dung thuộc bảo tàng được phân công.
- Tải media.
- Lưu nháp và gửi nội dung để duyệt.
- Không tự ý cấp quyền thành viên hoặc quản trị nền tảng.

### Reviewer/Curator

- Xem nội dung chờ duyệt.
- Duyệt hoặc yêu cầu chỉnh sửa.
- Ghi chú lý do từ chối.
- Không mặc nhiên có quyền quản trị thành viên.

### Museum Admin

- Quản lý nội dung thuộc bảo tàng.
- Quản lý thành viên và vai trò trong bảo tàng.
- Xuất bản nội dung nếu được cấu hình quyền.
- Xem thống kê cơ bản của bảo tàng.

### Platform Admin

- Quản lý toàn hệ thống.
- Tạo/khóa bảo tàng.
- Quản lý tài khoản và vai trò cấp nền tảng.
- Xử lý nội dung vi phạm hoặc sự cố.
- Truy cập nhật ký quản trị theo chính sách.

## 3.3. Ma trận quyền tổng quát

---

Chức năng Visitor User Editor Reviewer Museum Platform
Admin Admin

---

Xem nội ✓ ✓ ✓ ✓ ✓ ✓
dung  
 public

Tìm kiếm ✓ ✓ ✓ ✓ ✓ ✓

Yêu thích ✓ ✓ ✓ ✓ ✓

Tạo/sửa ✓ Theo quyền ✓ ✓
nội dung

Gửi duyệt ✓ ✓ ✓

Duyệt nội ✓ ✓ ✓
dung

Quản lý ✓ ✓
thành  
 viên  
 museum

Quản lý Museum Tất cả
museum được cấp

Quản trị ✓
nền tảng

---

Quyền thực tế cần được kiểm tra ở backend theo cả vai trò và
`museum_id`, không chỉ ẩn nút trên giao diện.

---

# 4. Bối cảnh, giả định và ràng buộc

## 4.1. Giả định

- MVP triển khai dưới dạng web application.
- Một nền tảng phục vụ nhiều bảo tàng.
- Mỗi bảo tàng có dữ liệu nội dung và nhóm quản trị riêng.
- Dữ liệu có thể được nhập thủ công bởi nhân sự bảo tàng.
- Ảnh, video, audio và file 3D được lưu ở object storage; database lưu
  metadata và URL/key.
- TTS được gọi qua một provider bên ngoài hoặc một dịch vụ TTS có thể
  thay thế.
- Một số hiện vật có thể chỉ có ảnh, không bắt buộc phải có mô hình
  3D.
- Panorama 360° cần được chuẩn bị trước và tải lên; hệ thống MVP không
  tự dựng panorama từ ảnh thường.
- Người dùng có thể truy cập nội dung public mà không cần tạo tài
  khoản.

## 4.2. Ràng buộc

- Phụ thuộc vào chất lượng dữ liệu số hóa do bảo tàng cung cấp.
- Chi phí lưu trữ và truyền tải media có thể cao khi số lượng ảnh
  360°, video và mô hình 3D tăng.
- TTS phụ thuộc vào giới hạn, chất lượng giọng đọc, ngôn ngữ và chi
  phí của provider.
- Hiệu năng tour ảo phụ thuộc vào kích thước ảnh panorama và tốc độ
  mạng.
- Quyền sử dụng hình ảnh, tư liệu và mô hình hiện vật phải được xác
  nhận trước khi xuất bản.

## 4.3. Công nghệ đề xuất

Đây là baseline kỹ thuật đề xuất, có thể điều chỉnh trong giai đoạn
Technical Design:

---

Thành phần Công nghệ đề xuất Lý do

---

Frontend Next.js + TypeScript SEO, responsive, hệ
sinh thái React

Backend NestJS + TypeScript Modular architecture,
validation, guards

Database PostgreSQL Quan hệ dữ liệu và truy
vấn ổn định

ORM TypeORM Entity, migration và
tích hợp NestJS

Cache/Queue Redis (tùy nhu cầu MVP) Cache, rate limit, xử
lý tác vụ nền

Object Storage S3-compatible storage Lưu media dung lượng
lớn

CDN CDN tương thích storage Phân phối media

TTS Provider adapter Có thể thay provider mà
không đổi domain logic

3D WebGL viewer hỗ trợ Hiển thị mô hình 3D
glTF/GLB trên trình duyệt

360° Panorama viewer web Điều hướng không gian
ảo

API REST JSON `/api/v1` Đơn giản cho MVP

Authentication JWT access + refresh Xác thực web/API
token

---

**Kiến trúc:** Modular Monolith cho MVP. Chưa cần tách microservices.
Các module được tách theo domain để có thể tách dịch vụ khi có nhu cầu
thực tế.

---

# 5. Yêu cầu chức năng

Mức ưu tiên: - **MUST:** Bắt buộc để MVP được nghiệm thu. - **SHOULD:**
Nên có, có thể đưa vào MVP nếu đủ nguồn lực. - **COULD:** Có thể cân
nhắc sau MVP.

## 5.1. Tài khoản và xác thực

---

ID Yêu cầu Ưu tiên

---

FR-AUTH-01 Người dùng có thể đăng MUST
ký bằng email và mật  
 khẩu

FR-AUTH-02 Người dùng có thể đăng MUST
nhập và đăng xuất

FR-AUTH-03 Hệ thống cấp access MUST
token và cơ chế refresh
token an toàn

FR-AUTH-04 Người dùng có thể SHOULD
xem/cập nhật hồ sơ cơ  
 bản

FR-AUTH-05 Hệ thống hỗ trợ khóa MUST
tài khoản

FR-AUTH-06 API quản trị yêu cầu MUST
xác thực và kiểm tra  
 quyền

---

## 5.2. Multi-museum

---

ID Yêu cầu Ưu tiên

---

FR-MUS-01 Platform Admin có thể MUST
tạo, cập nhật, kích  
 hoạt hoặc tạm khóa  
 museum

FR-MUS-02 Mỗi museum có tên, MUST
slug, mô tả, logo, ảnh  
 bìa và thông tin liên  
 hệ

FR-MUS-03 Người dùng có thể xem MUST
danh sách museum public

FR-MUS-04 Người dùng có thể xem MUST
trang chi tiết museum

FR-MUS-05 Museum Admin có thể MUST
quản lý thành viên  
 trong museum

FR-MUS-06 Thành viên chỉ thao tác MUST
dữ liệu trong museum  
 được phân công

FR-MUS-07 Nền tảng có thể hiển MUST
thị nội dung từ nhiều  
 museum trong kết quả  
 tìm kiếm chung

---

## 5.3. Bộ sưu tập và hiện vật

---

ID Yêu cầu Ưu tiên

---

FR-COL-01 Editor có thể tạo, sửa, MUST
lưu nháp và lưu trữ  
 collection

FR-COL-02 Collection thuộc về một MUST
museum

FR-ART-01 Editor có thể tạo và MUST
cập nhật artifact

FR-ART-02 Artifact có tên, mô tả, MUST
mã định danh, niên đại,
chất liệu, kích thước  
 và nguồn

FR-ART-03 Artifact có thể gắn một MUST
hoặc nhiều media asset

FR-ART-04 Artifact có thể thuộc SHOULD
một hoặc nhiều  
 collection nếu nghiệp  
 vụ cho phép

FR-ART-05 Artifact có trạng thái MUST
draft, pending,  
 published, archived

FR-ART-06 Người dùng public chỉ MUST
xem artifact đã  
 published

FR-ART-07 Artifact hỗ trợ thông MUST
tin xuất xứ/provenance  
 và nguồn tham khảo

FR-ART-08 Có thể đánh dấu nội SHOULD
dung là cần thẩm định  
 hoặc có cảnh báo biên  
 tập

---

## 5.4. Triển lãm

---

ID Yêu cầu Ưu tiên

---

FR-EXH-01 Editor có thể tạo và MUST
quản lý exhibition

FR-EXH-02 Exhibition có tiêu đề, MUST
mô tả, ảnh bìa, thời  
 gian và trạng thái

FR-EXH-03 Exhibition có thể liên MUST
kết nhiều artifact

FR-EXH-04 Exhibition có thể sắp MUST
xếp thứ tự trưng bày  
 artifact

FR-EXH-05 Người dùng public chỉ MUST
xem exhibition đã  
 published

---

## 5.5. Media

---

ID Yêu cầu Ưu tiên

---

FR-MED-01 Người có quyền có thể MUST
tải ảnh, video, audio,  
 panorama và file 3D

FR-MED-02 Hệ thống lưu metadata MUST
media: loại, MIME type,
kích thước, dung lượng,
key và trạng thái

FR-MED-03 Hệ thống xác thực loại MUST
file và giới hạn dung  
 lượng

FR-MED-04 Hệ thống hỗ trợ ảnh SHOULD
thumbnail/preview

FR-MED-05 Media có thể được liên MUST
kết tới artifact,  
 exhibition hoặc tour  
 scene

FR-MED-06 Media chưa được sử dụng SHOULD
có thể được quản trị  
 viên xóa theo chính  
 sách

---

## 5.6. Virtual Tour

---

ID Yêu cầu Ưu tiên

---

FR-TOUR-01 Editor có thể tạo tour MUST
thuộc một museum

FR-TOUR-02 Tour có nhiều scene MUST

FR-TOUR-03 Scene có thể sử dụng MUST
panorama 360°

FR-TOUR-04 Scene có thể có nhiều MUST
hotspot

FR-TOUR-05 Hotspot có thể chuyển đến MUST
scene khác

FR-TOUR-06 Hotspot có thể mở thông MUST
tin artifact

FR-TOUR-07 Tour có trạng thái MUST
draft/published/archived

FR-TOUR-08 Người dùng có thể điều SHOULD
hướng tour bằng chuột, cảm
ứng hoặc bàn phím ở mức hỗ
trợ

FR-TOUR-09 Khi panorama không tải MUST
được, hiển thị thông báo  
 và nội dung thay thế

---

## 5.7. 3D Viewer

---

ID Yêu cầu Ưu tiên

---

FR-3D-01 Artifact có thể liên SHOULD
kết file 3D GLB/glTF

FR-3D-02 Người dùng có thể xoay SHOULD
và phóng to/thu nhỏ mô  
 hình

FR-3D-03 Có ảnh gallery thay thế MUST
khi không hỗ trợ 3D

FR-3D-04 Backend kiểm tra file MUST
3D thuộc museum hợp lệ  
 và đã được phép public

---

## 5.8. Audio Guide TTS

---

ID Yêu cầu Ưu tiên

---

FR-TTS-01 Artifact/scene có MUST
trường nội dung  
 narration dạng text

FR-TTS-02 Hệ thống có thể yêu cầu MUST
provider tạo audio từ  
 text

FR-TTS-03 Narration lưu ngôn ngữ, MUST
voice, tốc độ, provider
và trạng thái

FR-TTS-04 Audio đã tạo được lưu MUST
vào media storage và  
 tái sử dụng

FR-TTS-05 Khi text hoặc cấu hình MUST
voice thay đổi, audio  
 cũ phải được đánh dấu  
 stale hoặc tạo phiên  
 bản mới

FR-TTS-06 Người dùng có thể phát, MUST
tạm dừng và điều chỉnh  
 âm lượng

FR-TTS-07 Transcript luôn hiển MUST
thị hoặc có thể mở để  
 người dùng đọc

FR-TTS-08 Hệ thống xử lý lỗi MUST
provider và cho phép  
 retry

FR-TTS-09 Hỗ trợ nhiều ngôn ngữ SHOULD
nếu provider đáp ứng

---

## 5.9. Tìm kiếm và khám phá

---

ID Yêu cầu Ưu tiên

---

FR-SRCH-01 Người dùng tìm kiếm MUST
museum, collection,  
 exhibition và artifact

FR-SRCH-02 Tìm kiếm hỗ trợ phân MUST
trang

FR-SRCH-03 Có thể lọc theo museum, SHOULD
loại nội dung, category
và thời kỳ

FR-SRCH-04 Chỉ nội dung public MUST
được trả về cho người  
 dùng chưa đăng nhập

FR-SRCH-05 Kết quả có thể sắp xếp SHOULD
theo độ liên quan hoặc  
 thời gian cập nhật

---

## 5.10. Yêu thích

---

ID Yêu cầu Ưu tiên

---

FR-FAV-01 Người dùng đăng nhập có SHOULD
thể thêm artifact vào  
 yêu thích

FR-FAV-02 Người dùng có thể bỏ SHOULD
yêu thích

FR-FAV-03 Người dùng có thể xem SHOULD
danh sách yêu thích

FR-FAV-04 Mỗi user chỉ có một MUST nếu bật tính năng
favorite cho một  
 artifact

---

## 5.11. Quy trình biên tập và xuất bản

---

ID Yêu cầu Ưu tiên

---

FR-WF-01 Nội dung mới mặc định ở MUST
trạng thái draft

FR-WF-02 Editor có thể gửi nội MUST
dung để duyệt

FR-WF-03 Reviewer/Admin có thể MUST
duyệt hoặc yêu cầu  
 chỉnh sửa

FR-WF-04 Nội dung bị yêu cầu MUST
chỉnh sửa phải có ghi  
 chú lý do

FR-WF-05 Chỉ người có quyền mới MUST
được xuất bản

FR-WF-06 Mọi thay đổi trạng thái MUST
quan trọng phải được  
 ghi audit log

---

## 5.12. Thống kê cơ bản

---

ID Yêu cầu Ưu tiên

---

FR-ANA-01 Ghi nhận lượt xem SHOULD
artifact và exhibition  
 ở mức cơ bản

FR-ANA-02 Ghi nhận lượt mở tour SHOULD
và phát audio

FR-ANA-03 Museum Admin xem thống COULD
kê nội dung thuộc  
 museum của mình

---

---

# 6. Yêu cầu phi chức năng

## 6.1. Hiệu năng

- API thông thường có mục tiêu p95 dưới 500 ms trong điều kiện tải mục
  tiêu, không tính thời gian xử lý tác vụ TTS và truyền tải media.
- Trang danh sách và trang nội dung cần tối ưu ảnh, phân trang và
  cache.
- Ảnh lớn, panorama, video, audio và mô hình 3D phải được phân phối
  qua object storage/CDN thay vì truyền qua API backend.
- Nội dung chính cần có thể hiển thị trước khi các thành phần 3D hoặc
  panorama tải xong.
- Mục tiêu LCP dưới 3 giây trên kết nối băng rộng phổ thông là mục
  tiêu tối ưu, không phải cam kết cho mọi thiết bị/mạng.

## 6.2. Khả năng mở rộng

- Mỗi bảng thuộc dữ liệu museum cần có `museum_id` hoặc quan hệ xác
  định được museum sở hữu.
- Truy vấn quản trị phải lọc theo museum scope.
- Thiết kế module không phụ thuộc một provider TTS cụ thể.
- Có thể tăng dung lượng object storage và CDN mà không cần thay đổi
  cấu trúc domain.

## 6.3. Bảo mật

- Mật khẩu phải được hash bằng thuật toán phù hợp như Argon2 hoặc
  bcrypt.
- JWT access token có thời hạn ngắn; refresh token cần có cơ chế xoay
  vòng/thu hồi.
- Kiểm tra quyền ở backend cho từng thao tác.
- Không tin tưởng `museum_id` do client gửi nếu chưa kiểm tra
  membership.
- Upload dùng signed URL hoặc endpoint upload có xác thực.
- Kiểm tra MIME type, phần mở rộng, kích thước và nội dung file ở mức
  phù hợp.
- Áp dụng rate limit cho login, đăng ký, tìm kiếm và tạo TTS.
- Validate DTO và sanitize nội dung rich text để hạn chế XSS.
- Ghi audit log cho các thao tác quản trị quan trọng.
- Không ghi access token, refresh token, mật khẩu hoặc secret vào log.

## 6.4. Tính sẵn sàng và khôi phục

- Có quy trình backup PostgreSQL định kỳ.
- Có chính sách lưu trữ và khôi phục media.
- Có health check cho backend, database và queue/provider nếu có.
- Có logging tập trung và cảnh báo lỗi.
- Mục tiêu availability cụ thể cần được xác định theo môi trường triển
  khai; MVP không nên công bố SLA khi chưa có vận hành đo lường.

## 6.5. Khả năng sử dụng và tiếp cận

- Responsive trên desktop, tablet và mobile.
- Có thể điều hướng các chức năng chính bằng bàn phím.
- Có nhãn và mô tả thay thế phù hợp cho ảnh quan trọng.
- Không truyền tải thông tin chỉ bằng màu sắc.
- Audio luôn có transcript.
- Có nút dừng/tạm dừng audio rõ ràng.
- Mục tiêu thiết kế hướng tới WCAG 2.1 AA; cần kiểm thử thực tế trước
  khi tuyên bố tuân thủ.

## 6.6. SEO và localization

- Trang museum, exhibition và artifact public có URL thân thiện.
- Có title, description, Open Graph và sitemap cho nội dung public.
- Tiếng Việt là ngôn ngữ nội dung chính của MVP.
- Có thể thiết kế trường locale để hỗ trợ tiếng Anh về sau; chỉ bật
  nội dung đa ngôn ngữ khi có bản dịch được biên tập.
- Không tự động dịch nội dung lịch sử nhạy cảm mà không có bước rà
  soát.

---

# 7. Use Case Specification

## 7.1. Danh sách Use Case

ID Use Case Actor chính Mức

---

UC-01 Khám phá danh sách bảo tàng Visitor MUST
UC-02 Tìm kiếm hiện vật Visitor MUST
UC-03 Xem chi tiết hiện vật Visitor MUST
UC-04 Phát audio guide Visitor MUST
UC-05 Tham quan tour ảo Visitor MUST
UC-06 Xem mô hình 3D Visitor SHOULD
UC-07 Đăng ký/đăng nhập Visitor MUST
UC-08 Lưu hiện vật yêu thích Registered User SHOULD
UC-09 Tạo/cập nhật hiện vật Content Editor MUST
UC-10 Tạo triển lãm Content Editor MUST
UC-11 Tạo tour và hotspot Content Editor MUST
UC-12 Gửi nội dung duyệt Content Editor MUST
UC-13 Duyệt nội dung Reviewer/Museum Admin MUST
UC-14 Quản lý thành viên bảo tàng Museum Admin MUST
UC-15 Quản lý bảo tàng Platform Admin MUST
UC-16 Tạo narration TTS Editor/Backend Job MUST

## 7.2. UC-01 -- Khám phá danh sách bảo tàng

**Mục tiêu:** Người dùng xem các bảo tàng đang hoạt động và có nội dung
công khai.

**Tiền điều kiện:** Hệ thống hoạt động.

**Luồng chính:** 1. Người dùng mở trang chủ hoặc trang danh sách bảo
tàng. 2. Frontend gọi API danh sách museum public. 3. Backend chỉ trả về
museum đang active và public. 4. Frontend hiển thị tên, ảnh bìa, mô tả
ngắn và số lượng nội dung (nếu có). 5. Người dùng chọn một museum. 6. Hệ
thống mở trang chi tiết museum.

**Luồng ngoại lệ:** - Không có dữ liệu: hiển thị empty state. - API lỗi:
hiển thị thông báo và nút thử lại.

**Hậu điều kiện:** Không thay đổi dữ liệu.

## 7.3. UC-02 -- Tìm kiếm hiện vật

**Mục tiêu:** Tìm artifact theo từ khóa và bộ lọc.

**Tiền điều kiện:** Có artifact published.

**Luồng chính:** 1. Người dùng nhập từ khóa. 2. Người dùng có thể chọn
museum/category/thời kỳ. 3. Frontend gửi truy vấn có phân trang. 4.
Backend chỉ tìm trong artifact được phép public. 5. Hệ thống trả danh
sách kết quả. 6. Người dùng chọn một kết quả để xem chi tiết.

**Ngoại lệ:** Từ khóa rỗng thì hiển thị nội dung khám phá mặc định hoặc
yêu cầu nhập từ khóa; không trả nội dung nháp.

## 7.4. UC-03 -- Xem chi tiết hiện vật

**Mục tiêu:** Xem thông tin và media của hiện vật.

**Luồng chính:** 1. Người dùng mở trang artifact. 2. Backend kiểm tra
artifact tồn tại và đã published. 3. Backend trả metadata, mô tả, media,
collection và narration public. 4. Frontend hiển thị thông tin. 5. Nếu
có mô hình 3D, hiển thị viewer. 6. Nếu không có hoặc viewer lỗi, hiển
thị gallery ảnh. 7. Người dùng có thể mở nguồn tham khảo.

**Ngoại lệ:** Artifact không public hoặc không tồn tại thì trả 404 để
tránh lộ nội dung riêng tư.

## 7.5. UC-04 -- Phát audio guide

**Tiền điều kiện:** Có narration đã tạo audio và trạng thái ready.

**Luồng chính:** 1. Người dùng nhấn nút phát. 2. Frontend lấy URL audio
hợp lệ. 3. Trình duyệt phát audio. 4. Người dùng có thể tạm dừng, tiếp
tục hoặc điều chỉnh âm lượng. 5. Transcript được hiển thị để người dùng
theo dõi.

**Ngoại lệ:** - Audio chưa sẵn sàng: hiển thị transcript và thông báo. -
Audio lỗi: cho phép thử lại hoặc tiếp tục đọc transcript. - Trình duyệt
không hỗ trợ: thông báo và giữ nội dung text.

## 7.6. UC-05 -- Tham quan tour ảo

**Tiền điều kiện:** Có tour published và ít nhất một scene hợp lệ.

**Luồng chính:** 1. Người dùng mở tour. 2. Frontend tải scene mặc định. 3. Panorama viewer hiển thị ảnh 360°. 4. Người dùng xoay góc nhìn. 5.
Người dùng chọn hotspot. 6. Nếu hotspot là scene link, hệ thống chuyển
scene. 7. Nếu hotspot là artifact link, hệ thống mở thông tin artifact. 8. Người dùng có thể quay lại scene trước hoặc danh sách scene.

**Ngoại lệ:** Panorama không tải được thì hiển thị thông báo, ảnh
preview hoặc danh sách nội dung thay thế.

## 7.7. UC-09 -- Tạo/cập nhật hiện vật

**Actor:** Content Editor.

**Tiền điều kiện:** Đã đăng nhập và là thành viên có quyền edit trong
museum.

**Luồng chính:** 1. Editor chọn museum đang quản lý. 2. Editor mở màn
hình tạo artifact. 3. Nhập metadata, mô tả, niên đại, chất liệu và nguồn
tham khảo. 4. Chọn collection và media. 5. Lưu nháp. 6. Backend validate
dữ liệu và kiểm tra museum scope. 7. Hệ thống lưu artifact ở trạng thái
draft. 8. Editor có thể tiếp tục chỉnh sửa hoặc gửi duyệt.

**Ngoại lệ:** Thiếu trường bắt buộc, media không hợp lệ hoặc user không
có quyền thì từ chối thao tác.

## 7.8. UC-12/UC-13 -- Gửi duyệt và duyệt nội dung

**Luồng chính:** 1. Editor hoàn tất nội dung. 2. Editor chọn "Gửi
duyệt". 3. Backend chuyển trạng thái draft sang pending. 4. Reviewer xem
nội dung và nguồn tham khảo. 5. Reviewer chọn approve hoặc request
changes. 6. Nếu approve, nội dung được phép publish theo chính sách. 7.
Nếu request changes, nội dung quay về trạng thái cần chỉnh sửa và có ghi
chú. 8. Hệ thống ghi audit log.

**Quy tắc:** Không cho phép publish nội dung thiếu trường bắt buộc hoặc
thiếu nguồn tham khảo bắt buộc theo loại nội dung.

---

# 8. Business Flow

## 8.1. Luồng khám phá nội dung

```mermaid
flowchart TD
    A[Người dùng truy cập nền tảng] --> B[Xem danh sách bảo tàng]
    B --> C[Chọn bảo tàng hoặc tìm kiếm]
    C --> D[Xem collection / exhibition / artifact]
    D --> E{Chọn loại trải nghiệm}
    E --> F[Xem nội dung 2D và gallery]
    E --> G[Tham quan panorama 360]
    E --> H[Xem mô hình 3D nếu có]
    F --> I[Đọc transcript hoặc phát TTS]
    G --> I
    H --> I
    I --> J[Tiếp tục khám phá nội dung liên quan]
```

## 8.2. Luồng tạo và xuất bản nội dung

```mermaid
flowchart TD
    A[Editor đăng nhập] --> B[Chọn museum]
    B --> C[Tạo hoặc cập nhật nội dung]
    C --> D[Tải media và nhập nguồn]
    D --> E[Lưu nháp]
    E --> F[Kiểm tra dữ liệu]
    F --> G{Đủ điều kiện gửi duyệt?}
    G -- Không --> C
    G -- Có --> H[Gửi duyệt]
    H --> I[Reviewer kiểm tra]
    I --> J{Kết quả}
    J -- Yêu cầu sửa --> K[Ghi chú chỉnh sửa]
    K --> C
    J -- Duyệt --> L[Cho phép xuất bản]
    L --> M[Publish]
    M --> N[Nội dung xuất hiện trên cổng public]
    N --> O[Ghi audit log]
```

## 8.3. Luồng TTS

```mermaid
flowchart TD
    A[Editor nhập narration text] --> B[Lưu narration]
    B --> C[Tính text/config hash]
    C --> D{Đã có audio cùng hash?}
    D -- Có --> E[Tái sử dụng audio]
    D -- Không --> F[Tạo TTS job]
    F --> G[Gọi TTS provider]
    G --> H{Provider thành công?}
    H -- Không --> I[Đánh dấu failed và lưu lỗi]
    I --> J[Cho phép retry]
    H -- Có --> K[Lưu audio vào object storage]
    K --> L[Cập nhật narration ready]
    L --> M[Public audio URL theo chính sách]
    E --> M
```

## 8.4. Luồng tạo tour

```mermaid
flowchart TD
    A[Editor tạo tour] --> B[Tạo scene]
    B --> C[Gắn panorama]
    C --> D[Tạo hotspot]
    D --> E{Loại hotspot}
    E --> F[Chuyển scene]
    E --> G[Mở artifact]
    F --> H[Kiểm tra liên kết]
    G --> H
    H --> I{Dữ liệu hợp lệ?}
    I -- Không --> B
    I -- Có --> J[Lưu nháp]
    J --> K[Gửi duyệt]
    K --> L[Publish tour]
```

## 8.5. Luồng quản lý thành viên

1.  Museum Admin mở trang quản lý thành viên.
2.  Chọn người dùng đã có tài khoản hoặc gửi lời mời theo cơ chế được
    triển khai.
3.  Gán vai trò Editor, Reviewer hoặc Admin trong phạm vi museum.
4.  Backend kiểm tra người thực hiện có quyền quản lý membership.
5.  Lưu membership và ghi audit log.
6.  Từ thời điểm đó, backend áp dụng quyền theo membership khi xử lý
    request.

---

# 9. Kiến trúc giải pháp đề xuất

## 9.1. Kiến trúc tổng thể

```mermaid
flowchart TB
    U[Visitor / Registered User] --> WEB[Next.js Web App]
    M[Museum Staff / Platform Admin] --> WEB
    WEB --> API[NestJS REST API]
    API --> AUTH[Auth & RBAC Module]
    API --> CONTENT[Content Module]
    API --> TOUR[Virtual Tour Module]
    API --> TTS[TTS Module]
    API --> SEARCH[Search Module]
    API --> MEDIA[Media Module]
    AUTH --> DB[(PostgreSQL)]
    CONTENT --> DB
    TOUR --> DB
    TTS --> DB
    SEARCH --> DB
    MEDIA --> DB
    API --> OBJ[(S3-compatible Object Storage)]
    TTS --> PROVIDER[External TTS Provider]
    WEB --> CDN[CDN / Media Delivery]
    CDN --> OBJ
    API -. optional queue .-> REDIS[(Redis)]
```

## 9.2. Backend modules

Module Trách nhiệm

---

AuthModule Đăng ký, đăng nhập, refresh token, profile
UsersModule Quản lý người dùng
MuseumsModule Museum và membership
CollectionsModule Bộ sưu tập
ArtifactsModule Hiện vật và metadata
ExhibitionsModule Triển lãm và thứ tự trưng bày
MediaModule Upload, metadata, signed URL
VirtualToursModule Tour, scene, hotspot
NarrationsModule Nội dung narration và phiên bản
TtsModule Adapter provider, tạo audio, retry
SearchModule Tìm kiếm public
FavoritesModule Yêu thích
WorkflowModule Trạng thái biên tập, duyệt và publish
AuditModule Nhật ký quản trị
AnalyticsModule Thống kê cơ bản

## 9.3. Nguyên tắc multi-museum

MVP đề xuất **shared database, shared schema**: - Một PostgreSQL
database. - Các bảng nghiệp vụ dùng chung. - Mỗi dữ liệu thuộc bảo tàng
có `museum_id` hoặc liên kết tới entity có `museum_id`. - Membership
liên kết user với museum và role. - Tất cả truy vấn quản trị phải áp
dụng museum scope. - Platform Admin có quyền cấp nền tảng; Museum Admin
chỉ có quyền trong museum được phân công.

Không nên chỉ dựa vào frontend để cách ly dữ liệu. Kiểm tra quyền phải
thực hiện tại backend/service layer và có test xác minh truy cập chéo
museum.

## 9.4. Xử lý tác vụ nền

TTS và xử lý thumbnail có thể chạy đồng bộ ở quy mô thử nghiệm, nhưng
nên thiết kế theo job interface để chuyển sang queue khi cần: - API tạo
yêu cầu và trả `job_id`. - Worker gọi provider. - Cập nhật trạng thái
`queued`, `processing`, `ready`, `failed`. - Retry có giới hạn và
backoff. - Có thể dùng Redis/BullMQ khi bắt đầu cần xử lý nền thực sự.

---

# 10. Thiết kế dữ liệu và ERD

## 10.1. Nguyên tắc dữ liệu

- Dùng UUID làm primary key cho các entity chính.
- Dùng `created_at`, `updated_at` cho các bảng nghiệp vụ.
- Dữ liệu nội dung có `status`.
- Dữ liệu thuộc museum phải được giới hạn theo `museum_id`.
- File media không lưu binary trực tiếp trong PostgreSQL; chỉ lưu
  metadata và storage key.
- Các trường metadata linh hoạt có thể dùng JSONB, nhưng không thay
  thế các cột quan hệ quan trọng.
- Dùng soft delete/archive khi cần bảo toàn lịch sử và liên kết.

## 10.2. ERD tổng quan

```mermaid
erDiagram
    USERS ||--o{ MUSEUM_MEMBERSHIPS : has
    MUSEUMS ||--o{ MUSEUM_MEMBERSHIPS : contains
    MUSEUMS ||--o{ COLLECTIONS : owns
    MUSEUMS ||--o{ ARTIFACTS : owns
    MUSEUMS ||--o{ EXHIBITIONS : owns
    MUSEUMS ||--o{ VIRTUAL_TOURS : owns
    COLLECTIONS }o--o{ ARTIFACTS : groups
    EXHIBITIONS ||--o{ EXHIBITION_ARTIFACTS : contains
    ARTIFACTS ||--o{ EXHIBITION_ARTIFACTS : displayed
    ARTIFACTS ||--o{ ARTIFACT_MEDIA : has
    MEDIA_ASSETS ||--o{ ARTIFACT_MEDIA : attached
    VIRTUAL_TOURS ||--o{ TOUR_SCENES : contains
    TOUR_SCENES ||--o{ TOUR_HOTSPOTS : has
    MEDIA_ASSETS ||--o{ TOUR_SCENES : panorama
    ARTIFACTS ||--o{ NARRATIONS : narrated
    TOUR_SCENES ||--o{ NARRATIONS : narrated
    MEDIA_ASSETS ||--o{ NARRATIONS : audio
    USERS ||--o{ FAVORITES : saves
    ARTIFACTS ||--o{ FAVORITES : saved
    ARTIFACTS ||--o{ CONTENT_SOURCES : cites
    USERS ||--o{ AUDIT_LOGS : performs
```

## 10.3. Bảng và trường dữ liệu

### `users`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
email VARCHAR(255) UNIQUE, NOT NULL
password_hash TEXT NOT NULL
display_name VARCHAR(150) NOT NULL
avatar_media_id UUID FK media_assets, nullable
status VARCHAR(30) active, suspended, pending
email_verified_at TIMESTAMPTZ nullable
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

### `museums`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
name VARCHAR(200) NOT NULL
slug VARCHAR(220) UNIQUE, NOT NULL
description TEXT nullable
logo_media_id UUID FK media_assets, nullable
cover_media_id UUID FK media_assets, nullable
address TEXT nullable
contact_email VARCHAR(255) nullable
website_url TEXT nullable
status VARCHAR(30) draft, active, suspended
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

### `museum_memberships`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
museum_id UUID FK museums
user_id UUID FK users
role VARCHAR(30) museum_admin, editor, reviewer
status VARCHAR(30) invited, active, revoked
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

Unique: `(museum_id, user_id)`.

### `collections`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
museum_id UUID FK museums, NOT NULL
title VARCHAR(220) NOT NULL
slug VARCHAR(240) NOT NULL
description TEXT nullable
cover_media_id UUID FK media_assets, nullable
status VARCHAR(30) draft, pending, published, archived
published_at TIMESTAMPTZ nullable
created_by UUID FK users
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

Unique: `(museum_id, slug)`.

### `artifacts`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
museum_id UUID FK museums, NOT NULL
accession_number VARCHAR(100) mã kiểm kê, nullable
title VARCHAR(250) NOT NULL
slug VARCHAR(270) NOT NULL
summary VARCHAR(500) nullable
description TEXT NOT NULL
historical_period VARCHAR(150) nullable
date_display VARCHAR(150) niên đại hiển thị
material VARCHAR(250) nullable
dimensions VARCHAR(250) nullable
origin_location VARCHAR(250) nullable
provenance TEXT nullable
category VARCHAR(120) nullable
status VARCHAR(30) draft, pending, published, archived
review_note TEXT nullable
published_at TIMESTAMPTZ nullable
created_by UUID FK users
updated_by UUID FK users
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

Unique đề xuất: `(museum_id, slug)`. Nếu `accession_number` có giá trị,
cân nhắc unique `(museum_id, accession_number)`.

### `collection_artifacts`

Bảng liên kết nhiều-nhiều giữa collection và artifact.

Trường Kiểu gợi ý Ràng buộc

---

collection_id UUID FK collections
artifact_id UUID FK artifacts
display_order INT NOT NULL, default 0
created_at TIMESTAMPTZ NOT NULL

PK: `(collection_id, artifact_id)`.

### `exhibitions`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
museum_id UUID FK museums
title VARCHAR(250) NOT NULL
slug VARCHAR(270) NOT NULL
description TEXT nullable
cover_media_id UUID FK media_assets
starts_at TIMESTAMPTZ nullable
ends_at TIMESTAMPTZ nullable
status VARCHAR(30) draft, pending, published, archived
published_at TIMESTAMPTZ nullable
created_by UUID FK users
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

Unique: `(museum_id, slug)`.

### `exhibition_artifacts`

Trường Kiểu gợi ý Ràng buộc

---

exhibition_id UUID FK exhibitions
artifact_id UUID FK artifacts
display_order INT NOT NULL
section_title VARCHAR(200) nullable
curator_note TEXT nullable

PK: `(exhibition_id, artifact_id)`.

### `media_assets`

---

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK

museum_id UUID FK museums, nullable
cho media cấp nền tảng

uploaded_by UUID FK users

original_name VARCHAR(255) NOT NULL

storage_key TEXT NOT NULL

public_url TEXT nullable; ưu tiên URL
có kiểm soát

mime_type VARCHAR(150) NOT NULL

media_type VARCHAR(30) image, video, audio,
panorama, model3d,
document

file_size BIGINT NOT NULL

width INT nullable

height INT nullable

duration_seconds NUMERIC(10,2) nullable

status VARCHAR(30) uploading, ready,
failed, archived

metadata JSONB nullable

created_at TIMESTAMPTZ NOT NULL

---

### `artifact_media`

Trường Kiểu gợi ý Ràng buộc

---

artifact_id UUID FK artifacts
media_asset_id UUID FK media_assets
role VARCHAR(30) cover, gallery, model3d, document, video
display_order INT default 0
alt_text TEXT nullable

PK đề xuất: `(artifact_id, media_asset_id)`.

### `virtual_tours`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
museum_id UUID FK museums
title VARCHAR(250) NOT NULL
slug VARCHAR(270) NOT NULL
description TEXT nullable
cover_media_id UUID FK media_assets
status VARCHAR(30) draft, pending, published, archived
published_at TIMESTAMPTZ nullable
created_by UUID FK users
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

Unique: `(museum_id, slug)`.

### `tour_scenes`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
tour_id UUID FK virtual_tours
title VARCHAR(200) NOT NULL
description TEXT nullable
panorama_media_id UUID FK media_assets
thumbnail_media_id UUID FK media_assets
initial_yaw NUMERIC(8,3) default 0
initial_pitch NUMERIC(8,3) default 0
display_order INT NOT NULL
is_start_scene BOOLEAN default false
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

### `tour_hotspots`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
scene_id UUID FK tour_scenes
type VARCHAR(30) scene, artifact, info
label VARCHAR(150) NOT NULL
pitch NUMERIC(8,3) tọa độ góc
yaw NUMERIC(8,3) tọa độ góc
target_scene_id UUID FK tour_scenes, nullable
target_artifact_id UUID FK artifacts, nullable
info_text TEXT nullable
display_order INT default 0
created_at TIMESTAMPTZ NOT NULL

Quy tắc: `type=scene` cần `target_scene_id`; `type=artifact` cần
`target_artifact_id`; `type=info` cần `info_text`.

### `narrations`

---

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK

museum_id UUID FK museums

artifact_id UUID FK artifacts, nullable

scene_id UUID FK tour_scenes,
nullable

title VARCHAR(200) nullable

text_content TEXT NOT NULL

language VARCHAR(15) ví dụ vi-VN

tts_provider VARCHAR(80) nullable

voice_id VARCHAR(120) nullable

speaking_rate NUMERIC(4,2) default 1.0

text_hash VARCHAR(128) dùng cache/version

audio_media_id UUID FK media_assets,
nullable

status VARCHAR(30) draft, queued,
processing, ready,
failed, stale

error_message TEXT nullable, không lưu
secret

created_by UUID FK users

created_at TIMESTAMPTZ NOT NULL

updated_at TIMESTAMPTZ NOT NULL

---

Quy tắc: narration phải gắn với artifact hoặc scene theo một trong các
quan hệ được cho phép; không nên để cả hai null.

### `content_sources`

---

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK

artifact_id UUID FK artifacts

title VARCHAR(300) NOT NULL

creator VARCHAR(200) nullable

publisher VARCHAR(200) nullable

source_url TEXT nullable

publication_date DATE nullable

accessed_at DATE nullable

reference_note TEXT nullable

source_type VARCHAR(50) book, archive, paper,
website, catalog,
interview, other

created_at TIMESTAMPTZ NOT NULL

---

Có thể mở rộng nguồn tham khảo cho exhibition và collection bằng bảng
liên kết riêng khi cần.

### `favorites`

Trường Kiểu gợi ý Ràng buộc

---

user_id UUID FK users
artifact_id UUID FK artifacts
created_at TIMESTAMPTZ NOT NULL

PK: `(user_id, artifact_id)`.

### `audit_logs`

Trường Kiểu gợi ý Ràng buộc / mô tả

---

id UUID PK
actor_user_id UUID FK users, nullable cho system
museum_id UUID FK museums, nullable
action VARCHAR(100) NOT NULL
entity_type VARCHAR(80) NOT NULL
entity_id UUID nullable
before_data JSONB nullable; loại bỏ dữ liệu nhạy cảm
after_data JSONB nullable; loại bỏ dữ liệu nhạy cảm
ip_address INET nullable theo chính sách
created_at TIMESTAMPTZ NOT NULL

## 10.4. Index đề xuất

- `users(email)` unique.
- `museums(slug)` unique.
- `museum_memberships(museum_id, user_id)` unique.
- `artifacts(museum_id, status, published_at)`.
- `artifacts(museum_id, slug)` unique.
- `collections(museum_id, status)`.
- `exhibitions(museum_id, status)`.
- `virtual_tours(museum_id, status)`.
- `tour_scenes(tour_id, display_order)`.
- `tour_hotspots(scene_id, display_order)`.
- `favorites(user_id, created_at)`.
- Full-text search index cho title/summary/description theo cấu hình
  ngôn ngữ phù hợp.
- Có thể dùng `pg_trgm` cho tìm kiếm gần đúng nếu cần.

## 10.5. Lưu ý triển khai TypeORM

- Entity không nên tự động tin `museum_id` từ payload; service phải
  lấy museum scope từ membership đã xác thực.
- Tạo migration có FK, unique constraint và index rõ ràng.
- Tránh `synchronize: true` trong production.
- Dùng transaction khi cập nhật các quan hệ nhiều bảng như
  exhibition-artifacts hoặc collection-artifacts.
- Dùng optimistic locking/version field nếu cần tránh ghi đè nội dung
  khi nhiều editor cùng sửa.
- Kiểm tra các FK liên museum: artifact và collection/exhibition/tour
  phải thuộc cùng museum. Có thể kiểm tra ở service và bổ sung
  constraint/trigger nếu yêu cầu dữ liệu nghiêm ngặt.

---

# 11. API Specification

## 11.1. Quy ước chung

- Base URL: `/api/v1`
- Format: JSON
- Content-Type: `application/json`, ngoại trừ upload trực tiếp.
- Thời gian: ISO 8601 UTC.
- ID: UUID.
- API public chỉ trả nội dung `published` và museum `active`.
- API quản trị yêu cầu JWT và quyền phù hợp.
- Danh sách dùng `page`, `limit`, `sort`, `order`.
- Mặc định `limit=20`; giới hạn tối đa đề xuất 100.

### Response thành công mẫu

```json
{
  "data": {},
  "meta": {
    "timestamp": "2026-01-01T10:00:00.000Z"
  }
}
```

### Response phân trang mẫu

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 125,
    "totalPages": 7
  }
}
```

### Response lỗi mẫu

```json
{
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "Request validation failed",
  "details": [
    {
      "field": "title",
      "message": "title is required"
    }
  ],
  "timestamp": "2026-01-01T10:00:00.000Z",
  "path": "/api/v1/artifacts"
}
```

## 11.2. Authentication API

Method Endpoint Mô tả Quyền

---

POST `/auth/register` Đăng ký Public
POST `/auth/login` Đăng nhập Public
POST `/auth/refresh` Cấp access token mới Refresh token
POST `/auth/logout` Thu hồi phiên/refresh token Authenticated
GET `/auth/me` Thông tin user hiện tại Authenticated
PATCH `/users/me` Cập nhật hồ sơ Authenticated

### `POST /auth/register`

Request:

```json
{
  "email": "visitor@example.com",
  "password": "StrongPassword123!",
  "displayName": "Nguyen Van A"
}
```

Response:

```json
{
  "data": {
    "id": "uuid",
    "email": "visitor@example.com",
    "displayName": "Nguyen Van A"
  }
}
```

### `POST /auth/login`

Request:

```json
{
  "email": "visitor@example.com",
  "password": "StrongPassword123!"
}
```

Response minh họa:

```json
{
  "data": {
    "accessToken": "jwt-access-token",
    "expiresIn": 900,
    "user": {
      "id": "uuid",
      "email": "visitor@example.com",
      "displayName": "Nguyen Van A"
    }
  }
}
```

Khuyến nghị refresh token được lưu bằng cookie `HttpOnly`, `Secure` khi
chạy HTTPS, `SameSite` phù hợp với kiến trúc frontend/backend. Không lưu
refresh token dài hạn trong localStorage.

## 11.3. Public Museum API

Method Endpoint Mô tả

---

GET `/museums` Danh sách museum active
GET `/museums/:slug` Chi tiết museum
GET `/museums/:museumId/collections` Collection public
GET `/museums/:museumId/exhibitions` Exhibition public
GET `/museums/:museumId/artifacts` Artifact public
GET `/museums/:museumId/tours` Tour public

Query gợi ý: `?page=1&limit=20&keyword=ship&sort=createdAt&order=DESC`

## 11.4. Artifact API

---

Method Endpoint Mô tả Quyền

---

GET `/artifacts` Tìm artifact Public
public

GET `/artifacts/:id` Chi tiết artifact Public
public

POST `/museums/:museumId/artifacts` Tạo artifact Editor/Admin

PATCH `/museums/:museumId/artifacts/:id` Cập nhật artifact Editor/Admin

DELETE `/museums/:museumId/artifacts/:id` Archive artifact Admin hoặc quyền
được cấp

POST `/museums/:museumId/artifacts/:id/submit` Gửi duyệt Editor

POST `/museums/:museumId/artifacts/:id/approve` Duyệt Reviewer/Admin

POST `/museums/:museumId/artifacts/:id/request-changes` Yêu cầu chỉnh sửa Reviewer/Admin

POST `/museums/:museumId/artifacts/:id/publish` Xuất bản Người có quyền
publish

---

### `POST /museums/:museumId/artifacts`

Request:

```json
{
  "title": "Mô hình thuyền buồm truyền thống",
  "slug": "mo-hinh-thuyen-buom-truyen-thong",
  "summary": "Mô hình thuyền buồm được sử dụng trong hoạt động hàng hải.",
  "description": "Mô tả chi tiết hiện vật...",
  "historicalPeriod": "Thế kỷ XIX",
  "dateDisplay": "Khoảng thế kỷ XIX",
  "material": "Gỗ",
  "dimensions": "Dài 80 cm",
  "provenance": "Thông tin xuất xứ...",
  "category": "Maritime",
  "sourceIds": []
}
```

Response:

```json
{
  "data": {
    "id": "uuid",
    "museumId": "uuid",
    "title": "Mô hình thuyền buồm truyền thống",
    "status": "draft",
    "createdAt": "2026-01-01T10:00:00.000Z"
  }
}
```

### `GET /artifacts/:id`

Response rút gọn:

```json
{
  "data": {
    "id": "uuid",
    "title": "Mô hình thuyền buồm truyền thống",
    "description": "Mô tả chi tiết...",
    "museum": {
      "id": "uuid",
      "name": "Bảo tàng mẫu",
      "slug": "bao-tang-mau"
    },
    "media": [
      {
        "id": "uuid",
        "type": "image",
        "url": "https://cdn.example.com/media/item.jpg",
        "altText": "Mô hình thuyền nhìn từ bên cạnh"
      },
      {
        "id": "uuid",
        "type": "model3d",
        "url": "https://cdn.example.com/media/item.glb"
      }
    ],
    "narrations": [
      {
        "id": "uuid",
        "language": "vi-VN",
        "status": "ready",
        "text": "Nội dung thuyết minh...",
        "audioUrl": "https://cdn.example.com/audio/narration.mp3"
      }
    ],
    "sources": [
      {
        "title": "Danh mục hiện vật",
        "publisher": "Đơn vị lưu trữ",
        "sourceUrl": "https://example.com/reference"
      }
    ]
  }
}
```

URL minh họa trong tài liệu không phải endpoint hoặc nguồn tư liệu thật.

## 11.5. Collection API

---

Method Endpoint Mô tả

---

GET `/collections/:id` Chi tiết collection
public

POST `/museums/:museumId/collections` Tạo collection

PATCH `/museums/:museumId/collections/:id` Cập nhật collection

PUT `/museums/:museumId/collections/:id/artifacts` Cập nhật danh sách
artifact và thứ tự

POST `/museums/:museumId/collections/:id/submit` Gửi duyệt

POST `/museums/:museumId/collections/:id/publish` Publish

---

## 11.6. Exhibition API

---

Method Endpoint Mô tả

---

GET `/exhibitions` Danh sách exhibition
public

GET `/exhibitions/:id` Chi tiết exhibition

POST `/museums/:museumId/exhibitions` Tạo exhibition

PATCH `/museums/:museumId/exhibitions/:id` Cập nhật exhibition

PUT `/museums/:museumId/exhibitions/:id/artifacts` Sắp xếp artifact

POST `/museums/:museumId/exhibitions/:id/submit` Gửi duyệt

POST `/museums/:museumId/exhibitions/:id/publish` Publish

---

## 11.7. Media API

---

Method Endpoint Mô tả

---

POST `/museums/:museumId/media/upload-url` Tạo signed upload URL

POST `/museums/:museumId/media/complete` Xác nhận upload hoàn
tất

GET `/museums/:museumId/media` Danh sách media

GET `/media/:id` Metadata media được
phép truy cập

DELETE `/museums/:museumId/media/:id` Archive/xóa media theo
chính sách

---

### Tạo upload URL

Request:

```json
{
  "fileName": "panorama-room-01.jpg",
  "mimeType": "image/jpeg",
  "fileSize": 5242880,
  "mediaType": "panorama"
}
```

Response:

```json
{
  "data": {
    "mediaId": "uuid",
    "uploadUrl": "https://storage.example.com/signed-upload-url",
    "method": "PUT",
    "expiresIn": 600,
    "requiredHeaders": {
      "Content-Type": "image/jpeg"
    }
  }
}
```

Quy trình: 1. Backend xác thực user và membership. 2. Backend kiểm tra
loại file, kích thước và quota. 3. Backend tạo media record ở trạng thái
uploading. 4. Backend trả signed URL ngắn hạn. 5. Client upload trực
tiếp tới object storage. 6. Client gọi complete. 7. Backend xác minh
object tồn tại, kích thước và metadata. 8. Media chuyển sang ready.

## 11.8. Virtual Tour API

---

Method Endpoint Mô tả

---

GET `/tours` Danh sách tour public

GET `/tours/:id` Chi tiết tour và scene

POST `/museums/:museumId/tours` Tạo tour

PATCH `/museums/:museumId/tours/:id` Cập nhật tour

POST `/museums/:museumId/tours/:id/scenes` Tạo scene

PATCH `/museums/:museumId/tours/:id/scenes/:sceneId` Cập nhật scene

DELETE `/museums/:museumId/tours/:id/scenes/:sceneId` Xóa scene

POST `/museums/:museumId/tours/:id/scenes/:sceneId/hotspots` Tạo hotspot

PATCH `/museums/:museumId/tours/:id/scenes/:sceneId/hotspots/:hotspotId` Cập nhật hotspot

POST `/museums/:museumId/tours/:id/publish` Publish tour

---

### Tạo hotspot

Request:

```json
{
  "type": "artifact",
  "label": "Tìm hiểu hiện vật",
  "pitch": -5.5,
  "yaw": 32.0,
  "targetArtifactId": "uuid",
  "displayOrder": 1
}
```

Với `type=scene`, cần `targetSceneId`. Với `type=info`, cần `infoText`.

## 11.9. Narration và TTS API

---

Method Endpoint Mô tả Quyền

---

GET `/artifacts/:artifactId/narrations` Danh sách Public
narration public

POST `/museums/:museumId/narrations` Tạo narration Editor

PATCH `/museums/:museumId/narrations/:id` Sửa narration Editor
text/config

POST `/museums/:museumId/narrations/:id/generate-audio` Yêu cầu TTS Editor

GET `/museums/:museumId/narrations/:id/jobs/:jobId` Trạng thái job Editor

POST `/museums/:museumId/narrations/:id/retry` Retry TTS Editor

---

### Tạo narration

Request:

```json
{
  "artifactId": "uuid",
  "title": "Giới thiệu hiện vật",
  "textContent": "Đây là nội dung thuyết minh...",
  "language": "vi-VN",
  "voiceId": "vi-default",
  "speakingRate": 1.0
}
```

### Yêu cầu tạo audio

Request:

```json
{
  "forceRegenerate": false
}
```

Response:

```json
{
  "data": {
    "narrationId": "uuid",
    "jobId": "uuid",
    "status": "queued"
  }
}
```

### Trạng thái job

```json
{
  "data": {
    "jobId": "uuid",
    "status": "ready",
    "audioMediaId": "uuid",
    "audioUrl": "https://cdn.example.com/audio/example.mp3"
  }
}
```

Không đưa API key của TTS provider về frontend. Provider được gọi từ
backend/worker.

## 11.10. Favorites API

Method Endpoint Mô tả

---

GET `/users/me/favorites` Danh sách yêu thích
POST `/users/me/favorites/:artifactId` Thêm yêu thích
DELETE `/users/me/favorites/:artifactId` Bỏ yêu thích

## 11.11. Museum Admin API

---

Method Endpoint Mô tả Quyền

---

GET `/museums/:museumId/members` Danh sách thành Museum Admin
viên

POST `/museums/:museumId/members` Thêm/gán thành Museum Admin
viên

PATCH `/museums/:museumId/members/:membershipId` Đổi role/status Museum Admin

DELETE `/museums/:museumId/members/:membershipId` Thu hồi Museum Admin
membership

GET `/museums/:museumId/audit-logs` Nhật ký museum Museum Admin theo
quyền

---

## 11.12. Platform Admin API

Method Endpoint Mô tả

---

POST `/admin/museums` Tạo museum
PATCH `/admin/museums/:id` Cập nhật museum
POST `/admin/museums/:id/activate` Kích hoạt
POST `/admin/museums/:id/suspend` Tạm khóa
GET `/admin/users` Quản lý user
PATCH `/admin/users/:id/status` Cập nhật trạng thái user
GET `/admin/audit-logs` Audit toàn nền tảng

## 11.13. Search API

`GET /search?q=ship&type=artifact&museumId=...&page=1&limit=20`

Response:

```json
{
  "data": [
    {
      "id": "uuid",
      "type": "artifact",
      "title": "Mô hình thuyền",
      "summary": "Mô tả ngắn...",
      "slug": "mo-hinh-thuyen",
      "museum": {
        "id": "uuid",
        "name": "Bảo tàng mẫu"
      },
      "thumbnailUrl": "https://cdn.example.com/thumb.jpg"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

## 11.14. HTTP status và error code

HTTP Ý nghĩa

---

200 Thành công
201 Tạo mới thành công
202 Đã tiếp nhận tác vụ nền
400 Dữ liệu request không hợp lệ
401 Chưa xác thực hoặc token không hợp lệ
403 Đã xác thực nhưng không đủ quyền
404 Không tìm thấy hoặc không được phép hiển thị
409 Xung đột trạng thái/unique constraint
413 File quá lớn
415 Loại media không hỗ trợ
429 Vượt rate limit
500 Lỗi hệ thống
502/503 Provider hoặc dịch vụ phụ thuộc không khả dụng

Error code gợi ý: - `VALIDATION_ERROR` - `AUTH_INVALID_CREDENTIALS` -
`AUTH_TOKEN_EXPIRED` - `FORBIDDEN_MUSEUM_SCOPE` - `RESOURCE_NOT_FOUND` -
`CONTENT_INVALID_STATUS` - `MEDIA_TYPE_NOT_ALLOWED` -
`MEDIA_SIZE_EXCEEDED` - `TTS_PROVIDER_ERROR` - `TTS_JOB_NOT_RETRYABLE` -
`DUPLICATE_RESOURCE`

---

# 12. Quy tắc nghiệp vụ

## 12.1. Quy tắc multi-museum

- Một user có thể là thành viên của nhiều museum.
- Mỗi membership có một role trong phạm vi museum tương ứng.
- Một user không có membership hợp lệ không được gọi API quản trị
  museum đó.
- Platform Admin có quyền cấp nền tảng, không cần membership cho từng
  museum.
- Nội dung của museum A không được liên kết với
  collection/exhibition/tour của museum B, trừ khi có nghiệp vụ chia
  sẻ được thiết kế riêng.
- Public API chỉ trả dữ liệu thuộc museum active và nội dung
  published.

## 12.2. Quy tắc trạng thái nội dung

Luồng trạng thái đề xuất:

```text
draft -> pending -> approved -> published -> archived
              \-> changes_requested -> draft
```

Có thể đơn giản hóa MVP bằng cách dùng: - `draft` - `pending` -
`published` - `archived`

Nếu cần phân biệt `approved` và `published`, bổ sung trạng thái
`approved`.

Quy tắc: - Nội dung draft chỉ người có quyền trong museum xem được. -
Editor gửi duyệt thì chuyển sang pending. - Reviewer có thể yêu cầu
chỉnh sửa. - Chỉ role được phép mới publish. - Khi nội dung đã published
được sửa, có thể chuyển lại pending tùy chính sách bảo tàng. - Mọi thay
đổi trạng thái phải ghi audit log.

## 12.3. Quy tắc artifact

- Artifact phải thuộc đúng một museum.
- Slug duy nhất trong một museum.
- Artifact public phải có title, description và trạng thái published.
- Metadata chưa biết có thể để null; không tự suy diễn niên đại hoặc
  xuất xứ.
- Nguồn tham khảo phải lưu được thông tin nhận diện tài liệu.
- Không xóa cứng artifact đã được gắn vào exhibition/tour nếu việc xóa
  làm hỏng liên kết; ưu tiên archive.

## 12.4. Quy tắc media

- Chỉ media ready mới được liên kết vào nội dung public.
- File phải nằm trong storage bucket/path được kiểm soát.
- Media thuộc museum phải được kiểm tra quyền truy cập theo museum.
- Không cho phép thực thi file upload.
- Đường dẫn file không được dùng để suy ra quyền truy cập.
- Cần có quy trình xóa media không còn được tham chiếu.

## 12.5. Quy tắc TTS

- TTS audio được xác định bởi narration text + language + voice +
  speaking rate + provider/version.
- Nếu một thành phần thay đổi, hash phải thay đổi và audio cũ không
  được coi là bản mới nhất.
- Không tạo nhiều job trùng nhau cho cùng một hash nếu đã có job đang
  chạy.
- Retry cần giới hạn số lần và ghi nhận lỗi.
- Nếu TTS provider lỗi, nội dung text vẫn phải dùng được.
- Không dùng audio TTS để thay thế việc biên tập nội dung lịch sử
  chính xác.

## 12.6. Quy tắc tour

- Tour published phải có ít nhất một scene hợp lệ.
- Scene bắt đầu phải tồn tại.
- Hotspot scene phải trỏ đến scene thuộc cùng tour.
- Hotspot artifact phải trỏ đến artifact được phép hiển thị trong trải
  nghiệm đó.
- Tọa độ hotspot phải nằm trong miền hợp lệ do panorama viewer quy
  định.
- Xóa scene cần xử lý các hotspot đang trỏ tới scene đó.

## 12.7. Quy tắc yêu thích

- Một user chỉ có một bản ghi favorite cho một artifact.
- Chỉ cho phép yêu thích artifact public.
- Khi artifact archived, không hiển thị trong danh sách public
  favorites hoặc cần hiển thị trạng thái không còn khả dụng.

---

# 13. Bảo mật, quyền riêng tư và quản trị nội dung

## 13.1. Authentication và authorization

- Access token thời hạn ngắn.
- Refresh token có thể thu hồi và xoay vòng.
- Endpoint quản trị dùng authentication guard.
- Authorization gồm platform role và museum membership role.
- Kiểm tra object-level authorization trước khi đọc/sửa/xóa.
- Tránh IDOR bằng cách kiểm tra resource thuộc museum scope.

## 13.2. Bảo vệ upload

- Signed URL có thời hạn ngắn.
- Chỉ cho upload MIME type được phép.
- Giới hạn file size theo media type.
- Không dùng tên file người dùng làm storage key trực tiếp.
- Kiểm tra file thực tế sau upload.
- Có thể bổ sung malware scanning khi triển khai production.
- Chỉ public media sau khi hoàn tất kiểm tra và nội dung được publish.

## 13.3. Bảo vệ nội dung

- Sanitize HTML/rich text.
- Hạn chế iframe và URL nhúng.
- Link ngoài cần được kiểm soát.
- Có cơ chế báo cáo nội dung sai lệch hoặc vi phạm ở giai đoạn mở
  rộng.
- Lưu thông tin nguồn và người biên tập.
- Ghi nhận thời điểm duyệt và người duyệt.

## 13.4. Quyền riêng tư

- Chỉ thu thập thông tin cần thiết.
- Không công khai email hoặc thông tin nội bộ của nhân viên bảo tàng.
- Xác định thời hạn lưu audit log và dữ liệu tài khoản.
- Có quy trình xử lý yêu cầu cập nhật/xóa tài khoản phù hợp với chính
  sách pháp lý áp dụng.
- Không đưa dữ liệu cá nhân vào nội dung TTS hoặc public metadata nếu
  không cần thiết.

## 13.5. Bản quyền và nguồn gốc tư liệu

Trước khi xuất bản, đơn vị quản lý cần xác nhận: - Chủ sở hữu hoặc đơn
vị cung cấp tư liệu. - Quyền sử dụng hình ảnh, video, audio và mô hình
3D. - Điều kiện cấp phép, giới hạn tái sử dụng. - Thông tin nguồn và
xuất xứ. - Các giới hạn công bố đối với tư liệu nhạy cảm hoặc chưa được
phép phổ biến.

---

# 14. Yêu cầu giao diện và trải nghiệm

## 14.1. Sơ đồ màn hình public

```text
Home
 ├── Museums
 │    └── Museum Detail
 │         ├── Collections
 │         │    └── Collection Detail
 │         ├── Exhibitions
 │         │    └── Exhibition Detail
 │         ├── Artifacts
 │         │    └── Artifact Detail
 │         │         ├── Image Gallery
 │         │         ├── 3D Viewer (optional)
 │         │         ├── Audio Guide
 │         │         └── Sources / Provenance
 │         └── Virtual Tours
 │              └── Tour Viewer
 │                   ├── Scene
 │                   ├── Hotspots
 │                   └── Artifact Info
 ├── Search
 ├── Login / Register
 └── User Profile
      └── Favorites
```

## 14.2. Sơ đồ màn hình quản trị

```text
Admin Dashboard
 ├── Museum Switcher
 ├── Overview
 ├── Collections
 ├── Artifacts
 ├── Exhibitions
 ├── Virtual Tours
 │    ├── Scenes
 │    └── Hotspots
 ├── Media Library
 ├── Narrations / TTS
 ├── Review Queue
 ├── Members & Roles
 └── Audit Logs
```

## 14.3. Trang chi tiết artifact

Thành phần đề xuất: 1. Breadcrumb: Home → Museum → Collection →
Artifact. 2. Tên hiện vật và mã kiểm kê (nếu có). 3. Gallery ảnh. 4. 3D
viewer nếu có mô hình. 5. Audio guide player và transcript. 6. Mô tả,
niên đại, chất liệu, kích thước, xuất xứ. 7. Nguồn tham khảo. 8. Museum
sở hữu hiện vật. 9. Nội dung liên quan.

## 14.4. Tour viewer

- Panorama chiếm phần lớn vùng hiển thị.
- Có điều khiển xoay, zoom, toàn màn hình nếu thiết bị hỗ trợ.
- Hotspot có nhãn hoặc biểu tượng dễ nhận biết.
- Có danh sách scene hoặc minimap đơn giản.
- Có nút mở thông tin artifact.
- Có chế độ fallback ảnh tĩnh và danh sách scene.
- Không tự động phát âm thanh khi người dùng chưa tương tác nếu trình
  duyệt chặn autoplay.

## 14.5. Audio player

- Play/Pause.
- Thanh tiến trình.
- Thời lượng.
- Điều chỉnh âm lượng.
- Chọn ngôn ngữ/voice nếu có nhiều phiên bản.
- Hiển thị transcript.
- Trạng thái loading/error rõ ràng.

---

# 15. Yêu cầu kiểm thử và tiêu chí nghiệm thu

## 15.1. Nhóm kiểm thử

### Unit Test

- Service xử lý artifact, museum, membership.
- Quy tắc chuyển trạng thái.
- Tính toán hash TTS.
- Kiểm tra quyền theo role và museum scope.

### Integration Test

- Repository và database.
- Quan hệ artifact-media.
- Collection-artifact.
- Exhibition-artifact.
- Tour-scene-hotspot.
- TTS provider adapter với mock provider.
- Upload metadata và complete flow.

### E2E Test

- Đăng ký/đăng nhập.
- Public browse/search.
- Tạo artifact và gửi duyệt.
- Reviewer duyệt và publish.
- Public xem artifact đã publish.
- Tạo tour và điều hướng scene.
- Tạo narration và phát audio.
- Museum A không thể truy cập dữ liệu quản trị của museum B.

### Security Test

- Truy cập API không token.
- Token hết hạn.
- User không có membership.
- Editor museum A sửa artifact museum B.
- Upload file sai MIME hoặc vượt dung lượng.
- Thử truy cập draft qua public API.
- Rate limit login/TTS.

### Performance Test

- Danh sách museum/artifact có phân trang.
- Tìm kiếm với dữ liệu mẫu.
- Tải artifact detail có nhiều media.
- Tải panorama và model qua CDN/storage.
- Kiểm tra API p95 theo tải dự kiến.

## 15.2. Acceptance Criteria

MVP được xem là đủ điều kiện nghiệm thu khi:

1.  Platform Admin tạo được nhiều museum.
2.  Mỗi museum có thể có admin/editor riêng.
3.  Museum Admin chỉ quản lý dữ liệu thuộc museum của mình.
4.  Người dùng public xem được danh sách museum active.
5.  Người dùng tìm kiếm và xem artifact published.
6.  Artifact hiển thị được metadata, gallery và nguồn tham khảo.
7.  Tour có thể tải scene panorama và điều hướng hotspot.
8.  Nếu có file GLB/glTF, viewer hiển thị được hoặc fallback sang ảnh.
9.  Người dùng phát được audio TTS khi narration ready.
10. Khi TTS lỗi, transcript vẫn hiển thị.
11. Editor tạo và lưu nháp được nội dung.
12. Reviewer có thể duyệt hoặc yêu cầu chỉnh sửa.
13. Nội dung chưa publish không xuất hiện trên public API.
14. Có audit log cho các hành động quản trị quan trọng.
15. Các test phân quyền cross-museum trọng yếu đều pass.
16. Có backup database và tài liệu triển khai môi trường.

## 15.3. Test data đề xuất

- 2 museum mẫu.
- Mỗi museum có 2 collection.
- Mỗi collection có 3--5 artifact.
- Ít nhất 1 exhibition mỗi museum.
- Ít nhất 1 virtual tour có 2--3 scene.
- Mỗi scene có panorama và một số hotspot.
- Một số artifact có ảnh, một artifact có GLB.
- Một số narration tiếng Việt đã tạo TTS.
- User mẫu: Visitor, Editor museum A, Reviewer museum A, Admin museum
  A, Admin museum B, Platform Admin.

---

# 16. Kế hoạch triển khai MVP

## Phase 0 -- Discovery và chuẩn bị

- Chốt stakeholder, mục tiêu và tiêu chí nghiệm thu.
- Thu thập mẫu dữ liệu bảo tàng.
- Xác nhận quyền sử dụng media.
- Chốt provider TTS và object storage.
- Chuẩn hóa metadata artifact và nguồn tham khảo.
- Thiết kế UI wireframe.

**Deliverables:** Product baseline, data dictionary, wireframe,
technical decisions.

## Phase 1 -- Foundation

- Khởi tạo Next.js và NestJS.
- Cấu hình PostgreSQL và TypeORM migrations.
- Authentication.
- User, museum, membership và RBAC.
- Audit log cơ bản.
- CI/CD và môi trường development/staging.

**Deliverables:** Nền tảng đăng nhập và multi-museum.

## Phase 2 -- Content Management

- CRUD collection.
- CRUD artifact.
- Media upload.
- CRUD exhibition.
- Workflow draft/pending/published.
- Public museum/artifact/exhibition pages.
- Search cơ bản.

**Deliverables:** CMS và cổng nội dung 2D.

## Phase 3 -- Hybrid Experience

- Panorama viewer.
- Tour, scene, hotspot.
- 3D model viewer cho GLB/glTF.
- Fallback gallery.
- Responsive và accessibility cơ bản.

**Deliverables:** Trải nghiệm tham quan ảo.

## Phase 4 -- TTS và hoàn thiện

- TTS provider adapter.
- Narration CRUD.
- Tạo audio, cache/hash và retry.
- Audio player và transcript.
- Test tích hợp/E2E/security.
- Tối ưu media và hiệu năng.

**Deliverables:** MVP có audio guide.

## Phase 5 -- Pilot và nghiệm thu

- Nhập dữ liệu thật đã được phép sử dụng.
- Kiểm thử với đại diện bảo tàng và người dùng.
- Sửa lỗi, rà soát quyền và nguồn nội dung.
- Backup/restore rehearsal.
- Hướng dẫn quản trị và vận hành.

**Deliverables:** MVP sẵn sàng pilot.

---

# 17. Rủi ro và phương án giảm thiểu

---

Rủi ro Tác động Giảm thiểu

---

Dữ liệu hiện vật thiếu Nội dung khó tìm kiếm, Chuẩn hóa metadata và
hoặc không đồng nhất chất lượng thấp quy trình nhập liệu

Không rõ bản quyền Rủi ro pháp lý Có trường quyền sử dụng
media và bước xác nhận trước
publish

Nội dung lịch sử chưa Mất độ tin cậy Yêu cầu nguồn, curator
được kiểm chứng review và ghi chú biên
tập

Ảnh panorama quá lớn Tải chậm Tối ưu kích thước,
tile/pyramid nếu viewer
hỗ trợ, CDN

File 3D nặng Trải nghiệm kém trên Giới hạn dung lượng,
mobile tối ưu mesh/texture,
fallback ảnh

TTS phát âm sai tên Giảm chất lượng thuyết Biên tập văn bản, từ
riêng/địa danh minh điển phát âm nếu
provider hỗ trợ, nghe
duyệt mẫu

Provider TTS gián đoạn Không tạo được audio Retry, cache audio,
mới transcript fallback,
adapter thay provider

Lỗi phân quyền Rò rỉ dữ liệu Tenant scope ở
cross-museum service/repository,
integration tests và
audit

Chi phí storage/CDN Tăng chi phí vận hành Quota, lifecycle
tăng policy, nén và theo dõi
dung lượng

MVP quá rộng Trễ tiến độ Giữ scope 2D + 360 +
TTS; hoãn VR/AR và
social

---

---

# 18. Định hướng phát triển sau MVP

Các hạng mục có thể xem xét sau khi MVP được kiểm chứng:

1.  **Multilingual content:** Nội dung Việt/Anh và thêm ngôn ngữ khác.
2.  **Advanced 3D:** Annotation trên mô hình, so sánh hiện vật, chế độ
    xoay nâng cao.
3.  **AR:** Trải nghiệm hiện vật trong không gian thực.
4.  **VR:** Hỗ trợ headset và không gian triển lãm chuyên sâu.
5.  **AI semantic search:** Tìm kiếm theo ý nghĩa và câu hỏi tự nhiên,
    có trích dẫn nguồn.
6.  **AI museum assistant:** Trợ lý trả lời dựa trên nội dung đã duyệt,
    có nguồn trích dẫn.
7.  **Learning mode:** Bài học, câu hỏi, quiz và hành trình khám phá.
8.  **Gamification:** Huy hiệu, nhiệm vụ và tiến độ tham quan.
9.  **Analytics:** Dashboard lượt xem, thời gian tương tác và mức độ
    quan tâm.
10. **Inter-museum exhibitions:** Triển lãm hợp tác giữa nhiều bảo tàng.
11. **Public contribution:** Người dùng đóng góp tư liệu theo quy trình
    kiểm duyệt.
12. **Mobile application:** Ứng dụng di động và hỗ trợ tải nội dung
    offline.

---

# 19. Thuật ngữ

---

Thuật ngữ Giải thích

---

Digital Museum Bảo tàng số

Museum Bảo tàng/đơn vị lưu trữ tham gia
nền tảng

Artifact Hiện vật hoặc tư liệu được giới
thiệu

Collection Bộ sưu tập

Exhibition Triển lãm

Virtual Tour Tour tham quan ảo

Scene Một không gian/điểm trong tour

Hotspot Điểm tương tác trong panorama

Panorama 360° Ảnh toàn cảnh có thể xoay góc nhìn

3D Model Mô hình ba chiều của hiện vật

GLB/glTF Định dạng phân phối mô hình 3D

TTS Text-to-Speech, chuyển văn bản
thành giọng nói

Narration Nội dung thuyết minh

Transcript Bản văn bản của nội dung audio

Provenance Thông tin xuất xứ và lịch sử sở
hữu/ghi nhận của hiện vật

Museum scope Phạm vi dữ liệu của một bảo tàng

RBAC Role-Based Access Control

Audit log Nhật ký hành động

MVP Minimum Viable Product

---

---

# PHỤ LỤC A -- Checklist trước khi bắt đầu code

## Product và nội dung

- [ ] Xác nhận danh sách bảo tàng pilot.
- [ ] Xác nhận nhóm người dùng và người duyệt nội dung.
- [ ] Chốt metadata bắt buộc của artifact.
- [ ] Chốt quy chuẩn nguồn tham khảo và provenance.
- [ ] Xác nhận quyền sử dụng media.
- [ ] Chuẩn bị bộ dữ liệu mẫu đã được phép sử dụng.

## Kỹ thuật

- [ ] Chốt Next.js/NestJS/PostgreSQL/TypeORM.
- [ ] Chốt mô hình shared schema và museum scope.
- [ ] Chốt chiến lược JWT/refresh token.
- [ ] Chọn object storage và CDN.
- [ ] Chọn TTS provider, ngôn ngữ và voice.
- [ ] Chọn panorama viewer và 3D viewer.
- [ ] Xác định giới hạn file theo loại media.
- [ ] Thiết lập migrations, seed và CI.

## Kiểm thử và vận hành

- [ ] Có test cross-museum access.
- [ ] Có test nội dung draft không public.
- [ ] Có test TTS lỗi và retry.
- [ ] Có test media upload sai định dạng.
- [ ] Có backup/restore procedure.
- [ ] Có logging và health check.
- [ ] Có hướng dẫn quản trị nội dung.

---

# PHỤ LỤC B -- Các quyết định cần chốt trước khi triển khai

Tài liệu này đã xác định baseline để có thể bắt đầu thiết kế kỹ thuật.
Các quyết định sau cần được chủ dự án xác nhận trước hoặc trong Sprint
đầu tiên:

1.  **Đối tượng bảo tàng pilot:** Bảo tàng cụ thể nào sẽ tham gia đầu
    tiên?
2.  **Ngôn ngữ MVP:** Chỉ tiếng Việt hay tiếng Việt và tiếng Anh?
3.  **TTS provider:** Chọn nhà cung cấp, giọng đọc, giới hạn ký tự, chi
    phí và điều khoản lưu trữ audio.
4.  **Object storage:** Chọn dịch vụ lưu trữ và CDN.
5.  **Panorama:** Chọn thư viện viewer, định dạng ảnh và quy chuẩn kích
    thước.
6.  **3D:** Có dữ liệu GLB/glTF thực tế trong MVP hay chỉ chuẩn bị khả
    năng tích hợp?
7.  **Approval workflow:** Editor có được publish trực tiếp hay luôn cần
    Reviewer?
8.  **Favorites:** Đưa vào MVP hay chuyển sang bản tiếp theo?
9.  **Analytics:** Chỉ ghi nhận lượt xem cơ bản hay cần dashboard?
10. **Triển khai:** Cloud provider, domain, môi trường
    staging/production và chính sách backup.

---

## Kết luận

Digital Museum MVP được định nghĩa là một nền tảng **multi-museum**, có
trải nghiệm **hybrid**, sử dụng **TTS audio guide**, tập trung vào chủ
đề **di sản biển và hàng hải**. Phạm vi cốt lõi gồm quản lý nhiều bảo
tàng, nội dung bộ sưu tập/hiện vật/triển lãm, media, tour panorama 360°,
hỗ trợ mô hình 3D khi có dữ liệu, thuyết minh TTS, quy trình duyệt nội
dung và phân quyền theo bảo tàng.

Giải pháp đề xuất dùng modular monolith với Next.js, NestJS, PostgreSQL
và TypeORM; media lưu ở object storage/CDN; TTS tích hợp qua adapter.
Đây là baseline SRS để chuyển sang các bước tiếp theo: wireframe/UI
design, technical design chi tiết, migration TypeORM, NestJS modules,
API implementation và kế hoạch kiểm thử.

**Lưu ý:** Các endpoint, schema, ngưỡng hiệu năng và công nghệ trong tài
liệu là đặc tả/đề xuất ban đầu, cần được xác nhận trong quá trình
technical design. Tài liệu không thay thế việc thẩm định tư liệu lịch
sử, quyền sở hữu trí tuệ hoặc tư vấn pháp lý cho từng bộ sưu tập.
