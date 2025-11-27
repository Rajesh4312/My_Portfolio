import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Github, ExternalLink, Code } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "RVM RideWay — Cab Booking System",
            tech: "Node.js, Express.js, MongoDB, JWT",
            github: "https://github.com/Rajesh4312/rvm-rideway",
            demo: "https://rvm-rideway-mvp.vercel.app/",
            description: "Backend APIs for booking flow, ride updates, driver management, secure authentication, and optimized data handling.",
            color: "from-blue-500 to-cyan-400",
            glow: "shadow-blue-500/20"
        },
        {
            title: "AI Insight Dashboard",
            tech: "Python, FastAPI, Node.js",
            github: "https://github.com/Rajesh4312/ai_insight_dashboard",
            demo: "https://aiinsightdashboard.vercel.app/",
            description: "AI-driven backend for file uploads, predictions, chart-ready outputs, and business analytics processing.",
            color: "from-purple-500 to-pink-500",
            glow: "shadow-purple-500/20"
        },
        {
            title: "Resume Builder",
            tech: "Python, FastAPI, React",
            github: "https://github.com/Rajesh4312/Resumebuilder",
            demo: "https://resume-builder-pro-ten.vercel.app/",
            description: "Text extraction, keyword matching, similarity scoring, and resume analysis backend.",
            color: "from-green-400 to-emerald-600",
            glow: "shadow-green-500/20"
        },
        {
            title: "Business Landing Page",
            tech: "React.js, Tailwind CSS",
            github: "https://github.com/Rajesh4312/business-landing-page",
            demo: "https://business-landing-pro.vercel.app/",
            description: "Responsive landing page with modern UI components and clean marketing layout.",
            color: "from-orange-400 to-red-500",
            glow: "shadow-orange-500/20"
        },
        {
            title: "AirSwift Gesture",
            tech: "Python, OpenCV, MediaPipe",
            github: "https://github.com/Rajesh4312/Air_swift_gesture",
            demo: null,
            description: "Real-time gesture recognition enabling touch-free control. End-to-end pipeline with high accuracy and smooth real-time performance.",
            color: "from-indigo-500 to-purple-600",
            glow: "shadow-indigo-500/20"
        }
    ];

    return (
        <section id="projects" className="min-h-screen flex items-center justify-center py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        Featured <span className="text-neon-blue">Projects</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Showcasing innovation in AI, Backend, and Full Stack Development.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <Tilt key={index} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={1000} className="h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`bg-[#121212] bg-opacity-80 backdrop-blur-xl rounded-2xl overflow-hidden h-full flex flex-col group relative border border-white/5 hover:border-white/20 transition-all duration-500 hover:shadow-2xl ${project.glow}`}
                            >
                                {/* Gradient Border Top */}
                                <div className={`h-1 w-full bg-gradient-to-r ${project.color} opacity-70 group-hover:opacity-100 transition-opacity duration-500`}></div>

                                <div className="p-6 flex-1 flex flex-col relative z-10">
                                    {/* Background Glow on Hover */}
                                    <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 blur-3xl rounded-full transition-all duration-700`}></div>

                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                                            <Code size={24} className="text-white" />
                                        </div>
                                        <div className="flex gap-3">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all hover:scale-110"
                                                title="View Code"
                                            >
                                                <Github size={18} />
                                            </a>
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-neon-blue transition-all hover:scale-110"
                                                    title="Live Demo"
                                                >
                                                    <ExternalLink size={18} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-6 flex-1 leading-relaxed group-hover:text-gray-300 transition-colors">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto">
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tech.split(', ').map((tech, idx) => (
                                                <span key={idx} className="text-xs px-3 py-1 bg-white/5 rounded-full text-gray-400 border border-white/5 group-hover:border-white/10 transition-colors">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-3">
                                            {project.demo ? (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`flex-1 text-center py-2.5 rounded-lg bg-gradient-to-r ${project.color} bg-opacity-10 text-white font-medium text-sm opacity-90 hover:opacity-100 hover:shadow-lg transition-all transform hover:-translate-y-0.5`}
                                                    style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}
                                                >
                                                    Live Demo
                                                </a>
                                            ) : (
                                                <span className="flex-1 text-center py-2.5 rounded-lg bg-white/5 text-gray-500 border border-white/5 text-sm font-medium cursor-not-allowed">
                                                    No Demo
                                                </span>
                                            )}
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 text-center py-2.5 rounded-lg bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all text-sm font-medium hover:shadow-lg transform hover:-translate-y-0.5"
                                            >
                                                GitHub
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Tilt>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
