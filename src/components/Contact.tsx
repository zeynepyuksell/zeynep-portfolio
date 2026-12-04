import { motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <footer id="iletisim" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-12 pt-32 md:px-10 md:pt-44">
      <p className="eyebrow">[ bir sonraki sahne ]</p>
      <motion.h2
        className="headline mt-6 text-[16vw] text-paper md:text-[10vw] xl:text-[150px]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        Birlikte
        <br />
        <span className="text-sun">yayına</span> alalım
      </motion.h2>

      <a
        href={`mailto:${profile.email}`}
        className="mt-12 inline-block break-all font-mono text-lg text-paper underline decoration-sun decoration-2 underline-offset-8 hover:text-sun md:text-2xl"
      >
        {profile.email}
      </a>

      <div className="mt-24 flex flex-col gap-6 border-t border-paper/10 pt-8 md:flex-row md:items-center md:justify-between">
        <ul className="flex gap-6">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-widest text-paper/70 hover:text-sun"
              >
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </div>
    </footer>
  )
}
