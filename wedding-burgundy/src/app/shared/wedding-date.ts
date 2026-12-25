import { WEDDING } from '../wedding-data';

const timeZone = 'Asia/Ho_Chi_Minh';
const date = new Date(WEDDING.weddingISO);
const [year, month, day] = WEDDING.weddingISO.slice(0, 10).split('-');

/** Mọi cách hiển thị ngày cưới, tính từ `weddingISO`. */
export const WEDDING_DATE = {
  date, day, month, year,
  ceremonyTime: WEDDING.weddingISO.slice(11, 16),
  weekday: date.toLocaleDateString('vi-VN', { weekday: 'long', timeZone }),
  dateText: date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', timeZone }),
  lunarText: makeLunarText()
};

function makeLunarText(): string {
  // shortcut: âm lịch Trung Quốc có sẵn trong trình duyệt, thay bằng lịch Việt nếu cưới đúng tháng hai lịch lệch nhau.
  const parts = new Intl.DateTimeFormat('en-u-ca-chinese', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone }).formatToParts(date);
  const part = (type: string) => parseInt(parts.find(item => (item.type as string) === type)?.value ?? '', 10);
  const [lunarDay, lunarMonth, lunarYear] = [part('day'), part('month'), part('relatedYear')];
  if (![lunarDay, lunarMonth, lunarYear].every(Number.isFinite)) return '';
  const can = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'][(lunarYear - 4) % 10];
  const chi = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'][(lunarYear - 4) % 12];
  return `Tức ngày ${lunarDay} tháng ${lunarMonth} năm ${can} ${chi}`;
}
