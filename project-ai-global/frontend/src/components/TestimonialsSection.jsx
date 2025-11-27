'use client';

import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at TechAsia',
    content: 'AI Global has transformed how we handle complex AI workflows. The integration with LangGraph and n8n is seamless and powerful.',
    avatar: 'https://via.placeholder.com/80x80/3b82f6/white?text=SC',
  },
  {
    name: 'Raj Patel',
    role: 'AI Lead at Global Innovations',
    content: 'The multi-language support for Asian markets has been a game-changer for our international operations. Highly recommended!',
    avatar: 'https://via.placeholder.com/80x80/3b82f6/white?text=RP',
  },
  {
    name: 'Yuki Tanaka',
    role: 'Product Manager at Japan Solutions',
    content: 'The real-time monitoring dashboard gives us incredible insights into our AI operations. The regional optimization is spot on.',
    avatar: 'https://via.placeholder.com/80x80/3b82f6/white?text=YT',
  },
];

export default function TestimonialsSection() {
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-5" style={{background: 'linear-gradient(to bottom, #f9fafb, #ffffff)'}}>
      <div className="container">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="display-5 fw-bold text-dark">
            Trusted by Industry Leaders
          </h2>
          <p className="lead text-muted mx-auto" style={{maxWidth: '50rem'}}>
            Hear from companies that have transformed their AI operations
          </p>
        </motion.div>

        <motion.div
          className="row g-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="col-md-12 col-lg-4"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-4">
                    <img
                      className="rounded-circle border border-white shadow"
                      style={{width: '5rem', height: '5rem', objectFit: 'cover'}}
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <div className="ms-3">
                      <h4 className="card-title h6 fw-bold text-dark mb-0">{testimonial.name}</h4>
                      <p className="text-muted small mb-0">{testimonial.role}</p>
                    </div>
                  </div>

                  <div className="position-relative">
                    <div className="position-absolute top-0 start-0 w-25 bg-gradient-to-r from-blue-500 to-indigo-500 rounded" style={{height: '0.25rem'}}></div>
                    <p className="mb-4 fst-italic text-muted">
                      "{testimonial.content}"
                    </p>
                  </div>

                  {/* Quote icon */}
                  <div className="d-flex justify-content-end">
                    <svg className="bi bi-chat-quote text-primary" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M2.678 11.894a1 1 0 0 1 .287.801 10.97 10.97 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8.06 8.06 0 0 0 8 14c3.996 0 7-2.807 7-6 0-3.192-3.004-6-7-6S1 4.808 1 8c0 1.468.617 2.83 1.678 3.894zm-.493 3.905a21.682 21.682 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a9.68 9.68 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9.06 9.06 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105z"/>
                      <path d="M7.066 6.76A1.665 1.665 0 0 0 4 7.668a1.667 1.667 0 0 0 2.561 1.406c-.131.389-.375.804-.777 1.22a.417.417 0 1 0 .6.58c1.486-1.54 1.293-3.214.682-4.112zm4 0A1.665 1.665 0 0 0 8 7.668a1.667 1.667 0 0 0 2.561 1.406c-.131.389-.375.804-.777 1.22a.417.417 0 1 0 .6.58c1.486-1.54 1.293-3.214.682-4.112z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}