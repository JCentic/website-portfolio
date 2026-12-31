<template>
  <div
    class="carousel"
    role="group"
    aria-roledescription="carousel"
    aria-label="Featured projects"
    @keydown.left.prevent="go(active - 1)"
    @keydown.right.prevent="go(active + 1)"
  >
    <ul
      class="carousel-stage"
      @pointerdown="startDrag"
      @pointerup="endDrag"
      @pointercancel="dragFrom = null"
    >
      <li
        v-for="(project, index) in items"
        :key="project.id"
        class="carousel-card"
        :class="`is-${position(index)}`"
        :aria-hidden="index !== active"
        @click="select(index)"
      >
        <img v-if="project.imageUrl" :src="project.imageUrl" :alt="project.title" class="carousel-image" draggable="false" />
        <div v-else class="carousel-image carousel-placeholder">{{ project.title }}<br />Image coming soon</div>
      </li>

      <!-- Still areas over the two sides, so the hover does not flicker as the cards move under the mouse -->
      <li class="carousel-zone is-previous" aria-hidden="true" @click="select(active - 1)"></li>
      <li class="carousel-zone is-next" aria-hidden="true" @click="select(active + 1)"></li>
    </ul>

    <div class="carousel-controls">
      <button type="button" class="carousel-arrow" aria-label="Previous project" @click="go(active - 1)">←</button>
      <div class="carousel-dots">
        <button
          v-for="(project, index) in items"
          :key="project.id"
          type="button"
          class="carousel-dot"
          :class="{ 'is-active': index === active }"
          :aria-label="`Show ${project.title}`"
          :aria-current="index === active"
          @click="go(index)"
        ><span class="carousel-mark"></span></button>
      </div>
      <button type="button" class="carousel-arrow" aria-label="Next project" @click="go(active + 1)">→</button>
    </div>

    <div v-if="current" class="carousel-info" aria-live="polite">
      <h3 class="carousel-title">{{ current.title }}</h3>
      <p class="carousel-desc">{{ current.description }}</p>
      <div class="carousel-links">
        <a v-if="current.githubUrl" :href="current.githubUrl" target="_blank" rel="noopener noreferrer" class="carousel-link">Repository ↗</a>
        <a v-if="current.demoUrl" :href="current.demoUrl" target="_blank" rel="noopener noreferrer" class="carousel-link">Live demo ↗</a>
      </div>
    </div>
  </div>
</template>

<style scoped src="../assets/css/components/carousel.css"></style>
<script setup lang="ts">
// A 3D carousel: the chosen project faces you, its neighbours turn away behind it.
// Moves only when the visitor asks: arrows, dots, swipe, arrow keys or a click on a side card.
import type { Project } from '~/data/projects'

const props = defineProps<{ items: Project[] }>()

const active = ref(0)
const current = computed(() => props.items[active.value])

const go = (index: number) => {
  active.value = (index + props.items.length) % props.items.length
}

const position = (index: number) => {
  const offset = (index - active.value + props.items.length) % props.items.length
  if (offset === 0) return 'front'
  if (offset === 1) return 'right'
  if (offset === props.items.length - 1) return 'left'
  return 'back'
}

let dragFrom: number | null = null
let swiped = false

const startDrag = (event: PointerEvent) => {
  dragFrom = event.clientX
  swiped = false
}

const endDrag = (event: PointerEvent) => {
  if (dragFrom === null) return
  const moved = event.clientX - dragFrom
  dragFrom = null
  if (Math.abs(moved) < 40) return
  swiped = true
  go(active.value + (moved < 0 ? 1 : -1))
}

// The click that follows a swipe must not move it a second time
const select = (index: number) => {
  if (!swiped) go(index)
}
</script>
