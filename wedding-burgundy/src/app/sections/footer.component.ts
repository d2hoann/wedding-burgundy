import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

/** Lời cảm ơn, khép lại bằng đồng hoa nơi cành lá mọc tới. */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <footer>
      <h2 appReveal>Cảm ơn bạn</h2>
      <p appReveal>Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi!</p>
      <img src="assets/decor/meadow.webp" alt="" width="1700" height="607" loading="lazy" />
    </footer>
  `,
  styles: `
    footer { padding-top: 36px; text-align: center; }
    h2 { padding-inline: var(--edge); font: 400 clamp(48px, 13 * var(--vw), 64px)/1.1 var(--script); color: var(--moss); }
    p { max-width: 17em; margin: 13px auto 0; padding-inline: var(--edge); color: var(--muted); }
    img { width: 100%; max-width: none; height: clamp(146px, 38 * var(--vw), 198px); margin-top: 22px; object-fit: cover; object-position: 46% 100%; }
  `
})
export class FooterComponent {}
