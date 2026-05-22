import { Link } from 'react-router-dom';
import { SEO } from '@components/common/SEO';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaPhone, FaEnvelope, FaCalendarCheck, FaChalkboardTeacher, FaMicrophone, FaLaptopCode } from 'react-icons/fa';

export default function Office() {
  const address = "House No. 198, Block A, New Ashok Nagar, New Delhi - 110096, India";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <>
      <SEO 
        title="Visit Our Delhi Office – AI Product Ecosystem" 
        description="Offline learning hub in New Ashok Nagar, Delhi. Meet mentors, attend workshops, use GPU workstations, and collaborate with the AI community." 
      />
      <section className="py-20 min-h-screen bg-gradient-to-br from-white via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Visit Our{' '}
              <span className="bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
                Delhi Office
              </span>
            </h1>
            <p className="text-lg text-gray-700">
              Your offline hub for AI learning, collaboration, and innovation. Located in the heart of Delhi NCR.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Address & Details */}
            <div className="flex-1 space-y-6">
              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md">
                <div className="flex items-start gap-3 mb-4">
                  <FaMapMarkerAlt className="text-amber-600 text-2xl mt-1" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Address</h2>
                    <p className="text-gray-700">{address}</p>
                    <p className="text-sm text-gray-500 mt-1">Nearest Metro: New Ashok Nagar (Blue Line)</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-amber-100">
                  <div className="flex items-center gap-2 text-gray-700">
                    <FaPhone className="text-amber-600" /> +91 98765 43210
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <FaEnvelope className="text-amber-600" /> hello@aiecosystem.com
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md">
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <FaLaptopCode className="text-amber-600" /> What you'll find
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <li className="flex items-center gap-2 text-gray-700"><span className="text-amber-600">✓</span> Live AI labs & GPU workstations</li>
                  <li className="flex items-center gap-2 text-gray-700"><span className="text-amber-600">✓</span> Weekly meetups and hackathons</li>
                  <li className="flex items-center gap-2 text-gray-700"><span className="text-amber-600">✓</span> Mentor office hours (by appointment)</li>
                  <li className="flex items-center gap-2 text-gray-700"><span className="text-amber-600">✓</span> Recording studio for course content</li>
                  <li className="flex items-center gap-2 text-gray-700"><span className="text-amber-600">✓</span> Collaboration space & library</li>
                </ul>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md">
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <FaClock className="text-amber-600" /> Opening Hours
                </h2>
                <ul className="space-y-1 text-gray-700">
                  <li>Monday – Friday: 10:00 AM – 7:00 PM</li>
                  <li>Saturday: 11:00 AM – 4:00 PM (workshops only)</li>
                  <li>Sunday: Closed (except special events)</li>
                </ul>
              </div>
            </div>

            {/* Right: Map & Booking */}
            <div className="flex-1 space-y-6">
              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl overflow-hidden shadow-md">
                <div className="aspect-video w-full bg-amber-100 flex items-center justify-center">
                  {/* Google Maps Embed – replace with your actual iframe */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.762345678901!2d77.305678!3d28.591234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5f5d5d5d5d5%3A0x123456789abcdef!2sNew%20Ashok%20Nagar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office location map"
                    className="w-full h-full"
                  ></iframe>
                  {/* Placeholder text if iframe fails */}
                  <div className="absolute inset-0 flex items-center justify-center bg-amber-100/50 backdrop-blur-sm">
                    <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-amber-800 font-medium">📌 Open in Google Maps →</a>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-6 shadow-md text-center">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Book a Visit</h2>
                <p className="text-gray-700 text-sm mb-4">Schedule a campus tour, mentor session, or workshop attendance.</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-semibold py-2 px-5 rounded-lg transition shadow-md"
                >
                  <FaCalendarCheck /> Request Appointment
                </Link>
                <p className="text-xs text-gray-500 mt-3">Or WhatsApp us at +91 98765 43210</p>
              </div>

              <div className="bg-amber-100/50 border border-amber-200 rounded-2xl p-4 text-center">
                <p className="text-sm text-gray-800">
                  🎉 <strong>Upcoming event:</strong> Agentic AI Workshop – July 15, 2026. <Link to="/community" className="text-amber-700 font-medium underline">Register interest</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}