import { motion } from 'framer-motion'
import { ArrowUp, MapPin } from 'lucide-react'
import { company } from '../data/siteData'
import { fadeUpReveal, footerStaggerReveal, revealViewport } from '../motion'

const links = [
  ['Home', '#home'], ['About Us', '#about'], ['Certifications', '#certifications'], ['What We Do', '#what-we-do'], ['Our Products', '#our-products'], ['Contact Us', '#contact'],
]
const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <motion.footer initial="hidden" whileInView="visible" viewport={revealViewport} variants={footerStaggerReveal} className="bg-graphite text-white">
      <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }} className="container grid gap-10 py-14 md:grid-cols-[1.25fr_.75fr_1fr] md:py-16">
        <motion.div variants={fadeUpReveal}>
          <a href="#home" className="inline-flex items-center gap-3 text-white">
            <img className="footer-logo" src="/trident-metalics-logo.png" alt="Trident Metallics" />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-stone/70">Foundry &amp; Metal Casting</span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/65">CI and SGI castings from Rui, Kolhapur, Maharashtra.</p>
        </motion.div>
        <motion.div variants={fadeUpReveal}>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-stone/70">Explore</h2>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-5 gap-y-3">
            {links.map(([label, href]) => <a key={href} href={href} className="text-sm text-white/75 transition-colors duration-200 hover:text-white">{label}</a>)}
          </nav>
        </motion.div>
        <motion.div variants={fadeUpReveal}>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-stone/70">Contact</h2>
          <p className="flex gap-3 text-sm leading-6 text-white/75"><MapPin size={16} className="mt-1 shrink-0 text-sage" aria-hidden="true" />{company.address.join(', ')}</p>
          <div className="mt-3 grid gap-2">
            {company.phones.map((phone) => <a key={phone} className="text-sm text-white/75 hover:text-white" href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>)}
            {company.emails.map((email) => <a key={email} className="break-all text-sm text-white/75 hover:text-white" href={`mailto:${email}`}>{email}</a>)}
          </div>
        </motion.div>
      </motion.div>
      <div className="border-t border-white/15">
        <div className="container flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/55 sm:flex-row">
          <p className="mb-0 text-center sm:text-left">© {currentYear} Trident Metallics. Rui, Kolhapur, Maharashtra, India.</p>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-white">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
        <p className="container mb-0 pb-5 text-center text-xs tracking-wide text-white/55">
          Designed &amp; Developed by <span className="font-semibold text-orange">Pranali Bhandare</span>
        </p>
      </div>
    </motion.footer>
  )
}
