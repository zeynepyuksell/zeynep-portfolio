/** Kişisel bilgiler, yetenekler ve eğitim — hepsini buradan düzenle. */

export const profile = {
  fullName: 'Zeynepnur Yüksel',
  shortName: 'Zeynep',
  title: 'Mobile & Frontend Developer',
  subtitle: 'React Native · TypeScript · Web — ve ürünü anlatan içerikler',
  email: 'zeynepnyuksell@gmail.com',
  /** public/media/profil/ içine kendi fotoğrafını koy. Boşsa baş harfler görünür. */
  photo: '/media/profil/zeynep.jpg',
  links: [
    { label: 'GitHub', href: 'https://github.com/zeynepyuksell' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // TODO: kendi linkin
  ],
  /** Tıklanınca açılan not kağıdındaki metin */
  note: {
    title: 'Kısaca ben',
    paragraphs: [
      'Yazılımda: React Native, Expo ve TypeScript ile gerçek kullanıcıların elindeki uygulamaları geliştiriyorum. Essa’yı App Store ve Google Play’e taşıyan ekipteydim; push bildirimlerinden mağaza yayınına kadar sürecin içindeydim. Figma’daki bir ekranı hızlı, temiz ve kullanıcı dostu bir arayüze dönüştürmek en sevdiğim an.',
      'Backend’de AI-assisted çalışıyorum: Cursor ve Claude ile birlikte Node.js, Express, Bun, Prisma ve PostgreSQL üzerinde API’ler geliştiriyorum. JWT kimlik doğrulama, rol tabanlı yetkilendirme, rate limiting, Swagger dokümantasyonu ve Docker bu projelerde öğrendiklerim; Okuyucu Kulübü hepsinin bir araya geldiği yer.',
      'Dijital pazarlamada: UDES, MarginLane ve SınavTeşhis için sosyal medya kurgusu, Reels, tanıtım videoları ve kampanya görselleri üretiyorum. Bir ürünün ne işe yaradığını birkaç saniyede anlaşılır kılmak benim işim.',
      'İkisi birlikte: bir ürünü hem geliştirip hem de dünyaya anlatabiliyorum.',
    ],
    signature: '— Zeynep',
  },
}

/** Sürüklenebilir sticker'lar: "kullandığım araçlar" */
export const stickers = [
  { label: 'React Native', color: 'sky' },
  { label: 'TypeScript', color: 'grape' },
  { label: 'Expo', color: 'paper' },
  { label: 'Zustand', color: 'sun' },
  { label: 'Figma', color: 'rose' },
  { label: 'FFmpeg', color: 'fern' },
  { label: 'Firebase', color: 'tomato' },
] as const

/** "Repertuvar" — beceri setleri */
export const skillSets = [
  {
    title: 'Mobile & Frontend',
    color: 'sky',
    items: [
      'React Native', 'Expo', 'TypeScript', 'React Navigation', 'Zustand', 'React Hooks',
      'react-hook-form', 'NativeWind', 'Tailwind CSS', 'Next.js', 'Vite', 'HTML / CSS / JS',
    ],
  },
  {
    title: 'Backend · AI-assisted',
    color: 'sun',
    items: ['Node.js', 'Express', 'Prisma', 'Bun', 'PostgreSQL', 'Firebase / Firestore', 'Docker', 'Postman', 'GitHub'],
  },
  {
    title: 'Tasarım & Video',
    color: 'rose',
    items: [
      'Figma — Auto Layout, Components, Variants',
      'Design Systems & Developer Handoff',
      'Canva', 'ElevenLabs', 'FFmpeg', 'HyperFrames', 'Blender',
    ],
  },
  {
    title: 'AI İş Akışı',
    color: 'grape',
    items: ['Cursor', 'AntiGravity IDE', 'Claude'],
  },
] as const

/** Eğitim & sertifikalar — "turne geçmişi" */
export const background = [
  { place: 'Anadolu Üniversitesi', what: 'Web Tasarımı ve Kodlama', when: '2023 – 2025' },
  { place: 'OnlyJS Akademi', what: 'Mobil & Frontend eğitimi (1.5 yıl)', when: '2024 – 2025' },
  {
    place: 'Sabancı Vakfı & UNDP',
    what: 'Geleceğini Kuran Genç Kadınlar — Yapay Zekâ Eğitimi (TOBB ETÜ Garaj X TEKMER)',
    when: '',
  },
  { place: 'IBM ile Kodluyoruz', what: 'AI4Future', when: '' },
  {
    place: 'Ufuk Üniversitesi',
    what: 'Tıbbi Laboratuvar — TOBB ETÜ Hastanesi & Etlik Şehir Hastanesi stajları',
    when: '2021 – 2023',
  },
]
