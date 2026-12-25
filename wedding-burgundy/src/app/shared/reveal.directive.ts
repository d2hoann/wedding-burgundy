import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/** Nội dung hiện lên nhẹ nhàng khi cuộn tới. Người xem tắt chuyển động thì hiện sẵn. */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnDestroy {
  private observer?: IntersectionObserver;

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        element.classList.add('is-visible');
        this.observer?.disconnect();
      }, { rootMargin: '0px 0px -8% 0px' });
      element.classList.add('reveal-ready');
      this.observer.observe(element);
    });
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}
