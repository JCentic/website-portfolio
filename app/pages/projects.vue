<template>
  <section class="projects is-page">
    <div class="projects-column">

      <div class="projects-sticky">
        <NuxtLink to="/" class="projects-back">← Home</NuxtLink>
        <h1 class="projects-heading">
          <span class="projects-title hover-flicker" data-text="Projects">Projects</span>
        </h1>

        <div class="projects-tabs" role="group" aria-label="Project type">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="projects-tab"
            :class="{ 'is-active': activeTab === tab.id }"
            :aria-pressed="activeTab === tab.id"
            @click="activeTab = tab.id"
          >
            {{ tab.label }} ({{ countOf(tab.id) }})
          </button>
        </div>
      </div>

      <ul class="projects-list">
        <ProjectCard
          v-for="(project, index) in shown"
          :key="project.id"
          :project="project"
          :hint="showHint && index === 0"
          @open="card => detail?.open(project, card)"
          :style="{ '--delay': `${Math.min(index, 3) * 90}ms` }"
        />
      </ul>

      <ProjectDialog ref="detail" />

    </div>
  </section>
</template>

<style scoped src="../assets/css/components/projects.css"></style>
<script setup lang="ts">
import ProjectDialog from '~/components/ProjectDialog.vue'
import { projects, type Project } from '~/data/projects'

useHead({ title: 'Projects' })

const detail = ref<InstanceType<typeof ProjectDialog> | null>(null)

const tabs: { id: Project['category']; label: string }[] = [
  { id: 'programming', label: 'Programming' },
  { id: 'academic', label: 'Academic' }
]

const activeTab = ref<Project['category']>('programming')
const shown = computed(() => projects.filter(p => p.category === activeTab.value))
const countOf = (category: Project['category']) => projects.filter(p => p.category === category).length

// A tip shortly after the page opens. Any click or Escape ends it.
const showHint = ref(false)
let hintTimer: ReturnType<typeof setTimeout> | undefined

const endHint = () => {
  showHint.value = false
  clearTimeout(hintTimer)
  window.removeEventListener('click', endHint)
  window.removeEventListener('keydown', onKeyDown)
}

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') endHint()
}

onMounted(() => {
  window.addEventListener('click', endHint)
  window.addEventListener('keydown', onKeyDown)
  hintTimer = setTimeout(() => { showHint.value = true }, 1200)
})

onUnmounted(endHint)
</script>
