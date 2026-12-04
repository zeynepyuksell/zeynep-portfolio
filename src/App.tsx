import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Marquee from './components/Marquee'
import TicketGrid from './components/TicketGrid'
import ProjectDetail from './components/ProjectDetail'
import Setlist from './components/Setlist'
import Background from './components/Background'
import Contact from './components/Contact'
import { projects } from './data/projects'

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null)
  const openProject = projects.find((p) => p.id === openId) ?? null

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Marquee items={['Yeni projelere açığım', 'Mobile & Frontend', 'İçerik & Video', 'Mağazada yayında']} />
        <TicketGrid projects={projects} onOpen={setOpenId} />
        <Setlist />
        <Background />
        <Marquee
          items={['React Native', 'TypeScript', 'Expo', 'Figma', 'FFmpeg', 'Next.js', 'Prisma']}
          tone="paper"
          reverse
        />
        <Contact />
      </main>

      <AnimatePresence>
        {openProject && (
          <ProjectDetail
            key="project-detail"
            project={openProject}
            onClose={() => setOpenId(null)}
            onNavigate={setOpenId}
          />
        )}
      </AnimatePresence>
    </>
  )
}
