/** Chỉnh mọi thông tin thiệp tại đây. */
export const WEDDING = {
  groom: 'Trần Đức',
  bride: 'Đỗ Liên',
  groomFamily: { father: 'Ông Nguyễn Văn Minh', mother: 'Bà Trần Thị Hoa', address: 'Hà Nội' },
  brideFamily: { father: 'Ông Lê Văn Bình', mother: 'Bà Phạm Thị Lan', address: 'Hà Nội' },
  weddingISO: '2026-12-20T17:30:00+07:00',
  dateLabel: 'CHỦ NHẬT · 20 THÁNG 12 NĂM 2026',
  day: '20', month: '12', year: '2026',
  ceremonyTime: '17:30', receptionTime: '18:00',
  venue: 'Trung tâm Tiệc cưới Tràng An',
  address: 'Hà Nội, Việt Nam (địa chỉ minh họa)',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=trung+tam+tiec+cuoi+Ha+Noi',
  // Images generated for this demo; replace with your own wedding photos.
  coverImage: 'assets/wedding-portrait.webp',
  photos: ['assets/wedding-portrait.webp', 'assets/wedding-garden.webp'],
  dressCode: [
    { name: 'Đỏ đô', hex: '#681b2e' },
    { name: 'Kem', hex: '#e9d8bc' },
    { name: 'Trắng ngà', hex: '#fdf9ef' },
    { name: 'Đen', hex: '#30292a' }
  ],
  // Sample schedule; update these times before sharing the invitation.
  schedule: [
    { time: '17:30', icon: '❦', title: 'Đón khách', note: 'Những cái ôm và những lời chào thân thương' },
    { time: '18:00', icon: '♧', title: 'Khai tiệc', note: 'Cùng nhau mở đầu một buổi tối đáng nhớ' },
    { time: '18:30', icon: '♡', title: 'Nghi thức cưới', note: 'Khoảnh khắc chúng mình nói lời nguyện ước' },
    { time: '19:00', icon: '♢', title: 'Nâng ly chúc mừng', note: 'Gửi lời chúc cho một hành trình mới' },
    { time: '20:30', icon: '✧', title: 'Lời cảm ơn', note: 'Mang theo yêu thương, hẹn ngày gặp lại' }
  ],
  // Đổi thành QR thật của hai người trước khi đăng thiệp.
  giftQrGroom: '',
  giftQrBride: '',
  musicUrl: ''
} as const;
