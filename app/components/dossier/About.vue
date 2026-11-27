<!-- 01 About Me: engineering dossier with folder tabs (About / Education / Skills) + the ID card dock -->
<template>
  <!-- ================= 01 ABOUT ME — ENGINEERING DOSSIER ================= -->
  <section id="aboutme" class="about-section">
    <DossierFolio num="01">About <em>Me.</em></DossierFolio>

    <div class="about-grid">
      <!-- Left: the dossier file with folder tabs -->
      <div class="file">
        <div class="file-tabs" role="tablist" :aria-label="t('nav_about')">
          <button v-for="(tab, i) in tabs" :key="tab" type="button" role="tab" class="file-tab"
                  :aria-selected="String(activeTab === tab)" @click="activeTab = tab">
            <span class="file-tab__no">{{ String.fromCharCode(65 + i) }}</span>{{ t('tab_' + tab.toLowerCase()) }}
          </button>
        </div>

        <div class="file-sheet">
          <svg class="file-clip" viewBox="0 0 40 90" aria-hidden="true">
            <path d="M14 82V18a8 8 0 0 1 16 0v58a12 12 0 0 1-24 0V24" fill="none" stroke="#8a7d6a" stroke-width="3.2" stroke-linecap="round" />
          </svg>

          <Transition mode="out-in" :css="false" @enter="onTabEnter" @leave="onTabLeave">
            <!-- A. ABOUT -->
            <div v-if="activeTab === 'About'" key="About" class="tab-pane">
              <div class="sheet-head" data-anim>
                <span>{{ t('sheet_about') }}</span><span>REF · NP-01/A</span>
              </div>

              <dl class="dossier-fields">
                <div data-anim><dt>{{ t('f_name_k') }}</dt><dd>Natthawit <em>“Aung-Pao”</em></dd></div>
                <div data-anim><dt>{{ t('f_disc_k') }}</dt><dd>{{ t('f_disc_v') }}</dd></div>
                <div data-anim><dt>{{ t('f_inst_k') }}</dt><dd>{{ t('f_inst_v') }}</dd></div>
                <div data-anim><dt>{{ t('f_loc_k') }}</dt><dd>{{ t('f_loc_v') }}</dd></div>
              </dl>

              <div class="dossier-notes">
                <p class="dossier-hello" data-anim>{{ t('bio_hello') }}</p>
                <p data-anim v-html="t('bio_1_html')"></p>
                <p data-anim v-html="t('bio_2_html')"></p>
                <p data-anim v-html="t('bio_3_html')"></p>
              </div>

              <div class="dossier-stamps">
                <span class="rubber" data-stamp="-8" style="--rot:-8deg">IoT</span>
                <span class="rubber" data-stamp="4" style="--rot:4deg">WEB</span>
                <span class="rubber" data-stamp="-3" style="--rot:-3deg">AI</span>
                <span class="rubber rubber--solid" data-stamp="-12" style="--rot:-12deg">{{ t('stamp_available') }}</span>
              </div>

              <div class="issued" data-anim>
                <p class="issued__label">{{ t('kit_issued') }}</p>
                <ul class="issued__list">
                  <li v-for="tag in kitIssued" :key="tag">{{ tag }}</li>
                </ul>
              </div>
            </div>

            <!-- B. EDUCATION -->
            <div v-else-if="activeTab === 'Education'" key="Education" class="tab-pane">
              <div class="sheet-head" data-anim>
                <span>{{ t('sheet_edu') }}</span><span>REF · NP-01/B</span>
              </div>
              <ol class="ledger-edu">
                <li v-for="(item, index) in educations" :key="index" class="ledger-edu__entry" data-anim>
                  <span class="ledger-edu__mark" aria-hidden="true"></span>
                  <div class="ledger-edu__top">
                    <span class="ledger-edu__entry-no">{{ t('entry') }} {{ String(index + 1).padStart(2, '0') }}</span>
                    <time class="ledger-edu__year">{{ L(item.year) }}</time>
                  </div>
                  <div class="ledger-edu__body">
                    <span class="ledger-edu__logo"><img v-if="item.logo" :src="item.logo" alt="" /></span>
                    <div>
                      <h3 class="ledger-edu__school">{{ L(item.university) }}</h3>
                      <p class="ledger-edu__major">{{ L(item.major) }}</p>
                      <p class="ledger-edu__info">{{ L(item.info) }}</p>
                    </div>
                  </div>
                </li>
              </ol>
              <div class="dossier-stamps dossier-stamps--end">
                <span class="rubber rubber--solid" data-stamp="-6" style="--rot:-6deg">{{ t('stamp_verified') }}</span>
              </div>
            </div>

            <!-- C. SKILLS -->
            <div v-else key="Skills" class="tab-pane">
              <div class="sheet-head" data-anim>
                <span>{{ t('sheet_skills') }}</span><span>REF · NP-01/C</span>
              </div>
              <p class="calib-note" data-anim>{{ t('skills_note') }}</p>
              <ul class="calib">
                <li v-for="(skill, i) in skills" :key="skill.name" class="calib__row" data-anim>
                  <div class="calib__head">
                    <span class="calib__idx">{{ String(i + 1).padStart(2, '0') }}</span>
                    <span class="calib__name">{{ skill.name }}</span>
                    <span class="calib__val"><span :data-count="skill.percent">{{ skill.percent }}</span><small>/100</small></span>
                  </div>
                  <div class="calib__gauge">
                    <span class="calib__fill" :data-fill="skill.percent" :style="{ width: skill.percent + '%' }"></span>
                  </div>
                </li>
              </ul>
              <div class="calib-scale" data-anim aria-hidden="true">
                <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Right: the dock where the student ID card lands -->
      <div class="dock" id="badge-dock" aria-hidden="true">
        <span class="dock__tape dock__tape--l"></span>
        <span class="dock__tape dock__tape--r"></span>
        <span class="dock__caption">{{ t('dock_caption') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { educations, skills, kitIssued } from '~/data/content'

const { t, L, prefersReduced } = usePortfolio()

const activeTab = ref('About')
const tabs = ['About', 'Education', 'Skills']

// Animate everything marked data-anim / data-stamp / data-fill / data-count inside a pane
const animatePane = (el) => {
  const tl = gsap.timeline()
  if (!el) return tl
  const items = el.querySelectorAll('[data-anim]')
  const stamps = el.querySelectorAll('[data-stamp]')
  const bars = el.querySelectorAll('[data-fill]')
  const nums = el.querySelectorAll('[data-count]')

  if (items.length) {
    tl.fromTo(items, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' })
  }
  if (stamps.length) {
    tl.fromTo(stamps,
      { autoAlpha: 0, scale: 2.4, rotation: -26 },
      { autoAlpha: 1, scale: 1, rotation: (i, s) => Number(s.dataset.stamp) || 0, duration: 0.42, stagger: 0.12, ease: 'back.out(2.4)' },
      '-=0.25')
  }
  bars.forEach((b) => {
    tl.fromTo(b, { width: '0%' }, { width: `${b.dataset.fill}%`, duration: 1.2, ease: 'power3.out' }, 0.15)
  })
  nums.forEach((n) => {
    const o = { v: 0 }
    tl.to(o, { v: Number(n.dataset.count), duration: 1.2, ease: 'power3.out', onUpdate: () => { n.textContent = Math.round(o.v) } }, 0.15)
  })
  return tl
}

const onTabEnter = (el, done) => {
  if (prefersReduced()) { done(); return }
  gsap.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' })
  animatePane(el).eventCallback('onComplete', () => ScrollTrigger.refresh())
  done()
}
const onTabLeave = (el, done) => {
  if (prefersReduced()) { done(); return }
  gsap.to(el, { autoAlpha: 0, y: -14, duration: 0.22, ease: 'power2.in', onComplete: done })
}

// Entrance: header, tabs, the sheet slides in, then the first pane animates
useMotion(MOTION_OK, () => {
  const firstPane = document.querySelector('#aboutme .tab-pane')
  if (firstPane) gsap.set(firstPane.querySelectorAll('[data-anim], [data-stamp]'), { autoAlpha: 0 })
  folioIn('#aboutme')
    .from('#aboutme .file-tab', { y: 18, autoAlpha: 0, stagger: 0.07, duration: 0.45, ease: 'power3.out' }, '-=0.3')
    .from('#aboutme .file-sheet', { y: 70, rotation: -1.5, autoAlpha: 0, duration: 0.85, ease: 'power3.out' }, '-=0.3')
    .from('#aboutme .dock', { autoAlpha: 0, duration: 0.6 }, '<')
    .add(() => animatePane(document.querySelector('#aboutme .tab-pane')), '-=0.35')
})
</script>
