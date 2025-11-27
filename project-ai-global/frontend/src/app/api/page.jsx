import React from 'react';

export default function ApiPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            API Documentation
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Integrate AI Global platform with your applications
          </p>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-md p-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900">Getting Started with Our API</h2>
            <p className="mt-4 text-gray-600">
              The AI Global API allows you to programmatically interact with our AI orchestration platform. 
              You can create, manage, and monitor AI workflows from your own applications.
            </p>

            <h3 className="mt-8 text-xl font-bold text-gray-900">Authentication</h3>
            <p className="mt-2 text-gray-600">
              All API requests must include an Authorization header with your API key:
            </p>
            <pre className="mt-2 p-4 bg-gray-100 rounded-md overflow-x-auto text-sm">
              <code>
                {`Authorization: Bearer YOUR_API_KEY`}
              </code>
            </pre>

            <h3 className="mt-8 text-xl font-bold text-gray-900">Base URL</h3>
            <p className="mt-2 text-gray-600">
              All API endpoints are served at:
            </p>
            <pre className="mt-2 p-4 bg-gray-100 rounded-md overflow-x-auto text-sm">
              <code>
                https://api.aiglobal.com/v1
              </code>
            </pre>

            <h3 className="mt-8 text-xl font-bold text-gray-900">Common Endpoints</h3>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li><code className="bg-gray-100 px-1 rounded">GET /workflows</code> - List all workflows</li>
              <li><code className="bg-gray-100 px-1 rounded">POST /workflows</code> - Create a new workflow</li>
              <li><code className="bg-gray-100 px-1 rounded">GET /workflows/{`{id}`}</code> - Get a specific workflow</li>
              <li><code className="bg-gray-100 px-1 rounded">PUT /workflows/{`{id}`}</code> - Update a workflow</li>
              <li><code className="bg-gray-100 px-1 rounded">DELETE /workflows/{`{id}`}</code> - Delete a workflow</li>
              <li><code className="bg-gray-100 px-1 rounded">POST /workflows/{`{id}`}/execute</code> - Execute a workflow</li>
            </ul>

            <h3 className="mt-8 text-xl font-bold text-gray-900">Example Request</h3>
            <pre className="mt-2 p-4 bg-gray-100 rounded-md overflow-x-auto text-sm">
              {`curl -X GET https://api.aiglobal.com/v1/workflows \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
            </pre>

            <h3 className="mt-8 text-xl font-bold text-gray-900">Rate Limiting</h3>
            <p className="mt-2 text-gray-600">
              API requests are rate-limited to prevent abuse. Free accounts are limited to 1,000 requests per hour, 
              while paid accounts have higher limits based on their plan.
            </p>

            <div className="mt-8 p-4 bg-blue-50 rounded-md">
              <p className="text-blue-800">
                For detailed API documentation, SDKs, and interactive examples, please visit our full API documentation 
                at <a href="/docs" className="text-blue-600 hover:underline">/docs</a> or contact our support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}