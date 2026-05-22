import { SEO } from '@components/common/SEO';
import { FaUsers, FaComments, FaChalkboardTeacher } from 'react-icons/fa';

export default function Community() {
  return (
    <>
      <SEO title="Community" description="Join our community of AI developers, mentors, and institutions." />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Join Our Community</h1>
          <p className="text-gray-700 text-center max-w-2xl mx-auto mb-12">
            Collaborate, learn, and grow with AI professionals from around the world.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <FaUsers className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Discord Server</h3>
              <p className="text-gray-700">Chat daily with 2,000+ AI engineers.</p>
            </div>
            <div className="text-center p-6 bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <FaComments className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Forums</h3>
              <p className="text-gray-700">Ask questions and share knowledge.</p>
            </div>
            <div className="text-center p-6 bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <FaChalkboardTeacher className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mentorship</h3>
              <p className="text-gray-700">Get guidance from industry experts.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}