import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const view = this.document.defaultView;
      if (!view || !('IntersectionObserver' in view) || view.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          this.element.classList.add('is-visible');
          this.observer?.disconnect();
        }
      }, { threshold: 0.08 });
      this.element.classList.add('reveal-ready');
      this.observer.observe(this.element);
    });
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}
