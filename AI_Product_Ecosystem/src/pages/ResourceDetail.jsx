import { useParams, Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import blogData from '@data/blog.json';
import { FaArrowLeft, FaCalendar, FaUser, FaTag } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

export default function ResourceDetail() {
  const { slug } = useParams();
  const post = blogData.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="py-20 text-center min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <h1 className="text-2xl text-gray-800 font-bold">Article not found</h1>
        <Link to="/resources" className="text-amber-600 hover:text-amber-700 mt-4 inline-block font-medium">← Back to resources</Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={post.title} description={post.excerpt} keywords={post.tags?.join(', ')} />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link to="/resources" className="text-amber-600 hover:text-amber-700 inline-flex items-center gap-2 mb-6 font-medium">
            <FaArrowLeft /> Back to resources
          </Link>
          <article className="bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl p-8 shadow-lg">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
            <div className="flex flex-wrap gap-4 text-gray-700 text-sm mb-6 pb-4 border-b border-amber-100">
              <span className="flex items-center gap-1"><FaCalendar /> {post.date}</span>
              <span className="flex items-center gap-1"><FaUser /> {post.author}</span>
              <span className="flex items-center gap-1"><FaTag /> {post.tags?.join(', ')}</span>
            </div>
            <div className="prose prose-amber max-w-none text-gray-800">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}