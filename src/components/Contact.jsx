import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaPaperPlane, FaTwitter, FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

const Contact = () => {
  const sectionRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const socialLinks = [
    { icon: FaGithub, label: 'GitHub', url: 'https://github.com/anonymouswhite07', color: '#333' },
    { icon: FaLinkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/jonathanS', color: '#0077B5' },
    { icon: FaTwitter, label: 'Twitter', url: 'https://twitter.com/jonathanS', color: '#1DA1F2' }
  ]

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: 'jonathanimmanueo07@gmail.com' },
    { icon: FaPhone, label: 'Phone', value: '+91 6381716235' },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Tamil Nadu, India' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    playSound('hover')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    playSound('click')

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success')
      setIsSubmitting(false)
      setFormData({ name: '', email: '', message: '' })
      playSound('success')
      
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 2000)
  }

  const handleSocialClick = (url) => {
    playSound('click')
    window.open(url, '_blank')
  }

  return (
    <section 
      id="contact"
      ref={sectionRef}
      className={`
        min-h-screen py-20 relative overflow-hidden
        ${theme === 'dark' ? 'bg-gradient-to-br from-black via-gray-900 to-gray-800' : 
          theme === 'light' ? 'bg-gradient-to-br from-gray-50 via-white to-blue-50' :
          'bg-gradient-to-br from-cyber-darker via-black to-cyber-blue'}
      `}
    >
      {/* Background Effects */}
      {theme === 'cyberpunk' && (
        <>
          <div className="absolute inset-0 cyber-grid opacity-5" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neon-purple/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-neon-pink/10 rounded-full blur-3xl animate-pulse" />
        </>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1 }}
        >
          <h2 className={`
            text-4xl md:text-5xl font-bold mb-6
            ${theme === 'cyberpunk' ? 'neon-text font-orbitron' : 
              theme === 'dark' ? 'text-white' : 'text-gray-900'}
          `}>
            The End... Or The Beginning?
          </h2>
          <p className={`
            text-lg md:text-xl max-w-3xl mx-auto
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}>
            Thank you for experiencing my journey. If you'd like to collaborate, have questions, 
            or just want to connect, I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h3 className={`
              text-2xl font-bold mb-6
              ${theme === 'cyberpunk' ? 'text-neon-blue font-orbitron' : 
                theme === 'dark' ? 'text-white' : 'text-gray-900'}
            `}>
              Send Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label className={`
                  block text-sm font-medium mb-2
                  ${theme === 'cyberpunk' ? 'text-neon-purple' : 
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}
                `}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className={`
                    w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2
                    ${theme === 'cyberpunk' ? 
                      'bg-black/50 border border-neon-blue/30 text-white focus:ring-neon-blue/50 neon-border' :
                      theme === 'dark' ? 
                      'bg-gray-800 border border-gray-600 text-white focus:ring-blue-500' :
                      'bg-white border border-gray-300 text-gray-900 focus:ring-blue-500'}
                  `}
                  placeholder="Your Name"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className={`
                  block text-sm font-medium mb-2
                  ${theme === 'cyberpunk' ? 'text-neon-purple' : 
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}
                `}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className={`
                    w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2
                    ${theme === 'cyberpunk' ? 
                      'bg-black/50 border border-neon-blue/30 text-white focus:ring-neon-blue/50 neon-border' :
                      theme === 'dark' ? 
                      'bg-gray-800 border border-gray-600 text-white focus:ring-blue-500' :
                      'bg-white border border-gray-300 text-gray-900 focus:ring-blue-500'}
                  `}
                  placeholder="your@email.com"
                />
              </div>

              {/* Message Input */}
              <div>
                <label className={`
                  block text-sm font-medium mb-2
                  ${theme === 'cyberpunk' ? 'text-neon-purple' : 
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}
                `}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className={`
                    w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 resize-none
                    ${theme === 'cyberpunk' ? 
                      'bg-black/50 border border-neon-blue/30 text-white focus:ring-neon-blue/50 neon-border' :
                      theme === 'dark' ? 
                      'bg-gray-800 border border-gray-600 text-white focus:ring-blue-500' :
                      'bg-white border border-gray-300 text-gray-900 focus:ring-blue-500'}
                  `}
                  placeholder="Your message..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className={`
                  w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2
                  ${theme === 'cyberpunk' ? 
                    'bg-gradient-to-r from-neon-blue to-neon-purple text-black neon-border hover:animate-glow disabled:opacity-50' :
                    theme === 'dark' ?
                    'bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50' :
                    'bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50'}
                  hover:scale-105 disabled:cursor-not-allowed disabled:hover:scale-100
                `}
                whileHover={!isSubmitting ? { scale: 1.05 } : {}}
                whileTap={!isSubmitting ? { scale: 0.95 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <motion.div
                  className={`
                    p-4 rounded-lg text-center
                    ${theme === 'cyberpunk' ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' :
                      'bg-green-100 text-green-800 border border-green-200'}
                  `}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="space-y-8"
          >
            {/* Contact Information */}
            <div>
              <h3 className={`
                text-2xl font-bold mb-6
                ${theme === 'cyberpunk' ? 'text-neon-blue font-orbitron' : 
                  theme === 'dark' ? 'text-white' : 'text-gray-900'}
              `}>
                Get In Touch
              </h3>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`
                        p-3 rounded-lg
                        ${theme === 'cyberpunk' ? 'bg-neon-blue/20 border border-neon-blue/30' :
                          theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}
                      `}>
                        <Icon className={`
                          text-lg
                          ${theme === 'cyberpunk' ? 'text-neon-blue' : 
                            theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}
                        `} />
                      </div>
                      <div>
                        <div className={`
                          text-sm font-medium
                          ${theme === 'cyberpunk' ? 'text-neon-purple' : 
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
                        `}>
                          {info.label}
                        </div>
                        <div className={`
                          ${theme === 'cyberpunk' ? 'text-white' : 
                            theme === 'dark' ? 'text-white' : 'text-gray-900'}
                        `}>
                          {info.value}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className={`
                text-xl font-bold mb-4
                ${theme === 'cyberpunk' ? 'text-neon-purple font-orbitron' : 
                  theme === 'dark' ? 'text-white' : 'text-gray-900'}
              `}>
                Connect With Me
              </h4>

              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleSocialClick(social.url)}
                      className={`
                        p-4 rounded-lg transition-all duration-300 flex flex-col items-center space-y-2 group
                        ${theme === 'cyberpunk' ? 
                          'bg-black/50 border border-neon-blue/30 hover:border-neon-purple/50 neon-border' :
                          theme === 'dark' ? 
                          'bg-gray-800 hover:bg-gray-700' :
                          'bg-white hover:bg-gray-50 shadow-lg hover:shadow-xl'}
                      `}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon 
                        className={`
                          text-2xl transition-colors duration-300
                          ${theme === 'cyberpunk' ? 'text-neon-blue group-hover:text-neon-purple' :
                            theme === 'dark' ? 'text-gray-400 group-hover:text-white' :
                            'text-gray-600 group-hover:text-gray-900'}
                        `}
                        style={{ color: theme === 'light' ? social.color : undefined }}
                      />
                      <span className={`
                        text-sm font-medium
                        ${theme === 'cyberpunk' ? 'text-gray-300 group-hover:text-white' :
                          theme === 'dark' ? 'text-gray-400 group-hover:text-white' :
                          'text-gray-600 group-hover:text-gray-900'}
                      `}>
                        {social.label}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Call to Action */}
            <div className={`
              p-6 rounded-lg
              ${theme === 'cyberpunk' ? 'bg-black/50 border border-neon-blue/30 neon-border' :
                theme === 'dark' ? 'bg-gray-800' : 'bg-blue-50'}
            `}>
              <h4 className={`
                text-lg font-bold mb-2
                ${theme === 'cyberpunk' ? 'text-neon-blue' : 
                  theme === 'dark' ? 'text-white' : 'text-gray-900'}
              `}>
                Ready to Start Something Amazing?
              </h4>
              <p className={`
                text-sm mb-4
                ${theme === 'cyberpunk' ? 'text-gray-300' : 
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
              `}>
                I'm always excited to work on new projects and collaborate with talented individuals.
              </p>
              <motion.button
                className={`
                  w-full py-2 px-4 rounded-lg font-medium transition-all duration-300
                  ${theme === 'cyberpunk' ? 
                    'bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 border border-neon-purple/30' :
                    theme === 'dark' ?
                    'bg-blue-600 hover:bg-blue-700 text-white' :
                    'bg-blue-500 hover:bg-blue-600 text-white'}
                `}
                onClick={() => {
                  playSound('click')
                  document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Back to Top
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-gray-600/30"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <p className={`
            ${theme === 'cyberpunk' ? 'text-gray-400' : 
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
          `}>
            © 2026 Jonathan S. All rights reserved. Built with React, Tailwind CSS, and lots of ☕
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact