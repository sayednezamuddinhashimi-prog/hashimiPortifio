import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Sparkles, Zap, Code, Rocket } from 'lucide-react'
import useScrollReveal from '../../hooks/useScrollReveal'

const ContactCTA = () => {
  const { ref, isInView } = useScrollReveal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background-primary relative overflow-hidden">
      {/* Premium Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Mesh */}
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 20% 30%, var(--accent-blue), transparent 40%), radial-gradient(ellipse at 80% 70%, var(--accent-violet), transparent 40%), radial-gradient(ellipse at 50% 50%, var(--accent-cyan), transparent 30%)',
            backgroundSize: '300% 300%',
          }}
        />

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }} />
        </div>

        {/* Floating Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-accent-blue/30 to-accent-violet/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-accent-violet/30 to-accent-cyan/30 rounded-full blur-3xl"
        />
      </div>

      {/* Interactive Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Code Icon */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 hidden lg:block"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-blue/5 backdrop-blur-sm rounded-2xl border border-accent-blue/30 flex items-center justify-center">
            <Code className="text-accent-blue" size={24} />
          </div>
        </motion.div>

        {/* Rocket Icon */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 right-10 hidden lg:block"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-accent-violet/20 to-accent-violet/5 backdrop-blur-sm rounded-2xl border border-accent-violet/30 flex items-center justify-center">
            <Rocket className="text-accent-violet" size={24} />
          </div>
        </motion.div>

        {/* Zap Icon */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 right-20 hidden lg:block"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-accent-cyan/20 to-accent-cyan/5 backdrop-blur-sm rounded-xl border border-accent-cyan/30 flex items-center justify-center">
            <Zap className="text-accent-cyan" size={20} />
          </div>
        </motion.div>

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -40, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
            className="absolute w-3 h-3 rounded-full"
            style={{
              top: `${20 + i * 12}%`,
              left: `${10 + (i % 3) * 30}%`,
              background: i % 2 === 0 ? 'var(--accent-blue)' : 'var(--accent-violet)',
            }}
          />
        ))}
      </div>

      <div className="section-container px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-5xl mx-auto"
        >
          {/* Glass Card */}
          <motion.div
            className="bg-background-secondary/50 backdrop-blur-xl border border-border-light rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl relative overflow-hidden"
          >
            {/* Card Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-violet/5 pointer-events-none" />

            <div className="relative z-10">
              {/* Animated Icon */}
              <motion.div variants={itemVariants} className="mb-6 md:mb-8 flex justify-center">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-accent-blue/30 to-accent-violet/30 rounded-full flex items-center justify-center relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-full blur-xl" />
                  <Sparkles className="text-accent-blue relative z-10" size={36} />
                </motion.div>
              </motion.div>

              {/* Heading */}
              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-text-primary mb-4 md:mb-6 text-center"
              >
                Have an Idea?{' '}
                <motion.span
                  className="bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{
                    backgroundSize: '200% auto',
                  }}
                >
                  Let's Build Something Great
                </motion.span>
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-base md:text-lg lg:text-xl text-text-secondary mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed text-justify"
              >
                I'm always excited to work on new projects and collaborate with creative minds. 
                Whether you have a specific project in mind or just want to discuss possibilities, 
                let's connect and bring your ideas to life.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
                <Link to="/contact" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-md hover:bg-accent-blue/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                    <Mail size={18} />
                    <span>Get In Touch</span>
                    <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
                <Link to="/projects" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary font-medium rounded-md border border-border-light hover:border-accent-blue hover:text-accent-blue transition-all duration-200">
                    <span>View My Work</span>
                    <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                variants={itemVariants}
                className="mt-10 md:mt-12 pt-8 border-t border-border-light flex flex-wrap justify-center gap-6 md:gap-8 text-sm text-text-muted"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>Available for projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-accent-blue" />
                  <span>Fast response time</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-accent-violet" />
                  <span>Quality guaranteed</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactCTA
