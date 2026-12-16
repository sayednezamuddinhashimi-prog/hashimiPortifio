import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Globe } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '../../contexts/LanguageContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const location = useLocation()
  const [typedName, setTypedName] = useState('')
  const { t, language, setLanguage } = useTranslation()
  const fullName = t('hero.name')
  const isRTL = language === 'da' || language === 'ps'

  useEffect(() => {
    let index = 0
    let isPaused = false
    setTypedName('') // Reset when language changes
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
  }, [fullName]) // Re-run when fullName (language) changes

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/skills', label: t('nav.skills') },
    { path: '/services', label: t('nav.services') },
    { path: '/contact', label: t('nav.contact') },
  ]

  const languages = [
    { code: 'en' as const, name: 'EN', label: 'English' },
    { code: 'da' as const, name: 'DA', label: 'دری' },
    { code: 'ps' as const, name: 'PS', label: 'پښتو' },
  ]

  return (
    <nav className="bg-background-primary/80 backdrop-blur-md border-b border-border-light fixed top-0 left-0 right-0 z-50">
      <div className="section-container">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="relative flex items-center gap-3">
            <img
              src="/نشان فناوری درخشان Hashimi317.png"
              alt="Logo"
              className="w-10 h-10 object-contain"
            />
            <motion.span
              className="text-xl font-mono font-bold text-green-500 block tracking-wider"
              style={{
                textShadow: '0 0 10px rgba(34, 197, 94, 0.5), 0 0 20px rgba(34, 197, 94, 0.3)',
              }}
            >
              <span className="animate-pulse">&lt;</span>
              <span className="text-green-400">{typedName}</span>
              <span className="animate-pulse">/&gt;</span>
              <span className="text-green-500 animate-pulse">_</span>
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center ${isRTL ? 'gap-14' : 'gap-12'}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'nav-link-active' : ''}`}
              >
                
                {link.label}
              </Link>
            ))}
            
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-text-secondary hover:text-accent-blue hover:bg-background-tertiary transition-colors"
              >
                <Globe size={18} />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
              </button>
              
              {/* Dropdown Menu */}
              {isLangOpen && (
                <div className={`absolute top-full mt-2 bg-background-secondary border border-border-light rounded-lg shadow-lg py-1 min-w-[120px] z-50 ${isRTL ? 'left-0' : 'right-0'}`}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code)
                        setIsLangOpen(false)
                      }}
                      className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                        language === lang.code
                          ? 'bg-accent-blue/10 text-accent-blue font-medium'
                          : 'text-text-secondary hover:text-accent-blue hover:bg-background-tertiary'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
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
            
            {/* Mobile Language Switcher */}
            <div className="pt-4 border-t border-border-light">
              <div className="flex items-center gap-2 mb-2">
                <Globe size={16} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">Language</span>
              </div>
              <div className="flex gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code)
                      setIsOpen(false)
                    }}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex-1 ${
                      language === lang.code
                        ? 'bg-accent-blue text-white'
                        : 'text-text-secondary hover:text-accent-blue hover:bg-background-tertiary'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
