import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { facilities } from '../data/siteData'
import { revealViewport } from '../motion'

const facilityCardReveal = {
  hidden: (index = 0) => ({ opacity: 0, x: index % 2 === 0 ? -20 : 20, y: 8 }),
  visible: (index = 0) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.48, delay: index * 0.06, ease: 'easeOut' },
  }),
}

export default function Facilities({ embedded = false }) {
  return (
    <div id={embedded ? 'facilities' : undefined} className={`facilities-content ${embedded ? 'facilities-embedded' : 'section bg-white'}`}>
      <div className={embedded ? '' : 'container'}>
        <div className="mb-8 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHeading eyebrow="Manufacturing Facilities" title="Built Around the Foundry" description="A look at the manufacturing facilities and equipment identified in supplied company information." />
          <a href="#contact" className="mb-1 inline-flex items-center gap-2 text-sm font-bold text-graphite hover:text-sage">Discuss a requirement <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="facility-photo-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility, index) => (
            <motion.article key={facility.title} custom={index} initial="hidden" whileInView="visible" viewport={revealViewport} variants={facilityCardReveal} whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }} className="facility-photo-card group overflow-hidden rounded-lg border border-graphite/10 bg-graphite">
              <div className={`facility-collage-crop crop-${facility.crop}`} role="img" aria-label={facility.alt}>
                <img src={facility.image} alt="" loading="lazy" />
              </div>
              <div className="facility-photo-caption">
                <p className="facility-photo-eyebrow mb-1 text-xs font-bold uppercase tracking-[0.09em]">Manufacturing capability</p>
                <h3 className="mb-2 font-display text-xl font-semibold leading-tight text-white">{facility.title}</h3>
                <p className="mb-0 text-sm leading-6 text-white/65">{facility.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
