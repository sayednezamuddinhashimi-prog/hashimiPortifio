import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Globe, Database, Braces, Terminal, Cpu, GitBranch, Layers, Brain, Network, FileCode, Layout, Server, Workflow, Shield, Zap } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'

const Skills = () => {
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
    { name: 'Python', icon: FileCode, description: 'General-purpose programming, data analysis, and automation', status: 'Used in projects' },
    { name: 'Java', icon: Braces, description: 'Object-oriented programming and application development', status: 'Used in projects' },
    { name: 'JavaScript', icon: Code2, description: 'Web development and interactive applications', status: 'Used in projects' },
    { name: 'PHP', icon: FileCode, description: 'Server-side web development with Laravel framework', status: 'Used in projects' },
  ]

  const webTechnologies = [
    { name: 'HTML', icon: Layout, description: 'Structure and content of web pages', status: 'Used in projects' },
    { name: 'CSS', icon: Layers, description: 'Styling and responsive web design', status: 'Used in projects' },
    { name: 'JavaScript', icon: Code2, description: 'Interactive web functionality', status: 'Used in projects' },
    { name: 'Laravel', icon: Workflow, description: 'PHP framework for web applications', status: 'Used in projects' },
  ]

  const frameworksAndTools = [
    { name: 'Laravel', icon: Workflow, description: 'PHP web application framework', status: 'Used in projects' },
    { name: 'Node.js', icon: Server, description: 'JavaScript runtime for backend development', status: 'Used in projects' },
    { name: 'Electron', icon: Cpu, description: 'Cross-platform desktop application development', status: 'Used in projects' },
    { name: 'Git & GitHub', icon: GitBranch, description: 'Version control and code collaboration', status: 'Used in projects' },
    { name: 'VS Code', icon: Terminal, description: 'Code editor and development environment', status: 'Used in projects' },
  ]

  const dataScience = [
    { name: 'Python for Data Science', icon: Database, description: 'Data analysis and manipulation with Python', status: 'Currently learning' },
    { name: 'Data Analysis', icon: Brain, description: 'Exploring and interpreting data patterns', status: 'Currently learning' },
    { name: 'Data Cleaning', icon: Layers, description: 'Preparing and preprocessing data', status: 'Currently learning' },
    { name: 'Machine Learning', icon: Brain, description: 'Building predictive models and algorithms', status: 'Area of interest' },
  ]

  const networking = [
    { name: 'Networking Fundamentals', icon: Network, description: 'Understanding network architecture and connectivity', status: 'Area of interest' },
    { name: 'System Architecture', icon: Cpu, description: 'Learning about system design and infrastructure', status: 'Area of interest' },
  ]

  const learningInterests = [
    { title: 'Software Development', description: 'Building practical software solutions', icon: Code2 },
    { title: 'Web Development', description: 'Creating modern web applications', icon: Globe },
    { title: 'Data Science', description: 'Exploring data analysis and insights', icon: Database },
    { title: 'Machine Learning', description: 'Understanding AI and predictive models', icon: Brain },
    { title: 'Networking', description: 'Learning system architecture and connectivity', icon: Network },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Used in projects':
        return 'bg-accent-blue/20 text-accent-blue border-accent-blue/30'
      case 'Currently learning':
        return 'bg-accent-violet/20 text-accent-violet border-accent-violet/30'
      case 'Area of interest':
        return 'bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30'
      default:
        return 'bg-background-tertiary text-text-secondary border-border-light'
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
              Technologies I Use to Build <span className="gradient-text">Digital Solutions</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              Explore the programming languages, frameworks, tools, and technical areas I have been learning and using in practical development.
            </motion.p>

            <motion.div variants={itemVariants}>
              <button
                onClick={() => document.getElementById('skills-collection')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 text-accent-blue rounded-full border border-accent-blue/30 hover:bg-accent-blue/30 transition-all duration-300"
              >
                <span>View Skills</span>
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
              Programming <span className="gradient-text">Languages</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {programmingLanguages.map((lang) => {
                const Icon = lang.icon
                return (
                  <motion.div
                    key={lang.name}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{lang.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed">{lang.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(lang.status)}`}>
                          {lang.status}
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
              Web Development <span className="gradient-text">Technologies</span>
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
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{tech.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed">{tech.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(tech.status)}`}>
                          {tech.status}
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

      {/* Frameworks and Development Tools */}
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
              Frameworks & <span className="gradient-text">Tools</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {frameworksAndTools.map((tool) => {
                const Icon = tool.icon
                return (
                  <motion.div
                    key={tool.name}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-blue" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{tool.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed">{tool.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(tool.status)}`}>
                          {tool.status}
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
              Data Science & <span className="gradient-text">Machine Learning</span>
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
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-violet" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{skill.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed">{skill.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(skill.status)}`}>
                          {skill.status}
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

      {/* Networking */}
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
              <span className="gradient-text">Networking</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {networking.map((skill) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                  >
                    <TiltCard className="w-full" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 5 : 0}>
                      <div className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 h-full">
                        <div className="w-14 h-14 bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-accent-cyan" size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary mb-2">{skill.name}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed">{skill.description}</p>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getStatusColor(skill.status)}`}>
                          {skill.status}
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
              Practical <span className="gradient-text">Experience</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-card p-8 md:p-12 rounded-2xl border border-border-light">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">Laboratory Management System</h3>
              <p className="text-base text-text-secondary mb-6 leading-relaxed">
                A professional, secure & modern medical laboratory management solution with multi-user authentication, comprehensive test management, and real-time analytics dashboard.
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Technologies Used</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Layout className="text-accent-blue" size={16} />
                    <span>HTML5, CSS3, JavaScript - Interface</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Server className="text-accent-blue" size={16} />
                    <span>Node.js, Express.js - Backend</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Database className="text-accent-blue" size={16} />
                    <span>SQLite - Database Storage</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Cpu className="text-accent-blue" size={16} />
                    <span>Electron - Desktop Application</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Shield className="text-accent-blue" size={16} />
                    <span>JWT - Authentication</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Zap className="text-accent-blue" size={16} />
                    <span>Socket.IO - Real-time Communication</span>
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
              Learning & <span className="gradient-text">Growth</span>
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
              Let's Build Something <span className="gradient-text">Together</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              Have a project idea or need a developer for a digital solution? Let's connect and discuss it.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="group">
                  Contact Me
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="lg" className="group">
                  Explore Projects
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
