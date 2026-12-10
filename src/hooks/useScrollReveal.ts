import { useInView } from 'framer-motion'
import { useRef } from 'react'

const useScrollReveal = (options = {}) => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
    ...options,
  })

  return { ref, isInView }
}

export default useScrollReveal
