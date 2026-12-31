<template>
  <Transition name="tour">
    <div v-if="spot">
      <div class="tour-spot" :class="{ 'is-pill': spot.pill }" :style="spot.style" aria-hidden="true"></div>

      <div class="tour-note" :style="spot.noteStyle" role="status">
        <p class="tour-text">Use this menu to explore my projects, stack and certifications.</p>
        <button type="button" class="tour-close" @click="stop">Got it</button>
      </div>
    </div>
  </Transition>
</template>

<style scoped src="../assets/css/components/tour.css"></style>
<script setup lang="ts">
// Highlights the menu shortly after every load or refresh.
// Not on the Projects page, which shows its own tip there (one at a time).
const route = useRoute()
const START_DELAY = 3000
const PADDING = 8

type Spot = { pill: boolean; style: Record<string, string>; noteStyle: Record<string, string> }
const spot = ref<Spot | null>(null)

let timer: ReturnType<typeof setTimeout> | undefined

// Any click or Escape ends it. Nothing is blocked, so a click on a menu link still works.
const stop = () => {
  spot.value = null
  clearTimeout(timer)
  window.removeEventListener('click', stop)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeyDown)
}

// Phones resize while their address bar hides, so follow the menu instead of closing
const onResize = () => {
  if (spot.value) show()
}

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') stop()
}

const show = () => {
  // The sidebar menu on wide screens, the bottom bar on phones
  const menu = [...document.querySelectorAll<HTMLElement>('nav[aria-label="Sections"], .nav-mobile-bottom')]
    .find(element => element.getBoundingClientRect().width > 0)
  if (!menu) return

  const box = menu.getBoundingClientRect()
  const inSidebar = menu.tagName === 'NAV'

  spot.value = {
    pill: !inSidebar,
    style: {
      left: `${box.left - PADDING}px`,
      top: `${box.top - PADDING}px`,
      width: `${box.width + PADDING * 2}px`,
      height: `${box.height + PADDING * 2}px`
    },
    noteStyle: inSidebar
      ? { left: `${box.right + 24}px`, top: `${box.top}px` }
      : { left: '50%', bottom: `${window.innerHeight - box.top + 24}px`, translate: '-50% 0' }
  }
}

onMounted(() => {
  if (route.path.startsWith('/projects')) return
  window.addEventListener('click', stop)
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKeyDown)
  timer = setTimeout(show, START_DELAY)
})

onUnmounted(stop)
</script>
