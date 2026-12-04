import { motion } from 'framer-motion'
import { background } from '../data/profile'

/** Eğitim & programlar — "turne geçmişi" listesi */
export default function Background() {
  return (
    <section id="gecmis" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-32 md:px-10 md:pb-44">
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">[ turne geçmişi ]</p>
          <h2 className="headline mt-5 text-6xl text-paper md:text-7xl">
            Eğitim &amp;
            <br />
            programlar
          </h2>
        </div>

        <ul>
          {background.map((b, i) => (
            <motion.li
              key={b.place}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-paper/10 py-7 last:border-b"
            >
              <span className="headline text-3xl text-paper transition-colors group-hover:text-sun md:text-4xl">
                {b.place}
              </span>
              <span className="self-center font-mono text-xs text-muted">{b.when}</span>
              <span className="col-span-2 text-paper/60">{b.what}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
