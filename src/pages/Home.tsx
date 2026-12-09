import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { DeviceProfile } from '../lib/useDeviceProfile'
import type { Manifest } from '../frames/config'
import { ScrollTrigger } from '../lib/gsap'
import FrameStage from '../frames/FrameStage'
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

export default function Home({ device, manifest }: { device: DeviceProfile; manifest: Manifest | null | undefined }) {
  const { hash } = useLocation()
  const hasVideo = !!manifest

  useEffect(() => {
    document.title = 'Chatush Raj Thotamsetty · AI & ML'
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      {manifest && <FrameStage manifest={manifest} compact={device.compact} light={device.light} reducedMotion={device.reducedMotion} />}
      <main id="main" className="relative z-10">
        <Hero hasVideo={hasVideo} compact={device.compact} />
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
