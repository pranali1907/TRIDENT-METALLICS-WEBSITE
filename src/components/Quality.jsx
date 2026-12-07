import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, ShieldCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { revealViewport, slideFromLeftReveal, slideFromRightReveal } from '../motion'

const commitments = ['Workplace safety', 'Manufacturing discipline', 'Operational efficiency', 'Customer satisfaction']

export default function Quality({ embedded = false }) {
  return (
    <div id={embedded ? 'quality' : undefined} className={`quality-content ${embedded ? 'quality-embedded' : 'section bg-white'}`}>
      <div className={embedded ? '' : 'container'}>
        <SectionHeading
          eyebrow="Quality Assurance"
          title="Committed to Quality"
          description="Quality, consistency, reliability and customer satisfaction remain central to Trident Metallics' stated approach."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={slideFromLeftReveal}
            className="rounded-sm border border-graphite/10 bg-white p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-orange/10 text-orange">
                <ShieldCheck size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-3 font-display text-2xl font-semibold text-graphite">Quality in every process</h3>
                <p className="mb-0 text-sm leading-6 text-graphite/70">
                  At Trident Metallics, quality is more than a standard — it is the foundation of every operation.
                  The company emphasizes workplace safety, manufacturing discipline, operational efficiency, and
                  customer satisfaction.
                </p>
              </div>
            </div>
            <ul className="mt-6 grid gap-2 border-t border-graphite/10 pt-5 sm:grid-cols-2">
              {commitments.map((commitment) => (
                <li key={commitment} className="flex items-center gap-2 text-sm font-semibold text-graphite/75">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  {commitment}
                </li>
              ))}
            </ul>
          </motion.article>
          <motion.a
            href="#certifications"
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={slideFromRightReveal}
            className="group flex min-h-full flex-col justify-between rounded-sm border border-graphite/10 bg-graphite p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-orange/60 hover:shadow-lg sm:p-8"
          >
            <div>
              <BadgeCheck size={28} className="mb-5 text-orange" aria-hidden="true" />
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-orange">Verified document</p>
              <h3 className="mb-3 font-display text-2xl font-semibold text-white">MSME ZED Silver Certification</h3>
              <p className="mb-0 text-sm leading-6 text-white/70">View the original ZED Silver certificate and the MSME ZED pledge.</p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-orange">
              View certifications <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </motion.a>
        </div>
      </div>
    </div>
  )
}
