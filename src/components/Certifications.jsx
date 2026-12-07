import { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { Expand } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { cardReveal, revealViewport, staggerReveal } from '../motion'

const certificates = [
  {
    title: 'MSME ZED Silver Certification',
    image: '/zed-silver-certificate.png',
    alt: 'Complete MSME ZED Silver certificate awarded to M/S Trident Metallics',
  },
  {
    title: 'MSME ZED Pledge',
    image: '/pledge-certificate.png',
    alt: 'Complete MSME ZED pledge for M/S Trident Metallics',
  },
]

const slides = certificates.map(({ title, image, alt }) => ({ src: image, title, alt }))

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(-1)

  return (
    <section id="certifications" className="section bg-ivory">
      <div className="container">
        <SectionHeading eyebrow="Official Documents" title="Certifications & Commitments" />
        <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={staggerReveal} className="mt-8 grid items-stretch gap-6 md:grid-cols-2 md:gap-8">
          {certificates.map(({ title, image, alt }, index) => (
            <motion.article key={title} custom={index} variants={cardReveal} whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }} className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-graphite/10 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Preview ${title}`}
                className="group block w-full p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:p-5"
              >
                <span className="relative block aspect-[4/5] overflow-hidden bg-stone/30 p-3 sm:p-4">
                  <img src={image} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]" />
                </span>
              </button>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-graphite/10 px-4 py-4 sm:px-5">
                <h3 className="mb-0 font-display text-xl font-semibold text-graphite">{title}</h3>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-orange">
                  Click to preview <Expand size={14} aria-hidden="true" />
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <Lightbox
          open={activeIndex >= 0}
          close={() => setActiveIndex(-1)}
          index={Math.max(activeIndex, 0)}
          slides={slides}
          animation={{ fade: 320, swipe: 320, easing: { fade: 'ease-out', swipe: 'ease-out', navigation: 'ease-out' } }}
        />
      </div>
    </section>
  )
}
