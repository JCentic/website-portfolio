<template>
  <li class="project-card" :class="{ 'is-detailed': detailed }">
    <img
      v-if="project.imageUrl"
      :src="project.imageUrl"
      :alt="project.title"
      class="project-image"
      loading="lazy"
    />
    <div v-else class="project-image project-placeholder">Image coming soon</div>
    <div class="project-body">
      <p v-if="detailed" class="project-year">{{ year }}</p>
      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-desc">{{ project.description }}</p>
      <ul v-if="detailed" class="project-tags" aria-label="Built with">
        <li v-for="tag in stack" :key="tag" class="project-tag">{{ tag }}</li>
      </ul>

      <div v-if="project.githubUrl || project.demoUrl" class="project-links">
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="project-link"
        >
          Repository ↗
        </a>
        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="project-link"
        >
          Live demo ↗
        </a>
      </div>
    </div>
  </li>
</template>

<style scoped src="../assets/css/components/projects.css"></style>
<script setup lang="ts">
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project; detailed?: boolean }>()

// The first tag of every project is its year level
const year = computed(() => props.project.tags[0])
const stack = computed(() => [...new Set(props.project.tags.slice(1))])
</script>
