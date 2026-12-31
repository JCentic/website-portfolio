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
          interactive dashboards, and basic management systems.
        </p>
        <p class="about-text">
          Outside of web development, I build game projects with the Godot Engine, set up
          and manage databases, and help plan how systems are structured. I also focus on
          finding and fixing code bugs, writing clear documentation, and troubleshooting
          IT issues to make sure everything works correctly.
        </p>

        <dl class="about-facts">
          <div v-for="fact in facts" :key="fact.label" class="about-row">
            <dt class="about-label">{{ fact.label }}</dt>
            <dd class="about-value">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="about-block">
        <h2 class="about-heading">
          <span class="about-number" aria-hidden="true">02</span>
          <span class="about-title hover-flicker" data-text="Tech stack">Tech stack</span>
        </h2>

        <dl>
          <div v-for="group in stack" :key="group.label" class="about-row">
            <dt class="about-label">{{ group.label }}</dt>
            <dd class="about-value">{{ group.items.join(', ') }}</dd>
          </div>
        </dl>

        <h3 class="about-subheading">Active quests: what I'm learning</h3>
        <ul class="quest-grid">
          <li v-for="quest in quests" :key="quest.title" class="quest-card">
            <p class="quest-label">{{ quest.label }}</p>
            <h4 class="quest-title">{{ quest.title }}</h4>
            <p class="quest-desc">{{ quest.description }}</p>
          </li>
        </ul>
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

const stack = [
  { label: 'Frontend', items: ['HTML / CSS', 'JavaScript', 'Vue.js', 'Nuxt'] },
  { label: 'Backend and database', items: ['Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'SQLite'] },
  { label: 'Tools and platforms', items: ['Git / GitHub', 'Vercel', 'Neon', 'Render', 'VS Code'] }
]

const quests = [
  {
    label: 'Main quest',
    title: 'CyberMorph (Capstone)',
    description: 'Build an AI-based cybersecurity mobile simulation game with cloud integration using Vue.js, FastAPI, SQLAlchemy, PostgreSQL, and Godot.'
  },
  {
    label: 'Side quest',
    title: 'ORMs & Databases',
    description: 'Integrate SQL data structures using SQLAlchemy (Python) and Sequelize (Node.js).'
  },
  {
    label: 'Side quest',
    title: 'Design Patterns',
    description: 'Implement patterns like MVC, Singleton, and Factory across frontend/backend stacks.'
  },
  {
    label: 'Learning journey',
    title: 'Agentic Engineering',
    description: 'Master agentic workflows, intent-first prompt schemas, and structured context isolation.'
  }
]
</script>
