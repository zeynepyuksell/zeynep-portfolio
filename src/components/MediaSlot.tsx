import type { MediaItem } from '../types'

/**
 * Ekran kaydı / görsel alanı.
 * `src` doluysa medya gösterilir; boşsa nereye dosya koyacağını söyleyen bir yer tutucu görünür.
 */
export default function MediaSlot({ item }: { item: MediaItem }) {
  const isPhone = item.frame === 'phone'
  const frameCls = isPhone
    ? 'aspect-[9/16] w-[260px] md:w-[300px] rounded-[2.2rem] border-[6px] border-coal'
    : item.frame === 'square'
      ? 'aspect-square w-full max-w-[640px] rounded-[14px] border border-paper/10'
      : 'aspect-video w-full rounded-[14px] border border-paper/10'

  if (!item.src) {
    return (
      <figure className={`${frameCls} grid shrink-0 place-items-center border-dashed !border-paper/25 bg-coal/60 p-6`}>
        <div className="text-center">
          <p className="headline text-2xl text-paper/40">{item.type === 'video' ? 'Ekran kaydı' : 'Görsel'}</p>
          <p className="mt-2 text-xs text-paper/40">{item.alt}</p>
          {item.hint && (
            <code className="mt-4 block break-all rounded bg-ink px-2 py-1 font-mono text-[10px] text-sun/80">
              public{item.hint}
            </code>
          )}
        </div>
      </figure>
    )
  }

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
        <img src={item.src} alt={item.alt} className="h-full w-full object-cover" loading="lazy" />
      )}
    </figure>
  )
}
