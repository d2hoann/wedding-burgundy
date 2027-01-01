import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, OnDestroy, afterNextRender, inject, signal } from '@angular/core';

type Point = [number, number];
/** `at`: mọc tới đốt thứ mấy của cành thì lá hoặc hoa này hiện ra. */
interface Sprig { at: number; image: string; size: number; place: string; flower: boolean; }

/** Chùm hoa nở ở khoảng trống giữa hai phần, thay phiên một chùm đầy, một chùm nhỏ. Vị trí và cỡ tính theo cỡ bông chính. */
const LEAVES = [[-158, 1], [-118, .8], [-38, .95], [22, .85], [66, .75], [152, .95]] as const;
const FULL = [[-.56, .2, .66], [.5, -.24, .54], [0, 0, 1]] as const;
const SMALL = [[.46, .16, .5], [0, 0, .82]] as const;
const KINDS = [['bloom-3', 'bloom-2', 'bloom-4'], ['bloom-2', 'bloom-1'], ['bloom-1', 'bloom-4', 'bloom-3'], ['bloom-2', 'bloom-4'], ['bloom-4', 'bloom-2', 'bloom-1'], ['bloom-1', 'bloom-3']] as const;
// Hoa nhỏ dọc lề, cách nhau khoảng 12 đốt cành (~288px).
const EDGE_FLOWER_EVERY = 12;
const EDGE_FLOWER_MAX = 36;

/**
 * Cành lá màu nước chạy dọc cả thiệp và mọc dần theo tay cuộn.
 * Đường đi tự tính từ vị trí các phần có `data-vine="left|right"`, nên thêm bớt nội dung không phải vẽ lại.
 */
@Component({
  selector: 'app-vine',
  standalone: true,
  template: `
    <svg aria-hidden="true" [attr.width]="width()" [attr.height]="height()">
      @for (stem of stems(); track $index) {
        <path [attr.d]="stem" [class.grown]="$index < grown()" pathLength="1" />
      }
      @for (sprig of sprigs(); track $index) {
        <g [attr.transform]="sprig.place"><image [class.flower]="sprig.flower" [class.grown]="sprig.at < grown()" [attr.href]="sprig.image" [attr.x]="sprig.flower ? -sprig.size / 2 : 0" [attr.y]="-sprig.size / 2" [attr.width]="sprig.size" [attr.height]="sprig.size" /></g>
      }
    </svg>
  `,
  styles: `
    :host { display: block; pointer-events: none; }
    svg { display: block; overflow: visible; }
    path { fill: none; opacity: 0; stroke: #6a6a3d; stroke-width: 1.5; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .35s linear; }
    path:first-child { stroke-width: 1; }
    image { transform: scale(0); transition: transform 1s cubic-bezier(.2,.8,.3,1) .15s; }
    path.grown { opacity: 1; stroke-dashoffset: 0; }
    /* Hoa nở chậm hơn lá. */
    .flower { opacity: 0; transform: scale(.55) rotate(-14deg); transition: opacity 1.6s ease .35s, transform 2.2s cubic-bezier(.2,.7,.2,1) .35s; }
    image.grown { opacity: 1; transform: none; }
  `
})
export class VineComponent implements OnDestroy {
  readonly stems = signal<string[]>([]);
  readonly sprigs = signal<Sprig[]>([]);
  readonly grown = signal(0);
  readonly width = signal(0);
  readonly height = signal(0);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly view = inject(DOCUMENT).defaultView!;
  private tops: number[] = [];
  private readonly resize = new ResizeObserver(() => this.draw());
  private readonly onScroll = () => this.grow();

  constructor() {
    afterNextRender(() => {
      this.resize.observe(this.host.parentElement!);
      this.view.addEventListener('scroll', this.onScroll, { passive: true });
    });
  }

  ngOnDestroy(): void {
    this.resize.disconnect();
    this.view.removeEventListener('scroll', this.onScroll);
  }

  private grow(): void {
    const still = this.view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const page = this.host.getBoundingClientRect();
    const atEnd = page.bottom <= this.view.innerHeight + 40;
    const limit = still || atEnd ? Infinity : this.view.innerHeight * .78 - page.top;
    const next = this.tops.findIndex(top => top > limit);
    // Đã mọc rồi thì giữ nguyên khi cuộn ngược lên.
    this.grown.update(now => Math.max(now, next < 0 ? this.tops.length : next));
  }

