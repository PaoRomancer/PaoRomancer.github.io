<!-- Background decor: a few pink leaves drifting down behind the content.
     Kept sparse and faint on purpose; styles in assets/css/dossier/0-base.css (PETALS). -->
<template>
  <div class="petals" aria-hidden="true">
    <span v-for="(p, i) in petals" :key="i" class="petals__fall"
          :style="{ left: p.x + '%', animationDuration: p.dur + 's', animationDelay: -p.delay + 's' }">
      <span class="petals__leaf"
            :style="{ width: p.size + 'px', height: p.size * 0.62 + 'px', background: p.color, opacity: p.alpha, animationDuration: p.sway + 's' }"></span>
    </span>
  </div>
</template>

<script setup>
// Fixed values (not random) so the layout is the same on every visit.
const pinks = ['#F2C4D4', '#E7A3BE', '#D98AAB']
const petals = [
  { x: 6, size: 14, dur: 26, delay: 2, sway: 5 },
  { x: 15, size: 10, dur: 32, delay: 18, sway: 6 },
  { x: 24, size: 16, dur: 28, delay: 9, sway: 4.5 },
  { x: 37, size: 11, dur: 34, delay: 25, sway: 5.5 },
  { x: 48, size: 13, dur: 30, delay: 5, sway: 6.5 },
  { x: 59, size: 9, dur: 36, delay: 14, sway: 5 },
  { x: 68, size: 15, dur: 27, delay: 21, sway: 4.8 },
  { x: 79, size: 12, dur: 31, delay: 11, sway: 6 },
  { x: 88, size: 17, dur: 29, delay: 27, sway: 5.2 },
  { x: 95, size: 10, dur: 33, delay: 7, sway: 5.8 },
].map((p, i) => ({ ...p, color: pinks[i % 3], alpha: 0.38 + (i % 3) * 0.08 }))
</script>
