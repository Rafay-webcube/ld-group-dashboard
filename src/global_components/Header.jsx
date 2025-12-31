import React from 'react';

const Header = () => {
  return (
    <div className="border-b  border-[#EFEFEF] bg-white px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">
            <strong>Welcome back, John Doe</strong>
          </span>
        </div>
        <nav className="flex items-center gap-8">
          <a
            href="#"
            className="text-gray-900 hover:text-blue-600 transition-colors"
          >
            Home
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            About Us
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            Services
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            Contact Us
          </a>
          <a
            href="#"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            All Courses
          </a>
        </nav>
      </div>
    </div>

  );
};

export default Header;