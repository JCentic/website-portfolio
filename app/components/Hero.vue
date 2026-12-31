<template>
  <section id="home" class="intro">
    <div class="intro-column">
      <div class="intro-head">
        <!-- A blurred copy sits behind the sharp one, so the edges soften before they fade out -->
        <div class="intro-photo">
          <img src="/images/avatar.png" alt="" aria-hidden="true" width="176" height="176" class="intro-photo-soft" />
          <img src="/images/avatar.png" alt="Joseph Claire L. Paquinol" width="176" height="176" class="intro-photo-sharp" />
        </div>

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
        I build the backends of web and mobile applications. I'm a 4th year BSIT student at DNSC in
        Davao del Norte, open to freelance work and internships.
      </p>

      <ul class="intro-links">
        <li v-for="link in links" :key="link.title" class="intro-item">
          <a
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="intro-link"
          >
            <svg class="intro-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" :d="link.icon" />
            </svg>
            <span class="intro-link-text">
              <span class="intro-link-title">{{ link.title }}</span>
              <span class="intro-link-detail">{{ link.detail }}</span>
            </span>
            <span class="intro-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/hero.css"></style>
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const links = [
  { title: 'Email me', detail: 'jpaquinol44@gmail.com', href: 'mailto:jpaquinol44@gmail.com', external: false, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { title: 'GitHub', detail: 'github.com/JCentic', href: 'https://github.com/JCentic', external: true, icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' }
]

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
