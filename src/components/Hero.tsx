import { motion } from 'framer-motion'
import { profile } from '../data/profile'

const ease = [0.22, 1, 0.36, 1] as const

/** Boyun askılı "All Access" kartı — sürüklenebilir, bırakınca yerine sallanarak döner */
function BackstagePass() {
  const initials = profile.fullName
    .split(' ')
    .map((w) => w[0])
    .join('')

  return (
    <div className="relative flex justify-center md:justify-end">
      {/* Askı ipi */}
      <div className="absolute -top-40 right-[124px] hidden h-48 w-3 bg-grape md:block">
        <div className="h-full w-full bg-[repeating-linear-gradient(0deg,transparent_0_10px,rgba(0,0,0,.18)_10px_12px)]" />
      </div>

      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.35}
        dragConstraints={{ top: -40, bottom: 80, left: -80, right: 80 }}
        whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
        initial={{ rotate: -14, y: -60, opacity: 0 }}
        animate={{ rotate: [-14, 6, -3, 2, 0], y: 0, opacity: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut', delay: 0.3 }}
        whileHover={{ rotate: -2 }}
        style={{ transformOrigin: '50% -20%' }}
        className="relative z-10 w-[260px] cursor-grab touch-none select-none rounded-[14px] bg-rose p-5 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]"
      >
        {/* Klips */}
        <div className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rounded-md bg-coal" />
        <div className="absolute left-1/2 top-1 h-2 w-8 -translate-x-1/2 rounded-full bg-ink/40" />

        <div className="mt-3 flex items-start justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Backstage</span>
          <span className="rounded-full border border-ink px-2 py-0.5 font-mono text-[10px] uppercase">
            All access
          </span>
        </div>

        <p lang="en" className="headline mt-4 text-[36px] text-ink">
          Mobile &amp;
          <br />
          Frontend Dev
        </p>
        <p lang="en" className="mt-2 inline-block -rotate-2 rounded-[4px] bg-ink px-2 py-1 font-display text-[18px] uppercase leading-none tracking-tight text-rose">
          + Digital Marketing
        </p>

        <div className="mt-5 flex items-end gap-4">
          {/* FOTOĞRAF ALANI — profile.photo doldurulunca görünür */}
          <div className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-md bg-paper">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.fullName} className="h-full w-full object-cover" />
            ) : (
              <span className="headline text-3xl text-ink/30">{initials}</span>
            )}
          </div>
          <div className="pb-1">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">Ad / Name</p>
            <p className="font-semibold leading-tight">{profile.fullName}</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-ink/60">Pass no.</p>
            <p className="font-mono text-sm">ZY—2026</p>
          </div>
        </div>

        <div className="barcode mt-5 h-8 w-full text-ink" aria-hidden />
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-[1.3fr_1fr] md:px-10">
        <div className="flex flex-col justify-center">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            [ portfolyo — {new Date().getFullYear()} ]
          </motion.p>

          <motion.h1
            className="headline mt-6 text-[13vw] text-paper md:text-[6.4vw] xl:text-[92px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
          >
            Sahne arkası
            <br />
            <span className="text-sun">geçişin</span> hazır
          </motion.h1>

          <motion.p
            className="mt-10 max-w-md text-lg leading-relaxed text-paper/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            Mağazada yayında olan mobil uygulamalar geliştiriyorum; aynı ürünü sosyal medyada anlatan görselleri ve
            videoları da üretiyorum.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a
              href="#biletler"
              className="rounded-full bg-paper px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-transform hover:-translate-y-0.5"
            >
              Biletlere bak →
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-paper/30 px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper"
            >
              Yeni projelere açığım
            </a>
          </motion.div>
        </div>

        <div className="pt-24 md:pt-28">
          <BackstagePass />
        </div>
      </div>

      {/* Dev isim — sayfanın altına taşan editoryal yazı */}
      <motion.div
        className="mt-20 select-none whitespace-nowrap px-2 md:mt-16"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.2 }}
        aria-hidden
      >
        <p className="headline text-center text-[11.5vw] leading-[0.8] text-paper">Zeynepnur Yüksel</p>
      </motion.div>
    </section>
  )
}
