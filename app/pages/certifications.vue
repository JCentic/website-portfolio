<template>
  <section class="about is-page">
    <div class="about-column">
      <div class="about-block">

        <div class="about-sticky">
          <NuxtLink to="/" class="about-back">← Home</NuxtLink>
          <h1 class="about-heading">
            <span class="about-title hover-flicker" data-text="Certifications">Certifications</span>
          </h1>
        </div>

        <p v-if="!certifications.length" class="about-text">
          I'm still adding my certifications here.
        </p>

        <template v-else>
          <ul class="badge-grid">
            <li v-for="(item, index) in certifications" :key="item.name" class="badge-slot" :style="{ '--delay': `${index * 90}ms` }">
              <component
                :is="item.verifyUrl ? 'a' : 'div'"
                :href="item.verifyUrl"
                :target="item.verifyUrl ? '_blank' : undefined"
                :rel="item.verifyUrl ? 'noopener noreferrer' : undefined"
                class="badge-card"
              >
                <span v-for="corner in 4" :key="corner" class="badge-corner" aria-hidden="true"></span>
                <img v-if="item.image" :src="item.image" alt="" width="176" height="176" class="badge-image" />
                <span class="badge-name">{{ item.name }}</span>
                <span class="badge-meta">{{ item.issuer }} · {{ item.date }}</span>
                <span v-if="item.verifyUrl" class="badge-verify">Verify ↗</span>
              </component>
            </li>
          </ul>
        </template>

      </div>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/about.css"></style>
<style scoped src="../assets/css/components/certifications.css"></style>
<script setup lang="ts">
import { certifications } from '~/data/certifications'

useHead({ title: 'Certifications' })
</script>
