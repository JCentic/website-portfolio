<template>
  <section class="about is-page">
    <div class="about-column">
      <div class="about-block">

        <NuxtLink to="/" class="about-back">← Home</NuxtLink>
        <h1 class="about-heading">
          <span class="about-title hover-flicker" data-text="Tech stack">Tech stack</span>
        </h1>

        <dl>
          <div v-for="group in stack" :key="group.label" class="about-row">
            <dt class="about-label">{{ group.label }}</dt>
            <dd class="about-value">{{ group.items.join(', ') }}</dd>
          </div>
        </dl>

        <h2 class="about-subheading">Active quests: what I'm learning</h2>
        <ul class="quest-grid">
          <li v-for="quest in quests" :key="quest.title" class="quest-card">
            <p class="quest-label">{{ quest.label }}</p>
            <h3 class="quest-title">{{ quest.title }}</h3>
            <p class="quest-desc">{{ quest.description }}</p>
          </li>
        </ul>

      </div>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/about.css"></style>
<script setup lang="ts">
import { stack, quests } from '~/data/stack'

useHead({ title: 'Tech stack' })
</script>
