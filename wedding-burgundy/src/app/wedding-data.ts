/**
 * Ảnh nằm trong public/assets/photos/.
 * `focus` là điểm luôn giữ lại khi ảnh bị cắt cho vừa khung: 'ngang dọc', '50% 0%' là giữa mép trên.
 * Mặt bị cắt mất đầu thì giảm số thứ hai, mất phần dưới thì tăng lên.
 */
const photo = (file: string, alt: string, focus = '50% 50%') => ({ src: `assets/photos/${file}`, alt, focus });

/** Chỉnh mọi thông tin thiệp tại đây. Đổi tên cô dâu chú rể thì sửa thêm tiêu đề trong src/index.html. */
export const WEDDING = {
  groom: 'Trần Đức',
  bride: 'Đỗ Liên',
  // Bố hoặc mẹ đã mất thì để '' (không hiện dòng đó), hoặc ghi 'Cố phụ Nguyễn Văn Minh', 'Cố mẫu ...'.
  groomFamily: { father: '', mother: 'Bà Trần Thị Hoa', address: 'Hà Nội' },
  brideFamily: { father: 'Ông Lê Văn Bình', mother: 'Bà Phạm Thị Lan', address: 'Hà Nội' },
  // Ngày và giờ làm lễ. Thứ, âm lịch, tuần cưới và đếm ngược đều tự tính từ dòng này.
  weddingISO: '2027-01-23T17:30:00+07:00',
  receptionTime: '18:00',
  venue: 'Trung tâm Tiệc cưới Tràng An',
  address: 'Hà Nội, Việt Nam (địa chỉ minh họa)',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=trung+tam+tiec+cuoi+Ha+Noi',
  // Ảnh minh họa, thay bằng ảnh cưới thật của hai bạn.
  photos: {
    hero: photo('hero.webp', 'Cô dâu chú rể trong vườn hồng', '50% 14%'),
    couple: photo('couple.webp', 'Cô dâu chú rể nhìn nhau mỉm cười', '50% 20%')
  },
  // Thêm bớt bao nhiêu ảnh cũng được, khối ảnh tự ghép lại.
  album: [
    photo('album-01.webp', 'Cô dâu chú rể dạo bước trong vườn hồng', '50% 25%'),
    photo('album-02.webp', 'Hoa hồng trắng trong vườn', '50% 25%'),
    photo('album-03.webp', 'Bó hoa cưới trên tay cô dâu', '50% 25%'),
    photo('album-05.webp', 'Hai bàn tay nắm lấy nhau', '0% 50%'),
    photo('album-06.webp', 'Tà váy cưới trên lối đi', '50% 25%'),
    photo('album-04.webp', 'Cô dâu ngước nhìn, mỉm cười', '50% 25%')
  ],
  dressCode: [
    { name: 'Kem', hex: '#f3e9dc' },
    { name: 'Be', hex: '#d3bda6' },
    { name: 'Hồng đất', hex: '#bd978a' },
    { name: 'Olive', hex: '#9f9a78' },
    { name: 'Nâu', hex: '#7d6a5f' }
  ],
  // Đổi thành QR thật của hai người trước khi đăng thiệp, ví dụ 'assets/photos/qr-groom.png'.
  giftQrGroom: '',
  giftQrBride: '',
  // Đổi bài: chép đè public/assets/music.mp3. Để trống ('') thì không có nhạc và ẩn nút nhạc.
  musicUrl: 'assets/music.mp3'
} as const;
