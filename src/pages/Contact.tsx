import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, Mail, Github, Linkedin, Copy, Check, Send, Video } from 'lucide-react'
import TiltCard from '../components/UI/TiltCard'
import { useTranslation } from '../contexts/LanguageContext'

const Contact = () => {
  const { t, language } = useTranslation()
  const isRTL = language === 'da' || language === 'ps'
  const [mounted, setMounted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    subject: '',
    projectType: '',
    budget: '',
    message: '',
    captchaAnswer: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [captchaQuestion, setCaptchaQuestion] = useState({ num1: 0, num2: 0 })

  useEffect(() => {
    setMounted(true)
    // Generate random math CAPTCHA
    generateCaptcha()
  }, [])

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1
    setCaptchaQuestion({ num1, num2 })
  }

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

  const contactInfo = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'sayednezamuddinhashimi@gmail.com',
      link: 'mailto:sayednezamuddinhashimi@gmail.com',
      external: false,
    },
    {
      icon: Github,
      label: t('contact.github'),
      value: 'sayednezamuddinhashimi-prog',
      link: 'https://github.com/sayednezamuddinhashimi-prog',
      external: true,
    },
    {
      icon: Linkedin,
      label: t('contact.linkedin'),
      value: t('hero.name'),
      link: 'https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398',
      external: true,
    },
  ]

  const projectTypes = [
    t('contact.projectTypes.website'),
    t('contact.projectTypes.software'),
    t('contact.projectTypes.database'),
    t('contact.projectTypes.data'),
    t('contact.projectTypes.ml'),
    t('contact.projectTypes.collaboration'),
    t('contact.projectTypes.inquiry'),
    t('contact.projectTypes.other'),
  ]

  const faqs = [
    {
      question: t('contact.faq.q1.question'),
      answer: t('contact.faq.q1.answer'),
    },
    {
      question: t('contact.faq.q2.question'),
      answer: t('contact.faq.q2.answer'),
    },
    {
      question: t('contact.faq.q3.question'),
      answer: t('contact.faq.q3.answer'),
    },
    {
      question: t('contact.faq.q4.question'),
      answer: t('contact.faq.q4.answer'),
    },
  ]

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('sayednezamuddinhashimi@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formState.fullName.trim()) {
      newErrors.fullName = t('contact.form.fullNameRequired')
    } else if (formState.fullName.trim().length < 2) {
      newErrors.fullName = t('contact.form.fullNameMin')
    } else if (formState.fullName.trim().length > 100) {
      newErrors.fullName = t('contact.form.fullNameMax')
    }

    if (!formState.email.trim()) {
      newErrors.email = t('contact.form.emailRequired')
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formState.email)) {
        newErrors.email = t('contact.form.emailInvalid')
      }
    }

    if (!formState.subject.trim()) {
      newErrors.subject = t('contact.form.subjectRequired')
    } else if (formState.subject.trim().length < 5) {
      newErrors.subject = t('contact.form.subjectMin')
    } else if (formState.subject.trim().length > 200) {
      newErrors.subject = t('contact.form.subjectMax')
    }

    if (!formState.message.trim()) {
      newErrors.message = t('contact.form.messageRequired')
    } else if (formState.message.trim().length < 20) {
      newErrors.message = t('contact.form.messageMin')
    } else if (formState.message.trim().length > 2000) {
      newErrors.message = t('contact.form.messageMax')
    }

    // CAPTCHA validation
    const correctAnswer = captchaQuestion.num1 + captchaQuestion.num2
    if (!formState.captchaAnswer || parseInt(formState.captchaAnswer) !== correctAnswer) {
      newErrors.captcha = t('contact.form.captchaError')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      // Encode form data for Netlify Forms
      const formData = new URLSearchParams()
      formData.append('form-name', 'contact')
      formData.append('fullName', formState.fullName)
      formData.append('email', formState.email)
      formData.append('subject', formState.subject)
      formData.append('projectType', formState.projectType)
      formData.append('budget', formState.budget)
      formData.append('message', formState.message)

      // Submit to Netlify Forms using POST with proper encoding
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setFormState({
          fullName: '',
          email: '',
          subject: '',
          projectType: '',
          budget: '',
          message: '',
          captchaAnswer: '',
        })
        generateCaptcha()
      } else {
        const errorText = await response.text()
        console.error('Form submission error:', errorText)
        throw new Error('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitError(error instanceof Error ? error.message : 'Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName)
  }

  const handleBlur = () => {
    setFocusedField(null)
  }

  const isFieldFocusedOrFilled = (fieldName: string) => {
    return focusedField === fieldName || formState[fieldName as keyof typeof formState].length > 0
  }

  return (
    <div className="min-h-screen bg-contact futuristic-bg relative">
      {/* Background Elements */}
      <div className="bg-contact-wave absolute inset-0 pointer-events-none z-0" />
      <div className="bg-contact-particle absolute inset-0 pointer-events-none z-0" />
      <div className="bg-contact-particle absolute inset-0 pointer-events-none z-0" />
      <div className="bg-contact-particle absolute inset-0 pointer-events-none z-0" />
      <div className="bg-contact-particle absolute inset-0 pointer-events-none z-0" />
      
      {/* Content */}
      <div className="relative z-10">
      
      {/* Contact Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="section-container px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            className="max-w-6xl mx-auto text-center"
          >
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-text-primary mb-6">
              {t('contact.hero.title')} <span className="gradient-text">{t('contact.hero.titleHighlight')}</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('contact.hero.description')}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Section */}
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
              {t('contact.touch.title')} <span className="gradient-text">{t('contact.touch.titleHighlight')}</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <Link
                        to={info.link}
                        target={info.external ? '_blank' : undefined}
                        rel={info.external ? 'noopener noreferrer' : undefined}
                        className="block"
                      >
                        <div className="glass-card p-8 rounded-2xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                          <div className="w-16 h-16 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-xl flex items-center justify-center mb-6">
                            <Icon className="text-accent-blue" size={32} />
                          </div>
                          
                          <h3 className="text-xl font-semibold text-text-primary mb-2">{info.label}</h3>
                          
                          <p className="text-base text-text-secondary mb-4 break-all">{info.value}</p>
                          
                          {info.label === t('contact.email') && (
                            <button
                              onClick={(e) => { e.preventDefault(); copyEmail() }}
                              className="inline-flex items-center gap-2 text-sm text-accent-blue hover:text-accent-violet transition-colors"
                            >
                              {copied ? (
                                <>
                                  <Check size={16} />
                                  <span>{t('contact.copied')}</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={16} />
                                  <span>{t('contact.copyEmail')}</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </Link>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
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
              {t('contact.form.title')} <span className="gradient-text">{t('contact.form.titleHighlight')}</span>
            </motion.h2>
            
            <motion.div variants={itemVariants}>
              <form 
                onSubmit={handleSubmit} 
                className="relative bg-background-secondary/30 backdrop-blur-sm p-8 md:p-16 rounded-2xl" 
                dir={isRTL ? 'rtl' : 'ltr'}
                name="contact"
                method="POST"
                data-netlify="true"
              >
                {/* Netlify Forms hidden input */}
                <input type="hidden" name="form-name" value="contact" />
                
                {/* Honeypot field for bot detection */}
                <input
                  type="text"
                  name="website"
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', duration: 0.6, delay: 0.1 }}
                      className="w-24 h-24 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8"
                    >
                      <Check className="text-green-500" size={48} />
                    </motion.div>
                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-3xl font-semibold text-text-primary mb-4"
                    >
                      {t('contact.form.success.title')}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg text-text-secondary mb-8 max-w-md mx-auto"
                    >
                      {t('contact.form.success.description')}
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      type="button"
                      onClick={() => {
                        setSubmitSuccess(false)
                        generateCaptcha()
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue text-white font-medium rounded-xl hover:bg-accent-blue/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/25"
                    >
                      <Send size={18} />
                      <span>{t('contact.form.success.sendAnother')}</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <div className="relative z-10 space-y-6">
                    {/* Row 1: Full Name and Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div className="relative group">
                        <motion.label
                          htmlFor="fullName"
                          initial={false}
                          animate={{
                            top: isFieldFocusedOrFilled('fullName') ? '-20px' : '10px',
                            fontSize: isFieldFocusedOrFilled('fullName') ? '11px' : '15px',
                            color: isFieldFocusedOrFilled('fullName') ? (errors.fullName ? '#ef4444' : '#3b82f6') : '#9ca3af'
                          }}
                          className={`absolute ${isRTL ? 'right-0' : 'left-0'} pointer-events-none transition-all duration-300 font-medium ${
                            isFieldFocusedOrFilled('fullName') ? 'text-accent-blue' : 'text-text-muted'
                          }`}
                        >
                          {t('contact.form.fullName')} <span className="text-red-500">*</span>
                        </motion.label>
                        <div className="relative">
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formState.fullName}
                            onChange={handleInputChange}
                            onFocus={() => handleFocus('fullName')}
                            onBlur={() => handleBlur()}
                            placeholder=""
                            className={`w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 focus:outline-none ${
                              errors.fullName 
                                ? 'border-red-500' 
                                : 'border-border-light'
                            }`}
                            disabled={isSubmitting}
                            style={{
                              borderBottom: '2px solid',
                              borderBottomColor: errors.fullName ? '#ef4444' : (focusedField === 'fullName' ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)'),
                              boxShadow: focusedField === 'fullName' ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                              background: focusedField === 'fullName' ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                            }}
                          />
                          <motion.div
                            className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan`}
                            initial={{ width: '0%' }}
                            animate={{ width: focusedField === 'fullName' ? '100%' : '0%' }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                          />
                        </div>
                        <AnimatePresence>
                          {errors.fullName && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="mt-2 text-sm text-red-500"
                            >
                              {errors.fullName}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Email */}
                      <div className="relative group">
                        <motion.label
                          htmlFor="email"
                          initial={false}
                          animate={{
                            top: isFieldFocusedOrFilled('email') ? '-20px' : '10px',
                            fontSize: isFieldFocusedOrFilled('email') ? '11px' : '15px',
                            color: isFieldFocusedOrFilled('email') ? (errors.email ? '#ef4444' : '#3b82f6') : '#9ca3af'
                          }}
                          className={`absolute ${isRTL ? 'right-0' : 'left-0'} pointer-events-none transition-all duration-300 font-medium ${
                            isFieldFocusedOrFilled('email') ? 'text-accent-blue' : 'text-text-muted'
                          }`}
                        >
                          {t('contact.form.email')} <span className="text-red-500">*</span>
                        </motion.label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={handleInputChange}
                            onFocus={() => handleFocus('email')}
                            onBlur={() => handleBlur()}
                            placeholder=""
                            className={`w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 focus:outline-none ${
                              errors.email 
                                ? 'border-red-500' 
                                : 'border-border-light'
                            }`}
                            disabled={isSubmitting}
                            style={{
                              borderBottom: '2px solid',
                              borderBottomColor: errors.email ? '#ef4444' : (focusedField === 'email' ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)'),
                              boxShadow: focusedField === 'email' ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                              background: focusedField === 'email' ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                            }}
                          />
                          <motion.div
                            className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan`}
                            initial={{ width: '0%' }}
                            animate={{ width: focusedField === 'email' ? '100%' : '0%' }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                          />
                        </div>
                        <AnimatePresence>
                          {errors.email && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="mt-2 text-sm text-red-500"
                            >
                              {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Row 2: Subject and Project Type */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Subject */}
                      <div className="relative group">
                        <motion.label
                          htmlFor="subject"
                          initial={false}
                          animate={{
                            top: isFieldFocusedOrFilled('subject') ? '-20px' : '10px',
                            fontSize: isFieldFocusedOrFilled('subject') ? '11px' : '15px',
                            color: isFieldFocusedOrFilled('subject') ? (errors.subject ? '#ef4444' : '#3b82f6') : '#9ca3af'
                          }}
                          className={`absolute ${isRTL ? 'right-0' : 'left-0'} pointer-events-none transition-all duration-300 font-medium ${
                            isFieldFocusedOrFilled('subject') ? 'text-accent-blue' : 'text-text-muted'
                          }`}
                        >
                          {t('contact.form.subject')} <span className="text-red-500">*</span>
                        </motion.label>
                        <div className="relative">
                          <input
                            type="text"
                            id="subject"
                            name="subject"
                            value={formState.subject}
                            onChange={handleInputChange}
                            onFocus={() => handleFocus('subject')}
                            onBlur={() => handleBlur()}
                            placeholder=""
                            className={`w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 focus:outline-none ${
                              errors.subject 
                                ? 'border-red-500' 
                                : 'border-border-light'
                            }`}
                            disabled={isSubmitting}
                            style={{
                              borderBottom: '2px solid',
                              borderBottomColor: errors.subject ? '#ef4444' : (focusedField === 'subject' ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)'),
                              boxShadow: focusedField === 'subject' ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                              background: focusedField === 'subject' ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                            }}
                          />
                          <motion.div
                            className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan`}
                            initial={{ width: '0%' }}
                            animate={{ width: focusedField === 'subject' ? '100%' : '0%' }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                          />
                        </div>
                        <AnimatePresence>
                          {errors.subject && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="mt-2 text-sm text-red-500"
                            >
                              {errors.subject}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Project Type - Underline Style Dropdown */}
                      <div className="relative pt-4 group">
                        <label
                          htmlFor="projectType"
                          className="block text-xs font-medium text-text-muted mb-2"
                        >
                          {t('contact.form.projectType')}
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className={`w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 focus:outline-none text-left flex items-center justify-between ${
                              dropdownOpen ? 'border-accent-blue' : 'border-border-light'
                            }`}
                            disabled={isSubmitting}
                            style={{
                              borderBottom: '2px solid',
                              borderBottomColor: dropdownOpen ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)',
                              boxShadow: dropdownOpen ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                              background: dropdownOpen ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                            }}
                          >
                            <span className={formState.projectType ? 'text-text-primary' : 'text-text-muted'}>
                              {formState.projectType || t('contact.form.selectProjectType')}
                            </span>
                            <motion.div
                              animate={{ rotate: dropdownOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown size={18} className="text-text-muted flex-shrink-0" />
                            </motion.div>
                          </button>
                          <motion.div
                            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
                            initial={{ width: '0%' }}
                            animate={{ width: dropdownOpen ? '100%' : '0%' }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                          />
                        </div>
                        <AnimatePresence>
                          {dropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="absolute top-full left-0 right-0 mt-2 bg-background-secondary border border-border-light rounded-lg shadow-xl z-50 overflow-hidden"
                            >
                              {projectTypes.map((type) => (
                                <button
                                  key={type}
                                  type="button"
                                  onClick={() => {
                                    setFormState(prev => ({ ...prev, projectType: type }))
                                    setDropdownOpen(false)
                                  }}
                                  className={`w-full px-4 py-3 text-left transition-colors hover:bg-background-tertiary ${
                                    formState.projectType === type ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-primary'
                                  }`}
                                >
                                  {type}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Row 3: Budget (Optional) */}
                    <div className="relative group">
                      <motion.label
                        htmlFor="budget"
                        initial={false}
                        animate={{
                          top: isFieldFocusedOrFilled('budget') ? '-20px' : '10px',
                          fontSize: isFieldFocusedOrFilled('budget') ? '11px' : '15px',
                          color: isFieldFocusedOrFilled('budget') ? '#3b82f6' : '#9ca3af'
                        }}
                        className={`absolute ${isRTL ? 'right-0' : 'left-0'} pointer-events-none transition-all duration-300 font-medium ${
                          isFieldFocusedOrFilled('budget') ? 'text-accent-blue' : 'text-text-muted'
                        }`}
                      >
                        {t('contact.form.budget')} <span className="text-text-muted text-xs">{t('contact.form.budgetOptional')}</span>
                      </motion.label>
                      <div className="relative">
                        <input
                          type="text"
                          id="budget"
                          name="budget"
                          value={formState.budget}
                          onChange={handleInputChange}
                          onFocus={() => handleFocus('budget')}
                          onBlur={() => handleBlur()}
                          placeholder=""
                          className="w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 focus:outline-none border-border-light"
                          disabled={isSubmitting}
                          style={{
                            borderBottom: '2px solid',
                            borderBottomColor: focusedField === 'budget' ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)',
                            boxShadow: focusedField === 'budget' ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                            background: focusedField === 'budget' ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                          }}
                        />
                        <motion.div
                          className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan`}
                          initial={{ width: '0%' }}
                          animate={{ width: focusedField === 'budget' ? '100%' : '0%' }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                        />
                      </div>
                    </div>

                    {/* Row 4: Message */}
                    <div className="relative group">
                      <motion.label
                        htmlFor="message"
                        initial={false}
                        animate={{
                          top: isFieldFocusedOrFilled('message') ? '-20px' : '10px',
                          fontSize: isFieldFocusedOrFilled('message') ? '11px' : '15px',
                          color: isFieldFocusedOrFilled('message') ? (errors.message ? '#ef4444' : '#3b82f6') : '#9ca3af'
                        }}
                        className={`absolute ${isRTL ? 'right-0' : 'left-0'} pointer-events-none transition-all duration-300 font-medium ${
                          isFieldFocusedOrFilled('message') ? 'text-accent-blue' : 'text-text-muted'
                        }`}
                      >
                        {t('contact.form.message')} <span className="text-red-500">*</span>
                      </motion.label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleInputChange}
                          onFocus={() => handleFocus('message')}
                          onBlur={() => handleBlur()}
                          placeholder=""
                          rows={5}
                          className="w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 resize-none focus:outline-none border-border-light"
                          disabled={isSubmitting}
                          style={{
                            borderBottom: '2px solid',
                            borderBottomColor: errors.message ? '#ef4444' : (focusedField === 'message' ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)'),
                            boxShadow: focusedField === 'message' ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                            background: focusedField === 'message' ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                          }}
                        />
                        <motion.div
                          className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan`}
                          initial={{ width: '0%' }}
                          animate={{ width: focusedField === 'message' ? '100%' : '0%' }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                        />
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <AnimatePresence>
                          {errors.message && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="text-sm text-red-500"
                            >
                              {errors.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                        <motion.p
                          initial={false}
                          animate={{
                            color: formState.message.length > 1800 ? '#ef4444' : formState.message.length > 1500 ? '#eab308' : '#9ca3af'
                          }}
                          className={`text-sm ml-auto ${errors.message ? 'text-red-500' : ''}`}
                        >
                          {formState.message.length} / 2000
                        </motion.p>
                      </div>
                    </div>

                    {/* CAPTCHA Field */}
                    <div className="relative group">
                      <motion.label
                        htmlFor="captchaAnswer"
                        initial={false}
                        animate={{
                          top: isFieldFocusedOrFilled('captchaAnswer') ? '-20px' : '10px',
                          fontSize: isFieldFocusedOrFilled('captchaAnswer') ? '11px' : '15px',
                          color: isFieldFocusedOrFilled('captchaAnswer') ? (errors.captcha ? '#ef4444' : '#3b82f6') : '#9ca3af'
                        }}
                        className={`absolute ${isRTL ? 'right-0' : 'left-0'} pointer-events-none transition-all duration-300 font-medium ${
                          isFieldFocusedOrFilled('captchaAnswer') ? 'text-accent-blue' : 'text-text-muted'
                        }`}
                      >
                        {t('contact.form.captcha')} {captchaQuestion.num1} + {captchaQuestion.num2}{!isRTL ? '?' : ''} <span className="text-red-500">*</span>
                      </motion.label>
                      <div className="relative">
                        <input
                          type="text"
                          id="captchaAnswer"
                          name="captchaAnswer"
                          value={formState.captchaAnswer}
                          onChange={handleInputChange}
                          onFocus={() => handleFocus('captchaAnswer')}
                          onBlur={() => handleBlur()}
                          placeholder=""
                          className="w-full px-0 py-3 bg-transparent text-text-primary text-base transition-all duration-300 focus:outline-none border-border-light"
                          disabled={isSubmitting}
                          style={{
                            borderBottom: '2px solid',
                            borderBottomColor: errors.captcha ? '#ef4444' : (focusedField === 'captchaAnswer' ? '#3b82f6' : 'rgba(148, 163, 184, 0.2)'),
                            boxShadow: focusedField === 'captchaAnswer' ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
                            background: focusedField === 'captchaAnswer' ? 'linear-gradient(180deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)' : 'transparent'
                          }}
                        />
                        <motion.div
                          className={`absolute bottom-0 ${isRTL ? 'right-0' : 'left-0'} h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan`}
                          initial={{ width: '0%' }}
                          animate={{ width: focusedField === 'captchaAnswer' ? '100%' : '0%' }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                        />
                      </div>
                      <AnimatePresence>
                        {errors.captcha && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mt-2 text-sm text-red-500"
                          >
                            {errors.captcha}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {submitError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-red-500/10 border-b-2 border-red-500"
                      >
                        <p className="text-sm text-red-500">
                          {submitError}
                        </p>
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full px-8 py-4 bg-accent-blue text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 hover:bg-accent-blue/90"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block mr-2" />
                          <span>{t('contact.form.sending')}</span>
                        </>
                      ) : (
                        <>
                          <span>{t('contact.form.submit')}</span>
                        </>
                      )}
                    </motion.button>

                    <p className="text-xs text-text-muted text-center">
                      Note: Email delivery requires backend integration. This form demonstrates the UI and validation.
                    </p>
                  </div>
                )}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Connection Section */}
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
              {t('contact.social.title')} <span className="gradient-text">{t('contact.social.titleHighlight')}</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
              {t('contact.social.description')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/sayednezamuddinhashimi-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
              >
                <Github size={20} />
                <span>{t('contact.github')}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
              >
                <Linkedin size={20} />
                <span>{t('contact.linkedin')}</span>
              </a>
              <a
                href="https://www.tiktok.com/@www.blackhat317.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-violet/50 transition-all duration-300"
              >
                <Video size={20} />
                <span>TikTok</span>
              </a>
              <a
                href="mailto:sayednezamuddinhashimi@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
              >
                <Mail size={20} />
                <span>{t('contact.email')}</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certifications & Achievements Section */}
      <section className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6 text-center">
              {t('contact.certifications.title')} <span className="gradient-text">{t('contact.certifications.titleHighlight')}</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto text-center">
              {t('contact.certifications.description')}
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">💻</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{t('contact.certifications.webDev.title')}</h3>
                    <p className="text-sm text-text-secondary">{t('contact.certifications.webDev.description')}</p>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-violet/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🐍</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{t('contact.certifications.python.title')}</h3>
                    <p className="text-sm text-text-secondary">{t('contact.certifications.python.description')}</p>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{t('contact.certifications.ai.title')}</h3>
                    <p className="text-sm text-text-secondary">{t('contact.certifications.ai.description')}</p>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300 md:col-span-2 lg:col-span-3">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center flex-shrink-0">
                    <Github size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{t('contact.certifications.lms.title')}</h3>
                    <p className="text-sm text-text-secondary mb-3">{t('contact.certifications.lms.description')}</p>
                    <a
                      href="https://github.com/sayednezamuddinhashimi-prog/CompletedProjectByHashimi317/releases/tag/v1.0.0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-accent-blue to-accent-violet text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300"
                    >
                      <Github size={16} />
                      <span>{t('contact.certifications.lms.download')}</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-background-primary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-12 text-center">
              {t('contact.faq.title')}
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
      </div>
    </div>
  )
}

export default Contact
