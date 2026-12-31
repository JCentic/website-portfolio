<template>
  <section class="about is-page">
    <div class="about-column">
      <div class="about-block">

        <NuxtLink to="/" class="about-back">← Home</NuxtLink>
        <h1 class="about-heading">
          <span class="about-title hover-flicker" data-text="Certifications">Certifications</span>
        </h1>

        <p v-if="!certifications.length" class="about-text">
          I'm still adding my certifications here.
        </p>

        <dl v-else>
          <div v-for="item in certifications" :key="item.name" class="about-row">
            <dt class="about-label">{{ item.date }}</dt>
            <dd class="about-value">
              {{ item.name }}, {{ item.issuer }}
              <a v-if="item.verifyUrl" :href="item.verifyUrl" target="_blank" rel="noopener noreferrer" class="about-more">
                Verify ↗
              </a>
            </dd>
          </div>
        </dl>

      </div>
    </div>
  </section>
</template>

<style scoped src="../assets/css/components/about.css"></style>
<script setup lang="ts">
import { certifications } from '~/data/certifications'

useHead({ title: 'Certifications' })
</script>
