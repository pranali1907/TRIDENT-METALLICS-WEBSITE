import { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { ZoomIn } from 'lucide-react'
import SectionHeading from './SectionHeading'
import products from '../data/products.json'
import { cardReveal, revealViewport } from '../motion'

export default function Products() {
  const [activeIndex, setActiveIndex] = useState(-1)
  const slides = products.map((product) => ({
    src: product.image,
    alt: product.name,
    title: product.name,
  }))

  return (
    <section id="our-products" className="section section-products">
      <div className="container">
        <SectionHeading
          eyebrow="Industrial Catalogue"
          title="Our Products"
          description="Precision-engineered cast iron and ductile iron components manufactured to meet industrial requirements."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={cardReveal}
              className="group flex h-full flex-col overflow-hidden rounded-md border border-graphite/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(0,0,0,.2)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View larger image: ${product.name}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-orange"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
                <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 text-graphite shadow-sm" aria-hidden="true">
                  <ZoomIn size={17} />
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-3 block h-1 w-10 rounded-full bg-orange" aria-hidden="true" />
                <span className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-orange">{product.category}</span>
                <h3 className="mb-2 font-display text-2xl font-semibold leading-tight text-graphite">{product.name}</h3>
                <p className="mb-0 min-h-24 text-sm leading-6 text-graphite/70">{product.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <Lightbox
        open={activeIndex >= 0}
        close={() => setActiveIndex(-1)}
        index={Math.max(activeIndex, 0)}
        slides={slides}
        animation={{ fade: 320, swipe: 320, easing: { fade: 'ease-out', swipe: 'ease-out', navigation: 'ease-out' } }}
      />
    </section>
  )
}
