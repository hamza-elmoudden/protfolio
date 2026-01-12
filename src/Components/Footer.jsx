import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear(); 

  return (
    <footer className="relative py-8 px-4 border-t border-gray-800 z-20">
      <div className="max-w-6xl mx-auto text-center text-gray-400">
        <p>&copy; {currentYear} Hamza. All rights reserved.</p>
        <p className="mt-2 text-sm">Built with React & Tailwind CSS & Sanity.io</p>
      </div>
    </footer>
  );
};

export default Footer;
