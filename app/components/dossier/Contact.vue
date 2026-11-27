<!-- 05 Get in Contact: telegraph desk + telegram form -->
<template>
  <!-- ================= 05 GET IN CONTACT — WIRE OFFICE ================= -->
  <section id="contact" class="wire-section">
    <DossierFolio num="05">Get in <em>Contact.</em></DossierFolio>

    <div class="wire-grid">
      <!-- Left: the telegraph desk -->
      <div class="wire-desk">

        <div class="telegraph" :class="{ 'is-sending': isSubmitting }" aria-hidden="true">
          <span class="telegraph__lamp"><span></span></span>
          <svg class="telegraph__key" viewBox="0 0 240 120">
            <path d="M228 100 C 250 100, 250 60, 270 58" fill="none" stroke="#790D16" stroke-width="2.5" />
            <rect x="10" y="88" width="220" height="22" rx="6" fill="#6b3f22" />
            <rect x="10" y="88" width="220" height="5" rx="3" fill="#8a5631" />
            <rect x="30" y="80" width="180" height="10" rx="3" fill="#b8915a" />
            <rect x="52" y="68" width="10" height="13" fill="#9c7a45" />
            <circle cx="57" cy="67" r="4" fill="#e3c48b" />
            <rect x="168" y="50" width="16" height="32" rx="2" fill="#9c7a45" />
            <g class="telegraph__lever">
              <rect x="36" y="50" width="146" height="8" rx="4" fill="#c9a56a" />
              <rect x="38" y="36" width="8" height="16" fill="#3a241c" />
              <ellipse cx="42" cy="34" rx="25" ry="8" fill="#2B1A14" />
              <ellipse cx="38" cy="32" rx="12" ry="3" fill="#5b463a" />
            </g>
            <circle cx="176" cy="54" r="7" fill="#e3c48b" stroke="#9c7a45" stroke-width="2" />
            <circle cx="200" cy="85" r="4" fill="#e3c48b" />
            <circle cx="22" cy="99" r="3" fill="#3a241c" /><circle cx="218" cy="99" r="3" fill="#3a241c" />
          </svg>
          <span class="telegraph__label">{{ morseHi }}</span>
        </div>

        <div class="ticker-tape" aria-hidden="true">
          <div class="ticker-tape__track"><span>{{ tickerMorse }}</span><span>{{ tickerMorse }}</span></div>
        </div>

        <dl class="wire-book">
          <div><dt>{{ t('wire_email_k') }}</dt><dd><a href="mailto:natthawitno@outlook.com">natthawitno@outlook.com</a></dd></div>
          <div><dt>{{ t('wire_loc_k') }}</dt><dd>{{ t('wire_loc_v') }}</dd></div>
          <div>
            <dt>{{ t('wire_lines_k') }}</dt>
            <dd class="wire-book__lines">
              <a v-for="social in socials" :key="social.name" :href="social.link" target="_blank" rel="noopener">{{ social.name }}</a>
            </dd>
          </div>
        </dl>
      </div>

      <!-- Right: the telegram blank -->
      <form class="telegram" :class="{ 'is-sent': submissionStatus === 'success', 'is-sending': isSubmitting }" @submit.prevent="submitForm">
        <div class="telegram__band" aria-hidden="true"></div>
        <header class="telegram__head">
          <p class="telegram__brand">Contact</p>
          <p class="telegram__office">{{ t('tg_office') }}</p>
          <dl class="telegram__meta">
            <div><dt>No.</dt><dd>{{ telegramNo }}</dd></div>
            <div><dt>{{ t('tg_date') }}</dt><dd>{{ todayStr }}</dd></div>
            <div><dt>{{ t('tg_class') }}</dt><dd>{{ t('tg_class_v') }}</dd></div>
          </dl>
        </header>

        <div class="telegram__row">
          <span class="telegram__label">{{ t('tg_to') }}</span>
          <span class="telegram__fixed">NATTHAWIT · BANGKOK</span>
        </div>
        <div class="telegram__row">
          <label class="telegram__label" for="tg-name">{{ t('tg_from') }}</label>
          <input id="tg-name" v-model="form.name" type="text" required autocomplete="name" :placeholder="t('tg_from_ph')" />
        </div>
        <div class="telegram__row">
          <label class="telegram__label" for="tg-email">{{ t('tg_reply') }}</label>
          <input id="tg-email" v-model="form.email" type="email" required autocomplete="email" placeholder="you@company.com" />
        </div>
        <div class="telegram__msg">
          <label class="telegram__label" for="tg-msg">{{ t('tg_msg') }}</label>
          <textarea id="tg-msg" v-model="form.message" required rows="5" :placeholder="t('tg_msg_ph')"></textarea>
        </div>
        <p class="telegram__count">{{ t('tg_words') }}: {{ wordCount }} · {{ t('tg_charge') }}</p>

        <button type="submit" class="telegram__send" :disabled="isSubmitting">
          <span class="telegram__send-dot" aria-hidden="true"></span>{{ isSubmitting ? t('tg_sending') : t('tg_send') }}
        </button>
        <p v-if="submissionStatus === 'error'" class="telegram__err" role="status">{{ t('tg_err') }}</p>

        <span v-if="submissionStatus === 'success'" class="telegram__stamp" role="status">{{ t('tg_sent') }}</span>
        <span v-if="submissionStatus === 'error'" class="telegram__stamp telegram__stamp--fail" aria-hidden="true">{{ t('tg_fail') }}</span>
      </form>
    </div>
  </section>
