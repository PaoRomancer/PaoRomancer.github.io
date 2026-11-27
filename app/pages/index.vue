<!--
  Portfolio page. Each section is its own component in components/dossier/,
  text lives in data/i18n.js, content (projects, awards, photos…) in data/content.js,
  styles in assets/css/dossier/ (loaded below, in order).
-->
<template>
  <div class="dossier-root min-h-screen text-[#2B1A14] font-sans selection:bg-[#790D16] selection:text-[#F5EFE1]">

    <!-- Retro-print halftone corners (decor) -->
    <div class="halftone halftone--tr" aria-hidden="true"></div>
    <div class="halftone halftone--bl" aria-hidden="true"></div>
    <DossierPetals />

    <DossierActionBar />
    <DossierRail />

    <main id="main" class="dossier-main">
      <DossierCover />     <!-- 00 Home -->
      <DossierAbout />     <!-- 01 About Me -->
      <DossierLibrary />   <!-- 02 Research and Project -->
      <DossierArchive />   <!-- 03 Honors & Awards -->
      <DossierGallery />   <!-- 04 University Expertise -->
      <DossierContact />   <!-- 05 Get in Contact -->
      <DossierStation />   <!-- interlude: Phra Chom Klao station + train -->
      <DossierFooter />
    </main>

    <DossierModals />
  </div>
</template>

<script setup>
const { lang, onEsc } = usePortfolio()

useSeoMeta({
  title: 'Natthawit',
  ogTitle: 'Natthawit | Engineering & IoT Portfolio',
  description: 'Engineering cyber-physical operations. Deeply passionate about IoT systems, AI, and Network Security.',
  ogDescription: 'Explore the projects and skills of Natthawit, an IoT and Web Engineer.',
  ogImage: '/images/profile2.jpg',
  twitterCard: 'summary_large_image',
})

onMounted(() => {
  document.documentElement.lang = lang.value
  window.addEventListener('keydown', onEsc)
})
onUnmounted(() => window.removeEventListener('keydown', onEsc))
</script>

<style src="../assets/css/dossier/0-base.css"></style>
<style src="../assets/css/dossier/1-cover.css"></style>
<style src="../assets/css/dossier/2-about.css"></style>
<style src="../assets/css/dossier/3-library.css"></style>
<style src="../assets/css/dossier/4-archive.css"></style>
<style src="../assets/css/dossier/5-gallery.css"></style>
<style src="../assets/css/dossier/6-contact.css"></style>
<style src="../assets/css/dossier/7-responsive.css"></style>
<style src="../assets/css/dossier/8-station.css"></style>
