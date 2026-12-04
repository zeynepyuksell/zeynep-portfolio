import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../types'
import { bgClass, onColor } from './colors'
import MediaSlot from './MediaSlot'

interface Props {
  project: Project
  onClose: () => void
  onNavigate: (id: string) => void
}

const ease = [0.22, 1, 0.36, 1] as const

/** Bilete tıklanınca alttan kayarak gelen tam ekran detay sayfası */
export default function ProjectDetail({ project, onClose, onNavigate }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const idx = projects.findIndex((p) => p.id === project.id)
  const next = projects[(idx + 1) % projects.length]

  // Arka plan kaydırmasını kilitle, Esc ile kapat
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const phoneMedia = project.media.filter((m) => m.frame === 'phone')
  const wideMedia = project.media.filter((m) => m.frame !== 'phone')

  const info = [
    { k: 'Rolüm', v: project.role },
    { k: 'Ekip / Müşteri', v: project.org },
    { k: 'Dönem', v: project.period ?? '—' },
    { k: 'Araçlar', v: project.stack.slice(0, 3).join(', ') },
  ]

  return (
    <motion.div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 overflow-y-auto bg-ink"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.7, ease }}
    >
      {/* Üst çubuk */}
      <div className="sticky top-0 z-10 flex items-center justify-between bg-ink/90 px-6 py-5 backdrop-blur-sm md:px-10">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="font-mono text-[11px] uppercase tracking-widest text-paper/70 hover:text-sun"
        >
          ← Biletlere dön
        </button>
        <span className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${bgClass[project.color]} ${onColor[project.color]}`}>
          {project.category}
        </span>
      </div>

      <article className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
        {/* Bilgi satırı — referanstaki editoryal künye */}
        <motion.dl
          className="grid grid-cols-2 gap-6 border-b border-paper/10 py-8 md:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {info.map((i) => (
            <div key={i.k}>
              <dt className="eyebrow">{i.k}</dt>
              <dd className="mt-2 text-sm text-paper">{i.v}</dd>
            </div>
          ))}
        </motion.dl>

        {/* Dev başlık */}
        <motion.h1
          lang={project.titleLang}
          className="headline mt-14 text-[18vw] text-paper md:text-[11vw] xl:text-[150px]"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.25 }}
        >
          {project.title}
        </motion.h1>

        <motion.p
          className="mt-10 max-w-3xl text-xl leading-relaxed text-paper/75 md:text-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          {project.summary}
        </motion.p>

        {/* MEDYA ALANI — ekran kayıtları ve görseller (src/data/projects.ts → media) */}
        <section className="mt-24">
          <p className="eyebrow">[ ekran kayıtları & görseller ]</p>
          {phoneMedia.length > 0 && (
            <div className="mt-8 flex gap-8 overflow-x-auto pb-4">
              {phoneMedia.map((m, i) => (
                <MediaSlot key={i} item={m} />
              ))}
            </div>
          )}
          {wideMedia.length > 0 && (
            <div className={`mt-8 grid gap-8 ${wideMedia.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {wideMedia.map((m, i) => (
                <MediaSlot key={i} item={m} />
              ))}
            </div>
          )}
        </section>

        {/* Rolüm + Stack */}
        <section className="mt-28 grid gap-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">[ rolüm & yaptıklarım ]</p>
            <ol className="mt-8 space-y-6">
              {project.highlights.map((h, i) => (
                <li key={h} className="flex gap-5 border-t border-paper/10 pt-6">
                  <span className="font-mono text-xs text-sun">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed text-paper/85">{h}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="eyebrow">[ tech stack ]</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {project.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-paper/20 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-paper/85"
                >
                  {s}
                </li>
              ))}
            </ul>

            {project.links && project.links.length > 0 && (
              <div className="mt-12">
                <p className="eyebrow">[ bağlantılar ]</p>
                <ul className="mt-5 space-y-3">
                  {project.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="headline text-3xl text-paper underline decoration-sun decoration-2 underline-offset-8 hover:text-sun"
                      >
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Sıradaki bilet */}
        <button
          type="button"
          onClick={() => {
            onNavigate(next.id)
            scrollRef.current?.scrollTo({ top: 0 })
          }}
          className={`group mt-32 flex w-full items-center justify-between rounded-[18px] px-8 py-10 text-left ${bgClass[next.color]} ${onColor[next.color]}`}
        >
          <span>
            <span className="block font-mono text-[10px] uppercase tracking-widest opacity-70">Sıradaki bilet</span>
            <span lang={next.titleLang} className="headline mt-2 block text-5xl md:text-7xl">{next.title}</span>
          </span>
          <span className="headline text-5xl transition-transform group-hover:translate-x-2">→</span>
        </button>
      </article>
    </motion.div>
  )
}
