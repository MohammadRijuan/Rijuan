import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

const About = () => {
  return (
    <div className="mt-36 bg-white/10 backdrop-blur-md font-bold rounded p-4">
      {/* Top section */}
      <div className="flex lg:flex-row flex-col items-center lg:items-start relative lg:gap-4 gap-6 justify-around">
        
        {/* Social icons */}
        <div className="order-2  mt-32 lg:mt-4 lg:order-1 flex gap-4 pt-4 justify-center lg:justify-start">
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
            <FaLinkedinIn className="bg-white p-1 rounded-full"  size={24} />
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

        {/* Profile picture */}
        <div className="order-1 px-8 absolute -top-32 lg:order-2 lg:absolute lg:-top-32 flex justify-center">
          <img
            className="w-[250px] rounded-full"
            src="./pic.jpg"
            alt="Profile"
          />
        </div>

        {/* Connect button */}
        <div className="order-3 lg:order-3 lg:pt-4 flex justify-center lg:justify-end">
          <button className="px-4 py-2 bg-green-400 text-white rounded-lg hover:bg-green-600 transition">
            Connect
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="pt-12 lg:pt-24 mb-4 text-center">
        <h1 className="text-2xl text-green-400">Md Rijuan Monju</h1>
        <p className="mb-8">CHATTOGRAM, BANGLADESH</p>
        <p>CERTIFIED AS A DEVELOPER</p>
        <p>STUDYING BACHELOR AT NATIONAL UNIVERSITY</p>
      </div>

      <hr className="mx-4 md:mx-8 lg:mx-8" />

      {/* Bio */}
      <div className="mx-4 md:mx-8 lg:mx-8 pt-4 text-justify">
        <p>
          Hello there! I am a passionate and dedicated full-stack developer with a relentless curiosity for all things web development. Over the past two years, I have immersed myself in the world of coding, embarking on an exciting journey of learning and exploration. My enthusiasm for creating innovative and user-friendly web applications drives my continuous quest for knowledge and mastery in the ever-evolving field of technology. Having completed two rigorous online courses and earned certifications, I have not only honed my skills but also gained a deep understanding of various programming languages and frameworks. My toolkit includes JavaScript, TypeScript, React JS, Next JS, Redux, Node JS, Express JS, Mongoose, MongoDB, Prisma, and PostgreSQL, allowing me to bring dynamic and interactive web experiences to life. What sets me apart is not just my technical proficiency, but my hands-on experience in translating concepts into real-world projects. These projects not only showcase my technical abilities but also highlight my problem-solving skills and creativity. Whether it's crafting responsive user interfaces with React JS or optimizing database performance with MongoDB and PostgreSQL, I thrive on overcoming challenges and delivering high-quality solutions. I believe in the power of collaboration and the importance of staying updated with the latest industry trends. My journey as a developer has been marked by a commitment to continuous learning, adapting to new technologies, and refining my skills to create seamless, efficient, and visually appealing web applications. Feel free to explore my portfolio and delve into the projects that reflect my dedication to excellence and my passion for creating exceptional digital experiences. Thank you for visiting, and I look forward to the opportunity to collaborate and contribute to innovative and impactful projects in the world of web development.</p>
      </div>
    </div>
  );
};

export default About;