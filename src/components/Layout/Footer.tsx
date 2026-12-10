import { Github, ExternalLink, Mail, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background-secondary border-t border-border-light">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mb-12">
          {/* Left - Personal Identity */}
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-display font-semibold text-text-primary">
              Sayed Nezamuddin Hashimi
            </h2>
            <div className="space-y-1">
              <p className="text-sm text-text-secondary">Computer Science Student</p>
              <p className="text-sm text-text-secondary">Programmer | Web Developer</p>
            </div>
            <p className="text-sm text-text-muted leading-relaxed max-w-sm">
              Building practical digital solutions through creativity, programming, and continuous learning.
            </p>
          </div>

          {/* Center - Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-4 tracking-wide uppercase">Quick Links</h3>
            <nav className="space-y-3">
              <Link to="/" className="text-sm text-text-secondary hover:text-accent-blue transition-colors relative group inline-block">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link to="/about" className="text-sm text-text-secondary hover:text-accent-blue transition-colors relative group inline-block">
                About
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link to="/projects" className="text-sm text-text-secondary hover:text-accent-blue transition-colors relative group inline-block">
                Projects
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link to="/skills" className="text-sm text-text-secondary hover:text-accent-blue transition-colors relative group inline-block">
                Skills
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link to="/services" className="text-sm text-text-secondary hover:text-accent-blue transition-colors relative group inline-block">
                Services
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link to="/contact" className="text-sm text-text-secondary hover:text-accent-blue transition-colors relative group inline-block">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-blue transition-all duration-300 group-hover:w-full" />
              </Link>
            </nav>
          </div>

          {/* Right - Connect With Me */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-4 tracking-wide uppercase">Connect</h3>
            <div className="space-y-4">
              <a
                href="https://github.com/sayednezamuddinhashimi-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-blue transition-colors group"
                aria-label="GitHub Profile"
              >
                <Github size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-blue transition-colors group"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.kaggle.com/sayednezamuddin"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-violet transition-colors group"
                aria-label="Kaggle Profile"
              >
                <ExternalLink size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>Kaggle</span>
              </a>
              <a
                href="mailto:sayednezamuddinhashimi@gmail.com"
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-blue transition-colors group"
                aria-label="Email"
              >
                <Mail size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-8 border-t border-border-light">
          <p className="text-sm text-text-muted text-center">
            © {currentYear} Sayed Nezamuddin Hashimi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
