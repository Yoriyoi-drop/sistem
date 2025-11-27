'use client';

import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'LangGraph Orchestration',
    description: 'Build complex AI workflows with LangGraph for advanced reasoning and decision-making',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-broadcast text-primary" viewBox="0 0 16 16">
        <path d="M3.05 3.05a7 7 0 0 0 0 9.9.5.5 0 0 1-.707.707 8 8 0 0 1 0-11.314.5.5 0 0 1 .707.707zm2.122 2.122a4 4 0 0 0 0 5.656.5.5 0 1 1-.708.708 5 5 0 0 1 0-7.072.5.5 0 0 1 .708.708zm5.656 5.656a4 4 0 0 1 0-5.656.5.5 0 0 1 .708.708 5 5 0 0 0 0 7.072.5.5 0 0 1-.708-.708zm2.122-2.122a7 7 0 0 1 0-9.9.5.5 0 0 1 .707-.707 8 8 0 0 1 0 11.314.5.5 0 0 1-.707-.707zM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
      </svg>
    ),
    color: 'bg-primary bg-opacity-10',
  },
  {
    title: 'n8n Integration',
    description: 'Automate workflows and connect services with the powerful n8n workflow engine',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-arrow-repeat text-info" viewBox="0 0 16 16">
        <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41zm-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9z"/>
        <path fillRule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.864a.5.5 0 0 0 .6.736A2.94 2.94 0 0 1 8 5c1.354 0 2.543.71 3.215 1.864a.5.5 0 0 0 .6.736c-.772 1.155-2.157 1.864-3.815 1.864-1.998 0-3.623-1.118-4.118-2.651A5.546 5.546 0 0 1 1 8a.5.5 0 0 0-1 0c0 3.5 2.7 6 6 6s6-2.5 6-6a.5.5 0 0 0-1 0c0 2.76-2.24 5-5 5z"/>
      </svg>
    ),
    color: 'bg-info bg-opacity-10',
  },
  {
    title: 'Multi-Language Support',
    description: 'Optimized for Asia-Pacific markets with native language processing',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-globe text-success" viewBox="0 0 16 16">
        <path d="M0 10a8 8 0 1 1 16 0A8 8 0 0 1 0 10zm7.5-6.5v1a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0zm-2 0h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1zm5.5 1a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm1.5-.5a.5.5 0 0 0 1 0 .5.5 0 0 0-1 0zM2.5 9a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1h-1zm10 0a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1h-1z"/>
        <path fillRule="evenodd" d="M2.5 3.5a.5.5 0 0 0-1 0 .5.5 0 0 0 0 1 .5.5 0 0 0 1 0 .5.5 0 0 0 0-1zm10 0a.5.5 0 0 0-1 0 .5.5 0 0 0 0 1 .5.5 0 0 0 1 0 .5.5 0 0 0 0-1zm-10 10a.5.5 0 0 0-1 0 .5.5 0 0 0 0 1 .5.5 0 0 0 1 0 .5.5 0 0 0 0-1zm10 0a.5.5 0 0 0-1 0 .5.5 0 0 0 0 1 .5.5 0 0 0 1 0 .5.5 0 0 0 0-1zm-10-5a.5.5 0 0 0-1 0 .5.5 0 0 0 0 1 .5.5 0 0 0 1 0 .5.5 0 0 0 0-1zm10 0a.5.5 0 0 0-1 0 .5.5 0 0 0 0 1 .5.5 0 0 0 1 0 .5.5 0 0 0 0-1z"/>
        <path d="M13 6a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0 0 1h1a.5.5 0 0 0 .5-.5zM3 6a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0 0 1h1a.5.5 0 0 0 .5-.5zm10 10a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0 0 1h1a.5.5 0 0 0 .5-.5zM3 16a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0 0 1h1a.5.5 0 0 0 .5-.5z"/>
      </svg>
    ),
    color: 'bg-success bg-opacity-10',
  },
  {
    title: 'Real-time Monitoring',
    description: 'Track and analyze your AI workflows with comprehensive dashboard',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-bar-chart text-purple" viewBox="0 0 16 16">
        <path d="M4 11H2v3h2v-3zm5-4H7v7h2V7zm5-5h-2v12h2V2zm-2-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1h-4zM6 4H4v3h2V4zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
      </svg>
    ),
    color: 'bg-purple bg-opacity-10',
  },
];

export default function FeaturesSection() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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
    <section className="py-5" style={{background: 'linear-gradient(to bottom, #ffffff, #f9fafb)'}}>
      <div className="container">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="display-5 fw-bold text-dark">
            Powerful Features
          </h2>
          <p className="lead text-muted mx-auto" style={{maxWidth: '50rem'}}>
            Everything you need to build and deploy sophisticated AI workflows
          </p>
        </motion.div>

        <motion.div
          className="row g-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="col-md-6 col-lg-3"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center">
                  <div className="d-flex justify-content-center">
                    <div className={`p-3 rounded-circle ${feature.color}`}>
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="card-title h6 fw-bold mt-3 text-dark">
                    {feature.title}
                  </h3>
                  <p className="card-text text-muted small">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}