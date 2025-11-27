import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Internship = () => {
    return (
        <section className="py-20 flex justify-center">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold mb-2">Experience</h2>
                    <div className="h-1 w-20 bg-neon-blue mx-auto rounded-full"></div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="glass p-8 rounded-2xl border-l-4 border-neon-blue relative"
                >
                    <div className="absolute -left-[3px] top-8 w-6 h-6 bg-deep-dark border-4 border-neon-blue rounded-full"></div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                        <div>
                            <h3 className="text-2xl font-bold text-white">Full-Stack Developer Intern</h3>
                            <h4 className="text-neon-blue text-lg font-medium">VCODEZ Technologies</h4>
                        </div>
                        <div className="mt-2 md:mt-0 text-gray-400 text-sm flex flex-col items-start md:items-end">
                            <span className="flex items-center gap-1"><Calendar size={14} /> Jan 2025 – Mar 2025</span>
                            <span className="flex items-center gap-1"><MapPin size={14} /> Chennai</span>
                        </div>
                    </div>

                    <ul className="space-y-3 text-gray-300 list-disc list-inside marker:text-neon-blue">
                        <li>Built real-time full-stack applications</li>
                        <li>Developed backend APIs & database pipelines</li>
                        <li>Integrated UI with backend</li>
                        <li><span className="text-white font-medium">Project:</span> Multi-Layered Protection for Data Consistency</li>
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

export default Internship;
