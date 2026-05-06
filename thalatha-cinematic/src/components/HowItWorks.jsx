import useScrollAnimation from '../hooks/useScrollAnimation'

const steps = [
  {
    title: 'Record',
    text: 'Capture your issue in seconds with guided framing.',
    visual: (
      <div className="relative h-48 rounded-2xl bg-black/40 p-5">
        <video
          className="cinematic-video rounded-xl"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          loading="lazy"
          src="https://player.vimeo.com/external/498728351.sd.mp4?s=dee8174f72f3e57e26af95f2ef2bc0e9e179d229&profile_id=164&oauth2_token_id=57447761"
        />
        <span className="absolute right-7 top-7 h-4 w-4 animate-pulse rounded-full bg-brand-red shadow-glow" />
      </div>
    ),
  },
  {
    title: 'Quotes',
    text: 'Offers fly in from nearby verified providers.',
    visual: (
      <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-white/5">
        {['$85', '$92', '$78'].map((amount) => (
          <span
            key={amount}
            className="quote-tag absolute rounded-full bg-brand-cream px-4 py-2 font-bold text-black"
          >
            {amount}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: 'Connect',
    text: 'Chat directly and confirm arrival in real time.',
    visual: (
      <div className="flex h-48 flex-col justify-end gap-3 rounded-2xl bg-green-950/35 p-4">
        <div className="w-max rounded-2xl bg-white/20 px-4 py-2 text-sm">Typing...</div>
        <div className="connect-msg w-max rounded-2xl bg-[#25d366] px-4 py-2 font-medium text-black">
          On my way!
        </div>
      </div>
    ),
  },
]

const HowItWorks = () => {
  const sectionRef = useScrollAnimation((gsap) => {
    gsap.from('.beat-card', {
      opacity: 0,
      y: 80,
      duration: 0.85,
      stagger: 0.25,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#how-it-works',
        start: 'top 70%',
      },
    })

    gsap.to('.sprocket', {
      yPercent: -50,
      repeat: -1,
      duration: 4,
      ease: 'none',
    })

    gsap.fromTo(
      '.quote-tag',
      { x: (idx) => (idx % 2 === 0 ? -220 : 220), opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: 'power3.out', delay: 0.4 },
    )
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} className="section-shell bg-[#11141d]">
      <div className="section-panel">
        <h2 className="mb-10 text-center text-4xl font-semibold md:text-5xl">Three Beats</h2>
        <div className="relative grid gap-5 lg:grid-cols-3">
          <div className="sprocket absolute -left-3 top-0 hidden h-full w-3 bg-[radial-gradient(circle,#fff_1px,transparent_2px)] bg-[length:8px_18px] md:block" />
          <div className="sprocket absolute -right-3 top-0 hidden h-full w-3 bg-[radial-gradient(circle,#fff_1px,transparent_2px)] bg-[length:8px_18px] md:block" />
          {steps.map((step) => (
            <article key={step.title} className="beat-card rounded-3xl border border-white/10 bg-white/5 p-5">
              {step.visual}
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-white/75">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
