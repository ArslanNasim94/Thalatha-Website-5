import { motion } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'

const premiumPosterImage =
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80'

const FinalCTA = () => {
  const ref = useScrollAnimation((gsap) => {
    gsap.fromTo(
      '.red-carpet',
      { scaleY: 0, transformOrigin: 'bottom' },
      {
        scaleY: 1,
        duration: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#final-cta',
          start: 'top 80%',
        },
      },
    )

    gsap.fromTo(
      '.cta-poster',
      { y: 40, scale: 1.08, opacity: 0.65 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#final-cta',
          start: 'top 80%',
        },
      },
    )
  }, [])

  return (
    <section
      id="final-cta"
      ref={ref}
      className="section-shell snap-start bg-[radial-gradient(circle_at_top,rgba(240,68,68,0.2),transparent_48%),#07090d]"
    >
      <div className="cta-poster absolute inset-0 opacity-35">
        <img src={premiumPosterImage} alt="Premium home service poster backdrop" className="cinematic-image" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090d]/40 via-[#07090d]/60 to-[#07090d]" />
      </div>
      <div className="red-carpet absolute bottom-0 left-1/2 h-1/2 w-56 -translate-x-1/2 bg-gradient-to-t from-brand-red/70 to-transparent blur-xl" />
      <div className="section-panel relative text-center">
        <p className="mx-auto mb-5 w-max rounded-full border border-white/15 px-4 py-2 text-sm text-white/80">
          Spotlight Scene
        </p>
        <motion.h2
          whileHover={{ scale: 1.01 }}
          className="mx-auto max-w-3xl text-4xl font-semibold leading-tight md:text-6xl"
        >
          Ready to Transform Your Home Service Experience?
          <span className="mt-3 block text-brand-gold">Download the Director&apos;s Cut</span>
        </motion.h2>
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="relative mt-10 overflow-hidden rounded-full bg-brand-red px-9 py-4 text-lg font-semibold shadow-glow"
        >
          Get Thalatha App
          <span className="absolute inset-0 -translate-x-full bg-white/70 opacity-0 transition-all duration-500 hover:translate-x-full hover:opacity-20" />
        </motion.button>
        <div className="mt-8 flex justify-center gap-4">
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <div className="rounded-xl border border-white/20 bg-white/5 px-5 py-3">App Store</div>
          </motion.div>
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.4, repeat: Infinity, delay: 0.3 }}>
            <div className="rounded-xl border border-white/20 bg-white/5 px-5 py-3">Google Play</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
