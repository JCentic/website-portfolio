<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from '~/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
const route = useRoute()
const active = computed(() => {
  if (route.path.startsWith('/projects')) return 'projects'
  if (route.path.startsWith('/stack')) return 'stack'
  if (route.path.startsWith('/contact')) return 'contact'
  if (route.path.startsWith('/certifications')) return 'certifications'
  return 'home'
})

const links = [
  { id: 'home', label: 'Home', to: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'projects', label: 'Projects', to: '/projects', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
  { id: 'stack', label: 'Stack', to: '/stack', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
  { id: 'contact', label: 'Contact', to: '/contact', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { id: 'certifications', label: 'Certifications', to: '/certifications', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
]

// The sidebar draws a divider between these groups
const groups = [links.slice(0, 4), links.slice(4)]

const themes = [
  { dark: false, label: 'Light mode', icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z' },
  { dark: true, label: 'Dark mode', icon: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z' }
]

const setTheme = (dark: boolean) => {
  if (dark !== isDark.value) toggleTheme()
}
</script>

<template>
  <div>
    <!-- Mobile Bottom Navigation Bar -->
    <div class="nav-mobile-bottom">
      <NuxtLink
        v-for="link in links"
        :key="link.id"
        :to="link.to"
        class="nav-mobile-link"
        :class="{ 'is-active': active === link.id }"
        :aria-label="link.label"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" :d="link.icon" />
        </svg>
      </NuxtLink>

      <div class="nav-mobile-divider"></div>

      <!-- Theme Toggle Link -->
      <button 
        @click="toggleTheme" 
        type="button"
        class="nav-mobile-theme-btn"
        aria-label="Toggle theme"
      >
        <svg v-if="isDark" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
        <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </button>
    </div>

    <!-- Desktop sidebar, beside the content column -->
    <aside class="side">
      <NuxtLink to="/" class="side-name hover-flicker" data-text="JCentic">JCentic</NuxtLink>

      <nav aria-label="Sections">
        <div v-for="(group, index) in groups" :key="index" class="side-menu">
          <NuxtLink
            v-for="link in group"
            :key="link.id"
            :to="link.to"
            class="side-link"
            :class="{ 'is-active': active === link.id }"
          >
            <svg class="side-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" :d="link.icon" />
            </svg>
            {{ link.label }}
          </NuxtLink>
        </div>
      </nav>

      <div class="side-theme" role="group" aria-label="Theme">
        <button
          v-for="theme in themes"
          :key="theme.label"
          type="button"
          class="side-theme-btn"
          :class="{ 'is-active': isDark === theme.dark }"
          :aria-label="theme.label"
          :aria-pressed="isDark === theme.dark"
          :title="theme.label"
          @click="setTheme(theme.dark)"
        >
          <svg class="side-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" :d="theme.icon" />
          </svg>
        </button>
      </div>

      <div class="side-contact">
        <p>For work and collabs, reach me at</p>
        <a href="mailto:jpaquinol44@gmail.com" class="side-email">jpaquinol44@gmail.com</a>
      </div>
    </aside>
  </div>
</template>

<style scoped src="../assets/css/components/navbar.css"></style>
