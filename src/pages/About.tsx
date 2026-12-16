import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, Code2, Globe, Database, Brain, Layout, Server } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'
import { useTranslation } from '../contexts/LanguageContext'

const About = () => {
  const { t, dir } = useTranslation()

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

  return (
    <div className="min-h-screen bg-background-primary" dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-violet rounded-full blur-3xl" />
        </div>

        <div className="section-container px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-4">
                {t('hero.name')}
              </h1>
              <p className="text-xl md:text-2xl text-accent-blue font-semibold mb-6">
                {t('hero.title')}
              </p>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                {t('about.description')}
              </p>
            </motion.div>

            {/* Portrait */}
            <motion.div variants={itemVariants} className="flex justify-center mb-12">
              <TiltCard className="relative" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 10 : 0}>
                <div className="relative w-64 h-80 md:w-80 md:h-96">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/30 to-accent-violet/30 rounded-2xl" />
                  <img
                    src="/images/profile/profile.png"
                    alt={t('hero.name')}
                    className="relative w-full h-full object-cover object-top rounded-2xl"
                    loading="eager"
                  />
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              <span className="gradient-text">{t('about.biography.title')}</span>
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-6 text-lg text-text-secondary leading-relaxed text-justify">
              <p>{t('about.biography.paragraph1')}</p>
              <p>{t('about.biography.paragraph2')}</p>
              <p>{t('about.biography.paragraph3')}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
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
              <span className="gradient-text">{t('about.education.title')}</span>
            </motion.h2>

            <motion.div variants={itemVariants} className="glass-card p-8 rounded-2xl border border-border-light">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-accent-blue" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-text-primary mb-2">{t('about.education.university')}</h3>
                  <p className="text-lg text-accent-blue mb-3">{t('about.education.faculty')}</p>
                  <p className="text-base text-text-secondary mb-2">{t('about.education.department')}</p>
                  <p className="text-base text-text-secondary mb-4">{t('about.education.degree')}</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/10 text-accent-blue rounded-full text-sm font-medium">
                    {t('about.education.status')}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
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
              <span className="gradient-text">{t('about.skills.title')}</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Programming */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Code2 className="text-accent-blue" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary truncate">{t('about.skills.programming.title')}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.programming.python')}
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.programming.java')}
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.programming.javascript')}
                  </span>
                </div>
              </motion.div>

              {/* Web Development */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="text-accent-blue" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary truncate">{t('about.skills.webDevelopment.title')}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.webDevelopment.html')}
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.webDevelopment.css')}
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.webDevelopment.javascript')}
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.webDevelopment.php')}
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    {t('about.skills.webDevelopment.laravel')}
                  </span>
                </div>
              </motion.div>

              {/* Data Science */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Database className="text-accent-blue" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary truncate">{t('about.skills.dataScience.title')}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    NumPy
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    Pandas
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    Matplotlib
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    SciPy
                  </span>
                  <span className="px-3 py-1 bg-background-tertiary text-text-secondary text-sm rounded-full border border-border-light truncate">
                    Python
                  </span>
                </div>
              </motion.div>

              {/* Currently Learning */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="text-accent-violet" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary truncate">{t('about.skills.currentlyLearning.title')}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-accent-violet/10 text-accent-violet text-sm rounded-full border border-accent-violet/30 truncate">
                    {t('about.skills.currentlyLearning.ml')}
                  </span>
                  <span className="px-3 py-1 bg-accent-violet/10 text-accent-violet text-sm rounded-full border border-accent-violet/30 truncate">
                    {t('about.skills.currentlyLearning.dataScience')}
                  </span>
                  <span className="px-3 py-1 bg-accent-violet/10 text-accent-violet text-sm rounded-full border border-accent-violet/30 truncate">
                    {t('about.skills.currentlyLearning.mlAlgorithms')}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies and Tools Section */}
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
              <span className="gradient-text">{t('about.technologies.title')}</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Programming Languages */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Code2 className="text-accent-blue" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary truncate">Programming</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.python')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.java')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.javascript')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.php')}</span>
                  </div>
                </div>
              </motion.div>

              {/* Frontend Development */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Layout className="text-accent-blue" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary truncate">Frontend</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.html')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.css')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.javascript')}</span>
                  </div>
                </div>
              </motion.div>

              {/* Backend Development */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Server className="text-accent-blue" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary truncate">Backend</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.php')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-blue rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.laravel')}</span>
                  </div>
                </div>
              </motion.div>

              {/* Data Science Libraries */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Database className="text-accent-violet" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary truncate">Data Science</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-violet rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.numpy')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-violet rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.pandas')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-violet rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.matplotlib')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-violet rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.technologies.scipy')}</span>
                  </div>
                </div>
              </motion.div>

              {/* Current Learning Areas */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-cyan/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="text-accent-cyan" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary truncate">Learning</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-cyan rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.skills.currentlyLearning.ml')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-cyan rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.skills.currentlyLearning.dataScience')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent-cyan rounded-full flex-shrink-0" />
                    <span className="truncate">{t('about.skills.currentlyLearning.mlAlgorithms')}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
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
              {t('about.cta.title')}
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              {t('about.cta.description')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/projects">
                <Button variant="primary" size="lg" className="group">
                  {t('about.cta.exploreProjects')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/skills">
                <Button variant="secondary" size="lg" className="group">
                  {t('about.cta.viewSkills')}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="ghost" size="lg" className="group">
                  {t('about.cta.contactMe')}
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

export default About
