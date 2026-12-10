import { ButtonHTMLAttributes, forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { clsx } from 'clsx'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag'> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, onClick, type, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-background-primary relative overflow-hidden'
    
    const variantStyles = {
      primary: 'bg-gradient-to-r from-accent-blue to-accent-violet text-white border-none shadow-lg hover:shadow-glow-blue hover:-translate-y-0.5',
      secondary: 'bg-transparent text-text-primary border border-border-medium hover:border-accent-blue hover:text-accent-blue hover:bg-background-tertiary',
      ghost: 'bg-transparent text-text-secondary border-none hover:text-accent-blue hover:bg-accent-blue/10',
    }
    
    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    }
    
    return (
      <motion.button
        ref={ref}
        className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        whileHover={{ scale: hasHoverEffect(variant) ? 1.02 : 1 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        type={type}
        disabled={disabled}
        {...(props as HTMLMotionProps<'button'>)}
      >
        <motion.span
          className="relative z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.span>
        {variant === 'primary' && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-accent-violet to-accent-blue opacity-0"
            initial={false}
            whileHover={{ opacity: 0.2 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.button>
    )
  }
)

function hasHoverEffect(variant: string): boolean {
  return variant === 'primary' || variant === 'secondary'
}

Button.displayName = 'Button'

export default Button
