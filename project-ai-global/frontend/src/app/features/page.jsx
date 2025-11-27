import React from 'react';

const features = [
  {
    title: 'LangGraph Integration',
    description: 'Seamlessly orchestrate complex AI workflows with LangGraph, enabling sophisticated reasoning and decision-making capabilities.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'n8n Workflow Engine',
    description: 'Automate and connect services with the powerful n8n workflow engine, allowing for complex automation scenarios.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: 'Multi-Language Support',
    description: 'Native processing for 7 Asian languages including Chinese, Japanese, Korean, Indonesian, Thai, Vietnamese, and others.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
  },
  {
    title: 'Real-time Analytics',
    description: 'Monitor and analyze your AI workflows with comprehensive dashboards and insights.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Scalable Infrastructure',
    description: 'Cloud-native architecture that scales automatically with your workflow demands.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-level security with encryption, compliance, and single sign-on options.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
];

const integrations = [
  { name: 'OpenAI', logo: 'https://via.placeholder.com/100x40?text=OpenAI' },
  { name: 'Google AI', logo: 'https://via.placeholder.com/100x40?text=Google' },
  { name: 'Anthropic', logo: 'https://via.placeholder.com/100x40?text=Anthropic' },
  { name: 'Azure AI', logo: 'https://via.placeholder.com/100x40?text=Azure' },
  { name: 'AWS Bedrock', logo: 'https://via.placeholder.com/100x40?text=AWS' },
  { name: 'Hugging Face', logo: 'https://via.placeholder.com/100x40?text=HF' },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Powerful Features
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Everything you need to build, deploy, and manage sophisticated AI workflows with ease
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 flex">
                <div className="flex-shrink-0">
                  <div className="bg-blue-100 p-3 rounded-full">
                    {feature.icon}
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="mt-2 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Technology Integrations</h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Seamlessly connect with the tools and services you already use
          </p>
          
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
                <img 
                  src={integration.logo} 
                  alt={integration.name} 
                  className="h-10 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Platform Capabilities</h2>
          
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900">Workflow Designer</h3>
              <p className="mt-4 text-gray-600">
                Intuitive visual interface for designing complex AI workflows without writing code.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900">API Management</h3>
              <p className="mt-4 text-gray-600">
                Comprehensive API layer for integrating AI workflows into your existing applications.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900">Monitoring & Observability</h3>
              <p className="mt-4 text-gray-600">
                Real-time monitoring, logging, and alerting for your AI workflows.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to get started?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            Start building powerful AI workflows with our platform today.
          </p>
          <div className="mt-8">
            <a 
              href="/pricing"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-md text-base font-medium shadow-md hover:bg-blue-50 transition-colors mr-4"
            >
              View Pricing
            </a>
            <a 
              href="/dashboard"
              className="inline-block bg-transparent border border-white text-white px-8 py-4 rounded-md text-base font-medium hover:bg-white/10 transition-colors"
            >
              Try Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}