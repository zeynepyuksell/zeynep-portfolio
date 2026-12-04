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
├─ index.html                 # meta + Open Graph (paylaşım önizlemesi) + favicon
├─ vercel.json                # /projeler/<id> adreslerinin Vercel'de çalışması için
├─ tailwind.config.js         # renkler: sky = yazılım, rose = dijital pazarlama, sun = vurgu
├─ public/
│  ├─ og-image.jpg            # LinkedIn/WhatsApp paylaşım görseli (1200×630)
│  ├─ favicon.ico, apple-touch-icon.png
│  ├─ cv/                     # ← CV PDF'ini buraya koy (profile.ts → cv)
│  └─ media/<proje>/          # kapak.jpg (+ -480/-800.webp), ekran görüntüleri, videolar
└─ src/
   ├─ App.tsx                 # sayfa sırası + /projeler/<id> yönlendirmesi
   ├─ data/
   │  ├─ projects.ts          # ← PROJELER: metin, stack, medya, linkler, metrikler
   │  └─ profile.ts           # ← isim, rol, hakkımda, yetenekler, deneyim, eğitim, linkler, CV
   └─ components/
      ├─ Nav.tsx              # Projeler · Yetenekler · Deneyim & Eğitim · İletişim
      ├─ Hero.tsx             # isim + rol + kısa tanıtım + backstage pass kartı
      ├─ About.tsx            # "Hakkımda" not kağıdı (Devamını oku)
      ├─ Marquee.tsx          # dekoratif kayan şerit
      ├─ Projects.tsx         # filtre + bilet kartları
      ├─ TicketCard.tsx       # tek proje kartı
      ├─ ProjectDetail.tsx    # /projeler/<id> detay sayfası
      ├─ MediaSlot.tsx        # video/görsel
      ├─ Skills.tsx           # yetenekler (sitedeki tek teknoloji listesi)
      ├─ Resume.tsx           # deneyim & eğitim + CV indir
      ├─ Contact.tsx          # iletişim + footer
      └─ colors.ts            # kategori → renk eşlemesi, kapak srcset
```

Not: `NoteCard.tsx`, `Setlist.tsx`, `Background.tsx`, `TicketGrid.tsx` artık kullanılmıyor, silebilirsin:
`git rm src/components/NoteCard.tsx src/components/Setlist.tsx src/components/Background.tsx src/components/TicketGrid.tsx`

## Türkçe büyük harf kuralı
Sayfa `lang="tr"` olduğu için büyük harfe çevrilen İngilizce kelimelerde i → İ olur (TYPESCRİPT).
İngilizce başlık/etiketlere `lang="en"` ver (projelerde `titleLang: 'en'`), URL'leri asla büyük harfle yazma.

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

### 2. Kart kapak görseli
`cover: '/media/udes/kapak.jpg'` — aynı klasörde `kapak-480.webp` ve `kapak-800.webp` de olmalı:
```bash
ffmpeg -i kapak.jpg -vf scale=480:-2 -c:v libwebp -quality 80 kapak-480.webp
ffmpeg -i kapak.jpg -vf scale=800:-2 -c:v libwebp -quality 80 kapak-800.webp
```

### 3. Profil fotoğrafı
`public/media/profil/zeynep.jpg` koy ve `src/data/profile.ts` → `photo: '/media/profil/zeynep.jpg'`.

### 4. Linkler
- `profile.ts` → GitHub / LinkedIn / Instagram linklerini kendi adreslerinle değiştir (şu an `TODO`).
- `projects.ts` → Essa için App Store / Google Play, SkillSwap için GitHub linkleri yorum satırı olarak hazır.

## Yayınlama
`npm run build` sonrası `dist/` klasörünü Vercel, Netlify veya GitHub Pages'e yükleyebilirsin.
Vercel'de: repo'yu bağla → Framework: Vite → Deploy.
