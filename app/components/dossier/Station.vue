<!-- Interlude between Contact and Footer: Phra Chom Klao station with the KMITL
     telecom tower; a train loops through, stops at the platform, and departs.
     Pure CSS keyframes (styles in assets/css/dossier/8-station.css). -->
<template>
  <div ref="root" class="station" :class="{ 'is-live': live }" aria-hidden="true">
    <!-- distant tree line -->
    <svg class="station__hills" viewBox="0 0 1200 80" preserveAspectRatio="none">
      <path d="M0 80 V52 Q60 30 120 46 T240 40 T380 50 T520 34 T660 48 T800 36 T940 50 T1080 38 T1200 46 V80 Z" />
    </svg>

    <!-- pink trumpet tree (ชมพูพันธุ์ทิพย์) -->
    <svg class="station__tree" viewBox="0 0 160 180">
      <path d="M78 180 C80 150 76 128 70 110 M74 124 C60 108 46 98 34 88 M76 118 C92 100 108 92 124 84 M72 112 C72 96 78 82 84 66"
            fill="none" stroke="#5B463A" stroke-width="7" stroke-linecap="round" />
      <g class="station__bloom">
        <circle cx="34" cy="80" r="26" fill="#E7A3BE" />
        <circle cx="62" cy="58" r="30" fill="#F2C4D4" />
        <circle cx="98" cy="50" r="30" fill="#E7A3BE" />
        <circle cx="128" cy="76" r="24" fill="#D98AAB" />
        <circle cx="80" cy="84" r="22" fill="#D98AAB" />
        <circle cx="16" cy="98" r="14" fill="#F2C4D4" />
        <circle cx="112" cy="96" r="14" fill="#F2C4D4" />
        <circle cx="50" cy="96" r="10" fill="#8C9A5B" opacity=".8" />
        <circle cx="104" cy="72" r="8" fill="#8C9A5B" opacity=".7" />
      </g>
    </svg>

    <!-- KMITL telecom tower -->
    <svg class="station__tower" viewBox="0 0 100 320">
      <defs>
        <pattern id="kmitl-stripe" width="10" height="36" patternUnits="userSpaceOnUse">
          <rect width="10" height="18" fill="#790D16" />
          <rect y="18" width="10" height="18" fill="#FBF8F1" />
        </pattern>
      </defs>
      <line x1="50" y1="0" x2="50" y2="20" stroke="#2B1A14" stroke-width="1.5" />
      <g class="station__flag" transform="translate(51 1)">
        <g>
          <rect width="20" height="2.4" fill="#A51931" />
          <rect y="2.4" width="20" height="2.4" fill="#F4F5F8" />
          <rect y="4.8" width="20" height="4.8" fill="#2D2A4A" />
          <rect y="9.6" width="20" height="2.4" fill="#F4F5F8" />
          <rect y="12" width="20" height="2.4" fill="#A51931" />
        </g>
      </g>
      <rect x="47" y="20" width="6" height="36" fill="url(#kmitl-stripe)" stroke="#2B1A14" stroke-width="1" />
      <circle class="station__beacon" cx="50" cy="44" r="3.2" fill="#E0442E" />
      <polygon points="42,60 58,60 65,316 35,316" fill="url(#kmitl-stripe)" stroke="#2B1A14" stroke-width="1.5" />
      <!-- upper drum + dishes -->
      <rect x="34" y="54" width="32" height="10" rx="2" fill="#FBF8F1" stroke="#2B1A14" stroke-width="1.5" />
      <ellipse cx="34" cy="76" rx="4" ry="8" fill="#FBF8F1" stroke="#2B1A14" stroke-width="1.2" />
      <ellipse cx="66" cy="80" rx="4" ry="8" fill="#FBF8F1" stroke="#2B1A14" stroke-width="1.2" />
      <!-- lower drum + dishes -->
      <rect x="30" y="98" width="40" height="10" rx="2" fill="#FBF8F1" stroke="#2B1A14" stroke-width="1.5" />
      <ellipse cx="29" cy="122" rx="4.5" ry="9" fill="#FBF8F1" stroke="#2B1A14" stroke-width="1.2" />
      <ellipse cx="71" cy="128" rx="4.5" ry="9" fill="#FBF8F1" stroke="#2B1A14" stroke-width="1.2" />
      <rect x="28" y="312" width="44" height="8" fill="#5B463A" />
    </svg>

    <!-- platform + station sign -->
    <div class="station__platform"></div>
    <div class="station-sign">
      <div class="station-sign__board">
        <span class="station-sign__th">พระจอมเกล้า</span>
        <span class="station-sign__en">PHRA CHOM KLAO</span>
      </div>
      <span class="station-sign__post"></span>
      <span class="station-sign__post"></span>
    </div>

    <!-- track -->
    <div class="station__track"></div>

    <!-- the train: outer layer moves across the scene, inner layer offsets by the train's own width -->
    <div class="train-run">
      <div class="train">
        <svg viewBox="0 0 760 96">
          <!-- carriages -->
          <g v-for="x in [0, 206, 412]" :key="x" :transform="`translate(${x} 0)`">
            <rect x="6" y="12" width="188" height="10" rx="5" fill="#B9A585" />
            <rect x="2" y="18" width="196" height="56" rx="5" fill="#FBF3E2" stroke="#2B1A14" stroke-width="2" />
            <rect v-for="i in 7" :key="i" :x="14 + (i - 1) * 25" y="28" width="17" height="15" rx="2" fill="#5B463A" />
            <rect x="2" y="50" width="196" height="7" fill="#790D16" />
            <rect x="2" y="60" width="196" height="2" fill="#790D16" />
            <rect x="10" y="74" width="180" height="5" fill="#2B1A14" />
            <g v-for="wx in [29, 51, 149, 171]" :key="wx" :transform="`translate(${wx} 84)`">
              <g class="wheel"><circle r="8" fill="#2B1A14" /><circle r="4.5" fill="none" stroke="#D6BF94" stroke-width="1.5" /><line x1="-8" y1="0" x2="8" y2="0" stroke="#D6BF94" stroke-width="1.2" /></g>
            </g>
            <rect x="198" y="60" width="10" height="5" fill="#2B1A14" />
          </g>

          <!-- locomotive -->
          <g transform="translate(618 0)">
            <rect x="8" y="20" width="88" height="8" rx="3" fill="#B9A585" />
            <rect x="30" y="12" width="10" height="9" fill="#2B1A14" />
            <circle class="puff" cx="35" cy="10" r="5" />
            <circle class="puff puff--2" cx="35" cy="10" r="5" />
            <circle class="puff puff--3" cx="35" cy="10" r="5" />
            <rect x="4" y="26" width="96" height="48" rx="4" fill="#E3A52B" stroke="#2B1A14" stroke-width="2" />
            <rect v-for="i in 5" :key="i" :x="14 + (i - 1) * 11" y="33" width="5" height="16" fill="rgba(43,26,20,.35)" />
            <path d="M96 74 V14 Q96 10 100 10 H124 L134 26 V74 Z" fill="#E3A52B" stroke="#2B1A14" stroke-width="2" />
            <rect x="102" y="17" width="15" height="15" rx="2" fill="#5B463A" />
            <polygon points="121,15 125,15 132,27 132,33 121,33" fill="#5B463A" />
            <circle class="lamp" cx="127" cy="7" r="3.2" fill="#FFF3C4" stroke="#2B1A14" stroke-width="1" />
            <rect x="4" y="56" width="130" height="18" fill="#790D16" />
            <text x="60" y="68" font-size="8" font-weight="700" fill="#F5EFE1" letter-spacing="1.5" font-family="Manrope, sans-serif">KMITL</text>
            <polygon points="134,56 142,64 142,80 128,80" fill="#790D16" stroke="#2B1A14" stroke-width="1.2" />
            <rect x="6" y="74" width="126" height="5" fill="#2B1A14" />
            <g v-for="wx in [24, 44, 96, 116]" :key="wx" :transform="`translate(${wx} 84)`">
              <g class="wheel"><circle r="8" fill="#2B1A14" /><circle r="4.5" fill="none" stroke="#D6BF94" stroke-width="1.5" /><line x1="-8" y1="0" x2="8" y2="0" stroke="#D6BF94" stroke-width="1.2" /></g>
            </g>
          </g>
        </svg>
      </div>
    </div>

    <!-- falling blossom petals -->
    <span v-for="i in 7" :key="i" class="petal" :style="{ '--i': i }"></span>
  </div>
</template>

<script setup>
// Run the keyframes only while the scene is on screen.
const root = ref(null)
const live = ref(false)
let io = null

onMounted(() => {
  io = new IntersectionObserver(([entry]) => { live.value = entry.isIntersecting }, { rootMargin: '100px' })
  io.observe(root.value)
})
onUnmounted(() => io && io.disconnect())
</script>
