import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaSun, FaMoon, FaRobot, FaVolumeUp, FaVolumeMute, FaMusic, FaBars, FaTimes } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { isEnabled: soundEnabled, isMusicEnabled, toggleSound, toggleMusic, playSound } = useSound()

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section based on scroll position
      const sections = navItems.map(item => ({
        id: item.id,
        element: document.getElementById(item.id),
        offsetTop: document.getElementById(item.id)?.offsetTop || 0
      }))

      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollPosition >= sections[i].offsetTop) {
          setActiveSection(sections[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    playSound('click')
    setIsMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleThemeToggle = () => {
    playSound('click')
    toggleTheme()
  }

  const handleSoundToggle = () => {
    playSound('click')
    toggleSound()
  }

  const handleMusicToggle = () => {
    playSound('click')
    toggleMusic()
  }

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <FaSun className="text-yellow-500" />
      case 'dark':
        return <FaMoon className="text-blue-400" />
      case 'cyberpunk':
        return <FaRobot className="text-neon-purple" />
      default:
        return <FaMoon />
    }
  }

  return (
    <motion.nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled ? 
          `backdrop-blur-md ${
            theme === 'cyberpunk' ? 'bg-black/80 border-b border-neon-blue/30' :
            theme === 'dark' ? 'bg-gray-900/90 border-b border-gray-700/50' :
            'bg-white/90 border-b border-gray-200/50'
          }` : 
          'bg-transparent'
        }
      `}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => scrollToSection('hero')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center font-bold
              ${theme === 'cyberpunk' ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-black' :
                theme === 'dark' ? 'bg-blue-600 text-white' :
                'bg-blue-500 text-white'
              }
            `}>
              JS
            </div>
            <span className={`
              font-bold text-lg
              ${theme === 'cyberpunk' ? 'text-neon-blue font-orbitron' :
                theme === 'dark' ? 'text-white' :
                'text-gray-900'
              }
            `}>
              Jonathan S
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`
                  relative px-3 py-2 text-sm font-medium transition-all duration-300
                  ${activeSection === item.id ?
                    theme === 'cyberpunk' ? 'text-neon-blue' :
                    theme === 'dark' ? 'text-blue-400' :
                    'text-blue-600' :
                    theme === 'cyberpunk' ? 'text-gray-300 hover:text-neon-purple' :
                    theme === 'dark' ? 'text-gray-300 hover:text-white' :
                    'text-gray-600 hover:text-gray-900'
                  }
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => playSound('hover')}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    className={`
                      absolute bottom-0 left-0 right-0 h-0.5 rounded-full
                      ${theme === 'cyberpunk' ? 'bg-neon-blue' :
                        theme === 'dark' ? 'bg-blue-400' :
                        'bg-blue-600'
                      }
                    `}
                    layoutId="activeIndicator"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <motion.button
              onClick={handleThemeToggle}
              className={`
                p-2 rounded-lg transition-all duration-300
                ${theme === 'cyberpunk' ? 'hover:bg-neon-blue/20 neon-border' :
                  theme === 'dark' ? 'hover:bg-gray-700' :
                  'hover:bg-gray-200'
                }
              `}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'cyberpunk' : 'light'} theme`}
            >
              {getThemeIcon()}
            </motion.button>

            {/* Sound Toggle */}
            <motion.button
              onClick={handleSoundToggle}
              className={`
                p-2 rounded-lg transition-all duration-300
                ${theme === 'cyberpunk' ? 'hover:bg-neon-blue/20 neon-border' :
                  theme === 'dark' ? 'hover:bg-gray-700' :
                  'hover:bg-gray-200'
                }
                ${soundEnabled ? '' : 'opacity-50'}
              `}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={`${soundEnabled ? 'Disable' : 'Enable'} sound effects`}
            >
              {soundEnabled ? 
                <FaVolumeUp className={theme === 'cyberpunk' ? 'text-neon-green' : theme === 'dark' ? 'text-white' : 'text-gray-900'} /> :
                <FaVolumeMute className={theme === 'cyberpunk' ? 'text-neon-pink' : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
              }
            </motion.button>

            {/* Music Toggle */}
            <motion.button
              onClick={handleMusicToggle}
              className={`
                p-2 rounded-lg transition-all duration-300
                ${theme === 'cyberpunk' ? 'hover:bg-neon-blue/20 neon-border' :
                  theme === 'dark' ? 'hover:bg-gray-700' :
                  'hover:bg-gray-200'
                }
                ${isMusicEnabled ? '' : 'opacity-50'}
              `}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={`${isMusicEnabled ? 'Disable' : 'Enable'} background music`}
            >
              <FaMusic className={
                isMusicEnabled ?
                  theme === 'cyberpunk' ? 'text-neon-purple' : theme === 'dark' ? 'text-purple-400' : 'text-purple-600' :
                  theme === 'cyberpunk' ? 'text-gray-500' : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              } />
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => {
                playSound('click')
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }}
              className={`
                md:hidden p-2 rounded-lg transition-all duration-300
                ${theme === 'cyberpunk' ? 'hover:bg-neon-blue/20 neon-border' :
                  theme === 'dark' ? 'hover:bg-gray-700' :
                  'hover:bg-gray-200'
                }
              `}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? 
                <FaTimes className={theme === 'cyberpunk' ? 'text-neon-pink' : theme === 'dark' ? 'text-white' : 'text-gray-900'} /> :
                <FaBars className={theme === 'cyberpunk' ? 'text-neon-blue' : theme === 'dark' ? 'text-white' : 'text-gray-900'} />
              }
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className={`
                md:hidden py-4 border-t
                ${theme === 'cyberpunk' ? 'border-neon-blue/30 bg-black/90' :
                  theme === 'dark' ? 'border-gray-700 bg-gray-900/90' :
                  'border-gray-200 bg-white/90'
                }
              `}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`
                      text-left px-3 py-2 text-sm font-medium transition-all duration-300
                      ${activeSection === item.id ?
                        theme === 'cyberpunk' ? 'text-neon-blue bg-neon-blue/10' :
                        theme === 'dark' ? 'text-blue-400 bg-blue-400/10' :
                        'text-blue-600 bg-blue-50' :
                        theme === 'cyberpunk' ? 'text-gray-300 hover:text-neon-purple hover:bg-neon-purple/10' :
                        theme === 'dark' ? 'text-gray-300 hover:text-white hover:bg-gray-700' :
                        'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }
                      rounded-lg
                    `}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar