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
    <div className="relative flex justify-center md:justify-end" aria-hidden>
      {/* Askı ipi (yalnızca geniş ekranda) */}
      <div className="absolute -top-40 right-[124px] hidden h-48 w-3 bg-sky md:block">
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
        // touch-pan-y: mobilde kartın üstünden parmakla sayfa kaydırılabilir
        className="relative z-10 w-[260px] cursor-grab touch-pan-y select-none rounded-[14px] bg-rose p-5 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]"
      >
        <div className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rounded-md bg-coal" />
        <div className="absolute left-1/2 top-1 h-2 w-8 -translate-x-1/2 rounded-full bg-ink/40" />

        <div lang="en" className="mt-3 flex items-start justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.14em]">Backstage</span>
          <span className="rounded-full border border-ink px-2 py-0.5 font-mono text-xs uppercase">All access</span>
        </div>

        <p lang="en" className="headline mt-4 text-[36px]">
          Mobile &amp;
          <br />
          Frontend Dev
        </p>
        <p
          lang="en"
          className="mt-2 inline-block -rotate-2 rounded-[4px] bg-ink px-2 py-1 font-display text-[18px] uppercase leading-none tracking-tight text-rose"
        >
          + Digital Marketing
        </p>

        <div className="mt-5 flex items-end gap-4">
          <div className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-md bg-paper">
            {profile.photo ? (
              <img src={profile.photo} alt="" width={80} height={96} className="h-full w-full object-cover" />
            ) : (
              <span className="headline text-3xl text-ink/30">{initials}</span>
            )}
          </div>
          <div className="pb-1">
            <p className="font-mono text-xs uppercase tracking-wider">Ad / Name</p>
            <p className="font-semibold leading-tight">{profile.fullName}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider">Pass no.</p>
            <p className="font-mono text-sm">ZY—2026</p>
          </div>
        </div>

        <div className="barcode mt-5 h-8 w-full text-ink" />
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-[1.35fr_1fr] md:px-10">
        <div className="flex flex-col justify-center">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            [ backstage pass — portfolyo ]
          </motion.p>

          {/* İsim = sayfanın ana başlığı */}
          <motion.h1
            className="headline mt-6 text-[17vw] !leading-[1.08] text-paper sm:text-[13vw] md:text-[7.4vw] xl:text-[108px]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
          >
            Zeynepnur
            <br />
            Yüksel
          </motion.h1>

          <motion.p
            lang="en"
            className="mt-6 font-display text-2xl uppercase leading-tight tracking-tight md:text-3xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
          >
            <span className="text-sky">{profile.role}</span>
            <span className="text-paper/50"> + </span>
            <span className="text-rose">{profile.secondRole}</span>
          </motion.p>

          <motion.p
            className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a
              href="#projeler"
              className="rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              İşlerimi gör →
            </a>
            {profile.cv ? (
              <a
                href={profile.cv}
                download
                className="rounded-full border border-paper/40 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper"
              >
                CV indir (PDF) ↓
              </a>
            ) : (
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-paper/40 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper"
              >
                Yeni projelere açığım
              </a>
            )}
          </motion.div>
        </div>

        <div className="md:pt-28">
          <BackstagePass />
        </div>
      </div>
    </section>
  )
}
