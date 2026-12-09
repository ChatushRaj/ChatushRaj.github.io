import { lazy, Suspense, useEffect, useState } from 'react'
import StageBoundary from '../components/StageBoundary'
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
  // Falls back to the light version if the 3D stage fails on this device.
  const [stageFailed, setStageFailed] = useState<string | null>(null)
  const lite = device.mode === 'lite' || !!stageFailed
  const why = stageFailed ?? device.reason

  useEffect(() => {
    document.title = 'Chatush Raj Thotamsetty · AI & ML'
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      {!lite && (
        <StageBoundary onFail={(msg) => setStageFailed(`3D error: ${msg}`)}>
          <Suspense fallback={null}>
            <Stage reducedMotion={device.reducedMotion} compact={device.compact} onContextLost={() => setStageFailed('graphics memory ran out')} />
          </Suspense>
        </StageBoundary>
      )}
      <main id="main" className="relative z-10">
        <Hero lite={lite} why={why} characterOnTop={!lite && device.compact} />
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
