import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { LanguageProvider } from './contexts/LanguageContext'
import Navbar from './components/Navigation/Navbar'
import Footer from './components/Layout/Footer'
import ScrollToTop from './components/UI/ScrollToTop'
import FloatingContact from './components/FloatingContact'
import HeroSection from './sections/home/HeroSection'
import AboutPreview from './sections/home/AboutPreview'
import FeaturedProjectsPreview from './sections/home/FeaturedProjectsPreview'
import SkillsPreview from './sections/home/SkillsPreview'
import ServicesPreview from './sections/home/ServicesPreview'
import ContactCTA from './sections/home/ContactCTA'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Services from './pages/Services'
import Contact from './pages/Contact'

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <ScrollToTopOnRouteChange />
        <ScrollToTop />
        <main className="flex-1 pt-16">
          <Routes>
            <Route 
              path="/" 
              element={
                <>
                  <HeroSection />
                  <AboutPreview />
                  <FeaturedProjectsPreview />
                  <SkillsPreview />
                  <ServicesPreview />
                  <ContactCTA />
                </>
              } 
            />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </LanguageProvider>
  )
}

export default App
