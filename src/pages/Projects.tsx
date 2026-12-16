import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Github, Database, Code2, Globe, Cpu, Brain, ChevronRight, Image as ImageIcon } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'
import ImageLightbox from '../components/UI/ImageLightbox'
import { useTranslation } from '../contexts/LanguageContext'

const Projects = () => {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [mounted, setMounted] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImages, setLightboxImages] = useState<string[]>([])
  const [lightboxInitialIndex, setLightboxInitialIndex] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  const categories = [
    { id: 'all', label: t('projects.viewAll') },
    { id: 'web', label: t('projects.web') },
    { id: 'desktop', label: t('projects.desktop') },
    { id: 'data', label: t('projects.data') },
    { id: 'ml', label: t('projects.ml') },
    { id: 'other', label: t('projects.other') },
  ]

  const projects = [
    {
      id: 'laboratory-management-system',
      title: t('projects.lms.title'),
      category: 'desktop',
      description: t('projects.lms.description'),
      technologies: [
        t('technologies.html'),
        t('technologies.css'),
        t('technologies.javascript'),
        t('technologies.sqlite'),
        t('technologies.electron'),
        t('technologies.jwt'),
        t('technologies.socketio')
      ],
      features: [
        t('projects.lms.features.auth'),
        t('projects.lms.features.rbac'),
        t('projects.lms.features.patients'),
        t('projects.lms.features.catalog'),
        t('projects.lms.features.orders'),
        t('projects.lms.features.results'),
        t('projects.lms.features.finance'),
        t('projects.lms.features.employees'),
        t('projects.lms.features.dashboard'),
        t('projects.lms.features.backup'),
        t('projects.lms.features.2fa'),
        t('projects.lms.features.deployment'),
      ],
      icon: Database,
      featured: true,
      github: null,
      demo: null,
      download: 'https://github.com/sayednezamuddinhashimi-prog/CompletedProjectByHashimi317/releases/tag/v1.0.0',
      logo: '/images/projects/laboratory-management-system/logo.png',
      screenshots: [
        '/images/projects/laboratory-management-system/dashboard.png',
        '/images/projects/laboratory-management-system/patients.png',
        '/images/projects/laboratory-management-system/tests.png',
        '/images/projects/laboratory-management-system/invoices.png',
        '/images/projects/laboratory-management-system/reports.png',
      ],
    },
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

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

  const getCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case 'web': return Globe
      case 'desktop': return Cpu
      case 'data': return Database
      case 'ml': return Brain
      default: return Code2
    }
  }

  return (
    <div className="min-h-screen bg-projects futuristic-bg">
      {/* Background Elements */}
      <div className="bg-projects-cube" />
      <div className="bg-projects-cube" />
      <div className="bg-projects-cube" />
      
      {/* Projects Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="section-container px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            className="max-w-6xl mx-auto text-center"
          >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-6">
              {t('projects.hero.title')}
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('projects.hero.description')}
            </motion.p>

            <motion.div variants={itemVariants}>
              <button
                onClick={() => document.getElementById('projects-collection')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 text-accent-blue rounded-full border border-accent-blue/30 hover:bg-accent-blue/30 transition-all duration-300"
              >
                <span>{t('projects.hero.viewProjects')}</span>
                <ArrowRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Project Categories and Filtering */}
      <section className="py-8 md:py-12 bg-background-secondary border-b border-border-light">
        <div className="section-container px-4">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.id)
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/25'
                      : 'bg-background-tertiary text-text-secondary hover:bg-accent-blue/10 hover:text-accent-blue'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm md:text-base">{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Projects Collection */}
      <section id="projects-collection" className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="max-w-7xl mx-auto"
          >
            {filteredProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <p className="text-xl text-text-secondary">{t('projects.noProjects')}</p>
                <p className="text-sm text-text-muted mt-2">{t('projects.comingSoon')}</p>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                className="space-y-16"
              >
                {filteredProjects.map((project) => {
                  const Icon = project.icon
                  return (
                    <motion.div
                      key={project.id}
                      variants={itemVariants}
                      className={project.featured ? 'mb-20' : ''}
                    >
                        {project.featured ? (
                          // Featured Project - Large Showcase
                          <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                            <div className="glass-card rounded-3xl overflow-hidden border border-border-light hover:border-accent-blue/50 transition-all duration-500">
                              {/* Project Image Placeholder */}
                              <div className="relative h-64 md:h-80 lg:h-96 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center">
                                <div className="absolute inset-0 flex items-center justify-center">
                                  {project.logo ? (
                                    <img 
                                      src={project.logo} 
                                      alt={`${project.title} Logo`}
                                      className="max-h-48 md:max-h-64 lg:max-h-80 w-auto object-contain"
                                    />
                                  ) : (
                                    <Icon className="text-accent-blue/40" size={120} />
                                  )}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-primary to-transparent opacity-60" />
                                
                                {/* Featured Badge */}
                                <div className="absolute top-4 left-4">
                                  <span className="px-4 py-2 bg-accent-blue text-white text-sm font-semibold rounded-full shadow-lg">
                                    {t('projects.featured')}
                                  </span>
                                </div>

                                {/* Category Badge */}
                                <div className="absolute top-4 right-4">
                                  <span className="px-3 py-1 bg-background-tertiary/90 backdrop-blur-sm text-text-secondary text-xs rounded-full border border-border-light">
                                    {t('projects.desktop')}
                                  </span>
                                </div>
                              </div>

                              {/* Project Content */}
                              <div className="p-8 md:p-12">
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
                                  {project.title}
                                </h2>
                                
                                <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                                  {project.description}
                                </p>

                                {/* Features */}
                                <div className="mb-8">
                                  <h3 className="text-lg font-semibold text-text-primary mb-4">{t('projects.keyFeatures')}</h3>
                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {project.features.map((feature) => (
                                      <div key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                                        <ChevronRight size={16} className="text-accent-blue flex-shrink-0" />
                                        <span>{feature}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Technologies */}
                                <div className="mb-8">
                                  <h3 className="text-lg font-semibold text-text-primary mb-4">{t('projects.technologies')}</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                      <span
                                        key={tech}
                                        className="px-4 py-2 bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 text-accent-blue text-sm rounded-full border border-accent-blue/30 truncate"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {/* Screenshot Gallery */}
                                {project.screenshots && project.screenshots.length > 0 && (
                                  <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-text-primary mb-4">{t('projects.screenshots')}</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                      {project.screenshots.map((screenshot, index) => (
                                        <button
                                          key={index}
                                          onClick={() => {
                                            setLightboxImages(project.screenshots || [])
                                            setLightboxInitialIndex(index)
                                            setLightboxOpen(true)
                                          }}
                                          className="relative aspect-video bg-background-tertiary rounded-lg overflow-hidden border border-border-light hover:border-accent-blue/50 transition-all duration-300 group"
                                          aria-label={`View screenshot ${index + 1}`}
                                        >
                                          <img
                                            src={screenshot}
                                            alt={`Screenshot ${index + 1}`}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                            onError={(e) => {
                                              const target = e.currentTarget
                                              const parent = target.parentElement
                                              target.style.display = 'none'
                                              if (parent) {
                                                parent.classList.add('flex', 'items-center', 'justify-center')
                                                parent.innerHTML = `
                                                  <div class="flex flex-col items-center gap-2 text-text-muted">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                                      <polyline points="21 15 16 10 5 21"></polyline>
                                                    </svg>
                                                    <span class="text-xs">Screenshot ${index + 1}</span>
                                                  </div>
                                                `
                                              }
                                            }}
                                          />
                                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <ImageIcon size={24} className="text-white" />
                                          </div>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Actions */}
                                <div className="flex flex-col sm:flex-row gap-4">
                                  {project.github && (
                                    <a
                                      href={project.github}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
                                    >
                                      <Github size={20} />
                                      <span>{t('projects.viewGithub')}</span>
                                    </a>
                                  )}
                                  {project.download && (
                                    <a
                                      href={project.download}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-violet to-accent-blue text-white rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300"
                                    >
                                      <Github size={20} />
                                      <span>{t('projects.download')}</span>
                                    </a>
                                  )}
                                  {project.demo && (
                                    <a
                                      href={project.demo}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
                                    >
                                      <ExternalLink size={20} />
                                      <span>{t('projects.liveDemo')}</span>
                                    </a>
                                  )}
                                  <Link
                                    to={`/projects/${project.id}`}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-violet text-white rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300"
                                  >
                                    <span>{t('projects.viewDetails')}</span>
                                    <ArrowRight size={20} />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </TiltCard>
                        ) : (
                          // Regular Project Card
                          <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                            <div className="glass-card rounded-2xl overflow-hidden border border-border-light hover:border-accent-blue/50 transition-all duration-500">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                                {/* Project Image Placeholder */}
                                <div className="relative h-48 md:h-auto bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center">
                                  <Icon className="text-accent-blue/40" size={80} />
                                  <div className="absolute inset-0 bg-gradient-to-t from-background-primary to-transparent opacity-60 md:hidden" />
                                </div>

                                {/* Project Content */}
                                <div className="p-6 md:p-8">
                                  <div className="flex items-start justify-between mb-4">
                                    <div>
                                      <span className="text-xs text-accent-blue font-medium uppercase tracking-wide">
                                        {categories.find(c => c.id === project.category)?.label}
                                      </span>
                                      <h3 className="text-xl md:text-2xl font-display font-bold text-text-primary mt-2">
                                        {project.title}
                                      </h3>
                                    </div>
                                  </div>
                                  
                                  <p className="text-sm md:text-base text-text-secondary mb-6 leading-relaxed line-clamp-3">
                                    {project.description}
                                  </p>

                                  {/* Technologies */}
                                  <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.slice(0, 4).map((tech) => (
                                      <span
                                        key={tech}
                                        className="px-3 py-1 bg-background-tertiary text-text-secondary text-xs rounded-full border border-border-light truncate"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                    {project.technologies.length > 4 && (
                                      <span className="px-3 py-1 text-text-muted text-xs">
                                        +{project.technologies.length - 4}
                                      </span>
                                    )}
                                  </div>

                                  {/* Actions */}
                                  <div className="flex flex-col sm:flex-row gap-3">
                                    {project.github && (
                                      <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300 text-sm"
                                      >
                                        <Github size={16} />
                                        <span>{t('projects.github')}</span>
                                      </a>
                                    )}
                                    {project.download && (
                                      <a
                                        href={project.download}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-violet to-accent-blue text-white rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 text-sm"
                                      >
                                        <Github size={16} />
                                        <span>{t('projects.download')}</span>
                                      </a>
                                    )}
                                    {project.demo && (
                                      <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300 text-sm"
                                      >
                                        <ExternalLink size={16} />
                                        <span>{t('projects.demo')}</span>
                                      </a>
                                    )}
                                    <Link
                                      to={`/projects/${project.id}`}
                                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-blue to-accent-violet text-white rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 text-sm"
                                    >
                                      <span>{t('projects.details')}</span>
                                      <ArrowRight size={16} />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TiltCard>
                        )}
                      </motion.div>
                    )
                  })}
                </motion.div>
              )}
          </motion.div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6">
              {t('projects.cta.title')}
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              {t('projects.cta.description')}
            </motion.p>

            <motion.div variants={itemVariants}>
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  {t('projects.cta.contact')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <ImageLightbox
            images={lightboxImages}
            initialIndex={lightboxInitialIndex}
            onClose={() => setLightboxOpen(false)}
            altPrefix="Laboratory Management System"
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default Projects
