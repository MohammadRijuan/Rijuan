import React from 'react';
import { FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
    return (
        <div className='p-8 space-y-0 font-bold mt-8 flex flex-col md:flex-row lg:flex-row justify-between items-center bg-green-500 text-white text-center'>
            <p>Copyright © All rights reservered by Md Rijuan Monju</p>
            <div className="order-2 flex-col  items-center mt-4 lg:mt-4 lg:order-1 flex gap-4 pt-4 justify-center lg:justify-start">
                <div>
                    <h1>Connect with me</h1>
                </div>
                <div className='flex gap-4'>
                    <a
                        href="https://www.facebook.com/rijuanmonju.rijuanmonju"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 transition"
                    >
                        <FaFacebookF className="bg-white rounded-full p-1" size={24} />
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-900 transition"
                    >
                        <FaLinkedinIn className="bg-white p-1 rounded-full" size={24} />
                    </a>
                    <a
                        href="https://github.com/MohammadRijuan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-800 hover:text-black transition"
                    >
                        <FaGithub className="bg-white p-1 rounded-full" size={24} />
                    </a>
                </div>
            </div>

        </div>
    );
};

export default Footer;