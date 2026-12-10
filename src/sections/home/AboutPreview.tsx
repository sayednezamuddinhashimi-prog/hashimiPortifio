import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Code, Database, Network, Cpu } from 'lucide-react'
import useScrollReveal from '../../hooks/useScrollReveal'

const AboutPreview = () => {
  const { ref, isInView } = useScrollReveal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const interests = [
    { icon: Code, title: 'Programming', description: 'Building efficient and elegant solutions' },
    { icon: Database, title: 'Data Science', description: 'Exploring machine learning and analytics' },
    { icon: Network, title: 'Networking', description: 'Understanding system architecture' },
    { icon: Cpu, title: 'Software Projects', description: 'Creating practical applications' },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-violet rounded-full blur-3xl" />
      </div>

      <div className="section-container px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mx-auto rounded-full" />
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left - Text Content */}
            <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
              <p className="text-base md:text-lg text-text-secondary leading-relaxed text-justify">
                I'm a <span className="text-accent-blue font-semibold">Computer Science student</span> with a deep passion for programming and software development. My journey began with curiosity about how technology works, and it has evolved into a commitment to building practical, user-friendly solutions.
              </p>

              <p className="text-base md:text-lg text-text-secondary leading-relaxed text-justify">
                I specialize in <span className="text-accent-violet font-semibold">web development</span> and have a growing interest in <span className="text-accent-blue font-semibold">Data Science</span> and <span className="text-accent-violet font-semibold">Networking</span>. I believe in continuous learning and applying knowledge to create meaningful software projects.
              </p>

              <p className="text-base md:text-lg text-text-secondary leading-relaxed text-justify">
                Whether it's developing web applications, analyzing data, or understanding network systems, I'm driven by the desire to solve real-world problems through technology.
              </p>

              <motion.div variants={itemVariants} className="pt-4">
                <Link to="/about">
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-md hover:bg-accent-blue/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                    <span>Discover More About Me</span>
                    <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Interest Cards */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3 md:gap-4">
              {interests.map((interest) => {
                const Icon = interest.icon
                return (
                  <motion.div
                    key={interest.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.3 + interests.indexOf(interest) * 0.1 }}
                    className="glass-card p-4 md:p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-3 md:mb-4">
                      <Icon className="text-accent-blue" size={20} />
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-text-primary mb-2">{interest.title}</h3>
                    <p className="text-xs md:text-sm text-text-secondary">{interest.description}</p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutPreview
