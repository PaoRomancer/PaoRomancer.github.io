<!-- 00 Home: cover + the student ID card (tilt, intro, scroll glide into About) -->
<template>
  <!-- ================= 00 HOME ================= -->
  <section id="home" class="cover-section">
    <div class="cover">
      <div class="cover__copy">
        <p class="stamp cv-rise"><span class="stamp__dot" aria-hidden="true"></span>{{ t('cover_stamp') }}</p>
        <h1 class="cover__name">
          <span class="cover__line"><span class="cv-line">Natthawit</span></span>
          <span class="cover__line"><em class="cv-line">Nowanghan</em></span>
        </h1>
        <p class="cover__role cv-rise">{{ t('cover_role') }}</p>
        <p class="cover__lede cv-rise" v-html="t('cover_lede_html')"></p>
        <div class="cover__actions cv-rise">
          <a class="btn btn--ink" href="#projects" @click.prevent="scrollToId('projects')">
            <span>{{ t('cover_cta_work') }}</span><i class="ne" aria-hidden="true">↗</i>
          </a>
          <a class="btn btn--line" href="#aboutme" @click.prevent="scrollToId('aboutme')">{{ t('cover_cta_about') }}</a>
          <span class="cover__socials">
            <a v-for="social in socials" :key="social.name" :href="social.link" target="_blank" rel="noopener"
               class="social-dot" :aria-label="social.name"><span v-html="social.svg" class="w-4 h-4 block"></span></a>
          </span>
        </div>
        <dl class="spec cv-rise">
          <div><dt>{{ t('spec_base_k') }}</dt><dd>{{ t('spec_base_v') }}</dd></div>
          <div><dt>{{ t('spec_focus_k') }}</dt><dd>IoT · AI · Network</dd></div>
          <div><dt>{{ t('spec_status_k') }}</dt><dd>{{ t('spec_status_v') }}</dd></div>
        </dl>
      </div>

      <!-- Origin slot: the ID card starts here and glides to #badge-dock in About Me -->
      <div class="cover__slot" id="badge-origin">
        <div class="badge-mover" id="badge" ref="badgeMover" @pointermove="onBadgeMove" @pointerleave="onBadgeLeave">
          <div class="badge-drop">
          <div class="badge-sway">
            <div class="badge-strap" aria-hidden="true">
              <span class="badge-strap__print">KMITL · ENGINEERING · KMITL</span>
              <span class="badge-clip"><span class="badge-clip__rivet"></span></span>
            </div>

            <div class="badge-tilt" ref="badgeTilt">
              <!-- FRONT -->
              <div class="badge-face badge-front">
                <div class="badge-head">
                  <span class="badge-slot" aria-hidden="true"></span>
                  <div class="badge-headrow">
                    <span class="badge-logo"><img src="/images/KMITL_logo-BLiBFB9r.png" alt="" draggable="false" /></span>
                    <div class="badge-org">
                      <p class="badge-uni">KMITL</p>
                      <p class="badge-fac">{{ t('badge_fac') }}</p>
                    </div>
                    <svg class="badge-nfc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" role="img" aria-label="NFC">
                      <path d="M6 8.5a5 5 0 0 1 0 7" /><path d="M9.5 6a8.5 8.5 0 0 1 0 12" /><path d="M13 3.5a12 12 0 0 1 0 17" />
                    </svg>
                  </div>
                </div>

                <div class="badge-photo">
                  <img src="/images/my_profile.png" alt="Natthawit" draggable="false" />
                </div>

                <p class="badge-name">Natthawit</p>
                <p class="badge-major">{{ t('badge_major') }}</p>

                <dl class="badge-meta">
                  <!-- Student ID: replace the placeholder with your real ID if you want it shown -->
                  <div><dt>{{ t('badge_id_k') }}</dt><dd>6701XXXX</dd></div>
                  <div><dt>{{ t('badge_valid_k') }}</dt><dd>2024–28</dd></div>
                  <div><dt>{{ t('badge_role_k') }}</dt><dd>{{ t('badge_role_v') }}</dd></div>
                </dl>

                <div class="badge-sign">
                  <span class="badge-sign__ink">Natthawit</span>
                  <span class="badge-sign__label">{{ t('badge_sign') }}</span>
                </div>

                <div class="badge-foot">
                  <span>{{ t('badge_access') }}</span>
                  <span class="badge-live">{{ t('badge_live') }}</span>
                </div>

                <span class="badge-laminate" aria-hidden="true"></span>
                <span class="badge-glare" aria-hidden="true"></span>
              </div>
            </div>
          </div>
          </div>
        </div>
        <p class="cover__hint">{{ t('cover_hint') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { socials } from '~/data/content'

const { t, lang, prefersReduced, scrollToId } = usePortfolio()

// ---- mouse tilt ------------------------------------------------------------
const badgeMover = ref(null)
const badgeTilt = ref(null)
// True while the scroll glide is mid-flight; the tilt is switched off then.
let badgeGliding = false

const onBadgeMove = (e) => {
  if (e.pointerType === 'touch' || prefersReduced() || !badgeTilt.value || badgeGliding) return
  const el = badgeTilt.value
  // Measure from the card's centre and its untransformed size, so a rotated or
  // scaled card can't produce extreme tilt values.
  const r = badgeMover.value.getBoundingClientRect()
  const w = el.offsetWidth || r.width
  const h = el.offsetHeight || r.height
  const px = Math.min(Math.max((e.clientX - (r.left + r.width / 2)) / w + 0.5, 0), 1)
  const py = Math.min(Math.max((e.clientY - (r.top + r.height / 2)) / h + 0.5, 0), 1)
  el.classList.add('is-tilting')
  el.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * 36).toFixed(2)}deg) rotateY(${((px - 0.5) * 36).toFixed(2)}deg)`
  el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
  el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
}
const onBadgeLeave = () => {
  const el = badgeTilt.value
  if (!el || !el.classList.contains('is-tilting')) return
  el.classList.remove('is-tilting')
  el.style.transform = ''
  el.style.setProperty('--gx', '50%')
  el.style.setProperty('--gy', '25%')
}

// ---- intro (waits for the preloader so it isn't hidden underneath it) -------
const preloaderDone = useState('preloaderDone', () => false)
const playCoverIntro = () => {
  if (prefersReduced()) return
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.cv-line', { yPercent: 110, duration: 1, stagger: 0.12, ease: 'expo.out' })
    .from('.cv-rise', { autoAlpha: 0, y: 22, duration: 0.7, stagger: 0.08 }, 0.2)
    .from('.badge-drop', { autoAlpha: 0, y: -80, rotation: 6, duration: 1.1, ease: 'elastic.out(1, 0.6)' }, 0.3)
}
onMounted(() => {
  // Scrolling moves the card away from the cursor, so drop any tilt immediately
  window.addEventListener('scroll', onBadgeLeave, { passive: true })
  if (preloaderDone.value) playCoverIntro()
  else {
    const stop = watch(preloaderDone, (v) => { if (v) { stop(); playCoverIntro() } })
  }
})
onUnmounted(() => window.removeEventListener('scroll', onBadgeLeave))

// ---- scroll glide: the card flies from the hero into the About dock (desktop only)
let rebuildGlide = null
// Text length changes the layout, so re-measure the glide target after a language switch
watch(lang, () => nextTick(() => rebuildGlide && rebuildGlide()))

useMotion('(min-width: 1081px) and (prefers-reduced-motion: no-preference)', () => {
  const mover = document.getElementById('badge')
  const origin = document.getElementById('badge-origin')
  const dock = document.getElementById('badge-dock')
  let tween = null
  let timer = null

  const kill = () => {
    if (tween) {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
      tween = null
    }
    badgeGliding = false
    gsap.set(mover, { clearProps: 'transform' })
  }

  const build = () => {
    kill()
    // Measure the two static slots (not the moving card) so it works at any scroll position.
    const o = origin.getBoundingClientRect()
    const d = dock.getBoundingClientRect()
    const sy = window.scrollY
    const dx = (d.left + d.width / 2) - (o.left + o.width / 2)
    const dy = (d.top + sy + d.height / 2) - (o.top + sy + o.height / 2)
    // Flat (2D) glide with a little toss. No 3D spin: the perspective used to stretch the card mid-flight.
    tween = gsap.timeline({
      onUpdate() {
        const p = this.progress()
        badgeGliding = p > 0.002 && p < 0.998
        if (badgeGliding) onBadgeLeave()
      },
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        endTrigger: '#badge-dock',
        end: 'center center',
        scrub: 1.1,
        invalidateOnRefresh: true
      }
    })
      .to(mover, { x: dx, y: dy, scale: 0.94, ease: 'power2.inOut', duration: 1 }, 0)
      .to(mover, { keyframes: { rotation: [0, -7, 5, -2] }, ease: 'none', duration: 1 }, 0)
  }

  rebuildGlide = () => { build(); ScrollTrigger.refresh() }
  const onResize = () => { clearTimeout(timer); timer = setTimeout(rebuildGlide, 180) }

  build()
  window.addEventListener('resize', onResize)
  window.addEventListener('load', () => rebuildGlide && rebuildGlide(), { once: true })
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => rebuildGlide && rebuildGlide())

  return () => {
    window.removeEventListener('resize', onResize)
    clearTimeout(timer)
    kill()
    rebuildGlide = null
  }
})
</script>
