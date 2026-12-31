<template>
  <li class="showcase">
    <button type="button" class="showcase-card" aria-haspopup="dialog" @click="open">
      <img v-if="project.imageUrl" :src="project.imageUrl" alt="" class="showcase-image" loading="lazy" />
      <span v-else class="showcase-image showcase-placeholder">Image coming soon</span>
      <span class="showcase-title">{{ project.title }}</span>
    </button>

    <!-- A first-visit tip, drawn on the card itself so it moves with the page -->
    <Transition name="hint">
      <div v-if="hint">
        <div class="hint-spot" aria-hidden="true"></div>
        <div class="hint-note" role="status">
          <p class="hint-text">Tap a card to see the project's full details.</p>
          <button type="button" class="hint-close">Got it</button>
        </div>
      </div>
    </Transition>
  </li>
</template>

<style scoped src="../assets/css/components/project-card.css"></style>
<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project; hint?: boolean }>()

// The card itself is sent along, so the details can grow out of it
const emit = defineEmits<{ open: [card: HTMLElement] }>()
const open = (event: MouseEvent) => emit('open', event.currentTarget as HTMLElement)
</script>
