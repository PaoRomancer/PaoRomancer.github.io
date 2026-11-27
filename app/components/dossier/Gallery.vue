<!-- 04 University Expertise: film strip + photo essay (photos/captions live in data/content.js) -->
<template>
  <!-- ================= 04 UNIVERSITY EXPERTISE — ENGINEERING GALLERY ================= -->
  <section id="expertise" class="gallery-section">
    <DossierFolio num="04" :deck="t('gal_deck')">University <em>Expertise.</em></DossierFolio>

    <!-- Film strip: contact-sheet frames rolling past -->
    <div class="filmstrip" aria-hidden="true">
      <div class="filmstrip__track">
        <template v-for="n in 2" :key="n">
          <span v-for="(shot, i) in gallery" :key="n + '-' + i" class="filmstrip__frame">
            <img v-if="shot.image" :src="shot.image" alt="" loading="lazy" draggable="false" />
            <span v-else class="filmstrip__blank">{{ String(i + 1).padStart(2, '0') }}A</span>
            <span class="filmstrip__no">KMITL · {{ String(i + 1).padStart(2, '0') }}</span>
          </span>
        </template>
      </div>
    </div>

    <!-- The photo essay -->
    <div class="gallery">
      <template v-for="(shot, i) in gallery" :key="i">
        <blockquote v-if="i === 2" class="gallery-quote">
          <span class="gallery-quote__mark" aria-hidden="true">“</span>
          <p>{{ t('gal_quote') }}</p>
          <footer>{{ t('gal_quote_by') }}</footer>
        </blockquote>

        <figure class="plate" :class="'plate--' + shot.layout" :style="{ '--rot': (i % 2 ? 0.6 : -0.6) + 'deg' }">
          <button type="button" class="plate__mat" :disabled="!shot.image" @click="openPlate(shot, i)"
                  :aria-label="shot.image ? t('gal_open') + ': ' + L(shot.title) : null">
            <span class="plate__crop" aria-hidden="true"></span>
            <span class="plate__photo">
              <img v-if="shot.image" :src="shot.image" :alt="L(shot.title)" loading="lazy" draggable="false" />
              <span v-else class="plate__empty">
                <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 15h8l4-6h12l4 6h8v24H6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" /><circle cx="24" cy="27" r="7.5" fill="none" stroke="currentColor" stroke-width="2.2" /></svg>
                <span>{{ t('gal_pending') }}</span>
              </span>
            </span>
            <span class="plate__chapter">{{ t('gal_ch_' + shot.chapter) }}</span>
          </button>
          <figcaption class="plate__cap">
            <span class="plate__fig">Fig. {{ String(i + 1).padStart(2, '0') }}</span>
            <span class="plate__title">{{ L(shot.title) }}</span>
            <span class="plate__text">{{ L(shot.caption) }}</span>
            <span class="plate__meta">{{ shot.place }} · {{ shot.year }}</span>
          </figcaption>
        </figure>
      </template>
    </div>
  </section>
</template>

<script setup>
import gsap from 'gsap'
import { gallery } from '~/data/content'

const { t, L, openPlate } = usePortfolio()

useMotion(MOTION_OK, () => {
  // Each print is pulled up out of the tray, then "develops" like in a darkroom
  gsap.utils.toArray('.plate').forEach((plate) => {
    const img = plate.querySelector('.plate__photo img, .plate__empty')
    gsap.timeline({ scrollTrigger: { trigger: plate, start: 'top 85%', once: true } })
      .from(plate, { y: 90, rotation: () => parseFloat(plate.style.getPropertyValue('--rot')) * 6, autoAlpha: 0, duration: 0.9, ease: 'power3.out' })
      .fromTo(plate.querySelector('.plate__photo'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut' }, '-=0.6')
      .fromTo(img, { filter: 'sepia(1) brightness(1.9) contrast(0.45) blur(6px)' }, { filter: 'sepia(0.25) brightness(1) contrast(1.05) blur(0px)', duration: 1.6, ease: 'power2.out', clearProps: 'filter' }, '-=0.6')
      .from(plate.querySelectorAll('.plate__cap > *'), { y: 14, autoAlpha: 0, stagger: 0.07, duration: 0.5, ease: 'power2.out' }, '-=1.4')
    const photo = plate.querySelector('.plate__photo img')
    if (photo) {
      gsap.fromTo(photo, { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: plate, start: 'top bottom', end: 'bottom top', scrub: true } })
    }
  })
  gsap.from('.gallery-quote', { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.gallery-quote', start: 'top 85%', once: true } })
  gsap.from('.filmstrip', { xPercent: -12, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.filmstrip', start: 'top 90%', once: true } })
  folioIn('#expertise')
})
</script>
