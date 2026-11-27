<!-- 03 Honors & Awards: a sticky pile of old archive papers -->
<template>
  <!-- ================= 03 HONORS & AWARDS — THE ARCHIVE ================= -->
  <section id="award" class="archive-section">
    <DossierFolio num="03">Honors &amp; <em>Awards.</em></DossierFolio>

    <!-- Sticky pile of old documents (GSAP stacks them as you scroll) -->
    <div id="award-wrapper" class="archive-pile">
      <article v-for="(award, index) in awards" :key="index" class="award-card archive-doc"
               :style="{ top: (96 + index * 16) + 'px', zIndex: index + 1 }">
        <div class="archive-doc__paper" :style="{ '--tilt': award.tilt + 'deg' }">
          <div class="archive-doc__text">
            <div class="archive-doc__head">
              <span>{{ t('arc_citation') }} No. {{ String(index + 1).padStart(3, '0') }}</span>
              <span>{{ t('arc_filed') }} · {{ award.year }}</span>
            </div>
            <p class="archive-doc__year">{{ award.year }}</p>
            <h3 class="archive-doc__title">{{ award.title }}</h3>
            <p class="archive-doc__org">{{ award.organization }}</p>
            <div class="archive-doc__foot">
              <button type="button" class="archive-doc__link" @click="openAwardModal(award)">{{ t('arc_view') }} →</button>
              <span class="archive-doc__sign">
                <span class="archive-doc__sign-ink">N. Pao</span>
                <span class="archive-doc__sign-label">{{ t('arc_archivist') }}</span>
              </span>
            </div>
          </div>

          <button type="button" class="archive-doc__photo" @click="openAwardModal(award)" :aria-label="t('arc_view') + ': ' + award.title">
            <span class="tape tape--l" aria-hidden="true"></span>
            <span class="tape tape--r" aria-hidden="true"></span>
            <img :src="award.image" alt="" loading="lazy" draggable="false" />
            <span class="archive-doc__plate">{{ t('arc_plate') }} {{ index + 1 }}</span>
          </button>

          <span class="archive-seal">
            <span class="archive-seal__rank">{{ L(award.rank) }}</span>
            <span class="archive-seal__year">★ {{ award.year }} ★</span>
          </span>
          <span class="rubber archive-doc__stamp" style="--rot:-14deg" aria-hidden="true">{{ t('arc_archived') }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import gsap from 'gsap'
import { awards } from '~/data/content'

const { t, L, openAwardModal } = usePortfolio()

// Each paper slides onto the pile, then sinks (tilts, shrinks, yellows) as the next one lands on it
useMotion(MOTION_OK, () => {
  const cards = gsap.utils.toArray('.award-card')
  cards.forEach((card, index) => {
    const paper = card.querySelector('.archive-doc__paper')
    const tilt = parseFloat(paper?.style.getPropertyValue('--tilt')) || 0
    gsap.set(card, { filter: 'brightness(1) sepia(0)' })
    gsap.set(paper, { rotation: tilt })
    gsap.from(paper, {
      x: index % 2 ? 140 : -140, rotation: index % 2 ? 9 : -9, autoAlpha: 0,
      duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', once: true }
    })
    if (index === cards.length - 1) return
    const sink = () => ({ trigger: cards[index + 1], start: 'top center+=15vh', end: 'top top+=140', scrub: true })
    gsap.to(card, { scale: 0.93, filter: 'brightness(0.86) sepia(0.4)', ease: 'none', scrollTrigger: sink() })
    gsap.to(paper, { rotation: tilt * 2.6 + (index % 2 ? 2 : -2), ease: 'none', scrollTrigger: sink() })
  })
  folioIn('#award')
})
</script>
