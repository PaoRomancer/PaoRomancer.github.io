// GSAP helpers shared by the section components.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// Run `setup` once the component is mounted, only while `query` matches;
// everything it creates is reverted automatically when the component unmounts.
export function useMotion(query, setup) {
  let mm = null
  onMounted(() => {
    mm = gsap.matchMedia()
    mm.add(query, setup)
  })
  onUnmounted(() => mm && mm.revert())
}

// Section header entrance: the outlined number wipes in, then the title (and deck) rise.
// Returns the timeline so a section can chain more steps onto it.
export const folioIn = (id) => gsap.timeline({ scrollTrigger: { trigger: id, start: 'top 70%', once: true } })
  .fromTo(`${id} .folio__num`, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power3.inOut' })
  .from(`${id} .folio__title, ${id} .folio__deck`, { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, '-=0.5')
