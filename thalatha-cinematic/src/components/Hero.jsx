import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useScrollAnimation from '../hooks/useScrollAnimation'

gsap.registerPlugin(ScrollTrigger)

const heroVideo =
  'https://player.vimeo.com/external/517190778.sd.mp4?s=6827d4b9aa4b11b4f922f4047f98962072df8683&profile_id=164&oauth2_token_id=57447761'
const premiumHeroImage =
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80'

const Hero = () => {
  const heroRef = useScrollAnimation((gsapInstance) => {
    gsapInstance.fromTo(
      '.shutter-letter',
      { opacity: 0, y: 30, rotateX: 90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.35,
        ease: 'power2.out',
        stagger: 0.08,
      },
    )

    gsapInstance.to('.aperture-overlay', {
      opacity: 1,
      clipPath: 'circle(0% at 50% 50%)',
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#hero',
        start: 'bottom bottom',
        end: 'bottom+=120 bottom',
        scrub: true,
      },
    })

    gsapInstance.fromTo(
      '.hero-premium-image',
      { scale: 1.1, y: 35, opacity: 0.72 },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      },
    )
  }, [])

  const canvasRef = useRef(null)
  const rippleRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current || window.matchMedia('(max-width: 767px)').matches) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(420, 420)
    canvasRef.current.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xffffff, 1.1)
    const key = new THREE.DirectionalLight(0xfff2e8, 1.8)
    key.position.set(2, 3, 4)
    scene.add(ambient, key)

    const phone = new THREE.Group()
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 2.2, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x12151d, roughness: 0.25, metalness: 0.75 }),
    )
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.03, 1.9),
      new THREE.MeshBasicMaterial({ color: 0x4466ff }),
    )
    screen.position.z = 0.07
    phone.add(frame, screen)
    phone.rotation.x = -0.16
    scene.add(phone)
    camera.position.set(0, 0, 4.5)

    const animate = () => {
      phone.rotation.y += 0.004
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      renderer.dispose()
      canvasRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  const headline = 'Show. Quote. Done.'.split('')

  const triggerRipple = (event) => {
    if (!rippleRef.current) return
    const buttonRect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - buttonRect.left
    const y = event.clientY - buttonRect.top
    rippleRef.current.style.left = `${x}px`
    rippleRef.current.style.top = `${y}px`
    rippleRef.current.classList.remove('animate-ping')
    void rippleRef.current.offsetWidth
    rippleRef.current.classList.add('animate-ping')
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-shell letterbox-hero relative flex items-center justify-center px-4"
    >
      <video
        className="cinematic-video absolute inset-0 z-0"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        loading="lazy"
        src={heroVideo}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/30 to-black/80" />
      <div className="section-panel relative z-20 grid items-center gap-10 md:grid-cols-2">
        <div className="text-left">
          <h1 className="mb-6 flex flex-wrap gap-1 text-5xl font-semibold leading-tight md:text-7xl">
            {headline.map((letter, idx) => (
              <span key={`${letter}-${idx}`} className="shutter-letter inline-block">
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </h1>
          <p className="mb-8 max-w-xl text-lg text-white/85 md:text-xl">
            Connect with verified providers through video. What they see is what you get.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              onMouseEnter={triggerRipple}
              className="relative overflow-hidden rounded-full bg-brand-red px-7 py-3 font-semibold text-white shadow-glow transition-all duration-300 ease-cinematic"
            >
              <span
                ref={rippleRef}
                className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-300/60"
              />
              Record Your Need
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="rounded-full border border-white/50 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-md transition-all duration-300 ease-cinematic"
            >
              Download App
            </motion.button>
          </div>
        </div>
        <div className="relative mx-auto hidden md:block">
          <div className="hero-premium-image absolute -left-16 -top-8 h-44 w-72 overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
            <img
              src={premiumHeroImage}
              alt="Premium cinematic interior"
              className="cinematic-image"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </div>
          <div ref={canvasRef} className="h-[420px] w-[420px]" />
        </div>
      </div>
      <div className="aperture-overlay" />
    </section>
  )
}

export default Hero
