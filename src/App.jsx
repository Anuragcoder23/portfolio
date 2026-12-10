import { useCallback, useEffect, useState } from 'react'
import { useHashRoute } from './hooks/useHashRoute'
import { useScrollAnimations } from './hooks/useScrollAnimations'
import { useInteractions } from './hooks/useInteractions'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Statement from './sections/Statement'
import NumbersScene from './sections/NumbersScene'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import ExperienceTimeline from './sections/ExperienceTimeline'
import FeaturedProjects from './sections/FeaturedProjects'
import AIAutomationSection from './sections/AIAutomationSection'
import AnalyticsSection from './sections/AnalyticsSection'
import SkillsSection from './sections/SkillsSection'
import ContactSection from './sections/ContactSection'
import Footer from './sections/Footer'
import Gallery from './sections/Gallery'

export default function App() {
  const route = useHashRoute()
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])

  useScrollAnimations([route])
  useInteractions()
  useSmoothScroll()

  useEffect(() => {
    if (route === 'projects') { window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0); setReady(true) }
    document.title = route === 'projects'
      ? 'All Projects | Anurag Kumar'
      : 'Anurag Kumar | PMO, Technical Project Management & AI Automation'
  }, [route])

  return (
    <>
      {!ready && route === 'home' && <Loader onDone={onDone} />}
      <a className="skip" href="#main">Skip to content</a>
      <ScrollProgress />
      <Cursor />
      <Navbar onHome={route === 'home'} />
      {route === 'home' ? (
        <main id="main">
          <Hero ready={ready} />
          <Statement />
          <About />
          <NumbersScene />
          <ExperienceTimeline />
          <FeaturedProjects />
          <AIAutomationSection />
          <AnalyticsSection />
          <SkillsSection />
          <ContactSection />
        </main>
      ) : (
        <div id="main"><Gallery /></div>
      )}
      <Footer />
    </>
  )
}
