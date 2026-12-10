import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Globe, Database, Brain, Network, Cpu, Target, BookOpen, Zap, CheckCircle } from 'lucide-react'
import { Button } from '../components/UI'
import TiltCard from '../components/UI/TiltCard'

const About = () => {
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

  const technicalInterests = [
    { icon: Code2, title: 'Web Development', description: 'Building modern, responsive web applications' },
    { icon: Cpu, title: 'Software Development', description: 'Creating practical software solutions' },
    { icon: Database, title: 'Data Science', description: 'Exploring data analysis and machine learning' },
    { icon: Network, title: 'Networking', description: 'Understanding system architecture and connectivity' },
  ]

  const philosophy = [
    { icon: CheckCircle, title: 'Clean Code', description: 'Writing maintainable and readable code' },
    { icon: Target, title: 'Problem Solving', description: 'Addressing real-world challenges' },
    { icon: Zap, title: 'Continuous Learning', description: 'Always improving technical skills' },
    { icon: Globe, title: 'User-Focused', description: 'Building intuitive applications' },
    { icon: BookOpen, title: 'Practical Learning', description: 'Growing through hands-on projects' },
  ]

  return (
    <div className="min-h-screen bg-background-primary">
      {/* About Hero Section */}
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
                Sayed Nezamuddin <span className="gradient-text">Hashimi</span>
              </h1>
              <p className="text-xl md:text-2xl text-accent-blue font-semibold mb-6">
                Programmer | Web Developer
              </p>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                Curious Mind. Creative Developer. Continuous Learner.
              </p>
            </motion.div>

            {/* Portrait */}
            <motion.div variants={itemVariants} className="flex justify-center mb-12">
              <TiltCard className="relative" maxTilt={typeof window !== 'undefined' && window.innerWidth >= 1024 ? 10 : 0}>
                <div className="relative w-64 h-80 md:w-80 md:h-96">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/30 to-accent-violet/30 rounded-2xl" />
                  <img
                    src="/images/profile/profile.png"
                    alt="Sayed Nezamuddin Hashimi"
                    className="relative w-full h-full object-cover object-top rounded-2xl"
                    loading="eager"
                  />
                </div>
              </TiltCard>
            </motion.div>

            {/* Introduction */}
            <motion.div variants={itemVariants} className="max-w-3xl mx-auto text-center">
              <p className="text-lg md:text-xl text-text-secondary leading-relaxed text-justify">
                I'm a Computer Science student with a deep passion for programming and software development. 
                My journey began with curiosity about how technology works, and it has evolved into a commitment 
                to building practical, user-friendly solutions.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* My Story Section */}
      <section className="py-20 md:py-32 bg-background-secondary">
        <div className="section-container px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-8 text-center">
              My <span className="gradient-text">Story</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="space-y-6 text-lg text-text-secondary leading-relaxed text-justify">
              <p>
                My interest in technology and software development started with a simple curiosity: 
                how do the applications and systems we use every day actually work? This question led me 
                to explore programming, and I quickly discovered the satisfaction of building something 
                from nothing but code.
              </p>
              <p>
                Through practical projects, I've learned that programming is not just about writing code—it's 
                about solving problems, thinking logically, and creating solutions that make people's lives easier. 
                Each project I work on teaches me something new, whether it's a new technology, a better way 
                to structure code, or a different approach to problem-solving.
              </p>
              <p>
                I'm particularly interested in building useful digital solutions that have real-world impact. 
                Whether it's a web application, a data analysis tool, or a system that helps manage information, 
                I find fulfillment in creating things that people can actually use and benefit from.
              </p>
              <p>
                My learning mindset is simple: stay curious, keep building, and never stop improving. 
                Technology evolves rapidly, and I believe the best way to grow is to continuously challenge 
                myself with new projects and technologies.
              </p>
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
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-text-primary mb-8 text-center">
              <span className="gradient-text">Education</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-card p-8 rounded-2xl border border-border-light">
              <h3 className="text-2xl font-semibold text-text-primary mb-2">Computer Science</h3>
              <p className="text-lg text-accent-blue mb-4">Currently Studying</p>
              <p className="text-base text-text-secondary leading-relaxed">
                Pursuing a degree in Computer Science with focus on software development, 
                data structures, algorithms, and practical programming skills.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Technical Interests Section */}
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
              Technical <span className="gradient-text">Interests</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {technicalInterests.map((interest) => {
                const Icon = interest.icon
                return (
                  <motion.div
                    key={interest.title}
                    variants={itemVariants}
                    className="glass-card p-6 rounded-xl border border-border-light hover:border-accent-blue/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="text-accent-blue" size={28} />
                    </div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">{interest.title}</h3>
                    <p className="text-base text-text-secondary">{interest.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Development Philosophy Section */}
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
              Development <span className="gradient-text">Philosophy</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {philosophy.map((item) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    variants={itemVariants}
                    className="glass-card p-6 rounded-xl border border-border-light"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="text-accent-blue" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{item.title}</h3>
                    <p className="text-sm text-text-secondary">{item.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learning Journey Section */}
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
              Learning <span className="gradient-text">Journey</span>
            </motion.h2>
            
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Code2 className="text-accent-blue" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Programming Fundamentals</h3>
                    <p className="text-base text-text-secondary">
                      Started with Python and Java, learning core programming concepts, data structures, and algorithms.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-violet/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Globe className="text-accent-violet" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Web Development</h3>
                    <p className="text-base text-text-secondary">
                      Expanded into web technologies including HTML, CSS, JavaScript, PHP, and Laravel frameworks.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-cyan/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Database className="text-accent-cyan" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Practical Projects</h3>
                    <p className="text-base text-text-secondary">
                      Built the Laboratory Management System, a professional medical laboratory management solution with multi-user authentication, comprehensive test management, and real-time analytics.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="text-accent-blue" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Data Science Exploration</h3>
                    <p className="text-base text-text-secondary">
                      Currently exploring data science and machine learning concepts to expand technical capabilities.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Project Section */}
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
              Featured <span className="gradient-text">Project</span>
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-card p-8 rounded-2xl border border-border-light">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">Laboratory Management System</h3>
              <p className="text-base text-text-secondary mb-6 leading-relaxed">
                A professional, secure & modern medical laboratory management solution built with HTML, CSS, JavaScript, Node.js, and SQLite. 
                Features multi-user authentication, role-based access control, patient management, test catalog, order processing, results entry, financial management, and interactive analytics dashboard.
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Key Features</h4>
                <div className="flex flex-wrap gap-2">
                  {['Multi-User Authentication', 'Patient Management', 'Test Catalog', 'Order Processing', 'Results Entry', 'Financial Management', 'Employee Administration', 'Reporting & Analytics', 'Backup & Restore', '2FA Security'].map((feature) => (
                    <span key={feature} className="px-3 py-1 bg-background-tertiary text-text-secondary text-xs rounded-full border border-border-light">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'SQLite', 'Electron', 'JWT', 'Socket.IO'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 text-accent-blue text-xs rounded-full border border-accent-blue/30">
                      {tech}
                    </span>
                  ))}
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
              Let's Build Something <span className="gradient-text">Together</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
              I'm always interested in collaborating on interesting projects and learning from new challenges. 
              Whether you have a project in mind or just want to connect, I'd love to hear from you.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/projects">
                <Button variant="primary" size="lg" className="group">
                  Explore My Projects
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/skills">
                <Button variant="secondary" size="lg" className="group">
                  View Technical Skills
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="ghost" size="lg" className="group">
                  Contact Me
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
