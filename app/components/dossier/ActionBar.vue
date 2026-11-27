<!-- Top-right action bar: EN/TH toggle, resume viewer link, contact pill -->
<template>
  <!-- ===== TOP-RIGHT ACTION BAR ===== -->
  <div class="actionbar" role="navigation" aria-label="Quick actions">
    <div class="langtoggle" role="group" aria-label="Language">
      <button v-for="l in ['en', 'th']" :key="l" type="button" class="langtoggle__opt"
              :aria-pressed="String(lang === l)" @click="setLang(l)">{{ l.toUpperCase() }}</button>
    </div>
    <a class="pill-ghost" href="/pdf/natthawitresume.pdf" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
      </svg>
      <span class="pill-text">{{ t('nav_resume') }}</span>
    </a>
    <a class="pill-solid" href="#contact" @click.prevent="scrollToId('contact')">
      <span>{{ t('nav_contact') }}</span><i class="ne" aria-hidden="true">↗</i>
    </a>
  </div>
</template>

<script setup>
const { lang, setLang, t, scrollToId } = usePortfolio()
</script>
