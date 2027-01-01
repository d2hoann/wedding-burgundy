import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING_DATE } from '../shared/wedding-date';
import { WEDDING } from '../wedding-data';

/** Hoa nằm dưới con số ngày: tên ảnh, cỡ, lệch ngang và dọc so với giữa chùm (tính theo bề rộng chùm). */
const BLOOMS = [['bloom-2', .15, -.13, .01], ['bloom-1', .17, .13, .005], ['bloom-3', .22, 0, 0]] as const;

/** Ngày giờ, lịch tháng đánh dấu ngày cưới và thêm lịch. */
@Component({
  selector: 'app-reception',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section aria-labelledby="reception-title">
      <div class="day">
        <h2 id="reception-title" appReveal><span>{{ d.weekday }}</span> <strong>{{ d.day }}</strong> <span>Tháng {{ +d.month }}</span> <em>{{ d.year }}</em></h2>
        <div class="spray" aria-hidden="true">
          @for (side of ['', 'right']; track side) {
            <img [class]="'olive ' + side" src="assets/decor/branch-olive.webp" alt="" /><img [class]="'dark ' + side" src="assets/decor/branch-dark.webp" alt="" />
          }
          @for (bloom of blooms; track bloom[0]) {
            <img class="bloom" [src]="'assets/decor/' + bloom[0] + '.webp'" alt="" [style.--size]="bloom[1]" [style.--x]="bloom[2]" [style.--y]="bloom[3]" />
          }
        </div>
        <p class="lunar" appReveal>({{ ceremony.lunarText }})</p>
      </div>
      <div class="month-calendar">
        <div class="month" appReveal role="group" aria-labelledby="calendar-month-title">
          <h3 id="calendar-month-title">Tháng {{ +d.month }} · {{ d.year }}</h3>
          <div class="weekdays" aria-hidden="true">
            @for (weekday of weekdays; track weekday) { <span>{{ weekday }}</span> }
          </div>
          <div class="month-days">
            @for (day of monthDays; track $index) {
              <span class="calendar-day" [class.wedding-day]="day === +d.day" [attr.aria-hidden]="day === null ? 'true' : null" [attr.aria-label]="day === +d.day ? 'Ngày cưới: ' + d.dateText : day === null ? null : 'Ngày ' + day + ' tháng ' + (+d.month)">
                @if (day === +d.day) {
                  <svg class="day-heart" viewBox="0 0 40 38" aria-hidden="true"><path d="M20 35C16 32 3 24 3 13C3 3 15 1 20 9C25 1 37 3 37 13C37 24 24 32 20 35Z" /></svg>
                }
                <span>{{ day }}</span>
              </span>
            }
          </div>
        </div>
        <div class="links" appReveal>
          <a class="button quiet" [href]="calendarUrl" target="_blank" rel="noopener noreferrer">Thêm lễ Thành Hôn vào lịch</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .day { text-align: center; --spray: min(55 * var(--vw), 238px); }
    /* Thứ và tháng kẹp giữa hai đường kẻ mảnh, hai bên con số ngày. */
    h2 { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0 clamp(9px, 3.6 * var(--vw), 16px); max-width: 370px; margin-inline: auto; font: italic 500 clamp(18px, 5.3 * var(--vw), 25px)/1.2 var(--serif); font-variant-numeric: lining-nums; color: var(--moss); }
    h2 span { padding: 9px 0; white-space: nowrap; border-block: 1px solid var(--leaf); }
    h2 strong { font: 500 clamp(86px, 26 * var(--vw), 128px)/.9 var(--serif); font-variant-numeric: lining-nums; letter-spacing: -.05em; }
    h2 em { grid-column: 1 / -1; margin-top: 9px; font-size: 1.15em; letter-spacing: .12em; }
    /* Hai nửa cành đối xứng, gốc chụm ở giữa, ngọn cong lên ôm lấy năm cưới. */
    .spray { position: relative; height: calc(var(--spray) * .28); }
    .spray img { position: absolute; left: 50%; top: 50%; max-width: none; }
    .olive, .dark { --size: .42; --root: .07; --turn: -97deg; width: calc(var(--spray) * var(--size)); margin: calc(var(--spray) * var(--size) * -1.154) 0 0 calc(var(--spray) * var(--size) * var(--root) * -1); transform-origin: calc(var(--root) * 100%) 100%; transform: rotate(var(--turn)); }
    .dark { --size: .27; --root: .23; --turn: -112deg; }
    .right { transform: scaleX(-1) rotate(var(--turn)); }
    .bloom { width: calc(var(--spray) * var(--size)); transform: translate(calc(-50% + var(--spray) * var(--x)), calc(-50% + var(--spray) * var(--y))); }
    .lunar { margin-top: 14px; font-style: italic; color: var(--muted); }
    .month-calendar { max-width: 370px; margin: 24px auto 0; padding: 20px clamp(12px, 4 * var(--vw), 24px); border: 1px solid color-mix(in srgb, var(--leaf) 27%, transparent); border-radius: 14px; background: color-mix(in srgb, var(--paper) 75%, white); }
    .month { text-align: center; }
    h3 { margin-bottom: 14px; font: 500 27px/1.2 var(--serif); color: var(--moss); }
    .weekdays, .month-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
    .weekdays { margin-bottom: 10px; font: 600 11px/1.5 var(--sans); color: var(--muted); }
    .month-days { row-gap: 2px; }
    .calendar-day { display: grid; place-items: center; position: relative; min-height: 38px; font: 500 19px/1 var(--serif); font-variant-numeric: lining-nums tabular-nums; }
    .calendar-day > span { position: relative; z-index: 1; }
    .wedding-day { color: var(--paper); font-weight: 700; }
    .day-heart { position: absolute; width: min(40px, 100%); height: 38px; fill: var(--clay); }
    .links { display: flex; justify-content: center; margin-top: 16px; }
    .links .button { min-height: 44px; padding: 8px 14px; text-align: center; }
  `
})
export class ReceptionComponent {
  readonly d = WEDDING_DATE;
  readonly ceremony = WEDDING.schedule.groomCeremony.events[0];
  readonly blooms = BLOOMS;
  readonly weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  readonly monthDays = this.makeMonth();
  readonly calendarUrl = this.makeCalendarUrl();

  /** Lịch tháng bắt đầu từ thứ Hai, số ngày tự tính cả tháng Hai năm nhuận. */
  private makeMonth(): (number | null)[] {
    const year = Number(this.d.year);
    const month = Number(this.d.month) - 1;
    const offset = (new Date(year, month, 1).getDay() + 6) % 7;
    const length = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [
      ...Array<null>(offset).fill(null),
      ...Array.from({ length }, (_, index) => index + 1)
    ];
    while (cells.length % 7) cells.push(null);
    return cells;
  }

  private makeCalendarUrl(): string {
    const { groom, bride, schedule: { groomCeremony } } = WEDDING;
    const stamp = new Date(this.ceremony.startISO).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action: 'TEMPLATE', text: `${this.ceremony.title} – ${groom} & ${bride}`,
      dates: `${stamp}/${stamp}`, ctz: 'Asia/Ho_Chi_Minh',
      location: `${groomCeremony.name}, ${groomCeremony.address}`,
      details: this.ceremony.lunarText
    });
  }
}
