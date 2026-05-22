import { Link } from 'react-router-dom';
import coursesData from '@data/courses.json';

export default function CoursesPreview() {
  // Show first 3 courses
  const previewCourses = coursesData.slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-br from-white via-amber-50 to-yellow-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured{' '}
            <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
              Courses
            </span>
          </h2>
          <p className="text-lg text-gray-700">
            Hands‑on, project‑based curricula designed for real‑world AI product development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewCourses.map((course) => (
            <div
              key={course.id}
              className="group relative bg-white/60 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/20 hover:-translate-y-1 flex flex-col"
            >
              <div className="mb-4">
                <span className="text-xs font-medium text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
                  {course.level}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-gray-700 text-sm mb-4 line-clamp-2">{course.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span>⏱️ {course.duration}</span>
                <span className="text-amber-600 font-semibold">{course.price}</span>
              </div>
              <div className="mt-auto">
                <Link
                  to={`/courses/${course.id}`}
                  className="inline-flex items-center text-amber-700 font-medium hover:text-amber-900 transition"
                >
                  Learn more →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/courses"
            className="inline-block px-6 py-3 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-semibold rounded-lg transition shadow-md shadow-amber-500/20"
          >
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}