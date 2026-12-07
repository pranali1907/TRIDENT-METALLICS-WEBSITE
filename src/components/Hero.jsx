import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, ArrowRight, Cog, Factory, ShieldCheck, Users } from 'lucide-react'
import { companyPhotos } from '../data/siteData'
import foundryPouringPhoto from '../../photos/main.jpeg'
import castProductsPhoto from '../../photos/second.jpeg'

const heroSlides = [
  {
    id: 'foundry-pouring',
    image: foundryPouringPhoto,
    alt: 'Molten metal being poured at a foundry',
    heading: 'Precision in Every Casting',
    subtitle: 'Delivering reliable cast iron and SGI components through precision manufacturing.',
  },
  {
    id: 'cast-components',
    image: castProductsPhoto,
    alt: 'Cast metal components manufactured by Trident Metallics',
    heading: 'Engineered for Industrial Excellence',
    subtitle: 'Quality-driven casting solutions designed for demanding industrial applications.',
  },
  {
    id: 'manufacturing-expertise',
    image: companyPhotos.machineShop,
    alt: 'Manufacturing equipment on the Trident Metallics production floor',
    heading: 'Strength. Precision. Performance.',
    subtitle: 'Combining manufacturing expertise with consistent production quality.',
  },
  {
    id: 'quality-assurance',
    image: '/images/products/bearing-housing.webp',
    alt: 'Bearing housing casting manufactured by Trident Metallics',
    heading: 'Committed to Quality',
    subtitle: 'Focused on dependable manufacturing and customer satisfaction.',
  },
]

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [sliderPaused, setSliderPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const active = heroSlides[activeSlide]

  useEffect(() => {
    if (prefersReducedMotion || sliderPaused) return undefined

    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [activeSlide, prefersReducedMotion, sliderPaused])

  const showSlide = (direction) => {
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }

  const reveal = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0.2 : 0.5, ease: 'easeOut' } },
  }

  return (
    <section
      id="home"
      onMouseEnter={() => setSliderPaused(true)}
      onMouseLeave={() => setSliderPaused(false)}
      onFocusCapture={() => setSliderPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setSliderPaused(false)
      }}
      className="hero-section relative isolate flex min-h-[min(760px,calc(100svh-76px))] items-center overflow-hidden bg-graphite text-white"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={active.id}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src={active.image}
          alt={active.alt}
          fetchPriority={activeSlide === 0 ? 'high' : 'auto'}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: prefersReducedMotion ? 1 : 1.06 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: prefersReducedMotion ? 0.2 : 0.8 },
            scale: { duration: prefersReducedMotion ? 0.2 : 5, ease: 'linear' },
          }}
        />
      </AnimatePresence>
      <motion.div initial={{ opacity: 0.7 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease: 'easeOut' }} className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(30,36,37,.92)_0%,rgba(30,36,37,.72)_48%,rgba(30,36,37,.24)_100%)]" />

      <div className="container relative py-0">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.13, delayChildren: 0.18 } } }} className="max-w-[740px]">
          <motion.p variants={reveal} className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white/75">
            <span className="h-px w-8 bg-sage" /> Foundry &amp; Metal Casting · Rui, Kolhapur
          </motion.p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }}
              className="max-w-[700px]"
            >
              <motion.h1 variants={reveal} className="hero-title mb-5 font-display font-semibold">
                {active.heading}
              </motion.h1>
              <motion.p variants={reveal} className="mb-9 max-w-[570px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                {active.subtitle}
              </motion.p>
              <motion.div variants={reveal} className="flex flex-wrap gap-3">
                <motion.a
                  href="#what-we-do"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="group inline-flex min-h-12 items-center gap-3 rounded-sm bg-sage px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-graphite"
                >
                  Explore Capabilities <ArrowDownRight size={17} aria-hidden="true" />
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex min-h-12 items-center gap-3 rounded-sm border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
                >
                  Contact Us <ArrowRight size={16} aria-hidden="true" />
                </motion.a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
      <button type="button" onClick={() => showSlide(-1)} aria-label="Show previous hero image" className="hero-slider-arrow hero-slider-previous">
        <ArrowLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" onClick={() => showSlide(1)} aria-label="Show next hero image" className="hero-slider-arrow hero-slider-next">
        <ArrowRight size={20} aria-hidden="true" />
      </button>
      <div className="hero-slider-controls" role="group" aria-label="Hero image slider controls">
        <div className="flex items-center gap-2" role="group" aria-label="Choose hero image">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show hero image ${index + 1}: ${slide.heading}`}
              aria-pressed={activeSlide === index}
              className={`hero-slider-dot ${activeSlide === index ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
      <div className="hero-capabilities" aria-label="Business capabilities">
        <a href="#foundry-division" className="hero-capability">
          <Factory size={36} strokeWidth={2.2} aria-hidden="true" />
          <span><strong>Foundry &amp; Casting</strong><small>CI &amp; SGI Castings</small></span>
        </a>
        <a href="#what-we-do" className="hero-capability">
          <Cog size={38} strokeWidth={2.2} aria-hidden="true" />
          <span><strong>Machining Facilities</strong><small>Precision &amp; Accuracy</small></span>
        </a>
        <a href="#quality" className="hero-capability">
          <ShieldCheck size={38} strokeWidth={2.2} aria-hidden="true" />
          <span><strong>Quality Assurance</strong><small>MSME ZED Silver</small></span>
        </a>
        <a href="#contact" className="hero-capability">
          <Users size={38} strokeWidth={2.2} aria-hidden="true" />
          <span><strong>Custom Solutions</strong><small>As per Client Requirements</small></span>
        </a>
      </div>
    </section>
  )
}
