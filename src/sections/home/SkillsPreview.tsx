import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Globe, Brain, Database } from 'lucide-react'
import useScrollReveal from '../../hooks/useScrollReveal'
import { useTranslation } from '../../contexts/LanguageContext'

const SkillsPreview = () => {
  const { t } = useTranslation()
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

  const skillCategories = [
    {
      title: t('home.skills.programming.title'),
      icon: Code2,
      color: 'from-accent-blue/20 to-accent-blue/30',
      borderColor: 'border-accent-blue/30',
      textColor: 'text-accent-blue',
      skills: [
        t('home.skills.programming.python'),
        t('home.skills.programming.java'),
        t('home.skills.programming.javascript')
      ],
    },
    {
      title: t('home.skills.webDevelopment.title'),
      icon: Globe,
      color: 'from-accent-violet/20 to-accent-violet/30',
      borderColor: 'border-accent-violet/30',
      textColor: 'text-accent-violet',
      skills: [
        t('home.skills.webDevelopment.html'),
        t('home.skills.webDevelopment.css'),
        t('home.skills.webDevelopment.php'),
        t('home.skills.webDevelopment.laravel')
      ],
    },
    {
      title: t('home.skills.dataScience.title'),
      icon: Brain,
      color: 'from-accent-cyan/20 to-accent-cyan/30',
      borderColor: 'border-accent-cyan/30',
      textColor: 'text-accent-cyan',
      skills: [
        'Machine Learning',
        'Data Analysis'
      ],
    },
    {
      title: t('home.skills.database.title'),
      icon: Database,
      color: 'from-accent-blue/20 to-accent-violet/20',
      borderColor: 'border-accent-blue/30',
      textColor: 'text-accent-blue',
      skills: [
        t('home.skills.database.mysql'),
        t('home.skills.database.sqlite')
      ],
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-violet rounded-full blur-3xl" />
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
              {t('home.skills.title')}
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t('home.skills.subtitle')}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-blue to-accent-violet mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
            {skillCategories.map((category) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className="glass-card p-4 md:p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
                >
                  <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className={category.textColor} size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-2">{category.title}</h3>
                      <div className="flex flex-wrap gap-1.5 md:gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`px-2 md:px-3 py-1 bg-gradient-to-r ${category.color} ${category.textColor} text-xs md:text-sm rounded-full border ${category.borderColor}`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <Link to="/skills">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-md hover:bg-accent-blue/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <span>{t('home.skills.exploreAll')}</span>
                <ArrowRight size={18} className="hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsPreview
