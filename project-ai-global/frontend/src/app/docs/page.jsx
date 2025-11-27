import React from 'react';

const documentationSections = [
  {
    title: 'Getting Started',
    description: 'Learn how to set up and configure the AI Global platform',
    links: [
      { name: 'Quick Start Guide', url: '#' },
      { name: 'Installation', url: '#' },
      { name: 'Account Setup', url: '#' },
      { name: 'First Workflow', url: '#' },
    ]
  },
  {
    title: 'AI Orchestration',
    description: 'Building and managing AI workflows with LangGraph and n8n',
    links: [
      { name: 'LangGraph Integration', url: '#' },
      { name: 'n8n Workflows', url: '#' },
      { name: 'Workflow Design Patterns', url: '#' },
      { name: 'Testing Workflows', url: '#' },
    ]
  },
  {
    title: 'Multi-Language Support',
    description: 'Using Asian language models and translation features',
    links: [
      { name: 'Supported Languages', url: '#' },
      { name: 'Translation APIs', url: '#' },
      { name: 'Regional Models', url: '#' },
      { name: 'Localization', url: '#' },
    ]
  },
  {
    title: 'API Documentation',
    description: 'Integrate the platform with your applications',
    links: [
      { name: 'REST API', url: '#' },
      { name: 'SDKs', url: '#' },
      { name: 'Webhook Events', url: '#' },
      { name: 'Authentication', url: '#' },
    ]
  },
  {
    title: 'Deployment & Scaling',
    description: 'Deploying and scaling AI workflows in production',
    links: [
      { name: 'Deployment Options', url: '#' },
      { name: 'Performance Optimization', url: '#' },
      { name: 'Monitoring', url: '#' },
      { name: 'Troubleshooting', url: '#' },
    ]
  },
  {
    title: 'Security & Compliance',
    description: 'Security best practices and compliance information',
    links: [
      { name: 'Security Overview', url: '#' },
      { name: 'Data Encryption', url: '#' },
      { name: 'Access Control', url: '#' },
      { name: 'Compliance', url: '#' },
    ]
  }
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Documentation
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Comprehensive guides, API references, and resources to help you get the most out of AI Global
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {documentationSections.map((section, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  <p className="mt-2 text-gray-600">{section.description}</p>
                  <ul className="mt-4 space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a 
                          href={link.url} 
                          className="text-blue-600 hover:text-blue-800 transition-colors flex items-center"
                        >
                          {link.name}
                          <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center">API Reference</h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Access our comprehensive API documentation for programmatic interaction with the platform
          </p>
          
          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-md shadow-sm">
              <a
                href="#"
                className="px-6 py-3 border border-transparent text-base font-medium rounded-l-md text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                REST API
              </a>
              <a
                href="#"
                className="px-6 py-3 border border-gray-300 text-base font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                GraphQL API
              </a>
              <a
                href="#"
                className="ml-0 px-6 py-3 border border-gray-300 text-base font-medium rounded-r-md text-gray-700 bg-white hover:bg-gray-50"
              >
                SDKs
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Need Help?</h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Our documentation is constantly updated based on community feedback. If you can't find what you're looking for, reach out to our team.
          </p>
          
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">Community Forum</h3>
              <p className="mt-2 text-gray-600">
                Connect with other developers and users
              </p>
              <a href="#" className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium">
                Visit Forum →
              </a>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">Support</h3>
              <p className="mt-2 text-gray-600">
                Get help from our expert support team
              </p>
              <a href="/contact" className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium">
                Contact Support →
              </a>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.714M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">Tutorials</h3>
              <p className="mt-2 text-gray-600">
                Step-by-step guides for common use cases
              </p>
              <a href="/blog" className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium">
                View Tutorials →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}