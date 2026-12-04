# Zeynepnur Yüksel — Portfolyo

React + TypeScript + Vite + Tailwind CSS + Framer Motion.
Koyu zemin, editoryal kalın tipografi, "backstage pass / bilet / not kağıdı" konsepti.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ klasörüne üretim çıktısı
```

Node 18+ gerekir.

## Klasör yapısı

```
zeynep-portfolio/
├─ index.html                 # fontlar (Anton, Inter, JetBrains Mono) + meta
├─ tailwind.config.js         # renk paleti ve font aileleri
├─ public/
│  └─ media/                  # ← KENDİ GÖRSEL & VİDEOLARIN BURAYA
│     ├─ profil/              #   hero kartındaki fotoğraf
│     ├─ essa/  evim/  skillswap/  okuyucu-kulubu/
│     └─ udes/  marginlane/  sinavteshis/
└─ src/
   ├─ App.tsx                 # sayfa sırası + detay görünümünün açılıp kapanması
   ├─ index.css               # .headline, .eyebrow, not çizgileri, barkod
   ├─ types.ts                # Project, MediaItem tipleri
   ├─ data/
   │  ├─ projects.ts          # ← TÜM PROJE METİNLERİ, STACK, MEDYA YOLLARI
   │  └─ profile.ts           # ← isim, e-posta, linkler, not metni, beceriler, eğitim
   └─ components/
      ├─ Nav.tsx              # sabit üst menü
      ├─ Hero.tsx             # başlık + sürüklenebilir backstage pass kartı + dev isim
      ├─ About.tsx            # sürüklenebilir araç sticker'ları
      ├─ NoteCard.tsx         # tıklanınca büyüyerek açılan not kağıdı
      ├─ Marquee.tsx          # yatay akan delikli şerit
      ├─ TicketGrid.tsx       # filtre (Hepsi / Kod / İçerik) + bilet ızgarası
      ├─ TicketCard.tsx       # tek bilet kartı
      ├─ ProjectDetail.tsx    # tam ekran detay: künye, dev başlık, medya, rol, stack
      ├─ MediaSlot.tsx        # video/görsel alanı (boşsa yer tutucu gösterir)
      ├─ Setlist.tsx          # "Repertuvar" beceri kartları
      ├─ Background.tsx       # eğitim & programlar
      ├─ Contact.tsx          # iletişim + footer
      └─ colors.ts            # renk adı → Tailwind sınıfı eşlemesi
```

## Kendi içeriğini ekleme

### 1. Ekran kayıtları ve görseller
Her projenin detay sayfasında, dosya eklenmemiş alanlarda kesikli çerçeveli bir yer tutucu ve
koyacağın dosyanın önerilen yolu yazıyor (ör. `public/media/essa/ekran-kaydi.mp4`).

1. Dosyayı ilgili klasöre koy: `public/media/essa/ekran-kaydi.mp4`
2. `src/data/projects.ts` içinde o medyaya `src` ekle:

```ts
{ type: 'video', frame: 'phone', alt: 'Essa ekran kaydı',
  src: '/media/essa/ekran-kaydi.mp4',      // ← ekle
  poster: '/media/essa/kapak.jpg' }         // ← opsiyonel kapak
```

- `frame: 'phone'` → dikey telefon çerçevesi (iPhone ekran kayıtları için)
- `frame: 'wide'` → yatay görsel / Swagger ekranı / LinkedIn görseli
- Yeni medya eklemek için diziye yeni bir obje eklemen yeterli.

**Video ipucu:** Ekran kayıtlarını web için küçült:
```bash
ffmpeg -i kayit.mov -vf "scale=720:-2" -c:v libx264 -crf 26 -preset veryfast -an ekran-kaydi.mp4
```

### 2. Bilet kapak görseli
`projects.ts` içinde projeye `cover: '/media/udes/kapak.jpg'` eklersen, bilette büyük başlık
yerine bu görsel görünür.

### 3. Profil fotoğrafı
`public/media/profil/zeynep.jpg` koy ve `src/data/profile.ts` → `photo: '/media/profil/zeynep.jpg'`.

### 4. Linkler
- `profile.ts` → GitHub / LinkedIn / Instagram linklerini kendi adreslerinle değiştir (şu an `TODO`).
- `projects.ts` → Essa için App Store / Google Play, SkillSwap için GitHub linkleri yorum satırı olarak hazır.

## Yayınlama
`npm run build` sonrası `dist/` klasörünü Vercel, Netlify veya GitHub Pages'e yükleyebilirsin.
Vercel'de: repo'yu bağla → Framework: Vite → Deploy.
