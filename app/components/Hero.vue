<template>
  <section id="home" class="intro">
    <div class="intro-column">
      <div class="intro-head">
        <img
          src="/images/avatar.png"
          alt="Joseph Claire L. Paquinol"
          width="144"
          height="144"
          class="intro-photo"
        />

        <div>
          <h1 class="hero-title intro-name">
            <span class="hover-flicker" data-text="Joseph Claire">Joseph Claire</span>
            {{ ' ' }}
            <span class="hover-flicker" data-text="L. Paquinol">L. Paquinol</span>
          </h1>
          <p class="intro-role">
            JCentic ·
            <span class="intro-role-value">Software Developer</span>
          </p>
          <p class="intro-status">
            <span class="intro-dot" :class="{ 'is-online': isOnline }"></span>
            <span v-if="isOnline === null">Online 6–10 PM, Manila time</span>
            <span v-else-if="isOnline">Online now (6–10 PM, Manila time)</span>
            <span v-else>Offline now, online 6–10 PM Manila time</span>
          </p>
        </div>
      </div>

      <p class="intro-line">
        I build modern web applications. I'm a 4th year BSIT student at DNSC in
        Davao del Norte, open to freelance work and internships.
      </p>

      <div class="intro-links">
        <a href="mailto:jpaquinol44@gmail.com" class="intro-btn is-primary">Email me</a>
        <a href="https://github.com/JCentic" target="_blank" rel="noopener noreferrer" class="intro-btn">
          GitHub ↗
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/hero.css"></style>
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// null until the browser has checked the time, so the server never guesses
const isOnline = ref<boolean | null>(null)

let statusTimer: ReturnType<typeof setInterval> | undefined

const checkStatus = () => {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      hour: 'numeric',
      hourCycle: 'h23'
    }).format(new Date())
  )
  isOnline.value = hour >= 18 && hour < 22
}

onMounted(() => {
  checkStatus()
  statusTimer = setInterval(checkStatus, 60000)
})

onUnmounted(() => {
  clearInterval(statusTimer)
})
</script>
