import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, Mail, Github, Linkedin, Copy, Check, Send } from 'lucide-react'
import TiltCard from '../components/UI/TiltCard'

const Contact = () => {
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
      label: 'Email',
      value: 'sayednezamuddinhashimi@gmail.com',
      link: 'mailto:sayednezamuddinhashimi@gmail.com',
      external: false,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'sayednezamuddinhashimi-prog',
      link: 'https://github.com/sayednezamuddinhashimi-prog',
      external: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Sayed Nezamuddin Hashimi',
      link: 'https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398',
      external: true,
    },
  ]

  const projectTypes = [
    'Website Development',
    'Custom Software Development',
    'Database Solutions',
    'Data Analysis',
    'Machine Learning',
    'Collaboration',
    'General Inquiry',
    'Other',
  ]

  const faqs = [
    {
      question: 'How can I discuss a project with you?',
      answer: 'You can reach out through the contact form on this page or email me directly at sayednezamuddinhashimi@gmail.com. I typically respond within 24-48 hours. Include details about your project idea, main features, and any specific requirements you have in mind.',
    },
    {
      question: 'What information should I include in my message?',
      answer: 'The more details you provide, the better I can understand your needs. Include your project idea, main features you want, target users, preferred technologies (if any), and your timeline. If you have examples of similar projects or design references, those are helpful too.',
    },
    {
      question: 'Can I contact you about collaboration?',
      answer: 'Absolutely! I am always interested in collaboration opportunities, especially in web development, software development, and data science projects. Feel free to reach out with your collaboration idea and we can discuss how we might work together.',
    },
    {
      question: 'Can I ask about a software development idea?',
      answer: 'Yes, I am happy to discuss software development ideas and provide technical guidance. Whether you are in the early planning stages or have a specific concept in mind, I can help you think through the technical approach and implementation possibilities.',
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
      newErrors.fullName = 'Full name is required'
    } else if (formState.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters'
    } else if (formState.fullName.trim().length > 100) {
      newErrors.fullName = 'Full name must be less than 100 characters'
    }

    if (!formState.email.trim()) {
      newErrors.email = 'Email is required'
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formState.email)) {
        newErrors.email = 'Please enter a valid email address'
      }
    }

    if (!formState.subject.trim()) {
      newErrors.subject = 'Subject is required'
    } else if (formState.subject.trim().length < 5) {
      newErrors.subject = 'Subject must be at least 5 characters'
    } else if (formState.subject.trim().length > 200) {
      newErrors.subject = 'Subject must be less than 200 characters'
    }

    if (!formState.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formState.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters'
    } else if (formState.message.trim().length > 2000) {
      newErrors.message = 'Message must be less than 2000 characters'
    }

    // CAPTCHA validation
    const correctAnswer = captchaQuestion.num1 + captchaQuestion.num2
    if (!formState.captchaAnswer || parseInt(formState.captchaAnswer) !== correctAnswer) {
      newErrors.captcha = 'Incorrect answer. Please try again.'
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
      // Call Netlify serverless function
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formState.fullName,
          email: formState.email,
          subject: formState.subject,
          projectType: formState.projectType,
          budget: formState.budget,
          message: formState.message,
        }),
      })

      const data = await response.json()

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
        throw new Error(data.error || 'Failed to send message')
      }
    } catch (error) {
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
    <div className="min-h-screen bg-contact futuristic-bg">
      {/* Background Elements */}
      <div className="bg-contact-wave" />
      <div className="bg-contact-particle" />
      <div className="bg-contact-particle" />
      <div className="bg-contact-particle" />
      <div className="bg-contact-particle" />
      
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
              Let's Start a <span className="gradient-text">Conversation</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              Have a project idea, a question, or an opportunity to collaborate? I'd be happy to hear from you. Let's discuss how we can turn your ideas into practical digital solutions.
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
              Get in <span className="gradient-text">Touch</span>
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
                          
                          {info.label === 'Email' && (
                            <button
                              onClick={(e) => { e.preventDefault(); copyEmail() }}
                              className="inline-flex items-center gap-2 text-sm text-accent-blue hover:text-accent-violet transition-colors"
                            >
                              {copied ? (
                                <>
                                  <Check size={16} />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={16} />
                                  <span>Copy email</span>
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
              Send a <span className="gradient-text">Message</span>
            </motion.h2>
            
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="relative bg-background-secondary/30 backdrop-blur-sm p-8 md:p-16 rounded-2xl">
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
                      Message Sent Successfully!
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg text-text-secondary mb-8 max-w-md mx-auto"
                    >
                      Thank you for reaching out. I'll get back to you as soon as possible.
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
                      <span>Send Another Message</span>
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
                          className={`absolute left-0 pointer-events-none transition-all duration-300 font-medium ${
                            isFieldFocusedOrFilled('fullName') ? 'text-accent-blue' : 'text-text-muted'
                          }`}
                        >
                          Full Name <span className="text-red-500">*</span>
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
                            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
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
                          className={`absolute left-0 pointer-events-none transition-all duration-300 font-medium ${
                            isFieldFocusedOrFilled('email') ? 'text-accent-blue' : 'text-text-muted'
                          }`}
                        >
                          Email Address <span className="text-red-500">*</span>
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
                            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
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
                          className={`absolute left-0 pointer-events-none transition-all duration-300 font-medium ${
                            isFieldFocusedOrFilled('subject') ? 'text-accent-blue' : 'text-text-muted'
                          }`}
                        >
                          Subject <span className="text-red-500">*</span>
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
                            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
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
                          Project Type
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
                              {formState.projectType || 'Select a project type'}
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
                        className={`absolute left-0 pointer-events-none transition-all duration-300 font-medium ${
                          isFieldFocusedOrFilled('budget') ? 'text-accent-blue' : 'text-text-muted'
                        }`}
                      >
                        Budget <span className="text-text-muted text-xs">(Optional)</span>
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
                          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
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
                        className={`absolute left-0 pointer-events-none transition-all duration-300 font-medium ${
                          isFieldFocusedOrFilled('message') ? 'text-accent-blue' : 'text-text-muted'
                        }`}
                      >
                        Message <span className="text-red-500">*</span>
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
                          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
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
                        className={`absolute left-0 pointer-events-none transition-all duration-300 font-medium ${
                          isFieldFocusedOrFilled('captchaAnswer') ? 'text-accent-blue' : 'text-text-muted'
                        }`}
                      >
                        What is {captchaQuestion.num1} + {captchaQuestion.num2}? <span className="text-red-500">*</span>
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
                          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"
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
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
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
              Connect on <span className="gradient-text">Social Platforms</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
              Follow my work and connect with me on professional platforms to stay updated on my projects and activities.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/sayednezamuddinhashimi-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:sayednezamuddinhashimi@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-tertiary text-text-primary rounded-lg border border-border-light hover:border-accent-blue/50 transition-all duration-300"
              >
                <Mail size={20} />
                <span>Email</span>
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
              Certifications & <span className="gradient-text">Achievements</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto text-center">
              Professional certifications and key achievements that showcase my expertise and dedication to continuous learning.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">💻</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Web Development</h3>
                    <p className="text-sm text-text-secondary">Expertise in HTML, CSS, JavaScript, PHP, and Laravel framework for building dynamic web applications.</p>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-violet/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🐍</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Python & Data Science</h3>
                    <p className="text-sm text-text-secondary">Proficient in Python programming, Pandas for data analysis, and data science methodologies.</p>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">AI Certificate</h3>
                    <p className="text-sm text-text-secondary">Certified in Artificial Intelligence through the Hour of Code competition with comprehensive knowledge of AI concepts and applications.</p>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="glass-card rounded-xl border border-border-light p-6 hover:border-accent-blue/30 transition-all duration-300 md:col-span-2 lg:col-span-3">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center flex-shrink-0">
                    <Github size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Learning Management System (LMS)</h3>
                    <p className="text-sm text-text-secondary mb-3">Complete LMS project with user management, course tracking, and interactive learning features.</p>
                    <a
                      href="https://github.com/sayednezamuddinhashimi-prog/CompletedProjectByHashimi317/releases/tag/v1.0.0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-accent-blue to-accent-violet text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300"
                    >
                      <Github size={16} />
                      <span>Download from GitHub</span>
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
              Frequently Asked <span className="gradient-text">Questions</span>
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
  )
}

export default Contact
