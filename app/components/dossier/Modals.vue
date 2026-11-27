<!-- Pop-ups: project book spread, gallery lightbox, award record viewer -->
<template>
  <!-- Project Modal: opens like a book spread -->
  <Transition name="spread">
    <div v-if="isProjectModalOpen" class="spread-wrap" role="dialog" aria-modal="true" :aria-label="selectedProject?.title">
      <div class="spread-backdrop" @click="closeProjectModal"></div>
      <div class="spread">
        <button type="button" class="spread__close" @click="closeProjectModal" aria-label="Close">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div class="spread__page spread__page--left">
          <p class="spread__running">{{ selectedProject?.kind === 'paper' ? t('lib_kind_paper') : t('lib_kind_project') }} · Research and Project</p>
          <figure class="spread__fig">
            <img v-if="selectedProject?.image" :src="selectedProject.image" alt="" />
            <figcaption>{{ t('lib_fig') }} 1 — {{ selectedProject?.cover || selectedProject?.title }}</figcaption>
          </figure>
          <p class="spread__pageno">— {{ spreadNo * 2 }} —</p>
        </div>

        <div class="spread__page spread__page--right">
          <div class="spread__tags"><span v-for="tag in selectedProject?.tags" :key="tag">{{ tag }}</span></div>
          <h2 class="spread__title">{{ selectedProject?.title }}</h2>
          <p class="spread__body">{{ selectedProject?.description }}</p>
          <a v-if="selectedProject?.link && selectedProject.link !== '#'" :href="selectedProject.link" target="_blank" rel="noopener" class="btn btn--ink spread__cta">
            <span>{{ /^https?:/.test(selectedProject.link) ? t('lib_visit') : t('lib_read') }}</span><i class="ne" aria-hidden="true">↗</i>
          </a>
          <p class="spread__pageno">— {{ spreadNo * 2 + 1 }} —</p>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Gallery lightbox: a print laid on the light table -->
  <Transition name="spread">
    <div v-if="plateOpen" class="spread-wrap" role="dialog" aria-modal="true" :aria-label="L(plateOpen.title)">
      <div class="spread-backdrop" @click="closePlate"></div>
      <figure class="lightbox">
        <button type="button" class="spread__close" @click="closePlate" aria-label="Close">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <img :src="plateOpen.image" :alt="L(plateOpen.title)" />
        <figcaption>
          <span class="plate__fig">Fig. {{ String(plateNo).padStart(2, '0') }} · {{ t('gal_ch_' + plateOpen.chapter) }}</span>
          <span class="lightbox__title">{{ L(plateOpen.title) }}</span>
          <span class="plate__text">{{ L(plateOpen.caption) }}</span>
          <span class="plate__meta">{{ plateOpen.place }} · {{ plateOpen.year }}</span>
        </figcaption>
      </figure>
    </div>
  </Transition>

  <!-- Award Modal: archival record viewer -->
  <Transition name="spread">
    <div v-if="isAwardModalOpen" class="spread-wrap" role="dialog" aria-modal="true" :aria-label="selectedAward?.title">
      <div class="spread-backdrop" @click="closeAwardModal"></div>
      <div class="archive-view">
        <button type="button" class="spread__close" @click="closeAwardModal" aria-label="Close">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <figure class="archive-view__photo">
          <span class="tape tape--l" aria-hidden="true"></span>
          <span class="tape tape--r" aria-hidden="true"></span>
          <img v-if="selectedAward?.image" :src="selectedAward.image" alt="" />
          <figcaption>{{ t('arc_plate') }} — {{ selectedAward?.title }}</figcaption>
        </figure>
        <div class="archive-view__text">
          <div class="archive-doc__head"><span>{{ t('arc_citation') }}</span><span>{{ t('arc_filed') }} · {{ selectedAward?.year }}</span></div>
          <span class="rubber rubber--solid" style="--rot:-4deg">{{ L(selectedAward?.rank) }}</span>
          <h2 class="archive-view__title">{{ selectedAward?.title }}</h2>
          <p class="archive-view__org">{{ selectedAward?.organization }}</p>
          <p class="archive-view__note">{{ t('arc_note') }}</p>
          <a v-if="selectedAward?.link" :href="selectedAward.link" target="_blank" rel="noopener" class="btn btn--ink">
            <span>{{ t('arc_verify') }}</span><i class="ne" aria-hidden="true">↗</i>
          </a>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
const {
  t, L,
  isProjectModalOpen, selectedProject, closeProjectModal, spreadNo,
  plateOpen, plateNo, closePlate,
  isAwardModalOpen, selectedAward, closeAwardModal,
} = usePortfolio()
</script>
