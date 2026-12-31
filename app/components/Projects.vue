<template>
  <section id="projects" class="projects">
    <div class="projects-column">

      <div class="projects-header">
        <h2 class="projects-heading">
          <span class="projects-number" aria-hidden="true">02</span>
          <span class="projects-title hover-flicker" data-text="Projects">Projects</span>
        </h2>
        <NuxtLink to="/projects" class="projects-more">All Projects →</NuxtLink>
      </div>

      <ul class="projects-grid">
        <ProjectCard v-for="project in featured" :key="project.id" :project="project" />
      </ul>

    </div>
  </section>
</template>

<style scoped src="../assets/css/components/projects.css"></style>
<script setup lang="ts">
import { projects } from '~/data/projects'

// Shown first, in this order
const featuredIds = [1, 6, 2, 3]
const featured = featuredIds.flatMap(id => projects.filter(p => p.id === id))
</script>
