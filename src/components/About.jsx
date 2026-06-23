import React, { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaCode, FaRocket, FaLightbulb, FaTrophy, FaGraduationCap } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const journeySteps = [
    {
      year: '2022',
      title: 'Foundation Years',
      description: 'Completed HSE at Govt.Hr.Sec School, Vembadithalam. Discovered a passion for programming with HTML, CSS, and early Python projects.',
      icon: FaGraduationCap,
      color: 'from-blue-500 to-purple-600'
    },
    {
      year: '2024',
      title: 'B.Tech Journey Begins',
      description: 'Started B.Tech in Information Technology at Gnanamani College of Technology. Dove deep into Java, C++, and full-stack development.',
      icon: FaCode,
      color: 'from-purple-500 to-pink-600'
    },
    {
      year: '2024',
      title: 'Flutter Internship',
      description: 'Joined Imagecon as a Flutter Intern. Built a full-stack movie ticket booking app with real-time seat selection and responsive design.',
      icon: FaRocket,
      color: 'from-pink-500 to-red-600'
    },
    {
      year: '2025',
      title: 'AI & ML Projects',
      description: 'Built SimplyCV (AI Resume Builder), SafeHer AI (personal safety system), and MailShield (AI email filtering). Earned Microsoft Azure & MongoDB certifications.',
      icon: FaLightbulb,
      color: 'from-red-500 to-orange-600'
    },
    {
      year: '2026',
      title: 'Present & Beyond',
      description: 'Pursuing B.Tech while building innovative full-stack and AI-powered applications. Focused on TensorFlow, Scikit-learn, and modern web technologies.',
      icon: FaTrophy,
      color: 'from-orange-500 to-yellow-600'
    }
  ]

  useEffect(() => {
    if (isInView) {
      const timeline = timelineRef.current
      const timelineItems = timeline.querySelectorAll('.timeline-item')

      // Animate timeline items one by one
      gsap.fromTo(timelineItems, 
        {
          opacity: 0,
          x: -50,
          scale: 0.8
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: timeline,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )

      // Animate the connecting line
      gsap.fromTo('.timeline-line',
        {
          scaleY: 0,
          transformOrigin: 'top'
        },
        {
          scaleY: 1,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: timeline,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )
    }
  }, [isInView])

  const handleTimelineItemClick = (index) => {
    playSound('click')
    // Add any additional interaction logic here
  }

  return (
    <section 
      id="about"
      ref={sectionRef}
      className={`
        min-h-screen py-20 relative overflow-hidden
        ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 
          theme === 'light' ? 'bg-gradient-to-br from-gray-50 via-white to-gray-100' :
          'bg-gradient-to-br from-cyber-darker via-cyber-dark to-cyber-blue'}
      `}
    >
      {/* Background Elements */}
      {theme === 'cyberpunk' && (
        <>
          <div className="absolute inset-0 cyber-grid opacity-10" />
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-blue/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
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
            Jonathan S's Journey
          </h2>
          <p className={`
            text-lg md:text-xl max-w-3xl mx-auto
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}>
            From a curious student to a full-stack developer and AI enthusiast — 
            explore the milestones that shaped my journey in tech.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Connecting Line */}
          <div className={`
            timeline-line absolute left-8 md:left-1/2 transform md:-translate-x-1/2 
            w-1 h-full
            ${theme === 'cyberpunk' ? 'bg-gradient-to-b from-neon-blue via-neon-purple to-neon-pink' :
              theme === 'dark' ? 'bg-gradient-to-b from-blue-500 to-purple-600' :
              'bg-gradient-to-b from-blue-400 to-purple-500'}
          `} />

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-16">
            {journeySteps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={step.year}
                  className={`
                    timeline-item relative flex items-center
                    ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}
                    cursor-pointer group
                  `}
                  onClick={() => handleTimelineItemClick(index)}
                  whileHover={{ scale: 1.02 }}
                  onMouseEnter={() => playSound('hover')}
                >
                  {/* Content Card */}
                  <div className={`
                    w-full md:w-5/12 ml-16 md:ml-0 p-6 rounded-xl transition-all duration-300
                    ${theme === 'cyberpunk' ? 
                      'bg-black/50 border border-neon-blue/30 neon-border group-hover:border-neon-purple/50' :
                      theme === 'dark' ? 
                      'bg-gray-800 border border-gray-700 group-hover:border-blue-500' :
                      'bg-white border border-gray-200 group-hover:border-blue-400 shadow-lg group-hover:shadow-xl'
                    }
                    backdrop-blur-sm group-hover:backdrop-blur-md
                  `}>
                    <div className="flex items-start space-x-4">
                      <div className={`
                        p-3 rounded-lg flex-shrink-0
                        ${theme === 'cyberpunk' ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20' :
                          `bg-gradient-to-r ${step.color} opacity-10 group-hover:opacity-20`}
                      `}>
                        <Icon className={`
                          text-2xl
                          ${theme === 'cyberpunk' ? 'text-neon-blue group-hover:text-neon-purple' :
                            theme === 'dark' ? 'text-blue-400 group-hover:text-purple-400' :
                            'text-blue-600 group-hover:text-purple-600'}
                        `} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className={`
                            text-xl font-bold
                            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
                              theme === 'dark' ? 'text-white' : 'text-gray-900'}
                          `}>
                            {step.title}
                          </h3>
                          <span className={`
                            px-2 py-1 text-xs font-mono rounded
                            ${theme === 'cyberpunk' ? 'bg-neon-purple/20 text-neon-purple' :
                              theme === 'dark' ? 'bg-blue-900/50 text-blue-300' :
                              'bg-blue-100 text-blue-600'}
                          `}>
                            {step.year}
                          </span>
                        </div>
                        <p className={`
                          ${theme === 'cyberpunk' ? 'text-gray-300' : 
                            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
                        `}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className={`
                    absolute left-8 md:left-1/2 transform md:-translate-x-1/2 
                    w-4 h-4 rounded-full border-4 
                    ${theme === 'cyberpunk' ? 
                      'bg-neon-blue border-black group-hover:bg-neon-purple group-hover:animate-glow' :
                      theme === 'dark' ? 
                      'bg-blue-500 border-gray-900 group-hover:bg-purple-500' :
                      'bg-blue-500 border-white group-hover:bg-purple-500'}
                    transition-all duration-300 z-10
                  `} />

                  {/* Year Badge (Mobile) */}
                  <div className={`
                    md:hidden absolute left-0 top-0 px-2 py-1 text-xs font-mono rounded
                    ${theme === 'cyberpunk' ? 'bg-neon-purple/20 text-neon-purple' :
                      theme === 'dark' ? 'bg-blue-900/50 text-blue-300' :
                      'bg-blue-100 text-blue-600'}
                  `}>
                    {step.year}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.button
            className={`
              inline-flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-300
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
              document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discover My Skills
            <FaRocket className="ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default About