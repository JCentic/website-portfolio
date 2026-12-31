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
            <span aria-hidden="true" class="intro-role-value">{{ currentRole }}</span>
            <span class="sr-only">Web Developer and Game Developer</span>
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
        I build modern web applications. I'm a 3rd year BSIT student at DNSC in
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

const roles = ['Web Developer', 'Game Developer'] as const
const currentRole = ref<string>(roles[0])
// null until the browser has checked the time, so the server never guesses
const isOnline = ref<boolean | null>(null)

const chars = '!<>-_\\/[]{}=+*^?#'
let roleIndex = 0
let frameId = 0
let roleTimer: ReturnType<typeof setInterval> | undefined
let statusTimer: ReturnType<typeof setInterval> | undefined

// Reveals the next role one letter at a time, with random characters ahead of it
const scrambleTo = (target: string) => {
  let frame = 0
  cancelAnimationFrame(frameId)

  const update = () => {
    const done = Math.floor(frame / 2)
    const noise = Array.from(
      { length: Math.max(target.length - done, 0) },
      () => chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('')

    currentRole.value = target.slice(0, done) + noise

    if (done < target.length) {
      frame++
      frameId = requestAnimationFrame(update)
    }
  }

  update()
}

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

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  roleTimer = setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length
    scrambleTo(roles[roleIndex] ?? roles[0])
  }, 4000)
})

onUnmounted(() => {
  clearInterval(roleTimer)
  clearInterval(statusTimer)
  cancelAnimationFrame(frameId)
})
</script>
