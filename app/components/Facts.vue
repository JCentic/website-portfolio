<template>
  <section class="about is-end">
    <div class="about-column">
      <dl class="about-facts">
        <div v-for="fact in facts" :key="fact.label" class="about-row">
          <dt class="about-label">{{ fact.label }}</dt>
          <dd class="about-value">{{ fact.value }}</dd>
        </div>
      </dl>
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
</script>
