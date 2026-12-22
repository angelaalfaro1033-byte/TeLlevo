import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

/**
 * Toda la animación de la landing. El HTML es visible por defecto y los estados
 * iniciales se aplican aquí, así que con "reducir movimiento" la página queda estática y completa.
 */
export default function useMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia(el)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const all = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector, el)
      const one = <T extends Element = HTMLElement>(selector: string) => el.querySelector<T>(selector)!
      const listeners = new AbortController()
      const { signal } = listeners

      /* Scroll suave */
      const lenis = new Lenis({ duration: 1.1 })
      const raf = (time: number) => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      /* El carro recorre la ruta y el tiempo de llegada baja con él */
      const route = one<SVGPathElement>('[data-route]')
      const car = one<SVGGElement>('[data-car]')
      const eta = one('[data-eta]')
      const etaBadge = one('[data-eta-badge]')
      const length = route.getTotalLength()
      const trip = { p: 0 }
      const drive = () => {
        const point = route.getPointAtLength(length * trip.p)
        car.setAttribute('transform', `translate(${point.x - 118} ${point.y - 177})`)
        const minutes = String(Math.max(1, Math.ceil(3 * (1 - trip.p))))
        if (etaBadge.dataset.value === minutes) return
        etaBadge.dataset.value = minutes
        eta.textContent = `Llega en ${minutes} min`
        etaBadge.textContent = `${minutes}'`
      }
      drive()
      const driving = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6 })
        .to(trip, { p: 1, duration: 7, ease: 'power1.inOut', onUpdate: drive })
        .to(car, { opacity: 0, duration: 0.4 }, '+=1')
        .set(trip, { p: 0, onComplete: drive })
        .to(car, { opacity: 1, duration: 0.4 })

      /* Telón y entrada */
      const curtain = one('[data-curtain]')
      gsap.set(curtain, { display: 'grid' })
      gsap.set(route, { strokeDasharray: length, strokeDashoffset: length })
      let entered = false
      const phoneInView = ScrollTrigger.create({
        trigger: '[data-phone]',
        onToggle: ({ isActive }) => { if (entered) driving.paused(!isActive) },
      })

      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('[data-curtain-logo]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power3.inOut' })
        .fromTo('[data-curtain-line]', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, '<')
        .to(curtain, { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, '+=.1')
        .set(curtain, { display: 'none' })
        .addLabel('open', '-=.45')
        .from('[data-hero-logo]', { opacity: 0, y: 26, scale: 0.94, duration: 1.2 }, 'open')
        .from('[data-hero-title] [data-word]', { yPercent: 115, rotation: 4, duration: 1.2, stagger: 0.07 }, 'open+=.1')
        .from('[data-hero-ui]', { opacity: 0, y: 22, duration: 1.1, stagger: 0.12 }, 'open+=.3')
        .from('[data-phone]', { opacity: 0, y: 130, rotationX: 28, scale: 0.9, transformPerspective: 1100, duration: 1.7 }, 'open+=.3')
        .from('[data-ring]', { opacity: 0, scale: 0.55, duration: 1.8, stagger: 0.12 }, 'open+=.5')
        .to(route, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 'open+=.8')
        .from(car, { opacity: 0, duration: 0.5 }, 'open+=1')
        .from('[data-float]', { opacity: 0, scale: 0.7, duration: 1, stagger: 0.16, ease: 'back.out(1.8)' }, 'open+=1.1')
        .add(() => { entered = true; driving.paused(!phoneInView.isActive) })

      all('[data-float]').forEach((card, i) => {
        gsap.to(card, { y: i % 2 ? 9 : -9, duration: 2.6 + i * 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })

      /* Profundidad del inicio y de las luces de fondo */
      gsap.to('[data-phone-depth]', { yPercent: -9, ease: 'none', scrollTrigger: { trigger: '[data-phone-depth]', start: 'center center', end: 'bottom top', scrub: true } })
      all('[data-glow]').forEach((glow, i) => {
        gsap.to(glow, { y: i % 2 ? -260 : 260, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 1 } })
      })
      gsap.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.3 } })

      /* Títulos: cada palabra sube desde su máscara */
      all('[data-title]').forEach((title) => {
        gsap.from(title.querySelectorAll('[data-word]'), {
          yPercent: 115, rotation: 3, duration: 1.1, ease: 'expo.out', stagger: 0.06,
          scrollTrigger: { trigger: title, start: 'top 88%', once: true },
        })
      })

      /* Bloques y tarjetas; sus iconos se dibujan al entrar */
      const strokes = (item: Element) => item.querySelectorAll('[data-stroke]')
      const reveals = all('[data-reveal]')
      gsap.set(reveals, { opacity: 0, y: 48 })
      gsap.set(reveals.flatMap((item) => [...strokes(item)]), { strokeDasharray: 1, strokeDashoffset: 1 })
      ScrollTrigger.batch(reveals, {
        start: 'top 90%',
        once: true,
        onEnter: (items) => items.forEach((item, i) => {
          gsap.to(item, { opacity: 1, y: 0, duration: 1.1, delay: i * 0.09, ease: 'expo.out' })
          if (strokes(item).length) gsap.to(strokes(item), { strokeDashoffset: 0, duration: 1.2, delay: 0.2 + i * 0.09, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' })
        }),
      })

      /* Marquesina: acelera con la velocidad del scroll */
      const marquee = gsap.to('[data-marquee]', { xPercent: -50, duration: 24, ease: 'none', repeat: -1 })
      const pace = () => {
        const target = 1 + Math.min(Math.abs(lenis.velocity) * 0.2, 5)
        marquee.timeScale(marquee.timeScale() + (target - marquee.timeScale()) * 0.08)
      }
      gsap.ticker.add(pace)

      /* Pasos: la línea avanza y enciende cada número */
      gsap.fromTo('[data-steps-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 60%', scrub: 0.5 } })
      all('[data-step]').forEach((step) => {
        const trigger = { trigger: step, start: 'top 78%', once: true }
        gsap.from(step.querySelector('[data-step-number]'), { scale: 0, rotation: -90, duration: 0.9, ease: 'back.out(2)', scrollTrigger: trigger })
        gsap.from(step.querySelector('[data-step-text]'), { opacity: 0, x: 36, duration: 1.1, ease: 'expo.out', scrollTrigger: trigger })
      })

      /* Líder: la foto se destapa */
      gsap.from('[data-photo]', { clipPath: 'inset(100% 0 0 0 round 24px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '[data-photo-box]', start: 'top 85%', once: true } })
      gsap.fromTo('[data-photo] img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-photo-box]', start: 'top bottom', end: 'center 65%', scrub: true } })

      gsap.from('[data-footer-line]', { scaleX: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: 'footer', start: 'top 98%', once: true } })

      /* Solo con mouse: inclinación, luz, botones magnéticos y anillo */
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const follow = (target: Element, property: string, duration = 0.6) => gsap.quickTo(target, property, { duration, ease: 'power3.out' })

        all('[data-tilt]').forEach((card) => {
          const strength = Number(card.dataset.tilt) || 8
          gsap.set(card, { transformPerspective: 900 })
          const rotateX = follow(card, 'rotationX')
          const rotateY = follow(card, 'rotationY')
          card.addEventListener('pointermove', (event) => {
            const box = card.getBoundingClientRect()
            const x = (event.clientX - box.left) / box.width
            const y = (event.clientY - box.top) / box.height
            rotateY((x - 0.5) * strength)
            rotateX((0.5 - y) * strength)
            card.style.setProperty('--mx', `${x * 100}%`)
            card.style.setProperty('--my', `${y * 100}%`)
          }, { signal })
          card.addEventListener('pointerleave', () => { rotateX(0); rotateY(0) }, { signal })
        })

        all('[data-magnetic]').forEach((button) => {
          const inner = button.firstElementChild!
          const moveX = follow(inner, 'x', 0.5)
          const moveY = follow(inner, 'y', 0.5)
          button.addEventListener('pointermove', (event) => {
            const box = button.getBoundingClientRect()
            moveX((event.clientX - box.left - box.width / 2) * 0.06)
            moveY((event.clientY - box.top - box.height / 2) * 0.16)
          }, { signal })
          button.addEventListener('pointerleave', () => { moveX(0); moveY(0) }, { signal })
        })

        const ring = one('[data-cursor]')
        gsap.set(ring, { xPercent: -50, yPercent: -50 })
        const ringX = follow(ring, 'x', 0.45)
        const ringY = follow(ring, 'y', 0.45)
        const ringScale = follow(ring, 'scale', 0.35)
        const ringOpacity = follow(ring, 'opacity', 0.3)
        window.addEventListener('pointermove', (event) => {
          ringX(event.clientX)
          ringY(event.clientY)
          ringOpacity(1)
          ringScale((event.target as Element).closest?.('a, button') ? 1.7 : 1)
        }, { signal })
        document.documentElement.addEventListener('pointerleave', () => ringOpacity(0), { signal })
      }

      document.fonts.ready.then(() => { if (!signal.aborted) ScrollTrigger.refresh() })

      return () => {
        listeners.abort()
        gsap.ticker.remove(raf)
        gsap.ticker.remove(pace)
        lenis.destroy()
      }
    })

    return () => mm.revert()
  }, [root])
}

/** La frase se enciende al leerla. Va aparte porque su texto cambia desde la hoja de datos. */
export function useQuoteMotion(quote: RefObject<HTMLElement | null>, text: string) {
  useLayoutEffect(() => {
    const el = quote.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(el.querySelectorAll('[data-word]'), { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: 0.5 } })
    })
    return () => mm.revert()
  }, [quote, text])
}
