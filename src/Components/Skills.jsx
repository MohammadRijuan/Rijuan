import React from "react";
import {
    FaReact,
    FaPython,
    FaBootstrap,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaDatabase,
} from "react-icons/fa";
import { SiDjango, SiTailwindcss, SiMongodb, SiPostgresql, SiC, SiCplusplus } from "react-icons/si";

const skills = [
    { name: "React", icon: <FaReact className="text-blue-500 text-3xl" /> },
    { name: "Python", icon: <FaPython className="text-yellow-500 text-3xl" /> },
    { name: "Django", icon: <SiDjango className="text-green-600 text-3xl" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500 text-3xl" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-500 text-3xl" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-600 text-3xl" /> },
    { name: "HTML5", icon: <FaHtml5 className="text-orange-600 text-3xl" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600 text-3xl" /> },
    { name: "C", icon: <SiC className="text-gray-600 text-3xl" /> },
    { name: "C++", icon: <SiCplusplus className="text-blue-700 text-3xl" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-3xl" /> },
];

const Skills = () => {
    return (
        <div  className="mt-8">
            <h1 className="text-3xl text-center font-bold text-green-400 mb-8">___Skills___</h1>
            <div className="grid lg:grid-cols-6 md:grid-cols-4 grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className="p-4 border-2 border-blue-400 rounded flex flex-col items-center justify-center gap-2 transition-transform duration-300 hover:scale-105 hover:shadow-lg animate-border"
                    >
                        {skill.icon}
                        <p className="text-sm font-medium">{skill.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Skills;