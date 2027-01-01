import { Component, OnDestroy, signal } from '@angular/core';
import { AlbumComponent } from './sections/album.component';
import { CeremonyComponent } from './sections/ceremony.component';
import { CoverComponent } from './sections/cover.component';
import { DressCodeComponent } from './sections/dress-code.component';
import { FamilyLocationsComponent } from './sections/family-locations.component';
import { FooterComponent } from './sections/footer.component';
import { GiftComponent } from './sections/gift.component';
import { HeroComponent } from './sections/hero.component';
import { ReceptionComponent } from './sections/reception.component';
import { startAutoScroll } from './shared/auto-scroll';
import { IconComponent } from './shared/icon.component';
import { sectionLink } from './shared/page-url';
import { PetalsComponent } from './shared/petals.component';
import { VineComponent } from './shared/vine.component';
import { WEDDING } from './wedding-data';

/** Khung thiệp: mở bìa, xếp các phần theo thứ tự, thanh truy cập nhanh và nhạc nền. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AlbumComponent, CeremonyComponent, CoverComponent, DressCodeComponent, FooterComponent, GiftComponent,
    FamilyLocationsComponent, HeroComponent, IconComponent, PetalsComponent, ReceptionComponent, VineComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnDestroy {
  readonly w = WEDDING;
  readonly sectionLink = sectionLink;
  readonly opening = signal(false);
  readonly opened = signal(false);
  readonly musicPlaying = signal(false);
  readonly musicError = signal('');
  private openingTimer?: ReturnType<typeof setTimeout>;
  private stopAutoScroll?: () => void;
  private audio?: HTMLAudioElement;
  /** Khách chuyển sang ứng dụng khác hoặc khóa máy thì nhạc tạm ngưng, quay lại thì phát tiếp. */
  private readonly onVisibility = () => {
    if (!this.musicPlaying()) return;
    if (document.hidden) this.audio?.pause();
    else this.audio?.play().catch(() => this.musicPlaying.set(false));
  };

  constructor() {
    // Tải lại trang thì luôn bắt đầu từ bìa, không để trình duyệt nhảy về chỗ đang đọc dở.
    history.scrollRestoration = 'manual';
    // Tải sẵn ảnh đầu để lá vừa vén ra là thấy ngay.
    new Image().src = this.w.photos.hero.src;
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  ngOnDestroy(): void {
    clearTimeout(this.openingTimer);
    this.stopAutoScroll?.();
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.audio?.pause();
  }

  openInvitation(): void {
    if (this.opening()) return;
    this.opening.set(true);
    if (this.w.musicUrl) this.toggleMusic();
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Không đụng tới vị trí cuộn ở đây: khách có thể đã lướt xuống khi lá còn đang vén.
    this.openingTimer = setTimeout(() => {
      this.opened.set(true);
      this.stopAutoScroll = startAutoScroll();
    }, reducedMotion ? 0 : 3000);
  }

  toggleMusic(): void {
    if (!this.w.musicUrl) return;
    this.musicError.set('');
    if (!this.audio) { this.audio = new Audio(this.w.musicUrl); this.audio.loop = true; }
    if (this.audio.paused) {
      this.audio.play().then(() => this.musicPlaying.set(true)).catch(() => {
        this.musicPlaying.set(false); this.musicError.set('Chưa phát được nhạc. Bạn thử lại nhé.');
      });
    } else { this.audio.pause(); this.musicPlaying.set(false); }
  }
}
