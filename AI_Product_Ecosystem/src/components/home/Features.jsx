import { FiCpu, FiCloud, FiUsers, FiShield, FiZap, FiGlobe } from 'react-icons/fi';

const features = [
  {
    icon: <FiCpu className="text-4xl" />,
    title: 'Agentic AI & AI Agents',
    description: 'Learn to design autonomous agents that plan, reason, and act. Build real-world agentic systems.',
  },
  {
    icon: <FiCloud className="text-4xl" />,
    title: 'End-to-End MLOps',
    description: 'Master model versioning, CI/CD pipelines, monitoring, and LLM observability in production.',
  },
  {
    icon: <FiZap className="text-4xl" />,
    title: 'Deploy at Scale',
    description: 'Kubernetes, serverless, and edge deployment for high‑traffic AI products.',
  },
  {
    icon: <FiUsers className="text-4xl" />,
    title: 'Global Community',
    description: 'Connect with 5,000+ engineers, mentors from IITs, and industry experts.',
  },
  {
    icon: <FiShield className="text-4xl" />,
    title: 'Production Best Practices',
    description: 'Security, compliance, cost optimization, and responsible AI.',
  },
  {
    icon: <FiGlobe className="text-4xl" />,
    title: 'Offline Hub – Delhi',
    description: 'Regular workshops, hackathons, and 1:1 mentorship at our New Ashok Nagar office.',
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-amber-50 to-yellow-100">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Learn with{' '}
            <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
              Us?
            </span>
          </h2>
          <p className="text-lg text-gray-700">
            We don't just teach AI – we prepare you to ship production‑ready systems that matter.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative bg-white/60 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/20 hover:-translate-y-1"
            >
              <div className="text-amber-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 bg-amber-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Trust signal line */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 text-sm">
            Trusted by learners from <span className="font-semibold text-amber-700">IIT Madras, NVIDIA, AWS, Hugging Face</span> and more.
          </p>
        </div>
      </div>
    </section>
  );
}