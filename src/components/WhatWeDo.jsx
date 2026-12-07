import { motion } from 'framer-motion'
import { ArrowUpRight, Boxes, Factory, Flame, ShieldCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { companyPhotos } from '../data/siteData'
import Facilities from './Facilities'
import Quality from './Quality'
import Gallery from './Gallery'
import { revealViewport, slideFromLeftReveal, slideFromRightReveal } from '../motion'

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="section what-we-do-section">
      <div className="container">
        <SectionHeading eyebrow="Capabilities" title="What We Do" description="Foundry operations and manufacturing facilities supporting CI and SGI casting requirements." />
        <div className="division-list">
          <article id="foundry-division" className="division-panel foundry-panel">
            <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromLeftReveal} className="division-photo photo-frame"><img src={companyPhotos.machineShop} alt="Factory machining and robotic production line at Trident Metallics" loading="lazy" /></motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromRightReveal} className="division-content">
              <p className="division-label"><Factory size={16} aria-hidden="true" /> Foundry Division</p>
              <h3>Foundry Division</h3>
              <p>CI and SGI casting grades supported by the moulding and melting facilities listed in the company profile.</p>
              <ul className="division-points foundry-grades">
                <li><strong>CI Casting</strong><span>CI-FG-260</span></li>
                <li><strong>SGI Casting</strong><span>SG-450/10, SG-450/12, SG-500-7, SG-550/6</span></li>
              </ul>
              <div className="foundry-capability-grid">
                <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: 0.08 }} className="foundry-capability-card">
                  <p className="foundry-capability-label"><Boxes size={17} aria-hidden="true" /> Moulding Lines</p>
                  <p className="foundry-capability-primary">ARFA 450 <span>Box Size: 24 × 32</span></p>
                  <p className="foundry-capability-secondary">ARPA 750 · DISA 450</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: 0.16 }} className="foundry-capability-card foundry-capacity-card">
                  <p className="foundry-capability-label"><Flame size={17} aria-hidden="true" /> Melting Capacity</p>
                  <p className="foundry-capacity-value">650 <span>Tons</span></p>
                  <p className="foundry-capability-secondary">Inductotherm Furnace Technology</p>
                </motion.div>
              </div>
              <div className="foundry-process-tags" aria-label="Additional foundry capabilities">
                <span>Shot-Blasting Facilities</span>
                <span>Machining Facilities</span>
              </div>
              <a href="#our-products" className="text-link division-explore">Explore products <ArrowUpRight size={16} aria-hidden="true" /></a>
            </motion.div>
          </article>
        </div>
        <div className="what-we-do-support">
          <div className="support-heading">
            <SectionHeading eyebrow="Operations & Assurance" title="Facilities, Process & Quality" description="Company facility photographs and the manufacturing equipment documented in the supplied profile." />
            <span className="support-icon"><ShieldCheck size={26} aria-hidden="true" /></span>
          </div>
          <Facilities embedded />
          <Quality embedded />
          <Gallery embedded />
        </div>
      </div>
    </section>
  )
}
