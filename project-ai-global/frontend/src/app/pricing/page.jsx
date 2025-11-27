import PricingCard from '../../components/PricingCard';
import React from 'react';
export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for individuals and small projects',
      features: [
        'Up to 100 workflow executions/month',
        'Basic LangGraph integration',
        'Email support',
        'Multi-language support: 3 languages'
      ],
      cta: 'Get started',
      mostPopular: false,
    },
    {
      name: 'Professional',
      price: '$49',
      description: 'For growing teams and projects',
      features: [
        'Up to 10,000 workflow executions/month',
        'Advanced LangGraph features',
        'n8n workflow integration',
        'Priority email support',
        'Multi-language support: 10 languages',
        'Basic analytics dashboard'
      ],
      cta: 'Start free trial',
      mostPopular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations with custom needs',
      features: [
        'Unlimited workflow executions',
        'Full LangGraph & n8n capabilities',
        'Custom AI model integration',
        '24/7 dedicated support',
        'Multi-language support: All languages',
        'Advanced analytics & reporting',
        'Single sign-on (SSO)',
        'On-premise deployment option'
      ],
      cta: 'Contact sales',
      mostPopular: false,
    },
  ];

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Choose the plan that works best for your team
          </p>
        </div>

        <div className="mt-16 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8">
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </div>
  );
}