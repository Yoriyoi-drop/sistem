import React from 'react';

const jobListings = [
  {
    id: 1,
    title: 'Senior AI Engineer',
    department: 'Engineering',
    location: 'Singapore, Remote',
    type: 'Full-time',
    description: 'Design and implement AI workflows using LangGraph and n8n technologies for our platform.'
  },
  {
    id: 2,
    title: 'Frontend Developer',
    department: 'Product',
    location: 'Tokyo, Remote',
    type: 'Full-time',
    description: 'Build intuitive interfaces for our AI orchestration platform with React and Next.js.'
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Jakarta, Remote',
    type: 'Full-time',
    description: 'Manage and scale our cloud-native platform infrastructure supporting thousands of AI workflows.'
  },
  {
    id: 4,
    title: 'Product Manager',
    department: 'Product',
    location: 'Bangalore, Hybrid',
    type: 'Full-time',
    description: 'Drive product strategy for our multi-language AI orchestration platform.'
  }
];

const benefits = [
  {
    title: 'Competitive Compensation',
    description: 'Above-market salary and equity packages',
    icon: (
      <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Flexible Work',
    description: 'Remote work options and flexible hours',
    icon: (
      <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    title: 'Learning & Growth',
    description: 'Budget for conferences, courses, and certifications',
    icon: (
      <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance and wellness programs',
    icon: (
      <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  }
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Join Our Team
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Be part of the team building the future of AI orchestration for the Asia-Pacific region
          </p>
        </div>

        <div className="mt-16">
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900">Open Positions</h2>
            <div className="mt-8 space-y-6">
              {jobListings.map((job) => (
                <div key={job.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                          {job.department}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                          {job.location}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                          {job.type}
                        </span>
                      </div>
                      <p className="mt-3 text-gray-600">{job.description}</p>
                    </div>
                    <button className="ml-4 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center">Why Work With Us?</h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 flex">
                <div className="flex-shrink-0">
                  <div className="bg-blue-100 p-2 rounded-full">
                    {benefit.icon}
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-gray-900">{benefit.title}</h3>
                  <p className="mt-2 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">Don't See the Right Role?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            We're always looking for talented individuals to join our mission. Send us your resume!
          </p>
          <div className="mt-8">
            <a 
              href="mailto:careers@aiglobal.com"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-md text-base font-medium shadow-md hover:bg-blue-50 transition-colors"
            >
              Send Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}