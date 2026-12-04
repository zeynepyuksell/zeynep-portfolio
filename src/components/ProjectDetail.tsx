import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../types'
import { kindBg, kindLabel } from './colors'
import MediaSlot from './MediaSlot'

interface Props {
  project: Project
  onClose: () => void
  onNavigate: (id: string) => void
}

const ease = [0.22, 1, 0.36, 1] as const

/** /projeler/<id> adresinde açılan tam ekran proje sayfası */
export default function ProjectDetail({ project, onClose, onNavigate }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const idx = projects.findIndex((p) => p.id === project.id)
  const next = projects[(idx + 1) % projects.length]

  // Arka plan kaydırmasını kilitle, Esc ile kapat, odağı içeri al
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

  // Başka projeye geçince en üste dön
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [project.id])

  const media = project.media.filter((m) => m.src)
  const phoneMedia = media.filter((m) => m.frame === 'phone')
  // 2'den fazla telefon ekranı varsa tam genişlikte kaydırılabilir galeri olarak gösterilir
  const phoneGallery = phoneMedia.length > 2
  const sidePhones = phoneGallery ? [] : phoneMedia
  const wideMedia = media.filter((m) => m.frame !== 'phone')
  const links = (project.links ?? []).filter((l) => l.href)
  const metrics = project.metrics ?? []

  // Boş alanlar gösterilmez
  const info = [
    { k: 'Rolüm', v: project.role },
    { k: 'Şirket / Ekip', v: project.org },
    { k: 'Dönem', v: project.period },
    { k: 'Alan', v: kindLabel[project.kind] },
  ].filter((i): i is { k: string; v: string } => Boolean(i.v))

  const titleId = `proje-${project.id}-baslik`

  return (
    <motion.div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 overflow-y-auto bg-ink"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between bg-ink/90 px-6 py-5 backdrop-blur-sm md:px-10">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-paper/85 hover:text-sun"
        >
          ← İşlerime dön
        </button>
        <span className={`rounded-full px-3 py-1 font-mono text-xs text-ink ${kindBg[project.kind]}`}>
          {project.category}
        </span>
      </div>

      <article className="mx-auto max-w-7xl px-6 pb-28 md:px-10">
        <motion.h1
          id={titleId}
          lang={project.titleLang}
          className="headline mt-10 text-[16vw] text-paper md:text-[10vw] xl:text-[140px]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
        >
          {project.title}
        </motion.h1>

        <dl className={`mt-10 grid gap-6 border-y border-paper/15 py-7 ${info.length > 3 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 md:grid-cols-3'}`}>
          {info.map((i) => (
            <div key={i.k}>
              <dt className="eyebrow">{i.k}</dt>
              <dd className="mt-2 text-paper">{i.v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 max-w-3xl text-xl leading-relaxed text-paper/85 md:text-2xl">{project.summary}</p>

        {links.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}

        {metrics.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-[14px] border border-paper/15 p-5">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="headline block text-5xl text-sun">{m.value}</span>
                  <span className="mt-2 block text-sm text-paper/75">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Yatay / kare medya: tam genişlik */}
        {wideMedia.length > 0 && (
          <section className="mt-20" aria-label="Görseller ve videolar">
            <div className={`grid gap-8 ${wideMedia.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {wideMedia.map((m) => (
                <MediaSlot key={m.src} item={m} />
              ))}
            </div>
          </section>
        )}

        {phoneGallery && (
          <section className="mt-20" aria-label="Uygulama ekranları">
            <h2 className="eyebrow">[ uygulama ekranları — kaydır → ]</h2>
            <div className="-mx-6 mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:-mx-10 md:px-10">
              {phoneMedia.map((m) => (
                <div key={m.src} className="snap-start">
                  <MediaSlot item={m} />
                  <p className="mt-3 w-[220px] text-sm leading-snug text-paper/70 md:w-[260px]">{m.alt}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Rolüm + stack solda, (az sayıda) telefon ekranı sağda */}
        <section className={`mt-20 grid gap-14 ${sidePhones.length > 0 ? 'md:grid-cols-[1.3fr_1fr]' : 'md:grid-cols-[1.4fr_1fr]'}`}>
          <div>
            <h2 className="eyebrow">[ rolüm & yaptıklarım ]</h2>
            <ol className="mt-6 space-y-5">
              {project.highlights.map((h, i) => (
                <li key={h} className="flex gap-5 border-t border-paper/15 pt-5">
                  <span className="font-mono text-sm text-sun">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed text-paper/90">{h}</span>
                </li>
              ))}
            </ol>

            <h2 className="eyebrow mt-14">[ kullanılan teknolojiler ]</h2>
            <ul lang="en" className="mt-6 flex flex-wrap gap-2.5">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-paper/25 px-4 py-2 text-sm text-paper/90">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {sidePhones.length > 0 && (
            <div className="flex flex-wrap justify-center gap-8 md:sticky md:top-24 md:self-start">
              {sidePhones.map((m) => (
                <MediaSlot key={m.src} item={m} />
              ))}
            </div>
          )}
        </section>

        <a
          href={`/projeler/${next.id}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
            e.preventDefault()
            onNavigate(next.id)
          }}
          className={`group mt-28 flex w-full items-center justify-between rounded-[18px] px-8 py-10 text-ink ${kindBg[next.kind]}`}
        >
          <span>
            <span className="block text-sm font-semibold">Sonraki proje</span>
            <span lang={next.titleLang} className="headline mt-2 block text-5xl md:text-7xl">
              {next.title}
            </span>
          </span>
          <span className="headline text-5xl transition-transform group-hover:translate-x-2" aria-hidden>
            →
          </span>
        </a>
      </article>
    </motion.div>
  )
}
