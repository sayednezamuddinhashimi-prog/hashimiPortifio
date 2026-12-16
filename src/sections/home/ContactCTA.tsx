import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Lightbulb, Target, TrendingUp } from 'lucide-react'
import useScrollReveal from '../../hooks/useScrollReveal'
import { useTranslation } from '../../contexts/LanguageContext'

const ContactCTA = () => {
  const { t } = useTranslation()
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
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section ref={ref} className="py-24 md:py-32 bg-gradient-to-br from-background-primary via-background-secondary to-background-primary relative overflow-hidden">
      {/* Subtle Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(99, 102, 241, 0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        
        {/* Slowly Pulsing Gradient Blobs */}
        <motion.div
          animate={{ opacity: [0.08, 0.12, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-accent-blue/10 to-accent-violet/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.08, 0.12, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-accent-cyan/10 to-accent-blue/10 rounded-full blur-3xl"
        />
      </div>

      <div className="section-container px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          {/* Card */}
          <motion.div variants={itemVariants} className="relative bg-background-secondary/80 backdrop-blur-2xl border border-border-light rounded-3xl p-8 md:p-16 shadow-2xl overflow-hidden">
            <div className="relative z-10">
              {/* Icon Grid with Gentle Hover */}
              <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12 max-w-md mx-auto">
                {[
                  { icon: Lightbulb, color: 'text-accent-blue', bg: 'from-accent-blue/20 to-accent-blue/5' },
                  { icon: Target, color: 'text-accent-violet', bg: 'from-accent-violet/20 to-accent-violet/5' },
                  { icon: TrendingUp, color: 'text-accent-cyan', bg: 'from-accent-cyan/20 to-accent-cyan/5' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`bg-gradient-to-br ${item.bg} border border-border-light rounded-2xl p-4 md:p-6 flex items-center justify-center`}
                  >
                    <item.icon className={item.color} size={28} />
                  </motion.div>
                ))}
              </motion.div>

              {/* Heading */}
              <motion.div variants={itemVariants} className="text-center mb-6 md:mb-8">
                <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-text-primary mb-4">
                  {t('home.contact.title')}
                </h2>
                <div className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold">
                  <span className="bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan bg-clip-text text-transparent">
                    {t('home.contact.subtitle')}
                  </span>
                </div>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-base md:text-lg lg:text-xl text-text-secondary mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed text-center"
              >
                {t('home.contact.description')}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
                <Link to="/contact" className="w-full sm:w-auto group">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-violet text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Mail size={20} />
                    <span>{t('home.contact.getInTouch')}</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
                <Link to="/projects" className="w-full sm:w-auto group">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-background-tertiary text-text-primary font-semibold rounded-xl border-2 border-border-light hover:border-accent-blue hover:text-accent-blue transition-all duration-300"
                  >
                    <span>{t('home.contact.viewWork')}</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="mt-12 pt-8 border-t border-border-light grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
              >
                {[
                  { label: t('home.contact.available'), icon: '🟢' },
                  { label: t('home.contact.fastResponse'), icon: '⚡' },
                  { label: t('home.contact.quality'), icon: '✨' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center gap-3 text-text-muted cursor-pointer"
                  >
                    <span className="text-2xl">{stat.icon}</span>
                    <span className="text-sm md:text-base">{stat.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactCTA
