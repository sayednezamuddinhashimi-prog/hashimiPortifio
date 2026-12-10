import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const [typedName, setTypedName] = useState('')
  const fullName = 'Sayed Nezamuddin Hashimi'

  useEffect(() => {
    let index = 0
    let isPaused = false
    const typingInterval = setInterval(() => {
      if (isPaused) return
      if (index < fullName.length) {
        setTypedName(fullName.slice(0, index + 1))
        index++
      } else {
        // Pause for 2 seconds when complete, then restart
        isPaused = true
        setTimeout(() => {
          setTypedName('')
          index = 0
          isPaused = false
        }, 2000)
      }
    }, 80)

    return () => clearInterval(typingInterval)
  }, [])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="bg-background-primary/80 backdrop-blur-md border-b border-border-light fixed top-0 left-0 right-0 z-50">
      <div className="section-container">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="relative group">
            <motion.span
              className="text-xl font-display font-semibold text-text-primary block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <span className="gradient-text">{typedName}</span>
              <span className="text-accent-blue animate-pulse">|</span>
            </motion.span>
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-accent-blue/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'nav-link-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-accent-blue hover:bg-background-secondary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background-secondary border-t border-border-light">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === link.path
                    ? 'text-accent-blue bg-background-tertiary'
                    : 'text-text-secondary hover:text-accent-blue hover:bg-background-tertiary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
