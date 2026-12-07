import { motion, useReducedMotion } from 'framer-motion'
import { Boxes, CalendarDays, Cog, Eye, Factory, Flame, Handshake, Ruler, Target } from 'lucide-react'
import CountUpModule from 'react-countup'
import {
  cardReveal,
  fadeUpReveal,
  headingWordReveal,
  revealViewport,
  slideFromLeftReveal,
  slideFromRightReveal,
  staggerReveal,
  wordStaggerReveal,
} from '../motion'
import foundryPhoto from '../../photos/main.jpeg'
import castProductsPhoto from '../../photos/second.jpeg'
import nivasPhoto from '../../photos/Nivas Rajaram pandharpatte.jpeg'
import suhasPhoto from '../../photos/Suhas Rajaram Pandharpatte.png'

const CountUp = CountUpModule.default || CountUpModule

const companyHighlights = [
  { value: '2022', description: 'Year Established', countEnd: 2022, Icon: CalendarDays },
  { value: 'CI & SGI', description: 'Casting Grades', Icon: Boxes },
  { value: '650 Tons', description: 'Melting Capacity', countEnd: 650, suffix: ' Tons', Icon: Flame },
  { value: 'ARFA 450', description: 'Box Size 24 × 32', Icon: Ruler },
]

const managingDirectors = [
  { name: 'Nivas Rajaram Pandharpatte', photo: nivasPhoto, initials: 'NP' },
  { name: 'Suhas Rajaram Pandharpatte', photo: suhasPhoto, initials: 'SP' },
  { name: 'Kishor Shrikant Sakharpe', photo: null, initials: 'KS' },
  { name: 'Pradeep Pandhurang Shingare', photo: null, initials: 'PS' },
]

