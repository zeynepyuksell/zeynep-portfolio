import type { ProjectKind } from '../types'

/**
 * Renk = kategori. Yazılım işleri mavi, dijital pazarlama işleri pembe.
 * Tailwind sınıfları derleme anında tarandığı için burada sabit duruyor.
 * İki renkte de metin koyu (ink) — kontrast AA seviyesinin üstünde.
 */
export const kindBg: Record<ProjectKind, string> = {
  kod: 'bg-sky',
  icerik: 'bg-rose',
}

export const kindDot: Record<ProjectKind, string> = {
  kod: 'bg-sky',
  icerik: 'bg-rose',
}

export const kindLabel: Record<ProjectKind, string> = {
  kod: 'Yazılım',
  icerik: 'Dijital pazarlama',
}

/** Kapak görselinin WebP sürümleri: kapak.jpg → kapak-480.webp, kapak-800.webp */
export function coverSet(cover: string) {
  const base = cover.replace(/\.(jpe?g|png)$/i, '')
  return `${base}-480.webp 480w, ${base}-800.webp 800w`
}
