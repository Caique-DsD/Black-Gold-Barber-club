export function Photo({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  return <div className={`photo ${className}`}>{src ? <img src={src} alt={label} loading="lazy" /> : <span>Foto provisória<br />{label}</span>}</div>;
}
