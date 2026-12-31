<template>
  <section id="contact" class="contact">
    <div class="contact-column">

      <div class="contact-sticky">
        <NuxtLink to="/" class="contact-back">← Home</NuxtLink>
        <h1 class="contact-heading">
          <span class="contact-title hover-flicker" data-text="Get in touch">Get in touch</span>
        </h1>
      </div>

      <p class="contact-intro">
        Have a project proposal, a job opening, or want to collaborate? Send a message here, or email
        <a href="mailto:jpaquinol44@gmail.com" class="contact-link">jpaquinol44@gmail.com</a>.
      </p>

      <p class="contact-clock">
        <span class="contact-dot" :class="{ 'is-online': localTime && isActive }"></span>
        <span>Manila time <span class="contact-time">{{ localTime || '--:--' }}</span></span>
        <span v-if="localTime">· {{ isActive ? 'Online now' : 'Offline now' }}</span>
      </p>

      <form v-if="status === 'idle' || status === 'submitting'" novalidate @submit.prevent="handleSubmit">
        <div class="form-row">
          <div class="form-group">
            <label for="name" class="form-label">Your name</label>
            <input
              id="name"
              type="text"
              v-model="form.name"
              @blur="touchField('name')"
              @input="touched.name && touchField('name')"
              class="form-input"
              :class="{ 'form-input-error': touched.name && errors.name }"
              :aria-invalid="touched.name && !!errors.name"
              aria-describedby="name-error"
              placeholder="e.g. Jane Doe"
              :disabled="status === 'submitting'"
            />
            <span v-if="touched.name && errors.name" id="name-error" class="error-text">
              {{ errors.name }}
            </span>
          </div>
          <div class="form-group">
            <label for="email" class="form-label">Email address</label>
            <input
              id="email"
              type="email"
              v-model="form.email"
              @blur="touchField('email')"
              @input="touched.email && touchField('email')"
              class="form-input"
              :class="{ 'form-input-error': touched.email && errors.email }"
              :aria-invalid="touched.email && !!errors.email"
              aria-describedby="email-error"
              placeholder="e.g. jane@example.com"
              :disabled="status === 'submitting'"
            />
            <span v-if="touched.email && errors.email" id="email-error" class="error-text">
              {{ errors.email }}
            </span>
          </div>
        </div>
          <div class="form-group">
            <label for="subject" class="form-label">Subject</label>
            <input
              id="subject"
              type="text"
              v-model="form.subject"
              @blur="touchField('subject')"
              @input="touched.subject && touchField('subject')"
              class="form-input"
              :class="{ 'form-input-error': touched.subject && errors.subject }"
              :aria-invalid="touched.subject && !!errors.subject"
              aria-describedby="subject-error"
              placeholder="e.g. Project proposal"
              :disabled="status === 'submitting'"
            />
            <span v-if="touched.subject && errors.subject" id="subject-error" class="error-text">
              {{ errors.subject }}
            </span>
          </div>
          <div class="form-group">
            <label for="message" class="form-label">Message</label>
            <textarea
              id="message"
              rows="5"
              v-model="form.message"
              @blur="touchField('message')"
              @input="touched.message && touchField('message')"
              class="form-input"
              :class="{ 'form-input-error': touched.message && errors.message }"
              :aria-invalid="touched.message && !!errors.message"
              aria-describedby="message-error"
              placeholder="Describe your project, timeline, or open role"
              :disabled="status === 'submitting'"
            ></textarea>
            <span v-if="touched.message && errors.message" id="message-error" class="error-text">
              {{ errors.message }}
            </span>
          </div>

        <button
          id="contact-submit-btn"
          type="submit"
          class="contact-btn is-primary"
          :disabled="status === 'submitting' || (Object.values(touched).some(v => v) && !isFormValid)"
        >
          {{ status === 'submitting' ? 'Sending message…' : 'Send message' }}
        </button>
      </form>

      <div v-else-if="status === 'success'" class="feedback" role="status">
        <h3 class="feedback-title">Message sent</h3>
        <p class="feedback-desc">Thank you for reaching out. I'll get back to you within 24 hours.</p>
        <button type="button" class="contact-btn" @click="handleRetry">Send another message</button>
      </div>

      <div v-else class="feedback" role="alert">
        <h3 class="feedback-title">Message not sent</h3>
        <p class="feedback-desc">{{ errorMessage }}</p>
        <button type="button" class="contact-btn" @click="handleRetry">Try again</button>
      </div>

      <footer class="contact-footer">
        <span>&copy; {{ new Date().getFullYear() }} Joseph Claire L. Paquinol</span>
        <a href="https://github.com/JCentic" target="_blank" rel="noopener noreferrer" class="contact-link">
          GitHub ↗
        </a>
      </footer>

    </div>
  </section>
</template>

<style scoped src="../assets/css/components/contact.css"></style>
<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'

// Form state interfaces
interface FormFields {
  name: string
  email: string
  subject: string
  message: string
}

interface TouchedFields {
  name: boolean
  email: boolean
  subject: boolean
  message: boolean
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

// Reactive state
const form = reactive<FormFields>({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const touched = reactive<TouchedFields>({
  name: false,
  email: false,
  subject: false,
  message: false
})

const status = ref<SubmissionStatus>('idle')
const errorMessage = ref<string>('')

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Validation computed properties
const errors = computed(() => {
  return {
    name: form.name.trim().length < 2 ? 'Name must be at least 2 characters.' : '',
    email: !emailRegex.test(form.email) ? 'Please enter a valid email address.' : '',
    subject: form.subject.trim().length < 3 ? 'Subject must be at least 3 characters.' : '',
    message: form.message.trim().length < 10 ? 'Message must be at least 10 characters.' : ''
  }
})

// Check if form is completely valid
const isFormValid = computed(() => {
  return !errors.value.name && !errors.value.email && !errors.value.subject && !errors.value.message
})

// Touch helper
const touchField = (field: keyof TouchedFields) => {
  touched[field] = true
}

// Handle form submission
const handleSubmit = async () => {
  // Mark all fields as touched to trigger validation messages
  touched.name = true
  touched.email = true
  touched.subject = true
  touched.message = true

  // Prevent submission if invalid
  if (!isFormValid.value) return

  status.value = 'submitting'
  errorMessage.value = ''

  try {
    const response = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message
      }
    })

    status.value = 'success'
    resetFormValues()
  } catch (err: any) {
    status.value = 'error'
    errorMessage.value = err.data?.data?.message || 'Something went wrong. Please try again.'
  }
}

// Reset values after success or on retry
const resetFormValues = () => {
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  
  // Reset touched flags
  touched.name = false
  touched.email = false
  touched.subject = false
  touched.message = false
}

const handleRetry = () => {
  status.value = 'idle'
}

// Clock / Timezone availability state
const localTime = ref('')
let timer: any = null

const updateTime = () => {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Manila',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }
  localTime.value = new Intl.DateTimeFormat([], options).format(new Date())
}

const isActive = computed(() => {
  try {
    const manilaTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' })
    const manilaHour = new Date(manilaTime).getHours()
    // Available between 6:00 PM (18) and 10:00 PM (22)
    return manilaHour >= 18 && manilaHour < 22
  } catch (_) {
    // Fallback if formatting fails: check local system hour
    const hour = new Date().getHours()
    return hour >= 18 && hour < 22
  }
})

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>
