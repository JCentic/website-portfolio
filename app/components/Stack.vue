<template>
  <section id="stack" class="about">
    <div class="about-column">
      <div class="about-block">

        <div class="stack-header">
          <h2 class="about-heading">
            <span class="about-number" aria-hidden="true">02</span>
            <span class="about-title hover-flicker" data-text="Tech stack">Tech stack</span>
          </h2>
          <NuxtLink to="/stack" class="about-more">View my stack →</NuxtLink>
        </div>

        <!-- An invitation to the Stack page. Clickable too, but keyboard users get the button above -->
        <NuxtLink to="/stack" class="teaser" tabindex="-1">
          <span class="teaser-rows" aria-hidden="true">
            <span v-for="row in rows" :key="row.id" class="teaser-row" :class="`is-${row.id}`">
              <span class="teaser-track">
                <!-- Two identical halves, so the loop has no visible seam -->
                <span v-for="half in 2" :key="half" class="teaser-half">
                  <span v-for="word in row.words" :key="word" class="teaser-word">{{ word }}</span>
                </span>
              </span>
            </span>
          </span>

        </NuxtLink>

      </div>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/about.css"></style>
<style scoped src="../assets/css/components/stack.css"></style>
<script setup lang="ts">
import { stack, quests } from '~/data/stack'

// Solid words are what I use, outlined words are what I'm learning
const rows = [
  { id: 'using', words: stack.flatMap(group => group.items) },
  { id: 'learning', words: quests.filter(quest => quest.label !== 'Capstone').map(quest => quest.title) }
]
</script>
