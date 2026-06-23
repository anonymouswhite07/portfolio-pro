import React, { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaDownload, FaEye, FaFilePdf } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const Resume = () => {
  const sectionRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const handleDownload = () => {
    playSound('success')
    // In a real implementation, this would download the actual PDF
    const link = document.createElement('a')
    link.href = '/resume.pdf' // This would be the actual resume file
    link.download = 'Jonathan_S_Resume.pdf'
    link.click()
  }

  const handleView = () => {
    playSound('click')
    // In a real implementation, this would open the PDF in a new tab
    window.open('/resume.pdf', '_blank')
  }

  return (
    <section 
      id="resume"
      ref={sectionRef}
      className={`
        min-h-screen py-20 flex items-center justify-center relative overflow-hidden
        ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' : 
          theme === 'light' ? 'bg-gradient-to-br from-blue-50 via-white to-purple-50' :
          'bg-gradient-to-br from-cyber-dark via-cyber-darker to-black'}
      `}
    >
      {/* Background Effects */}
      {theme === 'cyberpunk' && (
        <>
          <div className="absolute inset-0 cyber-grid opacity-10" />
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-neon-purple/10 rounded-full blur-3xl animate-pulse" />
        </>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1 }}
        >
          {/* Section Header */}
          <h2 className={`
            text-4xl md:text-5xl font-bold mb-6
            ${theme === 'cyberpunk' ? 'neon-text font-orbitron' : 
              theme === 'dark' ? 'text-white' : 'text-gray-900'}
          `}>
            Resume
          </h2>
          
          <p className={`
            text-lg md:text-xl mb-12 max-w-2xl mx-auto
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}>
            Download my resume to get a comprehensive overview of my experience, skills, and achievements.
          </p>

          {/* Resume Preview Card */}
          <motion.div
            className={`
              relative mx-auto mb-12 max-w-md
              ${theme === 'cyberpunk' ? 
                'bg-black/50 border border-neon-blue/30 neon-border' :
                theme === 'dark' ? 
                'bg-gray-800 border border-gray-700' :
                'bg-white border border-gray-200 shadow-xl'}
              rounded-xl overflow-hidden backdrop-blur-sm
            `}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Preview Image */}
            <div className={`
              relative h-96 bg-gradient-to-br flex items-center justify-center
              ${theme === 'cyberpunk' ? 'from-cyber-dark to-cyber-blue' :
                theme === 'dark' ? 'from-gray-700 to-gray-800' :
                'from-gray-100 to-gray-200'}
            `}>
              {/* Mock Resume Content */}
              <div className="absolute inset-4 bg-white rounded-lg shadow-inner p-4 text-xs text-gray-800 overflow-hidden">
                <div className="border-b pb-2 mb-2">
                  <div className="font-bold text-lg">Jonathan S</div>
                  <div className="text-blue-600">Full Stack Intern</div>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="font-semibold">Experience</div>
                    <div className="text-xs">Flutter Intern @ Imagecon</div>
                  </div>
                  <div>
                    <div className="font-semibold">Skills</div>
                    <div className="text-xs">Python, Java, JavaScript, AI/ML...</div>
                  </div>
                  <div>
                    <div className="font-semibold">Education</div>
                    <div className="text-xs">B.Tech Information Technology</div>
                  </div>
                </div>
              </div>

              {/* PDF Icon Overlay */}
              <div className={`
                absolute top-4 right-4 p-2 rounded-full
                ${theme === 'cyberpunk' ? 'bg-neon-blue/20 border border-neon-blue/50' :
                  'bg-red-100 border border-red-200'}
              `}>
                <FaFilePdf className={`
                  text-lg
                  ${theme === 'cyberpunk' ? 'text-neon-blue' : 'text-red-600'}
                `} />
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-6">
              <h3 className={`
                text-xl font-bold mb-2
                ${theme === 'cyberpunk' ? 'text-neon-blue font-orbitron' : 
                  theme === 'dark' ? 'text-white' : 'text-gray-900'}
              `}>
                Jonathan_S_Resume.pdf
              </h3>
              <p className={`
                text-sm mb-4
                ${theme === 'cyberpunk' ? 'text-gray-300' : 
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
              `}>
                Last updated: June 2026 • 1 page
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* Download Button */}
                <motion.button
                  onClick={handleDownload}
                  className={`
                    w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2
                    ${theme === 'cyberpunk' ? 
                      'bg-gradient-to-r from-neon-blue to-neon-purple text-black neon-border hover:animate-glow' :
                      theme === 'dark' ?
                      'bg-blue-600 hover:bg-blue-700 text-white' :
                      'bg-blue-500 hover:bg-blue-600 text-white'}
                    hover:scale-105 hover:shadow-lg transform
                  `}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaDownload />
                  <span>Download Resume</span>
                </motion.button>

                {/* View Button */}
                <motion.button
                  onClick={handleView}
                  className={`
                    w-full py-2 px-6 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 border
                    ${theme === 'cyberpunk' ? 
                      'border-neon-purple text-neon-purple hover:bg-neon-purple/10' :
                      theme === 'dark' ?
                      'border-gray-600 text-gray-300 hover:bg-gray-700' :
                      'border-gray-400 text-gray-700 hover:bg-gray-50'}
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaEye />
                  <span>View Online</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className={`
              p-4 rounded-lg
              ${theme === 'cyberpunk' ? 'bg-black/30 border border-neon-blue/20' :
                theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/50'}
            `}>
              <div className={`
                text-2xl font-bold
                ${theme === 'cyberpunk' ? 'text-neon-green' : 
                  theme === 'dark' ? 'text-green-400' : 'text-green-600'}
              `}>
                5+
              </div>
              <div className={`
                text-sm
                ${theme === 'cyberpunk' ? 'text-gray-300' : 
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
              `}>
                Projects Built
              </div>
            </div>

            <div className={`
              p-4 rounded-lg
              ${theme === 'cyberpunk' ? 'bg-black/30 border border-neon-purple/20' :
                theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/50'}
            `}>
              <div className={`
                text-2xl font-bold
                ${theme === 'cyberpunk' ? 'text-neon-purple' : 
                  theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}
              `}>
                3
              </div>
              <div className={`
                text-sm
                ${theme === 'cyberpunk' ? 'text-gray-300' : 
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
              `}>
                Certifications
              </div>
            </div>

            <div className={`
              p-4 rounded-lg
              ${theme === 'cyberpunk' ? 'bg-black/30 border border-neon-pink/20' :
                theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/50'}
            `}>
              <div className={`
                text-2xl font-bold
                ${theme === 'cyberpunk' ? 'text-neon-pink' : 
                  theme === 'dark' ? 'text-pink-400' : 'text-pink-600'}
              `}>
                10+
              </div>
              <div className={`
                text-sm
                ${theme === 'cyberpunk' ? 'text-gray-300' : 
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
              `}>
                Technologies Used
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <p className={`
              text-lg mb-6
              ${theme === 'cyberpunk' ? 'text-neon-blue' : 
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
            `}>
              Ready to discuss opportunities?
            </p>
            
            <motion.button
              className={`
                inline-flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-300
                ${theme === 'cyberpunk' ? 
                  'bg-gradient-to-r from-neon-green to-neon-yellow text-black neon-border hover:animate-glow' :
                  theme === 'dark' ?
                  'bg-green-600 hover:bg-green-700 text-white' :
                  'bg-green-500 hover:bg-green-600 text-white'}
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
        </motion.div>
      </div>
    </section>
  )
}

export default Resume