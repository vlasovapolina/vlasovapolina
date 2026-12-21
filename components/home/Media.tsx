/* eslint-disable @next/next/no-img-element */
/* An image, or a grey placeholder where there is none yet */
export default function Media({ src, cls = "", label = "" }: { src?: string; cls?: string; label?: string }) {
  if (src) return <img className={cls} src={src} alt="" draggable={false} loading="lazy" />;
  return (
    <span className={`ph ${cls}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="M3.5 17l5-4.500 3.500 3 4-4 4.500 4.500" /></svg>
      {label}
    </span>
  );
}
