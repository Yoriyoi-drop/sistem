import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Last updated: November 14, 2024
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900">Introduction</h2>
            <p className="mt-4 text-gray-600">
              AI Global ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our AI orchestration platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
            <p className="mt-4 text-gray-600">
              We may collect information about you in a variety of ways. The information we may collect includes:
            </p>
            <ul className="mt-4 space-y-2 ml-6 list-disc text-gray-600">
              <li><strong>Personal Data:</strong> Email address, name, company information, and other identifiers you provide when registering for our services</li>
              <li><strong>Derivative Data:</strong> Usage statistics, preferences, and other information collected through cookies and similar technologies</li>
              <li><strong>AI Workflow Data:</strong> Information related to the AI workflows you create, deploy, and manage on our platform</li>
              <li><strong>Financial Data:</strong> Payment information necessary to process your subscriptions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
            <p className="mt-4 text-gray-600">
              We use the information we collect in various ways, including to:
            </p>
            <ul className="mt-4 space-y-2 ml-6 list-disc text-gray-600">
              <li>Provide, operate, and maintain our platform</li>
              <li>Improve, personalize, and expand our platform</li>
              <li>Understand and analyze how you use our platform</li>
              <li>Develop new products, services, features, and functionality</li>
              <li>Process your transactions and send related information</li>
              <li>Find and prevent fraud</li>
              <li>Communicate with you directly</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Data Security</h2>
            <p className="mt-4 text-gray-600">
              We implement appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure. Although we will do our best to protect your personal information, transmission of personal information to and from our platform is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Data Retention</h2>
            <p className="mt-4 text-gray-600">
              We will retain your personal information for as long as necessary to provide our services and comply with our legal obligations. For AI workflow data, retention periods may vary based on your account settings and applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Your Rights</h2>
            <p className="mt-4 text-gray-600">
              Depending on your location, you may have the following rights regarding your personal information:
            </p>
            <ul className="mt-4 space-y-2 ml-6 list-disc text-gray-600">
              <li>The right to request access to your personal data</li>
              <li>The right to request correction or deletion of your personal data</li>
              <li>The right to restrict the processing of your personal data</li>
              <li>The right to data portability</li>
              <li>The right to withdraw consent</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
            <p className="mt-4 text-gray-600">
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <div className="mt-4 bg-white rounded-lg p-6 shadow-sm">
              <p className="text-gray-600">Email: privacy@aiglobal.com</p>
              <p className="mt-2 text-gray-600">Address: 1234 Tech Street, San Francisco, CA 94103</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}