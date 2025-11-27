'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function CTASection() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-5 position-relative overflow-hidden" style={{background: 'linear-gradient(to bottom right, #2563eb, #4f46e5)'}}>
      {/* Animated background elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10">
        <div className="position-absolute top-50 start-50 translate-middle w-16rem h-16rem bg-white rounded-circle mix-blend-soft-light filter blur-3xl animate-pulse"></div>
        <div className="position-absolute bottom-50 start-50 translate-middle w-16rem h-16rem bg-indigo-200 rounded-circle mix-blend-soft-light filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container position-relative z-index-10">
        <motion.div
          className="mx-auto text-center"
          style={{maxWidth: '60rem'}}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2
            className="display-5 fw-bold text-white"
            variants={itemVariants}
          >
            Ready to transform your AI workflows?
          </motion.h2>
          <motion.p
            className="lead text-blue-100 mx-auto mt-3"
            style={{maxWidth: '50rem'}}
            variants={itemVariants}
          >
            Join thousands of companies leveraging our platform to build powerful AI solutions.
          </motion.p>
          <motion.div
            className="d-flex flex-column flex-md-row justify-content-center gap-3 mt-4"
            variants={itemVariants}
          >
            <a
              href="/pricing"
              className="btn btn-lg btn-light text-primary px-4 btn-gradient hover-lift"
            >
              Get Started Today
            </a>
            <a
              href="/contact"
              className="btn btn-lg btn-outline-light px-4 hover-lift"
            >
              Contact Sales
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}