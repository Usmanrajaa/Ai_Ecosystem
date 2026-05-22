import { Link } from 'react-router-dom';
import { FaEnvelope, FaArrowRight, FaPlay, FaMapMarkerAlt } from 'react-icons/fa';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-amber-50 to-yellow-100">
      <div className="container mx-auto px-6">
        <div className="relative bg-white/60 backdrop-blur-sm border border-amber-200 rounded-3xl p-8 md:p-12 overflow-hidden">
          {/* Decorative blurred circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-300/20 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl -z-10" />

          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Ready to Build{' '}
                <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
                  Production‑Ready AI?
                </span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto lg:mx-0">
                Join 5,000+ engineers already mastering Agentic AI, MLOps, and deployment at scale. Get hands‑on projects, mentorship, and a global community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md shadow-amber-500/20"
                >
                  Browse Courses
                  <FaArrowRight />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white border border-amber-300 text-amber-800 hover:bg-amber-50 font-semibold py-3 px-6 rounded-lg transition"
                >
                  <FaPlay className="text-amber-500" />
                  Watch a Free Lesson
                </Link>
              </div>
              <div className="mt-6 flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-600">
                <FaMapMarkerAlt className="text-amber-600" />
                <span>Offline center: New Ashok Nagar, Delhi – visit us for workshops</span>
              </div>
            </div>

            {/* Right content – Email signup */}
            <div className="flex-1 max-w-md mx-auto lg:mx-0 w-full">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-amber-100 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                  Get Early Access
                </h3>
                <p className="text-gray-600 text-sm text-center mb-6">
                  Subscribe for course updates, free resources, and Delhi office event invites.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Demo: Newsletter signup. Integrate with your email marketing tool.');
                  }}
                  className="space-y-4"
                >
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      required
                      className="flex-1 px-4 py-3 bg-white border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition"
                    >
                      <FaEnvelope />
                      Subscribe
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 text-center">
                    No spam. Unsubscribe anytime.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}