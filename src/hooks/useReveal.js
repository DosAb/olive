import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const REDUCED = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Scroll reveals for a section.
 *
 * Elements marked [data-reveal] fade and rise once. Any ancestor marked
 * [data-stagger] batches its own children so a grid arrives as a group
 * rather than one card at a time.
 *
 * Returns a ref to attach to the section root.
 */
export default function useReveal({ y = 22, duration = 0.7, stagger = 0.08 } = {}) {
  const scope = useRef(null)

  useGSAP(
    () => {
      if (REDUCED()) return

      const root = scope.current
      if (!root) return

      // Grouped reveals first, so they aren't also picked up individually.
      const groups = gsap.utils.toArray('[data-stagger]', root)
      const grouped = new Set()

      groups.forEach((group) => {
        const items = gsap.utils.toArray('[data-reveal]', group)
        items.forEach((el) => grouped.add(el))
        if (!items.length) return

        gsap.from(items, {
          opacity: 0,
          y,
          duration,
          stagger,
          ease: 'power2.out',
          scrollTrigger: { trigger: group, start: 'top 82%', once: true },
        })
      })

      // Everything else, individually.
      gsap.utils
        .toArray('[data-reveal]', root)
        .filter((el) => !grouped.has(el))
        .forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y,
            duration,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })

      // Slow drift for decorative art marked [data-parallax].
      gsap.utils.toArray('[data-parallax]', root).forEach((el) => {
        const factor = parseFloat(el.dataset.parallax) || -0.04

        gsap.to(el, {
          y: () => window.innerHeight * factor * 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      })

      // Clip-path wipes for photography.
      gsap.utils.toArray('[data-reveal-img]', root).forEach((el, i) => {
        gsap.from(el, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.1,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })
    },
    { scope }
  )

  return scope
}
