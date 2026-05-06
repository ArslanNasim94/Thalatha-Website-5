import { motion } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'

const testimonials = [
  {
    name: 'Sarah Johnson',
    quote: 'I sent one video and got a same-day fix in under an hour.',
    src: 'https://player.vimeo.com/external/393060456.sd.mp4?s=6f82e8b25f95e9fc8f2f2ad3f5d95f6f0ab19eb6&profile_id=164&oauth2_token_id=57447761',
  },
  {
    name: 'Mike Chen',
    quote: 'The quote matched the final bill exactly. Zero surprises.',
    src: 'https://player.vimeo.com/external/415316132.sd.mp4?s=9ad5f2d5de2869a83fb9072c2a0334f54d6d12e5&profile_id=164&oauth2_token_id=57447761',
  },
  {
    name: 'Ahmed Al-Rashid',
    quote: 'Direct chat with verified experts changed how we book services.',
    src: 'https://player.vimeo.com/external/396311893.sd.mp4?s=eab7a2a49950f6f4f4f95af17d25ef7fb38be2f9&profile_id=164&oauth2_token_id=57447761',
  },
]

const Testimonials = () => {
  const ref = useScrollAnimation((gsap) => {
    gsap.from('.testimonial-card', {
      opacity: 0,
      y: 60,
      duration: 0.8,
      stagger: 0.22,
      scrollTrigger: {
        trigger: '#testimonials',
        start: 'top 72%',
      },
    })

    gsap.fromTo(
      '.rating-fill',
      { width: '0%' },
      {
        width: '100%',
        stagger: 0.2,
        duration: 0.9,
        scrollTrigger: {
          trigger: '#testimonials',
          start: 'top 72%',
        },
      },
    )
  }, [])

  return (
    <section id="testimonials" ref={ref} className="section-shell bg-[#10131b]">
      <div className="section-panel">
        <h2 className="mb-10 text-center text-4xl font-semibold md:text-5xl">The Interview Scene</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <motion.article
              key={item.name}
              whileHover={{ y: -4 }}
              className="group testimonial-card relative overflow-hidden rounded-2xl border border-white/10"
            >
              <video
                className="cinematic-video h-80"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                loading="lazy"
                src={item.src}
              />
              <div className="film-burn opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <p className="mb-2 text-sm text-white/80">"{item.quote}"</p>
                <p className="font-semibold">{item.name}</p>
                <div className="mt-3 h-1.5 rounded bg-white/20">
                  <div className="rating-fill h-full rounded bg-brand-gold" />
                </div>
                <p className="mt-2 text-xs text-brand-red animate-pulse">I recommend this</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
