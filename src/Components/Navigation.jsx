import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = ({ activeSection, scrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = [
    'home',
    'about',
    'skills',
    'projects',
    'experience',
    'services',
    'contact',
  ];

  const handleClick = section => {
    scrollToSection?.(section);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Hamza
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {sections.map(section => (
              <button
                key={section}
                onClick={() => handleClick(section)}
                className={`capitalize transition-colors cursor-pointer ${
                  activeSection === section
                    ? 'text-indigo-400'
                    : 'text-gray-300 hover:text-indigo-400'
                }`}
              >
                {section}
              </button>
            ))}
          </div>
          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-gray-900/95 border-t border-gray-800">
            {sections.map(section => (
              <button
                key={section}
                onClick={() => handleClick(section)}
                className={`block w-full px-4 py-3 text-left capitalize transition cursor-pointer ${
                  activeSection === section
                    ? 'bg-gray-800/50 text-indigo-400'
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
