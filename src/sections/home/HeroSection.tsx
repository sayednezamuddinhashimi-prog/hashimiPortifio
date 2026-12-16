import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Github, ExternalLink, Mail, Linkedin, ArrowRight, ArrowUpRight, Download, Video } from 'lucide-react'
import ScrollProgress from '../../components/UI/ScrollProgress'
import { useTranslation } from '../../contexts/LanguageContext'


const HeroSection = () => {
  const { t } = useTranslation()
  const [mounted, setMounted] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    setMounted(true)
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const profileVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }


  return (
    <>
      <ScrollProgress />
      
      <section className="relative min-h-screen flex items-center overflow-hidden bg-background-primary z-10">
        {/* Subtle Background Lighting */}
        {mounted && (
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 30% 40%, var(--accent-blue), transparent 50%), radial-gradient(ellipse at 70% 60%, var(--accent-violet), transparent 50%)',
              backgroundSize: '200% 200%',
            }}
          />
        )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={mounted ? 'visible' : 'hidden'}
        className="section-container py-12 md:py-20 px-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-6 order-2 lg:order-1">
            {/* Greeting */}
            <motion.div variants={itemVariants}>
              <p className="text-accent-blue font-medium text-sm tracking-[0.15em] uppercase mb-3">
                {t('hero.greeting')}
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-text-primary leading-tight mb-2">
                {t('hero.name')}
              </h1>
              <p className="text-lg md:text-xl text-text-secondary font-medium">
                {t('hero.title')}
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-text-primary leading-tight">
                {t('hero.headline')}
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-text-secondary max-w-xl leading-relaxed"
            >
              {t('hero.description')}
            </motion.p>

            {/* CTA Actions */}
            <motion.div variants={itemVariants} className="space-y-4">
              {/* Primary Button */}
              <a
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-md hover:bg-accent-blue/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span>{t('hero.exploreProjects')}</span>
                <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Secondary Actions */}
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-blue transition-colors duration-200"
                >
                  <span>{t('hero.contactMe')}</span>
                  <ArrowUpRight size={16} className="hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform" />
                </a>
                <span className="text-border-light">|</span>
                <a
                  href="/Sayed_Nezamuddin_Hashimi_FlowCV_Resume_2026-12-10.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-blue transition-colors duration-200"
                >
                  <Download size={16} />
                  <span>{t('hero.downloadCV')}</span>
                </a>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-5 pt-2">
              <a
                href="https://github.com/sayednezamuddinhashimi-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-blue transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-blue transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.tiktok.com/@www.blackhat317.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-violet transition-colors"
                aria-label="TikTok Profile"
              >
                <Video size={20} />
              </a>
              <a
                href="https://www.kaggle.com/sayednezamuddin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-violet transition-colors"
                aria-label="Kaggle Profile"
              >
                <ExternalLink size={20} />
              </a>
              <a
                href="mailto:sayednezamuddinhashimi@gmail.com"
                className="text-text-secondary hover:text-accent-blue transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </div>

          {/* Right Side - Portrait */}
          <motion.div
            variants={profileVariants}
            className="relative flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative">
              {/* Subtle Glow */}
              <motion.div
                animate={prefersReducedMotion ? {} : {
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-full blur-3xl"
              />

              {/* Profile Container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                {/* Profile Image */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                  <img
                    src="/پرتره نئونی مرد با عینک آفتابی.png"
                    alt={t('hero.name')}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-text-secondary"
        >
          <span className="text-sm">{t('hero.scrollToExplore')}</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
    </>
  )
}

export default HeroSection
