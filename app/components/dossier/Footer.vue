<!-- Site footer (back page) -->
<template>
  <!-- ================= FOOTER — back page / masthead ================= -->
  <footer class="site-foot">
    <div class="site-foot__inner">
      <div class="site-foot__mast">
        <p class="site-foot__name">Natthawit<em>.</em></p>
        <p class="site-foot__line">{{ t('foot_line') }}</p>
        <a href="/pdf/natthawitresume.pdf" target="_blank" rel="noopener" class="site-foot__cta">
          {{ t('nav_resume') }} <i class="ne" aria-hidden="true">↗</i>
        </a>
      </div>

      <nav class="site-foot__col" :aria-label="t('foot_index')">
        <p class="site-foot__k">{{ t('foot_index') }}</p>
        <a v-for="(item, i) in navItems" :key="item.id" :href="'#' + item.id" @click.prevent="scrollToId(item.id)">
          <span class="site-foot__no">{{ String(i).padStart(2, '0') }}</span>{{ t(item.key) }}
        </a>
      </nav>

      <div class="site-foot__col">
        <p class="site-foot__k">{{ t('foot_reach') }}</p>
        <a href="mailto:natthawitno@outlook.com">natthawitno@outlook.com</a>
        <span>{{ t('wire_loc_v') }}</span>
      </div>

      <div class="site-foot__col">
        <p class="site-foot__k">{{ t('foot_follow') }}</p>
        <a v-for="social in socials" :key="social.name" :href="social.link" target="_blank" rel="noopener">{{ social.name }} <i class="ne" aria-hidden="true">↗</i></a>
      </div>
    </div>

    <div class="site-foot__base">
      <span>{{ t('foot_rights') }}</span>
      <a href="#home" @click.prevent="scrollToId('home')">{{ t('foot_top') }}</a>
    </div>
  </footer>
</template>

<script setup>
import { navItems, socials } from '~/data/content'

const { t, scrollToId } = usePortfolio()
</script>
