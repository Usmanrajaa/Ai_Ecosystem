import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import { FaCheck, FaMapMarkerAlt, FaGlobe, FaRocket } from 'react-icons/fa';

const pricingPlans = {
  monthly: {
    basic: { price: 0, features: ['Access to free courses', 'Community forum', 'Course certificate (paid upgrade)'] },
    pro: { price: 499, features: ['All courses', 'Project feedback', 'Weekly live Q&A', 'Verified certificate', 'Downloadable resources'] },
    enterprise: { price: 1299, features: ['Everything in Pro', '1:1 mentorship', 'Resume review', 'Office hours at Delhi center', 'Team dashboard'] },
  },
  yearly: {
    basic: { price: 0, features: ['Same as monthly basic'] },
    pro: { price: 4499, features: ['All Pro features + 2 months free', 'Priority support'] },
    enterprise: { price: 11999, features: ['All Enterprise features + 1 month free', 'Custom onboarding'] },
  },
};

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const plans = billingCycle === 'monthly' ? pricingPlans.monthly : pricingPlans.yearly;

  return (
    <>
      <SEO title="Pricing & Plans" description="Choose the plan that fits your learning journey. Affordable pricing for Indian and international students." />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Simple,{' '}
              <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h1>
            <p className="text-lg text-gray-700">Start for free, upgrade when you need more. No hidden fees.</p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-full font-medium transition ${billingCycle === 'monthly' ? 'bg-amber-600 text-white' : 'bg-white/60 text-gray-700 border border-amber-200'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-full font-medium transition ${billingCycle === 'yearly' ? 'bg-amber-600 text-white' : 'bg-white/60 text-gray-700 border border-amber-200'}`}
              >
                Yearly <span className="text-xs text-amber-600 ml-1">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic */}
            <div className="bg-white/90 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic</h2>
              <p className="text-gray-600 text-sm mb-4">For beginners exploring AI</p>
              <div className="text-4xl font-bold text-gray-900 mb-6">
                ₹{plans.basic.price} <span className="text-sm font-normal text-gray-500">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plans.basic.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <FaCheck className="text-amber-600 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Link
                to="/courses"
                className="block text-center py-2 border border-amber-600 text-amber-700 rounded-lg hover:bg-amber-50 transition font-medium"
              >
                Get Started
              </Link>
            </div>

            {/* Pro – Recommended */}
            <div className="bg-white/90 backdrop-blur-sm border-2 border-amber-500 rounded-2xl p-6 shadow-lg relative transform scale-105 md:scale-105 transition">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Pro</h2>
              <p className="text-gray-600 text-sm mb-4">For serious learners & career upgraders</p>
              <div className="text-4xl font-bold text-gray-900 mb-6">
                ₹{plans.pro.price} <span className="text-sm font-normal text-gray-500">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plans.pro.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <FaCheck className="text-amber-600 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="block text-center py-2 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-lg hover:from-amber-500 hover:to-yellow-500 transition font-medium"
              >
                Choose Pro
              </Link>
            </div>

            {/* Enterprise */}
            <div className="bg-white/90 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h2>
              <p className="text-gray-600 text-sm mb-4">For teams & in‑person cohort</p>
              <div className="text-4xl font-bold text-gray-900 mb-6">
                ₹{plans.enterprise.price} <span className="text-sm font-normal text-gray-500">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plans.enterprise.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <FaCheck className="text-amber-600 flex-shrink-0" /> {feat}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-gray-700">
                  <FaMapMarkerAlt className="text-amber-600 flex-shrink-0" /> Access to Delhi office events
                </li>
              </ul>
              <Link
                to="/contact"
                className="block text-center py-2 border border-amber-600 text-amber-700 rounded-lg hover:bg-amber-50 transition font-medium"
              >
                Contact Sales
              </Link>
            </div>
          </div>

          {/* Trust signals */}
          <div className="mt-16 text-center text-sm text-gray-600">
            <p className="flex items-center justify-center gap-2"><FaGlobe className="text-amber-600" /> Trusted by 5,000+ learners from 30+ countries</p>
            <p className="mt-2"><FaRocket className="inline text-amber-600 mr-1" /> 14‑day money‑back guarantee. Cancel anytime.</p>
            <p className="mt-4 text-xs text-gray-500">*Prices in INR. International students: see <Link to="/international" className="text-amber-600 hover:underline">International page</Link> for USD/EUR options.</p>
          </div>
        </div>
      </section>
    </>
  );
}