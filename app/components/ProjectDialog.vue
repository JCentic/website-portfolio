<template>
  <!-- The browser's own dialog keeps focus inside and returns it to the card on close -->
  <dialog
    ref="dialog"
    class="detail"
    aria-labelledby="detail-title"
    @click.self="close"
    @cancel.prevent="close"
    @close="finish"
  >
    <div v-if="project" class="detail-panel">
      <button type="button" class="detail-close" aria-label="Close" @click="close">✕</button>

      <img v-if="project.imageUrl" :src="project.imageUrl" :alt="project.title" class="detail-image" />
      <div v-else class="detail-image detail-placeholder">Image coming soon</div>

      <div class="detail-body">
        <p class="detail-year">{{ project.tags[0] }}</p>
        <h2 id="detail-title" class="detail-title">{{ project.title }}</h2>
        <p class="detail-desc">{{ project.description }}</p>
        <ul class="detail-tags" aria-label="Built with">
          <li v-for="tag in [...new Set(project.tags.slice(1))]" :key="tag" class="detail-tag">{{ tag }}</li>
        </ul>

        <div v-if="project.githubUrl || project.demoUrl" class="detail-links">
          <a v-if="project.demoUrl" :href="project.demoUrl" target="_blank" rel="noopener noreferrer" class="detail-link is-primary">Live demo ↗</a>
          <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noopener noreferrer" class="detail-link">Repository ↗</a>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped src="../assets/css/components/project-dialog.css"></style>
<script setup lang="ts">
import type { Project } from '~/data/projects'

const project = ref<Project | null>(null)
const dialog = ref<HTMLDialogElement | null>(null)

let card: HTMLElement | null = null
let closing = false

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Where the dialog has to be moved and shrunk to, so that it covers the card
const fromCard = () => {
  const to = dialog.value!.getBoundingClientRect()
  const from = card!.getBoundingClientRect()
  return {
    transformOrigin: 'top left',
    transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
    opacity: 0.2
  }
}

const open = async (next: Project, origin: HTMLElement) => {
  project.value = next
  card = origin
  closing = false
  await nextTick()

  const el = dialog.value!
  el.showModal()
  el.scrollTop = 0
  document.documentElement.style.overflow = 'hidden'

  if (still()) return
  el.animate(
    [fromCard(), { transformOrigin: 'top left', transform: 'none', opacity: 1 }],
    { duration: 420, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
  )
}

// Shrinks back into the card, then closes
const close = async () => {
  const el = dialog.value!
  if (closing || !el.open) return
  closing = true

  if (!still() && card) {
    const animation = el.animate(
      [{ transformOrigin: 'top left', transform: 'none', opacity: 1 }, fromCard()],
      { duration: 260, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'forwards' }
    )
    await animation.finished
    el.close()
    animation.cancel()
    return
  }
  el.close()
}

const finish = () => {
  document.documentElement.style.overflow = ''
}

onUnmounted(finish)

defineExpose({ open })
</script>
