import { motion } from 'framer-motion'
import { skillSets } from '../data/profile'
import { bgClass, onColor } from './colors'

/** "Repertuvar" — beceri setleri, yan yana dizilmiş bilet koçanları gibi */
export default function Setlist() {
  return (
    <section id="repertuvar" className="scroll-mt-24 py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
        <p className="eyebrow">[ tam liste ]</p>
        <h2 className="headline mt-5 text-6xl text-paper md:text-8xl">Repertuvar</h2>
        <p className="mx-auto mt-6 max-w-lg text-paper/60">
          Mobil ve web arayüzünden backend’e, Figma’dan yayına hazır videoya kadar kullandığım araçlar.
        </p>
      </div>

      <div className="mx-auto mt-20 flex max-w-7xl snap-x gap-5 overflow-x-auto px-6 pb-8 md:grid md:grid-cols-4 md:overflow-visible md:px-10">
        {skillSets.map((set, i) => (
          <motion.div
            key={set.title}
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
            whileHover={{ y: -14, rotate: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 180, damping: 20, delay: i * 0.08 }}
            className={`flex min-h-[380px] w-[78vw] shrink-0 snap-center flex-col rounded-[16px] p-6 sm:w-[300px] md:w-auto ${
              bgClass[set.color]
            } ${onColor[set.color]}`}
          >
            <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">Set {i + 1}</span>
            {/* Blob başlık */}
            <div className="mt-5 grid place-items-center rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-paper px-4 py-8 text-ink">
              <h3 className="headline text-center text-3xl">{set.title}</h3>
            </div>
            <ul className="mt-6 space-y-2 text-sm leading-snug">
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
