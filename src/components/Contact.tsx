import { motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Contact() {
  const links = profile.links.filter((l) => l.href)

  return (
    <footer id="iletisim" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-12 pt-24 md:px-10 md:pt-36">
      <p className="eyebrow">[ bir sonraki sahne ]</p>
      <motion.h2
        className="headline mt-6 text-[15vw] text-paper md:text-[9vw] xl:text-[130px]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        İletişim
      </motion.h2>
      <p className="mt-6 max-w-md text-lg text-paper/80">
        Yeni projelere açığım: mobil geliştirme, frontend ya da dijital pazarlama. Bir e-posta yeterli.
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-10 inline-block break-all font-mono text-lg text-paper underline decoration-sun decoration-2 underline-offset-8 hover:text-sun md:text-2xl"
      >
        {profile.email}
      </a>

      <div className="mt-20 flex flex-col gap-6 border-t border-paper/15 pt-8 md:flex-row md:items-center md:justify-between">
        <ul lang="en" className="flex flex-wrap gap-6">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-paper/85 hover:text-sun">
                {l.label} ↗
              </a>
            </li>
          ))}
          {profile.cv && (
            <li>
              <a href={profile.cv} download className="text-sm font-semibold text-paper/85 hover:text-sun">
                CV (PDF) ↓
              </a>
            </li>
          )}
        </ul>
        <p className="font-mono text-sm text-paper/60">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </div>
    </footer>
  )
}
