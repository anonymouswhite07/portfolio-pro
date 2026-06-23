import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaTerminal } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const Console = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const terminalRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()

  const commands = {
    help: {
      description: 'Show available commands',
      execute: () => [
        'Available commands:',
        '  help     - Show this help message',
        '  about    - Information about Jonathan S',
        '  skills   - List technical skills',
        '  projects - Show project list',
        '  contact  - Contact information',
        '  theme    - Change website theme',
        '  sound    - Toggle sound effects',
        '  clear    - Clear terminal',
        '  hack     - Try to hack the matrix',
        '  exit     - Close terminal',
        '',
        'Type any command to get started!'
      ]
    },
    about: {
      description: 'Information about Jonathan S',
      execute: () => [
        '╔══════════════════════════════════════╗',
        '║            JONATHAN S                ║',
        '║          Web Developer               ║',
        '╚══════════════════════════════════════╝',
        '',
        'Full-stack developer with 5+ years of experience',
        'Passionate about creating innovative web solutions',
        'Specializes in React, Node.js, and modern web tech',
        '',
        'Status: Available for new opportunities',
        'Location: San Francisco, CA',
        'Mission: Building the future, one line of code at a time'
      ]
    },
    skills: {
      description: 'List technical skills',
      execute: () => [
        'TECHNICAL SKILLS:',
        '────────────────────────────────────',
        '',
        '🎯 Frontend:',
        '   React (95%), JavaScript (90%), TypeScript (85%)',
        '   HTML5 (95%), CSS3 (90%), Tailwind CSS (88%)',
        '',
        '⚙️  Backend:',
        '   Node.js (85%), Python (80%), MongoDB (78%)',
        '   PostgreSQL (75%), Docker (70%), Kubernetes (65%)',
        '',
        '🎨 Design & Tools:',
        '   Figma (85%), Git (90%), Database Design (75%)',
        '',
        'Skill level: ■■■■■ = Expert | ■■■■□ = Advanced | ■■■□□ = Intermediate'
      ]
    },
    projects: {
      description: 'Show project list',
      execute: () => [
        'MISSION LOG - COMPLETED PROJECTS:',
        '═══════════════════════════════════════',
        '',
        '🚀 Project Stellaris    [COMPLETED]',
        '   E-commerce Platform | React + Node.js',
        '',
        '🌌 Project Nebula       [COMPLETED]',
        '   Data Visualization | D3.js + React',
        '',
        '⚡ Project Quantum      [IN PROGRESS]',
        '   AI Task Manager | Next.js + OpenAI',
        '',
        '💬 Project Aurora       [COMPLETED]',
        '   Chat Application | React + Socket.io',
        '',
        '🔥 Project Phoenix      [COMPLETED]',
        '   Website Builder | React + Node.js',
        '',
        '💰 Project Zenith       [COMPLETED]',
        '   Crypto Tracker | React + Python',
        '',
        'Use "project <name>" for detailed information'
      ]
    },
    contact: {
      description: 'Contact information',
      execute: () => [
        'CONTACT INFORMATION:',
        '──────────────────────',
        '',
        '📧 Email:    jonathan@example.com',
        '📱 Phone:    +1 (555) 123-4567',
        '📍 Location: San Francisco, CA',
        '',
        '🌐 Social Links:',
        '   GitHub:   github.com/jonathanS',
        '   LinkedIn: linkedin.com/in/jonathanS',
        '   Twitter:  twitter.com/jonathanS',
        '',
        'Status: Online ●',
        'Response time: Usually within 24 hours'
      ]
    },
    hack: {
      description: 'Try to hack the matrix',
      execute: () => [
        'Initializing hack sequence...',
        'Connecting to mainframe...',
        'ERROR: Access denied!',
        '',
        '⚠️  SECURITY ALERT ⚠️',
        'Nice try! But this portfolio is unhackable 😄',
        '',
        'Did you really think it would be that easy?',
        'I appreciate your curiosity though!',
        '',
        'Fun fact: This easter egg was intentional.',
        'Want to see the real code? Check out my GitHub!'
      ]
    },
    theme: {
      description: 'Change website theme',
      execute: () => [
        `Current theme: ${theme.toUpperCase()}`,
        '',
        'Available themes:',
        '  light     - Clean and minimal',
        '  dark      - Easy on the eyes',
        '  cyberpunk - Full neon experience',
        '',
        'Use the theme switcher in the navbar',
        'or press Ctrl+T for quick toggle'
      ]
    },
    sound: {
      description: 'Toggle sound effects',
      execute: () => [
        'Sound system status: ACTIVE',
        '',
        'Available controls:',
        '🔊 Sound effects: Toggle in navbar',
        '🎵 Background music: Toggle in navbar',
        '',
        'Keyboard shortcuts:',
        '  Ctrl+M - Toggle music',
        '  Ctrl+S - Toggle sound effects'
      ]
    },
    clear: {
      description: 'Clear terminal',
      execute: () => {
        setHistory([])
        return []
      }
    },
    exit: {
      description: 'Close terminal',
      execute: () => {
        setIsOpen(false)
        return ['Terminal closing...']
      }
    }
  }

  const asciiArt = [
    '    ██╗ ██████╗ ███╗   ██╗ █████╗ ████████╗██╗  ██╗ █████╗ ███╗   ██╗',
    '    ██║██╔═══██╗████╗  ██║██╔══██╗╚══██╔══╝██║  ██║██╔══██╗████╗  ██║',
    '    ██║██║   ██║██╔██╗ ██║███████║   ██║   ███████║███████║██╔██╗ ██║',
    '██  ██║██║   ██║██║╚██╗██║██╔══██║   ██║   ██╔══██║██╔══██║██║╚██╗██║',
    '╚█████╔╝╚██████╔╝██║ ╚████║██║  ██║   ██║   ██║  ██║██║  ██║██║ ╚████║',
    ' ╚════╝  ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝',
    '',
    '                        🚀 PORTFOLIO TERMINAL v2.0 🚀',
    '                          Welcome to my digital world!',
    '',
    '                    Type "help" to see available commands',
    '                         Type "hack" if you dare... 😈',
    '══════════════════════════════════════════════════════════════════════════'
  ]

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const executeCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    playSound('click')

    if (!trimmedCmd) return

    setCommandHistory(prev => [...prev, cmd])
    setHistoryIndex(-1)

    const newHistory = [...history, { type: 'input', content: `$ ${cmd}` }]

    if (commands[trimmedCmd]) {
      const result = commands[trimmedCmd].execute()
      if (result.length > 0) {
        newHistory.push({ type: 'output', content: result })
      }
    } else {
      newHistory.push({
        type: 'error',
        content: [
          `Command not found: ${cmd}`,
          'Type "help" to see available commands'
        ]
      })
    }

    setHistory(newHistory)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex)
          setInput(commandHistory[commandHistory.length - 1 - newIndex])
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  const toggleConsole = () => {
    playSound('click')
    setIsOpen(!isOpen)
    if (!isOpen) {
      setHistory([{ type: 'ascii', content: asciiArt }])
    }
  }

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        className={`
          fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-lg transition-all duration-300
          ${theme === 'cyberpunk' ? 
            'bg-black border-2 border-neon-green text-neon-green hover:animate-glow' :
            theme === 'dark' ?
            'bg-gray-800 text-green-400 hover:bg-gray-700' :
            'bg-gray-900 text-green-400 hover:bg-gray-800'}
          hover:scale-110
        `}
        onClick={toggleConsole}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Open Terminal (Ctrl+H)"
      >
        <FaTerminal className="text-xl" />
      </motion.button>

      {/* Console Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
            
            {/* Terminal */}
            <motion.div
              className={`
                relative w-full max-w-4xl h-96 rounded-lg shadow-2xl overflow-hidden
                ${theme === 'cyberpunk' ? 
                  'bg-black border-2 border-neon-green' :
                  'bg-gray-900 border border-gray-700'}
              `}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              {/* Terminal Header */}
              <div className={`
                flex items-center justify-between px-4 py-2 border-b
                ${theme === 'cyberpunk' ? 'border-neon-green/30 bg-black/50' : 'border-gray-700 bg-gray-800'}
              `}>
                <div className="flex items-center space-x-2">
                  <FaTerminal className={theme === 'cyberpunk' ? 'text-neon-green' : 'text-green-400'} />
                  <span className={`font-mono text-sm ${theme === 'cyberpunk' ? 'text-neon-green' : 'text-green-400'}`}>
                    portfolio@terminal:~$
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className={`
                    p-1 rounded hover:bg-gray-700 transition-colors
                    ${theme === 'cyberpunk' ? 'text-neon-pink hover:bg-neon-pink/20' : 'text-gray-400 hover:text-white'}
                  `}
                >
                  <FaTimes />
                </button>
              </div>

              {/* Terminal Content */}
              <div
                ref={terminalRef}
                className="h-80 overflow-y-auto p-4 font-mono text-sm scrollbar-thin scrollbar-thumb-gray-600"
              >
                {history.map((entry, index) => (
                  <div key={index} className="mb-2">
                    {entry.type === 'ascii' && (
                      <pre className={`${theme === 'cyberpunk' ? 'text-neon-blue' : 'text-blue-400'} text-xs leading-tight`}>
                        {entry.content.join('\n')}
                      </pre>
                    )}
                    {entry.type === 'input' && (
                      <div className={theme === 'cyberpunk' ? 'text-neon-green' : 'text-green-400'}>
                        {entry.content}
                      </div>
                    )}
                    {entry.type === 'output' && (
                      <div className={`${theme === 'cyberpunk' ? 'text-gray-300' : 'text-gray-300'} ml-2`}>
                        {entry.content.map((line, lineIndex) => (
                          <div key={lineIndex}>{line}</div>
                        ))}
                      </div>
                    )}
                    {entry.type === 'error' && (
                      <div className={`${theme === 'cyberpunk' ? 'text-neon-pink' : 'text-red-400'} ml-2`}>
                        {entry.content.map((line, lineIndex) => (
                          <div key={lineIndex}>{line}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Input Line */}
                <div className="flex items-center">
                  <span className={`mr-2 ${theme === 'cyberpunk' ? 'text-neon-green' : 'text-green-400'}`}>
                    $
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className={`
                      flex-1 bg-transparent outline-none font-mono
                      ${theme === 'cyberpunk' ? 'text-white caret-neon-green' : 'text-white caret-green-400'}
                    `}
                    placeholder="Type a command..."
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Console