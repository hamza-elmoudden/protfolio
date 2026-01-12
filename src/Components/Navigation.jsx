import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = ({ activeSection, scrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const sections = ['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact'];

  const handleClick = (section) => {
    scrollToSection(section);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Hamza
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {sections.map(section => (
              <button
                key={section}
                onClick={() => handleClick(section)}
                className={`capitalize transition-colors ${
                  activeSection === section 
                    ? 'text-indigo-400' 
                    : 'text-gray-300 hover:text-indigo-400'
                }`}
              >
                {section}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-lg border-t border-gray-800">
            {sections.map(section => (
              <button
                key={section}
                onClick={() => handleClick(section)}
                className={`block w-full text-left px-4 py-3 capitalize transition-colors ${
                  activeSection === section
                    ? 'text-indigo-400 bg-gray-800/50'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;