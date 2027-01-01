import { Component, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Mừng cưới: bấm nút để hiện mã QR của từng người. */
@Component({
  selector: 'app-gift',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section aria-labelledby="gift-title">
      <h2 class="title" id="gift-title" appReveal>Hộp quà mừng</h2>
      <p appReveal>Bạn tới chung vui đã là món quà rồi. Nếu ở xa, bạn có thể gửi lời chúc phúc tại đây.</p>
      <button type="button" class="button" appReveal (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="gift-panel">{{ open() ? 'Đóng lại' : 'Mở hộp quà' }}</button>
      <div class="codes" id="gift-panel" [hidden]="!open()">
        @for (person of people; track person.role) {
          <figure>
            @if (person.qr) { <img [src]="person.qr" [alt]="'Mã QR mừng cưới ' + person.name" width="220" height="220" /> } @else { <p>Mã QR sẽ được cập nhật sau</p> }
            <figcaption>{{ person.name }}<span class="label">{{ person.role }}</span></figcaption>
          </figure>
        }
      </div>
    </section>
  `,
  styles: `
    section { text-align: center; }
    section > p { margin: 13px auto 20px; max-width: 22em; color: var(--muted); }
    .codes:not([hidden]) { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; margin-top: 26px; animation: unfold .8s ease both; }
    figure { flex: 1 1 150px; max-width: 220px; margin: 0; }
    figure img, figure p { width: 100%; height: auto; aspect-ratio: 1; background: #fff; }
    figure img { object-fit: contain; padding: 10px; }
    figure p { display: grid; place-items: center; padding: 16px; font-style: italic; color: var(--muted); }
    figcaption { margin-top: 12px; font: 500 28px/1.2 var(--serif); color: var(--moss); }
    figcaption span { display: block; }
    @keyframes unfold { from { opacity: 0; transform: translateY(20px); } }
  `
})
export class GiftComponent {
  readonly open = signal(false);
  readonly people = [
    { role: 'Chú rể', name: WEDDING.groom, qr: WEDDING.giftQrGroom },
    { role: 'Cô dâu', name: WEDDING.bride, qr: WEDDING.giftQrBride }
  ];
}
