<!-- Left-edge chain nav (bottom pill on phones) -->
<template>
  <!-- ===== LEFT-EDGE CHAIN NAV ===== -->
  <nav class="rail" aria-label="Sections">
    <ol>
      <li v-for="(item, i) in navItems" :key="item.id">
        <a class="rail__link" :href="'#' + item.id" :aria-current="activeNav === item.id ? 'true' : null"
           @click.prevent="scrollToId(item.id)">
          <span class="rail__bead" aria-hidden="true">0{{ i }}</span>
          <span class="rail__tag">0{{ i }} {{ t(item.key) }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { navItems } from '~/data/content'

const { t, scrollToId } = usePortfolio()

// Highlight the section currently in the middle of the screen
const activeNav = ref('home')
let observer = null
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) activeNav.value = entry.target.id })
  }, { rootMargin: '-35% 0px -45% 0px', threshold: 0 })
  navItems.forEach((n) => {
    const el = document.getElementById(n.id)
    if (el) observer.observe(el)
  })
})
onUnmounted(() => observer?.disconnect())
</script>
