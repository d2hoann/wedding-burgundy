/** Chỉnh mọi thông tin thiệp tại đây. */
export const WEDDING = {
  groom: 'Trần Đức',
  bride: 'Đỗ Liên',
  groomFamily: { father: 'Ông Nguyễn Văn Minh', mother: 'Bà Trần Thị Hoa', address: 'Hà Nội' },
  brideFamily: { father: 'Ông Lê Văn Bình', mother: 'Bà Phạm Thị Lan', address: 'Hà Nội' },
  weddingISO: '2027-01-23T17:30:00+07:00',
  dateLabel: 'THỨ BẢY · 23 THÁNG 01 NĂM 2027',
  day: '23', month: '01', year: '2027',
  ceremonyTime: '17:30', receptionTime: '18:00',
  venue: 'Trung tâm Tiệc cưới Tràng An',
  address: 'Hà Nội, Việt Nam (địa chỉ minh họa)',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=trung+tam+tiec+cuoi+Ha+Noi',
  // Ảnh minh họa, thay bằng ảnh cưới thật của hai bạn.
  heroImage: 'assets/photo-garden.webp',
  coverImage: 'assets/photo-studio.webp',
  groomImage: 'assets/photo-groom.webp',
  brideImage: 'assets/photo-bride.webp',
  bandImage: 'assets/photo-hands.webp',
  // Album xếp theo đúng thứ tự này: ảnh 1 và 4 là ảnh dọc lớn.
  photos: [
    { src: 'assets/photo-garden.webp', alt: 'Cô dâu chú rể dạo bước trong vườn hồng' },
    { src: 'assets/photo-roses.webp', alt: 'Hoa hồng trắng trong vườn' },
    { src: 'assets/photo-bouquet.webp', alt: 'Bó hoa cưới trên tay cô dâu' },
    { src: 'assets/photo-studio.webp', alt: 'Cô dâu chú rể nhìn nhau mỉm cười' },
    { src: 'assets/photo-hands.webp', alt: 'Hai bàn tay nắm lấy nhau' },
    { src: 'assets/photo-steps.webp', alt: 'Tà váy cưới trên lối đi' }
  ],
  dressCode: [
    { name: 'Kem', hex: '#f3e9dc' },
    { name: 'Be', hex: '#d3bda6' },
    { name: 'Hồng đất', hex: '#bd978a' },
    { name: 'Olive', hex: '#9f9a78' },
    { name: 'Nâu', hex: '#7d6a5f' }
  ],
  // Sample schedule; update these times before sharing the invitation.
  schedule: [
    { time: '17:30', icon: 'arch', title: 'Đón khách', note: 'Những cái ôm và những lời chào thân thương' },
    { time: '18:00', icon: 'dish', title: 'Khai tiệc', note: 'Cùng nhau mở đầu một buổi tối đáng nhớ' },
    { time: '18:30', icon: 'rings', title: 'Nghi thức cưới', note: 'Khoảnh khắc chúng mình nói lời nguyện ước' },
    { time: '19:00', icon: 'glasses', title: 'Nâng ly chúc mừng', note: 'Gửi lời chúc cho một hành trình mới' },
    { time: '20:30', icon: 'bouquet', title: 'Lời cảm ơn', note: 'Mang theo yêu thương, hẹn ngày gặp lại' }
  ],
  // Đổi thành QR thật của hai người trước khi đăng thiệp.
  giftQrGroom: '',
  giftQrBride: '',
  musicUrl: ''
} as const;
