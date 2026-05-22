import { Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import coursesData from '@data/courses.json';
import { FaClock, FaChartLine } from 'react-icons/fa';

export default function Courses() {
  return (
    <>
      <SEO title="Courses" description="Explore our end-to-end AI product development courses." />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">All Courses</h1>
          <p className="text-gray-700 text-center max-w-2xl mx-auto mb-12">
            Practical, project‑based courses to take you from idea to deployed AI product.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursesData.map((course) => (
              <div key={course.id} className="bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-700 text-sm mb-4">{course.description.substring(0, 100)}...</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1"><FaClock /> {course.duration}</span>
                  <span className="flex items-center gap-1"><FaChartLine /> {course.modules?.length || 6} modules</span>
                </div>
                <Link to={`/courses/${course.id}`} className="inline-block text-amber-600 hover:text-amber-700 font-medium hover:underline">
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}