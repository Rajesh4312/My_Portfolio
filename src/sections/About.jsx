import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Server, Globe } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl font-bold text-center mb-12">
                        <span className="text-white">About</span> <span className="text-neon-blue">Me</span>
                    </h2>

                    <div className="glass p-8 md:p-12 rounded-2xl relative overflow-hidden">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-purple/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                        <div className="relative z-10">
                            <p className="text-gray-300 text-lg leading-relaxed mb-8 text-center md:text-left">
                                Backend Developer and Computer Vision Engineer experienced in scalable APIs, AI-driven applications, and gesture-recognition systems. Skilled in <span className="text-neon-blue font-semibold">Python, Node.js, Express.js, MongoDB, OpenCV, MediaPipe, and FastAPI</span>. Built the AirSwift Gesture System showcasing strong CV and ML integration. Experienced in ML/NLP API integration, backend optimization, and full-stack development.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                                    <div className="p-3 rounded-lg bg-neon-blue/20 text-neon-blue">
                                        <Server size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-1">Backend Development</h3>
                                        <p className="text-gray-400 text-sm">Scalable APIs & Database Optimization</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                                    <div className="p-3 rounded-lg bg-neon-purple/20 text-neon-purple">
                                        <Cpu size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-1">AI & Computer Vision</h3>
                                        <p className="text-gray-400 text-sm">OpenCV, MediaPipe & ML Integration</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                                    <div className="p-3 rounded-lg bg-soft-cyan/20 text-soft-cyan">
                                        <Code size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-1">Full Stack</h3>
                                        <p className="text-gray-400 text-sm">React, Tailwind & Modern UI</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                                    <div className="p-3 rounded-lg bg-pink-500/20 text-pink-500">
                                        <Globe size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-1">Web Technologies</h3>
                                        <p className="text-gray-400 text-sm">Modern Web Standards & Performance</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