  private draw(): void {
    const page = this.host.parentElement!;
    const [w, h] = [page.clientWidth, page.clientHeight];
    const [margin, bend, sway] = [5, 62, 12];
    const sections = Array.from(page.querySelectorAll<HTMLElement>(':scope > [data-vine]'));
    if (!sections.length) return;

    // Ngẫu nhiên nhưng cố định, để vẽ lại vẫn ra đúng cành cũ.
    const random = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
    // Mỗi phần: uốn lượn dọc theo lề, nhịp dài ngắn không đều; giữa hai phần: vắt ngang sang lề kia.
    const x = (el: HTMLElement) => el.dataset['vine'] === 'left' ? margin : w - margin;
    const first = sections[0];
    // Đoạn mở đầu vắt ngang dưới ngày cưới rồi rủ xuống lề của phần báo tin.
    const openingY = first.offsetTop + 12;
    let from: Point = [w - x(first), openingY - 15];
    let d = `M${from}`;
    const to = (point: Point, k: number) => { d += `C${from[0]},${from[1] + k} ${point[0]},${point[1] - k} ${point}`; from = point; };
    sections.forEach((el, i) => {
      const [top, bottom, side] = [el.offsetTop + bend, el.offsetTop + el.offsetHeight - bend, x(el)];
      if (i) {
        to([side, top], bend * 1.55);
      } else {
        const span = side - from[0];
        d += `C${from[0] + span * .06},${openingY + 1} ${from[0] + span * .17},${openingY + 6} ${from[0] + span * .32},${openingY + 4}`;
        d += `S${side},${openingY - 8} ${side},${top}`;
        from = [side, top];
      }
      const inward = side < w / 2 ? 1 : -1;
      const steps = 2 * Math.max(1, Math.round((bottom - top) / 270));
      let y = top;
      for (let s = 1; s <= steps; s++) {
        const next = s < steps ? top + (bottom - top) * (s + (random(i * 31 + s) - .5) * .5) / steps : bottom;
        const reach = s === steps ? 0 : s % 2 ? sway * (.6 + random(i * 17 + s) * .4) : -margin * .7;
        to([side + inward * reach, next], (next - y) * .45);
        y = next;
      }
    });
    // Đoạn cuối lượn dần xuống đồng hoa.
    const [begin, end]: Point[] = [from, [w * (from[0] < w / 2 ? .05 : .95), h - 130]];
    const inward = begin[0] < w / 2 ? 1 : -1;
    for (let s = 1; s <= 4; s++) to([begin[0] + (end[0] - begin[0]) * s / 4 + inward * [0, 1, -.8, -.3, 0][s] * sway, begin[1] + (end[1] - begin[1]) * s / 4], (end[1] - begin[1]) * .11);

    const path = this.host.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    const length = path.getTotalLength();
    const step = 24;
    const count = Math.floor(length / step);
    const at = (i: number): Point => { const p = path.getPointAtLength(i * step); return [+p.x.toFixed(1), +p.y.toFixed(1)]; };
    // Lá bên cạnh nội dung thì co lại vừa phần lề, không chạm vào chữ và ảnh.
    const contents = sections.map(el => {
      const style = this.view.getComputedStyle(el);
      const left = el.dataset['vine'] === 'left';
      return { left, edge: left ? parseFloat(style.paddingLeft) - 6 : w - parseFloat(style.paddingRight) + 6,
        top: el.offsetTop + parseFloat(style.paddingTop) - 30, bottom: el.offsetTop + el.offsetHeight - parseFloat(style.paddingBottom) + 30 };
    });
    // Chữ cuối trang căn giữa, rộng chừng 260px.
    const foot = w / 2 - 132;
    contents.push({ left: begin[0] < w / 2, edge: begin[0] < w / 2 ? foot : w - foot, top: begin[1] + bend, bottom: h });
    const fit = ([px, py]: Point, angle: number, size: number) => {
      const content = contents.find(c => py > c.top && py < c.bottom);
      if (!content) return size;
      const lean = Math.cos(angle * Math.PI / 180) * (content.left ? 1 : -1);
      const clearance = content.left ? content.edge - px : px - content.edge;
      return lean > .1 ? Math.max(6, Math.min(size, clearance / lean)) : size;
    };
    const image = (name: string) => `assets/decor/${name}.webp`;
    const stems: string[] = [];
    const leaves: Sprig[] = [];
    const flowers: Sprig[] = [];
    // Mỗi chỗ cành vắt ngang có một chùm hoa, lệch trái rồi lệch phải.
    const gaps = sections.slice(1).map((el, k) => ({ y: el.offsetTop, x: w * (k % 2 ? .4 : .6) }));
    const unit = 46;
    const tops: number[] = [];
    let [last, lowest]: [Point, number] = [at(0), 0];
    for (let i = 1; i <= count; i++) {
      const point = at(i);
      const turn = Math.atan2(point[1] - last[1], point[0] - last[0]) * 180 / Math.PI;
      const middle = path.getPointAtLength((i - .5) * step);
      const side = i % 2 ? 1 : -1;
      const bud = i % 9 === 5;
      stems.push(`M${last}Q${2 * middle.x - (last[0] + point[0]) / 2},${2 * middle.y - (last[1] + point[1]) / 2} ${point}`);
      const angle = turn + side * (26 + random(i + 5) * 46);
      const leafSize = bud ? 46 : 25 + random(i) * 34;
      leaves.push({
        at: i - 1, flower: false,
        image: image(bud ? `bud-${1 + i % 2}` : `leaf-${[1, 2, 1, 4, 2][Math.floor(random(i + 9) * 5)]}`),
        size: fit(point, angle, point[1] < first.offsetTop + bend ? Math.min(leafSize, 26) : leafSize),
        place: `translate(${point}) rotate(${angle.toFixed(1)})`
      });

      const k = gaps.findIndex(gap => (last[0] - gap.x) * (point[0] - gap.x) <= 0 && Math.abs(point[1] - gap.y) < bend);
      if (k >= 0) {
        const full = k % 2 === 0;
        const flip = k % 4 < 2 ? 1 : -1;
        const kinds = KINDS[k % KINDS.length];
        LEAVES.slice(0, full ? 6 : 4).forEach(([angle, length], n) => leaves.push({ at: i - 1, flower: false, image: image(n % 3 === 1 ? `bud-${1 + n % 2}` : `leaf-${n % 2 ? 4 : 1}`), size: unit * length, place: `translate(${point}) scale(${flip},1) rotate(${angle})` }));
        (full ? FULL : SMALL).forEach(([dx, dy, size], n) => flowers.push({ at: i - 1, flower: true, image: image(kinds[n]), size: unit * size, place: `translate(${point[0] + dx * unit * flip},${point[1] + dy * unit}) rotate(${(random(k * 7 + n) * 60 - 30).toFixed(1)})` }));
      }

      // Các đoạn chạy dọc cũng có hoa, thay vì chỉ có lá và nụ.
      // Cụm hoa nằm trọn trong lề trống, không lấn vào chữ/ảnh hoặc bị cắt ở mép màn hình.
      const content = contents.find(c => point[1] > c.top && point[1] < c.bottom);
      const awayFromBouquet = gaps.every(gap => Math.abs(point[1] - gap.y) > bend + 30);
      if (content && awayFromBouquet && i % EDGE_FLOWER_EVERY === 6 && (point[0] < w / 2) === content.left) {
        const space = content.left ? content.edge : w - content.edge;
        if (space >= 30) {
          const size = Math.min(EDGE_FLOWER_MAX, space - 12, 28 + random(i + 13) * 10);
          const cx = content.left ? space / 2 : w - space / 2;
          const cy = point[1];
          const bloomIndex = Math.floor(i / EDGE_FLOWER_EVERY);
          const kinds = KINDS[bloomIndex % KINDS.length];
          stems[stems.length - 1] += `M${point}Q${point[0]},${cy - 8} ${cx},${cy}`;
          flowers.push({ at: i - 1, flower: true, image: image(kinds[0]), size,
            place: `translate(${cx.toFixed(1)},${cy}) rotate(${(random(i + 21) * 44 - 22).toFixed(1)})` });
          // Mỗi cụm thứ hai thêm một bông nhỏ lệch xuống, tạo nhịp tự nhiên.
          if (bloomIndex % 2 === 0) {
            const dx = (content.left ? 1 : -1) * size * .16;
            flowers.push({ at: i - 1, flower: true, image: image(kinds[1]), size: size * .48,
              place: `translate(${(cx + dx).toFixed(1)},${(cy + size * .43).toFixed(1)}) rotate(-18)` });
          }
        }
      }
      // Đoạn vắt ngang có thể chạy ngược lên chút; giữ thứ tự mọc từ đầu tới cuối.
      tops.push(lowest = Math.max(lowest, point[1]));
      last = point;
    }
    this.width.set(w); this.height.set(h);
    this.tops = tops; this.stems.set(stems); this.sprigs.set([...leaves, ...flowers]);
    this.grow();
  }
}
