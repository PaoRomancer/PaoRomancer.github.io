<!-- Section header: big outlined number + title (slot) + optional italic deck line -->
<template>
  <header class="folio">
    <span class="folio__num" aria-hidden="true">{{ num }}</span>
    <div class="folio__text">
      <h2 class="folio__title"><slot /></h2>
      <p v-if="deck" class="folio__deck">{{ deck }}</p>
    </div>
  </header>
</template>

<script setup>
defineProps({ num: { type: String, required: true }, deck: { type: String, default: '' } })
</script>
