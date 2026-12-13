import { useCallback, useEffect, useState } from 'react'

// Keep in sync with the inline script in index.html, which applies the theme before React loads.
const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function isTheme(value) {
  return value === 'light' || value === 'dark'
}

function getSystemTheme() {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isTheme(saved) ? saved : null
  } catch {
    return null
  }
}

/**
 * Current colour theme ('light' | 'dark') and a toggle.
 * Until the user picks a theme it follows the system setting; an explicit
 * choice is saved to localStorage and wins over the system from then on.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const applied = document.documentElement.dataset.theme
    return isTheme(applied) ? applied : getSystemTheme()
  })
  const [hasSavedChoice, setHasSavedChoice] = useState(() => readSavedTheme() !== null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (hasSavedChoice) return undefined
    const media = window.matchMedia(DARK_QUERY)
    const handleChange = (event) => setTheme(event.matches ? 'dark' : 'light')
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [hasSavedChoice])

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setHasSavedChoice(true)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage unavailable: the theme still switches, it just won't survive a reload.
    }
  }, [theme])

  return { theme, toggleTheme }
}
