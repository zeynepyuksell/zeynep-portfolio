import { motion } from 'framer-motion'

interface Props {
  items: string[]
  speed?: number // saniye cinsinden bir tur
}

/**
 * Bilet şeridi gibi, kenarları delikli, yatay akan bant.
 * Tamamen dekoratif: ekran okuyucular atlar (aria-hidden).
 * İçerik iki kez yan yana durur, -%50 kayınca kesintisiz döngü oluşur.
 */
export default function Marquee({ items, speed = 30 }: Props) {
  return (
    <div aria-hidden className="relative z-10 -rotate-[1.2deg] overflow-hidden bg-sun py-1 text-ink">
      <div className="absolute inset-x-0 top-1 h-[3px] bg-[radial-gradient(circle,#0F0E0D_1.5px,transparent_2px)] bg-[length:10px_3px]" />
      <div className="absolute inset-x-0 bottom-1 h-[3px] bg-[radial-gradient(circle,#0F0E0D_1.5px,transparent_2px)] bg-[length:10px_3px]" />

      <motion.div
        className="flex w-max py-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0">
            {[...items, ...items].map((t, i) => (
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
