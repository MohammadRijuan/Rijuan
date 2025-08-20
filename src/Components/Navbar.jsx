import React from 'react';

const Navbar = () => {
  return (
    <div className="w-11/12 mx-auto">
      <div className="navbar bg-black shadow-sm relative">
        {/* Left side */}
        <div className="navbar-start">
          <a className="text-xl text-green-400 font-bold">PORTFOLIO</a>
        </div>

        {/* Center Links (always exactly centered) */}
        <div className="navbar-center absolute left-1/2 transform -translate-x-1/2 text-green-400 hidden lg:flex space-x-6 font-bold">
          <a href="#skills" className="text-xl cursor-pointer">Skills</a>
          <a href="#about" className="text-xl cursor-pointer">About</a>
          <a href="#certifications" className="text-xl cursor-pointer">Certifications</a>
          <a href="#contact" className="text-xl cursor-pointer">Contact</a>
        </div>

        {/* Right side */}
        <div className="navbar-end hidden lg:flex">
          {/* Resume button for large screens */}
          <a
            href="./MD RIJUAN MONJU1.pdf"
            download
            className="px-4 py-2 bg-green-400 text-white rounded-lg hover:bg-green-600 transition text-sm font-semibold"
          >
            Resume
          </a>
        </div>

        {/* Right side (Dropdown) - visible on small, hidden on lg */}
        <div className="navbar-end lg:hidden">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle bg-green-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content text-green-400 -right-2 bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li><a href="#skills">Skills</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#certifications">Certifications</a></li>
              <li><a href="#contact">Contact</a></li>
              <li>
                <a href="/resume.pdf" download>Resume</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
