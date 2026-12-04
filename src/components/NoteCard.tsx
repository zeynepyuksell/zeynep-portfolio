import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

/**
 * Kapalıyken küçük, katlanmış bir not kağıdı.
 * Tıklanınca aynı kağıt (layoutId) büyüyerek ekranın ortasında açılır.
 */
export default function NoteCard() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* Kapalı not — açıkken yerini tutan boş kutu kalır */}
      <div className="min-h-[150px] w-56">
      {!open && (
      <motion.button
        type="button"
        layoutId="about-note"
        onClick={() => setOpen(true)}
        whileHover={{ rotate: 0, y: -4 }}
        initial={{ rotate: -5 }}
        animate={{ rotate: -5 }}
        className="ruled relative w-56 rounded-[4px] bg-paper px-5 pb-6 pt-8 text-left text-ink shadow-[0_20px_40px_-18px_rgba(0,0,0,.8)]"
        aria-haspopup="dialog"
      >
        {/* bant */}
        <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-sun/80" />
        <motion.span layout="position" className="block font-mono text-[10px] uppercase tracking-widest text-ink/50">
          Not / 01
        </motion.span>
        <motion.span layout="position" className="headline mt-2 block text-3xl">
          {profile.note.title}
        </motion.span>
        <motion.span layout="position" className="mt-3 block font-mono text-xs text-ink/60">
          aç ↗
        </motion.span>
      </motion.button>
      )}
      </div>

      {/* Açık not */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 grid place-items-center p-6" role="dialog" aria-modal="true">
            <motion.div
              className="absolute inset-0 bg-ink/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.article
              layoutId="about-note"
              initial={{ rotate: -5 }}
              animate={{ rotate: -1.5 }}
              exit={{ rotate: -5 }}
              className="ruled relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[4px] bg-paper px-8 pb-10 pt-12 text-ink shadow-2xl md:px-12"
            >
              <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-sun/80" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 font-mono text-xs uppercase tracking-widest text-ink/50 hover:text-ink"
                autoFocus
              >
                Kapat ✕
              </button>
              <motion.span layout="position" className="block font-mono text-[10px] uppercase tracking-widest text-ink/50">
                Not / 01
              </motion.span>
              <motion.h3 layout="position" className="headline mt-2 text-5xl">
                {profile.note.title}
              </motion.h3>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="mt-6 space-y-4 text-[15px] leading-[28px]"
              >
                {profile.note.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="pt-2 text-right font-mono text-sm">{profile.note.signature}</p>
              </motion.div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
