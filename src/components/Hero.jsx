import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { FaChevronDown } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const Hero = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const scrollIndicatorRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()

  useEffect(() => {
    const hero = heroRef.current
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const scrollIndicator = scrollIndicatorRef.current

    // GSAP Timeline for hero animations
    const tl = gsap.timeline({ delay: 0.5 })

    // Animate title with typewriter effect
    tl.fromTo(title, 
      { 
        opacity: 0, 
        y: 50,
        scale: 0.8
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: "power3.out"
      }
    )
    // Animate subtitle
    .fromTo(subtitle,
      {
        opacity: 0,
        y: 30
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
      },
      "-=0.5"
    )
    // Animate scroll indicator
    .fromTo(scrollIndicator,
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      },
      "-=0.3"
    )

    // Continuous scroll indicator animation
    gsap.to(scrollIndicator, {
      y: 10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut"
    })

    // Parallax effect on scroll
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallax = scrolled * 0.5
      if (hero) {
        hero.style.transform = `translateY(${parallax}px)`
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      tl.kill()
    }
  }, [])

  const scrollToNext = () => {
    playSound('click')
    const nextSection = document.getElementById('about')
    nextSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className={`
        relative min-h-screen flex items-center justify-center overflow-hidden
        ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' : 
          theme === 'light' ? 'bg-gradient-to-br from-blue-50 via-white to-purple-50' :
          'bg-gradient-to-br from-cyber-darker via-cyber-dark to-cyber-blue'}
        ${theme === 'cyberpunk' ? 'cyber-grid' : ''}
      `}
    >
      {/* Background Video/Image Container */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          ref={titleRef}
          className={`
            text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight
            ${theme === 'cyberpunk' ? 'neon-text font-orbitron animate-pulse-neon' : 
              theme === 'dark' ? 'text-white' : 'text-gray-900'}
          `}
          data-text="Hi, I'm Jonathan S - Full Stack Developer"
        >
          Hi, I'm Jonathan S
          <br />
          <span className={`
            ${theme === 'cyberpunk' ? 'text-neon-purple glitch-text' : ''}
          `}>
            Full Stack Developer
          </span>
        </motion.h1>

        <motion.p
          ref={subtitleRef}
          className={`
            text-lg md:text-xl mb-8 max-w-2xl mx-auto
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}
        >
          B.Tech IT student crafting AI-powered solutions & full-stack applications with cutting-edge technology
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.button
            className={`
              px-8 py-3 rounded-lg font-semibold transition-all duration-300
              ${theme === 'cyberpunk' ? 
                'bg-gradient-to-r from-neon-blue to-neon-purple text-black neon-border hover:animate-glow' :
                theme === 'dark' ?
                'bg-blue-600 hover:bg-blue-700 text-white' :
                'bg-blue-500 hover:bg-blue-600 text-white'
              }
              hover:scale-105 hover:shadow-lg
            `}
            onClick={() => {
              playSound('click')
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.button>

          <motion.button
            className={`
              px-8 py-3 rounded-lg font-semibold border-2 transition-all duration-300
              ${theme === 'cyberpunk' ? 
                'border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-black neon-border' :
                theme === 'dark' ?
                'border-white text-white hover:bg-white hover:text-black' :
                'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
              }
              hover:scale-105 hover:shadow-lg
            `}
            onClick={() => {
              playSound('click')
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-10"
        onClick={scrollToNext}
      >
        <div className="flex flex-col items-center">
          <p className={`
            text-sm mb-2 font-medium
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}>
            Scroll to continue
          </p>
          <FaChevronDown 
            className={`
              text-2xl animate-bounce
              ${theme === 'cyberpunk' ? 'text-neon-blue' : 
                theme === 'dark' ? 'text-white' : 'text-gray-900'}
            `}
          />
        </div>
      </motion.div>

      {/* Floating Particles (Cyberpunk theme only) */}
      {theme === 'cyberpunk' && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-neon-blue rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Hero