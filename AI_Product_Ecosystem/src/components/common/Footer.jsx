import { Link } from 'react-router-dom';
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const address = "House No. 198, Block A, New Ashok Nagar, New Delhi - 110096, India";

  return (
    <footer className="bg-[#0A0A0F] border-t border-gray-800 mt-20">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand & Address */}
          <div>
            <h2 className="text-2xl font-bold gradient-text mb-4">AI Ecosystem</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              End-to-end AI product development education – from ideation to deployment.
            </p>
            <div className="mt-4 space-y-2 text-gray-400 text-sm">
              <p className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0 text-cyan-400" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2">
                <FaPhone className="text-cyan-400" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <FaEnvelope className="text-cyan-400" />
                <span>hello@aiecosystem.com</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/courses" className="hover:text-cyan-400 transition">Courses</Link></li>
              <li><Link to="/pricing" className="hover:text-cyan-400 transition">Pricing</Link></li>
              <li><Link to="/international" className="hover:text-cyan-400 transition">International Students</Link></li>
              <li><Link to="/office" className="hover:text-cyan-400 transition">Delhi Office</Link></li>
              <li><Link to="/about" className="hover:text-cyan-400 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/resources" className="hover:text-cyan-400 transition">Blog</Link></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Community Slack</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">GitHub Repos</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">MLOps Handbook</a></li>
              <li><Link to="/pricing#scholarships" className="hover:text-cyan-400 transition">Scholarships</Link></li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-3">Get the latest AI courses and news.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-l-lg text-sm focus:outline-none focus:border-cyan-400"
              />
              <button className="bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-r-lg text-white text-sm transition">
                Subscribe
              </button>
            </div>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition text-xl"><FaTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition text-xl"><FaLinkedin /></a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition text-xl"><FaGithub /></a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition text-xl"><FaYoutube /></a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-xs">
          <p>© {currentYear} AI Product Ecosystem. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <Link to="/privacy" className="hover:text-cyan-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cyan-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}