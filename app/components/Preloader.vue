<!--
  Preloader: a closed book on the desk → the cover swings open → a few pages riffle
  while the counter runs → the camera dives into the contents page until the paper
  fills the screen → fade into the site (same paper colour, so it feels seamless).
-->
<template>
  <Transition name="pl-exit">
    <div v-if="visible" class="pl" aria-busy="true" aria-label="Loading">
      <div class="pl-stage" ref="stage">
        <div class="pl-book" ref="book">
          <span class="pl-shadow" aria-hidden="true"></span>

          <!-- right-hand page: the table of contents we zoom into -->
          <div class="pl-page" ref="page">
            <div class="pl-page__inner" ref="pageInner">
              <p class="pl-page__head">Contents</p>
              <ol class="pl-toc">
                <li v-for="(item, i) in toc" :key="item"><span>{{ String(i).padStart(2, '0') }}</span>{{ item }}<i></i></li>
              </ol>
              <p class="pl-page__count"><span>Loading</span><b ref="count">0</b>%</p>
            </div>
          </div>

          <!-- pages that riffle over -->
          <div v-for="n in 3" :key="n" class="pl-flip pl-leaf" ref="leaves">
            <div class="pl-face pl-face--front"></div>
            <div class="pl-face pl-face--back"></div>
          </div>

          <!-- the cover -->
          <div class="pl-flip pl-cover" ref="cover">
            <div class="pl-face pl-face--front pl-cover__front">
              <span class="pl-cover__spine" aria-hidden="true"></span>
              <div class="pl-cover__frame">
                <p class="pl-cover__vol">Vol. 2026 <span>✶</span></p>
                <p class="pl-cover__title">Natthawit<em>.</em></p>
                <p class="pl-cover__sub">Portfolio · Research &amp; Projects</p>
                <p class="pl-cover__imprint">KMITL · Eng. Press</p>
              </div>
            </div>
            <div class="pl-face pl-face--back pl-cover__inside">
              <div class="pl-exlibris">
                <span>Ex Libris</span>
                <b>N. Pao</b>
              </div>
            </div>
          </div>
          <span class="pl-ribbon" aria-hidden="true"></span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'

const emit = defineEmits(['complete'])
const toc = ['Home', 'About Me', 'Research & Project', 'Honors & Awards', 'University Expertise', 'Get in Contact']

const visible = ref(true)
const stage = ref(null)
const book = ref(null)
const cover = ref(null)
const leaves = ref([])
const page = ref(null)
const pageInner = ref(null)
const count = ref(null)
let tl = null

const finish = () => {
  visible.value = false
  emit('complete')
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    count.value.textContent = '100'
    setTimeout(finish, 400)
    return
  }

  const W = book.value.offsetWidth
  const H = book.value.offsetHeight
  // big enough for one page to cover the whole viewport
  const zoom = Math.max(window.innerWidth / W, window.innerHeight / H) * 1.25
  const counter = { v: 0 }

  tl = gsap.timeline({ onComplete: finish })
    // 1. the closed book settles on the desk
    .from(book.value, { y: 60, rotationX: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out' })
    // loading counter runs underneath everything
    .to(counter, { v: 100, duration: 1.9, ease: 'power1.inOut', onUpdate: () => { count.value.textContent = Math.round(counter.v) } }, 0.3)
    // 2. the cover swings open; the book slides right so the spread stays centred
    .to(cover.value, { rotationY: -180, duration: 1.05, ease: 'power3.inOut' }, 0.55)
    .to(book.value, { x: W / 2, duration: 1.05, ease: 'power3.inOut' }, 0.55)
    // 3. a few pages riffle over (each lands on top of the last)
    // top sheet first (last in the DOM); each one that lands sits above the previous on the left
    .to(leaves.value, { rotationY: -180, z: (i, el, all) => 4 + (all.length - 1 - i), duration: 0.6, stagger: { each: 0.14, from: 'end' }, ease: 'power2.inOut' }, 1.15)
    // 4. dive into the contents page until the paper fills the screen
    .to(book.value, { x: 0, scale: zoom, duration: 0.95, ease: 'power3.in' }, 2.25)
    .to(pageInner.value, { autoAlpha: 0, duration: 0.45, ease: 'power1.in' }, 2.45)
    .timeScale(1.7)   
})