</template>

<script setup>
import gsap from 'gsap'
import { socials } from '~/data/content'

const { t, lang } = usePortfolio()

// ---- telegraph decoration ----------------------------------------------------
const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' }
const toMorse = (s) => s.toUpperCase().split(' ')
  .map(w => w.split('').map(c => (MORSE[c] || '').replace(/\./g, '·').replace(/-/g, '—')).join(' '))
  .join('  /  ')
const tickerMorse = [toMorse('GET IN CONTACT'), toMorse('NATTHAWIT'), toMorse('KMITL')].join('   ✶   ')
const morseHi = 'MORSE · H I · ' + toMorse('HI')
const telegramNo = 'NP-' + String(Math.floor(1000 + Math.random() * 9000))
const todayStr = computed(() => new Date()
  .toLocaleDateString(lang.value === 'th' ? 'th-TH' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  .toUpperCase())

// ---- the form (posts to FormSubmit) -------------------------------------------
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/67010328@kmitl.ac.th'
const form = ref({ name: '', email: '', message: '' })
const isSubmitting = ref(false)
const submissionStatus = ref(null) // null | 'success' | 'error'
const wordCount = computed(() => form.value.message.trim().split(/\s+/).filter(Boolean).length)

const submitForm = async () => {
  isSubmitting.value = true
  submissionStatus.value = null
  try {
    // FormSubmit demands email activation on the very first API submission.
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
        _subject: 'New Contact Form Transmission [Portfolio]'
      })
    })
    if (response.ok) {
      submissionStatus.value = 'success'
      form.value = { name: '', email: '', message: '' }
    } else {
      submissionStatus.value = 'error'
    }
  } catch (error) {
    submissionStatus.value = 'error'
  } finally {
    isSubmitting.value = false
    if (submissionStatus.value === 'success') {
      setTimeout(() => { submissionStatus.value = null }, 6000)
    }
  }
}

// Desk items rise, the telegram blank slides in
useMotion(MOTION_OK, () => {
  folioIn('#contact')
  gsap.from('.wire-desk > *', { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.wire-desk', start: 'top 80%', once: true } })
  gsap.from('.telegram', { y: 90, rotation: 7, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.telegram', start: 'top 88%', once: true } })
})
</script>
