/** Tên khách lấy từ ?guest=... trên đường link gửi riêng cho từng người. */
export const GUEST_NAME = new URLSearchParams(location.search).get('guest')?.trim().slice(0, 80) ?? '';

/** Giữ ?guest=... khi nhảy tới một phần, vì <base href="/"> làm mất phần này. */
export const sectionLink = (section: string): string => `${location.pathname}${location.search}#${section}`;
