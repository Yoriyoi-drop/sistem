import React from 'react';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI Orchestration in Asia-Pacific',
    excerpt: 'Exploring how LangGraph and n8n are transforming AI workflow management across Asian markets.',
    date: 'October 15, 2024',
    author: 'Sarah Chen',
    readTime: '5 min read',
    image: 'https://via.placeholder.com/600x300'
  },
  {
    id: 2,
    title: 'Building Multi-Language AI Models: Challenges and Solutions',
    excerpt: 'Deep dive into the technical aspects of supporting 7 Asian languages in AI workflows.',
    date: 'September 28, 2024',
    author: 'Michael Rodriguez',
    readTime: '8 min read',
    image: 'https://via.placeholder.com/600x300'
  },
  {
    id: 3,
    title: 'Best Practices for Enterprise AI Adoption',
    excerpt: 'How organizations can successfully implement AI orchestration platforms to drive innovation.',
    date: 'August 22, 2024',
    author: 'Priya Sharma',
    readTime: '6 min read',
    image: 'https://via.placeholder.com/600x300'
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            AI Global Blog
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Insights, tutorials, and industry trends on AI orchestration and multi-language AI systems
          </p>
        </div>

        <div className="mt-16">
          <div className="space-y-16">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="md:flex">
                  <div className="md:flex-shrink-0 md:w-1/3">
                    <img
                      className="h-64 w-full object-cover md:w-full md:h-full"
                      src={post.image}
                      alt={post.title}
                    />
                  </div>
                  <div className="p-8 md:w-2/3">
                    <div className="flex items-center text-sm text-gray-500">
                      <time dateTime={post.date}>{post.date}</time>
                      <span className="mx-1">•</span>
                      <span>{post.author}</span>
                      <span className="mx-1">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <a href="#" className="block mt-2">
                      <h2 className="text-2xl font-bold text-gray-900 hover:text-blue-600">{post.title}</h2>
                      <p className="mt-3 text-base text-gray-600">{post.excerpt}</p>
                    </a>
                    <div className="mt-6">
                      <a
                        href="#"
                        className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
                      >
                        Read full story →
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold">Stay Updated</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest updates and insights on AI orchestration.
          </p>
          <div className="mt-8 max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-l-md text-gray-900 focus:outline-none"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-r-md font-medium hover:bg-blue-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}