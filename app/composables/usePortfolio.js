// Shared page state: language (EN/TH), helpers, and the three pop-ups.
// Module-level refs, so every section component sees the same state.
import { ref, shallowRef, computed } from 'vue'
import { DICT } from '~/data/i18n'
import { projects, publications, gallery } from '~/data/content'

// ---- language -------------------------------------------------------------
const lang = ref('en')
try {
  const saved = localStorage.getItem('pao-lang')
  if (saved === 'en' || saved === 'th') lang.value = saved
} catch (e) { /* storage blocked */ }

const t = (k) => DICT[lang.value][k] ?? DICT.en[k] ?? k
// Localised field: { en, th } → current language (plain strings pass through)
const L = (v) => (v && typeof v === 'object' ? (v[lang.value] ?? v.en) : v)

const setLang = (l) => {
  lang.value = l
  document.documentElement.lang = l
  try { localStorage.setItem('pao-lang', l) } catch (e) { /* storage blocked */ }
}

// ---- helpers --------------------------------------------------------------
const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
}

// ---- pop-ups --------------------------------------------------------------
const isProjectModalOpen = ref(false)
const selectedProject = ref(null)
const openProjectModal = (project) => { selectedProject.value = project; isProjectModalOpen.value = true }
const closeProjectModal = () => {
  isProjectModalOpen.value = false
  setTimeout(() => { selectedProject.value = null }, 300)
}
// Page numbers for the open book spread (match by title: the modal holds a reactive copy)
const spreadNo = computed(() => projects.concat(publications).findIndex(b => b.title === selectedProject.value?.title) + 1)

const isAwardModalOpen = ref(false)
const selectedAward = ref(null)
const openAwardModal = (award) => { selectedAward.value = award; isAwardModalOpen.value = true }
const closeAwardModal = () => {
  isAwardModalOpen.value = false
  setTimeout(() => { selectedAward.value = null }, 300)
}

const plateOpen = shallowRef(null) // shallow: keeps the raw object so indexOf works
const plateNo = computed(() => gallery.indexOf(plateOpen.value) + 1)
const openPlate = (shot) => { if (shot.image) plateOpen.value = shot }
const closePlate = () => { plateOpen.value = null }

const onEsc = (e) => {
  if (e.key !== 'Escape') return
  if (isProjectModalOpen.value) closeProjectModal()
  if (isAwardModalOpen.value) closeAwardModal()
  if (plateOpen.value) closePlate()
}

export const usePortfolio = () => ({
  lang, t, L, setLang, prefersReduced, scrollToId, onEsc,
  isProjectModalOpen, selectedProject, openProjectModal, closeProjectModal, spreadNo,
  isAwardModalOpen, selectedAward, openAwardModal, closeAwardModal,
  plateOpen, plateNo, openPlate, closePlate,
})
