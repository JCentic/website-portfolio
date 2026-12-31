// Opening animation: each block starts blurred, faded and a little low, then sharpens.
// The lower a block sits on the screen, the later it starts, which reads as one downward wave.
const DURATION = 850 // ms each block takes
const WAVE = 650 // ms between the top and the bottom of the screen

// The content column's blocks. A tall one is split so the wave still moves through it.
const contentPieces = (element: Element): Element[] =>
  Array.from(element.children).flatMap(child => {
    const tall = (child as HTMLElement).offsetHeight > window.innerHeight * 0.25
    const onlyChild = element.children.length === 1
    return child.children.length && (tall || onlyChild) ? contentPieces(child) : [child]
  })

export const playIntro = () => {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return

  const content = document.querySelector('.site-content')
  const pieces = [
    ...document.querySelectorAll('.side-name, .side-link, .side-theme, .side-contact, .nav-mobile-bottom'),
    ...(content ? contentPieces(content) : [])
  ]

  for (const piece of pieces) {
    const { top, height } = piece.getBoundingClientRect()
    if (!height || top >= window.innerHeight) continue

    // The Web Animations API leaves classes and styles alone, so Vue updates cannot undo it
    piece.animate(
      [
        { opacity: 0, filter: 'blur(10px)', transform: 'translateY(10px)' },
        { opacity: 1, filter: 'blur(0)', transform: 'none' }
      ],
      {
        duration: DURATION,
        delay: (Math.max(0, top) / window.innerHeight) * WAVE,
        easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
        fill: 'backwards'
      }
    )
  }
}
