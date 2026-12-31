<template>
  <section id="stack" class="about">
    <div class="about-column">
      <div class="about-block">

        <h2 class="about-heading">
        <span class="about-number" aria-hidden="true">03</span>
        <span class="about-title hover-flicker" data-text="Tech stack">Tech stack</span>
      </h2>

        <dl>
          <div v-for="group in stack" :key="group.label" class="about-row">
            <dt class="about-label">{{ group.label }}</dt>
            <dd class="about-value">{{ group.items.join(', ') }}</dd>
          </div>
        </dl>

        <NuxtLink to="/stack" class="about-more">See what I'm learning →</NuxtLink>

      </div>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/about.css"></style>
<script setup lang="ts">
import { stack } from '~/data/stack'
</script>
