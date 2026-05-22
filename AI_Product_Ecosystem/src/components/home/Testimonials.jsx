import { FaStar, FaPlay } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Senior Data Scientist, Microsoft',
    quote:
      'The Agentic AI module completely changed how I design autonomous systems. Hands‑on projects with LangGraph and real‑world use cases — unmatched depth.',
    rating: 5,
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    videoPlaceholder: true,
  },
  {
    name: 'Rahul Mehta',
    role: 'ML Engineer, Flipkart',
    quote:
      'Finally, a course that teaches MLOps the right way — from CI/CD to monitoring drift in production. I deployed my first model on Kubernetes within 4 weeks.',
    rating: 5,
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    videoPlaceholder: false,
  },
  {
    name: 'Dr. Anjali Nair',
    role: 'AI Researcher, IIT Madras',
    quote:
      'The ecosystem approach — ideation → deployment → scaling — is what industry needs. Our research scholars now use this framework for real‑world projects.',
    rating: 5,
    avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
    videoPlaceholder: true,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-amber-50 to-yellow-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our{' '}
            <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
              Learners Say
            </span>
          </h2>
          <p className="text-lg text-gray-700">
            Join 5,000+ engineers and data scientists who have accelerated their AI careers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-white/60 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/20 hover:-translate-y-1"
            >
              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} className="text-amber-500 text-sm" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic mb-6">“{item.quote}”</p>

              {/* Avatar + Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-300"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.role}</p>
                </div>
              </div>

              {/* Video placeholder badge */}
              {item.videoPlaceholder && (
                <div className="absolute bottom-4 right-4">
                  <div className="bg-amber-100 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <FaPlay className="text-amber-600 text-xs" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Trust badge */}
        <div className="text-center mt-12 text-sm text-gray-500">
          ⭐ 4.9/5 average rating (1,200+ reviews)
        </div>
      </div>
    </section>
  );
}