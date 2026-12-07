import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { company } from '../data/siteData'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Our Products', href: '#our-products' },
  { label: 'Contact Us', href: '#contact' },
]

const primaryPhone = company.phones[0]
const primaryEmail = company.emails[0]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0]
      if (visibleSection) setActiveHref(`#${visibleSection.target.id}`)
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 })

    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      observer.disconnect()
    }
  }, [])

  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: 'easeOut' }} className="site-header sticky top-0 z-50">
      <div className="utility-bar">
        <div className="container utility-content">
          <div className="utility-links">
            <a href={`tel:${primaryPhone.replaceAll(' ', '')}`}><Phone size={15} aria-hidden="true" />{primaryPhone}</a>
            <span className="utility-divider" aria-hidden="true" />
            <a href={`mailto:${primaryEmail}`}><Mail size={15} aria-hidden="true" />{primaryEmail}</a>
          </div>
          <p><MapPin size={16} aria-hidden="true" />{company.address.slice(1, 3).join(', ')}, India</p>
        </div>
      </div>
      <div className={`main-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="container nav-content" aria-label="Main navigation">
          <a className="brand-lockup" href="#home" onClick={() => setMobileOpen(false)}>
            <img className="brand-logo" src="/trident-metalics-logo.png" alt="Trident Metallics" />
            <span className="brand-copy"><span className="brand-tagline">Foundry &amp; Metal Casting</span></span>
          </a>

          <div className="desktop-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} aria-current={activeHref === link.href ? 'page' : undefined} className="nav-link">
                {link.label}
                <span className={`nav-link-underline ${activeHref === link.href ? 'is-active' : ''}`} />
              </a>
            ))}
          </div>
          <a href="#contact" className="quote-link">Get a Quote <ArrowRight size={17} aria-hidden="true" /></a>

          <button type="button" className="mobile-menu-button" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.24, ease: 'easeOut' }} className="mobile-navigation">
              <div className="container mobile-navigation-grid">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} aria-current={activeHref === link.href ? 'page' : undefined} onClick={() => { setActiveHref(link.href); setMobileOpen(false) }}>{link.label}</a>
                ))}
                <a href="#contact" onClick={() => setMobileOpen(false)} className="mobile-quote">Get a Quote <ArrowRight size={16} aria-hidden="true" /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
