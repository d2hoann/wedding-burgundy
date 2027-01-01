import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, HostListener, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Album: băng chuyền 3D lướt từng ảnh một, chạm ảnh giữa để phóng to. */
@Component({
  selector: 'app-album',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <section id="album" aria-labelledby="album-title">
      <h2 class="title" id="album-title" appReveal>Chúng mình, bên nhau</h2>

      <div class="coverflow" appReveal (touchstart)="onTouchStart($event)" (touchend)="onTouchEnd($event)">
        <div class="stage">
          @for (photo of photos; track photo.src; let i = $index) {
            <button
              type="button"
              class="slide"
              [class.is-active]="i === active()"
              [style.transform]="cardTransform(i)"
              [style.opacity]="cardOpacity(i)"
              [style.z-index]="cardZ(i)"
              (click)="onCardClick($event, i)"
              [attr.aria-label]="i === active() ? 'Phóng to: ' + photo.alt : 'Xem ảnh ' + (i + 1)"
            >
              <img [src]="photo.src" [alt]="photo.alt" [style.object-position]="photo.focus" loading="lazy" />
            </button>
          }
        </div>

        <button type="button" class="nav prev" (click)="selectPhoto(active() - 1)" aria-label="Ảnh trước">
          <app-icon name="left" />
        </button>
        <button type="button" class="nav next" (click)="selectPhoto(active() + 1)" aria-label="Ảnh tiếp theo">
          <app-icon name="right" />
        </button>

        <div class="dots" role="tablist" aria-label="Chọn ảnh trong album">
          @for (photo of photos; track photo.src; let i = $index) {
            <button
              type="button"
              class="dot"
              [class.is-active]="i === active()"
              (click)="selectPhoto(i)"
              [attr.aria-label]="'Ảnh ' + (i + 1)"
              [attr.aria-selected]="i === active()"
            ></button>
          }
        </div>
      </div>
    </section>

    <!-- dialog có sẵn: giữ focus, phím Escape và khóa nền. -->
    <dialog #lightbox class="lightbox" (click)="onDialogClick($event)" (cancel)="closePhoto()" aria-label="Album ảnh cưới phóng to">
      <div class="lightbox-content" (touchstart)="onTouchStart($event)" (touchend)="onTouchEnd($event)">
        <button class="lightbox-close" type="button" (click)="closePhoto()" aria-label="Đóng ảnh"><app-icon name="close" /></button>
        @if (lightboxOpen()) { <img [src]="photos[active()].src" [alt]="photos[active()].alt" /> }
        <button type="button" class="lightbox-prev" (click)="selectPhoto(active() - 1)" aria-label="Ảnh trước"><app-icon name="left" /></button>
        <button type="button" class="lightbox-next" (click)="selectPhoto(active() + 1)" aria-label="Ảnh tiếp theo"><app-icon name="right" /></button>
        <p>{{ active() + 1 }} / {{ photos.length }}</p>
      </div>
    </dialog>
  `,
  styles: `
    section { text-align: center; }
    .coverflow { position: relative; margin-top: 22px; user-select: none; }
    .stage {
      position: relative;
      height: clamp(290px, 78 * var(--vw), 390px);
      perspective: 1000px;
      overflow: hidden;
    }
    .slide {
      position: absolute;
      left: 50%;
      top: 50%;
      width: clamp(198px, 53 * var(--vw), 266px);
      aspect-ratio: 3 / 4;
      padding: 0;
      border: 0;
      border-radius: 14px;
      overflow: hidden;
      background: var(--paper);
      box-shadow: 0 14px 32px #2f35242b;
      cursor: pointer;
      transition: transform .55s cubic-bezier(.22, .61, .36, 1), opacity .45s ease;
    }
    .slide.is-active { cursor: zoom-in; }
    .slide img { width: 100%; height: 100%; object-fit: cover; display: block; }

    .nav {
      position: absolute;
      top: calc(50% - 14px);
      translate: 0 -50%;
      z-index: 20;
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: #30331fb3;
      color: var(--paper);
      box-shadow: 0 4px 12px #00000026;
      transition: background-color .2s, transform .2s;
    }
    .nav:hover { background: var(--moss); transform: scale(1.06); }
    .nav.prev { left: 4px; }
    .nav.next { right: 4px; }
    .nav app-icon { width: 18px; height: 18px; }

    .dots { display: flex; justify-content: center; align-items: center; gap: 7px; margin-top: 16px; }
    .dot {
      width: 7px;
      height: 7px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: color-mix(in srgb, var(--leaf) 35%, transparent);
      transition: width .3s ease, background-color .3s ease;
    }
    .dot.is-active { width: 22px; background: var(--moss); }

    .lightbox { position: fixed; inset: 0; width: 100%; max-width: 100%; height: 100%; max-height: 100%; margin: 0; border: 0; padding: 60px 16px 16px; background: #1d2417f7; color: var(--paper); }
    .lightbox[open] { display: grid; place-items: center; animation: fade .3s ease both; }
    .lightbox-content { position: relative; width: min(760px, 100%); height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 0; }
    .lightbox-content > img { max-height: calc(100% - 50px); min-height: 0; object-fit: contain; }
    .lightbox button { position: absolute; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid #fbf6ea66; border-radius: 50%; color: var(--paper); background: #1d241799; }
    .lightbox .lightbox-close { top: -50px; right: 0; }
    .lightbox .lightbox-prev { left: 0; top: 45%; }
    .lightbox .lightbox-next { right: 0; top: 45%; }
    .lightbox-content > p { margin: 14px 0 0; }
    @keyframes fade { from { opacity: 0; } }
  `
})
export class AlbumComponent implements OnDestroy {
  readonly photos = WEDDING.album;
  readonly active = signal(0);
  readonly lightboxOpen = signal(false);
  private readonly body = inject(DOCUMENT).body;
  private readonly lightbox = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');
  private trigger?: HTMLElement;
  private touchX = 0;
  private touchY = 0;

  ngOnDestroy(): void { this.body.classList.remove('locked'); }

  private relativeOffset(index: number): number {
    const total = this.photos.length;
    let diff = index - this.active();
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  cardTransform(index: number): string {
    const diff = this.relativeOffset(index);
    const abs = Math.abs(diff);
    const x = diff * 54;
    const z = -abs * 110;
    const rot = Math.max(-30, Math.min(30, -diff * 20));
    const scale = Math.max(0.68, 1 - abs * 0.15);
    return `translate(-50%, -50%) translateX(${x}%) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`;
  }

  cardOpacity(index: number): number {
    const abs = Math.abs(this.relativeOffset(index));
    if (abs === 0) return 1;
    if (abs === 1) return 0.72;
    if (abs === 2) return 0.36;
    return 0;
  }

  cardZ(index: number): number {
    return 10 - Math.abs(this.relativeOffset(index));
  }

  selectPhoto(index: number): void {
    this.active.set((index + this.photos.length) % this.photos.length);
  }

  onCardClick(event: Event, index: number): void {
    if (index === this.active()) {
      this.openPhoto(event, index);
    } else {
      this.selectPhoto(index);
    }
  }

  openPhoto(event: Event, index: number): void {
    this.active.set(index);
    this.trigger = event.currentTarget as HTMLElement;
    this.lightboxOpen.set(true);
    this.lightbox().nativeElement.showModal();
    this.body.classList.add('locked');
  }

  closePhoto(): void {
    this.lightboxOpen.set(false);
    this.lightbox().nativeElement.close();
    this.body.classList.remove('locked');
    this.trigger?.focus({ preventScroll: true });
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closePhoto();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (event.key === 'Escape') { event.preventDefault(); this.closePhoto(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.selectPhoto(this.active() - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); this.selectPhoto(this.active() + 1); }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchX = event.changedTouches[0].clientX;
    this.touchY = event.changedTouches[0].clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    const dx = event.changedTouches[0].clientX - this.touchX;
    const dy = event.changedTouches[0].clientY - this.touchY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) this.selectPhoto(this.active() + (dx < 0 ? 1 : -1));
  }
}
