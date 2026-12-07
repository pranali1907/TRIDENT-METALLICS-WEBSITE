export const revealViewport = { once: true, amount: 0.15 }

export const fadeUpReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const slideFromLeftReveal = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
}

export const slideFromRightReveal = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
}

export const cardReveal = {
  hidden: { opacity: 0, y: 12 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay: index * 0.055, ease: 'easeOut' },
  }),
}

export const staggerReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export const headingStaggerReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export const wordStaggerReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
}

export const headingWordReveal = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

export const footerStaggerReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut', staggerChildren: 0.08 },
  },
}
