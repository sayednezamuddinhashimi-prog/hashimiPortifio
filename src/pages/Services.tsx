import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp, Globe, Code2, Database, Brain, MessageSquare, CheckCircle, Layout, Server, FileCode, Braces, Layers, Workflow, Cpu } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'
import { useTranslation } from '../contexts/LanguageContext'

const Services = () => {
  const { t } = useTranslation()
  const [mounted, setMounted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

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

  const services = [
    {
      icon: Globe,
      title: t('services.service1.title'),
      description: t('services.service1.description'),
      capabilities: [
        t('services.service1.capabilities.0'),
        t('services.service1.capabilities.1'),
        t('services.service1.capabilities.2'),
        t('services.service1.capabilities.3')
      ],
      technologies: [
        t('services.technologies.html'),
        t('services.technologies.css'),
        t('services.technologies.javascript'),
        t('services.technologies.php'),
        t('services.technologies.laravel')
      ],
    },
    {
      icon: Code2,
      title: t('services.service2.title'),
      description: t('services.service2.description'),
      capabilities: [
        t('services.service2.capabilities.0'),
        t('services.service2.capabilities.1'),
        t('services.service2.capabilities.2'),
        t('services.service2.capabilities.3')
      ],
      technologies: [
        t('services.technologies.javascript'),
        t('services.technologies.python')
      ],
    },
    {
      icon: Database,
      title: t('services.service3.title'),
      description: t('services.service3.description'),
      capabilities: [
        t('services.service3.capabilities.0'),
        t('services.service3.capabilities.1'),
        t('services.service3.capabilities.2'),
        t('services.service3.capabilities.3')
      ],
      technologies: [t('services.technologies.sqlite')],
    },
    {
      icon: Brain,
      title: t('services.service4.title'),
      description: t('services.service4.description'),
      capabilities: [
        t('services.service4.capabilities.0'),
        t('services.service4.capabilities.1'),
        t('services.service4.capabilities.2'),
        t('services.service4.capabilities.3')
      ],
      technologies: [
        t('services.technologies.python'),
        t('services.technologies.pandas'),
        t('services.technologies.numpy')
      ],
      note: t('services.service4.note'),
    },
    {
      icon: Cpu,
      title: t('services.service5.title'),
      description: t('services.service5.description'),
      capabilities: [
        t('services.service5.capabilities.0'),
        t('services.service5.capabilities.1'),
        t('services.service5.capabilities.2')
      ],
      technologies: [t('services.technologies.python')],
      note: t('services.service5.note'),
    },
    {
      icon: MessageSquare,
      title: t('services.service6.title'),
      description: t('services.service6.description'),
      capabilities: [
        t('services.service6.capabilities.0'),
        t('services.service6.capabilities.1'),
        t('services.service6.capabilities.2'),
        t('services.service6.capabilities.3')
      ],
      technologies: [
        t('services.technologies.python'),
        t('services.technologies.tkinter'),
        t('services.technologies.sqlite')
      ],
      note: t('services.service6.note'),
    },
  ]

  const processSteps = [
    { number: '01', title: t('services.processSteps.step1.title'), description: t('services.processSteps.step1.description') },
    { number: '02', title: t('services.processSteps.step2.title'), description: t('services.processSteps.step2.description') },
    { number: '03', title: t('services.processSteps.step3.title'), description: t('services.processSteps.step3.description') },
    { number: '04', title: t('services.processSteps.step4.title'), description: t('services.processSteps.step4.description') },
    { number: '05', title: t('services.processSteps.step5.title'), description: t('services.processSteps.step5.description') },
    { number: '06', title: t('services.processSteps.step6.title'), description: t('services.processSteps.step6.description') },
  ]

  const technologies = [
    { name: 'Python', icon: FileCode },
    { name: 'Java', icon: Braces },
    { name: 'JavaScript', icon: Code2 },
    { name: 'HTML', icon: Layout },
    { name: 'CSS', icon: Layers },
    { name: 'PHP', icon: FileCode },
    { name: 'Laravel', icon: Workflow },
    { name: 'SQLite', icon: Database },
  ]

  const principles = [
    { icon: CheckCircle, title: t('services.principles.principle1.title'), description: t('services.principles.principle1.description') },
    { icon: Layout, title: t('services.principles.principle2.title'), description: t('services.principles.principle2.description') },
    { icon: Brain, title: t('services.principles.principle3.title'), description: t('services.principles.principle3.description') },
    { icon: MessageSquare, title: t('services.principles.principle4.title'), description: t('services.principles.principle4.description') },
    { icon: Code2, title: t('services.principles.principle5.title'), description: t('services.principles.principle5.description') },
  ]

  const faqs = [
    {
      question: t('services.faqs.q1.question'),
      answer: t('services.faqs.q1.answer'),
    },
    {
      question: t('services.faqs.q2.question'),
      answer: t('services.faqs.q2.answer'),
    },
    {
      question: t('services.faqs.q3.question'),
      answer: t('services.faqs.q3.answer'),
    },
    {
      question: t('services.faqs.q4.question'),
      answer: t('services.faqs.q4.answer'),
    },
    {
      question: t('services.faqs.q5.question'),
      answer: t('services.faqs.q5.answer'),
    },
  ]

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-services futuristic-bg">
      {/* Background Elements */}
      <div className="bg-services-structure" />
      <div className="bg-services-structure" />
      <div className="bg-services-structure" />
      
      {/* Services Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="section-container px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            className="max-w-6xl mx-auto text-center"
          >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-6">
              {t('services.subtitle')}
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('services.description')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  {t('services.discussProject')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="lg" className="group">
                  {t('services.exploreWork')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('services.title')}
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-8 rounded-2xl border border-border-light hover:border-accent-blue/50 transition-all duration-500 h-full flex flex-col">
                        <div className="w-16 h-16 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-xl flex items-center justify-center mb-6">
                          <Icon className="text-accent-blue" size={32} />
                        </div>
                        
                        <h3 className="text-2xl font-semibold text-text-primary mb-3">{service.title}</h3>
                        
                        <p className="text-base text-text-secondary mb-6 leading-relaxed flex-grow">
                          {service.description}
                        </p>

                        {service.note && (
                          <p className="text-sm text-accent-violet mb-4 italic">
                            {service.note}
                          </p>
                        )}

                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-text-primary mb-3">Capabilities</h4>
                          <ul className="space-y-2">
                            {service.capabilities.map((capability, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                                <CheckCircle className="text-accent-blue flex-shrink-0 mt-0.5" size={14} />
                                <span>{capability}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {service.technologies.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-text-primary mb-3">Technologies</h4>
                            <div className="flex flex-wrap gap-2">
                              {service.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-3 py-1 bg-background-tertiary text-text-secondary text-xs rounded-full border border-border-light truncate"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* My Development Process */}
      <section className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('services.processTitle')}
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300">
                    <div className="text-4xl font-display font-bold text-accent-blue/30 mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">{step.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{step.description}</p>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-accent-blue/30 to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies Behind My Services */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('services.technologiesTitle')}
            </motion.h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {technologies.map((tech, index) => {
                const Icon = tech.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 text-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <Icon className="text-accent-blue" size={24} />
                        </div>
                        <p className="text-sm font-medium text-text-primary">{tech.name}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work and Proof */}
      <section className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('services.featuredWork')}
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-card p-8 md:p-12 rounded-2xl border border-border-light">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">{t('services.featuredProject.title')}</h3>
              <p className="text-base text-text-secondary mb-6 leading-relaxed">
                {t('services.featuredProject.description')}
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">{t('services.featuredProject.featuresTitle')}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>{t('services.featuredProject.feature1')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>{t('services.featuredProject.feature2')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>{t('services.featuredProject.feature3')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>{t('services.featuredProject.feature4')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>{t('services.featuredProject.feature5')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>{t('services.featuredProject.feature6')}</span>
                  </div>
                </div>
              </div>

              <Link to="/projects">
                <Button variant="primary" size="lg" className="group">
                  {t('about.featuredProject.viewDetails')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('services.whyWorkWithMe')}
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {principles.map((principle, index) => {
                const Icon = principle.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{principle.title}</h3>
                        <p className="text-sm text-text-secondary leading-relaxed">{principle.description}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing and Project Estimates */}
      <section className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6">
              {t('services.projectInquiry')}
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
              {t('services.inquiryDescription')}
            </motion.p>

            <motion.div variants={itemVariants}>
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  {t('services.requestDiscussion')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('services.faqTitle')}
            </motion.h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-card rounded-xl border border-border-light overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-background-tertiary/50 transition-colors"
                  >
                    <span className="text-base font-semibold text-text-primary">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="text-accent-blue flex-shrink-0 ml-4" size={20} />
                    ) : (
                      <ChevronDown className="text-text-secondary flex-shrink-0 ml-4" size={20} />
                    )}
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-0">
                          <p className="text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6">
              {t('services.haveProject')}
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              {t('hero.contactMe')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  {t('services.startProject')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="lg" className="group">
                  {t('services.exploreProjects')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services
