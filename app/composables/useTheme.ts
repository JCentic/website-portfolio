import { onMounted, onUnmounted } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'system'

export const useTheme = () => {
  const mode = useState<ThemeMode>('themeMode', () => 'system')
  const isDark = useState<boolean>('isDark', () => true)

  let deviceDark: MediaQueryList | undefined

  const apply = () => {
    isDark.value = mode.value === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : mode.value === 'dark'
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  // "system" is stored as no saved theme, which the script in nuxt.config.ts already handles
  const setMode = (next: ThemeMode) => {
    mode.value = next
    if (next === 'system') localStorage.removeItem('theme')
    else localStorage.setItem('theme', next)
    apply()
  }

  // Follows the device while the page is open
  const onDeviceChange = () => {
    if (mode.value === 'system') apply()
  }

  onMounted(() => {
    const saved = localStorage.getItem('theme')
    mode.value = saved === 'light' || saved === 'dark' ? saved : 'system'
    apply()
    deviceDark = window.matchMedia('(prefers-color-scheme: dark)')
    deviceDark.addEventListener('change', onDeviceChange)
  })

  onUnmounted(() => {
    deviceDark?.removeEventListener('change', onDeviceChange)
  })

  return { mode, isDark, setMode }
}
