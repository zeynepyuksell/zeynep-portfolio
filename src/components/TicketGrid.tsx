import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useState } from 'react'
import type { Project, ProjectKind } from '../types'
import TicketCard from './TicketCard'

type Filter = 'hepsi' | ProjectKind

const filters: { id: Filter; label: string }[] = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'kod', label: 'Kod' },
  { id: 'icerik', label: 'İçerik & Video' },
]

interface Props {
  projects: Project[]
  onOpen: (id: string) => void
}

export default function TicketGrid({ projects, onOpen }: Props) {
  const [filter, setFilter] = useState<Filter>('hepsi')
  const visible = filter === 'hepsi' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <section id="biletler" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-32 md:px-10 md:py-44">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">[ biletini seç ]</p>
          <h2 className="headline mt-5 text-6xl text-paper md:text-8xl">
            İçeri buyur:
            <br />
            işlerim
          </h2>
        </div>

        <LayoutGroup id="filters">
          <div className="flex gap-1 rounded-full border border-paper/15 p-1" role="tablist">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                  filter === f.id ? 'text-ink' : 'text-paper/60 hover:text-paper'
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-paper"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      <motion.div layout className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {visible.map((p, i) => (
            <TicketCard key={p.id} project={p} index={i} onOpen={onOpen} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
