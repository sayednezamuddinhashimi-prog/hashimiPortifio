import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Button, Card, SectionHeading } from '../components/UI'
import { Moon, Sun, Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

const DesignSystem = () => {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useState(() => {
    setMounted(true)
  })

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background-primary grid-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-primary/80 backdrop-blur-md border-b border-border-light">
        <div className="section-container py-4 flex justify-between items-center">
          <h1 className="text-xl font-display font-semibold gradient-text">
            Design System Preview
          </h1>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-text-secondary hover:text-accent-blue hover:bg-background-tertiary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>
      </header>

      <main className="section-padding">
        <div className="section-container space-y-20">
          {/* Typography Section */}
          <section>
            <SectionHeading title="Typography" subtitle="Font hierarchy and sizes" />
            <div className="space-y-6">
              <h1 className="text-6xl font-display font-semibold text-text-primary">
                Display Heading
              </h1>
              <h2 className="text-5xl font-display font-semibold text-text-primary">
                Section Heading
              </h2>
              <h3 className="text-4xl font-display font-semibold text-text-primary">
                Subsection Heading
              </h3>
              <p className="text-xl text-text-secondary">
                This is body text with secondary color for supporting content and descriptions.
              </p>
              <p className="text-base text-text-muted">
                This is muted text for less important information and metadata.
              </p>
              <p className="gradient-text text-2xl font-semibold">
                Gradient Text Example
              </p>
            </div>
          </section>

          {/* Buttons Section */}
          <section>
            <SectionHeading title="Buttons" subtitle="Primary, secondary, and ghost variants" />
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="md">
                Primary Button
              </Button>
              <Button variant="secondary" size="md">
                Secondary Button
              </Button>
              <Button variant="ghost" size="md">
                Ghost Button
              </Button>
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>
          </section>

          {/* Cards Section */}
          <section>
            <SectionHeading title="Cards" subtitle="Glassmorphism with hover effects" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card hover>
                <div className="h-32 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 rounded-lg mb-4"></div>
                <h3 className="text-xl font-display font-semibold text-text-primary mb-2">
                  Card Title
                </h3>
                <p className="text-text-secondary">
                  This card demonstrates the glassmorphism effect with hover animation.
                </p>
              </Card>
              <Card hover>
                <div className="h-32 bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 rounded-lg mb-4"></div>
                <h3 className="text-xl font-display font-semibold text-text-primary mb-2">
                  Another Card
                </h3>
                <p className="text-text-secondary">
                  Cards maintain consistent spacing and visual hierarchy across the design.
                </p>
              </Card>
              <Card hover>
                <div className="h-32 bg-gradient-to-br from-accent-cyan/20 to-accent-blue/20 rounded-lg mb-4"></div>
                <h3 className="text-xl font-display font-semibold text-text-primary mb-2">
                  Third Card
                </h3>
                <p className="text-text-secondary">
                  The hover effect adds subtle elevation and border glow for interactivity.
                </p>
              </Card>
            </div>
          </section>

          {/* Colors Section */}
          <section>
            <SectionHeading title="Color Palette" subtitle="Accent colors and gradients" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-accent-blue glow-blue"></div>
                <p className="text-text-secondary text-sm">Accent Blue</p>
                <code className="text-text-muted text-xs">#3B82F6</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-accent-violet glow-violet"></div>
                <p className="text-text-secondary text-sm">Accent Violet</p>
                <code className="text-text-muted text-xs">#8B5CF6</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-accent-cyan glow-cyan"></div>
                <p className="text-text-secondary text-sm">Accent Cyan</p>
                <code className="text-text-muted text-xs">#22D3EE</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan"></div>
                <p className="text-text-secondary text-sm">Gradient</p>
                <code className="text-text-muted text-xs">Blue → Violet → Cyan</code>
              </div>
            </div>
          </section>

          {/* Social Links Section */}
          <section>
            <SectionHeading title="Social Links" subtitle="Icon buttons with hover states" />
            <div className="flex gap-4">
              <a
                href="https://github.com/sayednezamuddinhashimi-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover:border-accent-blue hover:text-accent-blue transition-colors text-text-secondary"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/sayed-nezamuddin-hashimi-561118398"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover:border-accent-blue hover:text-accent-blue transition-colors text-text-secondary"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:sayednezamuddinhashimi@gmail.com"
                className="p-3 glass-card hover:border-accent-blue hover:text-accent-blue transition-colors text-text-secondary"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://www.kaggle.com/sayednezamuddin"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-card hover:border-accent-blue hover:text-accent-blue transition-colors text-text-secondary"
                aria-label="Kaggle"
              >
                <ExternalLink size={24} />
              </a>
            </div>
          </section>

          {/* Backgrounds Section */}
          <section>
            <SectionHeading title="Backgrounds" subtitle="Pattern and surface variations" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-display font-semibold text-text-primary mb-2">
                  Glass Card
                </h3>
                <p className="text-text-secondary text-sm">
                  Semi-transparent background with blur effect and subtle border.
                </p>
              </div>
              <div className="bg-background-secondary border border-border-light rounded-lg p-6">
                <h3 className="text-lg font-display font-semibold text-text-primary mb-2">
                  Secondary Background
                </h3>
                <p className="text-text-secondary text-sm">
                  Solid secondary background with light border for content sections.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border-light py-8">
        <div className="section-container text-center">
          <p className="text-text-muted text-sm">
            Design System Preview © {new Date().getFullYear()} Sayed Nezamuddin Hashimi
          </p>
        </div>
      </footer>
    </div>
  )
}

export default DesignSystem
