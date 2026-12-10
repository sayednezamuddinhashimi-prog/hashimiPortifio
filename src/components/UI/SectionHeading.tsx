import { HTMLAttributes } from 'react'
import { clsx } from 'clsx'

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  gradient?: boolean
}

const SectionHeading = ({ 
  title, 
  subtitle, 
  align = 'center', 
  gradient = false,
  className 
}: SectionHeadingProps) => {
  const alignStyles = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }
  
  return (
    <div className={clsx('mb-12', alignStyles[align], className)}>
      <h2 className={clsx('section-heading', gradient && 'gradient-text')}>
        {title}
      </h2>
      {subtitle && <p className="section-subheading">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
