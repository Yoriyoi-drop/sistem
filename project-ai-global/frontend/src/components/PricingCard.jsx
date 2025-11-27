'use client';

import React from 'react';

export default function PricingCard({ plan }) {
  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${plan.mostPopular ? 'ring-2 ring-blue-600 relative' : ''}`}>
      {plan.mostPopular && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full">
          MOST POPULAR
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
        <div className="mt-4 flex items-baseline">
          <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
          {plan.price !== 'Custom' && plan.price !== 'Free' && (
            <span className="ml-1 text-lg font-medium text-gray-500">/mo</span>
          )}
        </div>
        <p className="mt-2 text-gray-600">{plan.description}</p>
        <ul className="mt-6 space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <svg className="h-5 w-5 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span className="ml-3 text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className={`mt-8 block w-full py-3 px-6 text-center rounded-md text-base font-medium ${
            plan.mostPopular
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
          }`}
        >
          {plan.cta}
        </a>
      </div>
    </div>
  );
}