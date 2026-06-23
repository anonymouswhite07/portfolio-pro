import React, { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'
import ThemeProvider from './context/ThemeContext'
import SoundProvider from './context/SoundContext'
import Navbar from './components/Navbar'
import Console from './components/Console'
import AIAssistant from './components/AIAssistant'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <ThemeProvider>
      <SoundProvider>
        <div className="App">
          <Navbar />
          <div className="chapters">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Resume />
            <Contact />
          </div>
          <Console />
          <AIAssistant />
        </div>
      </SoundProvider>
    </ThemeProvider>
  )
}

export default App