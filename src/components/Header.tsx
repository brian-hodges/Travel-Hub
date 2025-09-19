import React, { useState } from 'react';
import { Menu, X, User, Globe } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Globe className="w-8 h-8 text-sky-500" />
            <span className="text-2xl font-bold text-gray-900">TravelHub</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Destinations
            </a>
            <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Hotels
            </a>
            <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Flights
            </a>
            <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Experiences
            </a>
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-sky-600 transition-colors">
              Sign In
            </button>
            <button className="bg-sky-500 text-white px-6 py-2 rounded-full hover:bg-sky-600 transition-all transform hover:scale-105">
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-sky-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
                Destinations
              </a>
              <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
                Hotels
              </a>
              <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
                Flights
              </a>
              <a href="#" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
                Experiences
              </a>
              <hr className="border-gray-200" />
              <button className="text-gray-700 hover:text-sky-600 transition-colors text-left">
                Sign In
              </button>
              <button className="bg-sky-500 text-white px-6 py-2 rounded-full hover:bg-sky-600 transition-all w-full">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;