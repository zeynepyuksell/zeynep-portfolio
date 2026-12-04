import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'

const links = [
  { href: '/#projeler', label: 'Projeler', mobile: true },
  { href: '/#yetenekler', label: 'Yetenekler', mobile: false },
  { href: '/#deneyim', label: 'Deneyim & Eğitim', mobile: false },
  { href: '/#iletisim', label: 'İletişim', mobile: true },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? 'bg-ink/90 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Ana menü" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="/" className="headline text-2xl text-paper" aria-label="Zeynepnur Yüksel — ana sayfa">
          ZY<span className="text-sun">.</span>
        </a>
        <ul className="flex gap-5 md:gap-9">
          {links.map((l) => (
            <li key={l.href} className={l.mobile ? '' : 'hidden sm:block'}>
              <a href={l.href} className="text-sm text-paper/80 transition-colors hover:text-sun">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
