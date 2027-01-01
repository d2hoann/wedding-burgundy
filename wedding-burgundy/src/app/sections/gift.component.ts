import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, HostListener, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Mừng cưới: hiển thị cặp phong bì, bấm vào sẽ bật hộp thoại chứa mã QR và thông tin ngân hàng. */
@Component({
  selector: 'app-gift',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <section aria-labelledby="gift-title">
      <h2 class="title" id="gift-title" appReveal>Hộp quà mừng</h2>
      <p class="intro" appReveal>Bạn tới chung vui đã là món quà rồi. Nếu ở xa, bạn có thể gửi lời chúc phúc tại đây.</p>

      <button
        type="button"
        class="envelopes"
        appReveal
        (click)="openModal($event)"
        aria-haspopup="dialog"
        aria-label="Mở hộp quà mừng"
      >
        <span class="envelope back" aria-hidden="true">
          <span class="flap"></span>
          <img class="seal-flower" src="assets/decor/bloom-2.webp" alt="" />
          <img class="corner-flower" src="assets/decor/bloom-3.webp" alt="" />
        </span>
        <span class="envelope front" aria-hidden="true">
          <span class="flap"></span>
          <img class="seal-flower" src="assets/decor/bloom-2.webp" alt="" />
          <img class="leaf-left" src="assets/decor/leaf-1.webp" alt="" />
          <img class="corner-flower" src="assets/decor/bloom-3.webp" alt="" />
          <img class="accent-flower" src="assets/decor/bloom-4.webp" alt="" />
        </span>
        <span class="hint">Nhấn để mở</span>
      </button>
    </section>

    <dialog #giftModal class="gift-modal" (click)="onBackdropClick($event)" (cancel)="closeModal()" aria-labelledby="gift-modal-title">
      <div class="modal-card" tabindex="-1">
        <div class="modal-head">
          <h3 id="gift-modal-title">HỘP QUÀ MỪNG</h3>
          <button type="button" class="close-btn" (click)="closeModal()" aria-label="Đóng hộp quà mừng">
            <app-icon name="close" />
          </button>
        </div>

        <div class="modal-body">
          @for (person of people; track person.role) {
            <figure class="qr-card">
              <p class="person-title"><span>{{ person.role }}</span>{{ person.accountName }}</p>
              <div class="qr-frame">
                <img [src]="person.qr" [alt]="'Mã QR mừng cưới ' + person.name" width="220" height="220" />
              </div>
              <figcaption>
                <span class="bank">{{ person.bank }}</span>
                <span class="account-no">{{ person.accountNumber }}</span>
                <span class="account-name">{{ person.accountName }}</span>
              </figcaption>
              <a class="save-btn" [href]="person.qr" [download]="person.downloadName">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" /></svg>
                Lưu QR
              </a>
            </figure>
          }
        </div>
      </div>
    </dialog>
  `,
  styles: `
    section { text-align: center; }
    .intro { margin: 13px auto 0; max-width: 22em; color: var(--muted); }

    .envelopes {
      position: relative;
      display: inline-grid;
      justify-items: center;
      margin: 26px auto 0;
      padding: 18px 26px 0;
      border: 0;
      background: transparent;
      cursor: pointer;
    }
    .envelopes:focus, .envelopes:focus-visible { outline: none; }
    .envelopes:focus-visible .hint { color: var(--moss); text-decoration: underline; text-underline-offset: 4px; }
    .envelope {
      position: relative;
      display: block;
      width: clamp(148px, 40 * var(--vw), 186px);
      aspect-ratio: 3 / 4.35;
      border-radius: 10px;
      background: linear-gradient(155deg, #861d28 0%, #68131d 65%, #530e16 100%);
      box-shadow: 0 16px 32px #2c0b1038;
      overflow: hidden;
      transition: transform .4s var(--soft), box-shadow .4s var(--soft);
    }
    .envelope.back {
      position: absolute;
      right: 12px;
      top: 46px;
      width: clamp(128px, 34 * var(--vw), 158px);
      transform: rotate(24deg);
      opacity: .96;
      animation: sway-back 4.2s ease-in-out infinite;
    }
    .envelope.front {
      position: relative;
      z-index: 2;
      margin-right: 34px;
      transform: rotate(-16deg);
      animation: sway-front 4.2s ease-in-out infinite;
    }
    @keyframes sway-front {
      0%, 100% { rotate: 0deg; translate: 0 0; }
      50% { rotate: 2.6deg; translate: 0 -3px; }
    }
    @keyframes sway-back {
      0%, 100% { rotate: 0deg; translate: 0 0; }
      50% { rotate: -2.4deg; translate: 0 -2px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .envelope.front, .envelope.back { animation: none; }
    }
    .envelopes:hover .envelope.front { transform: rotate(-13deg) translateY(-4px); box-shadow: 0 22px 38px #2c0b1047; }
    .envelopes:hover .envelope.back { transform: rotate(26deg) translateY(-2px); }

    .flap {
      position: absolute;
      left: 50%;
      top: -42%;
      width: 112%;
      aspect-ratio: 1;
      transform: translateX(-50%) rotate(45deg);
      border-radius: 18px;
      background: linear-gradient(145deg, #91212c, #6e151f);
      box-shadow: 0 5px 14px #2506094d;
    }
    .envelope img { position: absolute; pointer-events: none; max-width: none; }
    .seal-flower { width: 32%; left: 50%; top: 14%; transform: translateX(-50%); filter: drop-shadow(0 2px 4px #00000033); }
    .leaf-left { width: 42%; left: 4%; bottom: 26%; transform: rotate(-28deg); opacity: .88; }
    .corner-flower { width: 64%; left: 16%; bottom: 6%; filter: drop-shadow(0 4px 8px #0000003d); }
    .accent-flower { width: 42%; right: 8%; bottom: 20%; opacity: .95; }

    .hint {
      margin-top: 26px;
      font: 500 13px/1.4 'Be Vietnam Pro', var(--sans);
      color: var(--muted);
      letter-spacing: .04em;
    }

    .gift-modal {
      width: min(560px, calc(100vw - 24px));
      max-width: 100%;
      max-height: calc(100svh - 24px);
      margin: auto;
      padding: 0;
      border: 0;
      border-radius: 16px;
      background: transparent;
      box-shadow: 0 24px 60px #1f0a0d59;
      overflow: hidden;
    }
    .gift-modal::backdrop { background: #1d151299; backdrop-filter: blur(2px); }
    .gift-modal[open] { animation: modal-in .32s var(--soft) both; }
    @keyframes modal-in { from { opacity: 0; transform: translateY(14px) scale(.97); } }

    .modal-card {
      display: flex;
      flex-direction: column;
      max-height: calc(100svh - 24px);
      border-radius: 16px;
      overflow: hidden;
      background: var(--paper);
      color: var(--text);
      outline: none;
    }
    .modal-head {
      position: relative;
      flex-shrink: 0;
      padding: 16px 48px;
      background: var(--moss);
      color: var(--paper);
      text-align: center;
    }
    .modal-head h3 { font: 600 17px/1.2 var(--display); letter-spacing: .06em; }
    .close-btn {
      position: absolute;
      right: 12px;
      top: 50%;
      translate: 0 -50%;
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      padding: 0;
      border: 1.5px solid color-mix(in srgb, var(--paper) 80%, transparent);
      border-radius: 50%;
      background: color-mix(in srgb, var(--moss) 72%, black);
      color: var(--paper);
      transition: background-color .2s;
    }
    .close-btn:focus-visible { outline-offset: 2px; }
    .close-btn:hover { background: var(--text); }
    .close-btn app-icon { width: 16px; height: 16px; }

    .modal-body {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
      padding: 24px clamp(16px, 4vw, 28px) 28px;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    .qr-card {
      margin: 0;
      display: grid;
      grid-template-rows: auto auto 1fr auto;
      justify-items: center;
      text-align: center;
      min-width: 0;
    }
    .person-title {
      margin-bottom: 12px;
      font: 600 clamp(11.5px, 3 * var(--vw), 13px)/1.35 'Be Vietnam Pro', var(--sans);
      color: var(--moss);
    }
    .person-title span {
      display: block;
      font-weight: 500;
      font-size: .88em;
      color: var(--muted);
    }
    .qr-frame {
      width: clamp(132px, 36 * var(--vw), 172px);
      height: clamp(132px, 36 * var(--vw), 172px);
      padding: 10px;
      border-radius: 14px;
      background: #fff;
      box-shadow: 0 6px 20px #2f35241a;
      overflow: hidden;
    }
    .qr-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    figcaption {
      margin-top: 12px;
      display: grid;
      gap: 2px;
      font: 400 clamp(11.5px, 2.9 * var(--vw), 12.5px)/1.45 'Be Vietnam Pro', var(--sans);
      color: var(--muted);
    }
    .account-no { font-weight: 500; letter-spacing: .03em; color: var(--text); }
    .account-name { font-weight: 600; color: var(--moss); }
    .save-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 10px;
      padding: 6px 14px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--leaf) 18%, var(--paper));
      color: var(--moss);
      font: 600 12px/1 'Be Vietnam Pro', var(--sans);
      text-decoration: none;
      transition: background-color .2s;
    }
    .save-btn:hover { background: color-mix(in srgb, var(--leaf) 30%, var(--paper)); }
    .save-btn svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

    @media (max-width: 480px) {
      .modal-body { gap: 12px; padding: 18px 12px 22px; }
      .qr-frame { padding: 8px; border-radius: 12px; }
      .person-title { margin-bottom: 8px; }
      figcaption { margin-top: 10px; }
    }
  `
})
export class GiftComponent implements OnDestroy {
  readonly open = signal(false);
  private readonly body = inject(DOCUMENT).body;
  private readonly modal = viewChild.required<ElementRef<HTMLDialogElement>>('giftModal');
  private trigger?: HTMLElement;

  readonly people = [
    {
      role: 'Chú Rể',
      name: WEDDING.groom,
      bank: 'VPBank',
      accountNumber: '481111111993',
      accountName: 'TRAN NGOC DUC',
      qr: WEDDING.giftQrGroom,
      downloadName: 'QR-Chu-Re-Tran-Ngoc-Duc.png'
    },
    {
      role: 'Cô Dâu',
      name: WEDDING.bride,
      bank: 'Techcombank',
      accountNumber: '1903 1800 1900 14',
      accountName: 'DO THI LIEN',
      qr: WEDDING.giftQrBride,
      downloadName: 'QR-Co-Dau-Do-Thi-Lien.png'
    }
  ];

  ngOnDestroy(): void {
    this.body.classList.remove('locked');
  }

  openModal(event: Event): void {
    this.trigger = event.currentTarget as HTMLElement;
    this.open.set(true);
    this.modal().nativeElement.showModal();
    this.body.classList.add('locked');
  }

  closeModal(): void {
    this.open.set(false);
    this.modal().nativeElement.close();
    this.body.classList.remove('locked');
    this.trigger?.focus({ preventScroll: true });
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeModal();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.closeModal();
  }
}
