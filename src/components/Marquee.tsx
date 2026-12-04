import { motion } from 'framer-motion'

interface Props {
  items: string[]
  tone?: 'grape' | 'paper'
  reverse?: boolean
  speed?: number // saniye cinsinden bir tur
}

/** Bilet şeridi gibi, kenarları delikli, yatay akan bant */
export default function Marquee({ items, tone = 'grape', reverse = false, speed = 28 }: Props) {
  const row = [...items, ...items, ...items]
  const toneCls = tone === 'grape' ? 'bg-grape text-paper' : 'bg-paper text-ink'

  return (
    <div className={`relative z-10 overflow-hidden py-1 ${reverse ? 'rotate-[1.2deg]' : '-rotate-[1.2deg]'} ${toneCls}`}>
      {/* delikli kenarlar */}
      <div className="absolute inset-x-0 top-1 h-[3px] bg-[radial-gradient(circle,#0F0E0D_1.5px,transparent_2px)] bg-[length:10px_3px]" />
      <div className="absolute inset-x-0 bottom-1 h-[3px] bg-[radial-gradient(circle,#0F0E0D_1.5px,transparent_2px)] bg-[length:10px_3px]" />

      <motion.div
        className="flex w-max py-4"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
            {row.map((t, i) => (
              <span key={`${dup}-${i}`} className="headline flex items-center px-6 text-2xl md:text-3xl">
                {t}
                <span className="ml-12 text-lg">✶</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
