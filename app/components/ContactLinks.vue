<template>
  <section class="contact-links">
    <div class="contact-links-column">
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

<style scoped src="../assets/css/components/contact-links.css"></style>
<script setup lang="ts">
const links = [
  { title: 'Email me', detail: 'jpaquinol44@gmail.com', href: 'mailto:jpaquinol44@gmail.com', external: false, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { title: 'GitHub', detail: 'github.com/JCentic', href: 'https://github.com/JCentic', external: true, icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
  { title: 'Facebook', detail: 'jc.paquinol', href: 'https://www.facebook.com/jc.paquinol', external: true, icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' }
]
</script>
