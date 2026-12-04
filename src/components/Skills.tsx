import { motion } from 'framer-motion'
import { skillSets } from '../data/profile'

const cardBg = { sky: 'bg-sky', sun: 'bg-sun', rose: 'bg-rose', paper: 'bg-paper' } as const
// Başlık "blob"u: kart açık renkse koyu, değilse açık
const blobCls = { sky: 'bg-paper text-ink', sun: 'bg-paper text-ink', rose: 'bg-paper text-ink', paper: 'bg-ink text-paper' } as const

/** Yetenekler — sitedeki tek teknoloji listesi; renkli setler */
export default function Skills() {
  return (
    <section
      id="yetenekler"
      aria-labelledby="yetenekler-baslik"
      className="scroll-mt-24 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="eyebrow">[ repertuvar ]</p>
        <h2 id="yetenekler-baslik" className="headline mt-5 text-6xl text-paper md:text-8xl">
          Yetenekler
        </h2>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl snap-x gap-5 overflow-x-auto px-6 pb-8 md:grid md:grid-cols-2 md:overflow-visible md:px-10 lg:grid-cols-4">
        {skillSets.map((set, i) => (
          <motion.div
            key={set.title}
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
            whileHover={{ y: -12, rotate: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 180, damping: 20, delay: i * 0.08 }}
            className={`flex min-h-[380px] w-[78vw] shrink-0 snap-center flex-col rounded-[16px] p-6 text-ink sm:w-[300px] md:w-auto ${cardBg[set.color]}`}
          >
            <span className="font-mono text-xs">Set {i + 1}</span>
            <div
              className={`mt-4 grid place-items-center rounded-[46%_54%_42%_58%/55%_45%_55%_45%] px-4 py-7 ${blobCls[set.color]}`}
            >
              <h3 lang={set.lang} className="headline text-center text-3xl">
                {set.title}
              </h3>
            </div>
            <ul lang="en" className="mt-6 space-y-2 text-[15px] leading-snug">
              {set.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span aria-hidden>✶</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
