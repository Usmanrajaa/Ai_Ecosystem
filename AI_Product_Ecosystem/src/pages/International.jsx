import { Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import { FaGlobe, FaCreditCard, FaPassport, FaClock, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export default function International() {
  return (
    <>
      <SEO 
        title="International Students – Study AI from Anywhere" 
        description="Join our global AI community. Multi-currency payments, visa support, flexible schedules, and Delhi office workshops." 
      />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome,{' '}
              <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
                Global Learners
              </span>
            </h1>
            <p className="text-lg text-gray-700">
              AI knows no borders. Neither do we. Join students from 30+ countries and build production‑ready AI skills.
            </p>
          </div>

          {/* Key benefits grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-xl p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">🌍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Community</h3>
              <p className="text-gray-700 text-sm">5,000+ learners from 30+ countries. Live Q&A across time zones.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-xl p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">💳</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Multi‑Currency</h3>
              <p className="text-gray-700 text-sm">Pay in USD, EUR, GBP, INR, or crypto. No hidden conversion fees.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-xl p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">📜</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visa Assistance</h3>
              <p className="text-gray-700 text-sm">Invitation letters for Delhi office workshops & meetups.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-xl p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">🕒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Deadlines</h3>
              <p className="text-gray-700 text-sm">Self‑paced + mentor‑led options. Learn at your own rhythm.</p>
            </div>
          </div>

          {/* Pricing & Payment details */}
          <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Pricing for International Students</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Monthly (Pro)</p>
                <p className="text-3xl font-bold text-gray-900">$14<span className="text-base font-normal text-gray-500">/mo</span></p>
                <p className="text-xs text-gray-500 mt-1">~ €12 / £11</p>
              </div>
              <div className="text-center border-x border-amber-200">
                <p className="text-gray-600 text-sm">Yearly (Pro)</p>
                <p className="text-3xl font-bold text-gray-900">$126<span className="text-base font-normal text-gray-500">/year</span></p>
                <p className="text-xs text-amber-600 font-semibold">Save 25%</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm">Enterprise</p>
                <p className="text-3xl font-bold text-gray-900">$36<span className="text-base font-normal text-gray-500">/mo</span></p>
                <p className="text-xs text-gray-500">Includes 1:1 mentorship & Delhi workshops</p>
              </div>
            </div>
            <div className="text-center mt-6">
              <Link to="/pricing" className="text-amber-600 hover:text-amber-700 font-medium inline-flex items-center gap-1">
                View full pricing → <FaCreditCard />
              </Link>
            </div>
          </div>

          {/* Visa & Logistics */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-xl p-6">
              <FaPassport className="text-amber-600 text-2xl mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visa Support Process</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                <li>Enroll in any paid course (Pro or Enterprise)</li>
                <li>Request invitation letter via contact form</li>
                <li>We provide official letter for workshop attendance (max 2 weeks)</li>
                <li>Not a guarantee, but supports your visa application</li>
              </ul>
              <p className="text-xs text-gray-500 mt-3">*For Delhi office workshops only. Does not apply to online‑only courses.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-xl p-6">
              <FaClock className="text-amber-600 text-2xl mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Time‑Zone Friendly</h3>
              <ul className="text-gray-700 text-sm space-y-1">
                <li>📹 Recorded lectures – watch anytime</li>
                <li>🌙 Live Q&A rotated (US/Europe/Asia friendly hours)</li>
                <li>📅 Mentor office hours by appointment across time zones</li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-amber-100 to-yellow-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to start your AI journey?</h3>
            <p className="text-gray-700 mb-6">Questions about payments, visas, or course content? We're here to help.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md">
                <FaEnvelope /> Contact Us
              </Link>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md">
                <FaWhatsapp /> WhatsApp (+91 98765 43210)
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}