import { Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { formatWeddingDate } from '../shared/wedding-date';
import { WEDDING, WeddingVenue } from '../wedding-data';

function venueDetails(venue: WeddingVenue) {
  return { ...venue, events: venue.events.map(event => ({ ...event, date: formatWeddingDate(event.startISO) })) };
}

/** Lịch đón khách, nghi lễ và địa điểm của hai gia đình. */
@Component({
  selector: 'app-family-locations',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <section aria-labelledby="family-locations-title">
      <h2 class="title" id="family-locations-title" appReveal>Hai nếp nhà <span>một ngày chung đôi</span></h2>
      <div class="homes">
        @for (home of homes; track home.id) {
          <article [class.bride]="home.id === 'bride-home'" [attr.aria-labelledby]="home.id + '-title'">
            <div class="illustration" aria-hidden="true">
              <div class="arch"><app-icon name="arch" /></div>
              <img class="branch left" src="assets/decor/branch-olive.webp" alt="" width="100" height="160" loading="lazy" />
              <img class="branch right" src="assets/decor/branch-euca.webp" alt="" width="100" height="160" loading="lazy" />
              <img class="bloom" [src]="home.id === 'bride-home' ? 'assets/decor/bloom-3.webp' : 'assets/decor/bloom-2.webp'" alt="" width="65" height="65" loading="lazy" />
            </div>
            <h3 class="label" [id]="home.id + '-title'" appReveal>{{ home.side }}</h3>
            <p class="name" appReveal>{{ home.name }}</p>
            <div class="fine-rule" aria-hidden="true"><app-icon name="heart" /></div>
            @for (venue of home.venues; track venue.name) {
              <div class="venue">
                <address appReveal>
                  @if (venue.mapUrl) {
                    <a class="address-link" [href]="venue.mapUrl" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'Mở bản đồ: ' + venue.name">
                      <strong><app-icon name="pin" />{{ venue.name }}</strong>
                      <span>{{ venue.address }}</span>
                    </a>
                  } @else {
                    <strong><app-icon name="pin" />{{ venue.name }}</strong>
                    <span>{{ venue.address }}</span>
                  }
                </address>
                @for (event of venue.events; track event.startISO) {
                  <div class="event" appReveal>
                    <h4>{{ event.title }}</h4>
                    <time [attr.datetime]="event.startISO">
                      <b>{{ event.date.time }}</b>
                      <span>{{ event.date.weekday }}, {{ event.date.day }}.{{ event.date.month }}.{{ event.date.year }}</span>
                    </time>
                    <p class="lunar">({{ event.lunarText }})</p>
                  </div>
                }
                @if (venue.mapUrl) {
                  <a class="button quiet" appReveal [href]="venue.mapUrl" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'Chỉ đường tới ' + venue.name">Chỉ đường</a>
                }
              </div>
            }
          </article>
          @if (!$last) { <div class="connection" aria-hidden="true"><app-icon name="rings" /></div> }
        }
      </div>
      <p class="welcome" appReveal>Rất hân hạnh được đón tiếp!</p>
    </section>
  `,
  styles: `
    section { text-align: center; }
    h2 span { display: block; margin-top: 9px; font: 400 clamp(29px, 8.5 * var(--vw), 42px)/1.25 var(--script); color: var(--leaf); }
    .homes { width: min(100%, 378px); margin: 27px auto 0; }
    article {
      --home-accent: #4d5938;
      --home-wash: #e4e7d7;
      position: relative;
      padding: 25px 20px 23px;
      border: 1px solid color-mix(in srgb, var(--home-accent) 20%, transparent);
      border-radius: 50% 50% 14px 14px / 132px 132px 14px 14px;
      background: linear-gradient(180deg, var(--home-wash), color-mix(in srgb, var(--home-wash) 30%, var(--paper)) 80%);
    }
    article.bride { --home-accent: #895d4c; --home-wash: #eee0d4; }
    article::before { content: ''; position: absolute; inset: 7px; border: 1px solid color-mix(in srgb, var(--home-accent) 15%, transparent); border-radius: inherit; pointer-events: none; }
    .illustration { position: relative; width: clamp(116px, 34 * var(--vw), 148px); aspect-ratio: 1.08; margin: 0 auto 18px; }
    .arch { position: absolute; inset: 0 19% 8%; display: grid; place-items: center; border-radius: 60% 60% 0 0; background: color-mix(in srgb, var(--paper) 70%, transparent); }
    .arch app-icon { width: 69%; height: 70%; color: var(--home-accent); }
    .branch { position: absolute; width: 43%; height: 75%; bottom: 0; object-fit: contain; }
    .branch.left { left: 0; rotate: -22deg; }
    .branch.right { right: 0; rotate: 22deg; transform: scaleX(-1); }
    .bloom { position: absolute; width: 39%; height: auto; bottom: -5%; left: 30.5%; }
    h3 { font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--home-accent); }
    .name { margin-top: 7px; font: 400 clamp(36px, 10.5 * var(--vw), 53px)/1.25 var(--script); color: var(--home-accent); overflow-wrap: anywhere; }
    .fine-rule { display: flex; align-items: center; justify-content: center; gap: 9px; margin: 10px 0 12px; color: var(--home-accent); }
    .fine-rule app-icon { width: 14px; height: 14px; }
    .fine-rule::before, .fine-rule::after { content: ''; width: 32px; height: 1px; background: currentColor; opacity: .24; }
    .venue + .venue { margin-top: 18px; padding-top: 18px; border-top: 1px solid color-mix(in srgb, var(--home-accent) 24%, transparent); }
    address { font: 400 14px/1.55 'Be Vietnam Pro', var(--sans); color: var(--muted); overflow-wrap: anywhere; }
    .address-link { display: block; text-decoration: none; color: inherit; }
    .address-link:hover strong { text-decoration: underline; text-underline-offset: 4px; }
    address strong { display: block; margin-bottom: 5px; font-weight: 500; font-size: 15px; color: color-mix(in srgb, var(--home-accent) 86%, var(--paper)); text-wrap: balance; }
    address app-icon { display: inline-block; width: 15px; height: 15px; margin-right: 5px; vertical-align: -.15em; }
    .event { margin-top: 16px; }
    h4 { margin: 0; font: 400 19px/1.3 var(--display); color: color-mix(in srgb, var(--moss) 86%, var(--paper)); }
    time { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: 0 8px; margin-top: 6px; font: 400 14px/1.4 'Be Vietnam Pro', var(--sans); color: var(--muted); }
    time b { font-weight: 500; color: color-mix(in srgb, var(--home-accent) 86%, var(--paper)); font-variant-numeric: lining-nums tabular-nums; }
    .lunar { margin-top: 4px; font: italic 500 14.5px/1.35 var(--serif); color: var(--muted); }
    .button { min-height: 44px; max-width: 100%; margin-top: 12px; padding-inline: 15px; border-color: var(--home-accent); }
    .button:hover { background: var(--home-accent); }
    .connection { display: grid; justify-items: center; gap: 7px; padding: 10px 0; color: var(--leaf); }
    .connection app-icon { width: 22px; height: 22px; }
    .connection::before, .connection::after { content: ''; width: 1px; height: 10px; background: currentColor; opacity: .35; }
    .welcome { margin-top: 18px; font-style: italic; color: var(--muted); }
  `
})
export class FamilyLocationsComponent {
  readonly homes = [
    {
      id: 'groom-home',
      side: 'Nhà trai',
      name: WEDDING.groom,
      venues: [{
        ...venueDetails(WEDDING.schedule.groomCeremony),
        events: [
          ...venueDetails(WEDDING.schedule.groomMeal).events,
          ...venueDetails(WEDDING.schedule.groomCeremony).events
        ]
      }]
    },
    { id: 'bride-home', side: 'Nhà gái', name: WEDDING.bride, venues: [venueDetails(WEDDING.schedule.brideHome)] }
  ];
}
