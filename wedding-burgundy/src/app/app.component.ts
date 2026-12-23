import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { WEDDING } from './wedding-data';

type Wish = { name: string; message: string; time: string };
type RSVP = { name: string; count: number; attending: boolean };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent, RevealDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  readonly w = WEDDING;
  private readonly doc = inject(DOCUMENT);
  readonly opened = signal(false);
  readonly opening = signal(false);
  readonly activePhoto = signal(0);
  readonly lightboxOpen = signal(false);
  readonly showGift = signal(false);
  readonly giftTab = signal<'groom' | 'bride'>('groom');
  readonly musicPlaying = signal(false);
  readonly countdown = signal<{ value: string; label: string }[]>([]);
  readonly wishes = signal<Wish[]>([]);
  readonly rsvpDone = signal(false);
  readonly wishDone = signal(false);
  readonly rsvpError = signal('');
  readonly wishError = signal('');
  readonly musicError = signal('');
  readonly guestLabel = signal('');
  readonly petals = Array.from({ length: 5 }, (_, i) => i);
  readonly weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  readonly weddingDate = new Date(this.w.weddingISO);
  readonly weekday = this.weddingDate.toLocaleDateString('vi-VN', { weekday: 'long', timeZone: 'Asia/Ho_Chi_Minh' });
  readonly lunarText = this.makeLunarText();
  readonly dateText = this.weddingDate.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
  readonly calendarDays = this.makeCalendar();
  readonly calendarUrl = this.makeCalendarUrl();
  guestName = '';
  guestCount: number | null = 1;
  attending = true;
  wishName = '';
  wishMessage = '';
  private timer?: ReturnType<typeof setInterval>;
  private openingTimer?: ReturnType<typeof setTimeout>;
  private audio?: HTMLAudioElement;
  private photoTrigger?: HTMLElement;
  private touchX = 0;
  private touchY = 0;
  @ViewChild('lightboxDialog') private lightboxDialog?: ElementRef<HTMLDialogElement>;

  ngOnInit(): void {
    this.tick();
    this.timer = setInterval(() => this.tick(), 1000);
    this.wishes.set(this.readRows<Wish>('wedding-wishes', this.isWish).slice(0, 100));
    const guest = new URLSearchParams(this.doc.location?.search ?? '').get('guest')?.trim().slice(0, 80);
    if (guest) { this.guestName = guest; this.guestLabel.set(guest); }
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
    if (this.openingTimer) clearTimeout(this.openingTimer);
    this.audio?.pause();
    this.doc.body.classList.remove('invitation-opened', 'photo-open');
  }

  openInvitation(): void {
    if (this.opening() || this.opened()) return;
    this.opening.set(true);
    if (this.w.musicUrl) this.toggleMusic();
    const reducedMotion = this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.openingTimer = setTimeout(() => {
      this.opened.set(true);
      this.doc.body.classList.add('invitation-opened');
      this.doc.defaultView?.scrollTo({ top: 0, behavior: 'instant' });
    }, reducedMotion ? 0 : 1900);
  }

  private tick(): void {
    let remaining = this.weddingDate.getTime() - Date.now();
    if (remaining <= 0) { this.countdown.set([]); return; }
    const days = Math.floor(remaining / 86400000); remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000); remaining %= 60000;
    this.countdown.set([
      { value: this.pad(days), label: 'ngày' }, { value: this.pad(hours), label: 'giờ' },
      { value: this.pad(minutes), label: 'phút' }, { value: this.pad(Math.floor(remaining / 1000)), label: 'giây' }
    ]);
  }

  pad(value: number): string { return String(value).padStart(2, '0'); }

  sectionLink(section: string): string {
    // Preserve ?guest=... when resolving anchors against <base href="/">.
    return `${this.doc.location?.pathname ?? '/'}${this.doc.location?.search ?? ''}#${section}`;
  }

  selectPhoto(index: number): void {
    if (this.w.photos.length) this.activePhoto.set((index + this.w.photos.length) % this.w.photos.length);
  }

  openPhoto(index: number, event: Event): void {
    this.selectPhoto(index);
    this.photoTrigger = event.currentTarget as HTMLElement;
    this.lightboxOpen.set(true);
    this.lightboxDialog?.nativeElement.showModal();
    this.doc.body.classList.add('photo-open');
  }

  closePhoto(): void {
    this.lightboxOpen.set(false);
    this.lightboxDialog?.nativeElement.close();
    this.doc.body.classList.remove('photo-open');
    this.photoTrigger?.focus({ preventScroll: true });
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closePhoto();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (event.key === 'Escape') { event.preventDefault(); this.closePhoto(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.selectPhoto(this.activePhoto() - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); this.selectPhoto(this.activePhoto() + 1); }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchX = event.changedTouches[0].clientX;
    this.touchY = event.changedTouches[0].clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    const dx = event.changedTouches[0].clientX - this.touchX;
    const dy = event.changedTouches[0].clientY - this.touchY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) this.selectPhoto(this.activePhoto() + (dx < 0 ? 1 : -1));
  }

  submitRSVP(): void {
    this.rsvpError.set('');
    const name = this.guestName.trim();
    if (!name || name.length > 80) { this.rsvpError.set('Bạn điền họ tên trước khi gửi nhé.'); return; }
    if (this.attending && (!Number.isInteger(this.guestCount) || this.guestCount! < 1 || this.guestCount! > 20)) {
      this.rsvpError.set('Số người tham dự cần là số nguyên từ 1 đến 20.'); return;
    }
    const rows = this.readRows<RSVP>('wedding-rsvps', this.isRSVP);
    rows.push({ name, count: this.attending ? this.guestCount! : 0, attending: this.attending });
    if (!this.saveStorage('wedding-rsvps', rows)) {
      this.rsvpError.set('Chưa lưu được phản hồi. Bạn kiểm tra quyền lưu trữ của trình duyệt và thử lại nhé.'); return;
    }
    this.rsvpDone.set(true);
  }

  submitWish(): void {
    this.wishError.set(''); this.wishDone.set(false);
    const name = this.wishName.trim(); const message = this.wishMessage.trim();
    if (!name || !message || name.length > 80 || message.length > 800) {
      this.wishError.set('Bạn điền tên và lời chúc trước khi gửi nhé.'); return;
    }
    const next = [{ name, message, time: new Date().toLocaleDateString('vi-VN') }, ...this.wishes()].slice(0, 100);
    if (!this.saveStorage('wedding-wishes', next)) {
      this.wishError.set('Chưa lưu được lời chúc. Bạn kiểm tra quyền lưu trữ và thử lại nhé.'); return;
    }
    this.wishes.set(next); this.wishMessage = ''; this.wishDone.set(true);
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

  private makeCalendar(): (number | null)[] {
    const year = Number(this.w.year); const month = Number(this.w.month) - 1;
    const offset = (new Date(year, month, 1).getDay() + 6) % 7;
    const length = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [...Array<number | null>(offset).fill(null), ...Array.from({ length }, (_, index) => index + 1)];
    while (cells.length % 7) cells.push(null);
    return cells;
  }

  private makeLunarText(): string {
    // shortcut: âm lịch Trung Quốc có sẵn trong trình duyệt, thay bằng lịch Việt nếu cưới đúng tháng hai lịch lệch nhau.
    const parts = new Intl.DateTimeFormat('en-u-ca-chinese', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }).formatToParts(this.weddingDate);
    const part = (type: string) => parseInt(parts.find(item => (item.type as string) === type)?.value ?? '', 10);
    const [day, month, year] = [part('day'), part('month'), part('relatedYear')];
    if (![day, month, year].every(Number.isFinite)) return '';
    const can = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'][(year - 4) % 10];
    const chi = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'][(year - 4) % 12];
    return `Tức ngày ${day} tháng ${month} năm ${can} ${chi}`;
  }

  private makeCalendarUrl(): string {
    const start = new Date(`${this.w.year}-${this.w.month}-${this.w.day}T${this.w.receptionTime}:00+07:00`);
    const end = new Date(start.getTime() + 3 * 3600000);
    const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action: 'TEMPLATE', text: `Lễ cưới ${this.w.groom} & ${this.w.bride}`,
      dates: `${stamp(start)}/${stamp(end)}`, ctz: 'Asia/Ho_Chi_Minh',
      location: `${this.w.venue}, ${this.w.address}`, details: 'Hẹn gặp bạn trong ngày chung đôi của chúng mình!'
    });
  }

  private readonly isWish = (value: unknown): value is Wish => {
    if (!value || typeof value !== 'object') return false;
    const row = value as Partial<Wish>;
    return typeof row.name === 'string' && row.name.length <= 80 && typeof row.message === 'string' && row.message.length <= 800 && typeof row.time === 'string';
  };

  private readonly isRSVP = (value: unknown): value is RSVP => {
    if (!value || typeof value !== 'object') return false;
    const row = value as Partial<RSVP>;
    return typeof row.name === 'string' && typeof row.attending === 'boolean' && Number.isInteger(row.count) && row.count! >= 0 && row.count! <= 20;
  };

  private readRows<T>(key: string, validate: (value: unknown) => value is T): T[] {
    try {
      const raw = this.doc.defaultView?.localStorage.getItem(key);
      const value: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(value) ? value.filter(validate) : [];
    } catch { return []; }
  }

  private saveStorage(key: string, value: unknown): boolean {
    try {
      const storage = this.doc.defaultView?.localStorage;
      if (!storage) return false;
      storage.setItem(key, JSON.stringify(value)); return true;
    } catch { return false; }
  }
}
