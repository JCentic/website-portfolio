<template>
  <section class="about is-page">
    <div class="about-column">
      <div class="about-block">

        <div class="about-sticky">
          <NuxtLink to="/" class="about-back">← Home</NuxtLink>
          <h1 class="about-heading">
            <span class="about-title hover-flicker" data-text="Tech stack">Tech stack</span>
          </h1>
        </div>

        <h2 class="stack-title">What I build with</h2>

        <!-- Drawn as the layers of a system, with data running down the line that joins them -->
        <div class="rail">
          <span class="rail-line" aria-hidden="true"></span>
          <span class="rail-run" aria-hidden="true"><span class="rail-block"></span></span>
          <ol>
            <li v-for="(group, layer) in stack" :key="group.label" class="rail-layer">
              <span class="rail-node" aria-hidden="true"></span>
              <h3 class="rail-label">{{ group.label }}</h3>
              <ul class="chips">
                <li
                  v-for="(item, index) in group.items"
                  :key="item"
                  class="chip"
                  :style="{ animationDelay: `${layer * 180 + index * 60}ms` }"
                >
                  {{ item }}
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <h2 class="stack-title">What I'm learning</h2>
        <ul class="quest-grid">
          <li
            v-for="quest in quests"
            :key="quest.title"
            class="quest-card"
            :class="{ 'is-main': quest.label === 'Capstone' }"
          >
            <span v-if="quest.label === 'Capstone'" class="quest-march" aria-hidden="true"></span>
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
<style scoped src="../assets/css/components/stack-page.css"></style>
<script setup lang="ts">
import { stack, quests } from '~/data/stack'

useHead({ title: 'Tech stack' })
</script>
