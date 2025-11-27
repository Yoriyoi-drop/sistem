'use client';

import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'
import FeaturesSection from '../components/FeaturesSection'
import TestimonialsSection from '../components/TestimonialsSection'
import CTASection from '../components/CTASection'
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-vh-100" style={{background: 'linear-gradient(to bottom, #f0f9ff, #ffffff)'}}>
      <Navbar />
      <main>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <HeroSection />
          <FeaturesSection />
          <TestimonialsSection />
          <CTASection />
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}