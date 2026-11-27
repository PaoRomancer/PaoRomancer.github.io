<!-- 02 Research and Project: editorial bookshelf (click a book to open the spread) -->
<template>
  <!-- ================= 02 RESEARCH AND PROJECT — EDITORIAL BOOKSHELF ================= -->
  <section id="projects" class="library-section">
    <DossierFolio num="02">Research and <em>Project.</em></DossierFolio>

    <!-- Contents index: Projects / Publications & Research -->
    <div class="lib-index" role="group" :aria-label="t('lib_eyebrow')">
      <button v-for="(shelf, i) in shelves" :key="shelf.id" type="button" class="lib-index__item"
              :aria-pressed="String(activeShelf === shelf.id)" @click="activeShelf = shelf.id">
        <span class="lib-index__roman">{{ ['I', 'II'][i] }}.</span>
        <span class="lib-index__label">{{ t(shelf.key) }}</span>
        <span class="lib-index__leader" aria-hidden="true"></span>
        <span class="lib-index__count">{{ String(shelf.items.length).padStart(2, '0') }}</span>
      </button>
    </div>

    <!-- The shelf -->
    <TransitionGroup v-if="shelfBooks.length" tag="div" name="book" class="bookshelf">
      <article v-for="(book, i) in shelfBooks" :key="book.title" class="book-slot">
        <button type="button" class="book" :class="'book--' + book.tone" @click="openProjectModal(book)"
                :aria-label="t('lib_open') + ': ' + book.title">
          <span class="book__inner">
            <!-- first page, revealed when the cover swings open on hover -->
            <span class="book__leaf" aria-hidden="true">
              <span class="book__leaf-head">{{ t('lib_abstract') }}</span>
              <span class="book__leaf-text">{{ book.description }}</span>
              <span class="book__leaf-cta">{{ t('lib_open') }} →</span>
            </span>
            <span class="book__cover">
              <span class="book__spine" aria-hidden="true"></span>
              <span class="book__top">
                <span>{{ book.kind === 'paper' ? t('lib_kind_paper') : 'Vol.' }} {{ String(i + 1).padStart(2, '0') }}</span>
                <span class="book__mark" aria-hidden="true">✶</span>
              </span>
              <span class="book__art"><img :src="book.image" alt="" loading="lazy" draggable="false" /></span>
              <span class="book__title">{{ book.cover || book.title }}</span>
              <span class="book__tags"><span v-for="tag in book.tags" :key="tag">{{ tag }}</span></span>
              <span class="book__imprint">KMITL · {{ t('lib_press') }}</span>
            </span>
            <span class="book__pages" aria-hidden="true"></span>
            <span class="book__back" aria-hidden="true"></span>
          </span>
        </button>
      </article>
    </TransitionGroup>

    <!-- Empty shelf (e.g. no publications yet) -->
    <div v-else class="lib-empty">
      <span class="rubber rubber--solid" style="--rot:-6deg">{{ t('lib_empty_stamp') }}</span>
      <p class="lib-empty__title">{{ t('lib_empty_title') }}</p>
      <p class="lib-empty__text">{{ t('lib_empty_text') }}</p>
    </div>
  </section>
</template>

<script setup>
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, publications } from '~/data/content'

const { t, openProjectModal } = usePortfolio()

// Two shelves: Projects / Publications & Research
const activeShelf = ref('project')
const shelves = [
  { id: 'project', key: 'shelf_project', items: projects },
  { id: 'research', key: 'shelf_research', items: publications },
]
const shelfBooks = computed(() => shelves.find(s => s.id === activeShelf.value)?.items ?? [])
watch(activeShelf, () => nextTick(() => ScrollTrigger.refresh()))

useMotion(MOTION_OK, () => {
  folioIn('#projects')
    .from('#projects .lib-index__item', { y: 14, autoAlpha: 0, stagger: 0.04, duration: 0.4, ease: 'power2.out' }, '-=0.3')
    .from('#projects .book', { y: 90, rotationX: -14, autoAlpha: 0, stagger: 0.1, duration: 0.85, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }, '-=0.2')
})
</script>
