import React, { createContext, useContext, useState, useEffect } from 'react'
import { Howl } from 'howler'

const SoundContext = createContext()

export const useSound = () => {
  const context = useContext(SoundContext)
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider')
  }
  return context
}

const SoundProvider = ({ children }) => {
  const [isEnabled, setIsEnabled] = useState(true)
  const [isMusicEnabled, setIsMusicEnabled] = useState(false)
  const [sounds, setSounds] = useState({})
  const [backgroundMusic, setBackgroundMusic] = useState(null)

  useEffect(() => {
    // Load sound preferences from localStorage
    const soundEnabled = localStorage.getItem('portfolio-sound-enabled')
    const musicEnabled = localStorage.getItem('portfolio-music-enabled')
    
    if (soundEnabled !== null) {
      setIsEnabled(JSON.parse(soundEnabled))
    }
    if (musicEnabled !== null) {
      setIsMusicEnabled(JSON.parse(musicEnabled))
    }

    // Initialize sound effects
    const soundEffects = {
      click: new Howl({
        src: ['/sounds/click.mp3', '/sounds/click.wav'],
        volume: 0.3,
        preload: true,
        onloaderror: () => {
          // Fallback to synthesized sound
          console.log('Sound file not found, using synthesized sound')
        }
      }),
      hover: new Howl({
        src: ['/sounds/hover.mp3', '/sounds/hover.wav'],
        volume: 0.2,
        preload: true,
        onloaderror: () => {
          console.log('Hover sound file not found')
        }
      }),
      success: new Howl({
        src: ['/sounds/success.mp3', '/sounds/success.wav'],
        volume: 0.4,
        preload: true,
        onloaderror: () => {
          console.log('Success sound file not found')
        }
      }),
      notification: new Howl({
        src: ['/sounds/notification.mp3', '/sounds/notification.wav'],
        volume: 0.3,
        preload: true,
        onloaderror: () => {
          console.log('Notification sound file not found')
        }
      })
    }

    setSounds(soundEffects)

    // Initialize background music
    const music = new Howl({
      src: ['/sounds/background.mp3', '/sounds/background.ogg'],
      volume: 0.1,
      loop: true,
      preload: true,
      onloaderror: () => {
        console.log('Background music file not found')
      }
    })

    setBackgroundMusic(music)

    return () => {
      // Cleanup sounds
      Object.values(soundEffects).forEach(sound => {
        sound.unload()
      })
      if (music) {
        music.unload()
      }
    }
  }, [])

  useEffect(() => {
    // Save sound preferences
    localStorage.setItem('portfolio-sound-enabled', JSON.stringify(isEnabled))
  }, [isEnabled])

  useEffect(() => {
    // Save music preferences and handle playback
    localStorage.setItem('portfolio-music-enabled', JSON.stringify(isMusicEnabled))
    
    if (backgroundMusic) {
      if (isMusicEnabled) {
        backgroundMusic.play()
      } else {
        backgroundMusic.stop()
      }
    }
  }, [isMusicEnabled, backgroundMusic])

  // Synthesized sound fallback using Web Audio API
  const createSynthSound = (frequency, type = 'sine', duration = 0.1) => {
    if (!isEnabled) return

    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime)
    oscillator.type = type

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + duration)
  }

  const playSound = (soundName) => {
    if (!isEnabled) return

    if (sounds[soundName] && sounds[soundName].state() === 'loaded') {
      sounds[soundName].play()
    } else {
      // Fallback to synthesized sounds
      switch (soundName) {
        case 'click':
          createSynthSound(800, 'square', 0.1)
          break
        case 'hover':
          createSynthSound(600, 'sine', 0.05)
          break
        case 'success':
          createSynthSound(880, 'sine', 0.2)
          setTimeout(() => createSynthSound(1100, 'sine', 0.2), 100)
          break
        case 'notification':
          createSynthSound(440, 'triangle', 0.15)
          break
        default:
          createSynthSound(500, 'sine', 0.1)
      }
    }
  }

  const toggleSound = () => {
    setIsEnabled(!isEnabled)
  }

  const toggleMusic = () => {
    setIsMusicEnabled(!isMusicEnabled)
  }

  const value = {
    isEnabled,
    isMusicEnabled,
    playSound,
    toggleSound,
    toggleMusic,
    backgroundMusic
  }

  return (
    <SoundContext.Provider value={value}>
      {children}
    </SoundContext.Provider>
  )
}

export default SoundProvider