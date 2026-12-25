import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Chùm hoa cài góc ảnh: tên ảnh, cỡ, tâm lệch ngang và dọc, góc xoay (tính theo `--knot`). Vẽ từ sau ra trước. */
const KNOT = [
  ['leaf-1', .66, -.1, -.5, -98], ['leaf-4', .56, .2, -.4, -52], ['leaf-4', .6, .56, .06, 4], ['leaf-1', .5, .4, .26, 32],
  ['bud-2', .56, .5, -.2, -24], ['bloom-2', .4, .3, .12, 10], ['bloom-4', .42, -.06, -.3, 0], ['bloom-3', .58, 0, 0, 0]
] as const;

/** Lời báo tin theo thứ tự thiệp giấy: hai gia đình, lễ thành hôn của con, ảnh chung rồi tên hai bạn. */
@Component({
  selector: 'app-ceremony',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="ceremony" aria-labelledby="ceremony-title">
      <div class="words">
        <h2 class="title" id="ceremony-title" appReveal>Hai gia đình trân&nbsp;trọng báo&nbsp;tin</h2>
        <div class="hosts" appReveal>
          @for (family of families; track family.side) {
            <div>
              <p class="label">{{ family.side }}</p>
              @for (parent of family.parents; track parent) { <p>{{ parent }}</p> }
              <p class="home">{{ family.address }}</p>
            </div>
          }
        </div>
        <p class="lead" appReveal>Lễ thành hôn của con chúng tôi</p>
      </div>
      <div class="picture" appReveal>
        <img class="photo" [src]="photo.src" [alt]="photo.alt" [style.object-position]="photo.focus" loading="lazy" />
        <div class="knot" aria-hidden="true">
          @for (item of knot; track $index) {
            <img [src]="'assets/decor/' + item[0] + '.webp'" alt="" [style.--size]="item[1]" [style.--x]="item[2]" [style.--y]="item[3]" [style.rotate]="item[4] + 'deg'" />
          }
        </div>
      </div>
      <h3 appReveal><span>{{ w.groom }}</span> <span><i>&</i> {{ w.bride }}</span></h3>
    </section>
  `,
  styles: `
    section { text-align: center; }
    .hosts { display: grid; grid-template-columns: 1fr 1fr; align-items: center; margin-top: 26px; line-height: 1.4; font-size: min(1em, 4.9 * var(--vw)); }
    .hosts > div { padding: 4px 6px; }
    .hosts > div + div { border-left: 1px solid color-mix(in srgb, var(--leaf) 55%, transparent); }
    .home { color: var(--muted); font-style: italic; }
    .lead { margin-top: 24px; font-style: italic; font-size: 1.15em; color: var(--muted); }
    .picture { position: relative; margin-top: 30px; --knot: calc(30 * var(--vw)); }
    .photo { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; -webkit-mask: url('/assets/decor/mask-photo.webp') center / 100% 100%; mask: url('/assets/decor/mask-photo.webp') center / 100% 100%; }
    .knot { position: absolute; left: 9%; bottom: 5%; }
    .knot img { position: absolute; max-width: none; width: calc(var(--knot) * var(--size)); left: calc(var(--knot) * var(--x)); top: calc(var(--knot) * var(--y)); translate: -50% -50%; }
    h3 { display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; gap: 0 .22em; margin-top: 34px; font: 400 calc(9.4 * var(--vw))/1.25 var(--script); color: var(--moss); }
    h3 i { font-style: normal; font-size: .8em; color: var(--leaf); }
  `
})
export class CeremonyComponent {
  readonly w = WEDDING;
  readonly knot = KNOT;
  readonly photo = WEDDING.photos.couple;
  // Bố hoặc mẹ để trống thì bỏ qua dòng đó.
  readonly families = [{ side: 'Nhà trai', ...WEDDING.groomFamily }, { side: 'Nhà gái', ...WEDDING.brideFamily }]
    .map(({ side, father, mother, address }) => ({ side, address, parents: [father, mother].filter(Boolean) }));
}
