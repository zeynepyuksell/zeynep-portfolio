/** Kişisel bilgiler, yetenekler, deneyim ve eğitim — hepsini buradan düzenle. */

export const profile = {
  fullName: 'Zeynepnur Yüksel',
  /** İngilizce rol satırları (büyük harfte i → İ olmasın diye lang="en" ile gösterilir) */
  role: 'Mobile & Frontend Developer',
  secondRole: 'Digital Marketing',
  intro:
    'İkisini birden yapıyorum: React Native ile App Store ve Google Play’de yayında olan uygulamalar geliştiriyor, aynı ürünleri sosyal medyada anlatan tanıtım videoları ve görseller üretiyorum.',
  email: 'zeynepnyuksell@gmail.com',
  photo: '/media/profil/zeynep.jpg',
  /**
   * CV dosyası: public/cv/ içine koyup yolunu yaz, ör. '/cv/Zeynepnur-Yuksel-CV.pdf'.
   * Boşsa "CV indir" butonları görünmez.
   */
  cv: '',
  /** href boş olan link gösterilmez */
  links: [
    { label: 'GitHub', href: 'https://github.com/zeynepyuksell' },
    { label: 'LinkedIn', href: '' }, // TODO: https://www.linkedin.com/in/kullanici-adin
  ],
}

/** "Hakkımda" metni. İlk `visible` kadar paragraf doğrudan görünür, kalanı "Devamını oku" ile açılır. */
export const about = {
  visible: 2,
  paragraphs: [
    {
      label: 'Yazılımda',
      text: 'React Native, Expo ve TypeScript ile gerçek kullanıcıların elindeki uygulamaları geliştiriyorum. Essa’yı App Store ve Google Play’e taşıyan ekipteydim; push bildirimlerinden mağaza yayınına kadar sürecin içindeydim. Figma’daki bir ekranı hızlı, temiz ve kullanıcı dostu bir arayüze dönüştürmek en sevdiğim an.',
    },
    {
      label: 'Dijital pazarlamada',
      text: 'UDES, MarginLane ve SınavTeşhis için sosyal medya kurgusu, Reels, tanıtım videoları ve kampanya görselleri üretiyorum. Bir ürünün ne işe yaradığını birkaç saniyede anlaşılır kılmak benim işim.',
    },
    {
      label: 'Backend’de',
      text: 'AI-assisted çalışıyorum: Cursor ve Claude ile birlikte Node.js, Express, Bun, Prisma ve PostgreSQL üzerinde API’ler geliştiriyorum. JWT kimlik doğrulama, rol tabanlı yetkilendirme, rate limiting, Swagger dokümantasyonu ve Docker bu projelerde öğrendiklerim; Okuyucu Kulübü hepsinin bir araya geldiği yer.',
    },
    {
      label: 'İkisi birlikte',
      text: 'Bir ürünü hem geliştirip hem de dünyaya anlatabiliyorum.',
    },
  ],
  signature: '— Zeynep',
}

/** Yetenekler — sitedeki tek teknoloji listesi */
/** color: sky = yazılım, sun = backend, rose = tasarım/pazarlama, paper = AI */
export const skillSets: { title: string; lang: 'tr' | 'en'; color: 'sky' | 'sun' | 'rose' | 'paper'; items: string[] }[] = [
  {
    title: 'Mobile & Frontend',
    lang: 'en',
    color: 'sky',
    items: [
      'React Native', 'Expo', 'TypeScript', 'React Navigation', 'Zustand', 'React Hooks',
      'react-hook-form', 'NativeWind', 'Tailwind CSS', 'Next.js', 'Vite', 'HTML / CSS / JS',
    ],
  },
  {
    title: 'Backend · AI-assisted',
    lang: 'en',
    color: 'sun',
    items: ['Node.js', 'Express', 'Prisma', 'Bun', 'PostgreSQL', 'Firebase / Firestore', 'Docker', 'Postman', 'Git & GitHub'],
  },
  {
    title: 'Tasarım & video',
    lang: 'tr',
    color: 'rose',
    items: [
      'Figma — Auto Layout, Components, Variants',
      'Design Systems & Developer Handoff',
      'Canva', 'ElevenLabs', 'FFmpeg', 'HyperFrames', 'Blender',
    ],
  },
  {
    title: 'AI iş akışı',
    lang: 'tr',
    color: 'paper',
    items: ['Cursor', 'AntiGravity IDE', 'Claude'],
  },
]

/** Deneyim */
export const experience: { org: string; orgLang?: 'en'; role: string; when?: string; what: string }[] = [
  {
    org: 'JuniusTech',
    orgLang: 'en',
    role: 'Mobile Developer',
    when: 'Eki 2025 – Haz 2026',
    what: 'Essa mobil uygulamasının geliştirilmesi, App Store ve Google Play yayını ve bakımı. Staj programını tamamlayıp ekipte devam ettim.',
  },
  {
    org: 'Invora Digital',
    orgLang: 'en',
    role: 'Dijital pazarlama · Video & görsel içerik',
    when: '', // TODO: başlangıç tarihi
    what: 'UDES, MarginLane ve SınavTeşhis için LinkedIn, Instagram ve Facebook içerik kurgusu, tanıtım videoları ve görseller.',
  },
  {
    org: 'OnlyJS Yazılım Akademi & Yazılım.xyz',
    role: 'Mobile Developer Intern',
    when: 'Tem – Ağu 2024',
    what: 'Evim emlak uygulamasında React Native ve TypeScript ile ekran ve bileşen geliştirme, REST API entegrasyonu.',
  },
]

/** Eğitim & programlar */
export const education: { place: string; what: string; when?: string }[] = [
  { place: 'Anadolu Üniversitesi', what: 'Web Tasarımı ve Kodlama', when: '2023 – 2025' },
  { place: 'OnlyJS Akademi', what: 'Mobile Developer Programı — Mobile & Frontend Developer sertifikaları', when: '2024 – 2025' },
  { place: 'Ufuk Üniversitesi', what: 'Tıbbi Laboratuvar', when: '2021 – 2023' },
  { place: 'Tech İstanbul (İBB)', what: 'Node.js ile Yazılım Geliştirme sertifikası' },
  { place: 'Sabancı Vakfı & UNDP', what: 'Geleceğini Kuran Genç Kadınlar — Yapay Zekâ Eğitimi (TOBB ETÜ Garaj X TEKMER)' },
  { place: 'IBM ile Kodluyoruz', what: 'AI4Future' },
]
