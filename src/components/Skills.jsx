import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaNode, FaPython, FaCode,
  FaGitAlt, FaFigma, FaDatabase, FaMobile, FaServer, FaPalette 
} from 'react-icons/fa'
import { SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiDocker, SiKubernetes } from 'react-icons/si'
import { useTheme } from '../context/ThemeContext'
import { useSound } from '../context/SoundContext'

gsap.registerPlugin(ScrollTrigger)

const Skills = () => {
  const sectionRef = useRef(null)
  const skillsRef = useRef(null)
  const { theme } = useTheme()
  const { playSound } = useSound()
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [animatedSkills, setAnimatedSkills] = useState(new Set())

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaMobile,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Java', level: 85, icon: FaJs, color: '#ED8B00' },
        { name: 'Python', level: 88, icon: FaPython, color: '#3776AB' },
        { name: 'JavaScript', level: 85, icon: FaJs, color: '#F7DF1E' },
        { name: 'C / C++', level: 80, icon: FaCode, color: '#00599C' },
        { name: 'HTML5', level: 92, icon: FaHtml5, color: '#E34F26' },
        { name: 'CSS3', level: 88, icon: FaCss3Alt, color: '#1572B6' },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: FaServer,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'TensorFlow', level: 78, icon: FaDatabase, color: '#FF6F00' },
        { name: 'Scikit-learn', level: 80, icon: FaPython, color: '#F7931E' },
        { name: 'Machine Learning', level: 82, icon: FaDatabase, color: '#4DB33D' },
        { name: 'Artificial Intelligence', level: 80, icon: FaDatabase, color: '#6C63FF' },
      ]
    },
    {
      title: 'Frameworks & Tools',
      icon: FaPalette,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Flutter', level: 82, icon: FaMobile, color: '#02569B' },
        { name: 'React Native', level: 78, icon: FaReact, color: '#61DAFB' },
        { name: 'Next.js', level: 80, icon: FaReact, color: '#000000' },
        { name: 'MongoDB', level: 82, icon: SiMongodb, color: '#47A248' },
        { name: 'Git', level: 85, icon: FaGitAlt, color: '#F05032' },
      ]
    }
  ]

  useEffect(() => {
    if (isInView) {
      // Animate skill categories
      gsap.fromTo('.skill-category',
        {
          opacity: 0,
          y: 50,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )

      // Animate skill bars with intersection observer
      const observerOptions = {
        threshold: 0.7,
        rootMargin: '-50px'
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const skillElement = entry.target
            const skillName = skillElement.dataset.skill
            
            if (!animatedSkills.has(skillName)) {
              setAnimatedSkills(prev => new Set([...prev, skillName]))
              
              const progressBar = skillElement.querySelector('.skill-progress')
              const level = parseInt(skillElement.dataset.level)
              
              gsap.fromTo(progressBar,
                { width: '0%' },
                { 
                  width: `${level}%`, 
                  duration: 2,
                  ease: "power2.out",
                  delay: 0.3
                }
              )

              playSound('hover')
            }
          }
        })
      }, observerOptions)

      document.querySelectorAll('.skill-item').forEach(skill => {
        observer.observe(skill)
      })

      return () => observer.disconnect()
    }
  }, [isInView, animatedSkills, playSound])

  const handleSkillHover = (skillName) => {
    playSound('hover')
  }

  const handleCategoryClick = (categoryTitle) => {
    playSound('click')
    // Add any category-specific interaction
  }

  return (
    <section 
      id="skills"
      ref={sectionRef}
      className={`
        min-h-screen py-20 relative overflow-hidden
        ${theme === 'dark' ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-black' : 
          theme === 'light' ? 'bg-gradient-to-br from-white via-gray-50 to-blue-50' :
          'bg-gradient-to-br from-cyber-dark via-cyber-darker to-black'}
      `}
    >
      {/* Background Effects */}
      {theme === 'cyberpunk' && (
        <>
          <div className="absolute inset-0 cyber-grid opacity-5" />
          <div className="absolute top-1/3 left-1/5 w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/5 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-2/3 left-2/3 w-64 h-64 bg-neon-pink/10 rounded-full blur-3xl animate-pulse" />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            Powers & Tools
          </h2>
          <p className={`
            text-lg md:text-xl max-w-3xl mx-auto
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}>
            My expertise spans a wide range of technologies, allowing me to craft innovative and effective web solutions. 
            Here's a glimpse into my digital arsenal.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div ref={skillsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon

            return (
              <motion.div
                key={category.title}
                className={`
                  skill-category p-6 rounded-xl cursor-pointer transition-all duration-500
                  ${theme === 'cyberpunk' ? 
                    'bg-black/50 border border-neon-blue/30 neon-border hover:border-neon-purple/50 hover:animate-glow' :
                    theme === 'dark' ? 
                    'bg-gray-800/80 border border-gray-700 hover:border-blue-500 backdrop-blur-sm' :
                    'bg-white/80 border border-gray-200 hover:border-blue-400 shadow-lg hover:shadow-xl backdrop-blur-sm'
                  }
                  hover:scale-105 group
                `}
                onClick={() => handleCategoryClick(category.title)}
                whileHover={{ y: -5 }}
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`
                    p-3 rounded-lg
                    ${theme === 'cyberpunk' ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20' :
                      `bg-gradient-to-r ${category.color} opacity-20 group-hover:opacity-30`}
                  `}>
                    <CategoryIcon className={`
                      text-2xl
                      ${theme === 'cyberpunk' ? 'text-neon-blue group-hover:text-neon-purple' :
                        theme === 'dark' ? 'text-blue-400 group-hover:text-purple-400' :
                        'text-blue-600 group-hover:text-purple-600'}
                    `} />
                  </div>
                  <h3 className={`
                    text-xl font-bold
                    ${theme === 'cyberpunk' ? 'text-neon-blue font-orbitron' : 
                      theme === 'dark' ? 'text-white' : 'text-gray-900'}
                  `}>
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon
                    const isAnimated = animatedSkills.has(skill.name)

                    return (
                      <div
                        key={skill.name}
                        className="skill-item"
                        data-skill={skill.name}
                        data-level={skill.level}
                        onMouseEnter={() => handleSkillHover(skill.name)}
                      >
                        {/* Skill Header */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <SkillIcon 
                              className="text-lg"
                              style={{ color: theme === 'cyberpunk' ? '#00f0ff' : skill.color }}
                            />
                            <span className={`
                              font-medium
                              ${theme === 'cyberpunk' ? 'text-white' : 
                                theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}
                            `}>
                              {skill.name}
                            </span>
                          </div>
                          <span className={`
                            text-sm font-mono
                            ${theme === 'cyberpunk' ? 'text-neon-purple' : 
                              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}
                          `}>
                            {isAnimated ? `${skill.level}%` : '0%'}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className={`
                          skill-bar relative h-2 rounded-full overflow-hidden
                          ${theme === 'cyberpunk' ? 'bg-gray-800 neon-border' :
                            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}
                        `}>
                          <div
                            className={`
                              skill-progress absolute top-0 left-0 h-full rounded-full transition-all duration-300
                              ${theme === 'cyberpunk' ? 
                                'bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink' :
                                `bg-gradient-to-r ${category.color}`}
                            `}
                            style={{ width: '0%' }}
                          />
                          
                          {/* Glow Effect */}
                          {theme === 'cyberpunk' && isAnimated && (
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/50 via-neon-purple/50 to-neon-pink/50 blur-sm animate-pulse" />
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Category Stats */}
                <div className="mt-6 pt-4 border-t border-gray-600/30">
                  <div className="flex justify-between text-sm">
                    <span className={`
                      ${theme === 'cyberpunk' ? 'text-gray-400' : 
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}
                    `}>
                      Skills: {category.skills.length}
                    </span>
                    <span className={`
                      ${theme === 'cyberpunk' ? 'text-neon-green' : 
                        theme === 'dark' ? 'text-green-400' : 'text-green-600'}
                    `}>
                      Avg: {Math.round(category.skills.reduce((sum, skill) => sum + skill.level, 0) / category.skills.length)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <p className={`
            text-lg mb-8
            ${theme === 'cyberpunk' ? 'text-neon-blue' : 
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}
          `}>
            Always learning, always evolving. I stay up-to-date with the latest technologies and best practices.
          </p>
          
          <motion.button
            className={`
              inline-flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-300
              ${theme === 'cyberpunk' ? 
                'bg-gradient-to-r from-neon-purple to-neon-pink text-black neon-border hover:animate-glow' :
                theme === 'dark' ?
                'bg-purple-600 hover:bg-purple-700 text-white' :
                'bg-purple-500 hover:bg-purple-600 text-white'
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
            See My Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills