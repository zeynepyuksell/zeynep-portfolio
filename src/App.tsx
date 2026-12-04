import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Skills from './components/Skills'
import Resume from './components/Resume'
import Contact from './components/Contact'
import { projects } from './data/projects'
import { profile } from './data/profile'

const BASE_TITLE = `${profile.fullName} — ${profile.role} & ${profile.secondRole}`

/** /projeler/essa → 'essa' */
function idFromPath(path: string): string | null {
  const m = path.match(/^\/projeler\/([^/]+)\/?$/)
  if (!m) return null
  const id = decodeURIComponent(m[1])
  return projects.some((p) => p.id === id) ? id : null
}

export default function App() {
  const [openId, setOpenId] = useState<string | null>(() => idFromPath(window.location.pathname))
  // Detayı site içinden mi açtık? Öyleyse kapatınca history.back() ile geri döneriz.
  const pushedRef = useRef(false)

  // Tarayıcının geri/ileri tuşları
  useEffect(() => {
    const onPop = () => {
      pushedRef.current = false
      setOpenId(idFromPath(window.location.pathname))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const openProject = projects.find((p) => p.id === openId) ?? null

  useEffect(() => {
    document.title = openProject ? `${openProject.title} — ${profile.fullName}` : BASE_TITLE
  }, [openProject])

  const open = useCallback((id: string) => {
    const url = `/projeler/${id}`
    if (idFromPath(window.location.pathname)) {
      // Detaydan başka bir projeye geçiş: geçmişi şişirmeden adresi değiştir
      window.history.replaceState({ project: id }, '', url)
    } else {
      window.history.pushState({ project: id }, '', url)
      pushedRef.current = true
    }
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    if (pushedRef.current) {
      pushedRef.current = false
      window.history.back() // popstate openId'yi null yapar
    } else {
      // Doğrudan /projeler/... linkiyle gelindi: ana sayfaya dön, projeler bölümünü göster
      window.history.replaceState(null, '', '/#projeler')
      setOpenId(null)
      requestAnimationFrame(() => document.getElementById('projeler')?.scrollIntoView())
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#projeler"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Projelere geç
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Marquee items={['Yeni projelere açığım', 'Mobil uygulama geliştirme', 'Dijital pazarlama', 'App Store & Google Play’de yayında']} />
        <Projects projects={projects} onOpen={open} />
        <Skills />
        <Resume />
        <Contact />
      </main>

      <AnimatePresence>
        {openProject && (
          <ProjectDetail key="project-detail" project={openProject} onClose={close} onNavigate={open} />
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
