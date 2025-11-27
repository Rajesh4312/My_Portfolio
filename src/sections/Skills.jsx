import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const Skills = () => {
    const skillCategories = [
        {
            title: "Backend Development",
            skills: ["Python", "Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "Middleware", "API Architecture"],
            color: "border-neon-blue",
            glow: "shadow-neon-blue/20"
        },
        {
            title: "AI, LLMs & Computer Vision",
            skills: ["OpenCV", "MediaPipe", "Gesture Tracking", "Image Processing", "ML Model Integration", "OpenAI API", "LangChain", "NLP Basics", "Prompt Engineering"],
            color: "border-neon-purple",
            glow: "shadow-neon-purple/20"
        },
        {
            title: "Frontend (Supporting Skills)",
            skills: ["React.js", "Tailwind CSS", "UI–API Integration"],
            color: "border-soft-cyan",
            glow: "shadow-soft-cyan/20"
        },
        {
            title: "Databases & Developer Tools",
            skills: ["MongoDB", "Git", "GitHub", "Postman", "JSON APIs", "Linux", "Debugging", "Vercel Deployment"],
            color: "border-pink-500",
            glow: "shadow-pink-500/20"
        }
    ];

    return (
        <section id="skills" className="min-h-screen flex items-center justify-center py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        Technical <span className="text-neon-purple">Skills</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A comprehensive toolkit for building scalable, intelligent, and responsive applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {skillCategories.map((category, index) => (
                        <Tilt key={index} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={1000} className="h-full">
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`bg-[#121212] bg-opacity-80 backdrop-blur-xl p-8 rounded-2xl h-full border-t-4 ${category.color} border-x border-b border-white/5 hover:border-white/20 hover:shadow-2xl ${category.glow} transition-all duration-500`}
                            >
                                <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>
                                <div className="flex flex-wrap gap-3">
                                    {category.skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300 border border-white/5 hover:border-white/20 hover:bg-white/10 hover:text-white transition-all cursor-default hover:scale-105"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </Tilt>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
