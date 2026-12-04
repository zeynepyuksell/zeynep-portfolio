import { motion } from 'framer-motion'
import { skillSets } from '../data/profile'

/** Yetenekler — sitedeki tek teknoloji listesi */
export default function Skills() {
  return (
    <section
      id="yetenekler"
      aria-labelledby="yetenekler-baslik"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36"
    >
      <p className="eyebrow">[ repertuvar ]</p>
      <h2 id="yetenekler-baslik" className="headline mt-5 text-6xl text-paper md:text-8xl">
        Yetenekler
      </h2>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillSets.map((set, i) => (
          <motion.div
            key={set.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 180, damping: 22, delay: i * 0.06 }}
            className="rounded-[16px] border border-paper/15 bg-coal p-6"
          >
            <h3 lang={set.lang} className="headline text-3xl text-paper">
              {set.title}
            </h3>
            <ul lang="en" className="mt-5 space-y-2 text-[15px] leading-snug text-paper/85">
              {set.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span className="text-sun" aria-hidden>
                    ✶
                  </span>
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
