export const Chevron = ({ left }: { left?: boolean }) => (
  <svg width="7" height="12" viewBox="0 0 7 12" aria-hidden="true"><path d={left ? "M6 1L1 6l5 5" : "M1 1l5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const Cross = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true"><path d="M1.500 1.500l13 13M14.500 1.500l-13 13" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const Corners = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M6 1h7v7M8 13H1V6" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);
export const Pin = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5.4" fill="none" stroke="currentColor" /><circle cx="6" cy="6" r="2" fill="currentColor" /></svg>
);
