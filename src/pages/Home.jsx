import React, { useEffect } from 'react';
import Banner from '../Components/Banner';
import About from '../Components/About';
import Skills from '../Components/Skills';
import Projects from '../Components/Projects';
import Educations from '../Components/Educations';
import ContactForm from '../Components/ContactForm';

import AOS from "aos";
import "aos/dist/aos.css";
import Courses from '../Components/Courses';

const Home = () => {
    useEffect(() => {
            if (location.pathname.includes('/')) {
                document.title = 'Rijuan Portfolio'
            }
    
        }, [location.pathname])

    useEffect(() => {
        AOS.init({ duration: 2000, once: false });
    }, []);
    return (
        <div className='w-11/12 mx-auto text-white'>
            <div data-aos="fade-up">
                <Banner />
            </div>

            <div id="about" data-aos="fade-up">
                <About />
            </div>

            <div id="skills" data-aos="fade-up">
                <Skills />
            </div>

            <div data-aos="fade-up">
                <Projects />
            </div>

            <div data-aos="fade-up">
                <Educations />
            </div>

            <div id="certifications" data-aos="fade-up">
                <Courses />
            </div>

            <div id="contact" data-aos="fade-up">
                <ContactForm />
            </div>
        </div>
    );
};

export default Home;