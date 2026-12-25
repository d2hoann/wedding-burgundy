/** Khách để yên bao lâu thì thiệp tự trôi xuống (mili giây). */
const IDLE_MS = 4000;
/** Tốc độ trôi (px mỗi giây). */
const SPEED = 60;
/** Thời gian lấy đà, để trang không giật khi bắt đầu trôi. */
const EASE_IN_MS = 1500;

/** Tự cuộn chậm xuống cuối trang khi khách để yên; chạm, lăn chuột hay gõ phím là dừng ngay. Trả về hàm tắt. */
export function startAutoScroll(): () => void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  let timer: ReturnType<typeof setTimeout> | undefined;
  let frame = 0;
  let position = 0;
  let touching = false;

  /** Đang giữ tay, xem ảnh lớn hoặc quét mã QR thì không được cuộn. */
  const busy = () => {
    const gift = document.getElementById('gift-panel')?.getBoundingClientRect();
    return document.hidden || touching || document.body.classList.contains('locked')
      || (!!gift && gift.top < innerHeight && gift.bottom > 0);
  };

  const stop = () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const waitAgain = () => {
    stop();
    timer = setTimeout(run, IDLE_MS);
  };

  const run = () => {
    if (busy()) return waitAgain();
    position = scrollY;
    const start = performance.now();
    let last = start;
    const step = (now: number) => {
      if (busy()) return waitAgain();
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return stop();
      const elapsed = Math.min(Math.max(now - last, 0), 50);
      last = now;
      position += SPEED * Math.min((now - start) / EASE_IN_MS, 1) * elapsed / 1000;
      scrollTo({ top: position, behavior: 'instant' });
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  const listeners = new AbortController();
  const on = <K extends keyof WindowEventMap>(type: K, handler: (event: WindowEventMap[K]) => void) =>
    addEventListener(type, handler, { passive: true, signal: listeners.signal });

  on('wheel', waitAgain);
  on('keydown', waitAgain);
  on('pointerdown', waitAgain);
  on('pointerup', waitAgain);
  // Trang trôi dưới con chuột đứng yên cũng sinh ra pointermove, nhưng độ dời bằng 0.
  on('pointermove', event => { if (event.movementX || event.movementY) waitAgain(); });
  // Bỏ qua sự kiện cuộn do chính hàm này tạo ra.
  on('scroll', () => { if (!frame || Math.abs(scrollY - position) > 2) waitAgain(); });
  for (const type of ['touchstart', 'touchend', 'touchcancel'] as const) {
    on(type, event => { touching = event.touches.length > 0; waitAgain(); });
  }

  waitAgain();
  return () => { stop(); listeners.abort(); };
}
