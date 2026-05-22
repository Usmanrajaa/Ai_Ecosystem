import { SEO } from '@components/common/SEO';

export default function About() {
  return (
    <>
      <SEO title="About" description="Learn about AI Product Ecosystem – mission, vision, and team." />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
          <p className="text-gray-800 text-lg mb-4 leading-relaxed">
            AI Product Ecosystem is dedicated to bridging the gap between AI learning and real-world product development.
          </p>
          <p className="text-gray-800 text-lg leading-relaxed">
            Our mission is to empower developers, data scientists, and AI enthusiasts with the skills to build, deploy,
            and scale production‑ready AI products.
          </p>
        </div>
      </section>
    </>
  );
}