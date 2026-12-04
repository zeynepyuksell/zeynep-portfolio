import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useState } from 'react'
import type { Project, ProjectKind } from '../types'
import TicketCard from './TicketCard'
import { kindDot, kindLabel } from './colors'

type Filter = 'hepsi' | ProjectKind

const filters: { id: Filter; label: string }[] = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'kod', label: kindLabel.kod },
  { id: 'icerik', label: kindLabel.icerik },
]

interface Props {
  projects: Project[]
  onOpen: (id: string) => void
}

export default function Projects({ projects, onOpen }: Props) {
  const [filter, setFilter] = useState<Filter>('hepsi')
  const visible = filter === 'hepsi' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <section
      id="projeler"
      aria-labelledby="projeler-baslik"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-10 md:py-36"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">[ biletini seç ]</p>
          <h2 id="projeler-baslik" className="headline mt-5 text-6xl text-paper md:text-8xl">
            Projeler
          </h2>
          <p className="mt-5 max-w-md text-paper/75">
            Mavi biletler yazılım, pembe biletler dijital pazarlama işleri. Detay için bilete tıkla.
          </p>
        </div>

        <LayoutGroup id="filters">
          <div className="flex flex-wrap gap-1 rounded-full border border-paper/20 p-1" role="group" aria-label="Projeleri filtrele">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === f.id ? 'text-ink' : 'text-paper/75 hover:text-paper'
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-paper"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {f.id !== 'hepsi' && <span className={`relative h-2.5 w-2.5 rounded-full ${kindDot[f.id]}`} aria-hidden />}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <motion.ul layout className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {visible.map((p, i) => (
            <TicketCard key={p.id} project={p} index={i} onOpen={onOpen} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
