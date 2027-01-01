import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/** Nội dung hiện lên nhẹ nhàng khi cuộn tới. Người xem tắt chuyển động thì hiện sẵn. */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnDestroy {
  private observer?: IntersectionObserver;
  private startTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      element.classList.add('reveal-ready');
      this.observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        element.classList.add('is-visible');
        this.observer?.disconnect();
      }, { rootMargin: '0px 0px -10% 0px' });
      // Đợi bìa thiệp vén ra (khoảng 1.2s) rồi mới kích hoạt, tránh chữ chạy hiệu ứng xong khi bìa còn che.
      const coverDelay = document.querySelector('.cover') ? 1200 : 0;
      this.startTimer = setTimeout(() => this.observer?.observe(element), coverDelay);
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.startTimer);
    this.observer?.disconnect();
  }
}
