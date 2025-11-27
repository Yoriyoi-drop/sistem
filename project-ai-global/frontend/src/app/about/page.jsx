import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            About AI Global
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Empowering businesses across Asia-Pacific with cutting-edge AI orchestration solutions
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Our Story</h2>
              <p className="mt-4 text-gray-600">
                Founded in 2022, AI Global emerged from a simple observation: while AI technology was advancing rapidly, 
                orchestrating complex workflows remained a significant challenge for businesses in the Asia-Pacific region. 
                Our founding team of engineers and researchers from leading tech companies identified an opportunity to bridge this gap.
              </p>
              <p className="mt-4 text-gray-600">
                Today, we serve hundreds of companies across 12 Asia-Pacific markets, helping them leverage the power of AI to 
                automate workflows, optimize operations, and drive innovation.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8">
              <img 
                src="https://via.placeholder.com/600x400" 
                alt="AI Global office" 
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Our Mission</h2>
          <div className="mt-8 bg-white rounded-xl shadow-md p-8">
            <p className="text-xl text-gray-700 text-center max-w-4xl mx-auto">
              To democratize AI orchestration by providing an accessible, powerful, and localized platform that enables 
              businesses of all sizes to harness the potential of AI workflows without the complexity traditionally associated with 
              implementing such systems.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Why Asia-Pacific Focus?</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">Multi-Language</h3>
              <p className="mt-2 text-gray-600">
                Native support for 7 Asian languages including Chinese, Japanese, Korean, Indonesian, Thai, Vietnamese, and others
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">Regional Expertise</h3>
              <p className="mt-2 text-gray-600">
                Deep understanding of the unique business requirements and regulations across Asia-Pacific markets
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">Advanced AI</h3>
              <p className="mt-2 text-gray-600">
                Cutting-edge integration of LangGraph and n8n for sophisticated AI workflow orchestration
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to join the AI revolution?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            See how AI Global can transform your business operations with powerful, localized AI workflows.
          </p>
          <div className="mt-8">
            <a 
              href="/contact"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-md text-base font-medium shadow-md hover:bg-blue-50 transition-colors"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}