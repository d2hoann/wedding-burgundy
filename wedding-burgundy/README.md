# Wedding Invitation — Minimalism Đỏ Đậm (Angular)

Dự án Angular standalone, responsive, dựa trên phong cách thiệp cưới đỏ đô, giấy kem và dấu sáp.

## Giao diện và hiệu ứng

- Thiệp mở đầu cá nhân hóa bằng `?guest=Tên%20khách`, hoa màu nước và trái tim chuyển động.
- Phong bì chứa ảnh, hiệu ứng mở thiệp và nội dung xuất hiện khi cuộn.
- Album đổi ảnh mượt, phóng to toàn màn hình, vuốt ngang trên điện thoại; phím mũi tên đổi ảnh, Escape đóng album.
- Lịch tự đánh dấu ngày cưới, liên kết thêm lịch Google và mở chỉ đường.
- Đếm ngược, dress code, lịch trình ngày cưới và hộp quà tương tác.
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

## Chỉnh nội dung

Sửa `src/app/wedding-data.ts`:
- Tên cô dâu, chú rể, ngày cưới, gia đình, giờ tiệc, địa điểm và Google Maps.
- `coverImage` và `photos`: thay ảnh AI minh họa trong `public/assets/` bằng ảnh thực tế (jpg/webp).
- `dressCode` và `schedule`: chỉnh màu trang phục, thời gian và mô tả lịch trình mẫu.
- `giftQrGroom`, `giftQrBride`: trỏ tới QR ảnh trong `public/assets/`, ví dụ `assets/qr-groom.png`.
- `musicUrl`: đặt đường dẫn MP3, ví dụ `assets/music.mp3`; nhạc phát sau thao tác mở thiệp và có nút bật/tắt. Để trống thì không tải nhạc hoặc hiển thị nút nhạc.

`npm run build` dùng cấu hình production. Font không được tải và nhúng khi build; trình duyệt tải Google Fonts lúc xem trang và có font serif/cursive dự phòng.

## Giới hạn bản demo

- RSVP và lời chúc hiện chỉ lưu vào **localStorage của từng trình duyệt**. Đây không phải giải pháp thu thập phản hồi giữa nhiều khách. Khi triển khai thực tế, cần backend hoặc Firebase/Supabase với xác thực, giới hạn spam và chính sách xử lý dữ liệu.
- Ảnh trong bản demo được tạo bằng **AI**, không phải ảnh của cặp đôi thật. Xem prompt và danh sách tài nguyên tại `public/assets/ASSETS.md`.
- Ngày cưới/địa chỉ/tên người đều là mẫu. URL bản đồ chỉ mở tìm kiếm chung chứ chưa phải tọa độ địa điểm chính xác.
- QR chưa thiết lập để tránh hiển thị nhầm thông tin nhận tiền.
- Dự án không sao chép mã nguồn hay tài nguyên độc quyền của website tham khảo.
