import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiMapPin, FiGlobe, FiDollarSign } from 'react-icons/fi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const toggleDropdown = (name) => {
    setDropdownOpen(dropdownOpen === name ? null : name);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Resources', path: '/resources' },
    { name: 'Community', path: '/community' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const dropdowns = [
    {
      name: 'pricing',
      label: 'Pricing',
      icon: <FiDollarSign className="mr-1" />,
      items: [
        { label: 'Plans & Fees', path: '/pricing' },
        { label: 'For Teams', path: '/pricing#teams' },
        { label: 'Scholarships', path: '/pricing#scholarships' },
      ],
    },
    {
      name: 'international',
      label: 'International',
      icon: <FiGlobe className="mr-1" />,
      items: [
        { label: 'Students Hub', path: '/international' },
        { label: 'Visa Support', path: '/international#visa' },
        { label: 'Currency & Fees', path: '/international#currency' },
      ],
    },
    {
      name: 'office',
      label: 'Office',
      icon: <FiMapPin className="mr-1" />,
      items: [
        { label: 'Delhi Center', path: '/office' },
        { label: 'Visit Us', path: '/office#visit' },
        { label: 'Events', path: '/office#events' },
      ],
    },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0A0A0F]/80 backdrop-blur-xl border-b border-gray-800">
      <div className="container-custom py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold gradient-text" onClick={closeMenu}>
          AI Ecosystem
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-gray-300 hover:text-cyan-400 transition duration-200 ${
                  isActive ? 'text-cyan-400 border-b-2 border-cyan-400' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Dropdowns */}
          {dropdowns.map((dd) => (
            <div key={dd.name} className="relative group">
              <button
                onClick={() => toggleDropdown(dd.name)}
                className="flex items-center text-gray-300 hover:text-cyan-400 transition"
              >
                {dd.icon}
                {dd.label}
                <FiChevronDown className={`ml-1 transition-transform duration-200 ${dropdownOpen === dd.name ? 'rotate-180' : ''}`} />
              </button>
              {dropdownOpen === dd.name && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-lg py-2 z-10">
                  {dd.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-gray-300 focus:outline-none" onClick={toggleMenu}>
          {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0A0A0F] border-b border-gray-800 py-4 px-5 space-y-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block py-2 text-gray-300 hover:text-cyan-400 ${
                  isActive ? 'text-cyan-400 font-semibold' : ''
                }`
              }
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          ))}
          {/* Mobile dropdowns – expanded inline */}
          {dropdowns.map((dd) => (
            <div key={dd.name} className="pt-2">
              <div className="flex items-center text-gray-300 font-medium mb-1">
                {dd.icon}
                {dd.label}
              </div>
              <div className="pl-6 space-y-1">
                {dd.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block py-1 text-sm text-gray-400 hover:text-cyan-400"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}