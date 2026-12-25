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
      <h2 class="title" id="album-title" appReveal>Chúng mình, bên nhau</h2>
      <div class="mosaic">
        @for (photo of photos; track $index) { <button type="button" appReveal (click)="openPhoto($event, $index)" [attr.aria-label]="'Phóng to: ' + photo.alt"><img [src]="photo.src" alt="" [style.object-position]="photo.focus" loading="lazy" /></button> }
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
    /* Cứ 6 ảnh lặp lại một kiểu ghép; ảnh cuối tự giãn ra để không bị hở ô. */
    .mosaic { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin-top: 38px; }
    .mosaic button { position: relative; aspect-ratio: 3 / 4; padding: 0; border: 0; overflow: hidden; background: #e6dfca; cursor: zoom-in; }
    .mosaic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 1.4s cubic-bezier(.2,.7,.2,1); }
    .mosaic button:hover img { transform: scale(1.035); }
    .mosaic button:nth-child(3n+1), .mosaic button:last-child:nth-child(3n+2) { grid-column: 1 / -1; aspect-ratio: 4 / 5; }
    .mosaic button:nth-child(6n+4), .mosaic button:last-child:nth-child(3n+2) { aspect-ratio: 3 / 2; }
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
