import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING_DATE } from '../shared/wedding-date';
import { WEDDING } from '../wedding-data';

/** Hoa nằm dưới con số ngày: tên ảnh, cỡ, lệch ngang và dọc so với giữa chùm (tính theo bề rộng chùm). */
const BLOOMS = [['bloom-2', .15, -.13, .01], ['bloom-1', .17, .13, .005], ['bloom-3', .22, 0, 0]] as const;

/** Ngày cưới: ngày giờ xếp kiểu thiệp mời trên chùm hoa, địa điểm, tuần cưới, chỉ đường và thêm lịch. */
@Component({
  selector: 'app-reception',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section aria-labelledby="reception-title">
      <div class="day" appReveal>
        <h2 id="reception-title"><span>{{ d.weekday }}</span> <strong>{{ d.day }}</strong> <span>Tháng {{ +d.month }}</span> <em>{{ d.year }}</em></h2>
        <div class="spray" aria-hidden="true">
          @for (side of ['', 'right']; track side) {
            <img [class]="'olive ' + side" src="assets/decor/branch-olive.webp" alt="" /><img [class]="'dark ' + side" src="assets/decor/branch-dark.webp" alt="" />
          }
          @for (bloom of blooms; track bloom[0]) {
            <img class="bloom" [src]="'assets/decor/' + bloom[0] + '.webp'" alt="" [style.--size]="bloom[1]" [style.--x]="bloom[2]" [style.--y]="bloom[3]" />
          }
        </div>
        <div class="times">
          <p><b>{{ d.ceremonyTime }}</b>Lễ thành hôn</p>
          <p><b>{{ w.receptionTime }}</b>Khai tiệc</p>
          @if (d.lunarText) { <p class="lunar">{{ d.lunarText }}</p> }
        </div>
      </div>
      <div class="venue">
        <h3 appReveal>{{ w.venue }}</h3>
        <p appReveal>{{ w.address }}</p>
        <!-- Tuần cưới: ngày cưới được chấm màu. -->
        <ol class="week" appReveal aria-label="Tuần cưới">
          @for (day of week; track day.name) { <li [class.wedding-day]="day.wedding"><small>{{ day.name }}</small><b>{{ day.date }}</b></li> }
        </ol>
        <div class="links" appReveal>
          <a class="button" [href]="w.mapUrl" target="_blank" rel="noopener noreferrer">Xem chỉ đường</a>
          <a class="button quiet calendar" [href]="calendarUrl" target="_blank" rel="noopener noreferrer">Thêm vào lịch</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .day { text-align: center; --spray: min(76 * var(--vw), 330px); }
    /* Thứ và tháng kẹp giữa hai đường kẻ mảnh, hai bên con số ngày. */
    h2 { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0 calc(3.6 * var(--vw)); font: italic 500 min(5.3 * var(--vw), 1.5em)/1.2 var(--serif); font-variant-numeric: lining-nums; color: var(--moss); }
    h2 span { padding: 9px 0; white-space: nowrap; border-block: 1px solid var(--leaf); }
    h2 strong { font: 500 calc(36 * var(--vw))/.8 var(--serif); font-variant-numeric: lining-nums; letter-spacing: -.05em; }
    h2 em { grid-column: 1 / -1; margin-top: 14px; font-size: 1.25em; letter-spacing: .12em; }
    /* Hai nửa cành đối xứng, gốc chụm ở giữa, ngọn cong lên ôm lấy năm cưới. */
    .spray { position: relative; height: calc(var(--spray) * .28); }
    .spray img { position: absolute; left: 50%; top: 50%; max-width: none; }
    .olive, .dark { --size: .42; --root: .07; --turn: -97deg; width: calc(var(--spray) * var(--size)); margin: calc(var(--spray) * var(--size) * -1.154) 0 0 calc(var(--spray) * var(--size) * var(--root) * -1); transform-origin: calc(var(--root) * 100%) 100%; transform: rotate(var(--turn)); }
    .dark { --size: .27; --root: .23; --turn: -112deg; }
    .right { transform: scaleX(-1) rotate(var(--turn)); }
    .bloom { width: calc(var(--spray) * var(--size)); transform: translate(calc(-50% + var(--spray) * var(--x)), calc(-50% + var(--spray) * var(--y))); }
    .times { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 8px; margin-top: 22px; line-height: 1.3; }
    .times b { display: block; font: 500 1.8em/1.1 var(--serif); font-variant-numeric: lining-nums; color: var(--moss); }
    .lunar { grid-column: 1 / -1; font-style: italic; color: var(--muted); }
    .venue { margin-top: 64px; }
    h3 { font: 500 38px/1.06 var(--serif); letter-spacing: -.01em; color: var(--moss); text-wrap: balance; }
    h3 + p { margin-top: 12px; color: var(--muted); }
    .week { display: grid; grid-template-columns: repeat(7, 1fr); margin: 34px 0 32px; padding: 0; list-style: none; text-align: center; }
    .week li { position: relative; isolation: isolate; padding: 8px 0; }
    .week small { display: block; font: 500 12px/1.6 var(--sans); color: var(--muted); }
    .week b { font-weight: 600; font-size: 1.2em; }
    .wedding-day, .week .wedding-day small { color: var(--paper); }
    .wedding-day::before { content: ''; position: absolute; inset: -6px -5px; z-index: -1; background: var(--clay); -webkit-mask: url('/assets/decor/mask-photo.webp') center / 100% 100%; mask: url('/assets/decor/mask-photo.webp') center / 100% 100%; }
    .links { display: flex; flex-wrap: wrap; gap: 10px; }
    .links .button { padding: 0 20px; }
  `
})
export class ReceptionComponent {
  readonly w = WEDDING;
  readonly d = WEDDING_DATE;
  readonly blooms = BLOOMS;
  readonly week = this.makeWeek();
  readonly calendarUrl = this.makeCalendarUrl();

  /** Bảy ngày từ thứ Hai tới Chủ nhật của tuần cưới. */
  private makeWeek(): { name: string; date: number; wedding: boolean }[] {
    const [year, month, day] = [Number(this.d.year), Number(this.d.month) - 1, Number(this.d.day)];
    const offset = (new Date(year, month, day).getDay() + 6) % 7;
    return ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((name, i) => ({ name, date: new Date(year, month, day - offset + i).getDate(), wedding: i === offset }));
  }

  private makeCalendarUrl(): string {
    const w = WEDDING;
    const start = new Date(`${this.d.year}-${this.d.month}-${this.d.day}T${w.receptionTime}:00+07:00`);
    const end = new Date(start.getTime() + 3 * 3600000);
    const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action: 'TEMPLATE', text: `Lễ cưới ${w.groom} & ${w.bride}`,
      dates: `${stamp(start)}/${stamp(end)}`, ctz: 'Asia/Ho_Chi_Minh',
      location: `${w.venue}, ${w.address}`, details: 'Hẹn gặp bạn trong ngày chung đôi của chúng mình!'
    });
  }
}
