import { motion } from 'framer-motion'
import { useRef } from 'react'
import { stickers } from '../data/profile'
import { bgClass, onColor } from './colors'
import NoteCard from './NoteCard'

/** Sticker'ları farklı şekillerde göstermek için basit border-radius varyasyonları */
const shapes = [
  'rounded-[40%_60%_55%_45%/50%_40%_60%_50%]',
  'rounded-full',
  'rounded-[18px]',
  'rounded-[60%_40%_40%_60%/40%_60%_40%_60%]',
]

export default function About() {
  const boardRef = useRef<HTMLDivElement>(null)

  return (
    <section className="mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-44">
      <div className="grid gap-20 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div>
          <p className="eyebrow">[ kullandığım araçlar ]</p>
          <h2 className="headline mt-5 text-6xl text-paper md:text-7xl">
            Yazılım + pazarlama,
            <br />
            aynı sahnede
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-paper/65">
            Bir yanda React Native ile production uygulamalar, diğer yanda o ürünü anlatan Reels’ler ve kampanya
            görselleri. Sticker’ları sürükleyebilir, notu açabilirsin.
          </p>
          <div className="mt-10">
            <NoteCard />
          </div>
        </div>

        {/* Sürüklenebilir sticker panosu */}
        <div
          ref={boardRef}
          className="relative h-[360px] rounded-[20px] border border-paper/10 md:h-[440px]"
          aria-label="Kullandığım araçlar"
        >
          <span className="eyebrow absolute bottom-4 left-5">[ sürükle ]</span>
          {stickers.map((s, i) => {
            const col = i % 3
            const row = Math.floor(i / 3)
            return (
              <motion.button
                key={s.label}
                type="button"
                drag
                dragConstraints={boardRef}
                dragElastic={0.15}
                dragMomentum
                whileHover={{ scale: 1.06 }}
                whileDrag={{ scale: 1.12, zIndex: 20 }}
                initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: (i % 2 ? 1 : -1) * (4 + i * 2) }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.06 }}
                style={{ left: `${8 + col * 30}%`, top: `${10 + row * 28 + (col % 2) * 8}%` }}
                className={`absolute cursor-grab touch-none px-5 py-4 font-display text-xl uppercase active:cursor-grabbing ${
                  bgClass[s.color]
                } ${onColor[s.color]} ${shapes[i % shapes.length]}`}
              >
                {s.label}
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
