import { Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Chùm hoa cài góc ảnh: tên ảnh, cỡ, tâm lệch ngang và dọc, góc xoay (tính theo `--knot`). Vẽ từ sau ra trước. */
const KNOT = [
  ['leaf-1', .66, -.1, -.5, -98], ['leaf-4', .56, .2, -.4, -52], ['leaf-4', .6, .56, .06, 4], ['leaf-1', .5, .4, .26, 32],
  ['bud-2', .56, .5, -.2, -24], ['bloom-2', .4, .3, .12, 10], ['bloom-4', .42, -.06, -.3, 0], ['bloom-3', .58, 0, 0, 0]
] as const;

/** Lời báo tin của hai gia đình và ảnh chung của hai bạn. */
@Component({
  selector: 'app-ceremony',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="ceremony" aria-labelledby="ceremony-title">
      <div class="words">
        <h2 class="eyebrow" id="ceremony-title" appReveal>Gia đình hai bên</h2>
        <div class="hosts">
          @for (family of families; track family.side) {
            <div>
              <p class="label" appReveal>{{ family.side }}</p>
              @for (parent of family.parents; track parent) { <p appReveal>{{ parent }}</p> }
              <p class="person" appReveal>{{ family.role }}: {{ family.name }}</p>
            </div>
          }
        </div>
        <p class="lead" appReveal>Trân trọng kính mời Quý khách đến dự bữa cơm thân mật chung&nbsp;vui cùng gia đình chúng tôi.</p>
      </div>
      <div class="picture photo-reveal" appReveal>
        <div class="photo-edge"><img class="photo photo-image" [src]="photo.src" [alt]="photo.alt" [style.object-position]="photo.focus" loading="lazy" /></div>
        <div class="knot" aria-hidden="true">
          @for (item of knot; track $index) {
            <img [src]="'assets/decor/' + item[0] + '.webp'" alt="" [style.--size]="item[1]" [style.--x]="item[2]" [style.--y]="item[3]" [style.rotate]="item[4] + 'deg'" />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    section { text-align: center; }
    .eyebrow { font: 500 clamp(12px, 3.2 * var(--vw), 15px)/1.4 var(--sans); letter-spacing: .24em; text-transform: uppercase; color: var(--moss); }
    .hosts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 26px; line-height: 1.45; font-size: clamp(14px, 4.1 * var(--vw), 19px); }
    .hosts > div { display: flex; flex-direction: column; min-width: 0; padding: 3px clamp(4px, 1.5 * var(--vw), 10px); overflow-wrap: anywhere; }
    .hosts .label { padding-bottom: 7px; margin-bottom: auto; text-transform: uppercase; letter-spacing: .09em; font-size: 11px; }
    .hosts > div + div { border-left: 1px solid color-mix(in srgb, var(--leaf) 55%, transparent); }
    .person { padding-top: 8px; color: var(--muted); font-style: italic; font-size: clamp(13.5px, 3.9 * var(--vw), 18px); white-space: nowrap; }
    .lead { max-width: 24em; margin: 26px auto 0; font-size: clamp(15px, 4.4 * var(--vw), 19px); font-style: italic; color: var(--muted); }
    .picture { position: relative; max-width: 360px; margin: 20px auto 0; --knot: clamp(60px, 18 * var(--vw), 94px); }
    .photo-edge { overflow: hidden; }
    .photo { width: 100%; aspect-ratio: 599 / 898; object-fit: contain; }
    .knot { position: absolute; left: 9%; bottom: 5%; }
    .knot img { position: absolute; max-width: none; width: calc(var(--knot) * var(--size)); left: calc(var(--knot) * var(--x)); top: calc(var(--knot) * var(--y)); translate: -50% -50%; }
  `
})
export class CeremonyComponent {
  readonly knot = KNOT;
  readonly photo = WEDDING.photos.couple;
  // Bố hoặc mẹ để trống thì bỏ qua dòng đó.
  readonly families = [
    { side: 'Nhà trai', role: 'Chú rể', name: WEDDING.groomFullName, ...WEDDING.groomFamily },
    { side: 'Nhà gái', role: 'Cô dâu', name: WEDDING.brideFullName, ...WEDDING.brideFamily }
  ].map(({ side, role, name, father, mother }) => ({ side, role, name, parents: [father, mother].filter(Boolean) }));
}
