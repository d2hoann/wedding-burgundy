import { Component, signal } from '@angular/core';
import { GUEST_NAME } from '../shared/page-url';
import { RevealDirective } from '../shared/reveal.directive';
import { WEDDING } from '../wedding-data';

/** Xác nhận tham dự (RSVP): gửi dữ liệu thẳng về Google Sheets qua Apps Script. */
@Component({
  selector: 'app-rsvp',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="rsvp" aria-labelledby="rsvp-title">
      <h2 class="title" id="rsvp-title" appReveal>Xác nhận tham dự</h2>
      <p class="intro" appReveal>Sự hiện diện của bạn là niềm vinh hạnh lớn nhất của chúng mình.</p>

      @if (!open()) {
        <button type="button" class="button toggle" appReveal (click)="open.set(true)" aria-controls="rsvp-panel">Xác nhận tham gia</button>
      } @else if (submitted()) {
        <div class="card done" id="rsvp-panel" role="status">
          <p class="done-title">{{ attending() === 'Sẽ tham dự' ? 'Cảm ơn bạn đã xác nhận!' : 'Cảm ơn bạn đã phản hồi!' }}</p>
          <p class="done-note">{{ attending() === 'Sẽ tham dự' ? 'Hẹn gặp bạn trong ngày vui của chúng mình nhé.' : 'Rất tiếc vì chưa thể đón bạn dịp này, hẹn gặp bạn dịp gần nhất!' }}</p>
          <button type="button" class="button quiet" (click)="reset()">Gửi lại phản hồi khác</button>
        </div>
      } @else {
        <form class="card" id="rsvp-panel" (submit)="onSubmit($event)" novalidate>
          <label class="field">
            <span class="label">Tên của bạn</span>
            <input type="text" [value]="name()" (input)="name.set($any($event.target).value)" placeholder="Nhập họ tên của bạn" autocomplete="name" required />
          </label>

          <div class="field">
            <span class="label">Bạn sẽ tham dự chứ?</span>
            <div class="choices">
              @for (option of attendingOptions; track option) {
                <button type="button" class="choice" [class.active]="attending() === option" (click)="attending.set(option)">{{ option }}</button>
              }
            </div>
          </div>

          @if (attending() === 'Sẽ tham dự') {
            <div class="row">
              <label class="field">
                <span class="label">Số người</span>
                <select [value]="guests()" (change)="guests.set(+$any($event.target).value)">
                  @for (count of guestCounts; track count) {
                    <option [value]="count">{{ count }} người</option>
                  }
                </select>
              </label>

              <div class="field">
                <span class="label">Khách của</span>
                <div class="choices">
                  @for (sideOption of sideOptions; track sideOption) {
                    <button type="button" class="choice" [class.active]="side() === sideOption" (click)="side.set(sideOption)">{{ sideOption }}</button>
                  }
                </div>
              </div>
            </div>
          } @else {
            <div class="field">
              <span class="label">Khách của</span>
              <div class="choices">
                @for (sideOption of sideOptions; track sideOption) {
                  <button type="button" class="choice" [class.active]="side() === sideOption" (click)="side.set(sideOption)">{{ sideOption }}</button>
                }
              </div>
            </div>
          }

          <label class="field">
            <span class="label">Lời chúc (không bắt buộc)</span>
            <textarea rows="3" [value]="message()" (input)="message.set($any($event.target).value)" placeholder="Gửi đôi lời chúc phúc tới cô dâu &amp; chú rể..."></textarea>
          </label>

          @if (error()) {
            <p class="error" role="alert">{{ error() }}</p>
          }

          <button type="submit" class="button submit" [disabled]="sending()">
            {{ sending() ? 'Đang gửi...' : 'Gửi xác nhận' }}
          </button>
        </form>
      }
    </section>
  `,
  styles: `
    section { text-align: center; }
    .intro { margin: 13px auto 0; max-width: 22em; color: var(--muted); }
    .toggle { margin-top: 20px; }
    .card {
      max-width: 390px;
      margin: 22px auto 0;
      padding: 22px clamp(16px, 5 * var(--vw), 24px);
      border: 1px solid color-mix(in srgb, var(--leaf) 27%, transparent);
      border-radius: 14px;
      background: color-mix(in srgb, var(--paper) 78%, white);
      text-align: left;
      display: grid;
      gap: 15px;
      animation: unfold .6s var(--soft) both;
    }
    @keyframes unfold { from { opacity: 0; transform: translateY(16px); } }
    .field { display: grid; gap: 6px; min-width: 0; }
    .label { font-size: 12px; letter-spacing: .04em; }
    .row { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 10px; }
    input, select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid color-mix(in srgb, var(--leaf) 35%, transparent);
      border-radius: 10px;
      background: color-mix(in srgb, var(--paper) 55%, white);
      font: 400 14px/1.45 'Be Vietnam Pro', var(--sans);
      color: var(--text);
      transition: border-color .2s;
    }
    textarea { resize: vertical; min-height: 78px; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--moss); }
    .choices { display: flex; gap: 8px; }
    .choice {
      flex: 1;
      min-height: 40px;
      padding: 6px 10px;
      border: 1px solid color-mix(in srgb, var(--leaf) 35%, transparent);
      border-radius: 10px;
      background: transparent;
      font: 500 13px/1.25 var(--sans);
      color: var(--muted);
      transition: background-color .2s, color .2s, border-color .2s;
    }
    .choice.active { background: var(--moss); border-color: var(--moss); color: var(--paper); }
    .error { font: 500 13px/1.4 var(--sans); color: var(--clay); text-align: center; }
    .submit { width: 100%; margin-top: 4px; }
    .submit[disabled] { opacity: .65; cursor: wait; }
    .done { text-align: center; justify-items: center; padding-block: 28px; }
    .done-title { font: 500 24px/1.2 var(--display); color: var(--moss); }
    .done-note { max-width: 22em; color: var(--muted); font-style: italic; }
    .done .button { min-height: 42px; padding-inline: 20px; font-size: 13px; }
    @media (max-width: 400px) {
      .row { grid-template-columns: 1fr; }
    }
  `
})
export class RsvpComponent {
  readonly attendingOptions = ['Sẽ tham dự', 'Không thể đến'] as const;
  readonly sideOptions = ['Nhà trai', 'Nhà gái'] as const;
  readonly guestCounts = [1, 2, 3, 4, 5] as const;

  readonly open = signal(false);
  readonly name = signal(GUEST_NAME);
  readonly attending = signal<string>('Sẽ tham dự');
  readonly guests = signal<number>(1);
  readonly side = signal<string>('Nhà trai');
  readonly message = signal('');
  readonly sending = signal(false);
  readonly submitted = signal(false);
  readonly error = signal('');

  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    const guestName = this.name().trim();
    if (!guestName) {
      this.error.set('Vui lòng nhập tên của bạn nhé.');
      return;
    }
    if (!WEDDING.rsvpUrl) {
      this.error.set('Chưa cấu hình đường dẫn nhận xác nhận.');
      return;
    }

    this.error.set('');
    this.sending.set(true);
    try {
      await fetch(WEDDING.rsvpUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: guestName,
          attending: this.attending(),
          guests: this.attending() === 'Sẽ tham dự' ? this.guests() : 0,
          side: this.side(),
          message: this.message().trim()
        })
      });
      this.submitted.set(true);
    } catch {
      this.error.set('Không gửi được lúc này, bạn thử lại giúp chúng mình nhé.');
    } finally {
      this.sending.set(false);
    }
  }

  reset(): void {
    this.message.set('');
    this.error.set('');
    this.submitted.set(false);
  }
}
