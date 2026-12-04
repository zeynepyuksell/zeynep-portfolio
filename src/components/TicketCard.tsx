import { motion } from 'framer-motion'
import type { Project } from '../types'
import { coverSet, kindBg } from './colors'

interface Props {
  project: Project
  index: number
  onOpen: (id: string) => void
}

/** Konser bileti: kapak, proje adı, perfore çizgi ve koçan. Renk = kategori. */
export default function TicketCard({ project, index, onOpen }: Props) {
  const tilt = [-2.2, 1.6, -1.2, 2, -1.6, 1.2][index % 6]
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ rotate: 0, y: -10, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      transition={{ type: 'spring', stiffness: 160, damping: 20, delay: index * 0.05 }}
      className="list-none"
    >
      <a
        href={`/projeler/${project.id}`}
        onClick={(e) => {
          // Yeni sekmede açma (Cmd/Ctrl+tık) normal link gibi çalışsın
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
          e.preventDefault()
          onOpen(project.id)
        }}
        className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[18px] text-ink ${kindBg[project.kind]}`}
      >
        <div className="flex w-full items-start justify-between gap-4 px-6 pt-6 font-mono text-xs">
          <span className="min-w-0">{project.category}</span>
          <span className="shrink-0">No. {num}</span>
        </div>

        <div className="px-6 pt-4">
          <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-ink/10">
            {project.cover && (
              <picture>
                <source type="image/webp" srcSet={coverSet(project.cover)} sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw" />
                <img
                  src={project.cover}
                  alt=""
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </picture>
            )}
          </div>
        </div>

        <h3 lang={project.titleLang} className="headline px-6 pt-5 text-4xl">
          {project.title}
        </h3>
        <p className="px-6 pt-2 text-[15px] leading-snug">{project.tagline}</p>

        <div className="relative mt-auto w-full pt-6" aria-hidden>
          <span className="absolute left-0 top-6 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
          <span className="absolute right-0 top-6 h-8 w-8 -translate-y-1/2 translate-x-1/2 rounded-full bg-ink" />
          <div className="mx-6 border-t-2 border-dashed border-ink/40" />
        </div>

        <div className="flex items-end justify-between gap-4 px-6 pb-6 pt-5">
          <div className="min-w-0">
            <p className="font-mono text-xs">{project.org}</p>
            <p className="mt-1 font-semibold">{project.role}</p>
            <div className="barcode mt-3 h-6 w-28" aria-hidden />
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border-2 border-ink px-3 py-1.5 text-sm font-semibold transition-colors group-hover:bg-ink group-hover:text-paper">
            Detay →
          </span>
        </div>
      </a>
    </motion.li>
  )
}
