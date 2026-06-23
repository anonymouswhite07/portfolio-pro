import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState('Initializing...')

  const loadingTexts = [
    'Initializing...',
    'Loading assets...',
    'Compiling shaders...',
    'Establishing connection...',
    'Ready to launch!'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15
        
        // Update text based on progress
        if (newProgress > 80) {
          setCurrentText(loadingTexts[4])
        } else if (newProgress > 60) {
          setCurrentText(loadingTexts[3])
        } else if (newProgress > 40) {
          setCurrentText(loadingTexts[2])
        } else if (newProgress > 20) {
          setCurrentText(loadingTexts[1])
        } else {
          setCurrentText(loadingTexts[0])
        }
        
        return newProgress >= 100 ? 100 : newProgress
      })
    }, 200)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20" />
      
      {/* Main Loading Content */}
      <div className="relative z-10 text-center">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <h1 className="text-6xl font-orbitron font-bold neon-text mb-4">
            JS
          </h1>
          <div className="text-xl text-neon-blue font-space">
            Jonathan S - Portfolio
          </div>
        </motion.div>

        {/* Loading Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-80 mx-auto mb-8"
        >
          <div className="relative">
            <div className="h-2 bg-gray-800 rounded-full neon-border">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-full"
                style={{ width: `${progress}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="text-right mt-2 text-neon-blue text-sm font-mono">
              {Math.round(progress)}%
            </div>
          </div>
        </motion.div>

        {/* Loading Text */}
        <motion.div
          key={currentText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-neon-purple font-mono text-lg mb-8"
        >
          {currentText}
        </motion.div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-neon-blue rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Glitch Effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: [0, 0.1, 0],
          }}
          transition={{
            duration: 0.1,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
          }}
        >
          <div className="w-full h-full bg-gradient-to-r from-neon-pink/20 via-transparent to-neon-blue/20" />
        </motion.div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-neon-blue opacity-50" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-neon-purple opacity-50" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-neon-pink opacity-50" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-neon-green opacity-50" />
    </div>
  )
}

export default LoadingScreen