export default function About() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="about" className="section bg-white">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_.98fr] lg:gap-14">
          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromLeftReveal} className="min-w-0">
            <motion.p variants={fadeUpReveal} className="section-kicker !mb-4 !text-orange">ABOUT US</motion.p>
            <motion.h2
              aria-label="About Trident Metallics"
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={wordStaggerReveal}
              className="mb-0 font-display text-4xl font-bold leading-[1.05] text-graphite sm:text-5xl xl:text-6xl"
            >
              <motion.span variants={headingWordReveal} className="inline-block" aria-hidden="true">About</motion.span>{' '}
              <motion.span variants={headingWordReveal} className="inline-block text-orange" aria-hidden="true">Trident</motion.span>{' '}
              <motion.span variants={headingWordReveal} className="inline-block text-orange" aria-hidden="true">Metallics</motion.span>
            </motion.h2>
            <motion.div variants={staggerReveal} className="about-story">
              <motion.p variants={fadeUpReveal}>Established in July 2022, Trident Metallics is a growing force in the foundry and metal casting industry, delivering engineered casting solutions for the automotive and industrial sectors from Rui, Kolhapur, Maharashtra, India.</motion.p>
              <motion.p variants={fadeUpReveal}>Driven by technical expertise in metallurgy, foundry operations, machine design, and production management, we combine manufacturing knowledge with process-driven execution to deliver quality, consistency, and reliability.</motion.p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={staggerReveal} className="mt-8 grid grid-cols-2 border-y border-graphite/10 py-5 sm:grid-cols-4">
              {companyHighlights.map(({ value, description, countEnd, suffix = '', Icon }, index) => (
                <motion.div key={value} custom={index} variants={cardReveal} className="flex flex-col items-center px-2 py-3 text-center sm:border-r sm:border-graphite/15 sm:px-3 sm:last:border-r-0 sm:first:pl-0 sm:last:pr-0">
                  <Icon className="mb-2 h-7 w-7 text-orange" strokeWidth={1.8} aria-hidden="true" />
                  <p className="mb-1 font-display text-xl font-bold leading-tight text-graphite sm:text-2xl">
                    {countEnd && !prefersReducedMotion ? (
                      <>
                        <span aria-hidden="true"><CountUp end={countEnd} suffix={suffix} duration={1.4} enableScrollSpy scrollSpyOnce /></span>
                        <span className="sr-only">{value}</span>
                      </>
                    ) : value}
                  </p>
                  <p className="mb-0 text-xs leading-5 text-graphite/65 sm:text-sm">{description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromRightReveal} className="relative isolate mx-auto w-full max-w-[680px]">
            <span className="absolute -left-3 top-[8%] z-0 h-[82%] w-[18%] -skew-x-6 rounded-lg bg-orange sm:-left-5 sm:w-[20%]" aria-hidden="true" />
            <span className="absolute -right-2 bottom-[4%] z-0 h-[34%] w-[14%] -skew-x-6 rounded-lg bg-orange/70 sm:-right-4" aria-hidden="true" />
            <figure className="photo-frame relative z-10 aspect-[1.8/1] overflow-hidden rounded-2xl border-4 border-white bg-stone shadow-xl">
              <motion.img src={foundryPhoto} alt="Molten metal being poured in a foundry at Trident Metallics" loading="lazy" decoding="async" whileHover={{ scale: 1.025 }} transition={{ duration: 0.65, ease: 'easeOut' }} />
            </figure>
          </motion.div>
        </div>
        <div className="mt-14 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-6">
          <motion.figure initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromLeftReveal} className="relative flex aspect-[2.2/1] items-center justify-center overflow-hidden rounded-2xl bg-graphite shadow-sm">
            <motion.img
              src={castProductsPhoto}
              alt="Cast metal components manufactured by Trident Metallics"
              loading="lazy"
              decoding="async"
              className="about-showcase-image"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1 }}
              viewport={revealViewport}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            />
          </motion.figure>
          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromRightReveal} className="relative isolate flex min-h-[220px] items-center overflow-hidden rounded-2xl bg-stone/40 px-6 py-8 sm:px-10 lg:px-12">
            <img
              src="/trident-metalics-logo.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute right-3 top-1/2 z-0 w-44 -translate-y-1/2 opacity-[0.045] mix-blend-multiply sm:right-6 sm:w-56"
            />
            <div className="relative z-10 border-l-[3px] border-orange py-1 pl-5 sm:pl-6">
              <motion.p variants={fadeUpReveal} className="mb-4 font-display text-2xl font-bold italic leading-tight text-graphite sm:text-3xl xl:text-4xl">
                Driven by Quality.<br />
                Built on Trust.<br />
                Committed to Excellence.
              </motion.p>
              <span className="block h-[3px] w-24 bg-orange" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
        <motion.section
          aria-label="Our Vision and Mission"
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerReveal}
          className="my-8 grid gap-5 md:grid-cols-2 md:gap-7"
        >
          <motion.article variants={cardReveal} className="flex h-full items-start gap-4 rounded-sm border border-graphite/10 border-t-2 border-t-orange/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-orange/10 text-orange">
              <Eye size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-2 font-display text-2xl font-semibold text-graphite">Our Vision</h3>
              <p className="mb-0 leading-7 text-graphite/70">To become a trusted and respected name in the foundry and metal casting industry by delivering reliable, high-quality casting solutions through innovation, continuous improvement, and manufacturing excellence.</p>
            </div>
          </motion.article>
          <motion.article variants={cardReveal} className="flex h-full items-start gap-4 rounded-sm border border-graphite/10 border-t-2 border-t-orange/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-orange/10 text-orange">
              <Target size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <h3 className="mb-2 font-display text-2xl font-semibold text-graphite">Our Mission</h3>
              <p className="mb-0 leading-7 text-graphite/70">To manufacture quality CI and SGI castings that meet customer requirements through strong technical expertise, efficient manufacturing processes, workplace safety, and a commitment to consistency and customer satisfaction.</p>
            </div>
          </motion.article>
        </motion.section>
        <motion.section
          aria-labelledby="valued-customers-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative isolate overflow-hidden rounded-sm border-y border-graphite/10 bg-stone/30 px-5 py-14 sm:px-8 sm:py-16"
        >
          <Cog className="pointer-events-none absolute -right-10 top-4 h-40 w-40 text-orange/10" strokeWidth={0.75} aria-hidden="true" />
          <Factory className="pointer-events-none absolute -bottom-8 -left-8 h-36 w-36 text-graphite/5" strokeWidth={0.75} aria-hidden="true" />
          <div className="relative mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUpReveal} className="text-center">
              <div className="mb-3 flex items-center justify-center gap-3 text-orange" aria-hidden="true">
                <span className="h-px w-12 bg-orange/60 sm:w-16" />
                <Handshake size={25} strokeWidth={1.7} />
                <span className="h-px w-12 bg-orange/60 sm:w-16" />
              </div>
              <h3 id="valued-customers-heading" className="mb-2 font-display text-3xl font-semibold text-graphite sm:text-4xl">Our Valued Customers</h3>
              <p className="mb-0 text-sm leading-6 text-graphite/65 sm:text-base">Proud to serve leading names in the automotive industry.</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={staggerReveal}
              className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
            >
              <motion.article variants={cardReveal} className="group relative flex h-56 items-center justify-center overflow-hidden rounded-lg border border-graphite/10 bg-white p-8 shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <img src="/customer-logos/mahindra-logo.png" alt="Mahindra logo" loading="lazy" decoding="async" className="max-h-36 max-w-[82%] object-contain transition-transform duration-500 group-hover:scale-[1.025] sm:max-w-[76%]" />
                <span className="absolute inset-x-0 bottom-0 h-1 bg-orange" aria-hidden="true" />
              </motion.article>
              <motion.article variants={cardReveal} className="group relative flex h-56 items-center justify-center overflow-hidden rounded-lg border border-graphite/10 bg-white p-8 shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <img src="/customer-logos/hodek-logo.svg" alt="Hodek Vibration Technologies logo" loading="lazy" decoding="async" className="max-h-20 max-w-[82%] object-contain transition-transform duration-500 group-hover:scale-[1.025] sm:max-w-[76%]" />
                <span className="absolute inset-x-0 bottom-0 h-1 bg-orange" aria-hidden="true" />
              </motion.article>
            </motion.div>
          </div>
        </motion.section>
        <div className="mt-16">
          <motion.h3 initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUpReveal} className="about-team-heading">Technical Expertise and Leadership</motion.h3>
          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={staggerReveal} className="mt-7 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {managingDirectors.map(({ name, photo, initials }, index) => (
              <motion.article key={name} custom={index} variants={cardReveal} className="group flex min-w-0 flex-col overflow-hidden rounded-sm border border-graphite/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg">
                <div className="aspect-square overflow-hidden bg-stone/40">
                  {photo ? (
                    <img src={photo} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
                  ) : (
                    <div role="img" aria-label={`${name}; profile photograph not available`} className="grid h-full w-full place-items-center bg-graphite">
                      <span aria-hidden="true" className="font-display text-6xl font-semibold tracking-widest text-orange/85">{initials}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h4 className="mb-4 min-h-[3.5rem] break-words font-display text-lg font-semibold leading-snug text-graphite">{name}</h4>
                  <p className="mt-auto border-t border-graphite/10 pt-3 text-sm font-semibold text-orange">Managing Director</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
