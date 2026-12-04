import { motion } from 'framer-motion'
import type { Project } from '../types'
import { bgClass, onColor } from './colors'

interface Props {
  project: Project
  index: number
  onOpen: (id: string) => void
}

/** Renkli konser bileti: üstte kapak/başlık, perfore çizginin altında koçan */
export default function TicketCard({ project, index, onOpen }: Props) {
  const tilt = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2][index % 6]
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.button
      type="button"
      layout
      onClick={() => onOpen(project.id)}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ rotate: 0, y: -10, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 160, damping: 20, delay: index * 0.05 }}
      className={`group relative flex w-full overflow-hidden flex-col rounded-[18px] text-left ${bgClass[project.color]} ${
        onColor[project.color]
      }`}
      aria-label={`${project.title} detayını aç`}
    >
      {/* Üst: kategori + numara */}
      <div className="flex w-full items-start justify-between gap-4 px-6 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] opacity-80">
        <span className="min-w-0">{project.category}</span>
        <span className="shrink-0">No. {num}</span>
      </div>

      {/* Kapak: görsel varsa görsel, yoksa büyük başlık */}
      <div className="px-6 pt-5">
        {project.cover ? (
          <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-ink/10">
            <img
              src={project.cover}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="flex aspect-[4/3] items-end rounded-[10px] border-2 border-dashed p-5 [border-color:color-mix(in_srgb,currentColor_30%,transparent)]">
            <h3 lang={project.titleLang} className="headline text-[52px] md:text-[60px]">{project.title}</h3>
          </div>
        )}
      </div>

      <p className="px-6 pt-4 text-sm leading-snug opacity-85">{project.tagline}</p>

      {/* Perfore çizgi + iki yanda yarım daire kesik (zemin rengiyle "delik" etkisi) */}
      <div className="relative mt-6 h-0 w-full self-stretch" aria-hidden>
        <span className="absolute left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
        <span className="absolute right-0 top-0 h-8 w-8 -translate-y-1/2 translate-x-1/2 rounded-full bg-ink" />
        <div className="mx-6 border-t-2 border-dashed [border-color:color-mix(in_srgb,currentColor_35%,transparent)]" />
      </div>

      {/* Koçan */}
      <div className="flex items-end justify-between gap-4 px-6 pb-6 pt-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest opacity-60">{project.org}</p>
          <p className="mt-1 font-semibold">{project.role}</p>
          <div className="barcode mt-3 h-6 w-28 opacity-80" aria-hidden />
        </div>
        <span className="whitespace-nowrap rounded-full border-2 border-current px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors group-hover:bg-ink group-hover:text-paper group-hover:border-ink">
          Detay →
        </span>
      </div>
    </motion.button>
  )
}
