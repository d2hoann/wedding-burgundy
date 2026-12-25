# Thiệp cưới online, khu vườn màu nước (Angular)

Dự án Angular standalone. Trên máy tính, thiệp cũng hiện như trên điện thoại: một cột nằm giữa màn hình, rộng tối đa 520px. Ý tưởng xuyên suốt: một cành lá màu nước mọc dần theo tay cuộn, nối mọi phần của thiệp từ bìa tới đồng hoa ở cuối. Xanh rêu boho trên nền kem ấm.

## Giao diện và hiệu ứng

- Bìa cá nhân hóa bằng `?guest=Tên%20khách`; tán lá che bốn góc, chạm vào thì lá vén ra nhẹ nhàng rồi bìa biến mất.
- Cành lá tự tính đường đi theo vị trí từng phần, nên thêm bớt nội dung không phải vẽ lại.
- Vài cánh hoa rơi chậm phía sau chữ và ảnh; chỉnh số cánh, cỡ, tốc độ ở đầu `src/app/shared/petals.component.ts`.
- Ảnh đầu thiệp loang mép như tranh màu nước; thay ảnh nào cũng tự có mép loang.
- Chữ và ảnh hiện lên nhẹ nhàng, dòng sau nối dòng trước (`appReveal`); nhịp chỉnh ở `.reveal-ready` trong `src/styles.scss`.
- Album ghép khít thành một khối; phóng to toàn màn hình, vuốt ngang trên điện thoại, phím mũi tên đổi ảnh, Escape đóng.
- Tuần cưới, liên kết thêm lịch Google, chỉ đường, đếm ngược, màu trang phục và hộp quà.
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

1. Thu nhỏ ảnh trước (ảnh máy chụp thường 5–10 MB, khách mở thiệp sẽ rất chậm): dùng https://squoosh.app, cạnh dài khoảng 1600px, lưu WebP hoặc JPG, dưới 300 KB mỗi ảnh. Ảnh HEIC của iPhone phải đổi sang JPG/WebP.
2. Chép vào `public/assets/photos/`. Đặt **trùng tên file cũ** thì xong luôn, không phải sửa code. Tên hoặc đuôi khác (ví dụ `.jpg`) thì sửa tên trong `src/app/wedding-data.ts`.

| File | Hiện ở đâu | Khung |
|---|---|---|
| `hero.webp` | Ảnh lớn đầu thiệp | dọc 2:3 |
| `couple.webp` | Ảnh chung hai bạn ở phần báo tin; góc trái dưới có chùm hoa che | dọc 4:5 |
| `album-01.webp` … | Album, theo thứ tự trong `album`; ảnh đầu hiện lớn nhất | dọc hoặc ngang |

Ảnh tỉ lệ nào cũng được, khung tự cắt. Nếu mất đầu hay lệch người, thêm điểm giữ lại ở tham số thứ ba:

```ts
hero: photo('hero.webp', 'Cô dâu chú rể trong vườn hồng', '50% 14%'), // ngang 50%, dọc 14% từ trên xuống
```

Thêm hoặc bớt ảnh album: thêm hoặc xóa một dòng `photo(...)` trong `album`, khối ảnh tự ghép lại, không hở ô.

## Đổi nhạc

Chép đè `public/assets/music.mp3` (nên dưới 4 MB, MP3 96–128 kbps để điện thoại tải nhanh). Không muốn có nhạc thì để trống `musicUrl` trong `src/app/wedding-data.ts`.

## Ảnh hiện khi gửi link

Messenger, Zalo, Facebook hiện `public/assets/share.jpg` (1200 × 630) khi khách nhận link. Tên và ngày nằm sẵn trong ảnh nên đổi tên, ngày hoặc tên miền thì:

1. Sửa chữ trong `originals/share-image.html`.
2. Chụp lại (PowerShell, đứng ở thư mục dự án):

   ```powershell
   & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --hide-scrollbars --window-size=1200,630 --virtual-time-budget=8000 --screenshot="$PWD\public\assets\share.jpg" "$PWD\originals\share-image.html"
   ```

3. Sửa các thẻ `og:` trong `src/index.html`.

Các ứng dụng nhớ khung xem trước cũ. Sau khi đăng bản mới, vào https://developers.facebook.com/tools/debug/ dán link rồi bấm Scrape Again; Zalo thì dùng https://developers.zalo.me/tools/debug-sharing.

## Chỉnh nội dung

- `src/app/wedding-data.ts`: tên, gia đình, ngày giờ, địa điểm, bản đồ, màu trang phục, QR mừng cưới, nhạc. Ngày cưới chỉ sửa ở `weddingISO`; thứ, âm lịch, tuần cưới và đếm ngược tự tính theo.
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

- Ảnh trong bản demo được tạo bằng **AI**, không phải ảnh của cặp đôi thật. Xem prompt và danh sách tài nguyên tại `originals/ASSETS.md`.
- Ngày cưới/địa chỉ/tên người đều là mẫu. URL bản đồ chỉ mở tìm kiếm chung chứ chưa phải tọa độ địa điểm chính xác.
- QR chưa thiết lập để tránh hiển thị nhầm thông tin nhận tiền.
- Dự án không sao chép mã nguồn hay tài nguyên độc quyền của website tham khảo.
