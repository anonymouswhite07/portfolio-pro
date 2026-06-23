import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { FaExternalLinkAlt, FaGithub, FaPlay, FaTimes, FaRocket, FaStar } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const Projects = () => {
  const sectionRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'SimplyCV',
      subtitle: 'AI Resume Builder',
      description: 'Built an AI-powered resume builder with ATS optimization and integrated job tracking system. Features a kanban-style job tracker to manage applications across stages (Applied, Interview, Offer) and ATS-friendly resume generation.',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tags: ['JavaScript', 'Next.js', 'AI Tools', 'MongoDB'],
      demoUrl: '#',
      githubUrl: 'https://github.com/anonymouswhite07',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'SafeHer AI',
      subtitle: 'AI-Based Personal Safety System',
      description: 'Developed an AI-based personal safety system with intelligent alert mechanisms. Implemented real-time monitoring features to enhance user security with scalable and responsive design for critical safety use cases.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tags: ['React Native', 'AI', 'Machine Learning'],
      demoUrl: '#',
      githubUrl: 'https://github.com/anonymouswhite07',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'MailShield',
      subtitle: 'AI Email Filtering System',
      description: 'Built an AI-driven email filtering system to detect phishing and malicious content. Implemented machine learning models for classification and threat detection, improving email security by automating spam and fraud detection.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tags: ['Python', 'Scikit-learn', 'Machine Learning'],
      demoUrl: '#',
      githubUrl: 'https://github.com/anonymouswhite07',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'XO Game',
      subtitle: 'Interactive Tic-Tac-Toe',
      description: 'Developed an interactive Tic-Tac-Toe (XO) game with optimized game logic and a user-friendly interface designed for smooth gameplay experience across devices.',
      image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tags: ['React Native'],
      demoUrl: '#',
      githubUrl: 'https://github.com/anonymouswhite07',
      status: 'Completed'
    }
  ]

  useEffect(() => {
    if (isInView) {
      gsap.fromTo('.project-card',
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
      )
    }
  }, [isInView])

  const openModal = (project) => {
    playSound('click')
    setSelectedProject(project)
  }

  const closeModal = () => {
    playSound('click')
    setSelectedProject(null)
  }

  return (
    <section id="projects" ref={sectionRef} className={`min-h-screen py-20 relative overflow-hidden ${theme === 'dark' ? 'bg-gradient-to-br from-black via-gray-900 to-gray-800' : theme === 'light' ? 'bg-gradient-to-br from-gray-50 via-white to-blue-50' : 'bg-gradient-to-br from-cyber-darker via-black to-cyber-blue'}`}>
      {theme === 'cyberpunk' && (
        <>
          <div className="absolute inset-0 cyber-grid opacity-5" />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl animate-pulse" />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 1 }}>
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${theme === 'cyberpunk' ? 'neon-text font-orbitron' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Missions Completed
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${theme === 'cyberpunk' ? 'text-neon-blue' : theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Explore the missions I've successfully completed, each a testament to my skills and dedication.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={`project-card group cursor-pointer ${theme === 'cyberpunk' ? 'bg-black/50 border border-neon-blue/30 neon-border hover:border-neon-purple/50' : theme === 'dark' ? 'bg-gray-800/80 border border-gray-700 hover:border-blue-500' : 'bg-white border border-gray-200 hover:border-blue-400 shadow-lg hover:shadow-xl'} backdrop-blur-sm overflow-hidden rounded-xl`}
              onClick={() => openModal(project)}
              whileHover={{ y: -10, rotateY: 2, rotateX: 2 }}
              onMouseEnter={() => playSound('hover')}
            >
              <div className="relative overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaPlay className={`text-2xl ${theme === 'cyberpunk' ? 'text-neon-blue' : 'text-white'}`} />
                </div>
                <div className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {project.status}
                </div>
              </div>

              <div className="p-6">
                <h3 className={`text-xl font-bold mb-1 ${theme === 'cyberpunk' ? 'text-neon-blue font-orbitron' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>
                <p className={`text-sm mb-4 ${theme === 'cyberpunk' ? 'text-neon-purple' : theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                  {project.subtitle}
                </p>
                <p className={`text-sm mb-4 ${theme === 'cyberpunk' ? 'text-gray-300' : theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={`px-2 py-1 text-xs rounded-full ${theme === 'cyberpunk' ? 'bg-neon-blue/20 text-neon-blue' : theme === 'dark' ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-600'}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <button className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-300 ${theme === 'cyberpunk' ? 'bg-neon-blue/20 text-neon-blue hover:bg-neon-blue/30' : theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}>
                    <FaExternalLinkAlt className="inline mr-2" />Demo
                  </button>
                  <button className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-300 ${theme === 'cyberpunk' ? 'bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30' : theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-600 hover:bg-gray-700 text-white'}`}>
                    <FaGithub />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="text-center mt-16" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 1, delay: 1.5 }}>
          <motion.button
            className={`inline-flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${theme === 'cyberpunk' ? 'bg-gradient-to-r from-neon-pink to-neon-yellow text-black neon-border hover:animate-glow' : theme === 'dark' ? 'bg-pink-600 hover:bg-pink-700 text-white' : 'bg-pink-500 hover:bg-pink-600 text-white'} hover:scale-105`}
            onClick={() => {
              playSound('click')
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
          >
            Let's Work Together <FaRocket className="ml-2" />
          </motion.button>
        </motion.div>
      </div>

      {/* Simple Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal}>
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div className={`relative max-w-2xl w-full rounded-xl p-6 ${theme === 'cyberpunk' ? 'bg-black/90 border border-neon-blue/50' : theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`} initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
              <button className="absolute top-4 right-4 p-2 rounded-full" onClick={closeModal}>
                <FaTimes className={theme === 'cyberpunk' ? 'text-neon-pink' : 'text-gray-500'} />
              </button>
              <h2 className={`text-2xl font-bold mb-4 ${theme === 'cyberpunk' ? 'neon-text' : theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {selectedProject.title}
              </h2>
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-48 object-cover rounded-lg mb-4" />
              <p className={`mb-4 ${theme === 'cyberpunk' ? 'text-gray-300' : theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {selectedProject.description}
              </p>
              <div className="flex space-x-4">
                <button className={`flex-1 py-2 px-4 rounded-lg font-medium ${theme === 'cyberpunk' ? 'bg-neon-blue/20 text-neon-blue' : 'bg-blue-600 text-white'}`}>
                  View Demo
                </button>
                <button className={`flex-1 py-2 px-4 rounded-lg font-medium ${theme === 'cyberpunk' ? 'bg-neon-purple/20 text-neon-purple' : 'bg-gray-600 text-white'}`}>
                  View Code
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects