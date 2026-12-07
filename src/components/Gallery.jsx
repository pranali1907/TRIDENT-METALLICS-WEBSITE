import { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { Expand } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { galleryItems } from '../data/siteData'
import { cardReveal, revealViewport } from '../motion'

const categories = ['All', 'Facilities', 'Infrastructure']

export default function Gallery({ embedded = false }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(-1)
  const filtered = activeCategory === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)
  const slides = filtered.map((item) => ({ src: item.image, alt: item.alt, title: item.label }))

  return (
    <div id={embedded ? 'gallery' : undefined} className={`gallery-content ${embedded ? 'gallery-embedded' : 'section bg-ivory'}`}>
      <div className={embedded ? '' : 'container'}>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Infrastructure Gallery" title="A View Inside the Work" description="Photographs of the Trident Metallics facility, production areas and grounds." />
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery images">
          {categories.map((category) => (
            <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className={`rounded-sm border px-4 py-2 text-xs font-bold transition ${activeCategory === category ? 'border-graphite bg-graphite text-white' : 'border-graphite/20 bg-white text-graphite hover:border-sage hover:text-sage'}`}>
              {category}
            </button>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {filtered.map((item, index) => (
            <motion.button key={item.label} type="button" custom={index} initial="hidden" whileInView="visible" viewport={revealViewport} variants={cardReveal} whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }} onClick={() => setActiveIndex(index)} aria-label={`View image: ${item.label}`} className={`group relative aspect-[4/3] overflow-hidden rounded-sm bg-stone text-left ${index === 0 && activeCategory === 'All' ? 'md:col-span-2 md:row-span-2 md:aspect-auto' : ''}`}>
              <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" />
              <span className="absolute inset-0 bg-gradient-to-t from-graphite/85 via-graphite/10 to-transparent" />
              <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-2 p-4 text-white">
                <span>
                  <span className="mb-1 block text-[0.6rem] font-bold uppercase tracking-[0.11em] text-white/75">{item.category}</span>
                  <span className="font-display text-xl font-semibold leading-tight sm:text-2xl">{item.label}</span>
                </span>
                <Expand size={17} className="mb-1 shrink-0" aria-hidden="true" />
              </span>
            </motion.button>
          ))}
        </div>
        <Lightbox
          open={activeIndex >= 0}
          close={() => setActiveIndex(-1)}
          index={Math.max(activeIndex, 0)}
          slides={slides}
          animation={{ fade: 320, swipe: 320, easing: { fade: 'ease-out', swipe: 'ease-out', navigation: 'ease-out' } }}
        />
      </div>
    </div>
  )
}
