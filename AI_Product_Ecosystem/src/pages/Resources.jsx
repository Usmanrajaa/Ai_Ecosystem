import { Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import blogData from '@data/blog.json';

export default function Resources() {
  return (
    <>
      <SEO title="Resources" description="Blogs, tutorials, and guides on AI product development." />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Resources</h1>
          <p className="text-gray-700 text-center max-w-2xl mx-auto mb-12">
            Stay updated with the latest in AI development, MLOps, and deployment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogData.map((post) => (
              <div key={post.slug} className="bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-gray-700 text-sm mb-2">{post.date} • {post.author}</p>
                <p className="text-gray-800 mb-4">{post.excerpt}</p>
                <Link to={`/resources/${post.slug}`} className="text-amber-600 hover:text-amber-700 font-medium hover:underline">
                  Read more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}