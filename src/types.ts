export type ProjectKind = 'kod' | 'icerik'

export type TicketColor = 'tomato' | 'fern' | 'rose' | 'sky' | 'sun' | 'grape'

/**
 * Proje detayındaki medya alanı.
 * `src` boş bırakılırsa ekranda "buraya ekle" yer tutucusu görünür.
 * Dosyaları public/media/<proje-id>/ içine koyup yolu "/media/<proje-id>/dosya.mp4" şeklinde yaz.
 */
export interface MediaItem {
  type: 'video' | 'image'
  src?: string
  poster?: string // video için kapak görseli (opsiyonel)
  alt: string
  /** Telefon ekranı kaydı mı (dikey çerçeve) yoksa yatay görsel mi */
  frame?: 'phone' | 'wide' | 'square'
  /** Yer tutucuda gösterilecek önerilen dosya yolu */
  hint?: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  kind: ProjectKind
  color: TicketColor
  /** Biletin üstündeki küçük etiket — "Mobil Uygulama", "Backend" vb. */
  category: string
  title: string
  /** İngilizce başlıklar için 'en' — büyük harfte i → İ dönüşümünü engeller */
  titleLang?: 'en'
  /** Biletin üstündeki kısa satır */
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
  /** Bilet kapağında görünecek görsel (opsiyonel) */
  cover?: string
}
