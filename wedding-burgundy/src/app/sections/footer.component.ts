import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Lời cảm ơn, khép lại bằng đồng hoa nơi cành lá mọc tới. */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <footer>
      <h2 appReveal>Cảm ơn bạn</h2>
      <p appReveal>Sự hiện diện của bạn là niềm vui lớn nhất của chúng mình trong ngày hôm ấy.</p>
      <p class="names" appReveal>{{ w.groom }} & {{ w.bride }}</p>
      <img src="assets/decor/meadow.webp" alt="" width="1700" height="607" loading="lazy" />
    </footer>
  `,
  styles: `
    footer { padding-top: 60px; text-align: center; }
    h2 { font: 400 68px/1.1 var(--script); color: var(--moss); }
    p { max-width: 14.5em; margin: 16px auto 0; color: var(--muted); }
    .names { margin-top: 26px; font-size: 1.5em; color: var(--moss); }
    img { width: 100%; max-width: none; height: 300px; margin-top: 10px; object-fit: cover; object-position: 46% 100%; }
  `
})
export class FooterComponent {
  readonly w = WEDDING;
}
