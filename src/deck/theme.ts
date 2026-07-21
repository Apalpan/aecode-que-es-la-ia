import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

const KEY = 'aecode-ia-theme'

function current(): Theme {
  const t = document.documentElement.dataset.theme
  return t === 'light' ? 'light' : 'dark'
}

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(current)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try { localStorage.setItem(KEY, theme) } catch { /* ignore */ }
  }, [theme])

  const toggle = () => {
    // Desactiva transiciones durante el cambio para evitar flash (truco Paco Coursey).
    const root = document.documentElement
    const next = theme === 'dark' ? 'light' : 'dark'
    const css = document.createElement('style')
    css.textContent = '*,*::before,*::after{transition:none !important;-webkit-transition:none !important}'
    document.head.appendChild(css)
    root.dataset.theme = next
    root.style.colorScheme = next
    window.getComputedStyle(css).opacity
    document.head.removeChild(css)
    setTheme(next)
  }

  return [theme, toggle]
}
