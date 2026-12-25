import { Component, OnDestroy, computed, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING_DATE } from '../shared/wedding-date';

/** Đếm ngược: số ngày thật lớn, giờ phút giây chạy bên dưới. */
@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section aria-labelledby="countdown-title">
      @if (left() >= 0) {
        <h2 class="title" id="countdown-title" appReveal>Còn <strong>{{ days() }}</strong> ngày nữa</h2>
        <p class="clock" role="timer" appReveal>{{ clock() }}</p>
      } @else {
        <h2 class="title" id="countdown-title">Ngày chung đôi đã đến</h2>
      }
    </section>
  `,
  styles: `
    h2 { line-height: 1; }
    strong { display: block; font: 500 190px/.8 var(--serif); font-variant-numeric: lining-nums; letter-spacing: -.05em; margin: .08em 0 .08em -.04em; color: var(--leaf); }
    .clock { margin-top: 18px; font-size: 1.25em; font-style: italic; font-variant-numeric: lining-nums tabular-nums; color: var(--muted); }
  `
})
export class CountdownComponent implements OnDestroy {
  readonly left = signal(this.secondsLeft());
  readonly days = computed(() => Math.floor(this.left() / 86400));
  readonly clock = computed(() => {
    const pad = (value: number) => String(Math.floor(value)).padStart(2, '0');
    return `${pad(this.left() / 3600 % 24)} giờ ${pad(this.left() / 60 % 60)} phút ${pad(this.left() % 60)} giây`;
  });
  private readonly timer = setInterval(() => this.left.set(this.secondsLeft()), 1000);

  ngOnDestroy(): void { clearInterval(this.timer); }

  private secondsLeft(): number { return Math.floor((WEDDING_DATE.date.getTime() - Date.now()) / 1000); }
}
