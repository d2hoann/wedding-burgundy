import { Component, afterNextRender, input, output, signal } from '@angular/core';
import { GUEST_NAME } from '../shared/page-url';
import { WEDDING_DATE } from '../shared/wedding-date';
import { WEDDING } from '../wedding-data';

/**
 * `branches`: tên ảnh, cỡ, góc xoay quanh gốc cành. Gốc nằm ở góc màn hình.
 * `flowers`: tên ảnh, cỡ, tâm hoa cách góc màn hình bao xa theo chiều ngang và dọc.
 */
const CORNERS = [
  { at: 'bottom left', branches: [['fern', .92, -34], ['olive', 1, 6], ['dark', .98, 24], ['euca', .8, 46]], flowers: [['bloom-2', .17, .5, .4], ['bloom-3', .28, .15, .43], ['bloom-4', .36, .33, .25]] },
  { at: 'bottom right', branches: [['olive', 1.02, -32], ['euca', 1.04, -4], ['fern', .84, 26], ['dark', .86, 44]], flowers: [['bloom-2', .15, .42, .33], ['bloom-1', .27, .24, .2]] },
  { at: 'top left', branches: [['euca', .86, -30], ['dark', .92, -2], ['olive', .9, 32]], flowers: [['bloom-2', .18, .27, .3]] },
  { at: 'top right', branches: [['dark', .84, -34], ['olive', 1.08, 0], ['fern', .8, 34]], flowers: [['bloom-4', .23, .44, .18], ['bloom-1', .31, .22, .3]] }
] as const;

/** Bìa thiệp: tán lá che bốn góc, chạm vào thì lá vén ra nhẹ nhàng rồi bìa biến mất. */
@Component({
  selector: 'app-cover',
  standalone: true,
  template: `
    <section class="cover" [class.is-opening]="opening()" (click)="open.emit()" aria-label="Lời mời đám cưới">
      @for (corner of corners; track corner.at) {
        <div [class]="'corner ' + corner.at" aria-hidden="true">
          @for (branch of corner.branches; track branch[0]) {
            <img [class]="branch[0]" [src]="'assets/decor/branch-' + branch[0] + '.webp'" alt="" [style.--size]="branch[1]" [style.--angle]="branch[2] + 'deg'" [style.--i]="$index" />
          }
          @for (flower of corner.flowers; track flower[0]) {
            <img class="flower" [src]="'assets/decor/' + flower[0] + '.webp'" alt="" [style.--size]="flower[1]" [style.--x]="flower[2]" [style.--y]="flower[3]" [style.--i]="$index" />
          }
        </div>
      }
      <div class="words" [class.ready]="ready()">
        <h1>{{ w.groom }}<span><i>&</i> {{ w.bride }}</span></h1>
        <p class="date">{{ d.weekday }}, {{ d.day }}.{{ d.month }}.{{ d.year }}</p>
        <p class="to">Trân trọng kính mời<b>{{ guest || 'Bạn và gia đình' }}</b></p>
        <!-- Click nổi lên section, nên chạm chỗ nào trên bìa cũng mở được. -->
        <button type="button" class="button" [disabled]="opening()">Mở thiệp</button>
      </div>
    </section>
  `,
  styles: `
    .cover { position: fixed; inset: 0; max-width: var(--page); margin: 0 auto; z-index: 20; display: grid; place-items: center; overflow: hidden; cursor: pointer; background: var(--paper); transition: background-color 1.5s ease .7s; --unit: min(51 * var(--vw), 23svh); }
    .words { position: relative; text-align: center; padding: 14px; max-width: calc(88 * var(--vw)); transition: opacity 1s ease; }
    /* Từng dòng hiện nhẹ lên sau khi font tải xong. */
    .words:not(.ready) { visibility: hidden; }
    .ready > *, .ready h1 span { animation: appear-soft 1.9s var(--soft) backwards; }
    .ready h1 span { animation-delay: .3s; }
    .ready .date { animation-delay: .65s; }
    .ready .to { animation-delay: .95s; }
    .ready .button { animation-delay: 1.25s; }
    h1 { font: 400 clamp(46px, min(15.5 * var(--vw), 10.5svh), 78px)/1.25 var(--script); letter-spacing: 0; color: var(--moss); }
    h1 span { display: block; }
    h1 i { margin-right: .14em; font: .78em/.8 var(--script); color: var(--leaf); }
    .date { margin-top: 16px; font-size: 1.05em; }
    .to { margin: clamp(20px, 4svh, 34px) 0 20px; font-style: italic; color: var(--muted); }
    .to b { display: block; font: 600 1.35em/1.25 var(--serif); color: var(--text); overflow-wrap: anywhere; text-wrap: balance; }

    /* Vẽ cho góc trái dưới, ba góc kia lật lại. */
    .corner { position: absolute; width: 0; height: 0; }
    .bottom { bottom: -14px; }
    /* Lá che phần trên và dưới, chừa chữ ở giữa. */
    .top { top: -14px; --unit: min(43 * var(--vw), 19svh); }
    .left { left: -14px; }
    .right { right: -14px; }
    .bottom.right { transform: scaleX(-1); }
    .top.left { transform: scaleY(-1); }
    .top.right { transform: scale(-1); }
    .corner img { position: absolute; left: calc(var(--root) * var(--unit) * var(--size) * -1); bottom: 0; width: calc(var(--unit) * var(--size)); max-width: none; transform-origin: calc(var(--root) * 100%) 100%; transform: rotate(var(--angle)); transition: transform 2.7s cubic-bezier(.45,.02,.25,1) calc(var(--i) * .1s); animation: sway calc(7s + var(--i) * 1.3s) ease-in-out infinite; --root: .07; }
    .corner .dark { --root: .23; }
    .corner .fern { --root: .115; }
    .corner .flower { left: calc(var(--unit) * (var(--x) - var(--size) / 2)); bottom: calc(var(--unit) * (var(--y) - var(--size) / 2)); transform: none; transform-origin: center; }
    @keyframes sway { 50% { rotate: 1.6deg; } }

    .is-opening { background-color: transparent; pointer-events: none; }
    .is-opening .words { opacity: 0; }
    .is-opening .corner img { transform: translate(-95%, 62%) rotate(calc(var(--angle) - 26deg)); }
    .is-opening .corner .flower { transform: translate(calc(var(--unit) * -.85), calc(var(--unit) * .75)) rotate(-24deg); }
  `
})
export class CoverComponent {
  readonly opening = input(false);
  readonly open = output();
  readonly w = WEDDING;
  readonly d = WEDDING_DATE;
  readonly guest = GUEST_NAME;
  readonly corners = CORNERS;
  readonly ready = signal(false);

  constructor() {
    // Đợi font tải xong mới hiện chữ để dấu tiếng Việt không bị nhảy; mạng chậm thì chờ tối đa 2 giây.
    afterNextRender(() => Promise.race([document.fonts.ready, new Promise(done => setTimeout(done, 2000))]).then(() => this.ready.set(true)));
  }
}
