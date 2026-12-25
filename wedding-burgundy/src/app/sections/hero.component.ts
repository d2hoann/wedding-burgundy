import { Component } from '@angular/core';
import { WEDDING_DATE } from '../shared/wedding-date';
import { WEDDING } from '../wedding-data';

/** Đầu thiệp: ảnh cưới loang vào nền giấy như tranh màu nước, tên hai bạn và ngày cưới. */
@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <header id="home">
      <div class="photo"><img [src]="photo.src" [alt]="photo.alt" [style.object-position]="photo.focus" fetchpriority="high" /></div>
      <div class="words">
        <h1>{{ w.groom }}<span><i>&</i> {{ w.bride }}</span></h1>
        <p>{{ d.weekday }}, {{ d.dateText }}</p>
      </div>
    </header>
  `,
  styles: `
    header { position: relative; min-height: 100svh; display: flex; flex-direction: column; }
    /* Mask rộng hơn khung: chỉ mép dưới thấy vết loang, ba mép kia tràn ra ngoài. */
    .photo { flex: 1 0 60svh; position: relative; overflow: hidden; -webkit-mask: url('/assets/decor/mask-photo.webp') 50% 100% / 136% 122% no-repeat; mask: url('/assets/decor/mask-photo.webp') 50% 100% / 136% 122% no-repeat; }
    .photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: settle 4.5s cubic-bezier(.2,.6,.2,1) both; }
    .words { padding: 6px var(--edge) 34px; }
    h1 { font: 500 max(56px, 17.2 * var(--vw))/.96 var(--serif); letter-spacing: -.025em; color: var(--moss); animation: appear-soft 2.1s var(--soft) 1.1s backwards; }
    h1 span { display: block; text-align: right; animation: appear-soft 2.1s var(--soft) 1.5s backwards; }
    h1 i { font: .82em/.7 var(--script); color: var(--leaf); }
    p { margin-top: 20px; animation: appear-soft 2.1s var(--soft) 2s backwards; }
    @keyframes settle { from { transform: scale(1.1); } }
  `
})
export class HeroComponent {
  readonly w = WEDDING;
  readonly d = WEDDING_DATE;
  readonly photo = WEDDING.photos.hero;
}
