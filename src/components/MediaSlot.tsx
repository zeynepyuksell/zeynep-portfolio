import type { MediaItem } from '../types'

/** Ekran kaydı / görsel. `src` olmayan medya ProjectDetail'de zaten filtrelenir. */
export default function MediaSlot({ item }: { item: MediaItem }) {
  if (!item.src) return null

  const frameCls =
    item.frame === 'phone'
      ? 'aspect-[9/16] w-[240px] md:w-[280px] rounded-[2.2rem] border-[6px] border-coal'
      : item.frame === 'square'
        ? 'aspect-square w-full max-w-[640px] rounded-[14px] border border-paper/10'
        : 'aspect-video w-full rounded-[14px] border border-paper/10'

  return (
    <figure className={`${frameCls} shrink-0 overflow-hidden bg-coal`}>
      {item.type === 'video' ? (
        <video
          src={item.src}
          poster={item.poster}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={item.alt}
        />
      ) : (
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      )}
    </figure>
  )
}
