<template>
  <section id="about" class="about">
    <div class="about-column">

      <div class="about-block">
        <h2 class="about-heading">
          <span class="about-number" aria-hidden="true">01</span>
          <span class="about-title hover-flicker" data-text="About me">About me</span>
        </h2>

        <p class="about-text">
          I am a BSIT student and freelance junior developer focused on building clean,
          responsive, and functional websites, web apps, and software solutions for both
          mobile and desktop platforms. I mainly work with FastAPI, PostgreSQL, MySQL,
          Vue.js, Nuxt, HTML, CSS, JavaScript, and Git to create responsive interfaces,
          interactive dashboards, and management systems.
        </p>
        <p class="about-text">
          I also set up and manage databases, help plan how systems are structured, find
          and fix code bugs, write documentation, and troubleshoot IT issues to make
          sure everything works correctly. As a hobby, I build game projects with the
          Godot Engine.
        </p>

        <dl class="about-facts">
          <div v-for="fact in facts" :key="fact.label" class="about-row">
            <dt class="about-label">{{ fact.label }}</dt>
            <dd class="about-value">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>

    </div>
  </section>
</template>

<style scoped src="../assets/css/components/about.css"></style>
<script setup lang="ts">
const facts = [
  { label: 'Location', value: 'Davao del Norte, Philippines' },
  { label: 'Education', value: 'BSIT, DNSC (4th year)' },
  { label: 'Open to', value: 'Freelance work and internships' }
]
</script>
