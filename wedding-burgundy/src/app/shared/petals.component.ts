import { Component } from '@angular/core';

/** Mỗi dòng một cánh: vị trí ngang (%), cỡ (px), thời gian rơi (giây), đã rơi được bao lâu lúc bắt đầu (giây). Thêm bớt dòng là đổi độ dày. */
const PETALS = [
  [6, 13, 23, 4], [19, 10, 28, 19], [25, 12, 25, 6], [31, 15, 21, 11], [44, 11, 26, 1],
  [58, 14, 24, 16], [70, 10, 29, 8], [76, 12, 26, 16], [82, 15, 22, 20], [94, 12, 27, 13]
] as const;

/** Vài cánh hoa rơi chậm phía sau chữ và ảnh; máy bật giảm chuyển động thì không hiện. */
@Component({
  selector: 'app-petals',
  standalone: true,
  template: `
    @for (petal of petals; track $index) {
      <i [style.left.%]="petal[0]" [style.width.px]="petal[1]" [style.--fall]="petal[2] + 's'" [style.--sway]="petal[2] / 4 + 's'" [style.--ago]="-petal[3] + 's'"></i>
    }
  `,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host { display: block; height: 100lvh; overflow: hidden; pointer-events: none; animation: show 4s ease both; }
    i { position: absolute; top: -24px; aspect-ratio: 5 / 6; opacity: 0; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 60'%3E%3CradialGradient id='g' cx='.5' cy='1' r='1'%3E%3Cstop stop-color='%23c98468'/%3E%3Cstop offset='.55' stop-color='%23e2ab91'/%3E%3Cstop offset='1' stop-color='%23efcab4'/%3E%3C/radialGradient%3E%3Cpath fill='url(%23g)' d='M25 60C9 50-1 33 2 17 4 5 15-1 24 5c10-7 22-1 24 11 3 17-7 34-23 44Z'/%3E%3C/svg%3E") center / contain no-repeat; animation: fall var(--fall) linear var(--ago) infinite, sway var(--sway) ease-in-out var(--ago) infinite alternate; }
    @keyframes show { from { opacity: 0; } }
    @keyframes fall { 12%, 70% { opacity: .7; } to { opacity: 0; translate: 0 100lvh; } }
    @keyframes sway { from { transform: translateX(-16px) rotate(-35deg) rotateX(15deg); } to { transform: translateX(20px) rotate(65deg) rotateX(55deg); } }
  `
})
export class PetalsComponent {
  readonly petals = PETALS;
}
