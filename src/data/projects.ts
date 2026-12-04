import type { Project } from '../types'

/**
 * Tüm proje içeriği burada. Metinleri, linkleri ve medya yollarını buradan düzenle.
 * - Sıra önemli: yazılım projeleri önce gelir.
 * - Renk `kind` alanından gelir: 'kod' = mavi (yazılım), 'icerik' = pembe (dijital pazarlama).
 * - Medya: dosyayı public/media/<id>/ içine koy, sonra ilgili `src` alanını doldur.
 * - Linkler: href boş bırakılan link sitede gösterilmez.
 * - metrics: [{ value: '10K+', label: 'indirme' }] gibi sonuçlar eklenirse detayda görünür.
 */
export const projects: Project[] = [
  {
    id: 'essa',
    kind: 'kod',
    category: 'Mobil uygulama · Yayında',
    title: 'Essa Digital',
    titleLang: 'en',
    tagline: 'Sağlık ve güvenlik asistanı — App Store & Google Play’de yayında',
    org: 'JuniusTech',
    role: 'Mobile Developer',
    period: 'Eki 2025 – Haz 2026',
    summary:
      'App Store ve Google Play’de yayında olan cross-platform sağlık ve güvenlik asistanı (dijital refakatçi) uygulaması. Özellik geliştirmeden bildirim altyapısına, mağaza yayınından bakıma kadar uygulamanın tüm yaşam döngüsünde çalıştım.',
    highlights: [
      'React Native, Expo ve TypeScript ile production özellikleri geliştirdim ve bakımını yaptım.',
      'FCM v1 ile push notification akışını ve arka plan konum servislerini entegre ettim.',
      'Zustand ile state yönetimi, Firebase/Firestore ile veri katmanı kurdum.',
      'Figma tasarımlarını UI/UX prensiplerine uygun, responsive ekranlara dönüştürdüm.',
      'App Store Connect ve Google Play Console üzerinden signing ve release süreçlerini yürüttüm.',
    ],
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Zustand',
      'Firebase',
      'Firestore',
      'FCM v1',
      'Background Location',
      'App Store Connect',
      'Google Play Console',
    ],
    cover: '/media/essa/kapak.jpg',
    media: [
      { type: 'image', frame: 'phone', alt: 'Essa ana ekranı: Dijital Refakatçi, İlaçlarım, Acil Arama Listesi, Takvim ve Acil Durum butonu', src: '/media/essa/ana-ekran.jpg' },
      { type: 'image', frame: 'phone', alt: 'Acil durum çağrısı: konum bilgisiyle acil durum listesindeki kişilere gönderim onayı', src: '/media/essa/acil-durum.jpg' },
      { type: 'image', frame: 'phone', alt: 'Yeni ilaç ekleme: kullanım periyodu, başlangıç tarihi, süre ve saat', src: '/media/essa/yeni-ilac.jpg' },
      { type: 'image', frame: 'phone', alt: 'Yakını olduğum kişi: 6 haneli eşleşme kodu ile bağlanma', src: '/media/essa/eslesme-kodu.jpg' },
      { type: 'image', frame: 'phone', alt: 'Refakatçi davet kodu: 24 saat geçerli, tek kullanımlık kod', src: '/media/essa/davet-kodu.jpg' },
      { type: 'image', frame: 'phone', alt: 'Konum ekranı: harita üzerinde anlık konum', src: '/media/essa/konum.jpg' },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/tr/app/essa-digital/id6757752867' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.faruktechq.essadigital' },
    ],
    metrics: [{ value: '100+', label: 'Google Play indirmesi' }],
  },
  {
    id: 'evim',
    kind: 'kod',
    category: 'Mobil uygulama · Ekip stajı',
    title: 'Evim',
    tagline: 'Emlak ilanlarını keşfetmek için mobil uygulama',
    org: 'OnlyJS & Yazılım.xyz',
    role: 'Mobile Developer Intern',
    period: 'Tem – Ağu 2024',
    summary:
      'Gerçek bir ekip içinde geliştirilen emlak mobil uygulaması. Figma tasarımlarından yeniden kullanılabilir bileşenler çıkarıp REST API’lerle bağladım.',
    highlights: [
      'React Native ve TypeScript ile uygulama ekranları geliştirdim.',
      'Figma’dan yeniden kullanılabilir UI bileşenleri çıkardım.',
      'React Navigation ile ekran akışlarını, Zustand ile state’i kurguladım.',
      'RESTful API entegrasyonlarını Postman ile test ederek bağladım.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'Zustand', 'React Hooks', 'REST API'],
    cover: '/media/evim/kapak.jpg',
    media: [
      { type: 'image', frame: 'phone', alt: 'Evim karşılama ekranı — “Hadi Başlayalım”', src: '/media/evim/acilis.jpg' },
      // Ekran kaydı eklemek için: { type: 'video', frame: 'phone', alt: 'Evim ekran kaydı', src: '/media/evim/ekran-kaydi.mp4' },
    ],
    links: [{ label: 'GitHub', href: '' }], // TODO: Evim repo linki (varsa)
  },
  {
    id: 'okuyucu-kulubu',
    kind: 'kod',
    category: 'Full-Stack · AI-assisted',
    title: 'Okuyucu Kulübü',
    org: 'Kişisel proje',
    role: 'Full-Stack Developer · AI-assisted',
    summary:
      'Bir kitap kulübünün ortak kütüphanesini yönetmek için web ve API uygulaması. Docker monorepo içinde modern bir Bun + Elysia.js yığını kullandım. Backend tarafını AI-assisted bir iş akışıyla (Cursor, Claude) geliştirdim.',
    highlights: [
      'Bun ve Elysia.js ile API katmanını kurdum.',
      'Prisma + PostgreSQL ile veri modelini tasarladım.',
      'Redis/Valkey ile önbellek katmanı ekledim.',
      'Docker monorepo yapısıyla web ve API’yi birlikte çalıştırdım.',
    ],
    stack: ['Bun', 'Elysia.js', 'Prisma', 'PostgreSQL', 'Redis / Valkey', 'Docker', 'AI-assisted · Cursor & Claude'],
    tagline: 'Kitap kulüpleri için ortak kütüphane: ödünç ver, takip et, gönder, takas et',
    cover: '/media/okuyucu-kulubu/kapak.jpg',
    media: [
      {
        type: 'image',
        frame: 'wide',
        alt: 'Okuyucu Kulübü — A shared library for book clubs: Lend, Track, Ship, Swap',
        src: '/media/okuyucu-kulubu/arayuz.jpg',
      },
    ],
    links: [
      { label: 'GitHub', href: '' }, // TODO: Okuyucu Kulübü repo linki
      { label: 'Canlı demo', href: '' }, // TODO: varsa demo linki
    ],
  },
  {
    id: 'invora',
    kind: 'icerik',
    category: 'Marka · Tanıtım videosu',
    title: 'Invora Digital',
    titleLang: 'en',
    tagline: 'Ajansın ürünlerini tek akışta anlatan marka tanıtım videosu',
    org: 'Invora Digital Technologies',
    role: 'Video Kurgu & Motion',
    summary:
      'Invora Digital Technologies — yapay zekâ, VR/AR ve yazılım alanında “fikirleri dijital ürünlere dönüştüren” ekip. SınavTeşhis, UDES ve MarginLane’i tek bir marka hikâyesinde bir araya getiren tanıtım videosu.',
    highlights: [
      'Üç ürünü (SınavTeşhis, UDES, MarginLane) tek bir marka akışında kurguladım.',
      'Ürün ekranlarını ve logo animasyonlarını yatay formatta motion tasarıma dönüştürdüm.',
    ],
    stack: ['Figma', 'HyperFrames', 'FFmpeg', 'ElevenLabs', 'Canva'],
    cover: '/media/invora/kapak.jpg',
    media: [
      {
        type: 'video',
        frame: 'wide',
        alt: 'Invora Digital marka tanıtım videosu',
        src: '/media/invora/tanitim.mp4',
        poster: '/media/invora/poster.jpg',
      },
    ],
    // links: [{ label: 'invoradigital.com', href: 'https://invoradigital.com' }],
  },
  {
    id: 'udes',
    kind: 'icerik',
    category: 'Sosyal medya · Video',
    title: 'UDES',
    tagline: 'Deneyimsel öğrenme platformu için Reels ve reklam içerikleri',
    org: 'Invora Digital',
    role: 'Dijital pazarlama · Video',
    summary:
      'udesedu.com — deneyimsel öğrenme ve eğitim platformu için LinkedIn, Instagram ve Facebook içerik kurgusu, tanıtım videoları ve görsel pazarlama varlıkları.',
    highlights: [
      'Platformlara göre içerik kurgusu ve paylaşım akışı hazırladım.',
      'Instagram Reels ve LinkedIn için tanıtım videoları ürettim.',
      'Reklam ve gönderi görsellerini tasarladım.',
    ],
    stack: ['Figma', 'Canva', 'ElevenLabs', 'FFmpeg', 'HyperFrames', 'Blender'],
    cover: '/media/udes/kapak.jpg',
    media: [
      {
        type: 'video',
        frame: 'phone',
        alt: 'UDES Reels videosu: atom modelleri, adım adım görevler ve öğretmen paneli',
        src: '/media/udes/reels.mp4',
        poster: '/media/udes/poster.jpg',
      },
    ],
    links: [{ label: 'udesedu.com', href: 'https://udesedu.com' }],
  },
  {
    id: 'marginlane',
    kind: 'icerik',
    category: 'Sosyal medya · Görsel',
    title: 'MarginLane',
    titleLang: 'en',
    tagline: 'Ürün eşleştirme ve 14 günlük deneme sunumu için kampanya içerikleri',
    org: 'Invora Digital',
    role: 'Dijital pazarlama · Görsel tasarım',
    summary:
      'Ürün eşleştirme özelliği ve 14 günlük deneme sunumuyla öne çıkan MarginLane için sosyal medya içerikleri, tanıtım videoları ve görsel varlıklar.',
    highlights: [
      'Ürünün değer önerisini kısa, net görsellere dönüştürdüm.',
      '14 günlük deneme kampanyası için video ve gönderi serisi ürettim.',
      'Instagram ve LinkedIn formatlarına göre uyarlamalar hazırladım.',
    ],
    stack: ['Figma', 'Canva', 'ElevenLabs', 'FFmpeg', 'HyperFrames'],
    cover: '/media/marginlane/kapak.jpg',
    media: [
      {
        type: 'video',
        frame: 'wide',
        alt: 'MarginLane “How it works” videosu: yükle, eşleştir, zenginleştir, hesapla, skorla',
        src: '/media/marginlane/tanitim.mp4',
        poster: '/media/marginlane/poster.jpg',
      },
    ],
  },
  {
    id: 'sinavteshis',
    kind: 'icerik',
    category: 'Sosyal medya · Video',
    title: 'SınavTeşhis',
    tagline: 'Adaylar için yapay zeka destekli analiz ve rapor platformu',
    org: 'Invora Digital',
    role: 'Dijital pazarlama · Video',
    summary:
      'sinavteshis.com — sınava hazırlanan adaylara yapay zeka destekli analiz, kişiselleştirilmiş rapor ve panel takibi sunan platform için tanıtım içerikleri.',
    highlights: [
      'Analiz, rapor ve panel özelliklerini anlatan tanıtım videoları ürettim.',
      'Aday odaklı sosyal medya içerik kurgusu hazırladım.',
      'Ürün ekranlarından görsel pazarlama varlıkları tasarladım.',
    ],
    stack: ['Figma', 'Canva', 'ElevenLabs', 'FFmpeg', 'HyperFrames'],
    cover: '/media/sinavteshis/kapak.jpg',
    media: [
      {
        type: 'video',
        frame: 'square',
        alt: 'SınavTeşhis tanıtım videosu: kazanım teşhis haritası, bildirimler ve 7 günlük rota',
        src: '/media/sinavteshis/tanitim.mp4',
        poster: '/media/sinavteshis/poster.jpg',
      },
    ],
    links: [{ label: 'sinavteshis.com', href: 'https://sinavteshis.com' }],
  },
]
