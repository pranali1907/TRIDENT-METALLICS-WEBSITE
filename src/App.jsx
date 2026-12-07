import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import WhatWeDo from './components/WhatWeDo'
import Contact from './components/Contact'
import Certifications from './components/Certifications'
import Footer from './components/Footer'
import SiteEnhancements from './components/SiteEnhancements'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-white focus:px-4 focus:py-3 focus:text-graphite focus:shadow-lg">
          Skip to content
        </a>
        <Navbar />
        <SiteEnhancements />
        <main id="main-content">
          <Hero />
          <About />
          <Certifications />
          <WhatWeDo />
          <Products />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
