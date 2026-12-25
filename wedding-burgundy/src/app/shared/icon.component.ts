import { Component, input } from '@angular/core';

const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** Một bộ icon nét mảnh trên khung 32×32; `wash` là mảng màu nhạt lệch nét phía sau. */
const ICONS = {
  arch: { line: 'M7 27V14a9 9 0 0 1 18 0v13M4.5 27h23M16 5v22M13.4 17v2.6M18.6 17v2.6', wash: 'M9.5 27V15a9 9 0 0 1 18 0v12z' },
  dish: { line: `M5 22a11 11 0 0 1 22 0zM3.5 25.5h25M16 11V9.2${circle(16, 7.7, 1.5)}M9.3 19a7 7 0 0 1 4.6-4.7`, wash: 'M8 23.5a11 11 0 0 1 21 0z' },
  rings: { line: `${circle(12, 20, 7)}${circle(20, 20, 7)}M9.2 8.2 12 12l2.8-3.8-1.4-2h-2.8zM9.2 8.2h5.6`, wash: circle(21.5, 21, 7) },
  glasses: { line: 'M8.5 5.5 15 7.3l-1.6 7.2a3.4 3.4 0 0 1-6.5-1.8zM9.4 16.4 7 25.4M4 24.6l6 1.7M23.5 5.5 17 7.3l1.6 7.2a3.4 3.4 0 0 0 6.5-1.8zM22.6 16.4l2.4 9M28 24.6l-6 1.7M16 1.8v2.4', wash: 'M8 10l6.2 1.5-1 4a3.3 3.3 0 0 1-6-1.6zM24.5 10l-6 1.5 1 4a3.3 3.3 0 0 0 6-1.6z' },
  bouquet: { line: `${circle(16, 7.2, 3.6)}${circle(10.2, 11.2, 3.6)}${circle(21.8, 11.2, 3.6)}${circle(16, 7.2, 1)}${circle(10.2, 11.2, 1)}${circle(21.8, 11.2, 1)}M8.6 15.2 14.6 25h2.8l6-9.8M16 11.2V21M12 20.6h8M14.6 25 12.8 29.5h6.4L17.4 25`, wash: 'M10 15.8h14.6L18.4 25.5h-2.8z' },
  pin: { line: `M16 28s9-8.6 9-15.5a9 9 0 0 0-18 0C7 19.4 16 28 16 28z${circle(16, 12.5, 3.2)}`, wash: '' },
  calendar: { line: 'M6 8.5h20v18H6zM6 13.5h20M11 5.5v5M21 5.5v5M16 23.6s-3.6-2-3.6-4.3a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.3-3.6 4.3-3.6 4.3z', wash: '' },
  photo: { line: `M5 8h22v17H5zM5 21l6.5-6 5 4.6 3.4-3L27 22${circle(20.5, 12.5, 1.8)}`, wash: '' },
  heart: { line: 'M16 26S5.5 20 5.5 12.6A5.6 5.6 0 0 1 16 10a5.6 5.6 0 0 1 10.5 2.6C26.5 20 16 26 16 26z', wash: '' },
  letter: { line: 'M4.5 8.5h23v16h-23zM4.5 9 16 18l11.5-9M4.8 24.2l8-8.6M27.2 24.2l-8-8.6', wash: '' },
  music: { line: `M12 23V8.5L24 6v14.5${circle(9, 23, 3)}${circle(21, 20.5, 3)}`, wash: '' },
  sprig: { line: 'M16 29V9M16 9c-2.6-2-2.6-4.8 0-7 2.6 2.2 2.6 5 0 7zM16 17c-4.6.4-7-1.8-7.4-5.8 4.4-.2 7 1.8 7.4 5.8zM16 17c4.6.4 7-1.8 7.4-5.8-4.4-.2-7 1.8-7.4 5.8zM16 24.5c-4.6.4-7-1.8-7.4-5.8 4.4-.2 7 1.8 7.4 5.8zM16 24.5c4.6.4 7-1.8 7.4-5.8-4.4-.2-7 1.8-7.4 5.8z', wash: '' },
  up: { line: 'M16 26V7M9 13.5l7-7 7 7', wash: '' },
  left: { line: 'M19.5 7l-9 9 9 9', wash: '' },
  right: { line: 'M12.5 7l9 9-9 9', wash: '' },
  close: { line: 'M8 8l16 16M24 8 8 24', wash: '' }
} as const;

export type IconName = keyof typeof ICONS;

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `<svg viewBox="0 0 32 32" aria-hidden="true"><path class="wash" [attr.d]="icons[name()].wash" /><path [attr.d]="icons[name()].line" /></svg>`,
  styles: `
    :host { display: inline-block; width: 1.5em; height: 1.5em; flex-shrink: 0; }
    svg { display: block; width: 100%; height: 100%; overflow: visible; fill: var(--fill, none); stroke: currentColor; stroke-width: 1.25; stroke-linecap: round; stroke-linejoin: round; }
    .wash { stroke: none; fill: var(--wash, transparent); }
  `
})
export class IconComponent {
  readonly icons = ICONS;
  readonly name = input.required<IconName>();
}
