import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(ScrollTrigger, Flip)

const stats = [
  { label: 'Users', value: 50000, suffix: '+' },
  { label: 'Providers', value: 10000, suffix: '+' },
  { label: 'Services', value: 100000, suffix: '+' },
  { label: 'Rating', value: 4.9, suffix: '★' },
]

const StatsCounter = () => {
  const ref = useRef(null)
  const numberRefs = useRef([])

  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.stat-card')
      const state = Flip.getState(cards)
      cards.forEach((card) => card.classList.add('is-live'))
      Flip.from(state, { duration: 0.8, stagger: 0.12, ease: 'power2.out' })

      cards.forEach((card, idx) => {
        gsap.from(card, {
          opacity: 0,
          y: 30,
          delay: idx * 0.2,
          duration: 0.65,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
          },
        })

        gsap.fromTo(
          card.querySelector('.progress'),
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: 'left', delay: idx * 0.2 + 0.3, duration: 0.8 },
        )

        for (let i = 0; i < 6; i += 1) {
          const burst = document.createElement('span')
          burst.className = 'confetti absolute h-1.5 w-1.5 rounded-full bg-brand-gold'
          card.appendChild(burst)
          gsap.fromTo(
            burst,
            { x: 0, y: 0, opacity: 0 },
            {
              x: gsap.utils.random(-40, 40),
              y: gsap.utils.random(-32, -10),
              opacity: 1,
              delay: idx * 0.2 + 0.5,
              duration: 0.55,
              onComplete: () => burst.remove(),
            },
          )
        }
      })

      numberRefs.current.forEach((node, idx) => {
        const raw = stats[idx].value
        const obj = { val: 0 }
        gsap.to(obj, {
          val: raw,
          delay: idx * 0.2 + 0.2,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
          },
          onUpdate: () => {
            node.textContent =
              raw < 10 ? obj.val.toFixed(1) : Math.floor(obj.val).toLocaleString('en-US')
          },
        })
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="section-shell bg-[#121722]">
      <div className="section-panel">
        <h2 className="mb-10 text-center text-4xl font-semibold md:text-5xl">The Numbers Scene</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat, idx) => (
            <article key={stat.label} className="stat-card relative rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-4xl font-bold">
                <span ref={(el) => (numberRefs.current[idx] = el)}>0</span>
                {stat.suffix}
              </p>
              <p className="mt-2 text-white/70">{stat.label}</p>
              <div className="mt-5 h-1 w-full overflow-hidden rounded bg-white/10">
                <div className="progress h-full bg-brand-blue" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsCounter
