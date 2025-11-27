import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const CertificationsEducation = () => {
    return (
        <section className="py-20 flex justify-center bg-black/20">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Certifications */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                            <Award className="text-neon-purple" /> Certifications
                        </h2>

                        <div className="space-y-6">
                            <div className="glass p-6 rounded-xl border border-white/5 hover:border-neon-purple/50 transition-colors">
                                <h3 className="text-xl font-bold text-white">Red Hat System Administration I (RH124)</h3>
                                <p className="text-neon-purple">2024</p>
                            </div>

                            <div className="glass p-6 rounded-xl border border-white/5 hover:border-neon-purple/50 transition-colors">
                                <h3 className="text-xl font-bold text-white">Google Cloud Computing Foundations (NPTEL)</h3>
                                <p className="text-neon-purple">2024</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                            <GraduationCap className="text-neon-blue" /> Education
                        </h2>

                        <div className="glass p-8 rounded-xl border border-white/5 hover:border-neon-blue/50 transition-colors h-full">
                            <h3 className="text-2xl font-bold text-white mb-2">B.Tech – Computer Science & Engineering</h3>
                            <h4 className="text-lg text-gray-300 mb-4">Dr. M.G.R Educational and Research Institute</h4>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="px-4 py-1 bg-neon-blue/20 text-neon-blue rounded-full text-sm font-medium">
                                    CGPA: 7.41/10
                                </span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default CertificationsEducation;
