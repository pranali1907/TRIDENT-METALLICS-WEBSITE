import { motion, useScroll } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { company } from '../data/siteData'

const enquiry = 'Hello Trident Metallics, I am interested in your products and services. Please share more information.'

export default function SiteEnhancements() {
  const { scrollYProgress } = useScroll()

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(enquiry)}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Enquire with Trident Metallics on WhatsApp"
      >
        <MessageCircle size={21} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  )
}
