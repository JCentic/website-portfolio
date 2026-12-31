<template>
  <div>
    <canvas ref="canvas" class="fx-canvas" aria-hidden="true"></canvas>
    <button
      type="button"
      class="fx-toggle"
      :aria-label="paused ? 'Play background' : 'Pause background'"
      :title="paused ? 'Play background' : 'Pause background'"
      @click="toggle"
    >
      <svg class="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path :d="paused ? 'M4 2l10 6-10 6z' : 'M3 2h3v12H3zM10 2h3v12h-3z'" />
      </svg>
    </button>
  </div>
</template>

<style scoped src="../assets/css/components/background-fx.css"></style>
<script setup lang="ts">
// Faint pixel background: slow waves, a few drifting data streaks and a soft ripple on click.
const CELL = 28          // grid spacing in px
const PACKETS = 14       // streaks on screen
const TRAIL = 10         // blocks behind each streak
const SPEED = 70         // px per second
const BEHIND_TEXT = 0.35 // how strong it stays behind text (1 = full)

type Packet = { x: number; y: number; dx: number; dy: number; trail: [number, number][]; travelled: number }

const canvas = ref<HTMLCanvasElement | null>(null)
const paused = ref(false)

let frame = 0
let cleanup = () => {}
let play = () => {}

const toggle = () => {
  paused.value = !paused.value
  localStorage.setItem('background', paused.value ? 'off' : 'on')
  if (!paused.value) play()
}

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return

  // Starts still for visitors who ask for reduced motion, or who paused it before
  paused.value = localStorage.getItem('background') === 'off'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let width = 0
  let height = 0
  let time = 0
  let last = 0
  let textAreas: DOMRect[] = []
  let areasAge = 1
  const mouse = { x: -9999, y: -9999 }
  let ripples: { x: number; y: number; start: number }[] = []
  let packets: Packet[] = []

  const snap = (v: number) => Math.round(v / CELL) * CELL

  const spawn = (): Packet => {
    const x = snap(Math.random() * width)
    const y = snap(Math.random() * height)
    const along = Math.random() < 0.6
    const way = Math.random() < 0.5 ? -1 : 1
    return { x, y, dx: along ? way : 0, dy: along ? 0 : way, trail: [], travelled: 0 }
  }

  const resize = () => {
    width = el.width = window.innerWidth
    height = el.height = window.innerHeight
    packets = Array.from({ length: width < 640 ? PACKETS / 2 : PACKETS }, () => spawn())
    areasAge = 1
    if (paused.value) draw(0)
  }

  // Dim the drawing wherever there is text, so it stays readable
  const strength = (x: number, y: number) =>
    textAreas.some(a => x > a.left - 24 && x < a.right + 24 && y > a.top - 24 && y < a.bottom + 24) ? BEHIND_TEXT : 1

  const draw = (step: number) => {
    time += step
    areasAge += step
    if (areasAge > 0.2) {
      areasAge = 0
      textAreas = [...document.querySelectorAll('.intro-column, .about-column, .projects-column, .contact-column, .contact-links-column, .side')]
        .map(a => a.getBoundingClientRect())
    }

    const rgb = document.documentElement.classList.contains('dark') ? '244,244,245' : '24,24,27'
    const block = (x: number, y: number, size: number, alpha: number) => {
      ctx.fillStyle = `rgba(${rgb},${alpha * strength(x, y)})`
      ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size)
    }

    ctx.clearRect(0, 0, width, height)
    ripples = ripples.filter(r => time - r.start < 2)

    for (let y = 0; y <= height + CELL; y += CELL) {
      for (let x = 0; x <= width + CELL; x += CELL) {
        const gx = x / CELL
        const gy = y / CELL
        const wave = Math.sin(gx * 0.22 + time * 0.5) + Math.sin(gy * 0.27 - time * 0.4) + Math.sin((gx + gy) * 0.13 + time * 0.3)
        let power = Math.max(0, wave - 0.8) / 2.2

        const near = Math.hypot(x - mouse.x, y - mouse.y)
        if (near < 160) power += (1 - near / 160) * 0.5

        for (const r of ripples) {
          const age = time - r.start
          const edge = Math.abs(Math.hypot(x - r.x, y - r.y) - age * 260)
          if (edge < 50) power += (1 - edge / 50) * (1 - age / 2) * 0.5
        }

        power = Math.min(1, power)
        block(x, y, 2 + Math.round(power * 6), 0.05 + power * 0.14)
      }
    }

    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i]!
      if (step) {
        const speed = SPEED * step
        p.x += p.dx * speed
        p.y += p.dy * speed
        // Leave a block behind every 10px, and sometimes take a corner
        p.travelled += speed
        if (p.travelled >= 10) {
          p.travelled = 0
          p.trail.unshift([p.x, p.y])
          p.trail.length = Math.min(p.trail.length, TRAIL)
          const along = p.dx ? p.x : p.y
          if (Math.abs(along - snap(along)) < 5 && Math.random() < 0.08) {
            const turn = Math.random() < 0.5 ? -1 : 1
            if (p.dx) { p.x = snap(p.x); p.dx = 0; p.dy = turn }
            else { p.y = snap(p.y); p.dy = 0; p.dx = turn }
          }
        }
        if (p.x < -CELL || p.x > width + CELL || p.y < -CELL || p.y > height + CELL) { packets[i] = spawn(); continue }
      }
      p.trail.forEach(([x, y], n) => block(x, y, 4, 0.3 * (1 - n / TRAIL)))
    }
  }

  const loop = (now: number) => {
    const step = Math.min(0.05, (now - last) / 1000)
    last = now
    draw(step)
    if (!paused.value) frame = requestAnimationFrame(loop)
  }

  play = () => {
    cancelAnimationFrame(frame)
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }

  const onMove = (event: PointerEvent) => { mouse.x = event.clientX; mouse.y = event.clientY }
  const onLeave = () => { mouse.x = mouse.y = -9999 }
  const onDown = (event: PointerEvent) => {
    if (paused.value) return
    ripples.push({ x: event.clientX, y: event.clientY, start: time })
  }
  const redrawStill = () => { if (paused.value) { areasAge = 1; draw(0) } }

  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerdown', onDown)
  window.addEventListener('scroll', redrawStill, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  const themeWatch = new MutationObserver(redrawStill)
  themeWatch.observe(document.documentElement, { attributeFilter: ['class'] })

  resize()
  if (!paused.value) play()

  cleanup = () => {
    cancelAnimationFrame(frame)
    themeWatch.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerdown', onDown)
    window.removeEventListener('scroll', redrawStill)
    document.documentElement.removeEventListener('pointerleave', onLeave)
  }
})

onUnmounted(() => cleanup())
</script>
