import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark') // 'light', 'dark', 'cyberpunk'

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('portfolio-theme')
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    // Save theme to localStorage and apply to document
    localStorage.setItem('portfolio-theme', theme)
    
    // Remove all theme classes
    document.documentElement.classList.remove('light', 'dark', 'cyberpunk')
    
    // Add current theme class
    document.documentElement.classList.add(theme)
    
    // Update CSS custom properties based on theme
    const root = document.documentElement
    
    switch (theme) {
      case 'light':
        root.style.setProperty('--bg-primary', '#ffffff')
        root.style.setProperty('--bg-secondary', '#f8fafc')
        root.style.setProperty('--text-primary', '#1f2937')
        root.style.setProperty('--text-secondary', '#6b7280')
        root.style.setProperty('--accent', '#3b82f6')
        break
      case 'dark':
        root.style.setProperty('--bg-primary', '#111827')
        root.style.setProperty('--bg-secondary', '#1f2937')
        root.style.setProperty('--text-primary', '#f9fafb')
        root.style.setProperty('--text-secondary', '#d1d5db')
        root.style.setProperty('--accent', '#60a5fa')
        break
      case 'cyberpunk':
        root.style.setProperty('--bg-primary', '#0a0a0a')
        root.style.setProperty('--bg-secondary', '#111111')
        root.style.setProperty('--text-primary', '#00f0ff')
        root.style.setProperty('--text-secondary', '#bf00ff')
        root.style.setProperty('--accent', '#ff006b')
        break
      default:
        break
    }
  }, [theme])

  const toggleTheme = () => {
    const themes = ['light', 'dark', 'cyberpunk']
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  const setSpecificTheme = (newTheme) => {
    if (['light', 'dark', 'cyberpunk'].includes(newTheme)) {
      setTheme(newTheme)
    }
  }

  const value = {
    theme,
    toggleTheme,
    setTheme: setSpecificTheme,
    isDark: theme === 'dark' || theme === 'cyberpunk',
    isLight: theme === 'light',
    isCyberpunk: theme === 'cyberpunk'
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider