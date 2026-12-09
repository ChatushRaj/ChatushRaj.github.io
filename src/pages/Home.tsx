import { lazy, Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { DeviceProfile } from '../lib/useDeviceProfile'
import { ScrollTrigger } from '../lib/gsap'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Education from '../sections/Education'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Research from '../sections/Research'
import Certifications from '../sections/Certifications'
import Achievements from '../sections/Achievements'
import Contact from '../sections/Contact'

const Stage = lazy(() => import('../three/Stage'))

export default function Home({ device }: { device: DeviceProfile }) {
  const { hash } = useLocation()
  const lite = device.mode === 'lite'

  useEffect(() => {
    document.title = 'Chatush Raj Thotamsetty · AI & ML'
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      {!lite && (
        <Suspense fallback={null}>
          <Stage reducedMotion={device.reducedMotion} compact={device.compact} />
        </Suspense>
      )}
      <main id="main" className="relative z-10">
        <Hero lite={lite} characterOnTop={!lite && device.compact} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Research />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
    </>
  )
}
