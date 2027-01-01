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
    section { text-align: center; }
    p { margin: 13px auto 0; max-width: 22em; color: var(--muted); }
    ul { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; max-width: 375px; margin: 23px auto 0; padding: 0; list-style: none; }
    li { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: clamp(15px, 4.4 * var(--vw), 18px); line-height: 1.15; }
    /* Viền mảnh để màu sáng vẫn nổi trên nền giấy. */
    span { display: block; width: 90%; margin-inline: auto; filter: drop-shadow(0 0 1px #5b614999); }
    i { display: block; height: clamp(52px, 17 * var(--vw), 78px); }
    li:nth-child(odd) span { rotate: -4deg; }
    li:nth-child(even) span { rotate: 5deg; }
    li:nth-child(even) i { transform: scaleX(-1); }
  `
})
export class DressCodeComponent {
  readonly colors = WEDDING.dressCode;
}