onBeforeUnmount(() => tl && tl.kill())
</script>

<style scoped>
.pl {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  overflow: hidden;
  background-color: #F5EFE1;
  background-image:
    radial-gradient(ellipse 60% 45% at 85% 6%, rgba(229, 211, 175, 0.7), transparent 70%),
    radial-gradient(rgba(121, 13, 22, 0.13) 1px, transparent 1.35px);
  background-size: auto, 22px 22px;
}

.pl-stage { perspective: 1800px; }

/* the book box = one page; the cover and leaves hinge on its left edge */
.pl-book {
  --w: min(250px, 42vw);
  position: relative;
  width: var(--w);
  height: calc(var(--w) * 1.4);
  transform-style: preserve-3d;
}
.pl-shadow {
  position: absolute; left: -4%; right: -4%; bottom: -26px; height: 40px;
  background: radial-gradient(ellipse at center, rgba(43, 26, 20, 0.35), transparent 70%);
  filter: blur(4px);
  transform: translateZ(-2px);
}

/* paper */
.pl-page, .pl-face--front, .pl-face--back {
  background:
    repeating-linear-gradient(180deg, transparent 0 17px, rgba(43, 26, 20, 0.05) 17px 18px),
    #FBF6EA;
}
.pl-page {
  position: absolute; inset: 0;
  border-radius: 2px 6px 6px 2px;
  box-shadow: inset 10px 0 18px -10px rgba(43, 26, 20, 0.35), 0 1px 0 #e8dbbd, 2px 2px 0 #efe5cf, 3px 3px 0 #e2d3b2;
}
.pl-page__inner {
  position: absolute; inset: 0;
  display: flex; flex-direction: column;
  padding: 11% 11% 9% 13%;
  color: #2B1A14;
}
.pl-page__head {
  margin: 0 0 8%; padding-bottom: 6px;
  border-bottom: 3px double rgba(43, 26, 20, 0.6);
  font: 400 calc(var(--w) * 0.044)/1 'Bentham', Georgia, serif; letter-spacing: 0.24em; text-transform: uppercase; color: #790D16;
}
.pl-toc { list-style: none; margin: 0; padding: 0; display: grid; gap: calc(var(--w) * 0.03); }
.pl-toc li {
  display: flex; align-items: baseline; gap: 8px;
  font: 500 calc(var(--w) * 0.05)/1.2 'Fraunces', Georgia, serif; color: #2B1A14;
}
.pl-toc span { font-style: italic; font-weight: 300; color: #790D16; min-width: 1.5em; }
.pl-toc i { flex: 1; border-bottom: 1px dotted rgba(43, 26, 20, 0.4); transform: translateY(-3px); }
.pl-page__count {
  margin: auto 0 0; display: flex; align-items: baseline; gap: 6px;
  font: 400 calc(var(--w) * 0.04)/1 'Bentham', Georgia, serif; letter-spacing: 0.18em; text-transform: uppercase; color: #8A7360;
}
.pl-page__count span { flex: 1; }
.pl-page__count b { font: italic 300 calc(var(--w) * 0.12)/0.8 'Fraunces', Georgia, serif; letter-spacing: -0.02em; color: #790D16; font-variant-numeric: tabular-nums; }

/* hinged sheets (cover + leaves) */
.pl-flip {
  position: absolute; inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}
.pl-leaf { inset: 3px 3px 3px 0; }
.pl-leaf:nth-of-type(2) { transform: translateZ(1px); }
.pl-leaf:nth-of-type(3) { transform: translateZ(2px); }
.pl-leaf:nth-of-type(4) { transform: translateZ(2.5px); }
.pl-cover { transform: translateZ(3px); }
.pl-face {
  position: absolute; inset: 0;
  border-radius: 2px 6px 6px 2px;
  -webkit-backface-visibility: hidden; backface-visibility: hidden;
}
.pl-face--back { transform: rotateY(180deg); border-radius: 6px 2px 2px 6px; box-shadow: inset -10px 0 18px -10px rgba(43, 26, 20, 0.3); }
.pl-leaf .pl-face--front { box-shadow: inset 10px 0 18px -10px rgba(43, 26, 20, 0.3); }
/* faint printed text on the riffling pages */
.pl-leaf .pl-face::before {
  content: ""; position: absolute; inset: 13% 13% 20% 15%;
  background: repeating-linear-gradient(180deg, rgba(43, 26, 20, 0.14) 0 3px, transparent 3px 11px);
  -webkit-mask-image: linear-gradient(90deg, #000 62%, rgba(0, 0, 0, 0.4) 100%);
  mask-image: linear-gradient(90deg, #000 62%, rgba(0, 0, 0, 0.4) 100%);
}

/* cover */
.pl-cover__front {
  overflow: hidden;
  background: linear-gradient(160deg, #8a1520, #790D16 55%, #4A060C);
  color: #F5EFE1;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1), 8px 14px 30px -10px rgba(43, 26, 20, 0.55);
}
.pl-cover__front::after { /* print grain */
  content: ""; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: multiply; opacity: 0.5;
  background-image: radial-gradient(rgba(0, 0, 0, 0.12) 0.8px, transparent 1.1px);
  background-size: 5px 5px;
}
.pl-cover__spine {
  position: absolute; left: 0; top: 0; bottom: 0; width: 7%;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.3), rgba(255, 255, 255, 0.14) 45%, rgba(0, 0, 0, 0.12) 75%, rgba(0, 0, 0, 0.04));
}
.pl-cover__frame {
  position: absolute; inset: 7% 7% 7% 13%;
  display: flex; flex-direction: column;
  padding: 10% 9%;
  border: 1.5px solid rgba(229, 211, 175, 0.7);
  box-shadow: inset 0 0 0 4px #790D16, inset 0 0 0 5px rgba(229, 211, 175, 0.45);
}
.pl-cover__vol {
  margin: 0; display: flex; justify-content: space-between;
  font: 400 calc(var(--w) * 0.04)/1 'Bentham', Georgia, serif; letter-spacing: 0.2em; text-transform: uppercase; color: #E5D3AF;
}
.pl-cover__title { margin: auto 0 6%; font: 500 calc(var(--w) * 0.15)/0.95 'Fraunces', Georgia, serif; letter-spacing: -0.03em; }
.pl-cover__title em { font-style: italic; font-weight: 300; color: #E5D3AF; }
.pl-cover__sub { margin: 0 0 auto; font: italic 400 calc(var(--w) * 0.05)/1.3 'Fraunces', Georgia, serif; color: rgba(245, 239, 225, 0.85); }
.pl-cover__imprint {
  margin: 0; padding-top: 8px; border-top: 1px solid rgba(229, 211, 175, 0.5);
  font: 400 calc(var(--w) * 0.035)/1 'Bentham', Georgia, serif; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(229, 211, 175, 0.85);
}
/* inside of the cover: marbled-ish endpaper + ex libris plate */
.pl-cover__inside {
  display: grid; place-items: center;
  background:
    radial-gradient(rgba(121, 13, 22, 0.22) 1.2px, transparent 1.6px) 0 0 / 9px 9px,
    linear-gradient(160deg, #eedfbf, #E5D3AF);
}
.pl-exlibris {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 14px 20px; background: #FBF6EA; border: 1.5px solid #790D16;
  box-shadow: inset 0 0 0 3px #FBF6EA, inset 0 0 0 4px rgba(121, 13, 22, 0.5);
  transform: rotate(-3deg);
}
.pl-exlibris span { font: 400 calc(var(--w) * 0.036)/1 'Bentham', Georgia, serif; letter-spacing: 0.24em; text-transform: uppercase; color: #8A7360; }
.pl-exlibris b { font: italic 400 calc(var(--w) * 0.08)/1 'Fraunces', Georgia, serif; color: #790D16; }

/* bookmark ribbon peeking out at the bottom */
.pl-ribbon {
  position: absolute; right: 22%; bottom: -18px; width: 12px; height: 34px;
  background: linear-gradient(90deg, #5a0a11, #8a1520 50%, #5a0a11);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%);
  transform: translateZ(-1px);
}

/* fade into the site */
.pl-exit-leave-active { transition: opacity 0.5s ease; }
.pl-exit-leave-to { opacity: 0; }
</style>
