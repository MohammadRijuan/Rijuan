import React from 'react';
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  return (
    <div className="mt-12 px-4">
      {/* Section Title */}
      <h1 className="font-bold text-green-400 text-2xl sm:text-3xl md:text-4xl text-center mb-12">
        ___ My Projects ___
      </h1>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        
        {/* Project 1 */}
        <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 w-full max-w-md sm:max-w-lg md:max-w-xl">
          <img
            className="w-full h-48 sm:h-60 md:h-72 object-cover"
            src="/kachabazaar.PNG"
            alt="Kacha Bazaar"
          />
          <div className="p-6 text-white">
            <h2 className="text-xl sm:text-2xl text-green-400 font-semibold mb-2">Kacha Bazaar</h2>
            <p className="text-sm sm:text-base text-gray-300 mb-4">
              A modern e-commerce platform for fresh groceries built with React, 
              Express, MongoDB, and Firebase authentication.
            </p>

            {/* Technology Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["React","HTML5","DaisyUI","Tailwind CSS", "Express", "MongoDB", "Firebase"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 border border-green-400 text-green-400 rounded-full text-xs sm:text-sm font-medium hover:bg-green-400 hover:text-gray-900 transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex space-x-6">
              <a
                href="https://kachabazaar-7f746.web.app/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 text-green-400 hover:text-green-600 transition text-sm sm:text-base"
              >
                <FaExternalLinkAlt /> <span>Live</span>
              </a>
              <a
                href="https://github.com/MohammadRijuan/KachaBzaar-client"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 text-green-400 hover:text-green-600 transition text-sm sm:text-base"
              >
                <FaGithub /> <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 w-full max-w-md sm:max-w-lg md:max-w-xl">
          <img
            className="w-full h-48 sm:h-60 md:h-72 object-cover"
            src="/leaflight1.PNG"
            alt="LeafLight"
          />
          <div className="p-6 text-white">
            <h2 className="text-xl sm:text-2xl text-green-400 font-semibold mb-2">LeafLight</h2>
            <p className="text-sm sm:text-base text-gray-300 mb-4">
              A modern e-commerce platform for fresh groceries built with React, 
              Express, MongoDB, and Firebase authentication.
            </p>

            {/* Technology Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["React","HTML5","DaisyUI","Tailwind CSS", "Express", "MongoDB", "Firebase"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 border border-green-400 text-green-400 rounded-full text-xs sm:text-sm font-medium hover:bg-green-400 hover:text-gray-900 transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex space-x-6">
              <a
                href="https://leaflight-6070c.web.app/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 text-green-400 hover:text-green-600 transition text-sm sm:text-base"
              >
                <FaExternalLinkAlt /> <span>Live</span>
              </a>
              <a
                href="https://github.com/Programming-Hero-Web-Course4/b11a11-client-side-MohammadRijuan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 text-green-400 hover:text-green-600 transition text-sm sm:text-base"
              >
                <FaGithub /> <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Projects;
