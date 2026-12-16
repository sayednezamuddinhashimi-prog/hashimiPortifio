import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Database, FileText, Shield, Github } from 'lucide-react'
import useScrollReveal from '../../hooks/useScrollReveal'
import { useTranslation } from '../../contexts/LanguageContext'

const FeaturedProjectsPreview = () => {
  const { t, language } = useTranslation()
  const { ref, isInView } = useScrollReveal()
  const isRTL = language === 'da' || language === 'ps'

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const projects = [
    {
      title: t('home.projects.labTitle'),
      description: t('home.projects.labDescription'),
      category: t('home.projects.labCategory'),
      technologies: [
        t('technologies.html'),
        t('technologies.css'),
        t('technologies.javascript'),
        t('technologies.sqlite'),
        t('technologies.electron')
      ],
      features: [
        t('home.projects.feature1'),
        t('home.projects.feature2'),
        t('home.projects.feature3'),
        t('home.projects.feature4'),
        t('home.projects.feature5'),
        t('home.projects.feature6'),
        t('home.projects.feature7'),
        t('home.projects.feature8'),
        t('home.projects.feature9'),
        t('home.projects.feature10')
      ],
      github: 'https://github.com/sayednezamuddinhashimi-prog/CompletedProjectByHashimi317/releases/tag/v1.0.0',
      icon: Database,
      logo: '/images/projects/laboratory-management-system/logo.png',
      status: t('home.projects.status'),
      stats: { modules: 8, users: '100+', year: '2024' },
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-violet rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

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
              {t('home.projects.title')}
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t('home.projects.subtitle')}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-8">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <motion.div key={project.title} variants={itemVariants}>
                  <div className="glass-card rounded-2xl overflow-hidden border border-border-light hover:border-accent-blue/50 transition-all duration-500 group">
                      {/* Project Image */}
                      <div className="relative h-48 sm:h-56 md:h-64 lg:h-80 overflow-hidden bg-gradient-to-br from-accent-blue/20 to-accent-violet/20">
                        <div className="absolute inset-0 flex items-center justify-center">
                          {project.logo ? (<img src={project.logo} alt={`${project.title} Logo`} className="max-h-32 sm:max-h-40 md:max-h-48 lg:max-h-64 w-auto object-contain group-hover:scale-105 transition-transform duration-500" />) : (<Icon className="text-accent-blue/40 group-hover:scale-110 transition-transform duration-500" size={60} />)}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-background-primary/50 to-transparent opacity-80" />
                        
                        {/* Category Badge */}
                        <div className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'}`}>
                          <span className="px-2 md:px-3 py-1 bg-accent-blue/20 text-accent-blue text-xs md:text-sm font-medium rounded-full border border-accent-blue/30 backdrop-blur-sm">
                            {project.category}
                          </span>
                        </div>

                        {/* Status Badge */}
                        <div className={`absolute top-3 ${isRTL ? 'left-3' : 'right-3'}`}>
                          <span className="px-2 md:px-3 py-1 bg-green-500/20 text-green-400 text-xs md:text-sm font-medium rounded-full border border-green-500/30 backdrop-blur-sm flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                            {project.status}
                          </span>
                        </div>
                      </div>

                      {/* Project Content */}
                      <div className="p-4 md:p-6 lg:p-8">
                        {/* Stats Row */}
                        <div className="flex flex-wrap gap-4 mb-4 md:mb-6">
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-background-tertiary rounded-lg border border-border-light">
                            <FileText size={14} className="text-accent-blue" />
                            <span className="text-xs text-text-secondary">{project.stats.modules} {t('home.projects.modules')}</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-background-tertiary rounded-lg border border-border-light">
                            <Shield size={14} className="text-accent-violet" />
                            <span className="text-xs text-text-secondary">{project.stats.users} {t('home.projects.users')}</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-background-tertiary rounded-lg border border-border-light">
                            <span className="text-xs text-text-secondary">{project.stats.year}</span>
                          </div>
                        </div>

                        <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-text-primary mb-2 md:mb-3 group-hover:text-accent-blue transition-colors">
                          {project.title}
                        </h3>
                        
                        <p className="text-sm md:text-base lg:text-lg text-text-secondary mb-4 md:mb-6 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Features */}
                        <div className="mb-4 md:mb-6">
                          <h4 className="text-xs md:text-sm font-semibold text-text-primary mb-2 md:mb-3 flex items-center gap-2">
                            <FileText size={14} className="text-accent-blue" />
                            {t('home.projects.keyFeatures')}
                          </h4>
                          <div className="flex flex-wrap gap-1.5 md:gap-2">
                            {project.features.map((feature, index) => (
                              <motion.span
                                key={feature}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                className="px-2 md:px-3 py-1 bg-background-tertiary text-text-secondary text-xs rounded-full border border-border-light hover:border-accent-blue hover:text-accent-blue transition-colors cursor-default"
                              >
                                {feature}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mb-4 md:mb-6">
                          <h4 className="text-xs md:text-sm font-semibold text-text-primary mb-2 md:mb-3 flex items-center gap-2">
                            <Shield size={14} className="text-accent-violet" />
                            {t('home.projects.technologies')}
                          </h4>
                          <div className="flex flex-wrap gap-1.5 md:gap-2">
                            {project.technologies.map((tech, index) => (
                              <motion.span
                                key={tech}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 + 0.2 }}
                                className="px-2 md:px-3 py-1 bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 text-accent-blue text-xs rounded-full border border-accent-blue/30 hover:border-accent-violet hover:text-accent-violet transition-colors cursor-default"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Link to="/projects" className="flex-1">
                            <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-md hover:bg-accent-blue/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                              <span>{t('home.projects.viewProject')}</span>
                              <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
                            </button>
                          </Link>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1"
                            >
                              <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-violet to-accent-blue text-white font-medium rounded-md hover:opacity-90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                                <Github size={18} />
                                <span>{t('home.projects.download')}</span>
                              </button>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                </motion.div>
              )
            })}
          </div>

          {/* View All Projects */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <Link to="/projects">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary font-medium rounded-md border border-border-light hover:border-accent-blue hover:text-accent-blue transition-all duration-200">
                <span>{t('home.projects.viewAll')}</span>
                <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProjectsPreview
