# Thiệp cưới online, khu vườn màu nước (Angular)

Dự án Angular standalone. Trên máy tính, thiệp cũng hiện như trên điện thoại: một cột nằm giữa màn hình, rộng tối đa 520px. Ý tưởng xuyên suốt: một cành lá màu nước mọc dần theo tay cuộn, nối mọi phần của thiệp từ bìa tới đồng hoa ở cuối. Xanh rêu boho trên nền kem ấm.

## Giao diện và hiệu ứng

- Bìa cá nhân hóa bằng `?guest=Tên%20khách`; tán lá che bốn góc, chạm vào thì lá vén ra nhẹ nhàng rồi bìa biến mất.
- Cành lá tự tính đường đi theo vị trí từng phần, nên thêm bớt nội dung không phải vẽ lại.
- Vài cánh hoa rơi chậm phía sau chữ và ảnh; chỉnh số cánh, cỡ, tốc độ ở đầu `src/app/shared/petals.component.ts`.
- Ảnh đầu thiệp loang mép như tranh màu nước; thay ảnh nào cũng tự có mép loang.
- Chữ và ảnh hiện lên nhẹ nhàng, dòng sau nối dòng trước (`appReveal`); nhịp chỉnh ở `.reveal-ready` trong `src/styles.scss`.
- Album ghép khít thành một khối; phóng to toàn màn hình, vuốt ngang trên điện thoại, phím mũi tên đổi ảnh, Escape đóng.
- Lịch cả tháng với ngày cưới đánh dấu bằng trái tim, liên kết thêm lịch Google, chỉ đường, màu trang phục và hộp quà.
- Lịch và địa điểm hai nhà trình bày như hai tấm thiệp vòm: nhà gái hồng đất, nhà trai xanh olive, cổng hoa minh họa, tên viết tay và biểu tượng nhẫn nối hai bên. Nút chỉ đường hiện khi có link bản đồ cho địa điểm đó.
- Khách để yên quá 4 giây thì trang tự trôi chậm xuống, chạm vào là dừng; chỉnh thời gian chờ và tốc độ ở đầu `src/app/shared/auto-scroll.ts`.
- Nhạc nền phát khi khách chạm mở thiệp, tắt bật bằng nút nốt nhạc; rời trang thì tạm ngưng, quay lại phát tiếp.
- Hỗ trợ `prefers-reduced-motion`, focus bằng bàn phím và dialog ảnh có quản lý focus.

## Chạy

Yêu cầu Node.js tương thích Angular 21 (Node.js 20.19+, 22.12+ hoặc 24+).

```bash
npm install
npm start
```

Mở `http://localhost:4200/`.

Build production:

```bash
npm run build
```

## Thay ảnh cưới thật

Ảnh cưới giữ nguyên JPG 599 × 898 px. Ảnh đứng bên nhau ngoài vườn làm ảnh đầu thiệp, ảnh nhìn nhau trong studio ở phần báo tin. Album xếp bốn ảnh chụp đôi thành hai cột so le. Chạm để xem toàn bộ ảnh gốc.

1. Thu nhỏ ảnh trước (ảnh máy chụp thường 5–10 MB, khách mở thiệp sẽ rất chậm): dùng https://squoosh.app, cạnh dài khoảng 1600px, lưu WebP hoặc JPG, dưới 300 KB mỗi ảnh. Ảnh HEIC của iPhone phải đổi sang JPG/WebP.
2. Chép vào `public/assets/photos/`. Đặt **trùng tên file cũ** thì xong luôn, không phải sửa code. Tên hoặc đuôi khác (ví dụ `.jpg`) thì sửa tên trong `src/app/wedding-data.ts`.

| File | Hiện ở đâu | Khung |
|---|---|---|
| `couple-garden-portrait.jpg` | Ảnh lớn đầu thiệp | dọc 2:3 |
| `couple-studio-portrait.jpg` | Ảnh chung hai bạn ở phần báo tin; góc trái dưới có chùm hoa che | dọc 2:3 |
| Bốn file `.jpg` trong `album` | Album hai cột so le | dọc 2:3 và vuông |

Ảnh đầu thiệp tự cắt cho vừa khung. Phần báo tin và album dùng khung dọc mặc định. Truyền `'square'` ở tham số thứ tư của `photo(...)` để dùng ô vuông cho ảnh cận trong album. Tham số thứ ba giữ vị trí khuôn mặt khi ảnh được cắt cho vừa khung:

```ts
hero: photo('couple-garden-portrait.jpg', 'Cô dâu chú rể đứng bên nhau trong khu vườn', '50% 10%'), // ngang 50%, dọc 10% từ trên xuống
```

Thêm hoặc bớt ảnh album: thêm hoặc xóa một dòng `photo(...)` trong `album`, khối ảnh tự ghép lại, không hở ô.

## Đổi nhạc

Chép đè `public/assets/music.mp3` (nên dưới 4 MB, MP3 96–128 kbps để điện thoại tải nhanh). Không muốn có nhạc thì để trống `musicUrl` trong `src/app/wedding-data.ts`.

## Ảnh hiện khi gửi link

Ảnh xem trước hiện dùng `public/assets/share-couple.jpg`: ảnh studio do hai bạn cung cấp, giữ nguyên JPG 599 × 898 px. Các thẻ `og:image` và `twitter:image` trong `src/index.html` trỏ tới ảnh này bằng URL đầy đủ. Cách cắt ảnh trong khung xem trước tùy ứng dụng chia sẻ.

Đổi ảnh: thay file và cập nhật kích thước, mô tả ảnh trong `src/index.html`. Đổi tên miền thì sửa URL ảnh ở cả Open Graph và Twitter. Mẫu thiệp chữ cũ (`share.jpg`, `originals/share-image.html`) vẫn giữ để tham khảo nhưng không còn được dùng cho link preview.

Các ứng dụng nhớ khung xem trước cũ. Sau khi đăng bản mới, vào https://developers.facebook.com/tools/debug/ dán link rồi bấm Scrape Again; Zalo thì dùng https://developers.zalo.me/tools/debug-sharing.

## Chỉnh nội dung

- `src/app/wedding-data.ts`: tên, gia đình, lịch, địa điểm, bản đồ, màu trang phục, QR mừng cưới và nhạc. Lịch mỗi nhà nằm trong `schedule`; ngày trên bìa và dấu trái tim lấy từ `schedule.groomCeremony`. Cập nhật `lunarText` theo thiệp in khi đổi ngày.
- Nút thêm vào Google Calendar lấy giờ và địa điểm lễ Thành Hôn. Để hiện nút chỉ đường, điền `mapUrl` vào địa điểm tương ứng trong `schedule`.
- `src/index.html`: tiêu đề và khung xem trước khi gửi link; sửa tay khi đổi tên cô dâu chú rể.
- `src/styles.scss`: màu, font và bề rộng thiệp (`--page`) nằm ở `:root` đầu file. Cỡ co giãn theo bề rộng thì dùng `var(--vw)`, đừng dùng `vw`, vì `vw` tính theo màn hình chứ không theo thiệp. Màu của lá và hoa nằm sẵn trong ảnh ở `decor/`.
- `src/app/app.component.html`: thứ tự các phần; `data-vine="left|right"` là bên cành lá chạy qua.

## Cấu trúc

```
public/assets/photos/   ảnh cưới, thay ở đây
public/assets/music.mp3 nhạc nền
public/assets/decor/    lá, hoa, đồng hoa và mép loang màu nước (mask-*)
originals/              ảnh gốc và ghi chú nguồn, không đưa lên web
src/styles.scss         màu, font, kiểu dùng chung
src/app/
  wedding-data.ts       toàn bộ nội dung
  app.component.*       thứ tự các phần, thanh truy cập nhanh, nhạc
  sections/             mỗi phần của thiệp một file, gồm cả HTML và CSS
  shared/               cành lá (vine), cánh hoa rơi (petals), hiệu ứng cuộn, tự cuộn, icon, ngày cưới
```

`npm run build` dùng cấu hình production. Font không được tải và nhúng khi build; trình duyệt tải Google Fonts lúc xem trang và có font serif/cursive dự phòng.

## Giới hạn bản demo

- Ảnh cưới hiện do hai bạn cung cấp. Ảnh AI mẫu cũ vẫn nằm trong assets nhưng không còn dùng trong thiệp. Xem danh sách tài nguyên tại `originals/ASSETS.md`.
- QR chưa thiết lập để tránh hiển thị nhầm thông tin nhận tiền.
- Dự án không sao chép mã nguồn hay tài nguyên độc quyền của website tham khảo.
