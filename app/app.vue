<script setup lang="ts">
import Navbar from '~/components/Navbar.vue'

useHead({
  titleTemplate: title => title ? `${title} · Joseph Claire L. Paquinol` : 'Joseph Claire L. Paquinol · Software Developer'
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-300 relative overflow-x-clip">
    <Navbar />

    <!-- Each page fades in when it appears, see main.css -->
    <div class="site-content">
      <NuxtPage />
    </div>
  </div>
</template>
