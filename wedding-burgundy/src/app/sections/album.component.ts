import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, HostListener, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Album: các ảnh ghép khít thành một khối, chạm để xem phóng to. */
@Component({
  selector: 'app-album',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <section id="album" aria-labelledby="album-title">
      <h2 class="title" id="album-title" appReveal>Chúng mình, <span>bên nhau</span></h2>
      <div class="mosaic">
        @for (column of columns; track $index) {
          <div class="mosaic-column">
            @for (item of column; track item.index) {
              <button type="button" class="photo-reveal" [class.square]="item.photo.shape === 'square'" appReveal (click)="openPhoto($event, item.index)" [attr.aria-label]="'Phóng to: ' + item.photo.alt">
                <span class="photo-edge"><img class="photo-image" [src]="item.photo.src" alt="" [style.object-position]="item.photo.focus" loading="lazy" /></span>
              </button>
            }
          </div>
        }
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
    h2 span { display: block; }
    .mosaic { --photo-gap: clamp(6px, 2 * var(--vw), 10px); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: var(--photo-gap); margin-top: 24px; }
    .mosaic-column { display: grid; gap: var(--photo-gap); min-width: 0; }
    .mosaic button { position: relative; width: 100%; min-width: 0; aspect-ratio: 599 / 898; padding: 0; border: 0; background: transparent; cursor: zoom-in; }
    .mosaic .photo-edge { position: absolute; inset: 0; overflow: hidden; clip-path: none; border-radius: 7px; }
    .mosaic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
    .mosaic .square { aspect-ratio: 1; }
    .mosaic .square img { object-fit: cover; }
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
  private readonly indexedPhotos = this.photos.map((photo, index) => ({ photo, index }));
  readonly columns = [0, 1].map(column => this.indexedPhotos.filter(({ index }) => index % 2 === column));
  readonly active = signal(0);
  readonly lightboxOpen = signal(false);
  private readonly body = inject(DOCUMENT).body;
  private readonly lightbox = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');
  private trigger?: HTMLElement;
  private touchX = 0;
  private touchY = 0;

  ngOnDestroy(): void { this.body.classList.remove('locked'); }

  selectPhoto(index: number): void {
    this.active.set((index + this.photos.length) % this.photos.length);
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
