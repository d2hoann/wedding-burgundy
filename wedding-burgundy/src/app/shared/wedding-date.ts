import { WEDDING } from '../wedding-data';

const timeZone = 'Asia/Ho_Chi_Minh';

export function formatWeddingDate(startISO: string) {
  const date = new Date(startISO);
  const [year, month, day] = startISO.slice(0, 10).split('-');

  return {
    day, month, year,
    time: startISO.slice(11, 16),
    weekday: date.toLocaleDateString('vi-VN', { weekday: 'long', timeZone }),
    dateText: date.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', timeZone })
  };
}

export const WEDDING_DATE = formatWeddingDate(WEDDING.schedule.groomCeremony.events[0].startISO);
