/**
 * Ảnh nằm trong public/assets/photos/.
 * `focus` là điểm luôn giữ lại khi ảnh bị cắt cho vừa khung: 'ngang dọc', '50% 0%' là giữa mép trên.
 * Mặt bị cắt mất đầu thì giảm số thứ hai, mất phần dưới thì tăng lên.
 */
const photo = (file: string, alt: string, focus = '50% 50%', shape: 'portrait' | 'square' = 'portrait') => ({ src: `assets/photos/${file}`, alt, focus, shape });

export interface WeddingVenue {
  name: string;
  address: string;
  mapUrl?: string;
  events: readonly { title: string; startISO: string; lunarText: string }[];
}

const january17Lunar = 'Tức ngày 10 tháng 12 năm Bính Ngọ';

/** Chỉnh mọi thông tin thiệp tại đây. Đổi tên cô dâu chú rể thì sửa thêm tiêu đề trong src/index.html. */
export const WEDDING = {
  groom: 'Trần Đức',
  bride: 'Đỗ Liên',
  groomFullName: 'Trần Ngọc Đức',
  brideFullName: 'Đỗ Thị Liên',
  // Bố hoặc mẹ đã mất thì để '' (không hiện dòng đó), hoặc ghi 'Cố phụ Nguyễn Văn Minh', 'Cố mẫu ...'.
  groomFamily: {
    father: '', mother: 'Bà Dương Thị Hồng'
  },
  brideFamily: {
    father: 'Ông Đỗ Sinh', mother: 'Bà Hồ Thị Thảo'
  },
  // Âm lịch và tên địa điểm chép theo thiệp in. mapUrl là link đến địa điểm đã xác nhận.
  schedule: {
    brideHome: {
      name: 'Tư gia nhà gái',
      address: 'Số nhà 15 - Thôn Hiệp Thuận 3 - Xã Hát Môn - Hà Nội',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=21.0701313,105.6249210',
      events: [
        { title: 'Bữa cơm thân mật', startISO: '2027-01-16T14:00:00+07:00', lunarText: 'Tức ngày 09 tháng 12 năm Bính Ngọ' },
        { title: 'Lễ Vu Quy', startISO: '2027-01-17T13:30:00+07:00', lunarText: january17Lunar }
      ]
    },
    groomMeal: {
      name: 'Nhà văn hóa thôn Tây Phụng Thượng',
      address: 'Xã Phúc Thọ - Hà Nội',
      events: [
        { title: 'Bữa cơm thân mật', startISO: '2027-01-17T08:30:00+07:00', lunarText: january17Lunar }
      ]
    },
    groomCeremony: {
      name: 'Nhà văn hóa thôn Tây Phụng Thượng',
      address: 'Xã Phúc Thọ - Hà Nội',
      mapUrl: 'https://www.google.com/maps/place/3HXJ%2BF4J+Nh%C3%A0+v%C4%83n+h%C3%B3a+th%C3%B4n+3+Ph%E1%BB%A5ng+Th%C6%B0%E1%BB%A3ng,+Ph%C3%BAc+Th%E1%BB%8D,+H%C3%A0+N%E1%BB%99i/data=!4m2!3m1!1s0x313459004d3b640f:0x27d8a85d85e109f7',
      events: [
        { title: 'Lễ Thành Hôn', startISO: '2027-01-17T14:30:00+07:00', lunarText: january17Lunar }
      ]
    }
  } satisfies Record<string, WeddingVenue>,
  // Ảnh cưới thật do hai bạn cung cấp; ảnh ngoài vườn hợp chủ đề màu nước.
  photos: {
    hero: photo('couple-garden-portrait.jpg', 'Cô dâu chú rể đứng bên nhau trong khu vườn', '50% 10%'),
    couple: photo('couple-studio-portrait.jpg', 'Cô dâu chú rể nhìn nhau trong studio', '50% 10%')
  },
  // Mỗi nhóm ảnh cùng tư thế chỉ giữ một tấm; không lặp ảnh đầu thiệp và báo tin.
  album: [
    photo('couple-studio-full.jpg', 'Ảnh cưới toàn thân của cô dâu chú rể trong studio', '50% 10%'),
    photo('couple-garden-handhold.jpg', 'Cô dâu cúi nhìn và nắm tay chú rể trong khu vườn', '50% 10%', 'square'),
    photo('couple-studio-handkiss.jpg', 'Chú rể hôn tay cô dâu trong studio'),
    photo('couple-garden-veil.jpg', 'Chú rể nâng khăn voan cho cô dâu trong khu vườn'),
    photo('couple-aodai-look.jpg', 'Cô dâu chú rể mặc áo dài trắng nhìn nhau tình tứ', '50% 15%'),
    photo('couple-aodai-sit.jpg', 'Cô dâu chú rể trong trang phục áo dài truyền thống', '50% 18%'),
    photo('couple-aodai-fan.jpg', 'Khoảnh khắc vui vẻ của cô dâu chú rể bên chiếc quạt giấy', '50% 15%'),
    photo('couple-aodai-stand.jpg', 'Cô dâu ngồi ghế bên chú rể trong tà áo dài trắng', '50% 15%'),
    photo('couple-aodai-hand.jpg', 'Cô dâu chú rể nắm tay nhau trong trang phục áo dài', '50% 15%'),
    photo('couple-aodai-portrait.jpg', 'Chân dung cô dâu chú rể mặc áo dài trắng', '50% 15%'),
    photo('bride-aodai-portrait.jpg', 'Chân dung cô dâu dịu dàng trong tà áo dài trắng', '50% 15%'),
    photo('groom-suit-cuff.jpg', 'Chú rể chỉnh tay áo vest đen lịch lãm', '50% 12%')
  ],
  dressCode: [
    { name: 'Kem', hex: '#f3e9dc' },
    { name: 'Be', hex: '#d3bda6' },
    { name: 'Hồng đất', hex: '#bd978a' },
    { name: 'Olive', hex: '#9f9a78' },
    { name: 'Nâu', hex: '#7d6a5f' }
  ],
  // Đổi thành QR thật của hai người trước khi đăng thiệp, ví dụ 'assets/photos/qr-groom.png'.
  giftQrGroom: 'assets/photos/qr-groom.png',
  giftQrBride: 'assets/photos/qr-bride.png',
  // Đổi bài: chép đè public/assets/music.mp3. Để trống ('') thì không có nhạc và ẩn nút nhạc.
  musicUrl: 'assets/music.mp3',
  // Link Web App của Google Apps Script nhận xác nhận tham dự (RSVP).
  rsvpUrl: 'https://script.google.com/macros/s/AKfycbwnYJUxNwQdwKkj300LApDquIS-Nx90UO2t0VTZPIVIJUA7NetU28oDyA-7QmgfNV8xUw/exec'
} as const;
