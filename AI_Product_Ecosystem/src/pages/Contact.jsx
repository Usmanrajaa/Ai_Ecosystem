import { useForm } from 'react-hook-form';
import { SEO } from '@components/common/SEO';
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp, FaCalendarAlt, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert(`Thank you, ${data.name}! We'll get back to you within 24 hours. (Demo mode)`);
    reset();
  };

  return (
    <>
      <SEO 
        title="Contact Us – AI Product Ecosystem" 
        description="Get in touch with our team. Questions about courses, partnerships, office visits, or international enrollment? We're here to help." 
      />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Let's{' '}
              <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
                Connect
              </span>
            </h1>
            <p className="text-lg text-gray-700">
              Have questions about courses, partnerships, office visits, or anything else? Reach out – we reply within 24 hours.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Contact Form */}
            <div className="flex-1">
              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Send a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full p-3 bg-white border border-amber-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                      className="w-full p-3 bg-white border border-amber-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <select
                      {...register('inquiryType')}
                      className="w-full p-3 bg-white border border-amber-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="course">Course Question</option>
                      <option value="partnership">Partnership</option>
                      <option value="office">Office Visit / Workshop</option>
                      <option value="international">International Student</option>
                    </select>
                  </div>
                  <div>
                    <textarea
                      placeholder="Your Message"
                      rows="5"
                      {...register('message', { required: 'Message is required' })}
                      className="w-full p-3 bg-white border border-amber-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    ></textarea>
                    {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md"
                  >
                    <FaPaperPlane /> Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Right: Contact Info & Quick Actions */}
            <div className="flex-1 space-y-6">
              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Direct Contact</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaEnvelope className="text-amber-600" /> hello@aiecosystem.com
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaPhone className="text-amber-600" /> +91 98765 43210
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaMapMarkerAlt className="text-amber-600" /> House No. 198, Block A, New Ashok Nagar, Delhi - 110096
                  </div>
                </div>
                <div className="flex gap-4 mt-6 pt-4 border-t border-amber-100">
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition text-sm">
                    <FaWhatsapp /> WhatsApp
                  </a>
                  <a href="https://calendly.com/aiecosystem/demo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition text-sm">
                    <FaCalendarAlt /> Book a Call
                  </a>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Connect Socially</h3>
                <div className="flex gap-6">
                  <a href="https://github.com/aiecosystem" target="_blank" rel="noopener" className="text-gray-700 hover:text-amber-600 transition text-2xl"><FaGithub /></a>
                  <a href="https://linkedin.com/company/aiecosystem" target="_blank" rel="noopener" className="text-gray-700 hover:text-amber-600 transition text-2xl"><FaLinkedin /></a>
                  <a href="https://twitter.com/aiecosystem" target="_blank" rel="noopener" className="text-gray-700 hover:text-amber-600 transition text-2xl">𝕏</a>
                </div>
                <p className="text-sm text-gray-600 mt-4">Join our community of 5,000+ AI engineers on Slack (invite sent after registration).</p>
              </div>

              <div className="bg-amber-100/50 border border-amber-200 rounded-2xl p-4 text-center">
                <p className="text-sm text-gray-800">
                  📍 <strong>Office visits by appointment only.</strong> Please use the form or WhatsApp to schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}