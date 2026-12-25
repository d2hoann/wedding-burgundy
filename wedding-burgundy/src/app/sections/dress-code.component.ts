import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Trang phục: mỗi màu là một vệt màu nước. */
@Component({
  selector: 'app-dress-code',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section aria-labelledby="dress-title">
      <h2 class="title" id="dress-title" appReveal>Trang phục hôm ấy</h2>
      <p appReveal>Nếu được, bạn chọn giúp chúng mình một trong những màu này nhé.</p>
      <ul appReveal>@for (color of colors; track color.name) { <li><span><i class="wash" [style.background-color]="color.hex"></i></span>{{ color.name }}</li> }</ul>
    </section>
  `,
  styles: `
    p { margin-top: 16px; max-width: 24em; color: var(--muted); }
    ul { display: flex; margin: 36px 0 0; padding: 0; list-style: none; }
    li { flex: 1 1 0; min-width: 0; text-align: center; font-size: .9em; line-height: 1.3; }
    /* Viền mảnh để màu sáng vẫn nổi trên nền giấy. */
    span { display: block; margin: 0 -14%; filter: drop-shadow(0 0 1px #5b614999); }
    i { display: block; height: 130px; }
    li:nth-child(odd) span { rotate: -4deg; }
    li:nth-child(even) span { rotate: 5deg; translate: 0 14px; }
    li:nth-child(even) i { transform: scaleX(-1); }
    li { display: flex; flex-direction: column; gap: 22px; }
  `
})
export class DressCodeComponent {
  readonly colors = WEDDING.dressCode;
}
