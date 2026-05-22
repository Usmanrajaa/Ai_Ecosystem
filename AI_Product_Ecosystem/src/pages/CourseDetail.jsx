import { useParams, Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import coursesData from '@data/courses.json';
import { FaArrowLeft, FaCheckCircle, FaClock, FaChartLine } from 'react-icons/fa';

export default function CourseDetail() {
  const { id } = useParams();
  const course = coursesData.find(c => c.id === id);

  if (!course) {
    return (
      <div className="py-20 text-center min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <h1 className="text-2xl text-gray-800 font-bold">Course not found</h1>
        <Link to="/courses" className="text-amber-600 hover:text-amber-700 mt-4 inline-block font-medium">← Back to courses</Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={course.title} description={course.description} />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <Link to="/courses" className="text-amber-600 hover:text-amber-700 inline-flex items-center gap-2 mb-6 font-medium">
            <FaArrowLeft /> Back to courses
          </Link>
          <div className="bg-white/90 backdrop-blur-sm border border-amber-200 rounded-xl p-8 shadow-lg">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
            <div className="flex items-center gap-4 text-gray-700 mb-6">
              <span className="flex items-center gap-1"><FaClock /> {course.duration}</span>
              <span className="flex items-center gap-1"><FaChartLine /> {course.level}</span>
            </div>
            <p className="text-gray-800 text-lg mb-8 leading-relaxed">{course.description}</p>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What you'll learn</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {course.modules?.map((module, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-800">
                  <FaCheckCircle className="text-amber-600 flex-shrink-0" /> 
                  <span>{module}</span>
                </li>
              ))}
            </ul>
            <div className="text-center">
              <button className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-md transition">
                Enroll Now (Free)
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}