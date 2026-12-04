/** 'kod' = yazılım projeleri, 'icerik' = dijital pazarlama işleri */
export type ProjectKind = 'kod' | 'icerik'

/**
 * Proje detayındaki medya alanı.
 * Dosyaları public/media/<proje-id>/ içine koyup yolu "/media/<proje-id>/dosya.mp4" şeklinde yaz.
 * `src` boş olan medya gösterilmez.
 */
export interface MediaItem {
  type: 'video' | 'image'
  src?: string
  poster?: string // video için kapak görseli (opsiyonel)
  alt: string
  /** Telefon ekranı (dikey), kare ya da yatay görsel */
  frame?: 'phone' | 'wide' | 'square'
}

export interface ProjectLink {
  label: string
  /** Boş bırakılırsa link sitede gösterilmez */
  href: string
}

export interface Metric {
  value: string
  label: string
}

export interface Project {
  id: string
  kind: ProjectKind
  /** Kartın üstündeki küçük etiket — "Mobil uygulama · Yayında" vb. */
  category: string
  title: string
  /** İngilizce başlıklar için 'en' — büyük harfte i → İ dönüşümünü engeller */
  titleLang?: 'en'
  /** Kartta başlığın altındaki kısa açıklama */
  tagline: string
  org: string
  role: string
  period?: string
  /** Detay sayfasındaki giriş paragrafı */
  summary: string
  /** Rolüm / yaptıklarım */
  highlights: string[]
  stack: string[]
  media: MediaItem[]
  links?: ProjectLink[]
  /** Sonuç ve etki: indirme, puan, izlenme vb. */
  metrics?: Metric[]
  /** Kart kapağı. Aynı klasörde <ad>-480.webp ve <ad>-800.webp de bulunur. */
  cover?: string
}
