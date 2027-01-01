import { Component } from '@angular/core';
import { WEDDING } from '../wedding-data';

/** Đầu thiệp: ảnh cưới loang vào nền giấy như tranh màu nước và tên hai bạn. */
@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <header id="home">
      <div class="photo"><img [src]="photo.src" [alt]="photo.alt" [style.object-position]="photo.focus" fetchpriority="high" /></div>
      <div class="words">
        <p class="overline" lang="en">The wedding of</p>
        <h1><span>{{ w.groom }}</span> <i>&amp;</i> <span>{{ w.bride }}</span></h1>
      </div>
    </header>
  `,
  styles: `
    header { text-align: center; }
    /* Chỉ loang mép dưới, giữ rõ đầu và hai bên nhân vật. */
    .photo { position: relative; aspect-ratio: 10 / 12; max-height: 70svh; overflow: hidden; -webkit-mask: url('/assets/decor/mask-photo.webp') 50% 100% / 136% 122% no-repeat; mask: url('/assets/decor/mask-photo.webp') 50% 100% / 136% 122% no-repeat; }
    .photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: settle 4.5s cubic-bezier(.2,.6,.2,1) both; }
    .words { padding: 10px clamp(14px, 4 * var(--vw), 26px) 32px; }
    .overline { margin-bottom: 12px; font: 600 clamp(10px, 2.9 * var(--vw), 13px)/1.35 var(--serif); letter-spacing: .24em; text-transform: uppercase; color: var(--muted); animation: appear-soft 1.6s var(--soft) .45s backwards; }
    h1 { font: 400 clamp(40px, 11.4 * var(--vw), 60px)/1.25 var(--script); letter-spacing: 0; color: var(--moss); text-wrap: balance; }
    h1 span { display: inline-block; animation: appear-soft 1.8s var(--soft) .8s backwards; }
    h1 i { display: inline-block; margin-inline: .14em .18em; font: italic 500 .88em/.8 var(--display); color: var(--leaf); vertical-align: 0; animation: appear-soft 1.6s var(--soft) 1.05s backwards; }
    h1 span:last-of-type { animation-delay: 1.25s; }
    @keyframes settle { from { transform: scale(1.045); } }
    @media (prefers-reduced-motion: reduce) { .overline, h1 span, h1 i, .photo img { animation: none; } }
  `
})
export class HeroComponent {
  readonly w = WEDDING;
  readonly photo = WEDDING.photos.hero;
}
