import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Lottie from "lottie-react";
import Developer from "../assets/Developer.json";

const Banner = () => {
    return (
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 px-4 py-8">
            {/* Left side */}
            <div className="text-center lg:text-left space-y-4 max-w-xl">
                <h3 className="text-lg md:text-xl font-semibold">Hi, I am Rijuan</h3>

                <h1 className="text-2xl md:text-3xl lg:text-4xl text-green-400 font-bold">
                    <Typewriter
                        words={[
                            "Full-stack Developer",
                            "React Developer",
                            "Django Developer",
                            "Web Developer",
                        ]}
                        loop={true}
                        cursor
                        cursorStyle="|"
                        typeSpeed={80}
                        deleteSpeed={50}
                        delaySpeed={1000}
                    />
                </h1>

                <p className="text-sm md:text-base lg:text-lg leading-relaxed text-gray-200">
                    I'm a driven full-stack developer with 2 years of hands-on experience.
                    Through rigorous online courses, I've mastered JavaScript, TypeScript,
                    React JS, Next JS, Redux, Node JS, and more. My passion lies in
                    crafting dynamic web applications that offer seamless user
                    experiences. Explore my portfolio to witness my commitment to
                    innovation and problem-solving.
                </p>

                <button className="px-6 py-2 bg-green-400 text-white rounded-lg hover:bg-green-600 transition">
                    <a
                        href="./MD RIJUAN MONJU1.pdf"
                        download
                    >
                        Resume
                    </a>
                </button>
            </div>

            {/* Right side */}
            <div className="flex justify-center lg:justify-end w-full lg:w-1/2">
                <Lottie className="w-60 sm:w-72 md:w-96 lg:w-[28rem]" animationData={Developer} loop={true} />
            </div>
        </div>
    );
};

export default Banner;
