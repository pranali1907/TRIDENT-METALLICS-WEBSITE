import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { company } from '../data/siteData'
import {
  cardReveal,
  revealViewport,
  slideFromLeftReveal,
  slideFromRightReveal,
  staggerReveal,
} from '../motion'

const initialValues = { name: '', company: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [prepared, setPrepared] = useState(false)

  const handleChange = (event) => {
    setPrepared(false)
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(values.subject || 'Website enquiry')
    const body = encodeURIComponent(`Name: ${values.name}\nCompany: ${values.company}\nEmail: ${values.email}\nPhone: ${values.phone}\n\n${values.message}`)
    window.location.href = `mailto:${company.emails[0]}?subject=${subject}&body=${body}`
    setPrepared(true)
  }

  return (
    <section id="contact" className="section bg-white">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Start a Conversation" description="Contact Trident Metallics about CI and SGI castings, facilities or a custom component enquiry." />
        <div className="mt-11 grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromLeftReveal} className="space-y-5">
            <div className="border border-graphite/10 bg-ivory p-6">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 shrink-0 text-sage" size={19} aria-hidden="true" />
                <div>
                  <h3 className="mb-2 text-sm font-bold">Address</h3>
                  <address className="not-italic text-sm leading-6 text-graphite/70">{company.address.map((line) => <span className="block" key={line}>{line}</span>)}</address>
                  <a href={company.mapsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sage hover:text-graphite">
                    Open in Google Maps <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="mt-5 border-t border-graphite/10 pt-5">
                <div className="mb-3 flex items-center gap-3"><Phone size={17} className="text-sage" aria-hidden="true" /><h3 className="mb-0 text-sm font-bold">Phone</h3></div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {company.phones.map((phone) => <a key={phone} className="text-sm text-graphite/70 hover:text-sage" href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>)}
                </div>
              </div>
              <div className="mt-5 border-t border-graphite/10 pt-5">
                <div className="mb-3 flex items-center gap-3"><Mail size={17} className="text-sage" aria-hidden="true" /><h3 className="mb-0 text-sm font-bold">Email</h3></div>
                <div className="grid gap-2">
                  {company.emails.map((email) => <a key={email} className="break-all text-sm text-graphite/70 hover:text-sage" href={`mailto:${email}`}>{email}</a>)}
                </div>
              </div>
            </div>
            <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about Trident Metallics casting capabilities.')}`} target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-between gap-3 rounded-sm bg-sage px-5 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-graphite">
              <span className="flex items-center gap-3"><MessageCircle size={19} aria-hidden="true" /> WhatsApp enquiry</span><Send size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={slideFromRightReveal} className="border border-graphite/10 bg-ivory p-6 sm:p-8">
            <h3 className="mb-2 font-display text-3xl font-semibold text-graphite">Send an enquiry</h3>
            <p className="mb-6 text-sm leading-6 text-graphite/65">The form prepares an email in your default mail application. It does not send or store your message on this website.</p>
            <motion.form initial="hidden" whileInView="visible" viewport={revealViewport} variants={staggerReveal} onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <motion.label variants={cardReveal} className="contact-field">Name<input name="name" autoComplete="name" value={values.name} onChange={handleChange} required /></motion.label>
              <motion.label variants={cardReveal} className="contact-field">Company Name<input name="company" autoComplete="organization" value={values.company} onChange={handleChange} required /></motion.label>
              <motion.label variants={cardReveal} className="contact-field">Email<input name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} required /></motion.label>
              <motion.label variants={cardReveal} className="contact-field">Phone<input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} required /></motion.label>
              <motion.label variants={cardReveal} className="contact-field sm:col-span-2">Subject<input name="subject" value={values.subject} onChange={handleChange} /></motion.label>
              <motion.label variants={cardReveal} className="contact-field sm:col-span-2">Message<textarea name="message" rows="5" value={values.message} onChange={handleChange} required /></motion.label>
              <div className="sm:col-span-2">
                <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-sage px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-graphite sm:w-auto"><Send size={16} aria-hidden="true" /> Prepare email</button>
                {prepared && <p role="status" className="mt-3 mb-0 text-sm leading-6 text-graphite/70">Your default email application should open with the enquiry details. If it does not, email <a className="font-semibold underline" href={`mailto:${company.emails[0]}`}>{company.emails[0]}</a>.</p>}
              </div>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
