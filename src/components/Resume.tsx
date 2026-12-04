import { motion } from 'framer-motion'
import { education, experience, profile } from '../data/profile'

/** Deneyim & Eğitim */
export default function Resume() {
  return (
    <section
      id="deneyim"
      aria-labelledby="deneyim-baslik"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">[ turne geçmişi ]</p>
          <h2 id="deneyim-baslik" className="headline mt-5 text-6xl text-paper md:text-8xl">
            Deneyim &amp; Eğitim
          </h2>
        </div>
        {profile.cv && (
          <a
            href={profile.cv}
            download
            className="self-start rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 md:self-auto"
          >
            CV indir (PDF) ↓
          </a>
        )}
      </div>

      <div className="mt-14 grid gap-16 lg:grid-cols-2">
        <div>
          <h3 className="eyebrow">[ deneyim ]</h3>
          <ul className="mt-4">
            {experience.map((e, i) => (
              <motion.li
                key={e.org}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="border-t border-paper/15 py-6 last:border-b"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p lang={e.orgLang} className="headline text-3xl text-paper">
                    {e.org}
                  </p>
                  {e.when && <p className="font-mono text-sm text-paper/70">{e.when}</p>}
                </div>
                <p className="mt-1 font-semibold text-paper/90">{e.role}</p>
                <p className="mt-2 leading-relaxed text-paper/75">{e.what}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">[ eğitim & programlar ]</h3>
          <ul className="mt-4">
            {education.map((b, i) => (
              <motion.li
                key={b.place}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border-t border-paper/15 py-5 last:border-b"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="text-xl font-semibold text-paper">{b.place}</p>
                  {b.when && <p className="font-mono text-sm text-paper/70">{b.when}</p>}
                </div>
                <p className="mt-1 text-paper/75">{b.what}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
