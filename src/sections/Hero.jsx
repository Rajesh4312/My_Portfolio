import React, { useEffect, useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Download, Eye, Mail, Mouse, Code } from 'lucide-react';
import { gsap } from 'gsap';

const Hero = () => {
    const heroRef = useRef(null);
    const profileRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-element", {
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });

            gsap.from(profileRef.current, {
                scale: 0.8,
                opacity: 0,
                duration: 1.5,
                ease: "elastic.out(1, 0.5)",
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="home" ref={heroRef} className="min-h-screen flex flex-col items-center justify-center pt-24 pb-10 relative overflow-hidden">

            {/* Profile Image - Centered */}
            <div className="mb-8 relative z-10 hero-element">
                <div ref={profileRef} className="relative w-[250px] h-[250px] md:w-[300px] md:h-[300px]">
                    {/* Glowing Aura */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple blur-[60px] opacity-60 animate-pulse"></div>

                    {/* Image Container */}
                    <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl z-10">
                        <img
                            src="/profile.jpg"
                            alt="Rajesh Kannan T"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Text Content - Centered */}
            <div className="text-center z-10 max-w-4xl px-4">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight hero-element">
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Rajesh Kannan T</span>
                </h1>

                <div className="text-2xl md:text-3xl font-medium text-gray-300 mb-4 hero-element">
                    I'm a <span className="text-neon-blue">
                        <TypeAnimation
                            sequence={[
                                'Backend Developer',
                                2000,
                                'Full Stack Developer',
                                2000,
                                'AI Automation Engineer',
                                2000,
                                'Computer Vision Engineer',
                                2000
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </span>
                </div>

                <p className="text-gray-400 text-lg mb-10 hero-element">
                    Open to Remote Roles Globally
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center gap-4 hero-element">
                    <a
                        href="#contact"
                        className="px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold shadow-lg shadow-neon-blue/25 hover:shadow-neon-blue/50 transition-all flex items-center gap-2"
                    >
                        <Mail size={20} /> Contact Me
                    </a>

                    <a
                        href="#projects"
                        className="px-8 py-3 bg-deep-dark border border-white/20 rounded-lg text-white font-medium hover:bg-white/5 hover:border-white/40 transition-all flex items-center gap-2"
                    >
                        <Code size={20} /> View Projects
                    </a>

                    <a
                        href="/resume.pdf"
                        download
                        className="px-8 py-3 bg-deep-dark border border-neon-green/50 rounded-lg text-white font-medium hover:bg-white/5 hover:border-neon-green transition-all flex items-center gap-2"
                    >
                        <Download size={20} /> Download Resume
                    </a>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hero-element">
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-white/50 rounded-full animate-scroll-down"></div>
                </div>
            </div>

        </section>
    );
};

export default Hero;
