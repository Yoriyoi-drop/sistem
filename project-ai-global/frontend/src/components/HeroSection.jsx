'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    // In a real app, you would send this to your backend
    alert('Thank you for your interest! We will contact you soon.');
    setEmail('');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const featureVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="py-5 position-relative overflow-hidden" style={{background: 'linear-gradient(to bottom right, #eff6ff, #eef2ff)'}}>
      {/* Animated background elements */}
      <div className="position-absolute top-0 start-0 mt-5 ms-5 w-25rem h-25rem bg-blue-200 rounded-circle mix-blend-multiply opacity-30 animate-blob"></div>
      <div className="position-absolute top-0 end-0 mt-10 me-5 w-25rem h-25rem bg-indigo-200 rounded-circle mix-blend-multiply opacity-30 animate-blob animation-delay-2000"></div>
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-5 w-25rem h-25rem bg-purple-200 rounded-circle mix-blend-multiply opacity-30 animate-blob animation-delay-4000"></div>

      <div className="container position-relative">
        <motion.div
          className="text-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1
            className="h1 fw-bold text-dark"
            variants={itemVariants}
          >
            <span className="d-block">AI Orchestration Platform</span>
            <span className="d-block mt-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent bg-300% animate-gradient">
              for Asia-Pacific Markets
            </span>
          </motion.h1>
          <motion.p
            className="lead text-muted mx-auto mt-4 mb-5" style={{maxWidth: '40rem'}}
            variants={itemVariants}
          >
            Leverage LangGraph & n8n to build powerful AI workflows with multi-language support and regional optimization.
          </motion.p>
          <motion.div
            className="d-flex justify-content-center mx-auto mb-5"
            style={{maxWidth: '45rem'}}
            variants={itemVariants}
          >
            <form onSubmit={handleSubmit} className="d-flex w-100">
              <div className="flex-grow-1 me-3">
                <label htmlFor="email" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="form-control form-control-lg"
                />
              </div>
              <button
                type="submit"
                className="btn btn-lg btn-primary px-4 btn-gradient hover-lift"
              >
                Get Started
              </button>
            </form>
          </motion.div>
        </motion.div>

        <motion.div
          className="row mt-5 justify-content-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              className="col-md-6 col-lg-3 mb-4 text-center"
              variants={featureVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="d-flex justify-content-center">
                  <div className={`p-3 rounded-circle ${
                    index === 0 ? 'bg-primary bg-opacity-10' :
                    index === 1 ? 'bg-info bg-opacity-10' :
                    index === 2 ? 'bg-success bg-opacity-10' :
                    'bg-purple bg-opacity-10'
                  }`}>
                    {index === 0 ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="bi bi-broadcast h3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    ) : index === 1 ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="bi bi-arrow-repeat h3 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    ) : index === 2 ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="bi bi-globe h3 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="bi bi-bar-chart h3 text-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    )}
                  </div>
                </div>
                <div className="card-body p-3">
                  <h3 className="card-title h5 fw-bold text-dark">
                    {index === 0 ? 'LangGraph' :
                     index === 1 ? 'n8n' :
                     index === 2 ? 'Multi-Lang' :
                     'Scale'}
                  </h3>
                  <p className="card-text text-muted">
                    {index === 0 ? 'Advanced AI workflows' :
                     index === 1 ? 'Workflow automation' :
                     index === 2 ? 'Asia-focused' :
                     'Cloud-native'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="d-flex justify-content-center mt-5"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
        >
          <div className="d-flex rounded bg-white shadow-sm">
            <a
              href="/dashboard"
              className="btn btn-gradient text-white rounded-start px-4 py-2"
            >
              View Demo
            </a>
            <a
              href="/docs"
              className="btn btn-outline-secondary rounded-end px-4 py-2"
            >
              Documentation
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}