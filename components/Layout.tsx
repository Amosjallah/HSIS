import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { NAV_ITEMS, CONTACT_DETAILS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Bar - Desktop only */}
      <div className="hidden md:block bg-hsis-grey text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-hsis-gold" /> 024 488 5970
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-hsis-gold" /> WJ 490, Weija
            </span>
          </div>
          <div className="flex gap-4">
            <span className="text-hsis-gold font-medium">Open 8am - 3pm</span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
             {/* Placeholder Logo Icon */}
            <div className="w-10 h-10 bg-hsis-grey rounded-lg flex items-center justify-center text-hsis-gold font-serif font-bold text-xl group-hover:bg-hsis-gold group-hover:text-hsis-grey transition-colors">
              H
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-hsis-grey leading-none group-hover:text-gray-700 transition-colors">Hill Star</h1>
              <p className="text-xs text-gray-500 tracking-wider">INTERNATIONAL SCHOOL</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-hsis-gold ${
                  isActive(item.path) ? 'text-hsis-grey font-bold border-b-2 border-hsis-gold' : 'text-gray-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admissions"
              className="bg-hsis-gold hover:bg-hsis-gold-dark text-white text-sm font-bold px-5 py-2 rounded-full transition-transform hover:scale-105 shadow-md"
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-hsis-grey p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 z-50 animate-in slide-in-from-top-2">
            <div className="flex flex-col p-4 space-y-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium p-2 rounded hover:bg-gray-50 ${
                    isActive(item.path) ? 'text-hsis-grey bg-gray-50' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/admissions"
                onClick={() => setIsMenuOpen(false)}
                className="bg-hsis-gold text-white text-center font-bold py-3 rounded-lg shadow"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-hsis-grey text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white rounded flex items-center justify-center text-hsis-grey font-serif font-bold text-xl">H</div>
                <h3 className="text-xl font-serif font-bold">Hill Star</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Shaping future leaders since 2005. We provide world-class learning integrating National and British curricula.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-hsis-gold transition-colors"><Facebook className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-hsis-gold transition-colors"><Instagram className="w-4 h-4" /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-hsis-gold font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><Link to="/about" className="hover:text-white hover:underline">About Us</Link></li>
                <li><Link to="/academics" className="hover:text-white hover:underline">Academics</Link></li>
                <li><Link to="/admissions" className="hover:text-white hover:underline">Admissions</Link></li>
                <li><Link to="/facilities" className="hover:text-white hover:underline">School Tour</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-hsis-gold font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-300">
                {CONTACT_DETAILS.map((detail, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <span className="mt-0.5">{detail.icon}</span>
                    <span>{detail.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div>
              <h4 className="text-hsis-gold font-bold mb-6">Join Our Family</h4>
              <p className="text-sm text-gray-300 mb-4">
                Give your child the best start in life with our comprehensive education system.
              </p>
              <Link to="/admissions" className="block text-center bg-hsis-gold hover:bg-white hover:text-hsis-grey text-hsis-grey font-bold py-3 rounded transition-colors">
                Apply for 2024/2025
              </Link>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Hill Star International School. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};