import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Database, Layout, Code, Briefcase, Monitor } from 'lucide-react'
import useScrollReveal from '../../hooks/useScrollReveal'

const ServicesPreview = () => {
  const { ref, isInView } = useScrollReveal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Creating modern, responsive websites that represent your brand and engage your audience.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      icon: Code,
      title: 'Web Application Development',
      description: 'Building dynamic web applications with interactive features and robust functionality.',
      technologies: ['React', 'PHP', 'Laravel'],
    },
    {
      icon: Database,
      title: 'Database Design and Management',
      description: 'Designing efficient database structures and managing data for optimal performance.',
      technologies: ['SQL', 'SQLite', 'Data Modeling'],
    },
    {
      icon: Briefcase,
      title: 'Custom Software Solutions',
      description: 'Developing tailored software solutions to meet specific business requirements.',
      technologies: ['Python', 'Java', 'Desktop Apps'],
    },
    {
      icon: Layout,
      title: 'Responsive Frontend Development',
      description: 'Creating user-friendly interfaces that work seamlessly across all devices.',
      technologies: ['React', 'CSS', 'Tailwind'],
    },
    {
      icon: Monitor,
      title: 'Business Management Systems',
      description: 'Building comprehensive systems for managing business operations and workflows.',
      technologies: ['Python', 'Tkinter', 'SQLite'],
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent-violet rounded-full blur-3xl" />
      </div>

      <div className="section-container px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-4">
              My <span className="gradient-text">Services</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Solutions I can help you build to bring your ideas to life
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  variants={itemVariants}
                  className="glass-card p-4 md:p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-accent-blue" size={24} />
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-2 md:mb-3">{service.title}</h3>
                  
                  <p className="text-sm md:text-base text-text-secondary mb-3 md:mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 md:px-2 md:py-1 bg-background-tertiary text-text-secondary text-xs rounded-full border border-border-light"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <Link to="/contact">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-md hover:bg-accent-blue/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <span>Discuss Your Project</span>
                <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesPreview
