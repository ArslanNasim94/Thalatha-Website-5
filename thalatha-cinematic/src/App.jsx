import { useEffect } from 'react'
import Lenis from 'lenis'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import StatsCounter from './components/StatsCounter'
import Categories from './components/Categories'
import Testimonials from './components/Testimonials'
import FinalCTA from './components/FinalCTA'

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <main className="snap-y snap-mandatory">
      <Hero />
      <HowItWorks />
      <Features />
      <StatsCounter />
      <Categories />
      <Testimonials />
      <FinalCTA />
    </main>
  )
}

export default App
