import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaRobot, FaTimes, FaPaperPlane, FaUser } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()

  const responses = {
    greetings: [
      "Hello! I'm Jonathan's AI assistant. How can I help you learn more about him?",
      "Hi there! I'm here to answer questions about Jonathan S. What would you like to know?",
      "Welcome! I can tell you about Jonathan's skills, experience, and projects. What interests you?"
    ],
    skills: [
      "Jonathan is skilled in Java, C, C++, Python, HTML, CSS, and JavaScript. In AI/ML, he works with TensorFlow and Scikit-learn. He's also proficient with Flutter, React Native, Next.js, MongoDB, and Git. He holds certifications in Microsoft Azure, MongoDB, and Python!",
      "His technical expertise spans full-stack development with strong skills in Python and JavaScript, along with AI/ML capabilities using TensorFlow and Scikit-learn. He also builds mobile apps with Flutter and React Native."
    ],
    experience: [
      "Jonathan is a B.Tech Information Technology student at Gnanamani College of Technology (2024-2028). He completed a Flutter internship at Imagecon where he built a full-stack movie ticket booking application with real-time seat selection and responsive UI design.",
      "As a current B.Tech student, Jonathan has already gained professional experience as a Flutter Intern at Imagecon. He's built multiple AI-powered applications and earned certifications in Microsoft Azure, MongoDB, and Python."
    ],
    projects: [
      "Jonathan has built impressive projects including SimplyCV (AI Resume Builder with ATS optimization), SafeHer AI (AI-based personal safety system), MailShield (AI email filtering for phishing detection), and XO Game (React Native Tic-Tac-Toe). Each showcases his AI/ML and full-stack skills.",
      "His project portfolio demonstrates versatility in AI and full-stack development — from AI-powered resume building and email security to mobile safety apps and games. Check out the Projects section for details!"
    ],
    contact: [
      "You can reach Jonathan at jonathanimmanueo07@gmail.com or +91 6381716235. He's based in Tamil Nadu, India. You can also check out his GitHub at github.com/anonymouswhite07 — all links are in the contact section.",
      "Jonathan is best reached via email or through the contact form on this site. He's based in Tamil Nadu, India and is actively looking for internship and collaboration opportunities."
    ],
    hire: [
      "Jonathan would be a great intern or team member! He's a B.Tech IT student with hands-on experience in Flutter development, AI/ML projects, and full-stack web apps. He holds Microsoft Azure, MongoDB, and Python certifications and has built real-world applications like SimplyCV and SafeHer AI.",
      "Absolutely! Jonathan combines strong technical skills in AI/ML and full-stack development with a passion for building impactful solutions. His projects demonstrate problem-solving ability and his certifications show dedication to continuous learning."
    ],
    availability: [
      "Jonathan is currently looking for internship opportunities! He's a B.Tech IT student eager to apply his skills in AI/ML, full-stack development, and mobile app development. Feel free to reach out through the contact form!",
      "Yes, Jonathan is actively seeking internship and project opportunities. Whether it's AI/ML, full-stack web development, or mobile app projects, he's eager to contribute and learn. Reach out to discuss how he can help!"
    ]
  }

  const quickQuestions = [
    "What are your skills?",
    "Tell me about your experience",
    "Show me your projects",
    "Why should we hire you?",
    "How can I contact you?",
    "Are you available for work?"
  ]

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        type: 'bot',
        content: responses.greetings[0],
        timestamp: new Date()
      }])
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const getResponse = (message) => {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return responses.greetings[Math.floor(Math.random() * responses.greetings.length)]
    }
    
    if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech')) {
      return responses.skills[Math.floor(Math.random() * responses.skills.length)]
    }
    
    if (lowerMessage.includes('experience') || lowerMessage.includes('background') || lowerMessage.includes('work')) {
      return responses.experience[Math.floor(Math.random() * responses.experience.length)]
    }
    
    if (lowerMessage.includes('project') || lowerMessage.includes('portfolio') || lowerMessage.includes('work')) {
      return responses.projects[Math.floor(Math.random() * responses.projects.length)]
    }
    
    if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email')) {
      return responses.contact[Math.floor(Math.random() * responses.contact.length)]
    }
    
    if (lowerMessage.includes('hire') || lowerMessage.includes('recruit') || lowerMessage.includes('employ')) {
      return responses.hire[Math.floor(Math.random() * responses.hire.length)]
    }
    
    if (lowerMessage.includes('available') || lowerMessage.includes('free') || lowerMessage.includes('opportunity')) {
      return responses.availability[Math.floor(Math.random() * responses.availability.length)]
    }
    
    return "That's an interesting question! For specific details, I'd recommend checking out the relevant sections of this portfolio or reaching out to Jonathan directly through the contact form. Is there anything specific about his skills, projects, or experience you'd like to know more about?"
  }

  const sendMessage = async (messageText = input) => {
    if (!messageText.trim()) return

    playSound('click')
    
    const userMessage = {
      type: 'user',
      content: messageText,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking delay
    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        content: getResponse(messageText),
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
      playSound('notification')
    }, 1000 + Math.random() * 1000)
  }

  const handleQuickQuestion = (question) => {
    sendMessage(question)
  }

  const toggleAssistant = () => {
    playSound('click')
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* AI Assistant Button */}
      <motion.button
        className={`
          fixed bottom-6 left-6 z-40 p-3 rounded-full shadow-lg transition-all duration-300
          ${theme === 'cyberpunk' ? 
            'bg-black border-2 border-neon-purple text-neon-purple hover:animate-glow' :
            theme === 'dark' ?
            'bg-gray-800 text-purple-400 hover:bg-gray-700' :
            'bg-purple-600 text-white hover:bg-purple-700'}
          hover:scale-110
        `}
        onClick={toggleAssistant}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="AI Assistant"
      >
        <FaRobot className="text-xl" />
      </motion.button>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`
              fixed bottom-24 left-6 w-80 h-96 rounded-lg shadow-2xl overflow-hidden z-50
              ${theme === 'cyberpunk' ? 
                'bg-black/95 border-2 border-neon-purple backdrop-blur-md' :
                theme === 'dark' ?
                'bg-gray-800 border border-gray-600 backdrop-blur-md' :
                'bg-white border border-gray-300 shadow-xl'}
            `}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
          >
            {/* Header */}
            <div className={`
              flex items-center justify-between p-4 border-b
              ${theme === 'cyberpunk' ? 'border-neon-purple/30 bg-black/50' :
                theme === 'dark' ? 'border-gray-600 bg-gray-700' :
                'border-gray-200 bg-gray-50'}
            `}>
              <div className="flex items-center space-x-2">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${theme === 'cyberpunk' ? 'bg-neon-purple/20 border border-neon-purple/50' :
                    theme === 'dark' ? 'bg-purple-600' : 'bg-purple-500'}
                `}>
                  <FaRobot className={`text-sm ${theme === 'cyberpunk' ? 'text-neon-purple' : 'text-white'}`} />
                </div>
                <div>
                  <h3 className={`font-semibold text-sm ${theme === 'cyberpunk' ? 'text-neon-purple font-orbitron' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    AI Assistant
                  </h3>
                  <p className={`text-xs ${theme === 'cyberpunk' ? 'text-gray-400' : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    Ask about Jonathan
                  </p>
                </div>
              </div>
              <button
                onClick={toggleAssistant}
                className={`
                  p-1 rounded hover:bg-opacity-20
                  ${theme === 'cyberpunk' ? 'text-neon-pink hover:bg-neon-pink' :
                    theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-gray-600' :
                    'text-gray-500 hover:text-gray-700 hover:bg-gray-200'}
                `}
              >
                <FaTimes />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 h-64 overflow-y-auto space-y-3">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`flex items-start space-x-2 max-w-xs ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                      ${message.type === 'user' ?
                        theme === 'cyberpunk' ? 'bg-neon-blue/20 border border-neon-blue/50' :
                        theme === 'dark' ? 'bg-blue-600' : 'bg-blue-500' :
                        theme === 'cyberpunk' ? 'bg-neon-purple/20 border border-neon-purple/50' :
                        theme === 'dark' ? 'bg-purple-600' : 'bg-purple-500'}
                    `}>
                      {message.type === 'user' ? 
                        <FaUser className={`text-xs ${theme === 'cyberpunk' ? 'text-neon-blue' : 'text-white'}`} /> :
                        <FaRobot className={`text-xs ${theme === 'cyberpunk' ? 'text-neon-purple' : 'text-white'}`} />
                      }
                    </div>
                    <div className={`
                      px-3 py-2 rounded-lg text-sm
                      ${message.type === 'user' ?
                        theme === 'cyberpunk' ? 'bg-neon-blue/20 text-white border border-neon-blue/30' :
                        theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white' :
                        theme === 'cyberpunk' ? 'bg-gray-800/50 text-gray-300 border border-neon-purple/20' :
                        theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800'}
                    `}>
                      {message.content}
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-start space-x-2">
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center
                      ${theme === 'cyberpunk' ? 'bg-neon-purple/20 border border-neon-purple/50' :
                        theme === 'dark' ? 'bg-purple-600' : 'bg-purple-500'}
                    `}>
                      <FaRobot className={`text-xs ${theme === 'cyberpunk' ? 'text-neon-purple' : 'text-white'}`} />
                    </div>
                    <div className={`
                      px-3 py-2 rounded-lg text-sm
                      ${theme === 'cyberpunk' ? 'bg-gray-800/50 border border-neon-purple/20' :
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}
                    `}>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
                        <div className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <div className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2">
                <p className={`text-xs mb-2 ${theme === 'cyberpunk' ? 'text-gray-400' : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  Quick questions:
                </p>
                <div className="flex flex-wrap gap-1">
                  {quickQuestions.slice(0, 3).map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      className={`
                        text-xs px-2 py-1 rounded-full transition-colors
                        ${theme === 'cyberpunk' ? 'bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 border border-neon-purple/30' :
                          theme === 'dark' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' :
                          'bg-gray-200 text-gray-700 hover:bg-gray-300'}
                      `}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className={`
              p-4 border-t
              ${theme === 'cyberpunk' ? 'border-neon-purple/30 bg-black/50' :
                theme === 'dark' ? 'border-gray-600 bg-gray-700' :
                'border-gray-200 bg-gray-50'}
            `}>
              <div className="flex space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask about Jonathan..."
                  className={`
                    flex-1 px-3 py-2 rounded-lg text-sm transition-all duration-300 focus:outline-none focus:ring-2
                    ${theme === 'cyberpunk' ? 
                      'bg-black/50 border border-neon-purple/30 text-white focus:ring-neon-purple/50 placeholder-gray-500' :
                      theme === 'dark' ? 
                      'bg-gray-800 border border-gray-600 text-white focus:ring-purple-500 placeholder-gray-400' :
                      'bg-white border border-gray-300 text-gray-900 focus:ring-purple-500 placeholder-gray-500'}
                  `}
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  className={`
                    p-2 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                    ${theme === 'cyberpunk' ? 
                      'bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 border border-neon-purple/30' :
                      theme === 'dark' ?
                      'bg-purple-600 hover:bg-purple-700 text-white' :
                      'bg-purple-500 hover:bg-purple-600 text-white'}
                  `}
                >
                  <FaPaperPlane className="text-sm" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default AIAssistant