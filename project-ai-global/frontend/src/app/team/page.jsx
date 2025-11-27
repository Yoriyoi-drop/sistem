import React from 'react';

const teamMembers = [
  {
    name: 'Alex Johnson',
    role: 'CEO & Founder',
    image: 'https://via.placeholder.com/300x300',
    bio: 'Former lead engineer at Google, specializing in AI and distributed systems.',
  },
  {
    name: 'Sarah Chen',
    role: 'Chief Technology Officer',
    image: 'https://via.placeholder.com/300x300',
    bio: 'Expert in machine learning and AI orchestration platforms.',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Head of Engineering',
    image: 'https://via.placeholder.com/300x300',
    bio: 'Specializes in scalable infrastructure and workflow optimization.',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Product',
    image: 'https://via.placeholder.com/300x300',
    bio: 'Product strategist with focus on AI-driven solutions for Asian markets.',
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Meet Our Team
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Passionate experts building the future of AI orchestration
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  className="w-full h-64 object-cover"
                  src={member.image}
                  alt={member.name}
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  <p className="mt-2 text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center">Our Mission</h2>
          <p className="mt-4 text-lg text-gray-600 text-center max-w-3xl mx-auto">
            At AI Global, we're committed to making AI orchestration accessible and efficient for businesses across the Asia-Pacific region. 
            Our platform combines the power of LangGraph and n8n to provide a comprehensive solution for building, deploying, and managing 
            sophisticated AI workflows.
          </p>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Join Our Team</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We're always looking for talented individuals to join our mission. Check out our open positions or send us a message.
          </p>
          <div className="mt-8">
            <a
              href="/careers"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-md transition-colors"
            >
              View Open Positions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}