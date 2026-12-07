import { motion, useReducedMotion } from 'framer-motion'
import {
  fadeUpReveal,
  headingStaggerReveal,
  headingWordReveal,
  revealViewport,
  wordStaggerReveal,
} from '../motion'

export default function SectionHeading({ eyebrow, title, description, light = false }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView={prefersReducedMotion ? undefined : 'visible'}
      viewport={revealViewport}
      variants={headingStaggerReveal}
      className={`section-heading ${light ? 'section-heading-light' : ''}`}
    >
      <motion.p variants={fadeUpReveal} className="section-kicker">{eyebrow}</motion.p>
      <motion.h2 aria-label={title} variants={wordStaggerReveal} className="section-title">
        {title.split(/(\s+)/).map((part, index) => (
          part.trim()
            ? <motion.span key={`${part}-${index}`} variants={headingWordReveal} className="inline-block" aria-hidden="true">{part}</motion.span>
            : part
        ))}
      </motion.h2>
      {description && <motion.p variants={fadeUpReveal} className="section-intro">{description}</motion.p>}
    </motion.div>
  )
}