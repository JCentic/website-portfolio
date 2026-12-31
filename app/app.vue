<script setup lang="ts">
import Navbar from '~/components/Navbar.vue'
import BackgroundFx from '~/components/BackgroundFx.vue'
import SiteTour from '~/components/SiteTour.vue'

useHead({
  titleTemplate: title => title ? `${title} · Joseph Claire L. Paquinol` : 'Joseph Claire L. Paquinol · Software Developer'
})

// The opening animation plays only for the page the visitor opens first
const isIntro = ref(true)
const route = useRoute()
watch(() => route.path, () => { isIntro.value = false })

const introReady = ref(false)
onMounted(() => {
  playIntro()
  introReady.value = true
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-300 relative isolate overflow-x-clip" :class="{ 'is-intro': isIntro, 'intro-ready': introReady }">
    <BackgroundFx />
    <Navbar />
    <SiteTour />

    <!-- Each page fades in when it appears, see main.css -->
    <div class="site-content">
      <NuxtPage />
    </div>
  </div>
</template>
