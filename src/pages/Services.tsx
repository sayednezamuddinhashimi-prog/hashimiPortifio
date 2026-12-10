import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp, Globe, Code2, Database, Brain, MessageSquare, CheckCircle, Layout, Server, FileCode, Braces, Layers, Workflow, Cpu } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'

const Services = () => {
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
      title: 'Website Development',
      description: 'Building responsive, user-friendly websites with modern web technologies.',
      capabilities: ['Responsive website interfaces', 'Frontend development', 'Website layouts and components', 'Website improvements and maintenance'],
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel'],
    },
    {
      icon: Code2,
      title: 'Custom Software Development',
      description: 'Developing practical software solutions designed around specific user requirements.',
      capabilities: ['Custom application development', 'Desktop application interfaces', 'Application functionality and workflows', 'Software improvements and maintenance'],
      technologies: ['JavaScript', 'Node.js', 'Electron', 'Python'],
    },
    {
      icon: Database,
      title: 'Database Solutions',
      description: 'Designing and implementing database-backed solutions for organizing and managing information.',
      capabilities: ['Database structure design', 'Data storage and retrieval', 'CRUD functionality', 'Database integration'],
      technologies: ['SQLite'],
    },
    {
      icon: Brain,
      title: 'Data Analysis',
      description: 'Working with datasets to clean, organize, explore, and understand information.',
      capabilities: ['Data cleaning', 'Missing-value handling', 'Exploratory data analysis', 'Basic data visualization'],
      technologies: ['Python', 'Pandas', 'NumPy'],
      note: 'Currently developing this area',
    },
    {
      icon: Cpu,
      title: 'Machine Learning Exploration',
      description: 'Exploring machine learning concepts and applying programming skills to practical learning projects.',
      capabilities: ['Understanding ML concepts', 'Building learning projects', 'Applying algorithms to problems'],
      technologies: ['Python'],
      note: 'Area of active learning',
    },
    {
      icon: MessageSquare,
      title: 'Technical Consultation and Project Planning',
      description: 'Helping discuss software ideas, technical requirements, and possible implementation approaches.',
      capabilities: ['Project requirement discussion', 'Technical approach planning', 'Feature definition', 'Implementation guidance'],
      technologies: [],
      note: 'Collaboration and planning service',
    },
  ]

  const processSteps = [
    { number: '01', title: 'Discovery', description: 'Understand the idea and requirements' },
    { number: '02', title: 'Planning', description: 'Define the features and technical approach' },
    { number: '03', title: 'Design', description: 'Plan the interface and user experience' },
    { number: '04', title: 'Development', description: 'Implement the required functionality' },
    { number: '05', title: 'Testing', description: 'Check functionality and fix issues' },
    { number: '06', title: 'Delivery', description: 'Prepare and deliver the completed solution' },
  ]

  const technologies = [
    { name: 'Python', icon: FileCode },
    { name: 'Java', icon: Braces },
    { name: 'JavaScript', icon: Code2 },
    { name: 'HTML', icon: Layout },
    { name: 'CSS', icon: Layers },
    { name: 'PHP', icon: FileCode },
    { name: 'Laravel', icon: Workflow },
    { name: 'Node.js', icon: Server },
    { name: 'SQLite', icon: Database },
    { name: 'Electron', icon: Cpu },
  ]

  const principles = [
    { icon: CheckCircle, title: 'Practical Solutions', description: 'Focus on building functional, useful solutions that address real needs' },
    { icon: Layout, title: 'Functionality & Usability', description: 'Attention to creating interfaces that work well and are easy to use' },
    { icon: Brain, title: 'Continuous Learning', description: 'Commitment to improving skills and staying current with technologies' },
    { icon: MessageSquare, title: 'Clear Communication', description: 'Interest in understanding project requirements and keeping communication open' },
    { icon: Code2, title: 'Maintainable Code', description: 'Writing code that is organized, documented, and easy to understand' },
  ]

  const faqs = [
    {
      question: 'What types of websites can you develop?',
      answer: 'I can build responsive websites using HTML, CSS, JavaScript, and PHP with the Laravel framework. This includes frontend interfaces, website layouts, and basic web functionality. I focus on creating practical, user-friendly designs that work across different devices.',
    },
    {
      question: 'Can you build custom desktop applications?',
      answer: 'Yes, I have experience building desktop applications using HTML, CSS, JavaScript with Node.js and Electron. My Laboratory Management System project demonstrates this capability, featuring a professional medical laboratory management solution with multi-user authentication, comprehensive test management, financial tracking, and interactive analytics dashboard with both desktop and web deployment options.',
    },
    {
      question: 'Can we discuss a project before starting?',
      answer: 'Absolutely. I offer technical consultation and project planning services where we can discuss your idea, requirements, and possible implementation approaches. This helps ensure we have a clear understanding of the project before development begins.',
    },
    {
      question: 'How do I request a project estimate?',
      answer: 'To request a project estimate, please contact me through the contact page with details about your project. Include information about what you want to build, the main features you need, and any specific requirements. Once I understand the scope, we can discuss timelines and estimates.',
    },
    {
      question: 'What information should I provide about my project?',
      answer: 'The more information you can provide, the better. Include your project idea, main features, target users, any specific technologies you prefer, and your timeline. If you have examples of similar projects or design references, those are helpful too.',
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
              Digital Solutions Designed to Bring Your <span className="gradient-text">Ideas to Life</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              I help turn ideas into practical digital solutions through web development, software development, and database-focused applications.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  Discuss Your Project
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="lg" className="group">
                  Explore My Work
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
              Services I <span className="gradient-text">Offer</span>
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
                                  className="px-3 py-1 bg-background-tertiary text-text-secondary text-xs rounded-full border border-border-light"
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
              My Development <span className="gradient-text">Process</span>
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
              Technologies Behind My <span className="gradient-text">Services</span>
            </motion.h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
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
              Featured <span className="gradient-text">Work</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-card p-8 md:p-12 rounded-2xl border border-border-light">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">Laboratory Management System</h3>
              <p className="text-base text-text-secondary mb-6 leading-relaxed">
                A comprehensive desktop application that demonstrates practical application of multiple technologies in a real-world project.
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Key Features Demonstrating My Capabilities</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>Desktop application development</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>Database-backed functionality</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>User and role management</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>Record management</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>Reports and billing workflows</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <CheckCircle className="text-accent-blue" size={16} />
                    <span>Authentication and access control</span>
                  </div>
                </div>
              </div>

              <Link to="/projects">
                <Button variant="primary" size="lg" className="group">
                  View Project Details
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
              Why Work <span className="gradient-text">With Me</span>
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
              Project <span className="gradient-text">Inquiry</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
              Every project is unique. I'd be happy to discuss your requirements and provide an estimate based on the scope and complexity of your needs.
            </motion.p>

            <motion.div variants={itemVariants}>
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  Request a Project Discussion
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
              Have a Project in <span className="gradient-text">Mind</span>?
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              Let's discuss your idea and explore how we can turn it into a practical digital solution.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  Start a Project
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="lg" className="group">
                  Explore My Projects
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
