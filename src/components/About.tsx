import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { about } from '../data/profile'

/**
 * Hakkımda: not kağıdı. İlk paragraflar doğrudan görünür,
 * "Devamını oku" ile kağıt aşağı doğru uzayıp kalanını gösterir.
 */
export default function About() {
  const [open, setOpen] = useState(false)
  const shown = about.paragraphs.slice(0, about.visible)
  const rest = about.paragraphs.slice(about.visible)

  return (
    <section id="hakkimda" aria-labelledby="hakkimda-baslik" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 md:grid-cols-[1fr_1.3fr] md:items-start">
        <div className="md:sticky md:top-28">
          <p className="eyebrow">[ kısaca ben ]</p>
          <h2 id="hakkimda-baslik" className="headline mt-5 text-6xl text-paper md:text-7xl">
            Hakkımda
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-paper/75">
            Yazılım ve dijital pazarlama, aynı sahnede: ürünü geliştiriyorum, sonra dünyaya anlatıyorum.
          </p>
        </div>

        <motion.article
          layout
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="ruled relative rounded-[4px] bg-paper px-7 pb-8 pt-10 text-ink shadow-[0_24px_50px_-24px_rgba(0,0,0,.9)] md:px-11"
        >
          <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-sun/80" aria-hidden />

          <div className="space-y-5 text-[16px] leading-[28px]">
            {shown.map((p) => (
              <p key={p.label}>
                <strong className="font-semibold">{p.label}:</strong> {p.text}
              </p>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="hakkimda-devam"
                key="more"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="space-y-5 pt-5 text-[16px] leading-[28px]">
                  {rest.map((p) => (
                    <p key={p.label}>
                      <strong className="font-semibold">{p.label}:</strong> {p.text}
                    </p>
                  ))}
                  <p className="text-right font-mono text-sm">{about.signature}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {rest.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="hakkimda-devam"
              className="mt-6 rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              {open ? 'Daha az göster ↑' : 'Devamını oku ↓'}
            </button>
          )}
        </motion.article>
      </div>
    </section>
  )
}
