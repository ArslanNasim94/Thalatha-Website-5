import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const useScrollAnimation = (animationFactory, deps = []) => {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const ctx = gsap.context(() => {
      animationFactory?.(gsap, ScrollTrigger)
    }, rootRef)

    return () => ctx.revert()
  }, deps)

  return rootRef
}

export default useScrollAnimation
