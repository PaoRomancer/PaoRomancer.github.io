<template>
  <div>
    <Preloader v-if="showPreloader" @complete="onPreloaderDone" />
    <NuxtPage />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showPreloader = ref(true)
// Shared flag so the home page can start its intro animation once the preloader is gone
const preloaderDone = useState('preloaderDone', () => false)

const onPreloaderDone = () => {
  showPreloader.value = false
  preloaderDone.value = true
}
</script>
