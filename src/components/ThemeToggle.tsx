'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect } from 'react'
import { useAppDispatch } from '../hooks/useAppDispatch'
import { useAppSelector } from '../hooks/useAppSelector'
import { toggleTheme } from '../Features/Theme/themeSlice'

export default function ThemeToggle() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.theme.mode)

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const handleToggle = () => {
    dispatch(toggleTheme())
    // Update document class for Tailwind dark mode
    document.documentElement.classList.toggle('dark')
  }

  return (
    <button
      onClick={handleToggle}
      className="p-2 rounded-lg bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon size={20} className="text-white dark:text-black" />
      ) : (
        <Sun size={20} className="text-yellow-400 dark:text-yellow-400" />
      )}
    </button>
  )
}
