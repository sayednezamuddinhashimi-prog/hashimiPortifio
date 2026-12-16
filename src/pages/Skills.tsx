import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Globe, Database, Braces, Cpu, Layers, Brain, Network, FileCode, Layout, Workflow, Server, Shield, Zap } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'
import { useTranslation } from '../contexts/LanguageContext'

const Skills = () => {
  const { t } = useTranslation()
  const [mounted, setMounted] = useState(false)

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

  const programmingLanguages = [
    { name: t('skills.programming.python.name'), icon: FileCode, description: t('skills.programming.python.description'), status: 'usedInProjects' },
    { name: t('skills.programming.java.name'), icon: Braces, description: t('skills.programming.java.description'), status: 'usedInProjects' },
    { name: t('skills.programming.javascript.name'), icon: Code2, description: t('skills.programming.javascript.description'), status: 'usedInProjects' },
  ]

  const webTechnologies = [
    { name: t('skills.web.html.name'), icon: Layout, description: t('skills.web.html.description'), status: 'usedInProjects' },
    { name: t('skills.web.css.name'), icon: Layers, description: t('skills.web.css.description'), status: 'usedInProjects' },
    { name: t('skills.web.php.name'), icon: Code2, description: t('skills.web.php.description'), status: 'usedInProjects' },
    { name: t('skills.web.laravel.name'), icon: Workflow, description: t('skills.web.laravel.description'), status: 'usedInProjects' },
    { name: t('skills.web.mysql.name'), icon: Database, description: t('skills.web.mysql.description'), status: 'usedInProjects' },
  ]

  const dataScience = [
    { name: t('skills.dataScience.pythonData.name'), icon: Database, description: t('skills.dataScience.pythonData.description'), status: 'currentlyLearning' },
  ]

  const learningInterests = [
    { title: t('skills.learning.software.title'), description: t('skills.learning.software.description'), icon: Code2 },
    { title: t('skills.learning.web.title'), description: t('skills.learning.web.description'), icon: Globe },
    { title: t('skills.learning.data.title'), description: t('skills.learning.data.description'), icon: Database },
    { title: t('skills.learning.ml.title'), description: t('skills.learning.ml.description'), icon: Brain },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'usedInProjects':
        return 'bg-accent-blue/20 text-accent-blue border-accent-blue/30'
      case 'currentlyLearning':
        return 'bg-accent-violet/20 text-accent-violet border-accent-violet/30'
      case 'areaOfInterest':
        return 'bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30'
      default:
        return 'bg-background-tertiary text-text-secondary border-border-light'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'usedInProjects':
        return t('skills.status.usedInProjects')
      case 'currentlyLearning':
        return t('skills.status.currentlyLearning')
      case 'areaOfInterest':
        return t('skills.status.areaOfInterest')
      default:
        return status
    }
  }

  return (
    <div className="min-h-screen bg-skills futuristic-bg">
      {/* Background Elements */}
      <div className="bg-skills-node" />
      <div className="bg-skills-node" />
      <div className="bg-skills-node" />
      <div className="bg-skills-node" />
      <div className="bg-skills-node" />
      
      {/* Skills Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="section-container px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            className="max-w-6xl mx-auto text-center"
          >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-6">
              {t('skills.hero.title')}
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('skills.hero.description')}
            </motion.p>

            <motion.div variants={itemVariants}>
              <button
                onClick={() => document.getElementById('skills-collection')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 text-accent-blue rounded-full border border-accent-blue/30 hover:bg-accent-blue/30 transition-all duration-300"
              >
                <span>{t('skills.hero.viewSkills')}</span>
                <ArrowRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Programming Languages */}
      <section id="skills-collection" className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('skills.programming.title')}
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {programmingLanguages.map((lang) => {
                const Icon = lang.icon
                return (
                  <motion.div
                    key={lang.name}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4 flex-shrink-0">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2 truncate">{lang.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed line-clamp-2">{lang.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(lang.status)}`}>
                          {getStatusLabel(lang.status)}
                        </span>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Web Development Technologies */}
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
              {t('skills.web.title')}
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {webTechnologies.map((tech) => {
                const Icon = tech.icon
                return (
                  <motion.div
                    key={tech.name}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4 flex-shrink-0">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2 truncate">{tech.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed line-clamp-2">{tech.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(tech.status)}`}>
                          {getStatusLabel(tech.status)}
                        </span>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Data Science and Machine Learning */}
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
              {t('skills.dataScience.title')}
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {dataScience.map((skill) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 rounded-lg flex items-center justify-center mb-4 flex-shrink-0">
                          <Icon className="text-accent-violet" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2 truncate">{skill.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed line-clamp-2">{skill.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(skill.status)}`}>
                          {getStatusLabel(skill.status)}
                        </span>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Practical Experience */}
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
              {t('skills.experience.title')}
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-card p-8 md:p-12 rounded-2xl border border-border-light">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">{t('skills.experience.project')}</h3>
              <p className="text-base text-text-secondary mb-6 leading-relaxed">
                {t('skills.experience.description')}
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">{t('skills.experience.technologies')}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Layout className="text-accent-blue" size={16} />
                    <span>{t('skills.experience.tech1')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Server className="text-accent-blue" size={16} />
                    <span>{t('skills.experience.tech2')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Database className="text-accent-blue" size={16} />
                    <span>{t('skills.experience.tech3')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Cpu className="text-accent-blue" size={16} />
                    <span>{t('skills.experience.tech4')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Shield className="text-accent-blue" size={16} />
                    <span>{t('skills.experience.tech5')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Zap className="text-accent-blue" size={16} />
                    <span>{t('skills.experience.tech6')}</span>
                  </div>
                </div>
              </div>

              <Link to="/projects">
                <Button variant="primary" size="lg" className="group">
                  {t('skills.experience.viewDetails')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Learning and Growth */}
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
              {t('skills.learning.title')}
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learningInterests.map((interest) => {
                const Icon = interest.icon
                return (
                  <motion.div
                    key={interest.title}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{interest.title}</h3>
                        <p className="text-sm text-text-secondary leading-relaxed">{interest.description}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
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
              {t('skills.cta.title')}
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              {t('skills.cta.description')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  {t('skills.cta.contact')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="lg" className="group">
                  {t('skills.cta.explore')}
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

export default Skills
